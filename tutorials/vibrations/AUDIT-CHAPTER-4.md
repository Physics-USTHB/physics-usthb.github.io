# Vibrations quality audit — Chapter 4

Scope: V04-01–40, free oscillations of systems with two degrees of freedom. Independently written course-aligned exercises, not claimed to reproduce official TD sheets. The review retains the small-motion, passive, linear models and distinguishes reference undamped modes from damped dynamics.

| Exercise | Physics and learning review |
|---|---|
| 01 | Sum and difference coordinates; in-phase mode leaves the coupling spring undeformed. |
| 02 | Midpoint attachment contributes half the rod length, not the full length; added moving block/pendulum view. |
| 03 | Pivoted bar inertia, constant gravity balancing torque, vertical spring notation standardized; animated bar and mass. |
| 04 | Opposite mass displacements imposed by linkage; independently rotating pulley; sufficient static preload stated; rope-end animation. |
| 05 | Unequal heave/pitch arms and signed cross stiffness; support locations now follow relative arms. |
| 06 | Asymmetric spring chain and positive stiffness determinant. |
| 07 | Indirect grounding removes rigid translation. |
| 08 | Free masses: reduced mass and conserved momentum; initial lower-mode velocity now demonstrates uniform translation. |
| 09 | Independent frequencies cross; ordering does not identify a particular physical mass; repeated basis nonuniqueness. |
| 10 | Equal pendulums, unstrained bob spring and equal/opposite angular modes. |
| 11 | Unequal lengths and attachment fractions; spring assumed unstrained and rod lengths shown proportionally. |
| 12 | Absolute-angle double pendulum and inertial coupling; relative rod lengths now represented. |
| 13 | Sprung cart and pendulum; mixed kinetic term retained. |
| 14 | Free cart: conserved momentum, reduced angular inertia and zero-frequency drift now directly observable. |
| 15 | Independent rotors with flexible shaft and grounded torsional stiffness. |
| 16 | Free shaft: conserved angular momentum and uniform rotation with initial modal velocity. |
| 17 | Elastic external gear coupling, positive cross stiffness and counterclockwise indicators; gear-radius ratio reflected in drawing. |
| 18 | Solid-cylinder rolling inertia; corrected clockwise rotation for rightward translation. |
| 19 | Sphere inertia 7m/5 and adequate static friction clarified. |
| 20 | Compliant rack, independent rotor and block; moving view and calculated rack extension. |
| 21 | Elastic pendulum: radial/angular decoupling to quadratic order; added variable-length animation, no claim of nonlinear internal resonance. |
| 22 | Distributed rod inertia and gravity at each centre; projected rod lengths and slight visual separation of coaxial rods. |
| 23 | Liquid inertia, hydrostatic stiffness and area conversion; membrane force transmission clarified; equal/opposite liquid levels animated. |
| 24 | Two lossless meshes and shared capacitor charge difference; electrical units retained. |
| 25 | Mutual inductance sign, positive magnetic energy and frequency invariance under sign reversal. |
| 26 | Relative platform coordinate produces cross inertia; added motion showing absolute mass displacement x+u. |
| 27 | Symmetric heave/pitch modes; pure modes remain valid at coincidence but are not unique. |
| 28 | Quarter-car bounce and hop; release displacement or rate bounded analytically so tire compression remains at least half its static value. |
| 29 | Beam end coordinates and off-diagonal inertia; springs attached at beam ends, equilibrium loads balanced. |
| 30 | Perpendicular guide projections and vanishing cross coefficient at endpoint angles; added moving guide view. |
| 31 | Common uncoupled frequency, mass-weighted opposite mode, signed amplitude ratio. |
| 32 | Avoided crossing and minimum squared-frequency gap; distinguish frequencies from squared frequencies. |
| 33 | Pure lower-mode preparation; upper modal coefficient vanishes by mass orthogonality. |
| 34 | Full beat period and amplitude exchange; simultaneous coordinate comparison added. |
| 35 | Mass normalization and modal energy partition; modal-energy graph added. |
| 36 | Proportional damping and independent modal equations; damping elements shown only when active. |
| 37 | Repeated undamped frequencies; physically selected sum and difference directions now displayed and used for initial states, showing undamped sum and damped difference. |
| 38 | Nonproportional damping and full coupled integration; modal energies can exchange, total energy decreases. |
| 39 | Relative damper, nonnegative dissipated power and zero loss at equal velocities; power graph added. |
| 40 | Synthetic inverse identification under equal mass and stiffness assumptions; two frequencies identify only the stated two unknowns. |

## Verification

Final Chapter 4 regression suite passed 4,506 parameter evaluations, 9,012 eigenmode residual checks, 33 physics benchmark groups, 108 modal versus direct numerical integration comparisons, 600 time-response configurations with 363,075 sampled states, 40 simulated student workflows, 40 playback workflows and 128 targeted audit assertions. Maximum normalized eigenmode residual 1.74e-12, maximum tested relative conservative-energy drift 1.55e-15. The added checks include rigid drift for all three zero-mode models, damping-selected modes at repeated frequencies, 80 quarter-car initial-state/contact cases, modal-energy sum and nonnegative damping power for all exercises, and fragment navigation. The Chapter 5 regression suite also passed following the shared-core changes.

All 40 exercises have normal-mode and time-response laboratories. There are 38 illustrative mechanical-motion views; the two electrical exercises retain circuit schematics and charge/current plots rather than mechanical animation. New options include initial velocity along the lower reference mode, joint coordinate comparison (separate peak normalization when units differ), reference modal energies and instantaneous dissipation. Mixed-coordinate mode diagrams show numerical components rather than directly comparable physical distances. Small-motion and preload assumptions remain necessary; physical drawings are schematic and not dimensionally exact. Numerical grading does not assess symbolic derivations.

Added a Chromium acceptance test for all 40 exercises at 1440×900, 390×844 and 320×720 viewports and included it in the read-only PR workflow. Direct GitHub checkout from the browser environment still fails DNS resolution. Browser execution and visual, device and accessibility certification remain unconfirmed. No merge or live publication.
