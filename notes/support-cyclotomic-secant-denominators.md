# A cyclotomic secant on the degree-six mixed trigonal branch

These are verifiable cuts for the actual shared-hub
[degree-six Möbius branch](support-shared-hub-mixed-three-covers.md).
There is no general subpower integral-point estimate merely from
the number of points at infinity. A chart-wise bound and the number
of charts to which it can be applied are separate quantities.

Use the smooth first plane cubic \(C\), genus one. Write
\(D=(z)_\infty\), its degree-three line section. The second
private projection is birational, of degree six, on the other
smooth compactified pencil. Both pins are irreducible. The
second trace line has integral polynomial coefficients
\(a(z),b(z),c(z)\) up to rational scaling, with \(a,b\) linear
and independent and \(c\) of degree at most two. The
full-fibre denominator case was already paid.
In the present case the two primitive finite pole points are
one conjugate pair \(P,\bar P\) over \(\mathbb Q(\zeta_3)\),
with pole order one. The common pole divisor of
\(1,z,X_2,Y_2\) is
\[
                     D+P+\bar P+R_1
\]
for a rational point \(R_1\), which is either an ordinary
finite pole or an excess pole at a point of \(D\). This follows
by subtracting \(D\) from that degree-six divisor: the primitive
pair uses two of the three excess degrees. Let \(L\) be the
rational first-plane secant through \(P,\bar P\). Its remaining
intersection \(R\) is a rational point, distinct from both.
It is not presumed to be an actual top or any actual source point.

All quantitative chart assertions are at bounded degree and
polynomial height. For the explicit **small coefficient** result
below, \(H\ge2\) bounds the naive heights of the first plane,
bounded-degree affine graph equations, and the algebraic pole
data (rational coefficients in the fixed quadratic field).
One may include the secant and its residual point in this
height cap at a fixed power loss, by bounded-degree elimination.
The power losses below are independent of \(n\) and the chart;
they depend only on the fixed degree bounds.

## 1. An integral relative denominator and an explicit Runge cap

Take a rational line \(M_0\) through \(R\) different from \(L\)
and not containing \(P,\bar P\). The function
\(v=M_0/L\) has poles exactly \(P,\bar P\), disjoint from
the poles \(D\) of \(z\). Since these points are removed by
the genuine affine second projection, \(v\) is a regular function
on the full affine graph. In particular there is an integer
\(A\ne0\) of polynomial height and a polynomial \(G\) in the
**actual** graph coordinates, with integral coefficients,
such that \(A v=G\) there.

For completeness, use integer generators \(F_i\) for the ideal of the reduced
affine graph (as opposed to arbitrary set-theoretic equations). The first projection identifies it with the open
part of the smooth plane curve on which the two other coordinate
functions have no poles. The zero scheme of \(L\) on this graph
is empty or the single reduced point \(R\): its intersection
multiplicity at \(R\) is one, because the two distinct conjugate
points already use the other two intersections. Since \(M_0\)
vanishes there, \(M_0\in (L,F_i)\) over \(\mathbb Q\).
[Hermann's bounded-degree ideal membership over a field](https://arxiv.org/abs/math/0305172)
and fixed-size integer minors then give \(A M_0=L G\) on
the graph with coefficients of size \(H^{O(1)}\).
This argument controls denominators even when the affine graph
does contain the ordinary residual point \(R\). At most one
point with \(L=0\) need be separately counted in the evaluation.

The image of \(C\) in \(\mathbb P^1_z\times\mathbb P^1_v\)
avoids \((\infty,\infty)\), by the disjoint pole divisors.
Its defining affine relation \(F(z,v)=0\) has a nonzero
coefficient at its bidegree corner \(z^i v^j\), and
bounded-degree elimination gives coefficients of size \(H^{O(1)}\).
For \(|z|,|v|\ge1\), divide by \(z^iv^j\). Every lower term
contains a reciprocal of \(z\) or \(v\), so if both absolute
values exceed \(H^C\) for a fixed sufficiently large \(C\),
the integer corner coefficient cannot be canceled. Thus
\[
                         \min(|z|,|v|)\ll H^C.
\]
On actual integral graph hits \(z\in\mathbb Z,\ A v\in\mathbb Z\).
Since the functions have degrees three and two, respectively,
this gives \(H^{O(1)}\) real integer rows, not a subpower bound
at arbitrary polynomial-height coefficients. For \(H=n^\eta\)
the dependence is explicit as \(n^{O(\eta)}\). This is a direct
Runge construction, with no appeal to an unverified uniform
genus-one point bound.

There cannot even be an absolute cardinal bound merely from
these pole orbits and degrees. On the fixed elliptic curve
\(y^2=x^3-2\), \(z=y\) has its sole pole at infinity and
\(v=1/(x+1)\) has exactly the nonreal quadratic poles
\((-1,\pm\sqrt{-3})\). The point \((3,5)\) has infinite order
(by Nagell--Lutz), so any desired finite number of its distinct
multiples can be made integral simultaneously in the
coordinates \(N x,N y,N/(x+1)\) by clearing a common denominator
\(N\). The coefficients of this new model grow with \(N\).
This illustration is not a primitive cubic-moment example and
does not refute a possible subpower estimate in logarithmic
height; it explains why the coefficient factor is not omitted.

## 2. Arbitrary-height subpower cuts

### 2a. A primitive-pair secant with a removed residual point

If \(R\) lies at infinity or is a pole in the second projection,
the affine first-plane zeros of \(L\) are all removed on the
full graph. The arithmetic Nullstellensatz gives
\(L(\mathbf x)\) dividing one fixed nonzero polynomial-height
integer on actual integer rows. A fixed value of this
nonconstant linear form meets the first plane curve at most
three times. This is the full secant version of the
[graph-unit cut](support-shared-hub-mixed-three-covers.md).

### 2b. An actual top residual point

Suppose instead \(R\) is a genuine finite top point at least
in the two independent physical coordinates \(z,u\), with
both values in their corresponding true top slots and \(u\)
one of the actual first target endpoints. Their
top-to-moving differences form two disjoint opposite-signed
recuts of the true original anchored face. The inherited
paired-score gcd cut, in original physical units, gives
\(\gcd(z-z_R,u-u_R)<n^\theta\) up to the common fixed depression
scale, since an ordinary gap divides its actual cubic
difference. This statement uses actual top roots and does
not hold just because \(R\) is rational.

Use the integral secant lines \(L,M_0\) from §1,
vanishing at \(R\), with nonzero determinant \(\Delta\) of
their two linear parts. Their common gcd divides
\(\Delta\gcd(z-z_R,u-u_R)\) by the \(2\)-by-\(2\)
adjugate identity. The integral denominator certificate
gives \(L\mid A M_0\). Comparing valuations shows
\[
 { |L| \over \gcd(|L|,|A\Delta|\cdot(\text{depression scale})) }
                                  <n^\theta .
\]
The remaining common factor ranges over signed divisors
of one fixed polynomial-height integer, regardless of
the coefficients' sizes. Thus only \(n^{\theta+o(1)}\)
values of \(L\) occur, and each has at most three rows.
No lower bound on \(|L|\), nor small determinant, is needed.
A discarded coincident point contributes at most one row.

### 2c. A torsion residual class, including rank zero

Suppose \([3R-D]\) is torsion in \(J(C)(\mathbb Q)\).
This holds if the **first plane cubic's** Jacobian has rank zero;
no rational point on \(D\) is needed. By
[Mazur's torsion theorem, Theorem (5.1)](https://www.numdam.org/article/PMIHES_1977__47__33_0.pdf#page=125),
its order \(m\) is at most twelve. Choose a rational function
\(g\) with divisor \(m(3R-D)\).
Then
\[
  H_0=(L/W)^{3m}/g,\qquad
             \operatorname{div}(H_0)=3m(P+\bar P)-2mD .
\]
So \(H_0\) is represented by a polynomial of degree at most
\(2m\) in the first affine-plane coordinates (the usual
projective normality of a plane cubic); all its affine
zeros are removed by the second projection. Polynomial
height follows by bounded linear algebra: for finite \(R\),
choose \(g\in L(mD)\) imposing vanishing to order \(3m\)
at \(R\), using the local smooth parameter and a fixed
number of rational Taylor coefficients. Recover \(H_0\)
from the product relation in \(L(2mD)\); all systems
have bounded size and polynomial-height coefficients.
If \(R\) is at infinity, use §2a instead.
The arithmetic Nullstellensatz again gives a fixed divisor
menu on true integer rows, hence \(n^{o(1)}\) rows.
The order bound is essential for this uniformity.

### 2d. An independent rational trace on the true horizontal level

Now assume the two first target coordinates \(X_1,Y_1\),
together with \(1\), span the first affine plane's linear
functions. This is a separate assumption on the first chart.
Put \(S=X_2+Y_2\). On the second curve there is an exact
divisor identity
\[
   \operatorname{div}(S)=B+2R_1-D-P-\bar P ,
\]
where \(B\) is one degree-three closed divisor, one geometric
point over each root of \(h_2(z)=f(z)+k_2=0\).
The order calculation at \(D\), the primitive pair, and
\(R_1\) is the
[previous finite-pole calculation](support-shared-hub-mixed-three-covers.md),
with excess order one at each extra point. At \(\bar P,P\)
the sum \(S\) has a simple pole; \(h_2\) cannot vanish over
the quadratic field. At an ordinary finite \(R_1\) it has
a double zero since \(h_2\) has no rational zero.

To check \(B\), at a root \(z_0\) of the irreducible cubic
\(h_2\), \(a-b\ne0\), so on the moving line \(S=0\) fixes
\(X_2=-c/(a-b)\). If this point is not an intersection of
the two \(I_2\) components, the line equation in \(z,S\)
has a simple \(S=0\) branch. In the node case
\(X_2=r,\ \kappa=-3r^2\); this \(r\) lies inside a degree-three
field and is therefore rational. Hence \(c+r(a-b)\)
vanishes identically (degree at most two). In coordinates
\((z,S)\),
\[
    h_2=S^2 D_1(z,S),\qquad
    D_1(z_0,0)=-3r(a+b)/(a-b)\ne0 .
\]
The nonzero assertion uses independence of \(a,b\) and the
irreducible degree of \(z_0\). This is one smooth ramified
branch, again with \(\operatorname{ord}(S)=1\).
The zero/pole order accounting exhausts the divisor.

On \(B\), the first target lies on the **constant**
true horizontal level
\[
                      f(X_1)+f(Y_1)=k_1-k_2 .
\]
Assume this curve is smooth and that the rational trace
of its three exhibited points is the origin. One sufficient
hypothesis is that this constant elliptic curve has no
nonidentity rational point. Trace zero means that their
three projective points are collinear. Independence of
\(1,X_1,Y_1\) makes this an actual line section of the
first plane, so \(B\sim D\).
Then \(P+\bar P\sim 2R_1\). In fact if \(L_B\) is that line,
\((L_B/W)/S\) has exact divisor \(P+\bar P-2R_1\).
It and its inverse are regular on the full graph: all their
zeros and poles are removed. Polynomial height comes from
the bounded-height line and the two degree-bounded
graph membership certificates, as in §1 (or apply the
arithmetic Nullstellensatz when the relevant denominators
do not vanish at any affine point).
A common denominator \(A_1\) for the unit and \(A_2\)
for its inverse makes their integer values multiply to
\(A_1A_2\). Factoring gives \(n^{o(1)}\) possible values,
and the degree-two fibres are bounded. Equivalently the
same conclusion follows whenever \(B\sim D\) by another
verification. This uses a **constant** elliptic trace,
not rank zero of either variable pencil or of the first
plane cubic.

## 3. Exact coefficient/menu path budget

A global supplied list of \(J\) chart candidates and \(R_0\)
true admitted rows per chart costs
\[
                         J R_0 n^{1+o(1)} U
\]
on the [positively oriented max-level supplier](support-max-level-two-moving-line-transfer.md).
Each chart fixes both scalar offsets; after its actual row
is selected, there are at most \(n\) choices for the true
shared hub and at most \(2U n^{o(1)}\) actual tops for
its resulting horizontal shape. Nonzero prime labels
are attached at divisor cost. This does not require a
moving-to-moving face to have been retained in the
original trace. For genuinely bounded coefficient
height \(H\), a bounded-degree description has at most
\(H^{C_1}\) choices, and §1 gives \(R_0\le H^{C_2}\).
Consequently \(H^{C_1+C_2}<n^{4+\delta-\varepsilon}\)
is enough for a power gain when \(E_8\ge n^{5+\delta}\).
For a menu supplied separately for each fixed fan, the
correct use instead compares its total \(J R_0\) directly
to the required growing fan length; one must not apply
the global list bound to that moving menu.

These statements leave open the arbitrary large-height
degree-six charts with an affine off-top residual point,
non-torsion residual class, and no zero trace at the
constant level or other true cut. Two conjugate poles
alone are not a subpower proof. [Exact regression](../experiments/check_support_cyclotomic_secant.py)
verifies the relative Runge equation, a nontrivial torsion
secant divisor, the node derivative, and the top-gcd
valuation step.
