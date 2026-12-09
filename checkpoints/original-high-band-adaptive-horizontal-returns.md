# A high-band transverse-return bound with adaptive horizontal sampling and vector-valued raw labels

**Unrestricted scalar eighth moment OPEN.** This is an application of a newly posted result, not a proof that a two-dimensional average equals our original one-dimensional trace. The primary source is Dominique Maldague, [arXiv:2612.07774v1 (4 December 2026), Theorem 2](https://arxiv.org/html/2612.07774v1#S1.SS2). For \(N\le x<2N\) the theorem bounds the eighth moment on \(\mathbb T^2\) of \(\sum b_x e(xu+x^3 t)\) **above** \(C\sqrt N\|b\|_4\) by \(C_\epsilon N^{2+\epsilon}\|b\|_4^8\), uniformly in arbitrary complex coefficients. Here \(N\) is the actual raw-coordinate shell, not the number of selected roots. Neither the full unresolved two-dimensional eighth restriction conjecture nor a sparse pointwise minor-arc bound is used.

### A dimension-free extension of the actual high threshold

Fix finitely many deterministic vectors \(v_x\) in a complex Hilbert space (their span is finite); write \(A_v=\sum_x\|v_x\|^4\). Put \(Z_v(u,t)=\sum v_x e(xu+x^3t)\). Then
\[
 \int_{\{\|Z_v\|\ge C'\sqrt N A_v^{1/4}\}}\|Z_v\|^8\,du\,dt
                  \ll_\epsilon N^{2+\epsilon} A_v^2 .                 \tag{1}
\]
For a standard isotropic complex Gaussian \(g\) on this finite span put \(b_x=\langle v_x,g\rangle\), using the convention linear in the first variable. For any fixed nonzero \(Z_v\), \(|\langle Z_v,g\rangle|\ge c\|Z_v\|\) with fixed positive probability. Also \(\mathbb E\sum|b_x|^4\ll A_v\), so requiring simultaneously \(\sum|b_x|^4\le C_1 A_v\) still has fixed positive probability by a union bound with a sufficiently large constant. Thus on the high set in (1) a fixed portion of the Gaussian expectation sees the **scalar theorem's own** high threshold and dominates a fixed multiple of \(\|Z_v\|^8\). Integrate, apply Theorem 2 to each realization and use \(\mathbb E(\sum |b_x|^4)^2\ll A_v^2\) by Gaussian eighth moments and Cauchy. There is no dimension- or alphabet-dependent rounding loss. The scalar paper is the source theorem; (1) and the following application are deductions.

### Back on the very same original band

Use depressed integral coordinates \(f(x)=x^3+\kappa x\) on one fixed actual signed shell of absolute size \(N\), reflecting a negative shell if necessary. Let \(\Omega\subset\mathbb T\) be the true band \(V\le|F|<2V\), \(\mu=|\Omega|>0,\ T_B=\int_\Omega |F|^8\asymp\mu V^8\). For each \(\theta\in\Omega\) allow a **new arbitrary conditional law** \(w_\theta(\beta)d\beta\) with integral one and \(0\le w_\theta\le K\). First freeze any list of vector systems \(v_{j,x}\), allowing them to depend on the known band or physical alphabet, but not to be freely refitted for each realized \((\theta,\beta)\). Set
\[
 Z_j(\theta,\beta)=\sum_x v_{j,x}e(f(x)\theta+x\beta),\qquad
 A_j=\sum_x\|v_{j,x}\|^4 .
\]
The shear \((\theta,\beta)\mapsto(\beta+\kappa\theta,\theta)\) preserves Haar measure. If with probability \(\rho\) under \((1_\Omega/\mu)w_\theta(\beta)d\theta d\beta\) **some** \(j\) has \(\|Z_j\|\ge aV\) above its own threshold \(C'\sqrt N A_j^{1/4}\), then
\[
                   K\sum_j A_j^2\ \gg_\epsilon\
                       \rho\,a^8 T_B/N^{2+\epsilon}.                 \tag{2}
\]
This follows by bounding \(w_\theta\) by \(K\) on the event and summing (1). More generally take the attained level \(\ge\max(aV,C'\sqrt N A_j^{1/4})\) for the winning \(j\). The winning index can depend on the measured point. The original angle was **not** resampled or shifted: only the transverse input-frequency offset is smeared. Boundedly equivalent original eighth weight restricted to this same band changes constants only. For an unreduced fixed integral cubic \(P\), one either uses its already fixed integral depressed model, or pulls back by the integer covers arising from \(x=3A m+B,\ (3Am+B)^3+\kappa(3Am+B)=27A^2P(m)+\mathrm{const}\) and the corresponding integer cover in the input-phase coordinate. A single nonintegral division of an angle on the torus is not justified.

For \(J\) systems of vectors of norm at most one supported on \(n\) roots, \(A_j\le n\). In the genuine high band, (2) prohibits scalar-band coherence from propagating into a broad family of horizontal offsets by arbitrary low-cap angle-dependent sampling, even with vector encodings of source classes and a finite menu of alternative charts. For example for \(N=n^{1+\sigma+o(1)}, V=n^{3/4+\eta+o(1)}, T_B\ge n^{5+\delta-o(1)}\), when \(2\eta>\sigma\) with slack, fixed \(a,\rho>0\) require \(KJ\ge n^{1+\delta-2\sigma-o(1)}\). The ordinary observation at \(\beta=0\) is a **point mass** and violates any finite density cap. Conversely \(\|Z_j\|\le n^{3/4}A_j^{1/4}\) by Hölder, so for \(N\gg n^{3/2}\) its high-threshold event is identically empty. The common critical shell \(N\asymp n^2\) is not addressed merely by calling its weights sparse. A genuine common sublattice \(d\mid x\) permits passing to the actual shell \(N/d\) since \((\theta,\beta)\mapsto(d^3\theta,d\beta+\kappa d\theta)\) has Haar pushforward before the bounded-density estimate. An arbitrary residue translate is **not** such a reduction: it creates a quadratic phase after division. No step here proves microscopic thickness in the transverse direction for the original high trace.
