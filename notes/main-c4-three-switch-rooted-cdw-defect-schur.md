# Three-switch star analysis: a fixed CDW defect has only \(n^{1/2+o(1)}\) normalized Schur load

**Branch:** \`research/c4-three-switch-star-kernel-20261204\`  
**Date:** 2026-12-04  
**Status:** PROVED CDW refinement of one endpoint-shift factor in the
three-switch star Gram.  A menu of \(J\) genuine six-root ordinary defects
costs only \(M^{o(1)}J n^{1/2+\varepsilon}\) in the normalized star-analysis
operator.  Coupled with the root-scale centered Ceva factor \(p^{-1}\), this
pays every \(J\le n^{1/2-c}\) menu with a fixed power.

The unrestricted scalar eighth remains OPEN on the broad-defect branch and
on the scalar-principal / centered-label integration outside this menu
regime.

The external convex-curve input is the audited
Cushman--Demeter--Wu theorem

\[
J_3\bigl(\{(x,P(x)):x\in A\}\bigr)
\ll_\varepsilon n^{3+\varepsilon}
\tag{1}
\]

on the strict one-sign cubic tail, together with its weighted six-linear
extension.  The audit/repair and weighted extension are recorded in commits

\[
6ce4a09d7be986f87219ea0322f1182e886a9e4f
\]

and

\[
a41d67dc6fd4ff65ced50340a3ebc732adc66620.
\]

---

## 1. One endpoint-shift factor inside the star Gram

Use the star-state notation of

\`main-c4-three-switch-star-third-moment-operator.md\`.

A source star is

\[
\sigma=(e_0,e_1,e_2)
\]

and a target star is

\[
\sigma'=(e'_0,e'_1,e'_2)
\]

with the same retained Cayley-label triple.

For one role \(j\), write the designated endpoints as

\[
b=y_j(\sigma),
\qquad
a=y_j(\sigma'),
\]

and put

\[
\Delta=P(a)-P(b).
\tag{2}
\]

On the nonzero branch,

\[
\Delta\ne0.
\]

The ordinary scalar factor in the star kernel is

\[
w(\Delta)=\frac{R_\Delta}{R_0}.
\tag{3}
\]

---

## 2. Refine \(R_\Delta\) by an actual six-root CDW defect

One ordered witness counted by \(R_\Delta\) is a four-root tuple

\[
(x,y,u,v)
\]

with

\[
P(x)-P(y)=d,
\qquad
P(u)-P(v)=d-\Delta.
\tag{4}
\]

Together with the actual anchor chord \((a,b)\), equations (2)--(4) give

\[
P(x)+P(v)+P(b)
=
P(y)+P(u)+P(a).
\tag{5}
\]

Define the genuine ordinary six-root defect

\[
\boxed{
H
=
x+v+b-y-u-a.
}
\tag{6}
\]

For this fixed anchor representation \((a,b)\), let

\[
R_{\Delta,H}(a,b)
\]

be the number of ordered witnesses (4) having defect (6).

Then exactly

\[
\boxed{
\sum_HR_{\Delta,H}(a,b)
=
R_\Delta.
}
\tag{7}
\]

The right side depends only on \(\Delta\), while the decomposition into
\(H\)-fibres remembers the actual two endpoint roots.

---

## 3. Rooted CDW: fixing one anchor endpoint saves a square root

The weighted CDW six-linear inequality says that for any six coefficient
functions \(c_i:A\to\mathbb C\),

\[
|\Lambda_H(c_1,\ldots,c_6)|
\ll_\varepsilon
n^\varepsilon
\prod_{i=1}^6\|c_i\|_2,
\tag{8}
\]

uniformly in the integer defect \(H\).

Fix one actual source endpoint

\[
b\in A.
\]

Take the coefficient attached to that root role to be the point mass

\[
\delta_b,
\qquad
\|\delta_b\|_2=1,
\]

and the other five coefficients to be \(1_A\), each with norm \(\sqrt n\).

Equation (8) gives

\[
\boxed{
\#\{
(a,x,y,u,v)\in A^5:
(5),(6)\text{ hold with fixed }b,H
\}
\ll_\varepsilon
n^{5/2+\varepsilon}.
}
\tag{9}
\]

This is the rooted vertical-slice form of CDW.

No quadratic defect is fixed; it has already been summed out for free.

By symmetry the same bound holds after fixing the target endpoint \(a\)
instead.

---

## 4. Fixed \(H\) gives an \(n^{1/2+o(1)}\) normalized star row sum

Fix a source star state \(\sigma\), hence in particular the source endpoint
\(b=y_j(\sigma)\), and fix one integer \(H\).

Define the refined role-\(j\) kernel

\[
\boxed{
K_{j,H}(\sigma,\sigma')
=
1_{\{\ell(\sigma)=\ell(\sigma')\}}
1_{\{\Delta\ne0\}}
\frac{R_{\Delta,H}(a,b)}{R_0}.
}
\tag{10}
\]

For each target endpoint \(a\), the value \(\Delta=P(a)-P(b)\) is fixed.

The already-proved same-Cayley / fixed-nonzero-endpoint-shift theorem leaves
only \(M^{o(1)}\) target star states \(\sigma'\) for one prescribed
\(\Delta\): once the role-\(j\) target edge is fixed, the common target base
\(h'\) and the other two exact edge scores are fixed, and their retained
Cayley labels have bounded physical fibres.

Therefore the rooted count (9) implies

\[
\sum_{\sigma'}
K_{j,H}(\sigma,\sigma')
\ll_\varepsilon
M^{o(1)}
\frac{n^{5/2+\varepsilon}}{R_0}.
\tag{11}
\]

On the strict private cubic tail,

\[
R_0=n^{2+o(1)}.
\]

Hence

\[
\boxed{
\sup_\sigma
\sum_{\sigma'}K_{j,H}(\sigma,\sigma')
\ll_\varepsilon
M^{o(1)}
n^{1/2+\varepsilon}.
}
\tag{12}
\]

The reverse argument fixes \(a\) and uses the symmetric rooted CDW bound,
so

\[
\boxed{
\sup_{\sigma'}
\sum_{\sigma}K_{j,H}(\sigma,\sigma')
\ll_\varepsilon
M^{o(1)}
n^{1/2+\varepsilon}.
}
\tag{13}
\]

Schur's test yields

\[
\boxed{
\|K_{j,H}\|_{2\to2}
\ll_\varepsilon
M^{o(1)}
n^{1/2+\varepsilon}.
}
\tag{14}
\]

This is an arbitrary-coefficient operator bound.

---

## 5. A menu of \(J\) defects

For a finite set

\[
\mathcal H\subset\mathbb Z,
\qquad
J=|\mathcal H|,
\]

put

\[
K_{j,\mathcal H}
=
\sum_{H\in\mathcal H}K_{j,H}.
\]

By (14),

\[
\boxed{
\|K_{j,\mathcal H}\|_{2\to2}
\ll_\varepsilon
M^{o(1)}
J n^{1/2+\varepsilon}.
}
\tag{15}
\]

This is already useful because all scalar factors in the three-switch star
kernel lie in \([0,1]\).

Define the witness-menu-refined full star kernel by replacing the role-\(j\)
factor

\[
\frac{R_{\Delta_j}}{R_0}
\]

with

\[
\frac{
\sum_{H\in\mathcal H}
R_{\Delta_j,H}
}{
R_0
}
\]

and retaining the other two scalar factors unchanged.

Entrywise,

\[
0\le
K_{\star,\mathcal H}^{(j)}
\le
K_{j,\mathcal H}.
\]

The same row/column Schur proof therefore gives

\[
\boxed{
\|K_{\star,\mathcal H}^{(j)}\|_{2\to2}
\ll_\varepsilon
M^{o(1)}
J n^{1/2+\varepsilon}.
}
\tag{16}
\]

No Hölder in the other two endpoint shifts is required.

---

## 6. Coupling to centered Ceva

Normalize the distinct-triple \(PGL_2\) Ceva adjacency by its degree.

On the centered label subspace,

\[
\boxed{
\|\mathsf A_{\rm Ceva}^\circ\|
\le
p^{-1}
=
n^{-1+o(1)}.
}
\tag{17}
\]

Whenever the physical score--label placement puts the star analysis (16)
before this centered label contraction, their combined norm is at most

\[
\boxed{
M^{o(1)}
J n^{-1/2+\varepsilon}.
}
\tag{18}
\]

Thus for every fixed \(c>0\),

\[
\boxed{
J\le n^{1/2-c}
}
\tag{19}
\]

gives a fixed-power contraction after choosing
\(\varepsilon<c/2\).

This statement uses the genuine original star states and the actual CDW
witnesses.  It does not insert an answer-selected prime or a synthetic
Fourier coordinate.

---

## 7. What a surviving star component must look like

Equation (16) gives a clean dichotomy for every role \(j\).

A component of the centered-Ceva star analysis which cannot be paid by a
root-half defect menu must be broad in the actual six-root coordinate (6).

More precisely, after discarding all pieces supported on

\[
|\mathcal H|\le n^{1/2-c},
\]

a surviving polynomial-scale obstruction cannot have its witness-weighted
role-\(j\) scalar mass concentrated on any such menu.

Since the role \(j\) is arbitrary, one may run this test on each of the
three star edges.

The live residual is therefore simultaneously:

1. centered in the \(PGL_2\) Ceva label;
2. not a shared-edge zero-shift diagonal;
3. broad in a genuine cross-star six-root ordinary defect on every role for
   which this refinement carries exponent-scale mass.

This is strictly stronger than the previous statement that the endpoint
shift \(\Delta\) itself has broad/high \(R_\Delta\) support.

---

## 8. Relation to the rooted-face CDW coordinate

The CDW coordinate here is attached to a pair of **two star copies**:

\[
(a,b)=(y_j(\sigma'),y_j(\sigma)).
\]

It is not automatically the same rooted-face coordinate

\[
H_{\rm face}-J_{\rm anchor}
\]

inside one hollow \(C_4\).

Therefore the present theorem should not identify those two labels.

What is common is the exact convex-curve six-root geometry and the same
weighted \(L^6\) theorem.

A useful future higher-order bridge would show that simultaneous broad
cross-star CDW defects and broad within-\(C_4\) rooted-face defects force a
shared characteristic-zero carrier.

No such identification is used in (14)--(19).

---

## 9. Rooted hierarchy

The same six-linear argument gives, for \(k\) fixed root roles in the CDW
sextuple,

\[
\boxed{
N_6(H\mid k\text{ prescribed roots})
\ll_\varepsilon
n^{(6-k)/2+\varepsilon}.
}
\tag{20}
\]

The cases relevant here are

\[
k=0:\quad n^{3+\varepsilon},
\]

\[
k=1:\quad n^{5/2+\varepsilon},
\]

\[
k=2:\quad n^{2+\varepsilon}.
\]

Thus if a later physical placement exposes both anchor endpoints before the
CDW witness is summed, a fixed defect \(H\) costs only

\[
n^{2+o(1)}
\]

witnesses, exactly the natural \(R_0\) scale.

This is the next potentially useful refinement for a two-position /
multi-edge contraction.

---

## 10. Updated short-C4 principal/centered frontier

The scalar-principal × label-centered cross term is now known to have two
independent lawful exits:

1. **canonical scalar centering**, which handles the genuine
   \(C^\circ\times A_{\rm Ceva}^\circ\) block at norm \(p^{-1}\) once
   placed;
2. **CDW witness refinement**, which gives an additional
   \(J n^{-1/2+o(1)}\) bound whenever one endpoint-shift factor is carried
   by a \(J\)-sized six-root defect menu.

Therefore a remaining cross-term obstruction must be both

- scalar-principal enough to escape the centered Markov block, and
- broad at least at the root-half scale in a genuine six-root defect.

This is a narrower physical target than the bare
\(C_{\rm prin}\times A_{\rm Ceva}^\circ\) ledger entry.

**Main scalar eighth remains OPEN.**
