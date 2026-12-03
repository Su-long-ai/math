# C02 checkpoint 13 — on a homogeneous canonical first line, the second lift \(V\) is injective

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED sharpening of checkpoint 12's resonant C2 lane. Scalar eighth remains open.

Checkpoint 12 leaves a homogeneous branch inside the canonical same-first-line
lane
\[
(a,U)\text{ fixed},\qquad V\text{ varying},
\]
with
\[
a\ne1,\qquad U\ne0.
\]
The binary quadratic norm may carry linear physical mass there.

On that homogeneous branch the second lift is not merely forced to spread by
the global full-label divisor theorem: it is an **injective quadratic
coordinate** on the positive physical fibre.

Thus the sharp linear matching controls can survive only by using linearly
many distinct exact \(V\)'s.

## 1. Coordinates

Use the two physical chords
\[
(A,B),\qquad(C,D)
\]
with gaps and pair-sums
\[
j=A-B,\qquad r=C-D,
\]
\[
S=A+B,\qquad T=C+D.
\]
For the depressed cubic,
\[
q=P_\kappa[A,B]
=\frac{3S^2+j^2+4\kappa}{4},
\]
\[
q'=P_\kappa[C,D]
=\frac{3T^2+r^2+4\kappa}{4}.
\tag{1}
\]

The canonical exact first line and second lift are
\[
\boxed{
j-ar=pU,
\qquad
q'-aq=pV.
}
\tag{2}
\]

Work on the off-diagonal-capable branch
\[
U\ne0.
\tag{3}
\]

## 2. Homogeneous norm relation

Checkpoint 10's exceptional condition is exactly that the fixed-level
binary norm becomes homogeneous:
\[
\boxed{
jS^2=rT^2.
}
\tag{4}
\]

If (4) has a positive physical solution, then \(j/r>0\), because
\[
S>0,\qquad T>0.
\]
In particular \(j,r\ne0\).

## 3. Exact quadratic formula for \(V\)

Substitute (1) into the second equation of (2):
\[
4pV
=
3T^2+r^2+4\kappa
-a(3S^2+j^2+4\kappa).
\]
Using (4),
\[
S^2=\frac rj T^2,
\]
so
\[
\begin{aligned}
4pV
&=
3T^2\left(1-\frac{ar}{j}\right)
+r^2-aj^2+4\kappa(1-a)\\
&=
3T^2\frac{j-ar}{j}
+r^2-aj^2+4\kappa(1-a).
\end{aligned}
\]
By the exact first-line equation \(j-ar=pU\),
\[
\boxed{
4pV
=
\frac{3pU}{j}T^2
+
r^2-aj^2+4\kappa(1-a).
}
\tag{5}
\]

Equivalently,
\[
\boxed{
V
=
\frac{3U}{4j}T^2
+
\frac{r^2-aj^2+4\kappa(1-a)}{4p}.
}
\tag{6}
\]

All quantities except \(T\) are fixed on one resonant
\((p,t,a,U,h)\)-fibre, because the first-line equation and \(h=j-r\)
already fix \(j,r\).

Since
\[
U\ne0,\qquad j\ne0,
\]
the coefficient of \(T^2\) in (6) is nonzero.

## 4. \(V\) is injective on the positive physical fibre

Take two positive physical records on the same resonant
\[
(p,t,a,U,h)
\]
fibre with the same exact second lift \(V\).

Equation (6) gives
\[
T_1^2=T_2^2.
\]
But
\[
T_i=C_i+D_i>0,
\]
so
\[
T_1=T_2.
\]
With the fixed gap \(r=C-D\),
\[
C=\frac{T+r}{2},
\qquad
D=\frac{T-r}{2}
\]
are fixed.

The homogeneous relation (4) now fixes
\[
S^2=\frac rjT^2.
\]
Again
\[
S=A+B>0,
\]
so \(S\) is fixed.  With the fixed gap \(j=A-B\),
\[
A=\frac{S+j}{2},
\qquad
B=\frac{S-j}{2}
\]
are fixed.

Therefore
\[
\boxed{
\#\{\text{positive physical records with fixed }
(p,t,a,U,h,V)
\text{ on the homogeneous branch}\}
\le1.
}
\tag{7}
\]

The same conclusion, up to an absolute orientation factor, survives any
fixed role permutation used by the integrator.

## 5. Exact second-lift spread

If a resonant first-line/defect fibre contains \(R\) positive physical
records, (7) gives
\[
\boxed{
\#\{V\}=R.
}
\tag{8}
\]

Thus checkpoint 12's subpower statement can be sharpened to exact
injectivity on the homogeneous C2 lane.

In particular:
- a linear resonant matching of size \(n^{1-o(1)}\) uses
  \(n^{1-o(1)}\) distinct integer second lifts;
- no fixed-\(V\) or subpower-\(V\) family can realize the sharp linear
  homogeneous obstruction;
- the large branch genuinely lives in the second-lift frequency.

## 6. Graph interpretation

Checkpoint 11 already shows that fixed
\[
(p,t,a,U,h)
\]
has one fixed graph gap
\[
r=C-D,
\]
so its simple A05 graph support is a matching.

Equation (6) says more: along this matching, the second lift is a
nonconstant quadratic function of the positive graph pair-sum
\[
T=C+D=2D+r.
\]
Thus the resonant matching comes with an exact quadratic integer coordinate:
\[
\boxed{
V=\frac{3U}{4j}(2D+r)^2+\text{constant}.
}
\tag{9}
\]

This is the arithmetic structure that a future second-lift square function
may exploit.  Checkpoint 13 itself claims only injectivity, not cancellation
for arbitrary physical coefficients.

## 7. Updated canonical C-lane normal form

The same-first-line lane now reads:

### C1 — nonresonant
For a prescribed nonzero \(J\), the physical pair fibre is \(M^{o(1)}\),
and direct-summing the deterministic first lines gives the Hilbert-diagonal
bound of checkpoint 12.

### C2 — homogeneous resonance
There are at most three resonant defects \(h\) per first line.  Each is:
- a fixed-gap matching in the A05 graph;
- exactly injective in the second lift \(V\);
- quadratic in the graph pair-sum as in (9).

Hence C2 is not a mysterious large fibre.  It is an explicit
**quadratically \(V\)-parameterized matching**.

## 8. Successor

The next discriminating analytic statement is now very concrete:

> prove a row-conditioned square-function estimate for the quadratic
> second-lift coordinate \(V\) on the resonant matching, retaining the
> genuine score-row and exact-carry labels; or construct a physical
> coefficient family that coherently saturates this quadratic \(V\)-chirp.

The A01 rank-one chirp counterexample warns that arbitrary coefficients may
absorb a polynomial phase.  Therefore any such estimate must keep the
first-prime row structure.  No cancellation theorem is asserted here.
