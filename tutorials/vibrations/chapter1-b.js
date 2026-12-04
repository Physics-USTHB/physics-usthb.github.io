/* Independently authored Chapter 1 exercises 12–21. */
const chapter1B = [
  {
    "id": "V01-12",
    "title": "Particle on an elliptical guide",
    "level": "Intermediate",
    "statement": "A bead m slides without friction on a vertical ellipse x=a cos q, y=b sin q, with y upward. At the selected q its rate is w. Gravity acts downward.",
    "theory": "When T=½A(q)q̇², the inertial part of Lagrange's equation is A q̈+½A′q̇².",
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
        "key": "a",
        "label": "Horizontal semiaxis",
        "unit": "m",
        "value": 2,
        "min": 1,
        "max": 3,
        "step": 0.2
      },
      {
        "key": "b",
        "label": "Vertical semiaxis",
        "unit": "m",
        "value": 1,
        "min": 0.5,
        "max": 2,
        "step": 0.1
      },
      {
        "key": "deg",
        "label": "Parameter q",
        "unit": "°",
        "value": 30,
        "min": -180,
        "max": 180,
        "step": 15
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
      "Count DOF and derive speed squared.",
      "Find T, U and the exact equation, including the coordinate-dependent inertia term.",
      "Determine the acceleration and small-oscillation angular frequency at the bottom."
    ],
    "checks": [
      [
        "Kinetic energy",
        "J"
      ],
      [
        "Generalized acceleration",
        "rad/s²"
      ],
      [
        "Bottom natural frequency",
        "rad/s"
      ]
    ],
    "solve": p=>{const q=p.deg*Math.PI/180,s=Math.sin(q),c=Math.cos(q),A=p.a**2*s*s+p.b**2*c*c;return[.5*p.m*A*p.w**2,-((p.a**2-p.b**2)*s*c*p.w**2+9.81*p.b*c)/A,Math.sqrt(9.81*p.b/p.a**2)]},
    "solution": [
      "One DOF: the parameter q. ẋ=−a sin q q̇ and ẏ=b cos q q̇. Define A=a²sin²q+b²cos²q.",
      "T=½mAq̇², U=mgb sin q. The generalized inertia is mA; A′=2(a²−b²)sin q cos q.",
      "The equation is A q̈+(a²−b²)sin q cos q q̇²+gb cos q=0. Solve by dividing by positive A.",
      "At q=−π/2 the potential has a minimum; A=a² and U″=mgb. Linearization gives ω₀²=gb/a². If a=b=R this reduces to g/R."
    ],
    "diagram": "E 160 111 120 68|L 22 111 298 111|L 160 30 160 195|L 160 111 264 77|D 264 77|T 269 68 m|T 220 105 a|T 168 51 b|T 185 94 q|T 286 103 x|T 168 28 y"
  },
  {
    "id": "V01-13",
    "title": "Vertical mass–spring system",
    "level": "Foundation",
    "statement": "A block m hangs from a fixed massless spring k. Let x be the spring extension from natural length, positive downward. Its instantaneous velocity is v. The spring is ideal in tension and compression.",
    "theory": "U=½kx²−mgx. Measuring from equilibrium removes constant gravity from the dynamic equation.",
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
        "label": "Extension",
        "unit": "m",
        "value": 0.4,
        "min": -0.2,
        "max": 1.5,
        "step": 0.1
      },
      {
        "key": "v",
        "label": "Velocity",
        "unit": "m/s",
        "value": 1,
        "min": -3,
        "max": 3,
        "step": 0.5
      }
    ],
    "questions": [
      "Find T, U and static extension.",
      "Derive the equation in x and in the displacement from equilibrium.",
      "Evaluate static extension, signed acceleration and energy relative to the minimum."
    ],
    "checks": [
      [
        "Static extension",
        "m"
      ],
      [
        "Downward acceleration",
        "m/s²"
      ],
      [
        "Energy above minimum",
        "J"
      ]
    ],
    "solve": p=>{const e=p.m*9.81/p.k;return[e,9.81-p.k*p.x/p.m,.5*p.m*p.v**2+.5*p.k*(p.x-e)**2]},
    "solution": [
      "T=½m ẋ²; U=½kx²−mgx. Lagrange gives m ẍ+kx=mg.",
      "At equilibrium x_e=mg/k. With u=x−x_e, m ü+ku=0. Gravity shifts the equilibrium but does not change ω₀=√(k/m).",
      "Complete the square: U=½k(x−x_e)²−½kx_e². Thus the energy above the minimum is ½m v²+½k(x−x_e)²."
    ],
    "diagram": "L 95 18 225 18|S 160 18 160 133 k|B 130 133 60 42 m|A 235 116 235 192|T 244 158 x|A 160 180 160 215|T 170 214 mg"
  },
  {
    "id": "V01-14",
    "title": "Spring oscillator on an inclined plane",
    "level": "Foundation",
    "statement": "A block m is guided along a smooth fixed incline β and attached to a linear spring k along the slope, anchored uphill. The signed extension x from natural length increases downhill; the ideal guide maintains contact and the spring supports compression. Neglect friction.",
    "theory": "The gravitational generalized force along the incline is mg sinβ.",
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
        "key": "deg",
        "label": "Inclination β",
        "unit": "°",
        "value": 30,
        "min": 5,
        "max": 45,
        "step": 5
      },
      {
        "key": "x",
        "label": "Extension",
        "unit": "m",
        "value": 0.3,
        "min": 0,
        "max": 1,
        "step": 0.1
      }
    ],
    "questions": [
      "Derive the potential and equation.",
      "Find equilibrium and show the inclination does not alter the natural frequency.",
      "Evaluate equilibrium extension and acceleration."
    ],
    "checks": [
      [
        "Equilibrium extension",
        "m"
      ],
      [
        "Downhill acceleration",
        "m/s²"
      ],
      [
        "Natural frequency",
        "rad/s"
      ]
    ],
    "solve": p=>{const gs=9.81*Math.sin(p.deg*Math.PI/180);return[p.m*gs/p.k,gs-p.k*p.x/p.m,Math.sqrt(p.k/p.m)]},
    "solution": [
      "T=½m ẋ² and U=½kx²−mgx sinβ (constant omitted).",
      "m ẍ+kx=mg sinβ. The equilibrium is x_e=mg sinβ/k.",
      "For u=x−x_e, m ü+ku=0. The linear frequency is √(k/m) for every slope angle; the offset varies with sinβ."
    ],
    "diagram": "L 25 35 298 190|L 25 35 25 190|L 25 190 298 190|S 35 28 161 99 k|B 155 84 42 34 m|A 218 130 267 158|T 265 141 x|T 258 181 β"
  },
  {
    "id": "V01-15",
    "title": "Oscillator with an oblique spring",
    "level": "Intermediate",
    "statement": "A block m is constrained to a horizontal frictionless guide y=0. A linear spring k with natural length ℓ₀ joins it to a fixed point (0,h), h>0. Its coordinate x is measured from directly below the anchor. The spring supports tension and compression.",
    "theory": "The spring force along x is −dU/dx; its extension is the actual length minus natural length.",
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
        "key": "h",
        "label": "Anchor height",
        "unit": "m",
        "value": 1,
        "min": 0.5,
        "max": 2,
        "step": 0.1
      },
      {
        "key": "l0",
        "label": "Natural spring length",
        "unit": "m",
        "value": 0.8,
        "min": 0.3,
        "max": 1.6,
        "step": 0.1
      },
      {
        "key": "x",
        "label": "Horizontal coordinate",
        "unit": "m",
        "value": 0.6,
        "min": -1.5,
        "max": 1.5,
        "step": 0.1
      }
    ],
    "questions": [
      "Express spring length and potential.",
      "Derive the exact equation.",
      "Find the central equilibrium stiffness and determine when it is unstable."
    ],
    "checks": [
      [
        "Spring length",
        "m"
      ],
      [
        "Acceleration",
        "m/s²"
      ],
      [
        "Central linear stiffness",
        "N/m"
      ]
    ],
    "solve": p=>{const l=Math.hypot(p.h,p.x);return[l,-p.k*p.x*(1-p.l0/l)/p.m,p.k*(1-p.l0/p.h)]},
    "solution": [
      "ℓ=√(x²+h²), T=½m ẋ², U=½k(ℓ−ℓ₀)². Because dℓ/dx=x/ℓ, U′=kx(1−ℓ₀/ℓ).",
      "m ẍ+kx(1−ℓ₀/√(x²+h²))=0. The force is nonlinear even though the spring law is linear.",
      "x=0 is an equilibrium with U″(0)=k(1−ℓ₀/h). For ℓ₀<h it is stable; for ℓ₀>h it is unstable and two minima exist at ±√(ℓ₀²−h²). At equality the leading restoring term is cubic (degenerate stable)."
    ],
    "diagram": "L 20 178 300 178|L 100 35 100 178|D 100 35|S 100 35 235 159 k|B 215 145 40 33 m|T 76 110 h|A 100 197 235 197|T 160 214 x"
  },
  {
    "id": "V01-16",
    "title": "Rotating lever under an external force",
    "level": "Foundation",
    "statement": "A rigid lever rotates about a fixed frictionless pivot in a horizontal plane. Its moment of inertia is I. A signed force F points along +y and is applied at distance a from the pivot; θ is measured counterclockwise from +x. The force remains parallel to +y.",
    "theory": "Generalized force Qθ=F·∂r/∂θ. Force and torque are distinct quantities.",
    "params": [
      {
        "key": "I",
        "label": "Moment of inertia",
        "unit": "kg·m²",
        "value": 0.8,
        "min": 0.2,
        "max": 2,
        "step": 0.2
      },
      {
        "key": "a",
        "label": "Lever arm",
        "unit": "m",
        "value": 0.6,
        "min": 0.2,
        "max": 1.2,
        "step": 0.1
      },
      {
        "key": "F",
        "label": "Force",
        "unit": "N",
        "value": 12,
        "min": -24,
        "max": 24,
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
      }
    ],
    "questions": [
      "Write r(θ) and virtual displacement.",
      "Find generalized torque and derive rotational equation.",
      "Evaluate torque and angular acceleration."
    ],
    "checks": [
      [
        "Torque",
        "N·m"
      ],
      [
        "Angular acceleration",
        "rad/s²"
      ]
    ],
    "solve": p=>{const t=p.a*p.F*Math.cos(p.deg*Math.PI/180);return[t,t/p.I]},
    "solution": [
      "r=(a cosθ,a sinθ); δr=a(−sinθ,cosθ)δθ. With F=(0,F), δW=aF cosθ δθ.",
      "Qθ=aF cosθ, equal to the z-component of r×F. T=½Iθ̇² and U is constant on a horizontal plane.",
      "Iθ̈=aF cosθ. At θ=±π/2, the force line passes through the pivot and torque vanishes."
    ],
    "diagram": "D 70 150|L 70 150 280 150|L 70 150 240 65|A 240 65 240 15|T 251 28 F|T 142 96 a|T 112 139 θ|T 60 167 O|T 281 145 x"
  },
  {
    "id": "V01-17",
    "title": "Uniform rod as a physical pendulum",
    "level": "Intermediate",
    "statement": "A uniform slender rod of mass m and length L pivots at one end in a vertical plane. Angle θ is measured from the downward vertical. The pivot is frictionless.",
    "theory": "For a uniform rod, I_G=mL²/12. The parallel-axis theorem gives I_O=I_G+m(L/2)².",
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
      "Compute the pivot inertia and kinetic energy.",
      "Derive gravitational potential and exact equation.",
      "Evaluate inertia, angular acceleration and small-amplitude period."
    ],
    "checks": [
      [
        "Pivot inertia",
        "kg·m²"
      ],
      [
        "Angular acceleration",
        "rad/s²"
      ],
      [
        "Small-angle period",
        "s"
      ]
    ],
    "solve": p=>[p.m*p.L**2/3,-3*9.81*Math.sin(p.deg*Math.PI/180)/(2*p.L),2*Math.PI*Math.sqrt(2*p.L/(3*9.81))],
    "solution": [
      "I_O=mL²/3 and T=½I_Oθ̇². The centre of mass is L/2 below the pivot at equilibrium.",
      "U=mg(L/2)(1−cosθ). Lagrange gives I_Oθ̈+mgL sinθ/2=0, or θ̈+3g sinθ/(2L)=0.",
      "At small angles ω₀²=3g/(2L) and period=2π√(2L/3g). The point-mass pendulum formula is not applicable to a distributed rod."
    ],
    "diagram": "L 70 18 150 18|D 110 18|L 110 18 110 200|L 110 18 210 190|D 160 104|A 160 104 160 150|T 169 104 G|T 169 143 mg|T 190 95 L|T 124 70 θ"
  },
  {
    "id": "V01-18",
    "title": "Torsional disc with an attached mass",
    "level": "Intermediate",
    "statement": "A uniform disc M, radius R, rotates in a horizontal plane on a vertical shaft with torsional stiffness C and rotational damping b. A point mass m is fixed at radius a≤R. Angle θ is measured from the unstrained torsion position.",
    "theory": "Inertia contributions add about a common axis. Torsion energy is ½Cθ²; rotational dissipation is ½bθ̇².",
    "params": [
      {
        "key": "M",
        "label": "Disc mass",
        "unit": "kg",
        "value": 4,
        "min": 1,
        "max": 8,
        "step": 1
      },
      {
        "key": "R",
        "label": "Disc radius",
        "unit": "m",
        "value": 1,
        "min": 0.8,
        "max": 2,
        "step": 0.2
      },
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
        "key": "a",
        "label": "Mass radius",
        "unit": "m",
        "value": 0.5,
        "min": 0.1,
        "max": 0.8,
        "step": 0.1
      },
      {
        "key": "C",
        "label": "Torsional stiffness",
        "unit": "N·m/rad",
        "value": 10,
        "min": 2,
        "max": 30,
        "step": 2
      },
      {
        "key": "b",
        "label": "Rotational damping",
        "unit": "N·m·s/rad",
        "value": 1,
        "min": 0,
        "max": 5,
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
      "Compute total axial inertia.",
      "Derive T, U, D and the angular equation.",
      "Evaluate inertia, instantaneous angular acceleration and dissipated power."
    ],
    "checks": [
      [
        "Total inertia",
        "kg·m²"
      ],
      [
        "Angular acceleration",
        "rad/s²"
      ],
      [
        "Dissipated power",
        "W"
      ]
    ],
    "solve": p=>{const I=.5*p.M*p.R**2+p.m*p.a**2;return[I,-(p.C*p.deg*Math.PI/180+p.b*p.w)/I,p.b*p.w**2]},
    "solution": [
      "I=MR²/2+ma². The shaft rotates vertically, so gravity does not change potential energy with θ.",
      "T=½Iθ̇²; U=½Cθ²; D=½bθ̇². Hence Iθ̈+bθ̇+Cθ=0.",
      "P_d=bθ̇². The undamped natural angular frequency is √(C/I), so moving the added mass farther out lowers it."
    ],
    "diagram": "L 160 15 160 74|E 160 125 108 48|D 160 125|L 160 125 239 103|C 239 103 10|T 251 96 m|T 197 104 a|T 170 45 C, b|T 58 180 top view|T 171 143 M"
  },
  {
    "id": "V01-19",
    "title": "Rolling cylinder attached to a central spring",
    "level": "Intermediate",
    "statement": "A solid homogeneous cylinder m, R rolls without slipping on a horizontal track. A massless spring k is attached at its centre and anchored to a wall; x is displacement from equilibrium, v is centre velocity. Assume sufficient static friction.",
    "theory": "No slip yields I/R² as an added translational inertia.",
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
        "label": "Centre velocity",
        "unit": "m/s",
        "value": 1,
        "min": -3,
        "max": 3,
        "step": 0.5
      }
    ],
    "questions": [
      "Write no-slip relation and T.",
      "Derive the equation and natural frequency.",
      "Evaluate effective mass, acceleration and total energy."
    ],
    "checks": [
      [
        "Effective mass",
        "kg"
      ],
      [
        "Acceleration",
        "m/s²"
      ],
      [
        "Total energy",
        "J"
      ]
    ],
    "solve": p=>[1.5*p.m,-p.k*p.x/(1.5*p.m),.75*p.m*p.v**2+.5*p.k*p.x**2],
    "solution": [
      "I=mR²/2. If clockwise rotation is positive, φ̇=ẋ/R. T=½m ẋ²+½I ẋ²/R²=¾m ẋ².",
      "U=½kx², so (m+I/R²)ẍ+kx=0, or (3m/2)ẍ+kx=0.",
      "E=¾m v²+½kx², ω₀=√(2k/3m). The radius cancels for a homogeneous cylinder; static friction does no work at the contact."
    ],
    "diagram": "L 20 25 20 178|L 20 178 310 178|C 230 128 50|S 20 128 230 128 k|D 230 128|L 230 128 265 93|T 271 92 R|A 185 202 275 202|T 227 218 x"
  },
  {
    "id": "V01-20",
    "title": "Atwood machine with massive pulley",
    "level": "Intermediate",
    "statement": "Two masses m₁, m₂ hang on either side of a homogeneous solid pulley M, R. The rope is massless, inextensible and does not slip on the pulley. Bearings are frictionless. Let x increase when m₁ descends.",
    "theory": "The same rope displacement determines both mass speeds and pulley angular speed.",
    "params": [
      {
        "key": "m1",
        "label": "First mass",
        "unit": "kg",
        "value": 4,
        "min": 1,
        "max": 8,
        "step": 1
      },
      {
        "key": "m2",
        "label": "Second mass",
        "unit": "kg",
        "value": 2,
        "min": 1,
        "max": 8,
        "step": 1
      },
      {
        "key": "M",
        "label": "Pulley mass",
        "unit": "kg",
        "value": 2,
        "min": 1,
        "max": 6,
        "step": 1
      },
      {
        "key": "R",
        "label": "Radius",
        "unit": "m",
        "value": 1,
        "min": 0.5,
        "max": 2,
        "step": 0.1
      }
    ],
    "questions": [
      "Derive the kinetic and potential energies.",
      "Find the acceleration and explain the massive-pulley correction.",
      "Determine both rope tensions (the rope stays taut)."
    ],
    "checks": [
      [
        "Signed acceleration",
        "m/s²"
      ],
      [
        "Tension on m₁ side",
        "N"
      ],
      [
        "Tension on m₂ side",
        "N"
      ]
    ],
    "solve": p=>{const ac=9.81*(p.m1-p.m2)/(p.m1+p.m2+p.M/2);return[ac,p.m1*(9.81-ac),p.m2*(9.81+ac)]},
    "solution": [
      "The constraint gives v₁=ẋ downward, v₂=−ẋ downward, and pulley angular speed ẋ/R. I=MR²/2.",
      "T=½(m₁+m₂+M/2)ẋ², U=−(m₁−m₂)gx. Thus (m₁+m₂+M/2)ẍ=(m₁−m₂)g.",
      "From Newton: T₁=m₁(g−a), T₂=m₂(g+a). Their difference supplies the pulley torque (T₁−T₂)R=Ia/R. Equal masses yield zero acceleration."
    ],
    "diagram": "C 160 62 42|D 160 62|L 118 62 118 158|L 202 62 202 125|B 93 158 50 36 m₁|B 177 125 50 36 m₂|A 75 144 75 198|T 57 177 x|T 173 58 M,R"
  },
  {
    "id": "V01-21",
    "title": "Stepped pulley with unequal radii",
    "level": "Intermediate",
    "statement": "A rigid compound pulley of known total axial inertia I carries two separate inextensible ropes on drums of radii R₁ and R₂, with R₁ ≥ R₂. Positive rotation winds the second rope and unwinds the first: m₁ descends, m₂ rises. Ropes remain taut; bearings are ideal.",
    "theory": "Different drum radii produce different linear displacements from a single angular coordinate.",
    "params": [
      {
        "key": "I",
        "label": "Total axial inertia",
        "unit": "kg·m²",
        "value": 0.6,
        "min": 0.2,
        "max": 2,
        "step": 0.2
      },
      {
        "key": "m1",
        "label": "First mass",
        "unit": "kg",
        "value": 3,
        "min": 1,
        "max": 6,
        "step": 1
      },
      {
        "key": "m2",
        "label": "Second mass",
        "unit": "kg",
        "value": 2,
        "min": 1,
        "max": 6,
        "step": 1
      },
      {
        "key": "r1",
        "label": "Outer radius",
        "unit": "m",
        "value": 0.5,
        "min": 0.3,
        "max": 0.8,
        "step": 0.1
      },
      {
        "key": "r2",
        "label": "Inner radius",
        "unit": "m",
        "value": 0.2,
        "min": 0.1,
        "max": 0.3,
        "step": 0.05
      }
    ],
    "questions": [
      "Write both rope constraints.",
      "Obtain equivalent angular inertia and equation.",
      "Evaluate angular acceleration and acceleration of m₁."
    ],
    "checks": [
      [
        "Equivalent angular inertia",
        "kg·m²"
      ],
      [
        "Angular acceleration",
        "rad/s²"
      ],
      [
        "Downward acceleration of m₁",
        "m/s²"
      ]
    ],
    "solve": p=>{const I=p.I+p.m1*p.r1**2+p.m2*p.r2**2,ac=9.81*(p.m1*p.r1-p.m2*p.r2)/I;return[I,ac,p.r1*ac]},
    "solution": [
      "With the stated winding directions, downward displacements are s₁=R₁θ, s₂=−R₂θ. Each speed has magnitude R_j|θ̇|.",
      "T=½(I+m₁R₁²+m₂R₂²)θ̇²; U=−g(m₁R₁−m₂R₂)θ.",
      "I_eff θ̈=g(m₁R₁−m₂R₂). The acceleration of m₁ is R₁θ̈ downward. Balance occurs when m₁R₁=m₂R₂, not necessarily when masses are equal."
    ],
    "diagram": "C 160 67 55|C 160 67 25|D 160 67|L 105 67 105 170|L 185 67 185 141|B 81 170 48 32 m₁|B 161 141 48 32 m₂|A 62 148 62 199|A 225 173 225 123|T 112 61 R₁|T 164 89 R₂"
  }
];
