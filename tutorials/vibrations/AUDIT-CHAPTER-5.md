# Vibrations quality audit — Chapter 5

Scope: V05-01–40, forced oscillations of systems with two degrees of freedom. Independently written exercises are reviewed against their stated idealized models; this is not a certification against verbatim official TD sheets.

| Exercise | Physics and learning review |
|---|---|
| 01 | Independent pulley and mass coordinates; reflected stiffness and rope preload assumption; calculated compliant extension and motion view. |
| 02 | Generalized bob torque Fℓ₁, unequal pendulum lengths and linear spring attachment; relative lengths represented. |
| 03 | Driving-point velocity impedance F/(iΩQ₁), passive real part and complex elimination. |
| 04 | Equal forces select the in-phase mode; no coupling extension in stationary motion. |
| 05 | Opposite forces select the antisymmetric mode; coupling amplitude twice individual amplitude. |
| 06 | Driven lower pole gives secular growth; unforced higher pole admits a compatible bounded particular solution with arbitrary free component set to zero. Requested evaluation time included in playback. |
| 07 | Mass-normalized modal force projection and reconstruction. |
| 08 | Reciprocity of complex cross receptance, not just amplitude. |
| 09 | Signed drive phase and complex superposition; phasor readouts added. |
| 10 | Absolute common-base coordinates and frequency-dependent equivalent force; physical moving-support energy and power and motion view added. |
| 11 | Separate phased support inputs; relative damper rates included in actual dissipation and animated support paths. |
| 12 | Absolute double-pendulum angles, cross inertia and proportional dissipation; relative lengths represented. |
| 13 | Sprung cart inertia and bob horizontal phasor X+ℓΘ; small-angle limitation. |
| 14 | Shaft torque proportional to complex relative twist; same-sense rotor signs. |
| 15 | External compliant gear mesh, positive cross stiffness and counterclockwise indicators. |
| 16 | Effective rolling inertia 3m/2; adequate static friction specified. |
| 17 | Independently driven rotor, unforced block, compliant extension x−Rθ; moving view added. |
| 18 | Eccentric force excites heave and pitch; attachment amplitudes are complex sums. |
| 19 | Quarter-car forcing includes tire damping and road velocity; minimum sampled normal reaction reported with explicit contact-loss warning. Bilateral linear simulation is not a unilateral contact solver. |
| 20 | Unbalance force scales as Ω²; sweep recomputes input at each frequency. |
| 21 | Exact harmonic cancellation in primary coordinate; persistent undamped transients distinguished. |
| 22 | Primary damping alone preserves exact absorber zero. |
| 23 | Absorber damping fills notch; suppression is conditional, not universal. |
| 24 | Mistuning and comparison to bare primary; tuning frequency explicitly sampled. |
| 25 | Grounded-secondary antiresonance, D₂₂=0 with nonzero determinant. |
| 26 | Minimum auxiliary mass from allowed displacement amplitude (half peak-to-peak stroke); no guarantee for transient clearance. |
| 27 | Mass-ratio-dependent coupled frequency splitting and intervening zero. |
| 28 | Ground reaction includes ground spring and damper, not the internal coupling force directly. |
| 29 | Nonproportional damping cross term; full coupled complex solution retained. |
| 30 | Rayleigh damping diagonalizes in reference modal basis; independent modal transfer functions verified. |
| 31 | Cycle input work equals viscous dissipation; physical power and time plots added. |
| 32 | Shared capacitor charge difference, farad conversion, mesh current derivative. |
| 33 | Mutual inductance sign and uncoupling limit, resistor power. |
| 34 | U-tube effective mass and hydrostatic stiffness, membrane and ideal linkage clarified; opposite surface shifts animated. |
| 35 | Relative common-base coordinates; absolute motion reconstructed, and physical energy/power verified against exercise 10. |
| 36 | Inverse dynamic stiffness reconstructed from two synthetic independent receptance measurements. |
| 37 | Coupling stiffness inferred from driving-point zero only under specified secondary damping assumptions. |
| 38 | Coordinated force phasors cancel secondary harmonic displacement; actuator phasors held fixed across sweep. |
| 39 | Damped absorber comparison with bare primary; response ratio curve and unity reference added, not a globally optimal design claim. |
| 40 | Phased rear/front road motion, unequal support arms, actual relative mount losses and physical input power. |

## Verification

Final Chapter 5 suite: 4,730 parameter evaluations; 91,124 complex-equation residual checks; 120 frequency-sweep configurations, 40,944 nonsingular or compatible response samples and 22 omitted driven singular samples; 237 time-response configurations with 198,451 sampled states; 120 smaller-step transient comparisons; 23 physics benchmark groups; 40 simulated student, playback and frequency workflows; 173 targeted audit assertions. Maximum normalized dynamic-stiffness residual 5.22e-15; equivalent power-balance error 2.19e-14; physical instantaneous energy-balance finite-difference error 7.43e-7; transient comparison error 9.91e-7.

The new tests check compatible singular modes, physical instantaneous and cycle-average energy balance, absolute/relative coordinate equivalence, absorber tuning samples and requested resonance time. All five mathematical and simulated-interface regression suites passed again after final integration.

All forty exercises retain time and frequency laboratories; 38 have illustrative mechanical animation. The electrical exercises use circuit schematics and charge/current graphs. Physical plots include moving-support work and relative damper losses; separate equivalent-coordinate energy and power plots remain available. Absorber ratio comparison uses the linear bare-primary model; at its undamped pole the plotted zero ratio represents a limiting comparison, not a finite bare response. Frequency sampling is refined near reference modes but is not a guaranteed global peak search. Linearization, preload, rolling and contact assumptions remain necessary. Numerical grading does not certify written derivations.

Added Chapter 5 Chromium acceptance at 1440×900, 390×844 and 320×720 to the read-only verification workflow. Direct retrieval from raw.githubusercontent.com was retried and failed DNS resolution. Browser execution, visual inspection, real-device and accessibility validation remain unconfirmed. No merge or publication.
