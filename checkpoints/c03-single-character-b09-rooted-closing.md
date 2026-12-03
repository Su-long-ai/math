# C03 checkpoint 32 — single-character B09 ratio phase has \(O(n)\) rooted closings, but still misses one global power

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED diagonal-character rooted closing theorem + sharp exponent audit. Scalar eighth remains OPEN.

Checkpoint 31 shows that the currently documented scalar Mellin chain has one multiplicative-character index. For the paired B09 Jacobi phases the natural diagonal phase is
\[
\nu(c,d)=\frac{\lambda(c,d)}{\mu(c,d)}.
\]

This checkpoint proves the first genuine single-character theorem:

> on the current generic derivative-unit / first-prime-injective chart, two distinct source chords never produce proportional rational functions
> \[
> d\longmapsto \nu(c,d).
> \]

Consequently, for fixed distinct sources \(c_1,c_2\), one fixed target \(d_1\), and the single-character holonomy condition
\[
H_\nu=1,
\]
there are only
\[
\boxed{O(n)}
\]
physical choices for the second target \(d_2\).

The cleared equation has total degree at most \(8\), so the explicit bound is \(8n\).

This is the correct one-character analogue of C01's rooted second-phase theorem.

However, on an unrestricted \(n^2\)-chord family it gives at best
\[
O(n^7)
\]
surviving rectangles, hence
\[
n^{-1+o(1)}
\]
at atom amplitude \(n^{-2+o(1)}\).

The target fourth-trace scale is \(n^{-2+o(1)}\).

Therefore the diagonal one-character problem is now **exactly one power short** after the best generic rooted algebraic bound. The missing \(n\) must come from the already-retained physical carrier: potential/Möbius geometry, original row normalization, or a second genuinely independent phase coordinate.

## 1. Explicit phase formulas

Use the depressed cubic
\[
P_\kappa(X)=X^3+\kappa X,
\]
and
\[
Q(a,b)=a^2+ab+b^2+\kappa.
\]

For a source chord
\[
c=(x,y),
\]
put
\[
j=x-y,
\qquad
q=Q(x,y),
\qquad
g=P_\kappa(x)-P_\kappa(y)=jq.
\]

For a target chord
\[
d=(z,w),
\]
put
\[
k=z-w,
\]
\[
\rho=P_\kappa(z)-P_\kappa(x),
\]
\[
\Omega
=
jQ(z,w)-kq,
\]
and
\[
\Omega^\times
=
(z-x)Q(w,y)
-
(w-y)Q(z,x).
\]

Then
\[
\lambda(c,d)=\frac{\Omega}{g},
\qquad
\mu(c,d)=\frac{\Omega^\times}{\rho},
\]
hence
\[
\boxed{
\nu(c,d)
=
\frac{\Omega\,\rho}
{g\,\Omega^\times}.
}
\tag{1}
\]

Work on the generic chart where all displayed denominators, chord gaps, score rows and derivatives are units.

## 2. Distinct sources cannot give proportional \(\nu\)-functions

Assume
\[
\boxed{
\nu(c_2,d)=C\,\nu(c_1,d)
}
\tag{2}
\]
as an identity of rational functions in the target variables \((z,w)\), for some nonzero constant \(C\).

Write
\[
c_i=(x_i,y_i).
\]

We prove
\[
c_1=c_2.
\]

### Step 1 — the first endpoints coincide

For one source \(c=(x,y)\),
\[
\rho=P_\kappa(z)-P_\kappa(x)
\]
contains the vertical factor
\[
z-x.
\]

At \(z=x\),
\[
\Omega^\times(x,w)
=
-(w-y)Q(x,x)
=
-(w-y)P_\kappa'(x).
\tag{3}
\]

On the derivative-unit chart this is not the zero polynomial in \(w\).

Also
\[
\Omega(x,w)
\]
has \(w^2\)-coefficient
\[
j=x-y\ne0,
\]
so it is not identically zero on a vertical line.

Therefore
\[
z=x
\]
is a genuine vertical zero divisor of \(\nu(c,d)\).

If (2) holds, the vertical divisor \(z=x_2\) of \(\nu(c_2,\cdot)\) must also be a vertical zero divisor of \(\nu(c_1,\cdot)\). The only possible source is
\[
P_\kappa(x_2)=P_\kappa(x_1).
\]

On the retained first-prime root core, \(P_\kappa\) is injective on the physical roots. Hence
\[
\boxed{x_1=x_2=:x.}
\tag{4}
\]

## 3. First two \(w=\infty\) coefficients force the second endpoints to coincide

With \(x_1=x_2=x\), write
\[
q_i=Q(x,y_i).
\]

Since the \(\rho\)-factor is now common, compare the Laurent expansion of
\[
\frac{\Omega}{g\,\Omega^\times}
\]
as \(w\to\infty\).

For one source \((x,y)\),
\[
\Omega
=
j w^2+(jz+q)w+O(1),
\tag{5}
\]
while
\[
\Omega^\times
=
(z-x)w^2+
\bigl((z-x)y-Q(z,x)\bigr)w
+O(1).
\tag{6}
\]

Since \(g=jq\),
\[
\nu(c,(z,w))
=
\frac{\rho(z)}
{q(z-x)}
\left[
1+\frac{B_y(z)}w+\frac{C_y(z)}{w^2}+O(w^{-3})
\right].
\tag{7}
\]

The first correction is
\[
\boxed{
B_y(z)
=
\frac{
(y-z)
(\kappa+x^2+2xy+2xz-2yz)
}{
(x-y)(x-z)
}.
}
\tag{8}
\]

### Leading coefficient

Identity (2) forces
\[
\boxed{
C=\frac{q_1}{q_2}.
}
\tag{9}
\]

### First correction

It also forces
\[
B_{y_2}(z)=B_{y_1}(z).
\]

Direct subtraction gives
\[
\boxed{
B_{y_2}-B_{y_1}
=
-\frac{
(y_1-y_2)
\bigl(
\kappa+x^2+2xy_1+2xy_2-2y_1y_2
\bigr)
}{
(x-y_1)(x-y_2)
}.
}
\tag{10}
\]

If
\[
y_1\ne y_2,
\]
we must have
\[
\boxed{
\kappa+x^2+2x(y_1+y_2)-2y_1y_2=0.
}
\tag{11}
\]

### Second correction

Under (11), the difference of the \(w^{-2}\) coefficients simplifies to a nonzero scalar multiple of
\[
\boxed{
3xy_1+3xy_2-4y_1y_2
+(y_1+y_2)z
-4z^2.
}
\tag{12}
\]

For (2) to hold identically, (12) would have to vanish as a polynomial in \(z\).

But the \(z^2\)-coefficient is
\[
-4\ne0
\]
on the retained odd-prime progression.

Contradiction.

Hence
\[
\boxed{
y_1=y_2.
}
\tag{13}
\]

Together with (4),
\[
\boxed{
c_1=c_2.
}
\tag{14}
\]

This proves the nonproportionality theorem.

## 4. Cleared diagonal-holonomy equation has degree at most eight

Fix distinct sources
\[
c_1,c_2
\]
and one target
\[
d_1.
\]

Let
\[
C=
\frac{\nu(c_2,d_1)}
{\nu(c_1,d_1)}.
\]

The holonomy condition
\[
H_\nu=1
\]
for a second target
\[
d=(z,w)
\]
is
\[
\boxed{
\nu(c_2,d)
=
C\nu(c_1,d).
}
\tag{15}
\]

Clearing denominators using (1) gives
\[
\boxed{
H_C(z,w)
=
g_1\Omega_2\rho_2\Omega^\times_1
-
C g_2\Omega^\times_2\Omega_1\rho_1
=0.
}
\tag{16}
\]

The factor degrees are:
\[
\deg\Omega_i\le2,
\qquad
\deg\rho_i\le3,
\qquad
\deg\Omega^\times_i\le3.
\]

Therefore
\[
\boxed{
\deg H_C\le8.
}
\tag{17}
\]

By the nonproportionality theorem, for
\[
c_1\ne c_2
\]
the polynomial \(H_C\) is not identically zero.

Hence Cartesian Schwartz--Zippel on \(A\times A\) gives
\[
\boxed{
\#\{d\in A^2:H_C(d)=0\}
\le8n.
}
\tag{18}
\]

All generic-support deletions only decrease this count.

## 5. Single-character rooted closing theorem

For distinct fixed sources \(c_1,c_2\) and one fixed target \(d_1\),
\[
\boxed{
\#\{d_2:
H_\nu(c_1,c_2;d_1,d_2)=1\}
\le8n.
}
\tag{19}
\]

The reverse statement holds after exchanging source and target roles whenever the corresponding generic chart is used.

This is the exact rooted closing theorem required by checkpoint 31.

## 6. Unrestricted one-character fourth trace is still one power too large

Let
\[
\mathcal C\subseteq A^2,
\qquad
N=|\mathcal C|\le n^2.
\]

For arbitrary amplitudes
\[
|A_{cd}|\le\alpha,
\]
define
\[
M_\chi(c,d)
=
A_{cd}\chi(\nu(c,d)).
\]

Averaging the fourth trace over \(\chi\) retains exactly the rectangles with
\[
H_\nu=1.
\]

### Diagonal source pairs

If
\[
c_1=c_2,
\]
the holonomy is automatic. Their count is at most
\[
N^3\le n^6.
\]

### Distinct source pairs

There are at most
\[
N^2\le n^4
\]
ordered source pairs.

Choose \(d_1\) in at most
\[
N\le n^2
\]
ways.

By (19), \(d_2\) has at most
\[
8n
\]
choices.

Thus
\[
\boxed{
\#\{H_\nu=1\}
\ll n^7.
}
\tag{20}
\]

Consequently
\[
\boxed{
\frac1{p-1}
\sum_\chi
\|M_\chi\|_{S_4}^4
\ll
\alpha^4 n^7.
}
\tag{21}
\]

At the genuine conditional atom scale
\[
\alpha=n^{-2+o(1)},
\]
this is
\[
\boxed{
n^{-1+o(1)}.
}
\tag{22}
\]

The natural target is
\[
n^{-2+o(1)}.
\]

So the single-character diagonal trace still misses by exactly one power of \(n\).

## 7. Meaning of the remaining power

The failure is now sharply localized.

It is **not**:

- a physical fibre of one \(\nu\)-value;
- a phase-slice count;
- a fixed-target closing multiplicity;
- a zero-phase lane;
- a row-normalization bookkeeping error.

All of those are controlled.

The missing factor comes from the unrestricted
\[
n^4
\]
source-pair count in (20).

To close the scalar trace one needs one further \(n\)-saving on the source-pair side.

The already-proved candidates are exactly:

1. C03's nondegenerate Möbius carrier in the natural potential plane;
2. the full-potential off-diagonal cofactor phase;
3. original row-normalized source-pair incidence;
4. C01's paired normalized-ratio code.

## 8. Successor

The next target is no longer another target-closing theorem.

It is:

> prove that the source pairs which can participate in the diagonal \(\nu\)-holonomy trace have weighted mass \(n^{3+o(1)}\), rather than the unrestricted \(n^4\), after the already-paid potential-axis degeneracies are removed.

Equivalently, intersect (16) with the nondegenerate Möbius / cofactor source geometry before summing the source pair.

If that intersection gives the missing \(n^{-1}\), the actual one-character scalar trace reaches \(n^{-2+o(1)}\).

## 9. Verdict

**PROVED:** distinct sources give nonproportional single-character B09 ratio functions.

**PROVED:** fixed distinct sources + one target leave at most \(8n\) second-target closings.

**SHARP CURRENT SCALE:** unrestricted one-character averaged fourth trace is \(n^{-1+o(1)}\).

**EXACT REMAINING DEFICIT:** one source-pair power of \(n\).
