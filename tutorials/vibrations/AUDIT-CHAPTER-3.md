# Vibrations quality audit — Chapter 3

Scope: V03-01–50, forced oscillations of one degree of freedom. Review of independent course-aligned exercises on the development branch, not a certification against verbatim official TD sheets.

| Exercise | Physics and learning review |
|---|---|
| 01 | Disc and attached mass inertia, torque phasor and angular response. |
| 02 | Moving damper support: reflected damping and velocity excitation; phase relative to support versus torque. |
| 03 | Seismic instrument: relative coordinate, acceleration forcing and low/high-frequency limits; animation reconstructs absolute position. |
| 04 | Road wavelength to temporal frequency; absolute body displacement and acceleration. |
| 05 | Unbalance force proportional to speed squared; transmitted force and high-speed displacement limit. |
| 06 | Undamped off-resonance particular solution and persistent homogeneous term; time window includes requested evaluation time. |
| 07 | Secular exact resonance; core now also handles arbitrary driving phase and initial conditions. |
| 08 | Near-resonant beats; full envelope period retained even when longer than 120 seconds; adequate sampling of carrier. |
| 09 | Correct phase quadrant and displacement/velocity relationship. |
| 10 | Residual initial conditions for the homogeneous solution; requested time included. |
| 11 | Displacement peak below free damped and undamped frequencies. |
| 12 | Separate velocity and acceleration resonance locations. |
| 13 | Input-power/dissipation equality and peak at the undamped frequency. |
| 14 | Exact half-power product, bandwidth and quality factor; peak and half-power frequencies explicitly sampled. |
| 15 | Monotonic displacement under strong damping; velocity resonance remains. |
| 16 | Oblique force projection, including zero drive at perpendicular alignment; no normalized forced plot at zero amplitude. |
| 17 | Vertical equilibrium shift; ideal spring compression assumption clarified. |
| 18 | Horizontal drive projected onto inclined guide and gravity equilibrium shift. |
| 19 | Torsional dynamic stiffness, torque and angular-rate units. |
| 20 | Physical pendulum inertia and gravitational stiffness; large-angle validity warning. |
| 21 | Separate spring, damper and driving moment arms. |
| 22 | Solid-cylinder rolling inertia; radius control and angular-motion indicator added. |
| 23 | Doubled generalized force from top rope; signed incremental tension about preload; radius control. |
| 24 | Stepped pulley inertia and spring displacement ratios; angular indicator. |
| 25 | Gear constraint and negative generalized torque; opposing angular indicators. |
| 26 | Spring-only moving support; distinct fixed damper support in animation. |
| 27 | Damper-only moving support; possible phase lead and zero static transmission. |
| 28 | Common support: absolute versus relative response and Newton force-balance check. |
| 29 | Independent support phases; exact force cancellation and separately moving support paths. |
| 30 | Moving-pivot pendulum: inertial excitation and small-angle limits. |
| 31 | Vehicle isolation speed, displacement transmissibility and RMS acceleration. |
| 32 | Unbalance displacement resonance above natural frequency; finite high-speed limit. |
| 33 | Force transmissibility and isolation threshold. |
| 34 | Accelerometer calibration: signed estimate clarified and plotted against true acceleration amplitude. |
| 35 | Vibrometer sign reversal, magnitude and phase calibration. |
| 36 | Velocity impedance and reactive cancellation; frequency laboratory added. |
| 37 | Maxwell series branch and internal relaxation state; frequency laboratory added without misrepresenting it as a simple second-order transient. |
| 38 | Signed velocity phase and mean dissipated power. |
| 39 | Exact massless input antiresonance marked on frequency curve; added bounded harmonic motion showing moving mass and fixed force-input point. |
| 40 | Stationary mean kinetic/potential energy and work per cycle. |
| 41 | Series RLC current resonance and resistor power; charge/time laboratory, no mechanical animation. |
| 42 | Parallel RLC admittance and minimum input current. |
| 43 | Prescribed-current actuator; mechanical power distinguished from electrical input. |
| 44 | Step response, final equilibrium and overshoot; requested time included. |
| 45 | Impulse velocity jump, subsequent free motion; irrelevant zero-drive frequency laboratory removed. |
| 46 | Signed Fourier coefficients and truncated stationary response; sampling accounts for third harmonic. |
| 47 | Phase-sensitive harmonic superposition and RMS orthogonality. |
| 48 | Synthetic half-power data and identified damping. |
| 49 | Calibrated complex-response identification; synthetic data shown in diagram. |
| 50 | Chirp phase and resonance crossing; time sampling accounts for highest instantaneous frequency. |

## Verification

Final regression results: 5,686 parameter evaluations; 34 physics benchmark groups; 144 forced analytical-versus-independent-RK4 comparisons (including exact resonance with nonzero phase); 138 time-response configurations and 86,538 sampled states; 122 frequency-curve configurations; 50 simulated student workflows; 46 playback workflows; 41 frequency workflows at defaults; 45 illustrative mechanical-motion views; 15 targeted audit assertions. Maximum absolute analytical/numerical state discrepancy 8.53e-11 in corresponding coordinate or rate units. The revised test checks full beat duration, evaluation-time coverage, antiresonance, calibration, impedance, harmonic sampling and fragment navigation.

All fifty exercises retain parameter studies, worked solutions and numerical checks. Four exercises (36, 37, 42, 49) have no time trace. Nine have no dedicated stationary frequency laboratory at defaults (06, 07, 08, 44, 45, 46, 47, 49, 50); frequency laboratories are intentionally not substituted for nonstationary or singular responses. The charge response in 41 has no mechanical visualization. The animations are illustrative and may use reduced equivalent configurations, not dimensionally exact drawings. Energy plots represent quadratic selected-coordinate energy; prescribed supports and massless branches may require additional terms to obtain physical system energy. Small-angle and taut-rope limitations remain as stated in the exercises.

A Chapter 3 Chromium acceptance test for all fifty exercises at three viewport sizes is committed and included in the existing read-only workflow. Actual browser execution is not confirmed. Full visual, touch-device and accessibility validation remain outstanding. No merge or live publication.
