# A nonaffine rational score chart reaches the fifth scale at critical height

**Proved conditional receiver.** Fix an integral cubic \(f\) and a
degree bound \(D_*\). Let \(X\subset[-M,M]\cap\mathbb Z\). Call a
rational score chart a nonconstant \(P\in\mathbb Q(T)\) of numerator
and denominator degrees at most \(D_*\), with a true hit
\(f(x)=P(t)\) at some integer \(|t|\le M\) where \(P\) has no pole.
Coefficients may move with \(M\). A chart is **admissible** unless
\(P(T)=f(\alpha T+\beta)\) for some \(\alpha,\beta\in\mathbb Q\),
\(\alpha=a/d\ne0\) in lowest terms, with
\(\max(|a|,d)<\sqrt M\). If \(J\) admissible charts cover all of \(X\),
then
\[
  T_8(X)\ll_{f,D_*,\epsilon} J^8 M^{5/2+\epsilon}.
\]
Thus \(J=M^{o(1)}\), \(M=|X|^{2+o(1)}\) give the fifth scale. Constant
score charts contribute only \(O_f(1)\) roots each and may be added.
There is no additive growth hypothesis. In particular this is a
receiver for a genuinely supplied score chart, not a way of obtaining
one from low-fold entropy.

## 1. Algebraic dichotomy for the true pairs

Write \(P=A/B\) with coprime rational-coefficient polynomials, and
consider \(G(T,Z)=B(T)f(Z)-A(T)\). A factor depending only on \(T\)
would divide both \(A\) and \(B\), so none occurs. If \(G\) is
irreducible over \(\mathbb Q\) and absolutely irreducible,
[Bombieri--Pila, Theorem 5](https://people.maths.ox.ac.uk/pila/Ovals.pdf)
gives \(O_{D_*,\epsilon}(M^{1/3+\epsilon})\) integer pairs in the stated
box: its degree is at least three. If it is irreducible over
\(\mathbb Q\) but geometrically reducible, its components are
conjugate, so a rational point lies in two distinct components.
Bézout gives \(O_{D_*}(1)\) such points. These small root sets cost
at most \(M^{2+\epsilon}\) in the eighth moment, by the elementary
weighted fourth estimate in §3 and the trivial supremum.

Otherwise a factor has degree one in \(Z\), since the total
\(Z\)-degree is three. It gives \(R\in\mathbb Q(T)\) with
\(P=f\circ R\). For all but \(O_f(1)\) raw roots the scalar value
\(f(x)\) has **one** real preimage, so any true hit has \(x=R(t)\).
Poles of \(R\) are poles of \(f\circ R\); they do not create true hits.
The rational-function degree of \(R\) is bounded by \(D_*\) (degrees
of nonconstant rational maps multiply). Unless there are only
\(O_{D_*}(1)\) actual hit indices, primitive integer numerator and
denominator of \(R\) have height \(M^{O_{D_*}(1)}\). Indeed use
\(2D_*+1\) different true \((t,x)\)'s, solve the homogeneous
interpolation equations for degrees \(\le D_*\) with integer
coefficients of polynomial height, and use bounded-size minors.
A nonzero solution cannot have zero denominator polynomial. Cross
multiplication with \(R\) gives a polynomial of degree at most
\(2D_*\) vanishing on all the selected indices, so the represented
rational function is \(R\). Removing common factors preserves
polynomial height in fixed degree, for example by the
Landau--Mignotte coefficient bound.

If \(R=A_0/B_0\) has nonconstant denominator, use coprime integer
polynomials for its numerator and denominator. At an integer hit,
\(B_0(t)\ne0\) divides \(A_0(t)\), hence divides the nonzero integer
\(\operatorname{Res}(A_0,B_0)\) by the integral resultant identity.
This integer has polynomial height. There are only \(M^\epsilon\)
signed divisors and at most \(\deg B_0\) indices per divisor. Thus
only the polynomial case \(R\in\mathbb Q[T]\) remains.

## 2. Short true rows for polynomial inverse charts

Let \(R=P_0/D\) with \(P_0\in\mathbb Z[T]\) degree \(d\ge2\),
\(D>0\), and \(\gcd(D,\text{all coefficients of }P_0)=1\).
For each prime \(p^e\Vert D\), the local polynomial has unit Gauss
norm. Factor in the \(p\)-adic algebraic closure; at an integer \(t\)
only roots in the unit ball can lower the value, and the corresponding
unit-ball product has norm one in the Gauss norm. Thus
\(p^e\mid P_0(t)\) forces distance at most \(p^{-e/d}\) to at least
one of its roots. An algebraic root ball of this precision meets
the ordinary integers in at most one residue modulo \(p^{\lceil
e/d\rceil}\) (if two integers meet it, use the ultrametric
triangle inequality and integer valuation).
Putting these necessary congruences together gives
\(d^{\omega(D)}=M^{o(1)}\) residues modulo
\[
 q=\prod_{p^e\Vert D}p^{\lceil e/d\rceil}\ge D^{1/d}.
\]
For \(|R(t)|\le M\), factor \(P_0\) over \(\mathbb C\).
The nonzero integer leading coefficient has magnitude at least one,
so \(t\) is within \((DM)^{1/d}\) of a root. Intersecting with the
real line and the CRT residues gives \(M^{o(1)}\) arithmetic rows,
each with index range \(O_d(1+M^{1/d})\). The denominators and
height are polynomial by §1. When \(d\ge3\) there are only
\(M^{1/3+o(1)}\) true roots and the same elementary \(M^{2+\epsilon}\)
payment suffices.

For \(d=2\), write \(t=r+q j\) in a given row. Since \(D\mid q^2\),
the quadratic coefficient of \(R(r+q j)\) is integral. The
integrality test is then one ordinary linear congruence in \(j\)
modulo \(D\). If it is solvable, pass to its single numerical residue
class and recenter at an actual hit. The resulting polynomial in
the new index has all three coefficients integral, and the index
range has length \(O(\sqrt M)\) or less. Its coefficients and every
value on the interval are polynomially bounded in \(M\).
For degree one, starting at one true hit \((t_0,x_0)\), all hits
are \(t=t_0+d j\), \(x=x_0+a j\), with
\((a,d)=1\). The two original boxes give index length
\(O(1+M/\max(|a|,d))\). Exactly the admissible affine cases have
length \(O(\sqrt M)\).

## 3. Uniform eighth moment on each obtained short row

For an integral polynomial \(g\) of fixed degree at least three,
of polynomial height on an interval of \(N\) integer indices,
put \(F(\theta)=\sum_{j} e(\theta g(j))\). The ordinary chord
equation \(g(y+h)-g(y)=z\ne0\) forces \(h\mid z\), and for
each \(h\ne0\) has a bounded number of roots \(y\), by the
nonconstant difference polynomial. The zero chord has
\(O(N)\) pairs, so \(\int |F|^4\ll M^\epsilon N^2\).
The same estimate for \(f\) holds on any subset of the true roots
by the same divisor bound.

By Cauchy after expanding \(|F|^2\) in its first difference
\(h\), \(|F|^4\) is at most \(O(N)\) times the sum of the
exponentials \(e(\theta\Delta_k\Delta_hg(y))\) over actual
in-interval quadruples, grouped by \(h,k,y\). If \(h,k\ne0\),
the mixed difference is a nonconstant polynomial of degree
\(\deg g-2\), and for \(z\ne0\) both \(h,k\mid z\).
Thus every nonzero \(z\) occurs \(O_\epsilon(M^\epsilon)\) times;
there are \(O(N^2)\) zero terms, including the degenerate axes.
Multiply by \(|F|^4\) and integrate. Its Fourier coefficients
are nonnegative and sum to \(N^4\). The zero term costs
\(O_\epsilon(M^\epsilon N^5)\) using the fourth moment, and the
nonzero terms cost the same by the coefficient bound. Hence
\(\int |F|^8\ll M^\epsilon N^5\).
For each true short row take \(g=f\circ R\) in its integral
normalization; removing unoccupied indices only removes tuples
from the scalar eighth-moment count. The interval bound and
Minkowski over \(M^{o(1)}\) row pieces and \(J\) charts give the claim after assigning
any multiply covered root to just one chart.

**Boundary.** The chart \(P(t)=f(t)\), \(t=x\), exists for every
input; its affine inverse has low numerator and denominator.
Neither near-deterministic digit entropy nor a small low-fold
sumset has been shown to supply admissible charts of this kind.
An actual subpower menu of integer errors is allowed by treating
each \(P+e\) as a separate chart; for a fixed cubic \(P\) at most
one constant shift can be affine-composed with \(f\), since its
cubic and quadratic coefficients determine that real affine map.

## 4. Fixed-degree implicit charts, including all irreducible conics

The same fifth-scale payment holds if the supplied chart is
\(C(t,f(x))=0\) for a fixed-total-degree polynomial
\(C\in\mathbb Q[T,S]\), \(|t|\le M\), and the true hit lies on
**any component other than an uncharged affine line** of
\(C(T,f(Z))=0\). A chart is only used at \(t\) where
\(C(t,S)\) is not the zero polynomial; equivalently one may first
remove the content depending on \(T\). The composition then has
no pure-\(T\) factor since \(f\) is nonconstant. The uncharged lines
are precisely \(Z=(a/d)T+\beta\), \(a/d\) reduced nonzero and
\(\max(|a|,d)<\sqrt M\). A horizontal line contributes one raw root.
Anything on a charged component is paid even if its chart also
has uncharged components.

Factor over \(\mathbb Q\). A component irreducible over
\(\mathbb Q\) but not absolutely irreducible has only boundedly
many rational points by the same conjugate-intersection argument.
For absolutely irreducible degree at least three, use
Bombieri--Pila as in §1; for lines, use the actual short index
bound in §2. Thus we only need handle absolutely irreducible
conics. Their coefficients can be taken as primitive integers
of polynomial height whenever there are at least five true
integral points: five distinct points determine the conic,
since a different conic through them would contradict Bézout;
the coefficient heights then follow from bounded-size minors.

After an invertible bounded integral linear change of coordinates
if needed write the conic as
\[
 A x^2+Bxt+Ct^2+Dx+Et+F=0,\quad A\ne0,\qquad \Delta=B^2-4AC.
\]
The new box is still of size \(O(M)\). Put
\(\xi=2Ax+Bt+D,\ \eta=2BD-4AE,\ K_0=D^2-4AF\);
then \(\xi^2=\Delta t^2+\eta t+K_0\).
When \(\Delta\ne0\), use the injective affine change
\[
 U=2\Delta t+\eta,\qquad V=2\xi,\qquad
 U^2-\Delta V^2=K=\eta^2-4\Delta K_0.
\]
Absolute irreducibility implies \(K\ne0\), because a zero norm
factors into two lines over the algebraic closure. The coordinates
and \(K,\Delta\) all have polynomial height. If \(\Delta\) is a
square, the split product is bounded by the divisor estimate.
Otherwise write \(\Delta=b^2 d\) with \(d\) squarefree and view
\(U+bV\sqrt d\) in the maximal order of \(\mathbb Q(\sqrt d)\).
There are at most \(\tau(|K|)^2\) ideals of norm \(|K|\), by prime
ideal factorization and quadratic degree. Generators of one ideal
differ by a unit. In imaginary degree two there are at most six units.
In real degree two the two embeddings of each generator are bounded
above by a fixed power of \(M\) and below by the reciprocal,
since their product has magnitude \(|K|\ge1\).
The logs of their absolute first embeddings are either equal
(up to at most two signs) or separated by \(\log((1+\sqrt5)/2)\):
a real quadratic unit of absolute embedding \(u>1\) has
\(u+u^{-1}\) or \(u-u^{-1}\) a nonzero integer, giving the bound.
Thus only \(O(\log M)\) generators per ideal enter the box,
uniformly in the discriminant. This gives \(O_\epsilon(M^\epsilon)\)
integral points on every such conic.

For \(\Delta=0\), irreducibility requires \(\eta\ne0\).
The coordinate \(t=(\xi^2-K_0)/\eta\), and then \(x\), are rational
polynomials in the integer \(\xi\). Returning to the original
coordinates gives two nonconstant rational polynomials of degrees
at most two, at least one quadratic. If the original raw \(x\)
is quadratic, apply §2 with parameter \(\xi\); the proof of §2
only uses the bound on the output and the polynomial coefficient
height, not a bound \(|\xi|\le M\). If the original raw \(x\) is linear,
invert it: the original \(t\) is now a rational quadratic in the
integer \(x\). Apply the same Gaussian-congruence and real-root-ball
test of §2 to \(|t|\le M\) to obtain actual raw arithmetic rows with
at most \(O(\sqrt M)\) numerical indices each. In either case §3
finishes the fifth-scale payment. This proof covers real definite,
indefinite, parabolic and rotated coordinate cases with moving
coefficients. It still does not supply the underlying charts for
arbitrary sparse roots.
