# C04 checkpoint 15 — beta-zero inverse Cauchy forces signed cross-exact-shift wedges

**Status.** PROVED abstract weighted inverse lemma + direct A02 specialization.  
This is a point-evaluation statement: it does not try to bound \(\beta=0\) by \(L^2(d\beta)\).  Instead it shows that any \(\beta=0\) excess above the hybrid-energy scale must create a large **common-source, different-exact-shift** wedge correlation.

## 1. Abstract setup

Let \(\mathcal R\) be one fixed physical \((p,t)\) record family.  Each record \(r\) carries a complex coefficient \(a_r\) and a positive majorant
\[
|a_r|\le b_r\le\beta,
\qquad
\mu:=\sum_r b_r.
\tag{1}
\]

Let \(E\subseteq\mathcal R\times\mathcal R\) be any oriented physical pair support, and attach arbitrary unit phases
\[
|\kappa(r,s)|\le1.
\]

Every edge has its exact outer pair-score shift
\[
\tau(r,s)=T(U_s)-T(U_r)\in\mathbf Z.
\]

Assume the one-source exact-shift degree bound
\[
\boxed{
\sup_{r,\tau}
\#\{s:(r,s)\in E,\ \tau(r,s)=\tau\}
\le D.
}
\tag{2}
\]

Define the physical beta-zero quadratic form
\[
\boxed{
\mathcal Q
=
\sum_{(r,s)\in E}
a_r\overline{a_s}\,\kappa(r,s).
}
\tag{3}
\]

No auxiliary Fourier phase in \(\tau\) is inserted.

## 2. Sourcewise decomposition

For one source \(r\), put
\[
F_r
=
\sum_{s:(r,s)\in E}
\overline{a_s}\,\kappa(r,s),
\tag{4}
\]
and resolve by exact shift:
\[
F_r=\sum_\tau F_{r,\tau},
\]
\[
F_{r,\tau}
=
\sum_{\substack{s:(r,s)\in E\\
\tau(r,s)=\tau}}
\overline{a_s}\,\kappa(r,s).
\tag{5}
\]

Then
\[
\mathcal Q=\sum_r a_rF_r.
\]

Weighted Cauchy gives
\[
|\mathcal Q|^2
\le
\left(\sum_r\frac{|a_r|^2}{b_r}\right)
\left(\sum_r b_r|F_r|^2\right)
\le
\mu\,\mathcal W,
\tag{6}
\]
where
\[
\boxed{
\mathcal W:=\sum_r b_r|F_r|^2.
}
\tag{7}
\]

Hence
\[
\boxed{
\mathcal W\ge\frac{|\mathcal Q|^2}{\mu}.
}
\tag{8}
\]

The quantity \(\mathcal W\) is a genuine signed common-source wedge form.

## 3. The same-exact-shift wedge diagonal is small

Define
\[
\mathcal W_{\rm same}
=
\sum_r b_r\sum_\tau |F_{r,\tau}|^2.
\tag{9}
\]

By (2), each inner sum in (5) has at most \(D\) terms.  Therefore
\[
|F_{r,\tau}|^2
\le
D
\sum_{\substack{s:(r,s)\in E\\\tau(r,s)=\tau}}
|a_s|^2
\le
D\beta
\sum_{\substack{s:(r,s)\in E\\\tau(r,s)=\tau}}
b_s.
\tag{10}
\]

Sum in \(r,\tau\):
\[
\begin{aligned}
\mathcal W_{\rm same}
&\le
D\beta
\sum_{(r,s)\in E}b_rb_s\\
&\le
\boxed{
D\beta\mu^2.
}
\end{aligned}
\tag{11}
\]

This uses no cancellation.

## 4. Every excess is forced into different exact shifts

Expand
\[
\mathcal W
=
\mathcal W_{\rm same}
+
\mathcal W_{\rm cross},
\tag{12}
\]
where
\[
\boxed{
\mathcal W_{\rm cross}
=
\sum_r b_r
\sum_{\tau\ne\tau'}
F_{r,\tau}\overline{F_{r,\tau'}}.
}
\tag{13}
\]

Although the summands in (13) are complex, the whole quantity is real because
\[
\mathcal W_{\rm cross}
=
\mathcal W-\mathcal W_{\rm same}.
\]

Combining (8) and (11),
\[
\boxed{
\mathcal W_{\rm cross}
\ge
\frac{|\mathcal Q|^2}{\mu}
-
D\beta\mu^2.
}
\tag{14}
\]

In particular, if
\[
|\mathcal Q|^2
\ge
2D\beta\mu^3,
\tag{15}
\]
then
\[
\boxed{
\mathcal W_{\rm cross}
\ge
\frac{|\mathcal Q|^2}{2\mu}.
}
\tag{16}
\]

Thus a beta-zero excess cannot hide inside one exact Fourier mode.

## 5. Physical meaning of one cross term

A monomial in (13) is
\[
b_r\,
\overline{a_s}a_u\,
\kappa(r,s)\overline{\kappa(r,u)}
\tag{17}
\]
for two actual physical edges
\[
(r,s),\qquad(r,u)
\]
with the same source record \(r\) but
\[
\boxed{
\tau(r,s)\ne\tau(r,u).
}
\tag{18}
\]

Hence (16) is a **signed Cartesian wedge theorem**.

The three same-level records automatically satisfy the exact shift triangle
\[
\boxed{
\tau(s,u)
=
\tau(r,u)-\tau(r,s)\ne0.
}
\tag{19}
\]

Equation (19) is an exact integer identity, not a modular residue statement.

The outer records \(s,u\) need not be endpoint-disjoint from one another; that is a later physical cleanup, not hidden in this lemma.

## 6. A02 specialization

A02's hybrid exact-shift theorem proves, uniformly in one genuine fixed \((p,t)\) cell,
\[
\boxed{
D=M^{o(1)}.
}
\tag{20}
\]

For the true A01 conditional coefficients,
\[
\boxed{
\beta=n^{-2}.
}
\tag{21}
\]

Therefore the natural no-wedge threshold is
\[
|\mathcal Q|
\lesssim
M^{o(1)}n^{-1}\mu^{3/2}.
\tag{22}
\]

Any fixed-power violation of the desired local \(n^{-1}\) saving forces
\[
\boxed{
\mathcal W_{\rm cross}
\gg
|\mathcal Q|^2/\mu
}
\tag{23}
\]
on genuine common-source wedges with distinct exact outer shifts.

This is exactly the structure invisible to the hybrid
\[
L^2(d\beta)
\]
bound: the special point \(\beta=0\) can be large only by coherent interaction **between different exact shifts**.

## 7. Refinement by affine-center colors

Checkpoint 14 proves more:

for fixed source and one exact color
\[
(\tau,z,\Theta)
=
(\Delta T(U),\Delta\Tau,\Theta_{\mathbf Q}),
\]
there are at most \(96\) targets, and the reverse degree is also at most \(96\).

Thus every cross-shift wedge in the high branch can be refined without loss into two explicit shift-center colors
\[
c_1=(\tau_1,z_1,\Theta_1),
\qquad
c_2=(\tau_2,z_2,\Theta_2),
\qquad
\tau_1\ne\tau_2.
\tag{24}
\]

Within one color there is no hidden fan.

## 8. Exact successor

Checkpoint 15 converts the point-evaluation problem into a multi-edge physical problem.  The next task is no longer to compare \(H(0)\) with
\[
\int |H(\beta)|^2\,d\beta.
\]

Instead, on the cross-shift wedge family:

1. retain
   \[
   (z_i,\Theta_i)
   \]
   and the C02 exact code on both edges;
2. remove outer-target shared-root / one-chord feature collisions using A05's row-normalized collision lemmas;
3. square once more only on the surviving cross-color wedge family;
4. identify the resulting physical rectangles with C01's signed Jacobi \(C_4\) phase or B04 path-voltage holonomy.

A large \(\beta=0\) value has therefore been forced one step closer to the existing non-coboundary cycle machinery.
