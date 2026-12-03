(function(){
"use strict";
window.SCIML_COURSE={
  version:2,
  title:"Neural Networks & Scientific Machine Learning for Physicists",
  units:[
    {
      title:"Diagnostic & mathematical readiness",short:"Diagnostic",stage:"Foundations",time:"35–50 min",level:"Foundation",
      intro:"Check the mathematical and numerical tools needed before training a network.",
      objectives:["Track matrix shapes without trial-and-error","Apply the chain rule to nested scalar functions","Interpret gradients as sensitivities","Recognize why numerical scale and conditioning matter"],
      theory:"Scientific machine learning combines familiar physics mathematics in a computational graph. The prerequisites are not exotic: linear algebra, multivariable calculus, probability, numerical iteration and basic Python array reasoning.",
      eq:"X:(N,d), W:(d,h)  →  XW:(N,h)",
      derivation:["If X stores N observations with d features, each row is one state vector.","A weight matrix W maps d input coordinates to h hidden coordinates.","The product therefore contains N rows and h transformed coordinates per row."],
      workflow:["Predict every array shape before running code.","Differentiate a nested function by naming its intermediate variables.","Estimate whether a numerical step is dimensionally and numerically sensible."],
      research:"For the research track, also review Jacobians, Hessians, constrained optimization, ODE stability and nondimensionalization.",
      lab:"diag",q:"If X has shape (300,1) and W has shape (1,32), what is the shape of XW?",opts:["(1,32)","(300,32)","(32,300)"],ans:1,refs:[]
    },
    {
      title:"A neural network as a parametrized physical model",short:"What is a network?",stage:"Foundations",time:"50–70 min",level:"Core",
      intro:"Interpret a neuron as a nonlinear parametrized function rather than a black box.",
      objectives:["Write a neuron as an affine map followed by a response function","Explain why nonlinearity is necessary","Relate weights and biases to learnable coordinates","Separate model architecture from trained parameters"],
      theory:"A neuron first forms a linear combination and then applies a nonlinear response. A useful physics analogy is an effective coordinate z followed by a constitutive response σ(z). The biological analogy is optional; the mathematical model is what matters.",
      eq:"z = wx + b,   a = σ(z),   ŷ = f(x;θ)",
      derivation:["Two purely linear layers give W₂(W₁x+b₁)+b₂.","Collecting terms produces one effective matrix and one effective bias.","A nonlinear activation prevents that collapse and creates a richer function class."],
      workflow:["Change w and predict the horizontal scale of the activation.","Change b and predict the horizontal displacement.","Compare tanh, ReLU and a linear response."],
      research:"Smooth activations are especially relevant when derivatives of the network enter a scientific loss.",
      lab:"neuron",q:"Why is a nonlinear activation essential in an ordinary multilayer perceptron?",opts:["It makes matrix multiplication possible.","Otherwise successive linear layers collapse into one effective linear map.","It removes every local minimum."],ans:1,refs:[]
    },
    {
      title:"Learning as optimization on a loss landscape",short:"Loss landscapes",stage:"Foundations",time:"55–75 min",level:"Core",
      intro:"Connect fitting to minimization and interpret loss as an effective landscape in parameter space.",
      objectives:["Construct a mean-squared-error objective","Differentiate a simple loss","Read the sign of a gradient","Use the energy-landscape analogy without overextending it"],
      theory:"For regression, mean squared error compresses residuals into one scalar objective. Training is parameter estimation: find θ that makes the chosen objective small. The energy-landscape analogy is useful, but unlike a physical potential the loss is designed by the modeller.",
      eq:"L(θ)= (1/N) Σ(ŷᵢ−yᵢ)²,   θₙ₊₁ = θₙ − η∇L",
      derivation:["For ŷ=wx, each residual is rᵢ=wxᵢ−yᵢ.","Differentiating rᵢ² gives 2rᵢxᵢ.","Averaging those contributions gives dL/dw."],
      workflow:["Move a trial parameter across the loss curve.","Predict the gradient sign before reading it.","Relate the update direction to motion downhill."],
      research:"Momentum, stochastic gradients and adaptive preconditioning go beyond simple overdamped motion in the original parameter coordinates.",
      lab:"loss",q:"If dL/dw is positive and η>0, gradient descent moves w:",opts:["toward smaller w","toward larger w","in no predictable direction"],ans:0,refs:[]
    },
    {
      title:"Manual fitting, residuals & model adequacy",short:"Residuals",stage:"Foundations",time:"65–85 min",level:"Core",
      intro:"Manipulate physical-model parameters directly before asking an optimizer to do it.",
      objectives:["Fit a simple decay law manually","Distinguish loss magnitude from residual structure","Identify model mismatch","Connect parameter estimation to experimental practice"],
      theory:"A scalar loss is useful but incomplete. Residual patterns can reveal missing physics even when an aggregate error is small. Physicists should inspect the fitted curve, the residuals and parameter plausibility together.",
      eq:"y(x)=a exp(−bx),   rᵢ = ymodel(xᵢ)−yᵢ",
      derivation:["Amplitude a primarily controls the vertical scale.","Decay constant b controls the rate at which the model loses amplitude.","Correlated residuals indicate that errors are not behaving like independent measurement noise."],
      workflow:["Fit amplitude before fine-tuning decay.","Try to reduce MSE below the stated target.","Ask whether the remaining residuals look random or structured."],
      research:"Residual diagnostics should accompany train/test metrics, uncertainty analysis and domain checks.",
      lab:"fit",q:"A systematic oscillatory residual pattern most strongly suggests:",opts:["the model may be missing structure","the fit is necessarily perfect","more decimal places solve it"],ans:0,refs:[]
    },
    {
      title:"Multilayer networks as learned basis expansions",short:"Hidden layers",stage:"Foundations",time:"70–95 min",level:"Core",
      intro:"Relate hidden units to familiar basis-expansion ideas.",
      objectives:["Interpret hidden units as learned nonlinear features","Compare learned and fixed bases","Relate width to representational capacity","Recognize architecture as an inductive bias"],
      theory:"A one-hidden-layer network can be viewed as a weighted sum of nonlinear features. Unlike a fixed Fourier or polynomial basis, the effective features can move because their weights and biases are trainable.",
      eq:"f(x)=Σⱼ cⱼ σ(wⱼx+bⱼ)",
      derivation:["Each hidden unit contributes one nonlinear feature φⱼ(x)=σ(wⱼx+bⱼ).","Output weights cⱼ combine those features.","Training can adjust both the combination coefficients and the feature locations/scales."],
      workflow:["Increase the number of hidden features.","Compare the approximation with the target curve.","Separate representation error from optimization error."],
      research:"Architecture is an inductive bias. Physics-aware models can encode symmetry, conservation, locality or equivariance.",
      lab:"basis",q:"Compared with a fixed Fourier basis, a hidden layer gains flexibility mainly because:",opts:["its effective basis functions can change during training","it eliminates all approximation error","it never needs data"],ans:0,refs:[]
    },
    {
      title:"Backpropagation: the chain rule organized efficiently",short:"Backpropagation",stage:"Foundations",time:"90–120 min",level:"Core derivation",
      intro:"Trace sensitivities backward through a computational graph.",
      objectives:["Derive parameter gradients through a two-layer network","Distinguish forward values from backward sensitivities","Connect backpropagation to adjoint reasoning","Check gradient shapes"],
      theory:"Backpropagation is an efficient organization of the chain rule. In computational-physics language it is closely related to adjoint methods: reuse local derivatives in reverse order to obtain many parameter sensitivities from one scalar objective.",
      eq:"x → z₁ → a₁ → ŷ → L   ;   ∂L/∂W₁ = Xᵀ(∂L/∂z₁)",
      derivation:["Begin at ∂L/∂ŷ because the loss is scalar.","Move through the output affine map to obtain ∂L/∂W₂ and ∂L/∂a₁.","Multiply by the activation derivative to obtain ∂L/∂z₁.","Finish with the first affine map to obtain ∂L/∂W₁."],
      workflow:["Advance through the backward chain one local derivative at a time.","Check dimensions at each arrow.","Explain why reverse mode is attractive for many parameters and one scalar loss."],
      research:"Reverse-mode automatic differentiation generalizes this bookkeeping to large computational graphs.",
      lab:"backprop",q:"Why does backpropagation move from the loss toward earlier layers?",opts:["The chain rule propagates sensitivity through intermediate variables.","Inputs must always be differentiated numerically.","Matrix multiplication only works backward."],ans:0,refs:[]
    },
    {
      title:"Gradient descent as dynamics in parameter space",short:"Optimization",stage:"Foundations",time:"75–100 min",level:"Core",
      intro:"Explore learning-rate stability, overshoot and convergence.",
      objectives:["Interpret gradient descent as a discrete dynamical system","Relate learning rate to a numerical step size","Recognize overshoot and instability","Understand why optimizer behavior depends on parameterization"],
      theory:"The learning rate behaves like a numerical step size in the gradient-flow analogy. Too small is slow; too large can overshoot or become unstable. A good optimizer does not rescue a poorly posed model or badly scaled data automatically.",
      eq:"wₙ₊₁ = wₙ − η dL/dw",
      derivation:["Continuous gradient flow obeys dw/dt=−dL/dw.","Forward Euler with step η gives the usual gradient-descent update.","As in numerical ODE integration, step size affects stability."],
      workflow:["Start from the same initial parameter.","Compare small, moderate and large η.","Describe the trajectory using numerical-analysis language."],
      research:"Momentum and adaptive methods introduce additional state or coordinate-wise scaling, changing the effective dynamics.",
      lab:"gd",q:"In the gradient-flow analogy, increasing η most directly resembles:",opts:["increasing the numerical time step","adding more training data","changing the activation to linear"],ans:0,refs:[]
    },
    {
      title:"Build and train a neural network from scratch",short:"NumPy network",stage:"Foundations",time:"2–3 h",level:"Computational laboratory",
      intro:"Implement forward propagation, backpropagation and gradient descent with NumPy only.",
      objectives:["Implement a complete training loop","Verify gradient expressions against shapes","Reach a quantitative fitting target","Diagnose saturation or unstable updates"],
      theory:"This is the checkpoint where the mathematics becomes executable. The browser loads Python and NumPy only when requested. The goal is to reach a low loss without TensorFlow, PyTorch or another machine-learning framework.",
      eq:"forward → loss → backward → update",
      derivation:["Forward propagation caches z₁ and a₁ because the backward pass needs them.","The loss derivative provides the initial reverse-mode seed.","Every parameter update uses a gradient computed from the current forward pass."],
      workflow:["Run the reference implementation.","Change one component and observe failure or improvement.","Restore correctness, then meet the numerical loss target."],
      research:"Vary initialization scale and learning rate; explain slow or unstable training using activation saturation and gradient scale.",
      lab:"python",q:"What does dW1 = X.T @ dz1 represent?",opts:["the loss gradient with respect to first-layer weights","the prediction itself","a random initialization"],ans:0,refs:[]
    },
    {
      title:"Function approximation & the bridge to scientific ML",short:"SciML bridge",stage:"Foundations",time:"85–120 min",level:"Core synthesis",
      intro:"Connect the network you built to governing equations, inverse problems and scientific models.",
      objectives:["Form a differential-equation residual","Construct a composite scientific loss","Explain collocation points","Compare learned approximations with established numerical methods"],
      theory:"Once uθ(x) represents a function, derivatives and governing equations can enter the objective. This creates a bridge to physics-informed neural networks, inverse problems, neural ODEs and differentiable scientific models.",
      eq:"R(x)=d²uθ/dx²+k²uθ,   Lphysics=(1/N)Σ R(xᵢ)²",
      derivation:["Choose a network uθ(x).","Differentiate uθ with respect to coordinates.","Insert those derivatives into the governing equation.","Penalize the residual and boundary/initial-condition errors."],
      workflow:["Adjust the relative weight of data and physics terms.","Ask what happens when one term dominates.","Name a conventional solver that should be used as a baseline."],
      research:"A PINN is not automatically superior to finite differences, finite elements or spectral methods. Scientific validation requires comparison.",
      lab:"approx",q:"What distinguishes a physics-informed loss from ordinary data fitting?",opts:["It can penalize violation of governing equations or constraints.","It guarantees an exact solution.","It removes all trainable parameters."],ans:0,
      refs:[{label:"Raissi, Perdikaris & Karniadakis (2019), JCP",url:"https://doi.org/10.1016/j.jcp.2018.10.045"}]
    },
    {
      title:"Automatic differentiation & the PyTorch mental model",short:"Autodiff + PyTorch",stage:"Scientific ML",time:"90–130 min",level:"Professional workflow",
      intro:"Move from hand-written derivatives to computational graphs and framework-level training without losing the mathematics.",
      objectives:["Distinguish symbolic, numerical and automatic differentiation","Read a PyTorch training loop line by line","Explain gradient accumulation and zeroing","Map framework calls back to the equations already derived"],
      theory:"Automatic differentiation evaluates exact chain-rule derivatives of a program up to floating-point arithmetic. PyTorch records tensor operations in a graph, then reverse-mode differentiation computes gradients of a scalar objective with respect to trainable tensors.",
      eq:"loss.backward()  ↔  reverse-mode chain rule;   optimizer.step()  ↔  θ ← θ − update",
      derivation:["Forward operations create values and graph relationships.","backward() traverses that graph in reverse and accumulates parameter gradients.","zero_grad() clears old accumulated gradients before the next iteration.","step() applies the optimizer rule to the parameters."],
      workflow:["Match each PyTorch line to its from-scratch counterpart.","Predict which tensors receive gradients.","Inspect a minimal training loop and identify where data, model, loss and optimizer enter."],
      research:"Framework convenience should not hide numerical choices such as dtype, device, batching, scaling and reproducibility.",
      lab:"autodiff",q:"Why is optimizer.zero_grad() normally called before the next backward pass?",opts:["PyTorch gradients accumulate by default.","It randomizes the parameters.","It converts tensors to NumPy."],ans:0,
      refs:[{label:"PyTorch autograd mechanics",url:"https://docs.pytorch.org/docs/stable/notes/autograd.html"}]
    },
    {
      title:"Generalization, regularization & uncertainty",short:"Generalization",stage:"Scientific ML",time:"100–140 min",level:"Core scientific practice",
      intro:"Learn why fitting the training set is not the same as learning a reliable scientific relation.",
      objectives:["Separate training, validation and test roles","Recognize underfitting and overfitting","Use regularization as a modelling choice","Distinguish aleatoric and epistemic uncertainty"],
      theory:"A flexible model can fit measurement noise, sampling accidents or numerical artifacts. Scientific use requires out-of-sample tests, residual diagnostics and uncertainty awareness. Aleatoric uncertainty reflects irreducible observation noise, while epistemic uncertainty reflects uncertainty in the model or parameters.",
      eq:"Etest = E[(fθ(x)−y)²] on unseen samples;   Lreg = Ldata + λ||θ||²",
      derivation:["Increasing capacity can reduce training error monotonically.","Validation error can eventually worsen if the model fits noise.","Regularization trades some training fit for smoother or smaller-complexity solutions.","Uncertainty should be checked for calibration, not just plotted."],
      workflow:["Vary polynomial/model capacity on the same data.","Compare training and held-out error.","Explain why the minimum training error is not the selection rule."],
      research:"In scientific work, distribution shift can dominate standard i.i.d. generalization assumptions.",
      lab:"generalization",q:"Which observation is the clearest sign of overfitting?",opts:["Training error falls while validation error rises.","Both training and validation error fall.","The model has fewer parameters."],ans:0,
      refs:[{label:"Kendall & Gal (2017), uncertainty decomposition",url:"https://proceedings.neurips.cc/paper/2017/hash/2650d6089a6d640c5e85b2b88265dc2b-Abstract.html"}]
    },
    {
      title:"Classification & phase recognition",short:"Classification",stage:"Scientific ML",time:"90–125 min",level:"Core application",
      intro:"Translate regression intuition into probabilistic classification using physics-inspired order parameters.",
      objectives:["Interpret logits and sigmoid probabilities","Construct a binary cross-entropy loss","Read a confusion matrix","Avoid mistaking confidence for physical certainty"],
      theory:"Classification maps an input state to class probabilities or decision scores. In physics, examples include phase identification, event tagging and regime detection. The decision variable can be physically meaningful, but the classifier still needs held-out evaluation.",
      eq:"p(y=1|x)=1/(1+e^(−z)),   L=−[y log p+(1−y)log(1−p)]",
      derivation:["A logit z is an unconstrained real number.","The sigmoid maps z to (0,1).","Cross-entropy strongly penalizes confident incorrect predictions.","Thresholding p produces a discrete decision, but threshold choice affects false positives and false negatives."],
      workflow:["Move the classification threshold.","Inspect precision/recall-like trade-offs through the confusion counts.","Relate the synthetic order parameter to a phase boundary."],
      research:"Near critical regions, labels and finite-size effects can make a sharp binary target physically questionable.",
      lab:"classifier",q:"If a classifier outputs p=0.99 for the wrong class, cross-entropy:",opts:["penalizes it strongly","treats it as nearly correct","becomes exactly zero"],ans:0,refs:[]
    },
    {
      title:"Neural ODEs & differentiable dynamics",short:"Neural ODEs",stage:"Scientific ML",time:"110–150 min",level:"Advanced",
      intro:"Learn a continuous-time vector field instead of stacking a fixed number of discrete layers.",
      objectives:["Relate residual networks to time stepping","Formulate a learned vector field dz/dt=fθ(z,t)","Separate solver error from model error","Understand continuous-time latent dynamics"],
      theory:"A neural ODE parameterizes a time derivative with a neural network and obtains states by numerical integration. The idea connects residual updates with continuous dynamics, but numerical solver tolerances remain part of the model's computational behavior.",
      eq:"dz/dt=fθ(z,t),   z(t₁)=ODESolve(fθ,z(t₀),t₀,t₁)",
      derivation:["A residual block zₙ₊₁=zₙ+h fθ(zₙ) resembles one Euler step.","Letting the depth step become a continuous variable motivates an ODE.","Training differentiates the final objective with respect to parameters that influence the vector field and solution trajectory."],
      workflow:["Compare Euler trajectories at different step sizes.","Separate an incorrect decay parameter from an inaccurate integrator.","Explain why a learned continuous vector field does not remove numerical analysis."],
      research:"Continuous-depth models can use adjoint-style gradient calculations, but practical accuracy and stability depend on the solver and problem.",
      lab:"neuralode",q:"In a neural ODE, the neural network most directly parameterizes:",opts:["the time derivative / vector field","the number of data points","the ODE solver tolerance"],ans:0,
      refs:[{label:"Chen et al. (2018), Neural Ordinary Differential Equations",url:"https://papers.neurips.cc/paper/2018/hash/69386f6bb1dfed68692a24c8686939b9-Abstract.html"}]
    },
    {
      title:"Physics-informed neural networks for ODEs",short:"PINNs: ODEs",stage:"Scientific ML",time:"2–3 h",level:"Computational laboratory",
      intro:"Build the full PINN logic on an ODE before moving to PDEs.",
      objectives:["Construct ODE residual and boundary losses","Choose collocation points","Balance residual and condition terms","Verify against an analytical or conventional numerical solution"],
      theory:"A PINN represents the unknown solution with a differentiable network and trains it so that the governing equation and conditions are approximately satisfied at sampled coordinates. The residual is not a proof of global accuracy; independent validation is still required.",
      eq:"x''(t)+ω²x(t)=0;   L=Lresidual+λIC LIC",
      derivation:["Let xθ(t) be the network output.","Use automatic differentiation for dxθ/dt and d²xθ/dt².","Evaluate r(t)=d²xθ/dt²+ω²xθ at collocation points.","Add initial-condition penalties and optimize θ."],
      workflow:["Explore how candidate frequency and amplitude affect residual and boundary error.","Identify degenerate solutions that satisfy only part of the objective.","State the analytical solution used for verification."],
      research:"Loss-term imbalance, spectral bias and poor collocation can make apparently small training losses misleading.",
      lab:"pinnode",q:"Why are initial/boundary-condition terms needed in a PINN loss?",opts:["The differential equation alone can admit a family of solutions.","They make automatic differentiation possible.","They eliminate the need for collocation points."],ans:0,
      refs:[{label:"Raissi, Perdikaris & Karniadakis (2019), JCP",url:"https://doi.org/10.1016/j.jcp.2018.10.045"}]
    },
    {
      title:"PINNs for PDEs: heat, waves & failure modes",short:"PINNs: PDEs",stage:"Scientific ML",time:"2.5–3.5 h",level:"Advanced laboratory",
      intro:"Extend physics-informed training to space-time fields and learn when the method becomes difficult.",
      objectives:["Form a PDE residual in space and time","Separate domain, boundary and initial samples","Understand residual weighting and stiffness","Compare PINNs with finite-difference/finite-element/spectral baselines"],
      theory:"For PDEs the network maps coordinates such as (x,t) to a field uθ. Automatic differentiation supplies spatial and temporal derivatives. The practical challenge is often not writing the residual but optimizing a multi-term objective across scales.",
      eq:"∂u/∂t − D ∂²u/∂x² = 0",
      derivation:["Choose uθ(x,t).","Evaluate ut and uxx at interior collocation points.","Penalize ut−Duxx in the domain.","Add initial and boundary losses on their own sample sets."],
      workflow:["Vary a candidate diffusion coefficient in a known heat-equation mode.","Observe how PDE residual changes even when boundary conditions remain satisfied.","List at least one conventional PDE solver for comparison."],
      research:"PINNs can struggle with stiff, multiscale or high-frequency problems; low residual at collocation points is not sufficient evidence of global solution quality.",
      lab:"pinnpde",q:"A small PINN residual only at the training collocation points guarantees:",opts:["nothing about exact global accuracy by itself","an exact PDE solution everywhere","zero boundary error automatically"],ans:0,
      refs:[{label:"Raissi, Perdikaris & Karniadakis (2019), JCP",url:"https://doi.org/10.1016/j.jcp.2018.10.045"}]
    },
    {
      title:"Inverse problems & parameter identification",short:"Inverse problems",stage:"Scientific ML",time:"2–3 h",level:"Advanced laboratory",
      intro:"Use trajectories and governing structure to infer unknown physical parameters.",
      objectives:["Distinguish state estimation from parameter estimation","Form an inverse objective","Diagnose parameter non-identifiability","Use synthetic-data recovery as a verification test"],
      theory:"In an inverse problem, parameters of the physical model are unknown and must be inferred from observations. Neural networks can represent missing state fields or corrections, but identifiability still comes from the physics, data and experimental design.",
      eq:"x(t)=A e^(−γt) cos(ωt+φ),   (γ*,ω*)=argmin Ldata",
      derivation:["Generate or observe a trajectory.","Choose parameters or latent functions to infer.","Minimize mismatch while enforcing known structure.","Check whether different parameter combinations give nearly indistinguishable observations."],
      workflow:["Fit damping γ and angular frequency ω to synthetic measurements.","Inspect the loss near the optimum.","Explain which additional measurements would improve identifiability."],
      research:"A low prediction error does not prove that inferred parameters are physically unique.",
      lab:"inverse",q:"Two parameter sets that produce almost indistinguishable observations indicate a problem with:",opts:["identifiability","matrix multiplication","activation differentiability"],ans:0,
      refs:[{label:"PINNs paper: forward and inverse problems",url:"https://doi.org/10.1016/j.jcp.2018.10.045"}]
    },
    {
      title:"Structure-aware models: Hamiltonian, Lagrangian & graph networks",short:"Structure-aware ML",stage:"Research",time:"2.5–3.5 h",level:"Postgraduate / research",
      intro:"Encode mechanics, conservation and relational structure instead of asking a generic network to rediscover everything.",
      objectives:["Explain the inductive bias of Hamiltonian neural networks","Relate learned energy functions to equations of motion","Recognize when graph structure is natural","Compare unconstrained and structure-preserving rollouts"],
      theory:"Structure-aware learning places physical organization inside the model. Hamiltonian neural networks learn an energy function and obtain dynamics through Hamilton's equations; graph networks encode interacting entities and message passing. These choices restrict the hypothesis class in physically motivated ways.",
      eq:"q̇=∂Hθ/∂p,   ṗ=−∂Hθ/∂q",
      derivation:["Represent state with canonical coordinates (q,p).","Learn Hθ(q,p) rather than arbitrary time derivatives.","Differentiate Hθ to generate the vector field.","For many-body systems, represent entities as nodes and interactions as edges."],
      workflow:["Compare ordinary Euler and symplectic Euler energy drift on an oscillator.","Relate that numerical example to the value of respecting structure.","Choose whether a particle system is better represented as a flat vector or a graph."],
      research:"Inductive bias can improve extrapolation, but only when the assumed structure matches the system and coordinates.",
      lab:"structure",q:"A Hamiltonian neural network obtains dynamics primarily by:",opts:["differentiating a learned Hamiltonian","classifying each time step independently","removing the energy function"],ans:0,
      refs:[
        {label:"Greydanus, Dzamba & Yosinski (2019), Hamiltonian Neural Networks",url:"https://papers.neurips.cc/paper/2019/hash/26cd8ecadce0d4efd6cc8a8725cbd1f8-Abstract.html"},
        {label:"Cranmer et al. (2020), Lagrangian Neural Networks",url:"https://arxiv.org/abs/2003.04630"},
        {label:"Sanchez-Gonzalez et al. (2020), Graph Network Simulators",url:"https://proceedings.mlr.press/v119/sanchez-gonzalez20a.html"}
      ]
    },
    {
      title:"Neural operators, surrogate models & families of PDEs",short:"Neural operators",stage:"Research",time:"2.5–3.5 h",level:"Postgraduate / research",
      intro:"Move from learning one solution to learning mappings between functions.",
      objectives:["Distinguish function approximation from operator learning","Explain the goal of FNO and DeepONet at a high level","Understand surrogate-model validation","Recognize resolution and distribution-shift issues"],
      theory:"A standard network often approximates one finite-dimensional map or one solution field. Neural operators aim to learn maps between function spaces, such as coefficient/forcing fields to PDE solutions, so one trained model can act across a family of problem instances.",
      eq:"G: a(x) ↦ u(x),   with  Nθ ≈ G",
      derivation:["Classical PDE solvers repeatedly map problem data to solution fields.","Operator learning treats that entire mapping as the learning target.","Fourier neural operators parameterize part of the mapping in spectral space; DeepONet uses branch/trunk representations of input functions and query coordinates."],
      workflow:["Solve a simple Poisson problem spectrally.","Truncate Fourier modes and observe surrogate error.","Explain why training on one forcing distribution may not cover another."],
      research:"Operator-learning speedups are meaningful only after accounting for training cost, target accuracy, resolution, and out-of-distribution behavior.",
      lab:"operator",q:"The main distinction of neural operator learning is that it targets:",opts:["a mapping between functions / fields","only a single scalar parameter","a fixed lookup table with no generalization"],ans:0,
      refs:[
        {label:"Li et al. (2021), Fourier Neural Operator",url:"https://openreview.net/forum?id=c8P9NQVtmnO"},
        {label:"Lu et al. (2021), DeepONet",url:"https://doi.org/10.1038/s42256-021-00302-5"}
      ]
    },
    {
      title:"Research capstone: reproducible scientific machine learning",short:"Capstone",stage:"Research",time:"8–20 h+",level:"Graduate / postgraduate project",
      intro:"Design a small scientific study whose claim can survive comparison, ablation and reproduction.",
      objectives:["Formulate a falsifiable scientific question","Choose a conventional baseline","Define train/validation/test and physical metrics","Plan ablations and reproducibility artifacts","State limitations rather than hiding them"],
      theory:"The capstone is not 'train a network and show a plot'. A scientific ML project needs a physical question, a justified model, a numerical or analytical baseline, error metrics, uncertainty or sensitivity analysis, and enough documentation for another student to reproduce the result.",
      eq:"question → baseline → model → experiment → validation → ablation → interpretation",
      derivation:["Start from a physical claim, not an architecture.","Define what evidence would falsify or weaken that claim.","Choose a baseline before training the learned model.","Report failure cases, computational cost and sensitivity alongside success."],
      workflow:["Choose a project family and physical system.","Define data, governing equations and baseline.","Specify metrics, validation split and ablations.","Generate a local research plan and export it with course progress."],
      research:"Postgraduate students should add a short literature map, reproduce at least one published result or baseline, and document deviations from the reference setup.",
      lab:"capstone",q:"Which capstone design is scientifically strongest?",opts:["A model compared with baselines, held-out tests, physical metrics and ablations.","A low training loss with no baseline.","A visually attractive prediction from one initial condition."],ans:0,
      refs:[
        {label:"Neural ODE reference",url:"https://papers.neurips.cc/paper/2018/hash/69386f6bb1dfed68692a24c8686939b9-Abstract.html"},
        {label:"PINN reference",url:"https://doi.org/10.1016/j.jcp.2018.10.045"},
        {label:"Graph simulator reference",url:"https://proceedings.mlr.press/v119/sanchez-gonzalez20a.html"},
        {label:"DeepONet reference",url:"https://doi.org/10.1038/s42256-021-00302-5"}
      ]
    }
  ]
};
})();