# Generic fixed-level affine-linear obstructions

**Status: PROVED.** This is an A07 fixed-level result. It does **not** prove the unrestricted pointwise bound
\[
c_t\ll_{P,\eta}M^\eta n
\]
for every nonzero \(t\). It removes a finite-dimensional obstruction that is present before any commensurability assumption: a nonzero cubic level has no rational affine plane, and no fixed rational direction supports a positive-dimensional cylinder of affine lines.

Let
\[
P(X)=aX^3+bX^2+cX+d,\qquad a\ne0,
\]
and use the integral depressed coordinate
\[
z=3ax+b.
\]
There are fixed integers \(\kappa,\mu\), depending only on \(P\), such that
\[
27a^2P(x)=z^3+\kappa z+\mu.
\]
In the balanced sign pattern \(\epsilon=(+,+,-,-)\) the constants cancel. Thus a prescribed nonzero original scalar level is equivalent, after multiplying it by the fixed nonzero factor \(27a^2\), to
\[
\Phi(z):=f(z_1)+f(z_2)-f(z_3)-f(z_4)=D\ne0,
\qquad f(z)=z^3+\kappa z. \tag{1}
\]

The already established affine-line-cubic-fibre-cut.md pays the global line stratum at the scalar fifth scale, and for pure cubes pays the entire rational affine-line stratum pointwise at a nonzero level. The purpose here is different: classify the affine-linear geometry of an arbitrary nonzero fibre, without placing the roots in commensurate centre boxes.

## 1. No rational affine two-plane at nonzero level

\[
\boxed{\text{The hypersurface }\Phi=D\ne0\text{ contains no rational affine }2\text{-plane}.} \tag{2}
\]

Suppose an affine plane \(u+V\subset\mathbb A^4_\mathbb Q\) were contained in (1). Its two-dimensional direction space \(V\) lies in the signed Fermat cubic
\[
C_3(v)=v_1^3+v_2^3-v_3^3-v_4^3=0. \tag{3}
\]
A rational projective line on (3) is one of the three obvious pairings
\[
v_1=v_3,\ v_2=v_4;\qquad
v_1=v_4,\ v_2=v_3;\qquad
v_1=-v_2,\ v_3=-v_4. \tag{4}
\]

For completeness, this classification needs no external theorem. Parametrize a rational line by four rational binary linear forms \(\ell_i(s,t)\). In
\[
\ell_1^3+\ell_2^3-\ell_3^3-\ell_4^3=0,
\]
the cubes of distinct proportionality classes of at most four binary linear forms are linearly independent: after choosing an affine slope chart, the coefficient matrix is Vandermonde. Hence cancellation occurs separately inside proportionality classes. Since the line is genuinely two-dimensional, there must be exactly two classes of size two. Over \(\mathbb Q\), the required cube ratios are \(1\) or \(-1\), giving exactly (4).

In the first pairing write
\[
A=z_1-z_3,\qquad B=z_2-z_4.
\]
On the putative affine plane,
\[
\Phi=f(c+A)-f(c)+f(e+B)-f(e).
\]
The coefficients of \(c^2,e^2\) are \(3A,3B\). Constancy forces \(A=B=0\), and then \(\Phi=0\), contradicting \(D\ne0\). The second pairing is identical after swapping the negative slots.

For the third pairing write
\[
A=z_1+z_2,\qquad B=z_3+z_4.
\]
Then
\[
\Phi=f(c)+f(A-c)-f(e)-f(B-e).
\]
The quadratic coefficients are \(3A\) and \(-3B\), so again \(A=B=0\), and oddness of \(f\) gives \(\Phi=0\). This proves (2).

Thus an \(H^2\)-sized affine carrier cannot be the missing generic fixed-level obstruction. This conclusion is completely independent of centre placement, pitch, ordinary defect, resultant and the size of \(D\), except for \(D\ne0\).

## 2. Equations for lines parallel to one rational direction

Let \(v\in\mathbb Q^4\setminus\{0\}\). Expanding a line \(z=u+sv\) in (1) gives
\[
\Phi(u+sv)-D
=s^3 C_3(v)+3s^2L_v(u)+sQ_v(u)+\Phi(u)-D, \tag{5}
\]
where
\[
L_v(u)=\sum_i\epsilon_i v_i^2u_i,\qquad
Q_v(u)=3\sum_i\epsilon_i v_i u_i^2+\kappa\sum_i\epsilon_i v_i. \tag{6}
\]
Hence the line lies in the level iff
\[
C_3(v)=0,\qquad L_v(u)=0,\qquad Q_v(u)=0,\qquad \Phi(u)=D. \tag{7}
\]
Replacing \(u\) by \(u+sv\) does not change the line class and preserves these equations once (7) holds.

Directions with a zero coordinate are already classified in affine-line-cubic-fibre-cut.md: one or three moving coordinates are impossible; the two-moving cases are either an opposite-side cancellation or the fixed-reflection family. They are already target-scale. Below assume all \(v_i\ne0\).

## 3. The only potentially reducible directions

Inside the rational hyperplane \(L_v=0\), the top cubic is \(C_3(u)\), while the top quadratic in \(Q_v\) is
\[
Q_{v,2}(u)=3\sum_i\epsilon_i v_i u_i^2
=D_v C_3(u). \tag{8}
\]
If the plane cubic \(C_3|_{L_v=0}\) is irreducible over \(\mathbb Q\), then \(Q_v\) and \(\Phi-D\) cannot have a common component after quotienting by the line direction. Indeed any common factor would have a leading homogeneous factor common to \(Q_{v,2}\) and \(C_3|_{L_v=0}\), contradicting irreducibility and the degree gap. Bézout therefore gives at most \(2\cdot3=6\) parallel line classes.

A reducible rational plane cubic has a rational line component. Using (4), the hyperplane
\[
v_1^2u_1+v_2^2u_2-v_3^2u_3-v_4^2u_4=0 \tag{9}
\]
contains a rational Fermat line only when the corresponding paired square coefficients agree. Combining those square equalities with \(C_3(v)=0\) shows that, up to the evident slot symmetries and overall scaling, every exceptional all-nonzero direction lies in one of
\[
\boxed{
(p,q,p,q),\qquad
(p,q,q,p),\qquad
(p,-p,q,-q).
} \tag{10}
\]
Conversely each family in (10) is exceptional. The finite regression in experiments/generic_fixed_level_linear_obstruction_checks.py checks this equivalence for all primitive small integer directions satisfying (3).

Thus outside (10) a fixed rational direction supports at most six line classes on the level.

## 4. Exceptional paired-square directions still have only O(1) lines

Take first
\[
v=(p,q,p,q),\qquad pq\ne0.
\]
For a base point put
\[
A=u_1-u_3,\qquad B=u_2-u_4.
\]
The condition \(L_v(u)=0\) gives
\[
B=-A\,p^2/q^2. \tag{11}
\]
Write \(u_3=c,u_4=e\). The quadratic line coefficient \(Q_v(u)=0\) determines the transverse class:
\[
e=\frac{A p^3+Aq^3+2cq^3}{2pq^2}. \tag{12}
\]
The free variable \(c\) is precisely translation along \(v\). Substituting (11)--(12) into the fixed level gives the class invariant
\[
\boxed{
D=
-\frac{A(p^2-q^2)}{4q^6}
\left(
A^2(p^4+p^2q^2+q^4)+4\kappa q^4
\right).
} \tag{13}
\]
For \(D\ne0\), necessarily \(p^2\ne q^2\), and (13) is a nonzero cubic equation for \(A\). Therefore this direction supports at most three affine lines on the prescribed level.

The crossed family \((p,q,q,p)\) is the same after swapping the negative slots. For
\[
v=(p,-p,q,-q)
\]
use instead
\[
A=u_1+u_2,\qquad B=u_3+u_4.
\]
Then \(B=A p^2/q^2\), and the same calculation again yields (13). Hence this family also has at most three line classes at every nonzero level.

Combining the generic and exceptional cases:
\[
\boxed{
\text{after the already-paid two-moving degeneracies, every fixed rational
direction supports at most six affine lines in }\Phi=D\ne0.
} \tag{14}
\]

This is a no-cylinder theorem: a nonzero fixed cubic level has neither a rational affine plane nor a positive-dimensional family of mutually parallel rational affine lines.

## 5. What this does and does not buy for A07

The statement is useful because it removes a natural finite-dimensional obstruction to sharp fixed-level linearity without any commensurate-centre hypothesis. In particular, a hypothetical superlinear nonzero fibre cannot be explained by:

* an affine two-plane carrying \(\gg H^2\) points;
* a cylinder containing many parallel affine lines;
* the zero-coordinate line degeneracies already paid in affine-line-cubic-fibre-cut.md.

For \(P(X)=X^3\), the existing pointwise line theorem already bounds the union of **all** rational affine lines in one nonzero level by \(O_\eta(M^\eta n)\). The new theorem shows that there is no higher-dimensional affine carrier hiding behind those lines.

For a general shifted cubic, (14) alone does not sum over all possible directions, so it is not yet the target pointwise theorem. The remaining obstruction is genuinely direction-dispersed and nonlinear. This matches the latest main-branch picture: generic-first-prime-smooth-secants.md removes singular/vertical first-prime secants from the heavy branch, while heavy-level-defect-resultant-dispersion.md shows that a true large residual is broad in ordinary defects and resultants.

## 6. Successor

The highest-yield successor is to attack the **direction-dispersed nonlinear remainder** rather than enlarge the commensurate menu. Two concrete interfaces are now clean:

1. combine the line equations (7) with the quartic resultant identity to control low-degree ruled surfaces whose rulings change direction;
2. use the exact chord determinant identity
   \[
   \Delta^2=D_0(D_0h^2+4R),
   \qquad D_0=(x-y)(z-w),
   \]
   together with the latest smooth-secant first-prime mark to seek a divisor/energy bound on the remaining fixed-level records.

Neither successor is asserted proved here.
