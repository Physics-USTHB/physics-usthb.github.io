# Neural Networks & Scientific Machine Learning for Physicists

Self-study graduate/postgraduate course integrated into Physics USTHB.

## Course map

- Units 0–8 — foundations: mathematical readiness, neural-network interpretation, loss landscapes, residuals, learned bases, backpropagation, optimization, a NumPy network from scratch, and the bridge to scientific ML.
- Units 9–15 — scientific ML: automatic differentiation and PyTorch reasoning, generalization and uncertainty, classification, neural ODEs, PINNs for ODEs and PDEs, and inverse problems.
- Units 16–18 — research track: structure-aware models, graph physical simulators, neural operators/surrogates, and a reproducible capstone.

## Learning model

Every unit uses the same cycle:

1. predict;
2. derive;
3. experiment;
4. interpret;
5. pass a concept check;
6. record a research note.

Unit 7 additionally requires the in-browser NumPy training target. Unit 18 additionally requires a complete capstone research plan.

## Browser-local design

Course progress, notes and capstone planning stay in localStorage. Export/import uses a JSON file created in the browser. The NumPy laboratory loads Pyodide and NumPy only when the learner asks to run Python.

No student account, central gradebook or teacher-facing submission is created by this course.

## Research references

The advanced units link directly to primary or official sources, including:

- Raissi, Perdikaris & Karniadakis — Physics-informed neural networks (JCP, 2019)
- Chen et al. — Neural Ordinary Differential Equations (NeurIPS, 2018)
- Greydanus, Dzamba & Yosinski — Hamiltonian Neural Networks (NeurIPS, 2019)
- Cranmer et al. — Lagrangian Neural Networks (2020)
- Sanchez-Gonzalez et al. — Learning to Simulate Complex Physics with Graph Networks (ICML, 2020)
- Li et al. — Fourier Neural Operator (ICLR, 2021)
- Lu et al. — DeepONet (Nature Machine Intelligence, 2021)
- Kendall & Gal — aleatoric and epistemic uncertainty (NeurIPS, 2017)

## Validation expectations

The course deliberately does not claim that PINNs, neural operators or learned simulators replace established numerical methods. Advanced units ask students to compare learned approaches against analytical, finite-difference, finite-element, spectral or standard ODE-solver baselines as appropriate.

The capstone requires a physical question, a conventional baseline, held-out validation, physical diagnostics, ablations, computational-cost reporting, limitations and reproducibility notes.
