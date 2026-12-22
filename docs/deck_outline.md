# Presentation Outline: P11_AGV_Routing_Presentation.pptx

Total slides: 10

## Slide 1: (No title)
RAMANUJAN MATHMODE'2026  ·  PROBLEM P11
Smarter Routes for AGV Fleets
Turn- and energy-aware, conflict-free routing using graph theory
Graph-Theoretic Pathfinding and Intelligent Navigation for Autonomous Robots
Team: HARISH NARAYANAAN V·  SHANMUGAVADIVU M·  SWETHASRI
Live demo: harishnarayanaan-prog.github.io/agv-router-mathmode

**Numbers found:** 2026, 1

---

## Slide 2: (No title)
The problem: shortest is not always best
2
AGVs in warehouses and campuses are usually routed by distance only.
A real robot must stop, rotate and restart at every turn. Turns cost time and battery.
Many robots share the same aisles and must never collide or block each other.
Problem statement
Find conflict-free routes for a fleet that use little time and energy, and keep working when a path is blocked.
Staircase: 6 m, 5 turns
L-route: 6 m, 1 turn
Same distance. The L-route is 38% faster and uses 25% less energy (toy parameters). A distance-only planner sees a tie. Orange dots = turns.

**Numbers found:** 2, 6, 5, 6, 1, 38%, 25%

---

## Slide 3: (No title)
Three ideas we build on
3
1. A map is a graph
Dots are places, links are corridors. Each link has a cost: distance, time or energy.
A route is a path through the graph. Its cost is the sum of its links.
2. Shortest path
Dijkstra finds the cheapest route by exploring outward. A* is the faster version.
It adds a guess of the cost left. If the guess is never too optimistic, A* still returns the best route.
3. Robots have a heading
Entering a place facing north is not the same as facing east: turning costs time and energy.
So the robot’s state is (place, heading, time), not just a place.

**Numbers found:** 3, 1, 2, 3

---

## Slide 4: (No title)
The mathematical model: what one move costs
4
For one move along a corridor of length d, at speed q, turning by angle Δθ first:
Time:     T = d/q + Δθ/ω + tstop · [turn]
Energy:  E = (a0 + a2 q2) d + β Δθ + γ · [turn]
Cost:      wt · T + we · E
Best speed:  q* = ∛( wt / (2 a2 we) )
Time: drive time, plus rotate time, plus a stop and restart delay if the robot turns.
Energy: driving costs more at high speed (q squared), each radian turned costs energy, and each stop-start has a fixed cost.
One dial, we, trades speed against battery.
Setting the slope of the cost to zero gives the best speed. The simulation picked exactly the speeds this formula predicts.

**Numbers found:** 4, 2

---

## Slide 5: (No title)
Why we can trust the answer
5
A guess that never lies
Our A* guess is the exact best cost for the robot alone, ignoring others. It never overestimates and obeys the triangle rule, so A* returns the best route for each robot.
Checked: 14,400 tests, 0 violations.
A certified quality bound
Add up each robot’s best possible cost. No fleet can beat that total.
So our plans are within 2.7% (4 robots) to 7.0% (10 robots) of the best possible on the test map, at most.
Why turns matter
In an m by n grid, a random shortest route turns on average 2mn/(m+n) times. On a 10 by 10 grid that is 10 turns, versus 1 for the best route.
Distance-only planning leaves that to chance.

**Numbers found:** 5, 14, 400, 0, 2.7%, 4, 7.0%, 10, 10, 10, 10, 1

---

## Slide 6: (No title)
Many robots, no collisions
6
Time-expanded map: one copy of the map for every second. A robot moves or waits from one copy to the next.
A reservation table records which cell and corridor each robot books at each second.
Robots are planned one by one. Each avoids what earlier robots booked.
Three clashes are forbidden: same cell, swapping places, following too close.
We try 10 random orders and keep the cheapest plan.
Orange robot booked its path first. The teal robot waits one second, then follows.

**Numbers found:** 6, 10

---

## Slide 7: (No title)
How we built it
7
Map to graph
Grid cells and corridors; blocked cells removed
→
Cost to go
Backward Dijkstra gives the exact guess for A*
→
Plan each robot
A* over (cell, heading, time) with the reservation table
→
Best of 10 orders
Keep the cheapest conflict-free fleet plan
→
Measure and show
Energy, time, turns, waits, quality bound, live replanning
Python reference code with tests; the same planner runs in the browser (JavaScript), checked for matching results.
Hosted free on GitHub Pages: open the link, no install. Sliders for fleet size, energy weight and orders tried; click a cell to block it and the fleet replans.
Speed: about 1.2 s to plan 20 robots on a 12 by 12 map (best of 10 orders, Python).

**Numbers found:** 7, 10, 1.2, 20, 12, 12, 10

---

## Slide 8: (No title)
Results: what each idea buys
8
Turn awareness cuts weighted cost 3% to 5% versus distance-only; a fairer distance-only baseline is 4.4% to 5.5% worse.
One random order solved 22 of 30 hard cases; best of 10 orders solved all 30 (8×8, 10 robots).
Negative result: a congestion penalty gave no benefit, so we report it as optional.
30 random cases per setting. Confidence intervals are in the repo.

**Numbers found:** 8, 3%, 5%, 4.4%, 5.5%, 22, 30, 10, 30, 8, 8, 10, 30

---

## Slide 9: (No title)
How it helps the robots and the company
9
For the robots
• Fewer stop-rotate-restart cycles: smoother motion (less wear is expected, not measured).
• A speed dial: run fast or save battery.
• Plans are collision-free by construction.
• Replans around a blocked aisle in a fraction of a second.
For the company
• Less time and battery per trip: 3% to 6% lower weighted cost in our tests.
• Collision-free schedules by construction.
• A known quality bound: you can see how far a plan is from the best possible.
• Software only: it runs on the existing fleet and map.

**Numbers found:** 9, 3%, 6%

---

## Slide 10: (No title)
How this solves the problem, and where it stops
10
Problem statement  →  our answer
Graph-theoretic: map as a graph, Dijkstra and A*, time-expanded graph.
Pathfinding: best route per robot, with a quality bound.
Intelligent navigation: many robots, speed choice, replanning when blocked.
Honest limits
Simulation only; parameters are assumed.
Priority planning is not guaranteed optimal; we measure the gap.
Congestion penalty did not help.
Next: real AGV calibration, throughput tests.
Try it now: harishnarayanaan-prog.github.io/agv-router-mathmode
Code: github.com/harishnarayanaan-prog/agv-router-mathmode

**Numbers found:** 10

---
