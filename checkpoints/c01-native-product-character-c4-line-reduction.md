# C01 checkpoint — native product-character C4 has constant rooted closings off the unique affine-line zero mode

**Status: PROVED signed fourth-trace reduction on one pair of original row-score cells. Scalar eighth remains OPEN only in the cross-row affine-line/cofactor aggregation.**

The native nonzero product-difference label is
\[
c(q,r)
=
(A(r)-A(q))(B(r)-B(q)).
\]

By multiplicative character orthogonality, its collision energy is naturally
tested by the physical kernel
\[
\chi(c(q,r)).
\]

This checkpoint combines that **native** character with the fixed-row
hyperbola theorem.

Fix one source original row-score cell
\[
X=\mathcal R_{g,C}
\]
and one target cell
\[
Y=\mathcal R_{h,D}.
\]

On the nonzero product branch define
\[
M_\chi(q,r)
=
1_{\{c(q,r)\ne0\}}
\,u_{q,r}\,
\sqrt{b_qb_r}\,
\chi(c(q,r)),
\tag{1}
\]
where
\[
|u_{q,r}|\le1,
\qquad
b_q=\frac1{n^2N_g},
\qquad
b_r=\frac1{n^2N_h}.
\]

Average the fourth trace over the full multiplicative-character group.

Then every surviving rectangle
\[
(q_1,q_2;r_1,r_2)
\]
satisfies
\[
\frac{c(q_1,r_1)c(q_2,r_2)}
     {c(q_2,r_1)c(q_1,r_2)}
=1.
\tag{2}
\]

The exact rooted classification is:

* if the rooted ratio
  \[
  K=
  \frac{c(q_2,r_1)}{c(q_1,r_1)}
  \]
  is not \(1\), there are at most
  \[
  \boxed{108}
  \]
  geometric choices for \(r_2\);

* if \(K=1\), the closing equation loses its quartic leading term and
  becomes exactly one affine line in the target potential plane.

Therefore the **only** positive-dimensional algebraic holonomy branch of the
native product-character trace is the affine potential-line branch.  There
is no second hidden curve, hyperbola, or high-degree identity component.

On the generic \(K\ne1\) branch,
\[
\boxed{
\frac1{p-1}
\sum_\chi
\|M_\chi\|_{S_4,\mathrm{gen}}^4
\ll
\frac{M^{o(1)}}{n^8\max(G,H)}.
}
\tag{3}
\]

Thus all remaining signed difficulty in the thin-row broad-score stratum is
the already-known parallel-potential-line/cofactor zero mode.

---

## 1. Rooted holonomy equation

For a source potential point
\[
q=(A_q,B_q)
\]
put
\[
F_q(A,B)
=
(A-A_q)(B-B_q).
\tag{4}
\]

Then
\[
c(q,r)=F_q(A_r,B_r).
\]

Fix
\[
q_1,q_2\in X,
\qquad
r_1\in Y
\]
on the nonzero branch and put
\[
K
=
\frac{F_{q_2}(r_1)}
     {F_{q_1}(r_1)}
\in\overline{\mathbf F}_p^\times.
\tag{5}
\]

Equation (2) for the unknown \(r_2\) is exactly
\[
\boxed{
F_{q_2}(r_2)
-
K F_{q_1}(r_2)
=0.
}
\tag{6}
\]

So the fourth-trace closing problem is again a translated product equation
on the fixed target row-score curve.

---

## 2. K not equal to 1: no point at infinity

Write
\[
r_2=(x,y,z,w)
\]
in the target row \(h\) and score \(D\), as in the fixed-row hyperbola
checkpoint.

The three homogeneous row/score equations are
\[
x^3-y^3+\kappa(x-y)T^2-hT^3=0,
\tag{7}
\]
\[
z^3-w^3+\kappa(z-w)T^2-hT^3=0,
\tag{8}
\]
\[
x^3+w^3+\kappa(x+w)T^2-DT^3=0.
\tag{9}
\]

The homogeneous degree-four part of (6) is
\[
\boxed{
(1-K)(x^2+w^2)(y^2+z^2).
}
\tag{10}
\]

For
\[
K\ne1,
\]
the fixed-row hyperbola proof applies verbatim.

At
\[
T=0,
\]
the cubics force
\[
x^3=y^3,\qquad z^3=w^3,\qquad x^3+w^3=0.
\]

Any projective solution has \(x,w\ne0\), and
\[
(w/x)^3=-1.
\]

As proved previously,
\[
x^2+w^2\ne0,
\qquad
y^2+z^2\ne0.
\]

Therefore (10) cannot vanish.

Hence the projective intersection has no point at infinity and is
zero-dimensional.  Bézout gives
\[
\boxed{
\#\{r_2:\text{(6) and the target row-score equations}\}
\le108.
}
\tag{11}
\]

All physical restrictions only thin this set.

---

## 3. K equals 1: exact affine-line degeneration

If
\[
K=1,
\]
the quartic terms in (6) cancel identically.

A direct expansion gives
\[
\begin{aligned}
F_{q_2}(A,B)-F_{q_1}(A,B)
={}&
(B_{q_1}-B_{q_2})A\\
&+
(A_{q_1}-A_{q_2})B\\
&+
A_{q_2}B_{q_2}-A_{q_1}B_{q_1}.
\end{aligned}
\tag{12}
\]

Thus every possible \(r_2\) lies on the affine potential line
\[
\boxed{
L(q_1,q_2):
\ (B_{q_1}-B_{q_2})A
+
(A_{q_1}-A_{q_2})B
+
A_{q_2}B_{q_2}-A_{q_1}B_{q_1}
=0.
}
\tag{13}
\]

Moreover \(r_1\) already lies on the same line because \(K=1\) was defined
from \(r_1\).

So the exceptional rectangle is exactly:

> two target potential points on one affine line canonically determined by
> the two source potential points.

There is no further algebraic branch.

If
\[
q_1=q_2
\]
as potential points, (13) is the zero equation; this is the ordinary
potential-collision diagonal and is already separated by the bounded
fixed-potential row/cofactor fibres.  The live off-diagonal branch has a
genuine line.

---

## 4. Generic unweighted rectangle count

The fixed row-score cell sizes satisfy
\[
|X|\ll G,
\qquad
|Y|\ll H
\tag{14}
\]
by the fixed-row-score state count.

Root the rectangle at
\[
(q_1,q_2,r_1).
\]

On
\[
K\ne1,
\]
equation (11) gives only \(O_P(1)\) choices for \(r_2\). Hence
\[
N_{\mathrm{gen}}^{(4)}
\ll
|X|^2|Y|.
\tag{15}
\]

Rooting in the reverse direction gives simultaneously
\[
N_{\mathrm{gen}}^{(4)}
\ll
|X||Y|^2.
\tag{16}
\]

Therefore
\[
\boxed{
N_{\mathrm{gen}}^{(4)}
\ll
GH\min(G,H).
}
\tag{17}
\]

This is the exact same combinatorial scale as the matched-label collision
bound, now derived inside the legal native character trace.

---

## 5. Weighted generic fourth trace

Every fourth-trace rectangle from fixed rows \(g,h\) has positive amplitude
at most
\[
b_{q_1}b_{q_2}b_{r_1}b_{r_2}
=
\frac1{n^8G^2H^2}.
\tag{18}
\]

Character averaging annihilates all non-holonomy-one rectangles exactly.
The remaining unit phases \(u_{q,r}\) have modulus at most one.

Combine (17)--(18):
\[
\boxed{
\frac1{p-1}
\sum_\chi
\|M_\chi\|_{S_4,\mathrm{gen}}^4
\ll
\frac{M^{o(1)}}{n^8\max(G,H)}.
}
\tag{19}
\]

No incomplete character sum is used.

For thin rows this is still far below the ambient Cartesian-envelope trace;
the only potentially larger contribution is (13).

---

## 6. Geometry of the exceptional line

Assume
\[
A_{q_1}\ne A_{q_2}.
\]

Then (13) has slope
\[
\boxed{
\rho_{\rm targ}
=
-\frac{B_{q_2}-B_{q_1}}
       {A_{q_2}-A_{q_1}}.
}
\tag{20}
\]

Thus the dangerous native product-character zero mode is literally a
parallel-potential-line mode.

This is the same geometry isolated by the existing C01 checkpoint
“parallel potential lines have a genuine Jacobi zero mode, but one fixed
cofactor slope is only linear”.

That checkpoint proves that after one line slope \(\rho\) and one genuine
cofactor slope/phase are fixed, only
\[
O(nM^{o(1)})
\]
physical records remain, with row-normalized mass
\[
n^{-1+o(1)}.
\]

Therefore the line branch is not a new algebraic obstruction.  It is the
already-known **cofactor-phase aggregation** obstruction.

---

## 7. Exact owner-level reduction

For the live four-state thin-row / broad-score stratum:

1. the native multiplicative-character average is legal because it is
   Parseval for the original product label \(c\);
2. every clean off-line holonomy rectangle has constant rooted closing
   fibre by (11);
3. its weighted fourth trace is (19);
4. the only branch not paid by this constant closing theorem is a family of
   affine potential lines;
5. on a fixed line slope, a super-target family must be broad in the genuine
   original cofactor phase.

Thus the owner-routed “matched-\((\tau,c)\) signed upper” has been reduced to
one precise remaining object:

\[
\boxed{
\text{parallel potential-line aggregation across distinct cofactor phases}.
}
\tag{21}
\]

No other matched-label geometric or character-holonomy exception remains.

---

## 8. Successor

Do not reopen positive product-difference fibres.

The next calculation must combine:

- the legitimate C05 two-sided row-to-cofactor-phase Bessel transfer;
- the exact line-zero-mode geometry (13);
- the fact that fixed \((\rho,\lambda_{\rm cof})\) mass is only
  \(n^{-1+o(1)}\);
- the paired B09 cofactor character before original-row summation.

Acceptance is either:

1. an actual gain for the distinct-cofactor-phase parallel-line operator; or
2. an exact replication model showing why that final line mode can still
   saturate.

No global STATUS/HANDOFF edit is made.
