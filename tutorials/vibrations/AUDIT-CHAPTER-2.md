# Vibrations quality audit — Chapter 2

Scope: V02-01–60. Review uses the current development branch, retaining the independently authored models and prior corrections. The exact official TD sheets are not the basis of this review.

| Exercise | Physics and learning review |
|---|---|
| 01 | Series/parallel/mixed stiffness; compare all three responses under equal release displacement. |
| 02 | Constant-tension idealization; exact acceleration distinguished from linear stiffness. |
| 03 | Archimedes equilibrium; partial immersion and neglected added mass explicitly limit the model. |
| 04 | Eccentric disc inertia and gravitational torsional stiffness. |
| 05 | Upper mass destabilizes; allowed settings preserve positive stiffness. |
| 06 | Hanging, inverted and horizontal rod stiffness; clarified vertical-axis gravity torque. Signed squared frequencies distinguish instability; no time trace. |
| 07 | Classical charge sphere: cubic radius dependence and scaled SI checkpoints; no atomic-scale time trace. |
| 08 | Axial electrostatic stability, guide restriction and unit conversions. |
| 09 | Finite-well barrier and three energy regimes; exact piecewise motion added, with explicit threshold rest convention and consistent zero plateau speed. |
| 10 | Finite smooth barrier; distinguish threshold approach from strict crossing; local linear trace. |
| 11 | Exact isochronous half-line motion, positive inner turning point, energy. |
| 12 | Log decrement, peak interval and reconstructed positive maxima; synthetic data. |
| 13 | Rolling inertia, centre damping and critical coefficient. |
| 14 | Squared moment arms and positive inferred damping over specified ranges. |
| 15 | Signed initial conditions and arbitrary phase; zero-amplitude degeneracy. |
| 16 | Energy exchange and direction ambiguity from energy alone. |
| 17 | Clockwise phase ellipse, velocity semiaxis and area units. |
| 18 | Gravity changes extension, not ideal frequency. |
| 19 | Inclined guide and equilibrium shift; reduced-coordinate playback. |
| 20 | Two parallel series branches and massless-junction reduction. |
| 21 | Lever ratio squared in stiffness, unsquared in frequency. |
| 22 | Distributed spring effective mass m_s/3 explicitly approximate. |
| 23 | Stepped-pulley angular inertia; release amplitude now bounded to maintain positive spring extension and hanging-rope tension. Animated separate drum radii and calculated tension. |
| 24 | Sphere/cylinder/hoop frequency ranking and common release comparison. |
| 25 | Distributed rod and concentrated mass inertia; revised motion view places point mass at a/L. |
| 26 | Optimal physical-pendulum pivot and divergent period at zero offset. |
| 27 | Rigid common shaft implies a single coordinate. |
| 28 | Eccentric pivot parallel-axis inertia and gravity torque. |
| 29 | External gear constraint with signed angular ratio and reflected inertia. |
| 30 | Top tangential cord gives doubled displacement and quadrupled stiffness; taut-cord idealization retained. |
| 31 | Exact preloaded oblique spring force and degenerate quartic minimum. |
| 32 | Symmetric spring bifurcation and stable outer minima; nonlinear motion. |
| 33 | Collinear preload contributes geometric stiffness; exact nonlinear motion. |
| 34 | U-tube moving mass, pressure difference and opposite surface motion. |
| 35 | Absolute gas pressure and unit conversions; both thermodynamic traces. |
| 36 | Local variable waterline area and positive immersed volume at bounds. |
| 37 | Exact bead acceleration versus linear period; playback now integrates nonlinear equation and depicts circular guide rather than a suspended point mass. |
| 38 | Parabolic metric and velocity-squared term; local harmonic playback. |
| 39 | Prescribed rotation, centrifugal softening and positive equilibrium radius. |
| 40 | Duffing leading frequency approximation explicitly distinguished from nonlinear numerical response. |
| 41 | Double-well curvature, barrier and smooth separatrix threshold. |
| 42 | Exact elliptic-integral period and nonlinear pendulum trace; animation fits the vertical frame across large angles. |
| 43 | LC charge/current, SI conversion and energy conservation. |
| 44 | Underdamped response with arbitrary initial state. |
| 45 | Critical repeated root; nonoscillatory does not universally mean monotonic. |
| 46 | Stable evaluation of slow overdamped root and two time constants. |
| 47 | Comparison of three damping regimes for a specified release condition. |
| 48 | Instantaneous energy loss is c v², not a universal pure exponential. |
| 49 | Rotational damping dimensions and critical coefficient. |
| 50 | Unequal lever arms reflected independently into stiffness and damping. |
| 51 | Gear ratio squared in reflected damping and inertia. |
| 52 | Direct, linked and inclined dampers; velocity projection. |
| 53 | RLC critical resistance and scaled charge checkpoints. |
| 54 | Piecewise Coulomb response and static sticking band. |
| 55 | Quadratic drag force sign and cubic dissipated power. |
| 56 | Multiple-period decrement; playback spans the final measured peak. |
| 57 | Envelope half-life and correct amplitude prefactor; adequate trace duration. |
| 58 | Two measured rates identify both coefficients under assumed linear model. |
| 59 | Independent first-order standard uncertainty, not a confidence interval. |
| 60 | Three candidate peak laws; weak quadratic approximation and limited identifiability. Discrete parameter study; no time trace. |

## Verification

The revised Chapter 2 regression suite passed 6,686 parameter evaluations, 43 physics benchmark groups, 40 analytical versus numerical response comparisons, 171 trace configurations (115,392 sampled states), 60 simulated student workflows, 57 playback workflows and 63 targeted audit assertions. The maximum tested relative conservative-energy drift was 1.63e-11; maximum absolute analytical versus numerical state discrepancy was 1.06e-12 in the corresponding coordinate or rate units. The 63 assertions include prior branch corrections, finite-well regimes, positive rope tension across 32 extreme combinations, exact circular-guide motion, fragment navigation and discrete model plots.

There are 57 time-response laboratories and 27 illustrative moving physical views. The remaining exercises use schematics and interactive parameter studies; three (06, 07, 60) have no time trace. A linearized trace is not an exact nonlinear simulation unless specifically labelled. No claims of dimensional visual fidelity or real measured data.

A Chromium acceptance test for all 60 exercises at three viewport sizes is committed and included in the read-only verification workflow. It checks layout, keyboard controls, answers, variant reset, playback, graph visibility and progress isolation. Its execution has not been confirmed; no completed GitHub Actions result was available. Full browser, real-device and accessibility testing remains outstanding. No merge or publication.
