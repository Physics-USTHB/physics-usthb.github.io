# Vibrations quality audit — Chapter 1

Scope: V01-01–30, on the development branch. Independently written exercises are reviewed for consistency with Lagrangian mechanics rather than exact reproduction of official handouts.

| Exercise | Review focus | Outcome |
|---|---|---|
| V01-01 | Circular constraint, stable/unstable equilibria, exact nonlinear dynamics | Existing model retained; random variant, grading and cross-tab progress improved. |
| V01-02 | Spherical metric, cyclic azimuth and gravity sign | Bilateral constraint and kinetic-energy question clarified. |
| V01-03 | Rigid-body DOF and sphere inertia | Derivation retained; fixed-point configurations are illustrative. |
| V01-04 | Reduced mass, five DOF and centre of mass | Diagram now places G according to mass ratio. |
| V01-05 | Spring force, energy and frequency | Signed velocity wording and near-zero grading corrected. |
| V01-06 | Exact pendulum dynamics and radial reaction | Equations retained; rod permits compression by assumption. |
| V01-07 | No-slip rolling, friction and minimum coefficient | Equations retained; static-friction assumption explicit. |
| V01-08 | Dry friction during downhill motion | Zero applied force no longer draws a misleading force arrow. |
| V01-09 | Signed torque and constant angular acceleration | Wording and requested numerical outputs aligned. |
| V01-10 | Linear drag and terminal speed | Integrated momentum identity checked. |
| V01-11 | Nonlinear pendulum, signed tangential force and dissipation | Exact equation and power identity retained. |
| V01-12 | Elliptic metric and position-dependent inertia | Euler–Lagrange residual and circular limit reviewed. |
| V01-13 | Gravity shift and vertical spring energy | Equilibrium-relative energy retained. |
| V01-14 | Inclined spring and signed extension | Bilateral guide and ideal compression clarified. |
| V01-15 | Oblique spring, nonlinear restoring force and bifurcation | Central stiffness and quartic stable limit retained. |
| V01-16 | Virtual work and torque projection | Zero-force label/arrow suppressed. |
| V01-17 | Distributed rod inertia and physical pendulum | Derivation retained. |
| V01-18 | Disc with eccentric attached mass | Radius and torsional inertia assumptions retained. |
| V01-19 | Rolling constraint and central spring | Geometry responds to displacement and rolling angle. |
| V01-20 | Massive Atwood pulley and unequal tensions | Pulley/rope configuration updated. |
| V01-21 | Compound pulley with different radii | Radii order explicit; drum geometry responds to radius ratio. |
| V01-22 | Top tangential rope and static friction | Force-direction schematic and doubled rope velocity clarified visually. |
| V01-23 | Freely moving wedge, cross inertia and horizontal momentum | Coupled equations retained. |
| V01-24 | Elastic pendulum and polar-coordinate inertia | Ideal axial compression specified; schematic size bounded. |
| V01-25 | Exact nonlinear double pendulum | Both acceleration residuals checked. |
| V01-26 | Prescribed moving support | Inertial velocity and support-acceleration excitation retained. |
| V01-27 | Lever arms and reflected damping/stiffness | Small-angle and critical damping formula retained. |
| V01-28 | Relative viscous coupling | Energy-loss identity retained. |
| V01-29 | Prescribed rotation and centrifugal stiffness | Compression assumption and responsive radial-slot geometry improved. |
| V01-30 | RLC analogy and power balance | Energy versus Rayleigh dissipation units clarified. |

## Verification

Chapter 1 regression suite passed after changes: 3,275 parameter evaluations, 29 benchmark groups, 29 simulated document workflows, 45 circular-guide trajectories and six added audit assertions. Maximum specific-energy drift in the tested circular-guide trajectories: 2.81e-8 J/kg. The landing-page inline script parses successfully.

Browser acceptance test added for all 30 exercises at 1440×900, 390×844 and 320×720. It checks initial motion playback, keyboard range input, exercise selection, answer rejection/acceptance, parameter extremes, variant reset, expanded panels, horizontal overflow, invalid SVG values, local completion and cross-tab progress. A read-only pull-request workflow runs mathematical regressions and this browser test and uploads example screenshots. This browser test has not yet been verified as passing: direct raw GitHub retrieval still fails DNS in the local browser environment, and no completed workflow result is available at the time of this audit.

The audit does not certify assistive-technology support, real-device touch behavior, all rendered labels, or dimensional fidelity. Remaining chapters require the same source, physics and interface review. Shared CSS touch/wrapping changes apply to Chapters 1–5. No exercise count change, merge or live publication.
