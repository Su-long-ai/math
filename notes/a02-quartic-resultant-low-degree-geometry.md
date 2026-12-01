# A02 — low-degree geometry of the quartic resultant surface

**Status: PROVED (elementary algebraic / real-geometry statements).**

Fix a real scalar level \(t\) and write
\[
\mathcal S_t:\qquad h^4+3q^2-4th=12R.
\]
For the pure cubic this is exactly the full-moment resultant surface.  The same
surface is the intrinsic model after the usual affine depression of a fixed
cubic.

This note classifies the first exceptional curves and plane sections that a
determinant-method attack can encounter.

## 1. Strict convexity and tangent planes

Write
\[
f_t(h,q)=\frac{h^4+3q^2-4th}{12}.
\]
Then \(R=f_t(h,q)\), and \(f_t\) is strictly convex on \(\mathbb R^2\).

At \(p=(h,q)\), the tangent plane is
\[
R=f_t(h,q)+\frac{h^3-t}{3}(H-h)+\frac q2(Q-q).
\]
For another base point \((H,Q)\), twelve times the vertical excess over this
plane is
\[
(H-h)^2\bigl(H^2+2hH+3h^2\bigr)+3(Q-q)^2.
\tag{1}
\]
The quadratic factor is positive unless \(H=h=0\).  Hence (1) vanishes only
when \(H=h\) and \(Q=q\).

Consequences:

* every tangent plane meets the real surface in exactly its tangent point;
* every affine real line meets \(\mathcal S_t\) in at most two real points;
* in particular no three distinct real full-moment cells on a fixed scalar
  level are collinear.

The line assertion follows because the restriction of the strictly convex
graph to any nonvertical base line is strictly convex; a vertical line meets a
graph once.

## 2. There are no affine lines even over \(\mathbb C\)

Let
\[
(h,q,R)=(h_0+a s,\ q_0+b s,\ R_0+c s)
\]
be an affine line contained in \(\mathcal S_t\).  Substitution gives an
identically zero polynomial in \(s\).  Its \(s^4\) coefficient is \(a^4\), so
\(a=0\).  Then the \(s^2\) coefficient is \(3b^2\), so \(b=0\).  Finally the
linear coefficient is \(-12c\), so \(c=0\).  Thus no nonconstant affine line
is contained in \(\mathcal S_t\), over either \(\mathbb R\) or \(\mathbb C\).

The projective closure does contain the line \(W=H=0\) at infinity; the
statement here is deliberately affine.

## 3. Complete affine plane-section factorization

Take an affine plane.

### 3.1 Vertical planes

If the plane does not involve \(R\), write it as
\[
Ah+Bq=D.
\]

If \(B\ne0\), then \(q\) is affine in \(h\), and the surface section is the
graph of a quartic polynomial in \(h\).  Because the defining polynomial is
linear in \(R\), this section is irreducible and has degree four.

If \(B=0\), then \(h=h_0\) is fixed and the section is the parabola
\[
12R=3q^2+h_0^4-4th_0.
\tag{2}
\]
These are genuine real conics.

### 3.2 Nonvertical planes

Write a nonvertical plane as
\[
R=uh+vq+w.
\]
Its section in the \((h,q)\)-plane is
\[
G(h,q)=h^4+3q^2-(4t+12u)h-12vq-12w=0.
\tag{3}
\]

Regard (3) as a quadratic in \(q\).  It is reducible over \(\mathbb C\) iff
its discriminant is a square in \(\mathbb C[h]\):
\[
\Delta(h)
=-12h^4+12(4t+12u)h+144(w+v^2).
\tag{4}
\]
A square quadratic
\[
(Ah^2+Bh+C)^2
\]
with no \(h^3\) or \(h^2\) terms must have \(B=C=0\).  Comparing (4) therefore
shows that reducibility occurs **exactly** when
\[
u=-\frac t3,\qquad w=-v^2.
\tag{5}
\]
In that case
\[
G(h,q)=h^4+3(q-2v)^2,
\tag{6}
\]
which splits into two complex quadrics but has only the single real point
\[
h=0,\qquad q=2v,\qquad R=v^2.
\]
The plane in (5) is precisely the tangent plane at this point.

Therefore every other nonvertical affine plane section is absolutely
irreducible of degree four.

## 4. Classification of real curves of degree at most three

**Theorem.** Let \(C\subset\mathcal S_t\) be an irreducible real algebraic
curve with nonempty affine real locus, and let its projective closure have
degree at most three.  Then the only possibility is a fixed-\(h\) parabola
(2).  In particular:

* there are no degree-one curves;
* the only degree-two curves are the fixed-\(h\) parabolas;
* there are no irreducible real degree-three curves.

The line statement is Section 2.  Every irreducible conic is planar, so the
degree-two statement follows from Section 3.

For degree three, a planar cubic is again impossible by Section 3.  A
nonplanar irreducible cubic in \(\mathbf P^3\) is a twisted cubic.  Parametrize
it by real homogeneous cubics
\[
[H:Q:R:W]=[H_3:Q_3:R_3:W_3].
\]
The projective closure of the surface is
\[
H^4+3Q^2W^2-4tHW^3-12RW^3=0.
\tag{7}
\]
At every zero of \(W_3\), (7) forces \(H_3=0\).  A repeated nonreal zero of a
real cubic would bring its conjugate with the same multiplicity and exceed
degree three, so every repeated zero of \(W_3\) is real.

Let a real zero of \(W_3\) have multiplicity \(m\le3\).  If \(H_3\) vanished
there to smaller order, the affine coordinate \(h=H_3/W_3\) would have a
pole of order \(a\ge1\).  Along the real branch,
\[
12R_{\rm aff}=h^4+3q^2-4th\ge \tfrac12 h^4
\]
once \(|h|\) is large.  Thus \(R_{\rm aff}=R_3/W_3\) would have pole order at
least \(4a\ge4\), impossible because its denominator has order only
\(m\le3\).  Hence \(H_3\) contains every real repeated zero of \(W_3\) with
full multiplicity.  Simple real or complex zeros already divide \(H_3\) by
(7).  Therefore \(W_3\mid H_3\).

So \(H_3=cW_3\), meaning the affine coordinate \(h\) is constant on the
cubic.  But the fixed-\(h\) surface section is the degree-two parabola (2),
which cannot contain an irreducible cubic.  Contradiction.

## 5. Degree four is sharp

Degree four is the first genuinely new intrinsic curve degree.  For example,
every fixed \(q=q_0\) gives the real rational quartic
\[
12R=h^4-4th+3q_0^2.
\tag{8}
\]
Thus the degree-three classification cannot be extended to degree four.

## 6. Singular and low-genus nonvertical plane sections

Complete the square in (3).  Put
\[
A=4t+12u,\qquad B=w+v^2,\qquad y=q-2v.
\]
Then the section is
\[
h^4+3y^2-Ah-12B=0,
\qquad\text{equivalently}\qquad
3y^2=-h^4+Ah+12B.
\tag{9}
\]

A singular affine point must satisfy
\[
y=0,\qquad 4h^3=A,
\]
and then (9) forces
\[
B=-\frac{h^4}{4}.
\tag{10}
\]
Writing the singular horizontal coordinate as \(a\), (10) says
\[
u=\frac{a^3-t}{3},\qquad
v=\frac{q_0}{2},\qquad
w=-v^2-\frac{a^4}{4}.
\]
These are exactly the coefficients of the tangent plane at
\((a,2v,f_t(a,2v))\).

Thus:

**Singular nonvertical plane sections are exactly tangent-plane sections.**

For such a tangent plane,
\[
G(h,q)
=(h-a)^2\bigl(h^2+2ah+3a^2\bigr)+3(q-2v)^2.
\tag{11}
\]
Its real locus is only the tangent point.  If \(a\ne0\), the section is
geometrically irreducible but its normalization is rational: divide
\(q-2v\) by \(h-a\) and obtain the conic
\[
3Y^2+h^2+2ah+3a^2=0.
\]
If \(a=0\), (11) is \(h^4+3(q-2v)^2=0\) and splits over \(\mathbb C\) into
two quadratic components.

If the plane is not tangent, the quartic on the right of (9) has four
distinct complex roots.  The normalization of
\[
y^2=\text{squarefree quartic in }h
\]
has genus one.  Hence:

**Every nonvertical plane section is either**
1. a tangent section, whose real locus is a singleton and whose normalization
   has genus zero (or splits when \(a=0\)); or
2. a geometrically integral degree-four section with genus-one normalization.

## 7. Rational plane sections with real mass are exactly vertical

A vertical plane \(Ah+Bq=D\) always gives a rational section: if \(h\) is
constant it is the conic (2), while otherwise \(h\) itself parametrizes the
quartic graph.

Section 6 shows that a nonvertical genus-zero section is tangent and therefore
has only one real affine point.  Consequently:

\[
\boxed{\text{Every plane section with positive-dimensional real locus and
rational normalization is vertical.}}
\tag{12}
\]

Equivalently, every rational plane-section family capable of carrying many
real full-moment cells is exactly the lift of an affine line in the
\((h,q)\)-plane.  This is already a paid family: the adaptive translated-line
theorem in \`notes/weighted-horizontal-cuts.md\` gives
\(O(M^\eta n)\) partner blocks on one such line at a fixed nonzero scalar
level, even when the line is selected after the first block.

This is stronger than merely saying that degree four occurs: the dangerous
**rational** degree-four plane sections are precisely an already-controlled
class.

## 8. Pairwise intersections of plane sections

Two distinct affine planes meet in an affine line or are disjoint.  By
Section 1, a real affine line meets \(\mathcal S_t\) in at most two points.
Therefore two distinct real plane sections of \(\mathcal S_t\) have at most
two common real affine points.

So the family of real plane sections has a uniform pairwise-intersection
bound:
\[
\#(C_{\Pi_1}(\mathbb R)\cap C_{\Pi_2}(\mathbb R))\le2
\qquad(\Pi_1\ne\Pi_2).
\tag{13}
\]
This gives a clean pseudocurve-type input for a later incidence argument.

## 9. Impact on A02

The determinant/Bombieri--Pila route no longer needs to reserve a mysterious
degree-\(\le3\) exceptional family on the quartic resultant surface.

More strongly, among degree-four **plane** sections, every positive-dimensional
real rational section is a vertical lift of an affine defect line, already
paid by the adaptive-line theorem.  A nonvertical plane section is either a
real singleton tangent section or has genus-one normalization.

Thus the first unresolved plane-section geometry is not an arbitrary rational
quartic family.  The remaining A02 burden is to show that a determinant /
incidence decomposition produces only a controlled menu of plane sections, or
to exploit the genus-one generic remainder and the pairwise intersection
bound (13).  Separately, the genuinely nonplanar degree-four and two-cell
difference geometries remain open.
