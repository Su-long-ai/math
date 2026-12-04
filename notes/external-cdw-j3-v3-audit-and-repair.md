# Audit and repair of the CDW convex-curve \(J_3\) input

**Branch:** \`research/c4-switch-grid-block-response-20261204\`  
**Date:** 2026-12-04  
**Status:** independent repair of the two proof-presentation issues currently
visible in arXiv:2608.12316v3.  The repository may use the resulting
\[
J_3(\gamma(X))\ll_\varepsilon |X|^{3+\varepsilon}
\]
input without relying on the overlapping-cone step as written in v3.

External source:

Adam Cushman, Ciprian Demeter, Shukun Wu,  
*Near optimal three-fold additive energy bound for points on convex curves*,  
arXiv:2608.12316v3, 24 August 2026.

The paper proves, for

\[
\gamma(t)=(t,f(t))
\]

with \(f\) strictly convex,

\[
J_3(\gamma(X))
=
\#\left\{
(x_1,\ldots,x_6)\in X^6:
\sum_{i=1}^3\gamma(x_i)
=
\sum_{i=4}^6\gamma(x_i)
\right\}
\ll_\varepsilon |X|^{3+\varepsilon}.
\tag{1}
\]

A public referee-style audit has pointed out two presentation issues in the
v3 proof:

1. Proposition 3.4 invokes the disjoint-cone flat-decoupling corollary on
   functions whose Fourier supports lie in **adjacent unions**
   \(\Gamma_j\cup\Gamma_{j+1}\), so those supports are not pairwise
   disjoint.
2. The local blocks \(X_j\) used in Proposition 3.5 have
   \(|X_j|\le2D\), so the immediate extremal bound is naturally \(J(2D)\),
   not \(J(D)\).

Both issues admit short repairs using only tools already proved in the
paper.  This note records them because the current math repository now uses
(1) as a physical six-root input.

---

## 1. Inputs from the paper

Partition the ordered finite set \(X\) into consecutive rank blocks
\(I_1,\ldots,I_h\).

The paper constructs pairwise disjoint open cones

\[
\Gamma_1,\ldots,\Gamma_h
\]

(up to their common boundary rays and the origin) containing the relevant
chord-vector sectors.

For the adjacent-block sets \(X_j\), define

\[
G_j
=
|F_{X_j}|^2-|X_j||\varphi|^2,
\qquad
G=\sum_jG_j.
\tag{2}
\]

The admissible-thickening argument gives

\[
\operatorname{supp}\widehat G_j
\subset
\Gamma_j\cup\Gamma_{j+1}.
\tag{3}
\]

The paper also proves two analytic tools.

### Cone multiplier bound

For every open planar cone \(\Gamma\),

\[
\boxed{
\|P_\Gamma g\|_p
\le C_p\|g\|_p,
\qquad
1<p<\infty,
}
\tag{4}
\]

with \(C_p\) independent of the cone aperture/location.

### Disjoint-cone flat decoupling

If \(h_i\) have Fourier supports in pairwise disjoint cones, then for every
\(\eta>0\),

\[
\boxed{
\left\|\sum_i h_i\right\|_3^3
\lesssim_\eta
h^{1+\eta}
\sum_i\|h_i\|_3^3.
}
\tag{5}
\]

These are Lemma 2.7 and Corollary 2.10 of v3.

---

## 2. Repair of Proposition 3.4: regroup by the true disjoint cones

The issue in the printed proof is that the sets

\[
\Gamma_j\cup\Gamma_{j+1}
\]

overlap.

Do not apply (5) to the \(G_j\) directly.

Let

\[
Q_i=P_{\Gamma_i}.
\]

Because of (3), modulo Fourier-boundary sets of Lebesgue measure zero,

\[
G_j=Q_jG_j+Q_{j+1}G_j.
\tag{6}
\]

Use boundary conventions

\[
G_0=G_{h+1}=0.
\]

Regroup the pieces by their **actual single cone**:

\[
\boxed{
H_i
=
Q_iG_{i-1}+Q_iG_i.
}
\tag{7}
\]

Then

\[
\boxed{
G=\sum_{i=1}^hH_i,
}
\tag{8}
\]

and

\[
\operatorname{supp}\widehat H_i
\subset\Gamma_i.
\]

The supports in (8) are now genuinely pairwise disjoint, so (5) applies:

\[
\|G\|_3^3
\lesssim_\eta
h^{1+\eta}
\sum_i\|H_i\|_3^3.
\tag{9}
\]

By

\[
(a+b)^3\le4(a^3+b^3)
\]

and the \(L^3\) cone-projection bound (4),

\[
\begin{aligned}
\|H_i\|_3^3
&\le
4\left(
\|Q_iG_{i-1}\|_3^3
+
\|Q_iG_i\|_3^3
\right)\\
&\le
4C_3^3
\left(
\|G_{i-1}\|_3^3+\|G_i\|_3^3
\right).
\end{aligned}
\tag{10}
\]

Summing \(i\),

\[
\boxed{
\sum_i\|H_i\|_3^3
\le
8C_3^3
\sum_j\|G_j\|_3^3.
}
\tag{11}
\]

The remainder of the paper's proof is unchanged:

\[
\|G_j\|_3
\ll
\|F_{X_j}\|_6^2+|X_j|
\ll
\|F_{X_j}\|_6^2,
\tag{12}
\]

because the diagonal triple solutions give

\[
\|F_{X_j}\|_6^6
=
J_3(\gamma(X_j))
\gg |X_j|^3.
\]

Insert (11)--(12) into (9):

\[
\boxed{
\|G\|_3^3
\lesssim_\eta
h^{1+\eta}
\sum_j
\|F_{X_j}\|_6^6.
}
\tag{13}
\]

This is exactly Proposition 3.4.

Thus the adjacent-cone overlap is a proof-order issue, not a loss in the
estimate.

---

## 3. Safe repaired form of Proposition 3.5

The paper's adjacent block is

\[
X_j=I_j\cup I_{j+1},
\]

so the literal size statement is

\[
|X_j|\le2D.
\tag{14}
\]

Let \(J(N)\) be the paper's extremal three-fold energy quantity.

Using Lemma 3.3 and the repaired Proposition 3.4,

\[
\begin{aligned}
T_X(D)
&\ll
\|G\|_3^3\\
&\lesssim_\eta
h^{1+\eta}
\sum_jJ_3(\gamma(X_j)).
\end{aligned}
\]

Since

\[
h\ll N/D
\]

and every \(X_j\) has cardinality at most \(2D\),

\[
\sum_jJ_3(\gamma(X_j))
\le
hJ(2D).
\]

Hence the completely safe statement is

\[
\boxed{
T(N,D)
\lesssim_\eta
\left(\frac ND\right)^{2+\eta}
J(2D).
}
\tag{15}
\]

No attempt is made here to identify \(J(2D)\) with \(J(D)\).

The factor \(2\) in the recursive argument is harmless.

---

## 4. The \(J(2D)\) recurrence still proves the near-cubic theorem

The first key estimate of the paper is

\[
J(N)
\lesssim
\frac{N^4}{D}
+
\frac ND T(N,D).
\tag{16}
\]

Combine (15)--(16):

\[
\boxed{
J(N)
\lesssim_\eta
\frac{N^4}{D}
+
\left(\frac ND\right)^{3+\eta}
J(2D).
}
\tag{17}
\]

We now prove directly from (17) that, for every fixed \(\varepsilon>0\),

\[
\boxed{
J(N)\ll_\varepsilon N^{3+\varepsilon}.
}
\tag{18}
\]

Choose fixed parameters

\[
0<\eta<\varepsilon,
\qquad
0<\alpha<\varepsilon.
\]

For large \(N\), take

\[
2D\asymp N^{1-\alpha},
\tag{19}
\]

with an integer \(D\).  Then

\[
2D<N,
\]

so strong induction may be applied to \(J(2D)\).

The first term in (17) is

\[
\frac{N^4}{D}
\ll
N^{3+\alpha},
\tag{20}
\]

which is \(o(N^{3+\varepsilon})\).

For the recursive term, the induction hypothesis gives

\[
J(2D)
\le
C_\varepsilon(2D)^{3+\varepsilon}.
\]

Using (19),

\[
\begin{aligned}
\left(\frac ND\right)^{3+\eta}J(2D)
&\ll_{\eta,\varepsilon}
C_\varepsilon
N^{\alpha(3+\eta)}
N^{(1-\alpha)(3+\varepsilon)}\\
&=
C_\varepsilon
N^{3+\varepsilon-\alpha(\varepsilon-\eta)}.
\end{aligned}
\tag{21}
\]

Because

\[
\alpha(\varepsilon-\eta)>0,
\]

the recursive term has a fixed power saving relative to
\(N^{3+\varepsilon}\).

For sufficiently large \(N\), that saving absorbs every fixed constant in
(17), and the finitely many smaller \(N\) are absorbed into
\(C_\varepsilon\).

This closes the strong induction and proves (18).

Therefore the possible \(D\) versus \(2D\) mismatch does not affect the
theorem used by this repository.

---

## 5. Consequence for the present cubic project

On the strict one-sign tail of

\[
P(x)=x^3+\kappa x,
\]

after reversing orientation if needed,

\[
P''(x)=6x
\]

has one strict sign.  Therefore

\[
\gamma(x)=(x,P(x))
\]

is a strictly convex graph on the retained physical root set.

The repaired theorem gives

\[
\boxed{
J_3(\gamma(A))
\ll_\varepsilon
n^{3+\varepsilon}.
}
\tag{22}
\]

Consequently every fixed horizontal displacement \(H\) satisfies the
shifted collision bound used in the self-high notes:

\[
\sum_{s,t}\nu(s,t)\nu(s-H,t)
\le
J_3(\gamma(A))
\ll_\varepsilon n^{3+\varepsilon}.
\tag{23}
\]

Thus the following repository results remain valid with an internally
audited external input:

- the self-high six-root ordinary-defect gate;
- its root-private strengthening;
- the edge-load × defect-menu ledger;
- the identification of rooted face labels with translated CDW defects;
- the global vertical-slice bound on the rooted face measures.

---

## 6. Scope of this audit

This note does **not** independently reprove every combinatorial lemma of
Cushman--Demeter--Wu.

It specifically repairs the two currently visible issues in the v3
second-key-estimate chain:

1. overlapping adjacent cone supports in Proposition 3.4;
2. the \(D\) versus \(2D\) extremal scale in Proposition 3.5.

The repair uses only statements already proved earlier in the same paper
and gives a self-contained derivation of the final recurrence needed for
Theorem 1.1.

The source remains a 2026 arXiv preprint rather than a peer-reviewed
publication; this audit records exactly which external statements the
present project imports and which disputed proof steps have been replaced.

**Main scalar eighth remains OPEN.**
