/* Independently authored Chapter 1 exercises 02–11. SI units; g=9.81 m/s². */
const chapter1A = [
  {
    "id": "V01-02",
    "title": "Particle on a spherical surface",
    "level": "Foundation",
    "statement": "A bead of mass m is constrained to a fixed sphere of radius R. Use polar angle θ measured from +z and azimuth φ from +x. Gravity is −g e_z. The bead has instantaneous rates θ̇ = u and φ̇ = w. The constraint is bilateral (for example, a bead between concentric surfaces); neglect friction. Work away from the polar coordinate singularities.",
    "theory": "A regular constraint removes one configuration coordinate. The spherical metric is ds² = R²(dθ² + sin²θ dφ²). A cyclic coordinate has conserved conjugate momentum.",
    "params": [
      {
        "key": "m",
        "label": "Mass",
        "unit": "kg",
        "value": 2,
        "min": 0.5,
        "max": 5,
        "step": 0.5
      },
      {
        "key": "R",
        "label": "Radius",
        "unit": "m",
        "value": 1,
        "min": 0.5,
        "max": 2,
        "step": 0.1
      },
      {
        "key": "deg",
        "label": "Polar angle θ",
        "unit": "°",
        "value": 60,
        "min": 15,
        "max": 165,
        "step": 15
      },
      {
        "key": "u",
        "label": "Polar rate",
        "unit": "rad/s",
        "value": 1,
        "min": -2,
        "max": 2,
        "step": 0.5
      },
      {
        "key": "w",
        "label": "Azimuthal rate",
        "unit": "rad/s",
        "value": 2,
        "min": -3,
        "max": 3,
        "step": 0.5
      }
    ],
    "questions": [
      "Count degrees of freedom and express x, y, z in θ, φ.",
      "Derive T, U and both Lagrange equations. Identify a conserved momentum.",
      "Evaluate kinetic energy and azimuthal momentum at the chosen state."
    ],
    "checks": [
      [
        "DOF",
        "",
        true
      ],
      [
        "Kinetic energy",
        "J"
      ],
      [
        "Azimuthal momentum",
        "kg·m²/s"
      ]
    ],
    "solve": p=>{const s=Math.sin(p.deg*Math.PI/180);return [2,.5*p.m*p.R**2*(p.u**2+s*s*p.w**2),p.m*p.R**2*s*s*p.w]},
    "diagram": "C 160 112 82|E 160 112 82 27|E 160 112 31 82|L 160 112 160 18|L 160 112 225 63|D 225 63|T 232 57 m|T 169 25 z|T 190 88 R|T 173 62 θ|T 222 138 φ",
    "solution": [
      "Constraint x²+y²+z²=R² leaves two independent coordinates. x=R sinθ cosφ, y=R sinθ sinφ, z=R cosθ.",
      "T=½mR²(θ̇²+sin²θ φ̇²), U=mgR cosθ. L=T−U.",
      "θ equation: θ̈−sinθ cosθ φ̇²−(g/R)sinθ=0. φ equation: d(mR² sin²θ φ̇)/dt=0. Away from the poles this gives φ̈+2 cotθ θ̇φ̇=0.",
      "The φ momentum is conserved because L has no φ dependence. Gravity tends toward θ=π, not θ=0."
    ]
  },
  {
    "id": "V01-03",
    "title": "Degrees of freedom of a rigid body",
    "level": "Foundation",
    "statement": "A rigid solid moves in three-dimensional space. Compare a free body, a body with one material point fixed, and a body with two distinct material points fixed. Assume no additional contact or restrictions. For a homogeneous sphere of mass m and radius R rotating about a diameter at angular speed w, also calculate rotational kinetic energy.",
    "theory": "Rigid bodies preserve distances between every pair of material points. A free rigid body has three translational and three rotational degrees of freedom.",
    "params": [
      {
        "key": "m",
        "label": "Mass",
        "unit": "kg",
        "value": 2,
        "min": 0.5,
        "max": 5,
        "step": 0.5
      },
      {
        "key": "R",
        "label": "Radius",
        "unit": "m",
        "value": 1,
        "min": 0.5,
        "max": 2,
        "step": 0.1
      },
      {
        "key": "w",
        "label": "Angular speed",
        "unit": "rad/s",
        "value": 2,
        "min": 0,
        "max": 5,
        "step": 0.5
      }
    ],
    "questions": [
      "Count independent coordinates in all three constraints.",
      "Describe the surviving rotation axis in the two-fixed-point case.",
      "Calculate the sphere inertia and rotational energy."
    ],
    "checks": [
      [
        "Free body DOF",
        "",
        true
      ],
      [
        "One fixed point DOF",
        "",
        true
      ],
      [
        "Two fixed points DOF",
        "",
        true
      ],
      [
        "Rotational energy",
        "J"
      ]
    ],
    "solve": p=>[6,3,1,.2*p.m*p.R**2*p.w**2],
    "diagram": "B 30 65 70 65 Free|L 35 53 95 53|T 32 44 translation|B 127 65 70 65 O|D 132 126|B 224 65 70 65|D 234 125|D 284 125|L 234 125 284 125|T 128 151 one fixed|T 223 151 two fixed|T 34 174 3D orientation",
    "solution": [
      "The free pose is specified by a position vector and three orientation parameters: 6 DOF.",
      "Fixing one material point removes translations of that point, leaving all three rotations about it. Fixing a second distinct point leaves rotation about the line joining the points: 1 DOF.",
      "For the sphere I=2mR²/5 and T=½Iw²=mR²w²/5. Rotations around the fixed line do not displace either fixed point.",
      "The count assumes a nondegenerate rigid body; a single ideal point has no observable orientation."
    ]
  },
  {
    "id": "V01-04",
    "title": "Two masses joined by a rigid rod",
    "level": "Foundation",
    "statement": "Two point masses m₁ and m₂ in free three-dimensional space are joined by a massless rod of fixed length L. There are no other constraints. At an instant the centre of mass has speed V and the rod rotates with angular speed w about an axis through the centre of mass perpendicular to the rod.",
    "theory": "Separate centre-of-mass translation and relative motion. Reduced mass μ=m₁m₂/(m₁+m₂).",
    "params": [
      {
        "key": "m1",
        "label": "First mass",
        "unit": "kg",
        "value": 2,
        "min": 1,
        "max": 5,
        "step": 1
      },
      {
        "key": "m2",
        "label": "Second mass",
        "unit": "kg",
        "value": 3,
        "min": 1,
        "max": 6,
        "step": 1
      },
      {
        "key": "L",
        "label": "Length",
        "unit": "m",
        "value": 2,
        "min": 1,
        "max": 4,
        "step": 0.5
      },
      {
        "key": "V",
        "label": "Centre-of-mass speed",
        "unit": "m/s",
        "value": 1,
        "min": 0,
        "max": 4,
        "step": 0.5
      },
      {
        "key": "w",
        "label": "Angular speed",
        "unit": "rad/s",
        "value": 2,
        "min": 0,
        "max": 4,
        "step": 0.5
      }
    ],
    "questions": [
      "Count the DOF; explain why rotation about the rod is unobservable.",
      "Find each distance from the centre of mass and derive T.",
      "Evaluate reduced mass and kinetic energy."
    ],
    "checks": [
      [
        "DOF",
        "",
        true
      ],
      [
        "Reduced mass",
        "kg"
      ],
      [
        "Kinetic energy",
        "J"
      ]
    ],
    "solve": p=>{const mu=p.m1*p.m2/(p.m1+p.m2);return[5,mu,.5*(p.m1+p.m2)*p.V**2+.5*mu*p.L**2*p.w**2]},
    "diagram": "L 55 145 265 65|C 55 145 15|C 265 65 15|D 160 105|T 42 174 m₁|T 252 43 m₂|T 164 99 G|T 121 78 L|A 160 105 203 105|T 185 96 V",
    "solution": [
      "Six Cartesian coordinates minus the regular constraint |r₂−r₁|²=L² gives five DOF: three translations and two rod-direction angles.",
      "Distances are d₁=m₂L/(m₁+m₂), d₂=m₁L/(m₁+m₂). I_G=m₁d₁²+m₂d₂²=μL².",
      "T=½(m₁+m₂)V²+½μL²w². The mixed translation–rotation term cancels by the centre-of-mass definition.",
      "With no external forces the centre-of-mass momentum and angular momentum are conserved. Rod tension is an ideal constraint force."
    ]
  },
  {
    "id": "V01-05",
    "title": "Horizontal mass–spring oscillator",
    "level": "Foundation",
    "statement": "A block of mass m moves on a frictionless horizontal track, connected to a fixed wall by a massless linear spring k. Let x measure displacement from the spring’s unstretched position and v=ẋ. No other external horizontal force acts.",
    "theory": "For a linear spring U=½kx². Newton’s and Lagrange’s methods must agree.",
    "params": [
      {
        "key": "m",
        "label": "Mass",
        "unit": "kg",
        "value": 2,
        "min": 0.5,
        "max": 5,
        "step": 0.5
      },
      {
        "key": "k",
        "label": "Stiffness",
        "unit": "N/m",
        "value": 20,
        "min": 5,
        "max": 60,
        "step": 5
      },
      {
        "key": "x",
        "label": "Displacement",
        "unit": "m",
        "value": 0.2,
        "min": -0.5,
        "max": 0.5,
        "step": 0.1
      },
      {
        "key": "v",
        "label": "Signed velocity",
        "unit": "m/s",
        "value": 2,
        "min": -4,
        "max": 4,
        "step": 0.5
      }
    ],
    "questions": [
      "Derive T and U.",
      "Use Lagrange’s equation and independently use Newton’s second law.",
      "Evaluate acceleration, total energy and natural angular frequency."
    ],
    "checks": [
      [
        "Acceleration",
        "m/s²"
      ],
      [
        "Energy",
        "J"
      ],
      [
        "Natural angular frequency",
        "rad/s"
      ]
    ],
    "solve": p=>[-p.k*p.x/p.m,.5*p.m*p.v**2+.5*p.k*p.x**2,Math.sqrt(p.k/p.m)],
    "diagram": "L 25 55 25 165|L 25 165 300 165|S 25 112 185 112 k|B 185 90 55 55 m|A 195 65 265 65|T 230 55 x",
    "solution": [
      "One DOF, x. T=½m ẋ², U=½kx². ∂L/∂ẋ=m ẋ and ∂L/∂x=−kx.",
      "Thus m ẍ+kx=0. Newton gives the same result because the spring force is −kx; the vertical forces cancel.",
      "a=−kx/m, E=½m v²+½kx² and ω₀=√(k/m). E is constant; increasing mass reduces frequency."
    ]
  },
  {
    "id": "V01-06",
    "title": "Simple pendulum and rod tension",
    "level": "Foundation",
    "statement": "A point mass m hangs from a massless rigid rod of length L attached to a frictionless pivot. θ is measured from the downward vertical toward the right; angular rate is w. Gravity acts downward. The rod can support both tension and compression.",
    "theory": "Tangential dynamics determine θ; radial dynamics determine the constraint reaction.",
    "params": [
      {
        "key": "m",
        "label": "Mass",
        "unit": "kg",
        "value": 2,
        "min": 0.5,
        "max": 5,
        "step": 0.5
      },
      {
        "key": "L",
        "label": "Length",
        "unit": "m",
        "value": 2,
        "min": 1,
        "max": 4,
        "step": 0.5
      },
      {
        "key": "deg",
        "label": "Angle",
        "unit": "°",
        "value": 30,
        "min": -60,
        "max": 60,
        "step": 5
      },
      {
        "key": "w",
        "label": "Angular rate",
        "unit": "rad/s",
        "value": 1,
        "min": -3,
        "max": 3,
        "step": 0.5
      }
    ],
    "questions": [
      "Derive the exact equation using energies.",
      "Use radial Newton dynamics to determine signed rod tension (positive toward pivot).",
      "Evaluate angular acceleration and tension."
    ],
    "checks": [
      [
        "Angular acceleration",
        "rad/s²"
      ],
      [
        "Signed tension",
        "N"
      ]
    ],
    "solve": p=>{const t=p.deg*Math.PI/180;return[-9.81/p.L*Math.sin(t),p.m*(p.L*p.w**2+9.81*Math.cos(t))]},
    "diagram": "L 70 25 155 25|D 110 25|L 110 25 110 185|L 110 25 200 160|C 200 160 14|A 200 177 200 217|A 190 145 160 100|T 210 211 mg|T 144 103 L|T 124 86 θ|T 145 138 tension",
    "solution": [
      "x=L sinθ, y=−L cosθ. T=½mL²θ̇², U=mgL(1−cosθ).",
      "Lagrange gives mL²θ̈+mgL sinθ=0; θ̈=−g sinθ/L.",
      "The inward radial acceleration is Lθ̇². Tension S−mg cosθ=mLθ̇², hence S=m(Lθ̇²+g cosθ). A negative value corresponds to compression in the rigid rod model.",
      "Near the bottom sinθ≈θ gives ω₀=√(g/L). The normal constraint force does no virtual work."
    ]
  },
  {
    "id": "V01-07",
    "title": "Cylinder rolling down an incline",
    "level": "Foundation",
    "statement": "A homogeneous solid cylinder of mass m and radius R rolls without slipping down a plane inclined by β. Let s increase downhill. Assume sufficient static friction and negligible rolling resistance.",
    "theory": "I=½mR²; no slip gives angular speed ṡ/R. Static friction at the stationary contact does no work.",
    "params": [
      {
        "key": "m",
        "label": "Mass",
        "unit": "kg",
        "value": 2,
        "min": 0.5,
        "max": 5,
        "step": 0.5
      },
      {
        "key": "R",
        "label": "Radius",
        "unit": "m",
        "value": 1,
        "min": 0.5,
        "max": 2,
        "step": 0.1
      },
      {
        "key": "deg",
        "label": "Inclination β",
        "unit": "°",
        "value": 30,
        "min": 5,
        "max": 45,
        "step": 5
      }
    ],
    "questions": [
      "Write the rolling constraint and total kinetic energy.",
      "Derive downhill acceleration and the static friction magnitude from Newton’s equations.",
      "Find the minimum coefficient of static friction required."
    ],
    "checks": [
      [
        "Downhill acceleration",
        "m/s²"
      ],
      [
        "Static friction magnitude",
        "N"
      ],
      [
        "Minimum friction coefficient",
        ""
      ]
    ],
    "solve": p=>{const t=p.deg*Math.PI/180;return[2*9.81*Math.sin(t)/3,p.m*9.81*Math.sin(t)/3,Math.tan(t)/3]},
    "diagram": "L 30 45 295 190|L 30 45 30 190|L 30 190 295 190|C 155 67 40|D 155 67|A 210 111 254 135|T 239 111 s|T 245 184 β|T 158 62 R",
    "solution": [
      "T=½(m+I/R²)ṡ²=¾m ṡ²; U=−mg s sinβ plus a constant. Lagrange gives (3m/2)s̈=mg sinβ.",
      "Newton translation: mg sinβ−f=ma. Rotation: fR=I a/R, hence f=ma/2=mg sinβ/3. Friction acts uphill.",
      "Normal reaction N=mg cosβ. The no-slip requirement f≤μ_s N gives μ_s≥tanβ/3. If that is not satisfied, the rolling model is invalid."
    ]
  },
  {
    "id": "V01-08",
    "title": "Forced sliding with dry friction",
    "level": "Foundation",
    "statement": "A block slides downhill on a plane of inclination β. A force F acts downhill, parallel to the surface. The kinetic friction coefficient is μ. Consider only the interval when the block is sliding downhill; no assumption about motion after it stops.",
    "theory": "Coulomb friction opposes relative sliding, not displacement. Its generalized force is not a linear Rayleigh term.",
    "params": [
      {
        "key": "m",
        "label": "Mass",
        "unit": "kg",
        "value": 2,
        "min": 0.5,
        "max": 5,
        "step": 0.5
      },
      {
        "key": "F",
        "label": "Force",
        "unit": "N",
        "value": 12,
        "min": 0,
        "max": 40,
        "step": 2
      },
      {
        "key": "deg",
        "label": "Inclination β",
        "unit": "°",
        "value": 20,
        "min": 5,
        "max": 45,
        "step": 5
      },
      {
        "key": "mu",
        "label": "Kinetic friction coefficient",
        "unit": "",
        "value": 0.3,
        "min": 0,
        "max": 0.8,
        "step": 0.05
      }
    ],
    "questions": [
      "Write T and U with downhill coordinate s.",
      "Obtain generalized force including dry friction and derive the equation.",
      "Evaluate friction magnitude and signed acceleration."
    ],
    "checks": [
      [
        "Friction magnitude",
        "N"
      ],
      [
        "Downhill acceleration",
        "m/s²"
      ]
    ],
    "solve": p=>{const t=p.deg*Math.PI/180,fr=p.mu*p.m*9.81*Math.cos(t);return[fr,(p.F+p.m*9.81*Math.sin(t)-fr)/p.m]},
    "diagram": "L 20 40 300 190|L 20 190 300 190|L 20 40 20 190|B 130 76 40 35 m|A 186 112 245 144|A 120 91 65 62|T 225 124 F|T 69 51 friction|T 258 182 β",
    "solution": [
      "T=½m ṡ² and U=−mg s sinβ. N=mg cosβ since F is parallel to the plane.",
      "For ṡ>0 the generalized force Q=F−μN. Thus m s̈=mg sinβ+F−μmg cosβ.",
      "Negative acceleration means the downhill speed is decreasing, not that the block instantly changes direction. At zero speed, static friction must be analysed separately."
    ]
  },
  {
    "id": "V01-09",
    "title": "Rotating cylinder under external torque",
    "level": "Foundation",
    "statement": "A homogeneous solid cylinder of mass m and radius R rotates about its fixed symmetry axis. A constant signed torque τ acts about the axis, with positive τ defined in the positive angular direction; bearings are ideal. Its initial angular velocity is w₀. Evaluate after time t.",
    "theory": "For a fixed axis T=½Iθ̇² and generalized torque is work per unit angular displacement.",
    "params": [
      {
        "key": "m",
        "label": "Mass",
        "unit": "kg",
        "value": 2,
        "min": 0.5,
        "max": 5,
        "step": 0.5
      },
      {
        "key": "R",
        "label": "Radius",
        "unit": "m",
        "value": 1,
        "min": 0.5,
        "max": 2,
        "step": 0.1
      },
      {
        "key": "tau",
        "label": "Torque",
        "unit": "N·m",
        "value": 6,
        "min": -12,
        "max": 12,
        "step": 1
      },
      {
        "key": "w",
        "label": "Initial angular velocity",
        "unit": "rad/s",
        "value": 1,
        "min": -3,
        "max": 3,
        "step": 0.5
      },
      {
        "key": "t",
        "label": "Elapsed time",
        "unit": "s",
        "value": 2,
        "min": 0,
        "max": 5,
        "step": 0.5
      }
    ],
    "questions": [
      "Determine I and write the Lagrange equation.",
      "Integrate for angular speed and displacement from θ(0)=0.",
      "Evaluate angular acceleration, final signed angular velocity and angular displacement."
    ],
    "checks": [
      [
        "Angular acceleration",
        "rad/s²"
      ],
      [
        "Final angular velocity",
        "rad/s"
      ],
      [
        "Angular displacement",
        "rad"
      ]
    ],
    "solve": p=>{const ac=2*p.tau/(p.m*p.R**2);return[ac,p.w+ac*p.t,p.w*p.t+.5*ac*p.t**2]},
    "diagram": "C 160 111 72|D 160 111|L 160 111 228 111|A 98 35 231 35|T 113 23 positive torque τ|T 188 102 R|T 169 132 axis",
    "solution": [
      "I=mR²/2; L=½Iθ̇² since U is constant. Qθ=τ from δW=τδθ.",
      "Iθ̈=τ. For constant torque θ̈=τ/I, θ̇=w₀+τt/I and θ=w₀t+τt²/(2I).",
      "The work-energy identity is ΔT=τΔθ. Negative torque can decelerate and reverse the rotation."
    ]
  },
  {
    "id": "V01-10",
    "title": "Falling particle with viscous resistance",
    "level": "Foundation",
    "statement": "A dense particle of mass m falls vertically in a fluid with linear drag −c v. Take downward positive and release from rest. Neglect buoyancy and assume c>0. Evaluate at time t.",
    "theory": "Rayleigh dissipation D=½c ẋ² gives generalized drag −c ẋ.",
    "params": [
      {
        "key": "m",
        "label": "Mass",
        "unit": "kg",
        "value": 2,
        "min": 0.5,
        "max": 5,
        "step": 0.5
      },
      {
        "key": "c",
        "label": "Drag coefficient",
        "unit": "kg/s",
        "value": 3,
        "min": 1,
        "max": 8,
        "step": 1
      },
      {
        "key": "t",
        "label": "Time",
        "unit": "s",
        "value": 2,
        "min": 0,
        "max": 8,
        "step": 0.5
      }
    ],
    "questions": [
      "Derive the differential equation with gravity and dissipation.",
      "Solve for velocity and terminal speed; integrate for displacement.",
      "Evaluate terminal speed, velocity and displacement."
    ],
    "checks": [
      [
        "Terminal speed",
        "m/s"
      ],
      [
        "Velocity",
        "m/s"
      ],
      [
        "Displacement",
        "m"
      ]
    ],
    "solve": p=>{const u=p.m*9.81/p.c,h=p.c/p.m;return[u,u*(1-Math.exp(-h*p.t)),u*(p.t-(1-Math.exp(-h*p.t))/h)]},
    "diagram": "B 65 20 190 200|C 160 106 16|A 160 125 160 177|A 160 88 160 42|T 172 170 mg|T 174 55 cv|T 270 145 x ↓",
    "solution": [
      "T=½m ẋ², U=−mgx, D=½c ẋ². Lagrange gives m v̇+cv=mg.",
      "Let v∞=mg/c, τ=m/c. Solving with v(0)=0 gives v=v∞(1−exp(−t/τ)). Integrating from x(0)=0 gives x=v∞[t−τ(1−exp(−t/τ))].",
      "As t→0, v≈gt; as t→∞, v→v∞ and acceleration tends to zero. Drag removes mechanical energy at rate cv²."
    ]
  },
  {
    "id": "V01-11",
    "title": "Driven and damped pendulum",
    "level": "Intermediate",
    "statement": "A point mass m on a rigid massless rod L is driven by a signed tangential force F, positive in the direction of increasing θ. Linear viscous drag acts tangentially with coefficient c. At an instant θ is measured from the downward vertical and θ̇=w. Treat F as an instantaneous value of a prescribed force.",
    "theory": "Tangential speed is Lθ̇, so D=½cL²θ̇² and Qθ=LF.",
    "params": [
      {
        "key": "m",
        "label": "Mass",
        "unit": "kg",
        "value": 2,
        "min": 0.5,
        "max": 5,
        "step": 0.5
      },
      {
        "key": "L",
        "label": "Length",
        "unit": "m",
        "value": 2,
        "min": 1,
        "max": 4,
        "step": 0.5
      },
      {
        "key": "c",
        "label": "Viscous coefficient",
        "unit": "kg/s",
        "value": 3,
        "min": 0,
        "max": 12,
        "step": 1
      },
      {
        "key": "F",
        "label": "Force",
        "unit": "N",
        "value": 12,
        "min": -40,
        "max": 40,
        "step": 2
      },
      {
        "key": "deg",
        "label": "Angle",
        "unit": "°",
        "value": 30,
        "min": -60,
        "max": 60,
        "step": 5
      },
      {
        "key": "w",
        "label": "Angular rate",
        "unit": "rad/s",
        "value": 1,
        "min": -3,
        "max": 3,
        "step": 0.5
      }
    ],
    "questions": [
      "Derive energies, dissipation and generalized force.",
      "Obtain exact nonlinear equation and its small-angle limit.",
      "Evaluate angular acceleration and instantaneous dissipated power."
    ],
    "checks": [
      [
        "Angular acceleration",
        "rad/s²"
      ],
      [
        "Dissipated power",
        "W"
      ]
    ],
    "solve": p=>[(p.L*p.F-p.c*p.L**2*p.w-p.m*9.81*p.L*Math.sin(p.deg*Math.PI/180))/(p.m*p.L**2),p.c*p.L**2*p.w**2],
    "diagram": "L 70 25 155 25|D 110 25|L 110 25 110 185|L 110 25 200 160|C 200 160 14|A 209 155 250 127|A 189 168 153 192|T 253 121 F|T 125 205 drag|T 144 103 L|T 124 86 θ",
    "solution": [
      "T=½mL²θ̇², U=mgL(1−cosθ), D=½cL²θ̇². Virtual work F·Lδθ gives Qθ=LF.",
      "mL²θ̈+cL²θ̇+mgL sinθ=LF(t). Divide by mL²; at small angles replace sinθ by θ.",
      "P_d=c(Lθ̇)²≥0. Input power is FLθ̇, so Ė=FLθ̇−cL²θ̇². The sign of drag is opposite the tangential velocity."
    ]
  }
];
