# C03 checkpoint 57 — cross-center relative-label Sidon gives total one-walk collision \(\ll K_t^2\)

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED global one-walk label collision theorem with true covariance-edge \(L^2\) energy. Scalar eighth remains OPEN by exactly the same final \(p^{-1}\) gap after common-boundary autocorrelation.

C02's latest one-port cross-center theorem bounds only the identity codegree
\[
(Z,Q)=(0,1)
\]
between two source curves. The completed C02/C07 label-curve analysis is actually strong enough to retain the **entire relative label**
\[
(H,\nu)\in\mathbf F_p\times\mathbf F_p^\times.
\]

Using that full weighted relative-label Sidon property on each physical port, one can combine the two ports before summing centers and prove

\[
\boxed{
\sum_{a,b,Z,Q}
\mathcal W_{a,b,Z,Q}^2
\ll
M^{o(1)}K_t^2,
}
\tag{1}
\]
where

\[
m_r=\frac1{N_{g(r)}},
\]
\[
j_r
=
\sum_{s:(r,s)\in E_t}m_s^2,
\]
and
\[
\boxed{
K_t
=
\sum_r m_r^2j_r
=
\sum_{(r,s)\in E_t}(m_rm_s)^2.
}
\tag{2}
\]

This strengthens C01's near-uniform walk-label delocalization
\[
\sum\mathcal W^2
\ll
J_t^2\mathcal P_{\rm walk}
\]
to an intrinsic covariance-edge estimate.

On the uniform-edge branch,
\[
K_t\asymp D_t^2/n^4,
\qquad
\mathcal P_{\rm walk}\asymp D_t^2/n^2,
\]
so (1) gives the full one-walk participation ratio
\[
\boxed{
\frac{\sum\mathcal W^2}
{\mathcal P_{\rm walk}^2}
\ll
n^{-4+o(1)}
=
p^{-2+o(1)}.
}
\tag{3}
\]

Thus the genuine two-port walk labels themselves are already fully two-dimensionally delocalized.

The final scalar gap survives only because the four-edge word uses a **same-boundary autocorrelation** of those walk measures and then coherently sums the boundary.

## 1. One-port label measures

Fix one physical port role.

For a full center record \(r\) and one physical graph-boundary root \(a\), define the positive one-port measure
\[
f_{r,a}(\ell)
\]
on
\[
\mathcal G
=
\mathbf F_p\times\mathbf F_p^\times
\]
by summing the true neighbor weights
\[
m_s
\]
over all retained port neighbors \(s\) whose physical one-port label is
\[
\ell=(\zeta,\theta).
\]

Fixed source + boundary + label has \(M^{o(1)}\) physical provenance, so
\[
\sum_\ell |f_{r,a}(\ell)|^2
\ll
M^{o(1)}
\sum_{\substack{s\in\mathcal N_1(r)\\
\partial s=a}}
m_s^2.
\tag{4}
\]

Put
\[
j_{r,1,a}
=
\sum_{\substack{s\in\mathcal N_1(r)\\
\partial s=a}}
m_s^2,
\qquad
j_{r,1}
=
\sum_a j_{r,1,a}.
\tag{5}
\]

Then
\[
j_{r,1}\le j_r.
\tag{6}
\]

Define analogously
\[
g_{r,b},
\qquad
j_{r,2,b},
\qquad
j_{r,2}\le j_r
\tag{7}
\]
for the second physical port.

## 2. Full cross-center relative-label Sidon on one boundary

Take two full centers
\[
r,\bar r
\]
and the same port-1 graph boundary \(a\).

Consider the relative-label correlation
\[
\boxed{
C^{(1)}_{r,\bar r;a}
=
f_{r,a}*\widetilde{f_{\bar r,a}},
}
\tag{8}
\]
where
\[
\widetilde f(H,\nu)
=
\overline{f(-H,\nu^{-1})}.
\]

A coefficient of (8) at a prescribed
\[
(H,\nu)
\]
is a weighted sum over two physical target companions whose one-port labels have exactly that relative voltage/quotient phase.

The completed C02/C07 two-source label-curve theorem gives:

- for distinct live source chords, every nonexceptional prescribed relative label has \(M^{o(1)}\) companion-pair fibre;
- all positive-dimensional pole-cancelled/alignment branches have bounded source-pair degree and are already separated/paid;
- if the two selected source chords coincide, the only positive-dimensional self-alignment is the literal identity diagonal \((H,\nu)=(0,1)\); its contribution is exactly an \(\ell^2\) diagonal and is harmless.

Therefore the standard weighted-fibre Cauchy argument gives
\[
\boxed{
\|C^{(1)}_{r,\bar r;a}\|_2^2
\ll
M^{o(1)}
j_{r,1,a}\,j_{\bar r,1,a}.
}
\tag{9}
\]

The same theorem holds on port 2:
\[
\boxed{
\|C^{(2)}_{r,\bar r;b}\|_2^2
\ll
M^{o(1)}
j_{r,2,b}\,j_{\bar r,2,b}.
}
\tag{10}
\]

No character or voltage projector is inserted here. These are physical label-space convolution estimates.

## 3. One center's two-port walk measure

Ignore the cross-code deletion temporarily. Since all weights are nonnegative, restoring deleted pairs can only enlarge every cell mass and therefore gives a valid upper majorant.

For one center \(r\) and ordered graph boundary \((a,b)\), define the full Cartesian walk-label measure
\[
\boxed{
W_{r;a,b}
=
f_{r,a}*g_{r,b}.
}
\tag{11}
\]

The true center factor is
\[
m_r^2,
\]
so the full positive walk measure is pointwise dominated by
\[
\boxed{
\mathcal W_{a,b}
\le
\sum_r m_r^2 W_{r;a,b}.
}
\tag{12}
\]

All cross-code, endpoint-disjoint, A02/B03 and exact-lift restrictions only thin the right side.

## 4. Inner product of two center-walk measures

For finite abelian groups,
\[
\boxed{
\langle f*g,f'*g'\rangle
=
\langle
f*\widetilde{f'},
\widetilde g*g'
\rangle.
}
\tag{13}
\]

Hence by Cauchy,
\[
\left|
\langle
W_{r;a,b},
W_{\bar r;a,b}
\rangle
\right|
\le
\|C^{(1)}_{r,\bar r;a}\|_2
\,
\|C^{(2)}_{\bar r,r;b}\|_2.
\tag{14}
\]

Using (9)--(10),
\[
\left|
\langle
W_{r;a,b},
W_{\bar r;a,b}
\rangle
\right|
\ll
M^{o(1)}
\sqrt{
j_{r,1,a}j_{\bar r,1,a}
j_{r,2,b}j_{\bar r,2,b}
}.
\tag{15}
\]

Sum the ordered boundaries:
\[
\begin{aligned}
&\sum_{a,b}
\left|
\langle
W_{r;a,b},
W_{\bar r;a,b}
\rangle
\right|
\\
&\qquad\ll
M^{o(1)}
\left(
\sum_a
\sqrt{j_{r,1,a}j_{\bar r,1,a}}
\right)
\left(
\sum_b
\sqrt{j_{r,2,b}j_{\bar r,2,b}}
\right).
\end{aligned}
\]

Cauchy in each boundary variable gives
\[
\boxed{
\sum_{a,b}
\left|
\langle
W_{r;a,b},
W_{\bar r;a,b}
\rangle
\right|
\ll
M^{o(1)}
\sqrt{
j_{r,1}j_{\bar r,1}
j_{r,2}j_{\bar r,2}
}.
}
\tag{16}
\]

Since
\[
j_{r,i}\le j_r,
\]
\[
\boxed{
\sum_{a,b}
\left|
\langle
W_{r;a,b},
W_{\bar r;a,b}
\rangle
\right|
\ll
M^{o(1)}j_rj_{\bar r}.
}
\tag{17}
\]

## 5. Sum the full center coordinate

By (12),
\[
\begin{aligned}
\sum_{a,b}
\|\mathcal W_{a,b}\|_2^2
&\le
\sum_{r,\bar r}
m_r^2m_{\bar r}^2
\sum_{a,b}
\left|
\langle
W_{r;a,b},
W_{\bar r;a,b}
\rangle
\right|
\\
&\ll
M^{o(1)}
\sum_{r,\bar r}
m_r^2m_{\bar r}^2j_rj_{\bar r}.
\end{aligned}
\]

The center sum factorizes:
\[
\boxed{
\sum_{a,b}
\|\mathcal W_{a,b}\|_2^2
\ll
M^{o(1)}
\left(
\sum_r m_r^2j_r
\right)^2.
}
\tag{18}
\]

By definition (2),
\[
\boxed{
\sum_{a,b,Z,Q}
\mathcal W_{a,b,Z,Q}^2
\ll
M^{o(1)}K_t^2.
}
\tag{19}
\]

This proves (1).

## 6. Uniform-edge consequence

On C02's uniform-edge branch,
\[
K_t
\le
n^{o(1)}
\frac{D_t^2}{n^4}.
\tag{20}
\]

The hard two-port walk mass satisfies
\[
\mathcal P_{\rm walk}
\ge
n^{-o(1)}
\frac{D_t^2}{n^2}.
\tag{21}
\]

Therefore
\[
\frac{
\sum\mathcal W^2
}{
\mathcal P_{\rm walk}^2
}
\ll
n^{o(1)}
\frac{D_t^4/n^8}{D_t^4/n^4}
=
\boxed{
n^{-4+o(1)}.
}
\tag{22}
\]

Since
\[
p=n^{2+o(1)},
\]
this is
\[
\boxed{p^{-2+o(1)}}.
\]

So the one-walk label measure already has essentially full two-dimensional effective support.

This rules out the graph-support sharpness model of C03 checkpoint 53 **at the level of the actual one-walk measure**.

## 7. Why the scalar fourth moment is still not closed

For one ordered boundary \(\beta=(a,b)\), write
\[
P_\beta
=
\|\mathcal W_\beta\|_1.
\]

The physical four-edge relative-label word measure is
\[
M
=
\sum_\beta
\mathcal W_\beta*\widetilde{\mathcal W_\beta}.
\tag{23}
\]

Its total mass is the common-boundary positive quantity
\[
\Theta
=
\sum_\beta P_\beta^2.
\tag{24}
\]

The joint collision energy is
\[
\mathcal E_{H,\nu}
=
\|M\|_2^2.
\tag{25}
\]

Young and Cauchy give
\[
\begin{aligned}
\|M\|_2
&\le
\sum_\beta
P_\beta\|\mathcal W_\beta\|_2
\\
&\le
\left(
\sum_\beta P_\beta^2
\right)^{1/2}
\left(
\sum_\beta
\|\mathcal W_\beta\|_2^2
\right)^{1/2}.
\end{aligned}
\]

Using (19),
\[
\boxed{
\mathcal E_{H,\nu}
\le
M^{o(1)}
\Theta\,K_t^2.
}
\tag{26}
\]

This is exactly the intrinsic \(K_t\)-upper scale already reached in C02 by a different route.

The C08 Cauchy lower is
\[
\mathcal E_{H,\nu}
\ge
\Theta^2/p^2.
\tag{27}
\]

Combining (26)--(27) yields only
\[
\boxed{
\Theta
\ll
M^{o(1)}p^2K_t^2.
}
\tag{28}
\]

At the uniform floors,
\[
\Theta_{\rm hard}
\asymp
D_t^4/n^6,
\qquad
K_t^2
\asymp
D_t^4/n^8,
\qquad
p^2\asymp n^4,
\]
so (28) gives
\[
\Theta
\ll
D_t^4/n^4,
\]
still a factor \(n^2=p\) above the hard lower.

Thus the final missing \(p^{-1}\) is **not** one-walk joint-label delocalization: that is now fully paid.

It lives in the coherent sum of the same-boundary autocorrelations (23).

## 8. Exact retyping of the final gap

The remaining obstruction is:

> Given a family of boundary-indexed measures
> \[
> \mathcal W_\beta
> \]
> on \(\mathbf G_a\times\mathbf G_m\) with
> \[
> \sum_\beta\|\mathcal W_\beta\|_2^2
> \ll K_t^2,
> \]
> prove that the physical autocorrelations
> \[
> \mathcal W_\beta*\widetilde{\mathcal W_\beta}
> \]
> do not align coherently across \(\beta\).

A generic family of translated copies can saturate (26), so this requires a **cross-boundary relative-label theorem**, not another one-walk fibre theorem.

This is the precise boundary-synthesis analogue of C04's earlier center-synthesis warning.

## 9. Highest-value successor

Take two distinct ordered boundaries
\[
\beta=(a,b),
\qquad
\beta'=(a',b').
\]

Study the cross-boundary four-walk equation
\[
\boxed{
\ell_1\ell_2^{-1}
=
\ell_3\ell_4^{-1},
}
\tag{29}
\]
where
\[
\ell_1,\ell_2
\in
\operatorname{supp}\mathcal W_\beta,
\qquad
\ell_3,\ell_4
\in
\operatorname{supp}\mathcal W_{\beta'}.
\]

The next theorem must show that, outside bounded translation/reflection resonances, the physical cross-boundary relative-label map has an extra \(n^{-1}\) / \(p^{-1}\)-scale incidence saving.

No further fixed-center or one-walk label theorem is needed.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
