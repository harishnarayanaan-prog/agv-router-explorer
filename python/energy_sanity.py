"""GTernal Robotarium energy sanity check (Phase 4C, does not modify planner parameters)."""
import json
import os
import numpy as np

DATA_DIR = os.path.join(
    os.path.dirname(__file__), "..", "data", "raw", "gternal", "robotarium-energy-predictor-main", "data"
)
RESULTS_DIR = os.path.join(os.path.dirname(__file__), "..", "results")
OUT_PATH = os.path.join(RESULTS_DIR, "energy_sanity.json")

TRAIN_FILES = [
    "energy_data_trial1_structured.npy",
    "energy_data_trial2_goalnav.npy",
    "energy_data_trial3_acceleration.npy",
    "energy_data_trial4_extremes.npy",
]
TEST_FILE = "energy_data_trial6_steadystate.npy"


def load_trials(files):
    arrs = [np.load(os.path.join(DATA_DIR, f)) for f in files]
    return np.vstack(arrs)


def design_matrix(arr):
    v = arr[:, 3]
    w = arr[:, 4]
    return np.column_stack([np.ones_like(v), np.abs(v), v * v, np.abs(w), w * w])


def eval_preds(y_true, y_pred):
    ss_res = float(np.sum((y_true - y_pred) ** 2))
    ss_tot = float(np.sum((y_true - np.mean(y_true)) ** 2))
    r2 = 1.0 - ss_res / ss_tot if ss_tot > 0 else 0.0
    mae = float(np.mean(np.abs(y_true - y_pred)))
    return r2, mae


def main():
    os.makedirs(RESULTS_DIR, exist_ok=True)
    train_arr = load_trials(TRAIN_FILES)
    test_arr = load_trials([TEST_FILE])

    X_tr = design_matrix(train_arr)
    y_tr = train_arr[:, 10]  # power_mW
    X_te = design_matrix(test_arr)
    y_te = test_arr[:, 10]

    coef, _, _, _ = np.linalg.lstsq(X_tr, y_tr, rcond=None)
    pred_tr = X_tr @ coef
    pred_te = X_te @ coef

    r2_tr, mae_tr = eval_preds(y_tr, pred_tr)
    r2_te, mae_te = eval_preds(y_te, pred_te)

    # Constant-power baseline (mean of train)
    p_const = float(np.mean(y_tr))
    r2_const_te, mae_const_te = eval_preds(y_te, np.full_like(y_te, p_const))

    p0 = float(coef[0])
    mean_p_tr = float(np.mean(y_tr))
    mean_p_te = float(np.mean(y_te))
    const_share_tr = p0 / mean_p_tr
    const_share_te = p0 / mean_p_te

    out = {
        "source": "https://github.com/y4ssn/robotarium-energy-predictor (arXiv:2603.13908)",
        "license": "MIT",
        "train_samples": int(len(y_tr)),
        "test_samples": int(len(y_te)),
        "coefficients_mW": {
            "P0": p0,
            "c1_abs_v": float(coef[1]),
            "c2_v2": float(coef[2]),
            "c3_abs_w": float(coef[3]),
            "c4_w2": float(coef[4]),
        },
        "train_r2": r2_tr,
        "train_mae_mW": mae_tr,
        "test_trial6_r2": r2_te,
        "test_trial6_mae_mW": mae_te,
        "constant_model_power_mW": p_const,
        "constant_model_test_r2": r2_const_te,
        "constant_model_test_mae_mW": mae_const_te,
        "mean_power_train_mW": mean_p_tr,
        "mean_power_test_mW": mean_p_te,
        "P0_share_of_mean_train": const_share_tr,
        "P0_share_of_mean_test": const_share_te,
        "conclusion": (
            "Base power dominates on this small robot; velocity features explain only a small "
            "fraction of power variance. This is a different robot, NOT a calibration of our parameters."
        ),
    }
    with open(OUT_PATH, "w", encoding="utf-8") as f:
        json.dump(out, f, indent=2)
    print(json.dumps(out, indent=2))


if __name__ == "__main__":
    main()
