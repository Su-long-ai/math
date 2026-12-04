# Möbius incidence gives a matrix-level fourth-moment saving for the heavy-strip potential product

**Branch:** research/main-three-record-primitive-determinant-20261204  
**Date:** 2026-12-04  
**Status:** PROVED a strict multiplicative-rectangle bound for the genuine heavy-strip potential product \(W_{jk}\). The unrestricted scalar eighth remains **OPEN**.

The pinned-Minkowski theorem gives a rooted collision estimate

\[
\sum_{j,w}r_j(w)^2\ll K^{7/3+o(1)}.
\]

That is already a real \(K^{-2/3}\) gain, but it is attached to the rooted
Bessel relabelling. The present theorem upgrades the same physical
potential geometry to an actual **matrix Schatten-four / multiplicative
rectangle** estimate.

Let

\[
P_j=(A_j,B_j)\in\mathbf F_p^2
\]

be the physical potential points of one root-private \(K\)-leaf heavy strip,
and

\[
W_{jk}=-(A_k-A_j)(B_k-B_j).
\tag{1}
\]

After removing the \(O(K)\) zero-\(W\) edges already paid on the incidence
branch, define the nonzero \(W\)-rectangle count

\[
\mathcal R_W
=
\#\left\{
(s,s',r,r'):
W_{sr}W_{s'r'}=W_{s'r}W_{sr'}\ne0
\right\}.
\tag{2}
\]

Then

\[
\boxed{
\mathcal R_W
\ll
K^{52/15+o(1)}.
}
\tag{3}
\]

The support-blind bound is \(K^4\), so (3) saves

\[
\boxed{
K^{8/15-o(1)}
}
\]

at the fourth-power level.

The proof uses the arbitrary-point-set Möbius incidence theorem of
Warren--Wheeler, arXiv:2107.12286, rather than a Cartesian-product
incidence bound.

## 1. Physical multiplicity input

The heavy-strip cubic pullback already proves:

1. the leaf-to-potential map
   \[
   R_j\mapsto(A_j,B_j)
   \]
   has \(O(1)\) physical multiplicity;
2. every fixed \(A\)-coordinate occurs for only \(O(1)\) leaves;
3. every fixed \(B\)-coordinate occurs for only \(O(1)\) leaves.

Thus, after changing constants, we may count the distinct potential point
set

\[
\mathcal P=\{(A_j,B_j)\},
\qquad
|\mathcal P|\asymp K,
\tag{4}
\]

and restore the physical leaf multiplicity at the end.

Also one heavy strip has at most one leaf per selected root-scale
\(q\)-column. Since \(p\asymp q\),

\[
K\ll p.
\tag{5}
\]

In particular

\[
K\le p^{15/13}
\]

for all sufficiently large \(p\), which is the range required by the
Warren--Wheeler arbitrary-point incidence theorem.

## 2. A \(W\)-rectangle is one Möbius incidence

Fix three potential points

\[
P_s=(a,b),
\qquad
P_{s'}=(c,d),
\qquad
P_r=(x,y),
\]

on the nondegenerate chart where the three relevant input \(A\)-coordinates
and output \(B\)-coordinates are distinct.

For a candidate fourth point

\[
P_{r'}=(z,w),
\]

equation (2) is

\[
(a-x)(b-y)(c-z)(d-w)
=
(c-x)(d-y)(a-z)(b-w).
\tag{6}
\]

Equivalently,

\[
\frac{z-c}{z-a}
\frac{w-d}{w-b}
=
\frac{x-c}{x-a}
\frac{y-d}{y-b}.
\tag{7}
\]

For fixed \(s,s',r\), (7) is a Möbius graph

\[
w=f_{s,s',r}(z).
\tag{8}
\]

More invariantly, \(f_{s,s',r}\) is the unique Möbius transformation
satisfying

\[
\boxed{
f(A_s)=B_{s'},
\qquad
f(A_{s'})=B_s,
\qquad
f(A_r)=B_r.
}
\tag{9}
\]

Then

\[
\boxed{
W_{sr}W_{s'r'}=W_{s'r}W_{sr'}
\iff
f_{s,s',r}(A_{r'})=B_{r'}.
}
\tag{10}
\]

The finite-field regression
main_potential_w_mobius_rectangle.py
checks (9)--(10) on thousands of random affine charts.

Degenerate triples caused by a repeated \(A\)- or \(B\)-coordinate number
only \(O(K^2)\), because every coordinate fibre is \(O(1)\). After the
choice of the fourth leaf they contribute only \(O(K^3)\) quadruples, below
the target (3).

## 3. Two multiplicities attached to one transformation

For a Möbius transformation \(f\), put

\[
k_f
=
\#\{j:f(A_j)=B_j\},
\tag{11}
\]

the ordinary incidence richness of \(f\) on the physical potential point
set.

Also put

\[
e_f
=
\#\left\{
(s,s'):
f(A_s)=B_{s'},
\ f(A_{s'})=B_s
\right\}.
\tag{12}
\]

Because a fixed value \(f(A_s)\) can equal \(B_{s'}\) for only \(O(1)\)
physical \(s'\),

\[
\boxed{
e_f\ll K.
}
\tag{13}
\]

Every valid triple \((s,s',r)\) in (9) determines at most one Möbius
transformation. Consequently

\[
\boxed{
\sum_f e_fk_f
\ll
K^3.
}
\tag{14}
\]

Finally, (10) gives

\[
\boxed{
\mathcal R_W
\ll
K^3+
\sum_f e_fk_f^2.
}
\tag{15}
\]

The \(K^3\) term absorbs the coordinate-degenerate and repeated-index
charts.

## 4. Rich Möbius transformations from Warren--Wheeler

Warren--Wheeler prove for any point set
\(\mathcal P\subset\mathbf F_p^2\),
\(|\mathcal P|\le p^{15/13}\), and any transformation set \(T\),

\[
I(\mathcal P,T)
\ll
K^{15/19}|T|^{15/19}
+
K^{23/19}|T|^{4/19}
+
|T|.
\tag{16}
\]

Let

\[
T_{\ge k}
=
\{f:k_f\ge k\}.
\]

For \(k\) larger than an absolute constant, apply (16) to \(T_{\ge k}\)
and use

\[
k|T_{\ge k}|
\le
I(\mathcal P,T_{\ge k}).
\]

Absorbing the last term and separating the two remaining terms yields the
coarse rich-transform consequence

\[
\boxed{
|T_{\ge k}|
\ll
\frac{K^{15/4}}{k^{19/4}}
+
\frac{K^{23/15}}{k^{19/15}}.
}
\tag{17}
\]

This derived form is slightly weaker than the paper's small-point
\(k\)-rich corollary, but it is valid throughout the present
\(K\ll p\) heavy-strip range because it uses the full incidence theorem
directly.

Bounded \(k\) is absorbed into \(O(K^3)\).

## 5. Dyadic richness sum

Fix a dyadic \(k\ge2\), and let

\[
\mathcal F_k
=
\{f:k\le k_f<2k\}.
\]

Write

\[
E_k=\sum_{f\in\mathcal F_k}e_f.
\]

From (14),

\[
E_k\ll\frac{K^3}{k}.
\tag{18}
\]

From (13) and (17),

\[
E_k
\ll
K|T_{\ge k}|
\ll
K\left(
\frac{K^{15/4}}{k^{19/4}}
+
\frac{K^{23/15}}{k^{19/15}}
\right).
\tag{19}
\]

The contribution of this dyad to (15) is at most

\[
(2k)^2E_k.
\]

Therefore

\[
\boxed{
\mathcal R_W(k)
\ll
\min
\left\{
K^3k,\;
K^{19/4}k^{-11/4}
+
K^{38/15}k^{11/15}
\right\}.
}
\tag{20}
\]

Choose

\[
k_0=K^{7/15}.
\tag{21}
\]

For \(k\le k_0\), use the first bound in (20). The dyadic sum is

\[
\ll
K^3k_0
=
K^{52/15}.
\tag{22}
\]

For \(k\ge k_0\), use the second bound. The decreasing first term is
largest at \(k_0\):

\[
K^{19/4}k_0^{-11/4}
=
K^{52/15}.
\tag{23}
\]

The increasing second term is largest at \(k\le K\):

\[
K^{38/15}K^{11/15}
=
K^{49/15},
\tag{24}
\]

which is smaller.

The logarithmic number of dyads is absorbed into \(K^{o(1)}\), proving
(3).

## 6. Matrix Schatten-four consequence

Let

\[
M_\eta(j,k)
=
m_{jk}\,\eta(W_{jk}),
\qquad
W_{jk}\ne0,
\tag{25}
\]

where

- \(\eta\) ranges over the complete multiplicative character group of
  \(\mathbf F_p^\times\);
- the support is any physical thinning of the heavy-strip ordered pairs;
- on one genuine reciprocal-row dyad,
  \[
  |m_{jk}|\le a_{\max}
  \]
  with \(a_{\max}/a_{\rm typ}=K^{o(1)}\).

Expanding

\[
\|M_\eta\|_{S_4}^4
=
\operatorname{Tr}(M_\eta M_\eta^*M_\eta M_\eta^*)
\]

and averaging over the complete Haar family, multiplicative orthogonality
selects exactly

\[
W_{sr}W_{s'r'}
=
W_{s'r}W_{sr'}.
\]

Hence

\[
\boxed{
\frac1{p-1}
\sum_\eta
\|M_\eta\|_{S_4}^4
\ll
a_{\max}^4
K^{52/15+o(1)}.
}
\tag{26}
\]

The phase-blind support estimate would allow

\[
a_{\max}^4K^4.
\]

Thus (26) gives the genuine matrix-level fourth-power saving

\[
\boxed{
K^{-8/15+o(1)}.
}
\tag{27}
\]

Equivalently,

\[
\left(
\frac1{p-1}
\sum_\eta
\|M_\eta\|_{S_4}^4
\right)^{1/4}
\ll
a_{\rm typ}
K^{13/15+o(1)}.
\tag{28}
\]

This is a different strictness statement from the rooted
\(K^{7/3}\) pinned-distance energy: it controls a true multiplicative
matrix rectangle.

## 7. Physical provenance and refinements

Every ingredient in (26) is attached to the same genuine leaf pair
\((j,k)\).

Any deterministic support restriction by

- exact level;
- CRT column increment;
- physical boundary role;
- outer record;
- carry/lift data;
- secant-Haar label;
- root-private mask

only deletes matrix entries and therefore cannot create new \(W\)-rectangles.

Thus (26) remains valid on every current physical refinement of the
root-private heavy strip.

No new projector is inserted after positive collapse.

## 8. What this does and does not close

**Proved:**

- a true single-port matrix-\(S_4\) fixed-power strictness for the A03
  centered-product character;
- the gain is \(K^{-8/15}\) at fourth-power level;
- it applies throughout the actual \(K\ll p\) root-scale range;
- near saturation must be carried by rich Möbius transformations on the
  physical potential point set, giving a concrete projective inverse
  structure.

**Not proved:**

- the A03 \(W\)-character is not the same observable as the literal paired
  B09 quotient \(\nu\);
- (26) therefore cannot simply replace the C08 B09 \(XDY\) upper;
- a positive lower on one selected A03 character still has to respect the
  real Mellin decomposition/projection order.

The most useful successor is now an inverse/intertwining theorem:

> if the original synchronized two-port source fails to exploit the strict
> \(W\)-matrix bound (26), then the same physical leaf population must
> concentrate on a family of rich Möbius graphs
> \[
> B=f(A),
> \]
> and that projective organization should be tested against the existing
> exact-carrier / cross-prime incidence ledger and the literal B09
> observable.

This is a concrete multi-record geometry, not another local fibre problem.
