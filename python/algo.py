"""Turn-, energy- and congestion-aware multi-AGV routing (reference skeleton)."""
import heapq
import math
import random

P = dict(
    vmax=0.5,
    speeds=[0.3, 0.5, 0.7],
    a0=3.0,
    a2=8.0,  # energy/m = a0 + a2*v^2
    omega=1.0,
    t_stop=0.6,
    beta=1.2,
    gamma=0.9,
    p_idle=0.3,
    w_t=1.0,
    w_e=0.5,
    dt=1.0,
    kappa=0.5,
    p=2,
    W=5,
    d=1.0,
)

DIRS = [(1, 0), (0, 1), (-1, 0), (0, -1)]  # headings 0=E 1=N 2=W 3=S


def build_grid(n, m, blocked=()):
    g = {}
    for x in range(n):
        for y in range(m):
            if (x, y) in blocked:
                continue
            g[(x, y)] = []
            for k, (dx, dy) in enumerate(DIRS):
                u = (x + dx, y + dy)
                if 0 <= u[0] < n and 0 <= u[1] < m and u not in blocked:
                    g[(x, y)].append((u, k))
    return g


def turn_angle(h0, h1):
    return {0: 0.0, 1: math.pi / 2, 2: math.pi, 3: math.pi / 2}[(h1 - h0) % 4]


def speeds_for(mode):
    return P['speeds'] if mode == "full" else [P['vmax']]


def move_cost(h0, h1, v):
    """Physical time T (s) and energy E (J): rotate h0 -> h1, then drive one edge at speed v."""
    th = turn_angle(h0, h1)
    turned = th > 0
    T = P['d'] / v + th / P['omega'] + (P['t_stop'] if turned else 0.0)
    E = (P['a0'] + P['a2'] * v * v) * P['d'] + P['beta'] * th + (P['gamma'] if turned else 0.0)
    return T, E


def static_cost(h0, h1, mode):
    """Cheapest static cost of the move over the allowed speeds (a lower bound for A*)."""
    if mode == "dist":  # baseline B1: distance only
        return P['d']
    best = 1e18
    for v in speeds_for(mode):
        T, E = move_cost(h0, h1, v)
        c = P['w_t'] * T if mode == "turn" else P['w_t'] * T + P['w_e'] * E
        best = min(best, c)
    return best


def wait_cost(mode):
    if mode == "dist":
        return 0.01
    if mode == "turn":
        return P['w_t'] * P['dt']
    return P['w_t'] * P['dt'] + P['w_e'] * P['p_idle'] * P['dt']


def cost_to_go(g, goal, mode):
    """Exact static cost-to-go h(v,heading): backward Dijkstra on the (vertex, heading) graph."""
    rev = {}
    for v, outs in g.items():
        for u, k in outs:
            rev.setdefault(u, []).append((v, k))
    dist = {(goal, h): 0.0 for h in range(4)}
    pq = [(0.0, goal, h) for h in range(4)]
    heapq.heapify(pq)
    while pq:
        c, u, hu = heapq.heappop(pq)
        if c > dist.get((u, hu), 1e18):
            continue
        for v, k in rev.get(u, []):
            if k != hu:  # arrival heading must equal edge heading
                continue
            for hv in range(4):
                nc = c + static_cost(hv, k, mode)
                if nc < dist.get((v, hv), 1e18):
                    dist[(v, hv)] = nc
                    heapq.heappush(pq, (nc, v, hv))
    return dist


class Reservations:
    def __init__(self):
        self.v, self.e, self.park, self.last = set(), set(), {}, {}

    def vfree(self, v, t):
        return (v, t) not in self.v and not (v in self.park and t >= self.park[v])

    def efree(self, u, w, t, dur):
        key = frozenset((u, w))
        return all((key, s) not in self.e for s in range(t, t + dur))

    def parkable(self, v, t):
        return v not in self.park and t > self.last.get(v, -1)

    def add(self, path):
        for (v, h, t, _), (w, h2, t2, _) in zip(path, path[1:]):
            for s in range(t, t2):
                self.v.add((v, s))
                self.last[v] = max(self.last.get(v, -1), s)
                if v != w:
                    self.e.add((frozenset((v, w)), s))
        v, h, t, _ = path[-1]
        self.park[v] = t

    def density(self, u, w, t):
        n = sum(
            1
            for s in range(t - P['W'] // 2, t + P['W'] // 2 + 1)
            for x in (u, w)
            if (x, s) in self.v
        )
        return n / P['W']


def plan(g, start, h0, goal, res, h_tab, mode="full", t_max=250):
    """Space-time A* over states (vertex, heading, step) against a reservation table."""
    s0 = (start, h0, 0)
    best, parent, spd = {s0: 0.0}, {}, {}
    pq = [(h_tab[(start, h0)], 0.0, s0)]
    while pq:
        f, gc, s = heapq.heappop(pq)
        if gc > best.get(s, 1e18):
            continue
        v, h, t = s
        if v == goal and res.parkable(v, t):
            seq = [s]
            while seq[-1] in parent:
                seq.append(parent[seq[-1]])
            seq = seq[::-1]
            return [(a, b, c, spd.get((a, b, c))) for (a, b, c) in seq]  # (v, heading, step, speed used)
        if t >= t_max:
            continue
        nxt = []
        if res.vfree(v, t + 1):  # wait one step
            nxt.append(((v, h, t + 1), wait_cost(mode), None))
        for w, k in g[v]:  # rotate, then drive along edge
            for sp in speeds_for(mode):
                T, E = move_cost(h, k, sp)
                dur = max(1, math.ceil(T / P['dt']))
                if not all(res.vfree(v, t + i) for i in range(1, dur)):
                    continue
                if not (res.vfree(w, t + dur) and res.efree(v, w, t, dur)):
                    continue
                if mode == "full":
                    m = 1.0 + P['kappa'] * res.density(v, w, t) ** P['p']  # BPR multiplier >= 1
                    c = P['w_t'] * T * m + P['w_e'] * E
                elif mode == "turn":
                    c = P['w_t'] * T
                else:
                    c = P['d']
                nxt.append(((w, k, t + dur), c, sp))
        for s2, c, sp in nxt:
            g2 = gc + c
            if g2 < best.get(s2, 1e18):
                best[s2] = g2
                parent[s2] = s
                spd[s2] = sp
                heapq.heappush(pq, (g2 + h_tab[(s2[0], s2[1])], g2, s2))
    return None


def prioritized(g, agents, order, mode="full", h_cache=None):
    """agents[i] = (start, heading, goal). Returns {i: path} or None if some agent fails."""
    res, paths = Reservations(), {}
    for i in order:
        start, h0, goal = agents[i]
        h_tab = (h_cache or {}).get((goal, mode)) or cost_to_go(g, goal, mode)
        path = plan(g, start, h0, goal, res, h_tab, mode)
        if path is None:
            return None
        res.add(path)
        paths[i] = path
    return paths


def metrics(path):
    """Evaluate ANY path with the full physical model (fair comparison across modes)."""
    T = E = turns = waits = 0
    for (v, h, t, _), (w, h2, t2, sp) in zip(path, path[1:]):
        if v == w:
            E += P['p_idle'] * P['dt']
            waits += 1
        else:
            Tm, Em = move_cost(h, h2, sp)
            E += Em
            T += Tm
            turns += turn_angle(h, h2) > 0
    return dict(steps=path[-1][2], time=T, energy=E, turns=turns, waits=waits)


def fleet_metrics(paths):
    ms = [metrics(p) for p in paths.values()]
    return dict(
        soc=sum(m['steps'] for m in ms),
        makespan=max(m['steps'] for m in ms),
        time=sum(m['time'] for m in ms),
        energy=sum(m['energy'] for m in ms),
        turns=sum(m['turns'] for m in ms),
        waits=sum(m['waits'] for m in ms),
    )


def random_order_experiment(g, agents, mode="full", runs=100, seed=0):
    rng = random.Random(seed)
    cache = {(a[2], mode): cost_to_go(g, a[2], mode) for a in agents}
    out = []
    for _ in range(runs):
        order = list(range(len(agents)))
        rng.shuffle(order)
        paths = prioritized(g, agents, order, mode, cache)
        out.append(None if paths is None else fleet_metrics(paths))
    return out


# ---------------------------------------------------------------- best-of-K orders and repair


def fleet_cost(paths, mode="full"):
    """Static weighted cost of a whole plan (same scale the planner minimises, without congestion)."""
    total = 0.0
    for p in paths.values():
        for (v, h, t, _), (w, h2, t2, sp) in zip(p, p[1:]):
            if v == w:
                total += wait_cost(mode)
            elif mode == "dist":
                total += P['d']
            else:
                T, E = move_cost(h, h2, sp)
                total += P['w_t'] * T + (P['w_e'] * E if mode == "full" else 0.0)
    return total


def repair(g, agents, paths, mode="full", iters=30, k=2, seed=0, h_cache=None):
    """LNS-style repair: remove k random AGVs, replan them around the rest, keep if cheaper."""
    rng = random.Random(seed)
    best, best_c = dict(paths), fleet_cost(paths, mode)
    ids = list(range(len(agents)))
    for _ in range(iters):
        subset = rng.sample(ids, min(k, len(ids)))
        res = Reservations()
        for i in ids:
            if i not in subset:
                res.add(best[i])
        trial, ok = dict(best), True
        rng.shuffle(subset)
        for i in subset:
            start, h0, goal = agents[i]
            h_tab = (h_cache or {}).get((goal, mode)) or cost_to_go(g, goal, mode)
            path = plan(g, start, h0, goal, res, h_tab, mode)
            if path is None:
                ok = False
                break
            res.add(path)
            trial[i] = path
        if ok:
            c = fleet_cost(trial, mode)
            if c < best_c - 1e-9:
                best, best_c = trial, c
    return best


def solve(g, agents, mode="full", K=10, repair_iters=30, k=2, seed=0):
    """Best of K random priority orders, then LNS-style repair. Returns paths or None."""
    rng = random.Random(seed)
    cache = {(a[2], mode): cost_to_go(g, a[2], mode) for a in agents}
    best, best_c = None, 1e18
    for _ in range(K):
        order = list(range(len(agents)))
        rng.shuffle(order)
        paths = prioritized(g, agents, order, mode, cache)
        if paths is not None:
            c = fleet_cost(paths, mode)
            if c < best_c:
                best, best_c = paths, c
    if best is None:
        return None
    return repair(g, agents, best, mode, repair_iters, k, seed, cache) if repair_iters else best


# ==============================================================================
# v3 Unified, Dimensionally Consistent Planner & Coordination Extensions
# ==============================================================================
from energy_model import EnergyParams as _EnergyParams, move_kinematics as _move_kinematics
from evaluation import (
    ObjectiveConfig as _ObjectiveConfig,
    action_move_cost as _action_move_cost,
    action_wait_cost as _action_wait_cost,
    evaluate_fleet as _evaluate_fleet,
    static_lower_bound_move_cost as _static_lb_move_cost,
)
from reservations import Reservations as _ReservationsV3, validate_fleet_paths as _validate_fleet_paths


def cost_to_go_v3(g, goal, mode="full", obj=None, ep=None):
    """Exact static lower-bound cost-to-go h(v, heading) for the unified v3 objective."""
    obj = obj or _ObjectiveConfig()
    ep = ep or _EnergyParams()
    obj.validate()
    ep.validate()
    rev = {}
    for v, outs in g.items():
        for u, k in outs:
            rev.setdefault(u, []).append((v, k))
    dist = {(goal, h): 0.0 for h in range(4)}
    pq = [(0.0, goal, h) for h in range(4)]
    heapq.heapify(pq)
    while pq:
        c, u, hu = heapq.heappop(pq)
        if c > dist.get((u, hu), 1e18):
            continue
        for v, k in rev.get(u, []):
            if k != hu:
                continue
            for hv in range(4):
                nc = c + _static_lb_move_cost(hv, k, mode, obj, ep)
                if nc < dist.get((v, hv), 1e18):
                    dist[(v, hv)] = nc
                    heapq.heappush(pq, (nc, v, hv))
    return dist


def plan_v3(g, start, h0, goal, res, h_tab, mode="full", obj=None, ep=None, t_max=250, t_start=0):
    """Space-time A* using the unified v3 objective and v3 Reservations."""
    obj = obj or _ObjectiveConfig()
    ep = ep or _EnergyParams()
    if (start, h0) not in h_tab:
        return None
    s0 = (start, h0, t_start)
    best, parent, spd = {s0: 0.0}, {}, {}
    pq = [(h_tab[(start, h0)], 0.0, s0)]
    while pq:
        _, gc, s = heapq.heappop(pq)
        if gc > best.get(s, 1e18):
            continue
        v, h, t = s
        if v == goal and res.parkable(v, t):
            seq = [s]
            while seq[-1] in parent:
                seq.append(parent[seq[-1]])
            seq = seq[::-1]
            return [(a, b, c, spd.get((a, b, c))) for (a, b, c) in seq]
        if t >= t_max:
            continue
        nxt = []
        if res.vfree(v, t + 1):
            nxt.append(((v, h, t + 1), _action_wait_cost(mode, obj, ep), None))
        speeds = ep.speeds if mode == "full" else (ep.vmax,)
        for w, k in g.get(v, []):
            for sp in speeds:
                kin = _move_kinematics(h, k, sp, ep)
                dur = kin["dur_steps"]
                if t + dur > t_max:
                    continue
                if not all(res.vfree(v, t + i) for i in range(1, dur)):
                    continue
                if not (res.vfree(w, t + dur) and res.efree(v, w, t, dur)):
                    continue
                pr = res.reservation_pressure(v, w, t, window=obj.window) if (mode == "full" and obj.kappa > 0) else 0.0
                c = _action_move_cost(h, k, sp, mode, obj, ep, pressure=pr)
                nxt.append(((w, k, t + dur), c, sp))
        for s2, c, sp in nxt:
            g2 = gc + c
            if g2 < best.get(s2, 1e18):
                best[s2] = g2
                parent[s2] = s
                spd[s2] = sp
                heapq.heappush(pq, (g2 + h_tab[(s2[0], s2[1])], g2, s2))
    return None


def prioritized_v3(
    g, agents, order, mode="full", h_cache=None, obj=None, ep=None,
    t_max=250, headway_steps=0, start_reserve_steps=0
):
    """Run sequential prioritised Space-Time A* under the unified v3 objective."""
    obj = obj or _ObjectiveConfig()
    ep = ep or _EnergyParams()
    res = _ReservationsV3(headway_steps=headway_steps)
    paths = {}
    for pos_idx, i in enumerate(order):
        start, h0, goal = agents[i]
        h_tab = (h_cache or {}).get((goal, mode)) or cost_to_go_v3(g, goal, mode, obj, ep)
        if start_reserve_steps > 0:
            tmp_res = res.clone()
            tmp_res.add_start_locks([agents[j][0] for j in order[pos_idx + 1:]], start_reserve_steps)
            path = plan_v3(g, start, h0, goal, tmp_res, h_tab, mode, obj, ep, t_max=t_max)
        else:
            path = plan_v3(g, start, h0, goal, res, h_tab, mode, obj, ep, t_max=t_max)
        if path is None:
            return None, None
        res.add(path)
        paths[i] = path
    return paths, res


def compute_priority_orders(g, agents, K=10, strategy="random", seed=0, h_cache=None, mode="full", obj=None, ep=None):
    """Generate deterministic priority orders for Best-of-K coordination."""
    rng = random.Random(seed)
    n = len(agents)
    ids = list(range(n))
    if strategy == "random":
        orders = []
        for _ in range(K):
            o = list(ids)
            rng.shuffle(o)
            orders.append(o)
        return orders
    h_cache = h_cache or {(a[2], mode): cost_to_go_v3(g, a[2], mode, obj, ep) for a in agents}
    lb_costs = [h_cache[(a[2], mode)].get((a[0], a[1]), 1e18) for a in agents]
    if strategy == "shortest_first":
        return [sorted(ids, key=lambda i: (lb_costs[i], i))]
    if strategy == "longest_first":
        return [sorted(ids, key=lambda i: (-lb_costs[i], i))]
    if strategy == "most_constrained":
        deg = [len(g.get(a[0], [])) + len(g.get(a[2], [])) for a in agents]
        return [sorted(ids, key=lambda i: (deg[i], -lb_costs[i], i))]
    if strategy == "mixed":
        orders = [
            sorted(ids, key=lambda i: (lb_costs[i], i)),
            sorted(ids, key=lambda i: (-lb_costs[i], i)),
            sorted(ids, key=lambda i: (len(g.get(agents[i][0], [])) + len(g.get(agents[i][2], [])), -lb_costs[i], i)),
        ]
        while len(orders) < K:
            o = list(ids)
            rng.shuffle(o)
            orders.append(o)
        return orders[:K]
    raise ValueError(f"Unknown priority strategy: {strategy}")


def best_of_k_v3(
    g, agents, K=10, mode="full", strategy="random", seed=0, obj=None, ep=None,
    t_max=250, headway_steps=0, start_reserve_steps=0
):
    """Try K priority orders and return the lowest J_search valid plan (or None)."""
    obj = obj or _ObjectiveConfig()
    ep = ep or _EnergyParams()
    h_cache = {(a[2], mode): cost_to_go_v3(g, a[2], mode, obj, ep) for a in agents}
    orders = compute_priority_orders(g, agents, K=K, strategy=strategy, seed=seed, h_cache=h_cache, mode=mode, obj=obj, ep=ep)
    best_paths, best_res, best_eval, best_c = None, None, None, 1e18
    for order in orders:
        paths, res = prioritized_v3(
            g, agents, order, mode=mode, h_cache=h_cache, obj=obj, ep=ep,
            t_max=t_max, headway_steps=headway_steps, start_reserve_steps=start_reserve_steps
        )
        if paths is None:
            continue
        ev = _evaluate_fleet(paths, mode=mode, obj=obj, ep=ep)
        if ev["J_search"] < best_c:
            best_paths, best_res, best_eval, best_c = paths, res, ev, ev["J_search"]
    return best_paths, best_res, best_eval, h_cache


def repair_v3(
    g, agents, paths, mode="full", iters=30, k=2, seed=0, h_cache=None,
    obj=None, ep=None, t_max=250, headway_steps=0
):
    """LNS-style local repair using exact unified fleet objective and conflict validation."""
    obj = obj or _ObjectiveConfig()
    ep = ep or _EnergyParams()
    rng = random.Random(seed)
    h_cache = h_cache or {(a[2], mode): cost_to_go_v3(g, a[2], mode, obj, ep) for a in agents}
    best = {i: list(p) for i, p in paths.items()}
    best_c = _evaluate_fleet(best, mode=mode, obj=obj, ep=ep)["J_search"]
    res = _ReservationsV3(headway_steps=headway_steps)
    for p in best.values():
        res.add(p)

    ids = list(range(len(agents)))
    for _ in range(iters):
        subset = rng.sample(ids, min(k, len(ids)))
        trial_res = res.clone()
        for i in subset:
            trial_res.remove(best[i])
        trial = dict(best)
        rng.shuffle(subset)
        ok = True
        for i in subset:
            start, h0, goal = agents[i]
            p_new = plan_v3(g, start, h0, goal, trial_res, h_cache[(goal, mode)], mode=mode, obj=obj, ep=ep, t_max=t_max)
            if p_new is None:
                ok = False
                break
            trial_res.add(p_new)
            trial[i] = p_new
        if ok:
            valid, _ = _validate_fleet_paths(trial, headway_steps=headway_steps)
            if valid:
                c = _evaluate_fleet(trial, mode=mode, obj=obj, ep=ep)["J_search"]
                if c < best_c - 1e-9:
                    best, res, best_c = trial, trial_res, c
    return best


def detect_wait_for_cycles(paths):
    """Detect directed wait-for cycles among agents in a multi-AGV plan."""
    if not paths:
        return []
    max_t = max(p[-1][2] for p in paths.values())
    pos_at = {}
    next_target = {}
    for aid, p in paths.items():
        for idx, (v, _, t, _) in enumerate(p):
            pos_at[(aid, t)] = v
            if idx + 1 < len(p):
                next_target[(aid, t)] = p[idx + 1][0]
    cycles = []
    for t in range(max_t):
        occ = {pos_at[(aid, t)]: aid for aid in paths if (aid, t) in pos_at}
        adj = {}
        for aid in paths:
            if (aid, t) in pos_at and (aid, t) in next_target:
                cur_v = pos_at[(aid, t)]
                nxt_v = next_target[(aid, t)]
                if nxt_v == cur_v:
                    # Waiting: check if the next distinct vertex along path is occupied
                    p = paths[aid]
                    future = [s[0] for s in p if s[2] > t and s[0] != cur_v]
                    if future and future[0] in occ and occ[future[0]] != aid:
                        adj[aid] = occ[future[0]]
        # Cycle check in functional graph adj
        seen = set()
        for start_id in adj:
            if start_id in seen:
                continue
            path_ids, cur = [], start_id
            while cur in adj and cur not in path_ids and cur not in seen:
                path_ids.append(cur)
                cur = adj[cur]
            if cur in path_ids:
                cyc = path_ids[path_ids.index(cur):]
                cycles.append((t, cyc))
            seen.update(path_ids)
    return cycles


def replan_blocked_edge(
    g, agents, paths, blocked_edge, block_step, mode="full", obj=None, ep=None,
    t_max=250, headway_steps=0
):
    """Event-triggered replanning when `blocked_edge = (u, w)` becomes blocked at `block_step`."""
    obj = obj or _ObjectiveConfig()
    ep = ep or _EnergyParams()
    u_blk, w_blk = blocked_edge
    # Build updated graph with edge removed in both directions
    g_new = {
        v: [(w, k) for (w, k) in outs if not ({v, w} == {u_blk, w_blk})]
        for v, outs in g.items()
    }
    # Determine state of each agent at block_step and whether its remaining path uses blocked_edge
    affected = []
    new_paths = {}
    res = _ReservationsV3(headway_steps=headway_steps)
    for aid, p in paths.items():
        prefix = [s for s in p if s[2] <= block_step]
        if not prefix:
            prefix = [p[0]]
        uses_blocked = any(
            t >= block_step and ({v, w} == {u_blk, w_blk})
            for (v, _, t, _), (w, _, _, _) in zip(p, p[1:])
        )
        if uses_blocked:
            affected.append((aid, prefix))
        else:
            new_paths[aid] = p
            res.add(p)

    # Replan affected agents from their state at end of prefix
    for aid, prefix in affected:
        cur_v, cur_h, cur_t, _ = prefix[-1]
        goal = agents[aid][2]
        h_tab = cost_to_go_v3(g_new, goal, mode=mode, obj=obj, ep=ep)
        # Add prefix reservations temporarily? No, prefix is <= block_step; unaffected paths already reserved.
        # Reserve prefix steps < cur_t so other affected agents don't collide with prefix
        res.add(prefix)
        res.park.pop(cur_v, None)  # Not parked at cur_v!
        suffix = plan_v3(g_new, cur_v, cur_h, goal, res, h_tab, mode=mode, obj=obj, ep=ep, t_max=t_max, t_start=cur_t)
        if suffix is None:
            return None, g_new
        combined = prefix[:-1] + suffix
        res.remove(prefix)
        res.add(combined)
        new_paths[aid] = combined
    return new_paths, g_new
