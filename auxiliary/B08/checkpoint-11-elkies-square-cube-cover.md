# B08 checkpoint 11 — Elkies coordinates turn the line-direction gate into an explicit double/cube cover

**Status: exact global coordinate reduction; no global rational-point classification yet.** This is a new tool for the remaining low-height-line question. Instead of searching four direction coordinates independently, parameterize the entire rational Fermat cubic surface and impose the square-product and tangent-generator cube-class gates in the resulting three projective parameters.

External source: B. Elkies, *Complete cubic parametrization of the Fermat cubic surface*:
\`https://people.math.harvard.edu/~elkies/4cubes.html\`.
The note states a complete rational parametrization of \(w^3+x^3+y^3+z^3=0\), and rewrites it in a symmetric \((A:B:C)\) chart.

## 1. Complete rational coordinates for a direction

Our direction equation is
\[
F(a,b,c,d)=a^3-b^3-c^3+d^3=0.
\]
Set
\[
(w,x,y,z)=(a,-b,-c,d).
\]
Then \(w^3+x^3+y^3+z^3=0\), and
\[
abcd=wxyz.
\]

Define the cubic form
\[
\begin{aligned}
G(A,B,C)={}&9A^3+9A^2B+3A^2C+3AB^2-6ABC\\
&+3AC^2+3B^3+3B^2C+BC^2+C^3.
\end{aligned}
\]
Elkies's coordinates give
\[
\begin{aligned}
w&=G(A,B,C),\\
x&=G(-A,B,-C),\\
y&=G(-A,-B,C),\\
z&=G(A,-B,-C).
\end{aligned}
\tag{1}
\]
Every rational direction on the Fermat cubic is represented in this chart, with the exceptional blown-down cases handled by the corresponding special charts in Elkies's theorem. The projective direction is \(V=(w,-x,-y,z)\).

Thus the B08 square-product gate is exactly
\[
\boxed{
U^2=
G(A,B,C)G(-A,B,-C)G(-A,-B,C)G(A,-B,-C).
}
\tag{2}
\]
The right side is a homogeneous degree-12 product of four explicit cubics. The square-product locus is therefore an explicit double cover of the parameter plane \(\mathbb P^2_{A:B:C}\).

## 2. The obvious square components are precisely degenerate directions

The three coordinate lines in parameter space factor exactly:

- If \(A=0\), then
  \[
  V=(u,-v,v,-u),\quad
  u=(B+C)(3B^2+C^2),\quad
  v=(B-C)(3B^2+C^2).
  \]
- If \(B=0\), then
  \[
  V=(u,u,v,v),\quad
  u=(3A+C)(3A^2+C^2),\quad
  v=(3A-C)(3A^2+C^2).
  \]
- If \(C=0\), then
  \[
  V=(u,v,u,v),\quad
  u=3(A+B)(3A^2+B^2),\quad
  v=3(A-B)(3A^2+B^2).
  \]

In each case the product \(abcd\) is visibly a square, but the direction has repeated absolute coordinates or opposite-pair cancellation. These are exactly the paired-coordinate/symmetry degeneracies already treated separately in checkpoint 04. The genuinely nondegenerate direction problem lies in
\[
ABC\ne0
\]
and outside the corresponding signed/permutation degeneracies.

## 3. The fixed-level cube gate is a second cover

For a nondegenerate square-product direction, checkpoint 04 constructs the two rational tangent-cone generators
\[
W_\pm=C_1D_1+(-B_1\pm a^2ds)D_2,\qquad s^2=abcd.
\]
A rational affine line of direction \(V\) lies on \(F=T\ne0\) only if, and in the nondegenerate chart exactly when, one of
\[
\boxed{\frac{T}{F(W_+)}\in(\mathbb Q^\times)^3
\quad\text{or}\quad
\frac{T}{F(W_-)}\in(\mathbb Q^\times)^3}
\tag{3}
\]
holds.

Substituting (1) and \(s=U\) into (3) turns the full fixed-level line-direction problem into the rational-point problem
\[
U^2=\prod_{\epsilon\in\{(+,+,+),(+,-,-),(-,+,-),(-,-,+)\}}
G(\epsilon_1A,\epsilon_2B,\epsilon_3C),
\]
together with one of the two cubic equations
\[
Q_\pm^3 F(W_\pm(A,B,C,U))=T.
\tag{4}
\]
Equations (2) and (4) are explicit and homogeneous after the natural projective rescaling. They expose the global obstruction as a double-cover/cube-class problem, rather than an unstructured search over four integers.

This does **not** prove that the rational-point set is finite, nor that the only nondegenerate point is A08. It gives a complete coordinate system in which such a theorem could be attacked.

## 4. Exact known points in the new coordinates

The A08 direction
\[
V_0=(289,78,2809,2808)
\]
corresponds, up to projective sign, to
\[
(A:B:C)=(-559:-37:1470).
\]
Its square root is
\[
\sqrt{289\cdot78\cdot2809\cdot2808}=421668.
\]
At this point exactly one tangent generator passes the fixed-level \(T_0\) cube-class test; the other fails, as recorded in checkpoint 04.

The second square-product direction
\[
V_1=(243,484,1587,1600)
\]
corresponds, up to projective sign, to
\[
(A:B:C)=(-201799:20461:379308),
\]
with
\[
\sqrt{243\cdot484\cdot1587\cdot1600}=546480.
\]
Both tangent-generator cube classes fail at \(T_0\).

## 5. Independent bounded parameter scan

The standard-library script \`elkies_square_product_param_scan.py\` searches primitive projective triples with
\[
\max(|A|,|B|,|C|)\le40.
\]
It finds 12 nondegenerate square-product directions, all lying in the signed/projective symmetry orbit of \(V_1\). This is a small parameter-space check only; it is not a global rational-point theorem and does not cover the A08 parameter point, whose projective parameter height is 1,470.

The existing coordinate scan through absolute direction height 10,000 remains the separate checkpoint-04 evidence: it found only the A08 symmetry class and \(V_1\), with \(V_1\) failing the fixed-level cube gate.

## 6. Consequence for the B08 frontier

The exact line-family search is now reduced to the rational points of the explicit double/cube cover (2),(4), with the three obvious degenerate parameter lines removed. This is a more structured target than blind taxicab-direction enumeration.

The low-low A08.17 matching from checkpoint 10 is one rational point of this cover repeated along its unique admissible tangent line; it gives only \(O(n)\) rows. To make a superlinear low-height obstruction, one needs either:
- many distinct rational points/directions on (2),(4) for one common level \(T\), with enough integer height and local-unit control; or
- a genuinely nonlinear multi-parameter family not arising from a rational line on \(F=T\).

The finite high-high \(C_{10}\) and the asymptotic power-high cycle transfer remain the positive controls. No superlinear \(\sqrt p/4\)-high family is claimed.

No primary A01–A09 owner log, global STATUS/HANDOFF, or file outside \`auxiliary/B08/\` was changed.
