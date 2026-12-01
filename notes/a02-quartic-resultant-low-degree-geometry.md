# A02 — low-degree geometry of the quartic resultant surface

**Status: PROVED (elementary algebraic / real-geometry statement).**

Fix a real scalar level (t) and write
[
mathcal S_t:qquad h^4+3q^2-4th=12R.
]
For the pure cubic this is exactly the full-moment resultant surface.  The same
surface is the relevant intrinsic model after the usual affine depression of a
fixed cubic.

This note classifies the first exceptional curves that a determinant-method
attack can encounter.

## 1. Strict convexity and tangent planes

Write
[
f_t(h,q)=rac{h^4+3q^2-4th}{12}.
]
Then (R=f_t(h,q)), and (f_t) is strictly convex on (mathbb R^2).

At (p=(h,q)), the tangent plane is
[
R=f_t(h,q)+rac{h^3-t}{3}(H-h)+rac q2(Q-q).
]
For another base point ((H,Q)), twelve times the vertical excess over this
plane is
[
(H-h)^2igl(H^2+2hH+3h^2igr)+3(Q-q)^2.
	ag{1}
]
The quadratic factor is positive unless (H=h=0).  Hence (1) vanishes only
when (H=h) and (Q=q).

Consequences:

* every tangent plane meets the real surface in exactly its tangent point;
* every affine real line meets (mathcal S_t) in at most two real points;
* in particular no three distinct real full-moment cells on a fixed scalar
  level are collinear.

The last assertion also follows directly by restricting the strictly convex
graph to the base projection of the line.

## 2. There are no affine lines even over (mathbb C)

Let
[
(h,q,R)=(h_0+a s, q_0+b s, R_0+c s)
]
be an affine line contained in (mathcal S_t).  Substitution gives an
identically zero polynomial in (s).  Its (s^4) coefficient is (a^4), so
(a=0).  Then the (s^2) coefficient is (3b^2), so (b=0).  Finally the
linear coefficient is (-12c), so (c=0).  Thus no nonconstant affine line
is contained in (mathcal S_t), over either (mathbb R) or (mathbb C).

(The projective closure does contain the line (W=H=0) at infinity; the
statement here is deliberately affine.)

## 3. Complete affine plane-section classification

Take an affine plane.

### 3.1 Vertical planes

If the plane does not involve (R), write it as
[
Ah+Bq=D.
]

If (B
e0), then (q) is affine in (h), and the surface section is the
graph of a quartic polynomial in (h).  Because the defining polynomial is
linear in (R), this section is irreducible and has degree four.

If (B=0), then (h=h_0) is fixed and the section is the parabola
[
12R=3q^2+h_0^4-4th_0.
	ag{2}
]
These are genuine real conics.

### 3.2 Nonvertical planes

Write a nonvertical plane as
[
R=uh+vq+w.
]
Its section in the ((h,q))-plane is
[
G(h,q)=h^4+3q^2-(4t+12u)h-12vq-12w=0.
	ag{3}
]

Regard (3) as a quadratic in (q).  It is reducible over (mathbb C) iff
its discriminant is a square in (mathbb C[h]):
[
Delta(h)
=-12h^4+12(4t+12u)h+144(w+v^2).
	ag{4}
]
A square quadratic
[
(Ah^2+Bh+C)^2
]
with no (h^3) or (h^2) terms must have (B=C=0).  Comparing (4) therefore
shows that reducibility occurs **exactly** when
[
u=-rac t3,qquad w=-v^2.
	ag{5}
]
In that case
[
G(h,q)=h^4+3(q-2v)^2,
	ag{6}
]
which splits into two complex quadrics but has only the single real point
[
h=0,qquad q=2v,qquad R=v^2.
]
The plane in (5) is precisely the tangent plane at this point.

Therefore every other nonvertical affine plane section is absolutely
irreducible of degree four.

## 4. Classification of real curves of degree at most three

**Theorem.**  Let (Csubsetmathcal S_t) be an irreducible real algebraic
curve with nonempty affine real locus, and let its projective closure have
degree at most three.  Then the only possibility is a fixed-(h) parabola
(2).  In particular:

* there are no degree-one curves;
* the only degree-two curves are the fixed-(h) parabolas;
* there are no irreducible real degree-three curves.

The line statement is Section 2.  Every irreducible conic is planar, so the
degree-two statement follows from Section 3.

For degree three, a planar cubic is again impossible by Section 3.  A
nonplanar irreducible cubic in (mathbf P^3) is a twisted cubic.  Parametrize
it by real homogeneous cubics
[
[H:Q:R:W]=[H_3:Q_3:R_3:W_3].
]
The projective closure of the surface is
[
H^4+3Q^2W^2-4tHW^3-12RW^3=0.
	ag{7}
]
At every zero of (W_3), (7) forces (H_3=0).  A repeated nonreal zero of a
real cubic would bring its conjugate with the same multiplicity and exceed
degree three, so every repeated zero of (W_3) is real.

Let a real zero of (W_3) have multiplicity (mle3).  If (H_3) vanished
there to smaller order, the affine coordinate (h=H_3/W_3) would have a
pole of order (age1).  Along the real branch,
[
12R_{m aff}=h^4+3q^2-4thge 	frac12 h^4
]
once (|h|) is large.  Thus (R_{m aff}=R_3/W_3) would have pole order at
least (4age4), impossible because its denominator has order only
(mle3).  Hence (H_3) contains every real repeated zero of (W_3) with
full multiplicity.  Simple real or complex zeros already divide (H_3) by
(7).  Therefore (W_3mid H_3).

So (H_3=cW_3), meaning the affine coordinate (h) is constant on the
cubic.  But the fixed-(h) surface section is the degree-two parabola (2),
which cannot contain an irreducible cubic.  Contradiction.

## 5. Sharpness of the degree threshold

Degree four is the first genuinely new intrinsic curve degree.  For example,
every fixed (q=q_0) gives the real rational quartic
[
12R=h^4-4th+3q_0^2.
]
Thus the degree-three classification cannot be extended to degree four.

## 6. Impact on A02

The determinant/Bombieri--Pila route no longer needs to reserve a mysterious
degree-(le3) exceptional family on the quartic resultant surface.

Every intrinsic real component of degree at most three is either absent or a
fixed-(h) parabola.  Fixed-(h) is already a paid direction in the existing
scalar analysis, and independently any single bounded-degree defect curve
chosen from a first block is paid by
`notes/weighted-horizontal-cuts.md`.

Therefore the first genuinely new exceptional geometry for A02 begins at
degree four.  The next task is to analyze quartic plane sections and the
two-cell difference surface, and to determine whether a determinant-method
decomposition can force only a controlled number of such degree-four curves.
