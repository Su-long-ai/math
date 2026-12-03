# C03 checkpoint 16 — two fixed outer arms: generic joint first-line rigidity and explicit equal-slope resonance

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED exact pre-CRT two-arm elimination. Scalar eighth remains OPEN. **Superseded on the live distinct-prime upper band by C03 checkpoint 17:** the two second-lift integrality congruences and (p_0p_1>M) reduce even the explicit resonance below to at most four physical common neighbours.

C03 checkpoints 13--15 produce a polynomial collision-biased theta with two fixed outer pair vertices and many common inner pair vertices. Each arm is canonically B03-labelled and is full-label-rich.

This checkpoint eliminates the common inner pair from the **two first-lift lines simultaneously**.

The outcome is a sharp dichotomy:

1. different canonical slopes on the two arms determine the common inner pair uniquely;
2. equal slopes can support more than one common neighbour only when the two exact first-lift affine lines coincide;
3. on that coincident line, the weighted second-lift difference
   \[
   p_0V_0-p_1V_1
   \]
   is a genuine linear coordinate in the inner parameter, unless the two fixed outer pair vertices satisfy one explicit algebraic resonance
   \[
   w_0-w_1=-a^2(x_0-x_1).
   \]

Thus all generic two-arm joint-label coherence is bounded-to-one. The only remaining large-fibre lane is an explicit equal-slope/equal-line/outer-resonance family.

## 1. Two fixed outer pair vertices

Write the fixed outer pair vertices as
\[
\mathsf U_0=(x_0,w_0),
\qquad
\mathsf U_1=(x_1,w_1).
\]

Let the common inner pair vertex be
\[
\mathsf V=(y,z).
\]

Arm \(i\in\{0,1\}\) is the signed transition
\[
r_i=(x_i,y,z,w_i).
\]

Its genuine first prime is \(p_i\), its canonical slope is
\[
a_i\in\{1,\ldots,p_i-1\},
\]
and its exact B03 lifts are
\[
U_i
=
\frac{(x_i-y)-a_i(z-w_i)}{p_i},
\tag{1}
\]
\[
V_i
=
\frac{P[z,w_i]-a_iP[x_i,y]}{p_i}.
\tag{2}
\]

The symbols \(U_i,V_i\) in this checkpoint denote **integer lift coordinates**, not pair vertices.

## 2. The two first-lift equations are two affine lines in the same inner variables

Equation (1) is equivalent to
\[
\boxed{
y+a_i z
=
C_i,
\qquad
C_i:=x_i+a_iw_i-p_iU_i.
}
\tag{3}
\]

Thus the two arms impose
\[
y+a_0z=C_0,
\]
\[
y+a_1z=C_1.
\]

Subtracting,
\[
\boxed{
(a_0-a_1)z=C_0-C_1.
}
\tag{4}
\]

### Different-slope branch

If
\[
a_0\ne a_1
\]
as their chosen integer representatives, then
\[
\boxed{
z=\frac{C_0-C_1}{a_0-a_1},
\qquad
y=C_0-a_0z.
}
\tag{5}
\]

Therefore

\[
\boxed{
(\mathsf U_0,\mathsf U_1,
p_0,a_0,U_0,
p_1,a_1,U_1)
\Longrightarrow
\text{at most one common inner pair }(y,z)
}
\tag{6}
\]

on the different-slope branch.

No second lift and no exact carry is needed.

## 3. Equal slopes: the first lines must literally coincide

Suppose
\[
a_0=a_1=a.
\]

Then (4) says that a common inner pair exists only if
\[
\boxed{
C_0=C_1.
}
\tag{7}
\]

Equivalently,
\[
\boxed{
p_0U_0-p_1U_1
=
x_0-x_1+a(w_0-w_1).
}
\tag{8}
\]

If (8) fails, the joint first-line fibre is empty.

If (8) holds, the two first-lift equations become the same exact line
\[
\boxed{
y+a z=C.
}
\tag{9}
\]

This is the only branch in which one fixed pair of first-line labels can support more than one common inner pair.

## 4. On the coincident line, the difference of the two second lifts is linear

Assume (9) and write
\[
y=C-a z.
\]

For
\[
P(X)=AX^3+BX^2+CX+D,
\qquad A\ne0,
\]
the divided difference is
\[
P[r,s]
=
A(r^2+rs+s^2)+B(r+s)+C.
\tag{10}
\]

The two second-lift equations are
\[
p_iV_i
=
P[z,w_i]-aP[x_i,y].
\tag{11}
\]

Subtract:
\[
\boxed{
p_0V_0-p_1V_1
=
\bigl(P[z,w_0]-P[z,w_1]\bigr)
-
a\bigl(P[x_0,y]-P[x_1,y]\bigr).
}
\tag{12}
\]

Use (10):
\[
P[z,w_0]-P[z,w_1]
=
(w_0-w_1)
\bigl(
A(z+w_0+w_1)+B
\bigr),
\tag{13}
\]
and
\[
P[x_0,y]-P[x_1,y]
=
(x_0-x_1)
\bigl(
A(x_0+x_1+y)+B
\bigr).
\tag{14}
\]

Substitute \(y=C-a z\). The coefficient of \(z\) in (12) is

\[
\boxed{
L_{\rm out}
=
A\left(
(w_0-w_1)+a^2(x_0-x_1)
\right).
}
\tag{15}
\]

Therefore
\[
\boxed{
p_0V_0-p_1V_1
=
L_{\rm out}\,z+R_{\rm out}
}
\tag{16}
\]
for an explicit constant \(R_{\rm out}\) determined by the fixed outer data and first line.

## 5. Generic equal-slope branch is again bounded-to-one

If
\[
\boxed{
(w_0-w_1)+a^2(x_0-x_1)\ne0,
}
\tag{17}
\]
then \(L_{\rm out}\ne0\).

Hence fixing the scalar joint second-lift coordinate
\[
\boxed{
W:=p_0V_0-p_1V_1
}
\tag{18}
\]
determines
\[
z
=
\frac{W-R_{\rm out}}{L_{\rm out}},
\]
and then \(y=C-a z\).

Thus on the generic equal-slope branch,
\[
\boxed{
(\text{two first lines},\,W)
\Longrightarrow
\text{at most one common inner pair}.
}
\tag{19}
\]

This is stronger than fixing both full labels separately: only one linear combination of their second lifts is needed.

## 6. The unique large-fibre lane is an explicit outer resonance

The only way (16) can lose its inner parameter is
\[
\boxed{
w_0-w_1
=
-a^2(x_0-x_1).
}
\tag{20}
\]

Call this the **two-outer equal-slope resonance**.

On this branch,
\[
p_0V_0-p_1V_1
\]
is constant along the coincident first line.

Combining (20) with the line-coincidence condition (8), put
\[
r=x_0-x_1.
\]
Then
\[
w_0-w_1=-a^2r,
\]
and
\[
\boxed{
p_0U_0-p_1U_1
=
(1-a^3)r.
}
\tag{21}
\]

Because the two outer pair vertices are distinct, the resonance cannot have
\[
r=0:
\]
if \(r=0\), then (20) also gives \(w_0=w_1\), so the outer pair vertices coincide.

Hence on the resonant lane,
\[
\boxed{
r\ne0.
}
\tag{22}
\]

The exact outer-score difference remains
\[
\boxed{
\Delta
=
P(x_0)+P(w_0)-P(x_1)-P(w_1)
\ne0
}
\tag{23}
\]
from checkpoint 14.

Thus the surviving exceptional geometry is a genuinely nontrivial pair of outer chords whose coordinate gaps are locked in the ratio
\[
\boxed{
\frac{w_0-w_1}{x_0-x_1}
=
-a^2.
}
\tag{24}
\]

## 7. Even the resonant branch has quadratic individual second lifts

On the coincident line, each individual second-lift equation still has the form
\[
p_iV_i
=
P[z,w_i]-aP[x_i,C-a z].
\]

By checkpoint 15 its quadratic leading coefficient is
\[
A(1-a^3)\ne0.
\]

Therefore, even on the resonance (20),

\[
\boxed{
\text{fixed }V_0
\Longrightarrow
\le2\text{ common inner pairs},
}
\tag{25}
\]
and symmetrically for \(V_1\).

So a polynomial resonant family must be genuinely second-lift-rich on both arms, while satisfying the exact linear coupling
\[
p_0V_0-p_1V_1=\text{constant}.
\tag{26}
\]

## 8. Application to the collision-biased theta

Let
\[
\mathcal V
\]
be the polynomial common-neighbour family from checkpoints 13--15.

Attach to each common inner vertex its joint first-line code
\[
\mathcal L(V)
=
(p_0,a_0,U_0;\ p_1,a_1,U_1).
\]

Then every fibre of \(\mathcal L\) falls into one of three classes:

1. **different slopes**
   \[
   a_0\ne a_1:
   \]
   fibre size at most \(1\);

2. **equal slope, noncoincident lines:**
   fibre empty;

3. **equal slope, coincident lines:**
   the only possible nontrivial fibre.

Inside class 3, the augmented code
\[
\boxed{
(\mathcal L,\ p_0V_0-p_1V_1)
}
\tag{27}
\]
has fibre at most \(1\) unless the fixed outer resonance (20) holds.

Therefore a polynomial theta forces one of two outcomes:

### Generic joint-code spread
There are polynomially many distinct augmented joint codes (27), each with bounded charge.

### Explicit resonant concentration
A polynomial subtheta lies on
\[
a_0=a_1=a,
\]
\[
y+az=C,
\]
\[
w_0-w_1=-a^2(x_0-x_1),
\]
\[
p_0U_0-p_1U_1=(1-a^3)(x_0-x_1),
\]
\[
p_0V_0-p_1V_1=\text{constant}.
\tag{28}
\]

This is now a concrete algebraic family, not an unspecified cross-label coherence.

## 9. Relation to the distinct-prime branch

On the standard heavy-deletion theta from checkpoint 14,
\[
p_0\ne p_1
\]
on the main weighted mass.

Thus the resonant lift relation (26) is genuinely a **two-prime exact linear relation**
\[
p_0V_0-p_1V_1=R_*.
\]

The primes are physical and arise from the two original collision-biased arms; no auxiliary modulus is introduced.

This makes the resonance a natural target for a two-prime divisor/CRT or B04 voltage argument.

## 10. Next

The highest-value successor is the explicit resonance (28).

Substitute
\[
w_0-w_1=-a^2(x_0-x_1)
\]
and the common line
\[
y+az=C
\]
into the two exact carries and B04 voltage.

There are two likely outcomes to test:

1. the fixed nonzero outer-score difference \(\Delta\) forces the inner parameter \(z\) into a bounded-degree exact equation once the two-prime lift relation is imposed, closing the resonance;

2. the resonance survives as a one-parameter family, in which case compute its exact B04 path voltage / C01 vertex-potential coordinate and test whether it is a coboundary family already covered by the equal-voltage theta analysis.

No positive cardinality argument is claimed to provide cancellation by itself.