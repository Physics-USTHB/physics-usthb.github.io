/* Independently authored Chapter 1 exercises 22–30. */
const chapter1C = [
  {
    "id": "V01-22",
    "title": "Rolling cylinder pulled by a tangential rope",
    "level": "Intermediate",
    "statement": "A solid cylinder m, R rolls on a horizontal track. A light rope leaves the top tangentially and is pulled horizontally to the right with tension F≥0. The rope does not slip on the cylinder. Assume sufficient static friction at the ground. Let x increase rightward.",
    "theory": "The instantaneous velocity of the top of a rolling cylinder is 2ẋ. Virtual power gives Qx=2F.",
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
        "key": "F",
        "label": "Rope tension",
        "unit": "N",
        "value": 12,
        "min": 0,
        "max": 24,
        "step": 2
      }
    ],
    "questions": [
      "Derive the relation between rope motion and centre displacement.",
      "Use virtual work and kinetic energy to derive the acceleration.",
      "Find the magnitude and direction of ground friction."
    ],
    "checks": [
      [
        "Generalized force",
        "N"
      ],
      [
        "Centre acceleration",
        "m/s²"
      ],
      [
        "Ground friction, right positive",
        "N"
      ]
    ],
    "solve": p=>[2*p.F,4*p.F/(3*p.m),p.F/3],
    "solution": [
      "With clockwise rotation positive, φ̇=ẋ/R. The top velocity is ẋ+Rφ̇=2ẋ. Therefore δW=2Fδx.",
      "T=½(m+I/R²)ẋ²=¾m ẋ². Lagrange gives (3m/2)ẍ=2F, so a=4F/(3m).",
      "Translation gives ma=F+f; hence f=F/3 to the right. Rotation gives I a/R=(F−f)R, the same result. The condition μ_s≥F/(3mg) must hold."
    ],
    "diagram": "L 20 180 310 180|C 135 125 55|D 135 125|L 135 70 280 70|A 235 70 305 70|A 135 180 200 180|T 285 58 F|T 150 117 R|T 170 200 f|A 135 218 215 218|T 222 218 x"
  },
  {
    "id": "V01-23",
    "title": "Mass on a freely translating wedge",
    "level": "Advanced",
    "statement": "A wedge M can translate horizontally without friction. A block m slides without friction down its fixed-angle face β, descending toward the right relative to the wedge. Let X denote wedge translation to the right and s the distance downhill along the face. Ignore the wedge's constant gravitational energy.",
    "theory": "Absolute block velocity is the sum of wedge velocity and relative sliding velocity. The cross term in T produces inertial coupling.",
    "params": [
      {
        "key": "M",
        "label": "Body mass",
        "unit": "kg",
        "value": 4,
        "min": 1,
        "max": 8,
        "step": 1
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
        "key": "deg",
        "label": "Inclination β",
        "unit": "°",
        "value": 30,
        "min": 10,
        "max": 60,
        "step": 5
      }
    ],
    "questions": [
      "Write the position and velocity of the block.",
      "Derive T, U and both equations of motion.",
      "Solve for both accelerations and identify conserved momentum."
    ],
    "checks": [
      [
        "Relative downhill acceleration",
        "m/s²"
      ],
      [
        "Wedge acceleration (right positive)",
        "m/s²"
      ]
    ],
    "solve": p=>{const t=p.deg*Math.PI/180,b=Math.cos(t),a=9.81*Math.sin(t)/(1-p.m*b*b/(p.M+p.m));return[a,-p.m*b*a/(p.M+p.m)]},
    "solution": [
      "The block position is (X+s cosβ, h−s sinβ) up to a constant. Its squared speed is Ẋ²+2Ẋṡ cosβ+ṡ².",
      "T=½(M+m)Ẋ²+m cosβ Ẋṡ+½m ṡ². U=−mg s sinβ. X is cyclic.",
      "(M+m)Ẍ+m cosβ s̈=0; m cosβ Ẍ+m s̈=mg sinβ. Eliminate Ẍ to obtain s̈=g sinβ/[1−m cos²β/(M+m)].",
      "Ẍ=−m cosβ s̈/(M+m). Horizontal momentum (M+m)Ẋ+m cosβ ṡ is conserved. For M→∞, s̈→g sinβ."
    ],
    "diagram": "L 15 195 305 195|L 48 47 278 180|L 48 47 48 180|L 48 180 278 180|B 129 83 36 30 m|C 86 187 8|C 240 187 8|A 185 110 245 145|T 249 132 s|T 101 160 M|A 85 216 145 216|T 152 216 X"
  },
  {
    "id": "V01-24",
    "title": "Elastic pendulum",
    "level": "Advanced",
    "statement": "A mass m is attached to a massless ideal spring k of natural length ℓ₀ and can move in a vertical plane. The ideal spring exerts an axial force in tension and compression. Its polar coordinates are radius r>0 from the fixed pivot and angle θ from the downward vertical. At the chosen instant its radial velocity is u and angular velocity is w.",
    "theory": "The polar metric gives speed squared ṙ²+r²θ̇²; gravity couples radial and angular coordinates.",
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
        "key": "l0",
        "label": "Natural length",
        "unit": "m",
        "value": 1,
        "min": 0.5,
        "max": 1.5,
        "step": 0.1
      },
      {
        "key": "r",
        "label": "Current radius",
        "unit": "m",
        "value": 1.5,
        "min": 0.5,
        "max": 2.5,
        "step": 0.1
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
        "key": "u",
        "label": "Radial velocity",
        "unit": "m/s",
        "value": 0.5,
        "min": -2,
        "max": 2,
        "step": 0.5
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
      "Determine both DOF and derive T and U.",
      "Derive the exact radial and angular equations.",
      "Find equilibrium radius and evaluate both accelerations."
    ],
    "checks": [
      [
        "Equilibrium radius",
        "m"
      ],
      [
        "Radial acceleration",
        "m/s²"
      ],
      [
        "Angular acceleration",
        "rad/s²"
      ]
    ],
    "solve": p=>{const t=p.deg*Math.PI/180;return[p.l0+p.m*9.81/p.k,p.r*p.w**2-p.k*(p.r-p.l0)/p.m+9.81*Math.cos(t),-(2*p.u*p.w+9.81*Math.sin(t))/p.r]},
    "solution": [
      "x=r sinθ, y=−r cosθ. T=½m(ṙ²+r²θ̇²), U=½k(r−ℓ₀)²−mgr cosθ.",
      "Radial equation: m r̈−mrθ̇²+k(r−ℓ₀)−mg cosθ=0.",
      "Angular equation: mr²θ̈+2mr ṙθ̇+mgr sinθ=0. The r-dependent inertia produces the mixed term.",
      "At hanging equilibrium θ=0, r_e=ℓ₀+mg/k. The local small-motion frequencies are √(k/m) radially and √(g/r_e) angularly. Nonlinear coupling remains away from equilibrium."
    ],
    "diagram": "L 70 20 150 20|D 110 20|L 110 20 110 195|S 110 20 210 175 k|C 210 175 13|T 226 175 m|T 164 91 r|T 121 70 θ|A 210 190 210 219|T 221 214 mg"
  },
  {
    "id": "V01-25",
    "title": "Double pendulum with absolute angles",
    "level": "Advanced",
    "statement": "Two point masses m₁ and m₂ hang on massless rigid rods ℓ₁ and ℓ₂ in a vertical plane. Both angles θ₁ and θ₂ are measured from the downward vertical, not relative to the other rod. The hinges are frictionless. Instantaneous angular rates are w₁,w₂.",
    "theory": "The kinetic energy contains an inertial coupling proportional to cos(θ₁−θ₂). The configuration-dependent mass matrix is positive definite for positive masses and lengths.",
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
        "value": 1,
        "min": 1,
        "max": 5,
        "step": 1
      },
      {
        "key": "l1",
        "label": "First length",
        "unit": "m",
        "value": 1,
        "min": 0.5,
        "max": 2,
        "step": 0.1
      },
      {
        "key": "l2",
        "label": "Second length",
        "unit": "m",
        "value": 1.2,
        "min": 0.5,
        "max": 2,
        "step": 0.1
      },
      {
        "key": "d1",
        "label": "First absolute angle",
        "unit": "°",
        "value": 30,
        "min": -75,
        "max": 75,
        "step": 5
      },
      {
        "key": "d2",
        "label": "Second absolute angle",
        "unit": "°",
        "value": -20,
        "min": -75,
        "max": 75,
        "step": 5
      },
      {
        "key": "w1",
        "label": "First angular rate",
        "unit": "rad/s",
        "value": 1,
        "min": -2,
        "max": 2,
        "step": 0.5
      },
      {
        "key": "w2",
        "label": "Second angular rate",
        "unit": "rad/s",
        "value": -0.5,
        "min": -2,
        "max": 2,
        "step": 0.5
      }
    ],
    "questions": [
      "Write positions of both masses.",
      "Derive T, U and both exact Euler–Lagrange equations.",
      "Solve the two simultaneous acceleration equations at the given state."
    ],
    "checks": [
      [
        "First angular acceleration",
        "rad/s²"
      ],
      [
        "Second angular acceleration",
        "rad/s²"
      ],
      [
        "Kinetic energy",
        "J"
      ]
    ],
    "solve": p=>{const a=p.d1*Math.PI/180,b=p.d2*Math.PI/180,s=Math.sin(a-b),C=p.m2*p.l1*p.l2,A=(p.m1+p.m2)*p.l1**2,B=p.m2*p.l2**2,H=C*Math.cos(a-b),f=-C*s*p.w2**2-(p.m1+p.m2)*9.81*p.l1*Math.sin(a),h=C*s*p.w1**2-p.m2*9.81*p.l2*Math.sin(b),d=A*B-H*H;return[(B*f-H*h)/d,(A*h-H*f)/d,.5*A*p.w1**2+.5*B*p.w2**2+H*p.w1*p.w2]},
    "solution": [
      "r₁=(ℓ₁sinθ₁,−ℓ₁cosθ₁); r₂=r₁+(ℓ₂sinθ₂,−ℓ₂cosθ₂). Define A=(m₁+m₂)ℓ₁², B=m₂ℓ₂², C=m₂ℓ₁ℓ₂, Δ=θ₁−θ₂.",
      "T=½Aθ̇₁²+½Bθ̇₂²+C cosΔ θ̇₁θ̇₂. U=−(m₁+m₂)gℓ₁cosθ₁−m₂gℓ₂cosθ₂.",
      "First equation: Aθ̈₁+C cosΔ θ̈₂+C sinΔ θ̇₂²+(m₁+m₂)gℓ₁sinθ₁=0.",
      "Second equation: C cosΔ θ̈₁+Bθ̈₂−C sinΔ θ̇₁²+m₂gℓ₂sinθ₂=0.",
      "Let H=C cosΔ, f and h be the negatives of the nonacceleration terms in the first and second equations. Then θ̈₁=(Bf−Hh)/(AB−H²), θ̈₂=(Ah−Hf)/(AB−H²). AB−H²>0, so the solution is unique. Total energy is conserved."
    ],
    "diagram": "L 80 16 160 16|D 120 16|L 120 16 120 114|L 120 16 175 111|C 175 111 11|L 175 111 175 215|L 175 111 132 207|C 132 207 11|T 189 113 m₁|T 145 217 m₂|T 150 61 ℓ₁|T 144 158 ℓ₂|T 126 62 θ₁|T 180 153 θ₂"
  },
  {
    "id": "V01-26",
    "title": "Pendulum with a prescribed moving support",
    "level": "Advanced",
    "statement": "A point mass m on a massless rigid rod L is suspended from a support whose horizontal position is prescribed as s(t). The support has instantaneous velocity V and acceleration a. Angle θ is measured from the downward vertical; angular velocity is w. Gravity acts downward.",
    "theory": "A prescribed support coordinate is time dependent but is not an independent DOF. Use the inertial-frame velocity in T.",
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
      },
      {
        "key": "V",
        "label": "Support velocity",
        "unit": "m/s",
        "value": 1,
        "min": -3,
        "max": 3,
        "step": 0.5
      },
      {
        "key": "a",
        "label": "Support acceleration",
        "unit": "m/s²",
        "value": 2,
        "min": -8,
        "max": 8,
        "step": 0.5
      }
    ],
    "questions": [
      "Write the inertial position and velocity.",
      "Derive the time-dependent Lagrangian and exact angular equation.",
      "Evaluate kinetic energy and angular acceleration."
    ],
    "checks": [
      [
        "Kinetic energy",
        "J"
      ],
      [
        "Angular acceleration",
        "rad/s²"
      ]
    ],
    "solve": p=>{const t=p.deg*Math.PI/180;return[.5*p.m*(p.V**2+2*p.V*p.L*Math.cos(t)*p.w+p.L**2*p.w**2),-(9.81*Math.sin(t)+p.a*Math.cos(t))/p.L]},
    "solution": [
      "x=s(t)+L sinθ, y=−L cosθ. Hence ẋ=ṡ+Lcosθ θ̇ and ẏ=Lsinθ θ̇.",
      "T=½m[ṡ²+2ṡLcosθ θ̇+L²θ̇²]; U=mgL(1−cosθ). Only θ is varied in Lagrange's equation.",
      "d/dt(∂L/∂θ̇)=mL²θ̈+mL s̈cosθ−mL ṡsinθ θ̇. The last term cancels the matching derivative in ∂L/∂θ.",
      "Lθ̈+g sinθ=−s̈cosθ. Uniform support velocity alone has no effect on θ̈; acceleration is the excitation. Energy of the bead need not be conserved because the support can do work."
    ],
    "diagram": "L 25 32 295 32|B 105 18 55 28 support|A 105 8 215 8|D 133 46|L 133 46 133 208|L 133 46 216 186|C 216 186 13|T 222 203 m|T 178 110 L|T 145 101 θ|T 223 19 s(t)"
  },
  {
    "id": "V01-27",
    "title": "Rotating lever with spring and damper",
    "level": "Intermediate",
    "statement": "A rigid lever with pivot inertia I rotates in a horizontal plane. A linear damper c is attached at radius a and a linear spring k at radius b. Both are perpendicular to the lever at equilibrium and the spring is unstrained there. For small θ, use attachment displacements aθ and bθ. No other torque acts.",
    "theory": "For small rotation, the spring stiffness and damping reflect through the square of the lever arm.",
    "params": [
      {
        "key": "I",
        "label": "Pivot inertia",
        "unit": "kg·m²",
        "value": 1,
        "min": 0.2,
        "max": 3,
        "step": 0.2
      },
      {
        "key": "a",
        "label": "Damper arm",
        "unit": "m",
        "value": 0.5,
        "min": 0.2,
        "max": 1,
        "step": 0.1
      },
      {
        "key": "b",
        "label": "Spring arm",
        "unit": "m",
        "value": 1,
        "min": 0.5,
        "max": 1.5,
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
        "key": "c",
        "label": "Viscous coefficient",
        "unit": "kg/s",
        "value": 3,
        "min": 0,
        "max": 12,
        "step": 1
      },
      {
        "key": "deg",
        "label": "Small angle",
        "unit": "°",
        "value": 5,
        "min": -10,
        "max": 10,
        "step": 1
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
      "Derive T, U and D.",
      "Obtain linear equation and effective rotational coefficients.",
      "Evaluate angular acceleration and critical linear damper coefficient."
    ],
    "checks": [
      [
        "Effective rotational stiffness",
        "N·m/rad"
      ],
      [
        "Angular acceleration",
        "rad/s²"
      ],
      [
        "Critical linear damper coefficient",
        "kg/s"
      ]
    ],
    "solve": p=>{const K=p.k*p.b**2,B=p.c*p.a**2;return[K,-(K*p.deg*Math.PI/180+B*p.w)/p.I,2*Math.sqrt(p.I*K)/p.a**2]},
    "solution": [
      "T=½Iθ̇², U≈½kb²θ², D≈½ca²θ̇². Thus Iθ̈+ca²θ̇+kb²θ=0.",
      "Kθ=kb² and Bθ=ca². The extra lever-arm factor comes from converting the attachment force into torque.",
      "Critical rotational damping is Bcrit=2√(IKθ); therefore ccrit=2√(Ikb²)/a². This model is linearized and assumes zero spring preload."
    ],
    "diagram": "D 35 55|L 35 55 290 55|D 120 55|D 250 55|H 120 55 120 185 c|S 250 55 250 185 k|L 80 185 295 185|T 67 43 a|T 190 43 b|T 19 75 O|T 143 105 damper|T 265 105 spring"
  },
  {
    "id": "V01-28",
    "title": "Two oscillators linked by a viscous damper",
    "level": "Intermediate",
    "statement": "Masses m₁,m₂ slide independently on a horizontal frictionless track. Each is attached to its own fixed-wall spring k₁,k₂. A linear damper c connects the two masses. Both coordinates x₁,x₂ are measured rightward from equilibrium.",
    "theory": "The damper resists relative velocity. D=½c(ẋ₂−ẋ₁)², not ½c(ẋ₁²+ẋ₂²).",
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
        "max": 5,
        "step": 1
      },
      {
        "key": "k1",
        "label": "First spring",
        "unit": "N/m",
        "value": 20,
        "min": 5,
        "max": 50,
        "step": 5
      },
      {
        "key": "k2",
        "label": "Second spring",
        "unit": "N/m",
        "value": 30,
        "min": 5,
        "max": 50,
        "step": 5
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
        "key": "x1",
        "label": "First displacement",
        "unit": "m",
        "value": 0.2,
        "min": -0.5,
        "max": 0.5,
        "step": 0.1
      },
      {
        "key": "x2",
        "label": "Second displacement",
        "unit": "m",
        "value": -0.1,
        "min": -0.5,
        "max": 0.5,
        "step": 0.1
      },
      {
        "key": "v1",
        "label": "First velocity",
        "unit": "m/s",
        "value": 1,
        "min": -3,
        "max": 3,
        "step": 0.5
      },
      {
        "key": "v2",
        "label": "Second velocity",
        "unit": "m/s",
        "value": -0.5,
        "min": -3,
        "max": 3,
        "step": 0.5
      }
    ],
    "questions": [
      "Write T, U and D.",
      "Derive both equations and the energy-loss identity.",
      "Evaluate the two accelerations and dissipated power."
    ],
    "checks": [
      [
        "First acceleration",
        "m/s²"
      ],
      [
        "Second acceleration",
        "m/s²"
      ],
      [
        "Dissipated power",
        "W"
      ]
    ],
    "solve": p=>[(-p.k1*p.x1-p.c*(p.v1-p.v2))/p.m1,(-p.k2*p.x2-p.c*(p.v2-p.v1))/p.m2,p.c*(p.v1-p.v2)**2],
    "solution": [
      "T=½m₁ẋ₁²+½m₂ẋ₂²; U=½k₁x₁²+½k₂x₂²; D=½c(ẋ₁−ẋ₂)².",
      "m₁ẍ₁+k₁x₁+c(ẋ₁−ẋ₂)=0; m₂ẍ₂+k₂x₂+c(ẋ₂−ẋ₁)=0.",
      "Multiplying by the respective velocities and summing gives Ė=−c(ẋ₁−ẋ₂)²≤0. When velocities coincide, the damper transmits no force.",
      "The coupling is dissipative only; if c=0 the systems are independent."
    ],
    "diagram": "L 15 55 15 175|L 305 55 305 175|L 15 175 305 175|S 15 133 75 133 k₁|B 75 108 48 48 m₁|H 123 133 202 133 c|B 202 108 48 48 m₂|S 250 133 305 133 k₂|A 85 88 131 88|A 210 88 256 88|T 99 78 x₁|T 224 78 x₂"
  },
  {
    "id": "V01-29",
    "title": "Spring-loaded bead in a rotating radial slot",
    "level": "Advanced",
    "statement": "A bead m slides frictionlessly along a radial slot in a horizontal disc forced to rotate at prescribed constant angular speed Ω. A radial spring k of natural length ℓ₀ connects the bead to the centre and supports compression as well as tension. Its current radius r is positive. Ignore gravity's constant contribution and end stops.",
    "theory": "Because the rotation is prescribed, r is the only independent generalized coordinate. The inertial speed squared is ṙ²+Ω²r².",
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
        "key": "l0",
        "label": "Natural length",
        "unit": "m",
        "value": 0.5,
        "min": 0.2,
        "max": 1,
        "step": 0.1
      },
      {
        "key": "r",
        "label": "Current radius",
        "unit": "m",
        "value": 0.8,
        "min": 0.2,
        "max": 1.5,
        "step": 0.1
      },
      {
        "key": "Om",
        "label": "Prescribed rotation rate",
        "unit": "rad/s",
        "value": 2,
        "min": 0,
        "max": 6,
        "step": 0.5
      }
    ],
    "questions": [
      "Write the time-dependent constraint and energies.",
      "Derive the radial equation and condition for stable positive equilibrium.",
      "Evaluate radial acceleration, effective stiffness and critical spin."
    ],
    "checks": [
      [
        "Outward acceleration",
        "m/s²"
      ],
      [
        "Effective radial stiffness",
        "N/m"
      ],
      [
        "Critical angular speed",
        "rad/s"
      ]
    ],
    "solve": p=>[p.Om**2*p.r-p.k*(p.r-p.l0)/p.m,p.k-p.m*p.Om**2,Math.sqrt(p.k/p.m)],
    "solution": [
      "The inertial position is (r cosΩt,r sinΩt). T=½m(ṙ²+Ω²r²), U=½k(r−ℓ₀)².",
      "m r̈+(k−mΩ²)r=kℓ₀. Effective radial stiffness is k−mΩ².",
      "For k>mΩ² the positive equilibrium is r_e=kℓ₀/(k−mΩ²) and local ω²=k/m−Ω². At equality there is no finite equilibrium for ℓ₀>0. For larger Ω no positive equilibrium exists in this ideal radial model.",
      "The slot supplies a tangential reaction to maintain prescribed rotation. The actuator can exchange energy with the bead. A real finite slot limits the accessible radius."
    ],
    "diagram": "C 160 114 94|L 160 114 229 47|L 164 119 235 51|D 160 114|S 160 114 218 58 k|C 218 58 11|T 232 52 m|T 191 98 r|A 66 35 139 35|T 79 23 Ω|T 169 129 O"
  },
  {
    "id": "V01-30",
    "title": "Series RLC circuit as an oscillator",
    "level": "Intermediate extension",
    "statement": "An ideal series circuit contains inductance L, resistance R and capacitance C, driven by a prescribed voltage e(t). Choose capacitor charge q with current i=q̇ in the passive sign convention. At the chosen instant q and i are given. Use SI units; the component values are intentionally low-frequency teaching values.",
    "theory": "Magnetic energy ½Li² plays the role of kinetic energy; electric energy q²/(2C) plays the role of potential energy. Resistive dissipation is represented by ½Ri².",
    "params": [
      {
        "key": "L",
        "label": "Inductance",
        "unit": "H",
        "value": 0.5,
        "min": 0.1,
        "max": 2,
        "step": 0.1
      },
      {
        "key": "R",
        "label": "Resistance",
        "unit": "Ω",
        "value": 4,
        "min": 0,
        "max": 12,
        "step": 1
      },
      {
        "key": "C",
        "label": "Capacitance",
        "unit": "F",
        "value": 0.1,
        "min": 0.02,
        "max": 0.2,
        "step": 0.01
      },
      {
        "key": "q",
        "label": "Charge",
        "unit": "C",
        "value": 0.2,
        "min": -0.5,
        "max": 0.5,
        "step": 0.05
      },
      {
        "key": "i",
        "label": "Current",
        "unit": "A",
        "value": 1,
        "min": -3,
        "max": 3,
        "step": 0.5
      },
      {
        "key": "e",
        "label": "Applied voltage",
        "unit": "V",
        "value": 6,
        "min": -12,
        "max": 12,
        "step": 1
      }
    ],
    "questions": [
      "Write energy and dissipation functions in terms of charge.",
      "Derive the generalized equation and independently check Kirchhoff’s voltage law.",
      "Evaluate current derivative, stored energy and resistor power."
    ],
    "checks": [
      [
        "Current derivative",
        "A/s"
      ],
      [
        "Stored energy",
        "J"
      ],
      [
        "Resistor power",
        "W"
      ]
    ],
    "solve": p=>[(p.e-p.R*p.i-p.q/p.C)/p.L,.5*p.L*p.i**2+p.q**2/(2*p.C),p.R*p.i**2],
    "solution": [
      "Generalized coordinate q; T=½Lq̇², U=q²/(2C), D=½Rq̇², Q=e(t). T and U have units of energy; D has units of power.",
      "Lq̈+Rq̇+q/C=e(t). With i=q̇, this is Kirchhoff’s law L di/dt+Ri+q/C=e(t).",
      "E=½Li²+q²/(2C), and Ė=e i−Ri². For e=0, R=0 the ideal circuit oscillates at 1/√(LC).",
      "The force–voltage analogy maps m↔L, c↔R, k↔1/C, x↔q, and force↔voltage. This is an optional bridge to later electrical oscillation exercises."
    ],
    "diagram": "L 55 42 112 42|Z 112 42 215 42 R|L 215 42 265 42|I 265 42 265 134 L|L 265 134 265 180|L 265 180 185 180|K 185 180 135 180 C|L 135 180 55 180|L 55 180 55 133|C 55 110 23|L 55 87 55 42|T 46 104 +|T 47 124 −|T 15 111 e(t)|A 105 65 170 65|T 135 80 i"
  }
];
