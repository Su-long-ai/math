# Local determinants eliminate short predecessors of a balanced cubic carrier

This is a proved model exclusion near the \(n^6\) eighth-moment
scale. It does not prove the unrestricted \(M^\eta n^5\) bound
or even exclude every balanced-denominator carrier.

Fix an integral cubic \(P\), take \(M\asymp n^2\), and consider
genuine roots \(x\in[n^{2-\sigma},M]\) with
\[
               \|\omega P(x)-\theta\|\le \epsilon,
               \qquad \epsilon\le n^{-4+\xi}.
\tag{1}
\]
Let \(a_0/q_0,a_1/q_1\) be consecutive reduced continued
fraction convergents of \(\omega\), with
\(n^{5-\rho}\le q_1\le n^{5+\rho}\). We prove
\[
 q_0\le n^{9/2+1/300}
 \quad\Longrightarrow\quad
 \#\{x\text{ satisfying (1)}\}\ll_{P} n^{1-c}
\tag{2}
\]
for a fixed \(c>0\) if the fixed losses
\(\rho,\sigma,\xi>0\) are sufficiently small. No
factorization hypothesis on either denominator is used.
The constants can also depend on \(M/n^2\)'s fixed bounds
and on the choices of those losses.

## 1. A true integer and two different constraints

Write \(\lambda=q_0\omega-a_0\). Consecutiveness gives
\(1/(q_0+q_1)<|\lambda|\le 1/q_1\). Each hit in (1)
gives an actual \(k\in\mathbb Z\) satisfying both
\[
 |k-\lambda P(x)+q_0\theta|\le q_0\epsilon,\qquad
            a_0P(x)+k\equiv0\pmod{q_0}.
\tag{3}
\]
Indeed choose \(u\in\mathbb Z\) with
\(|\omega P(x)-\theta-u|\le\epsilon\), and put
\(k=q_0u-a_0P(x)\). Counting pairs \((k,x)\) from (3)
only enlarges the root count; uniqueness of \(k\) is
not needed, even if \(q_0\epsilon>1\).

On the high monotone tail of \(P\) define the extended
inverse \(f(k)=P^{-1}((k+q_0\theta)/\lambda)\), allowing
a fixed comparable extension at the two endpoints.
Each actual pair has
\[
 |x-f(k)|\ll_P E,\qquad
 E=\epsilon q_0 q_1 n^{-4+2\sigma},\qquad
 \sup|f'|\ll_P n^{1+\rho+2\sigma}.
\tag{4}
\]
Here \(E\ll n^{\log_n q_0-3+\xi+\rho+2\sigma}\);
even the largest \(E\) in (2) is \(o(n^{2-\sigma})\),
justifying the comparable extension by monotonicity
and the derivative bound. The interval of all \(k\)
has length \(O(n^{1+\rho})\), from \(M^3/q_1\)
and \(q_0\epsilon\). A range of \(L\) consecutive
\(k\)'s has its actual roots in a physical interval
of length \(O_P(Ln^{1+\rho+2\sigma}+E)\).

For \(q_0<n^2\), this already gives a strict bound
by the [inverse-curve third-derivative argument](real-cubic-bohr-rational-gap.md):
\(|f'''|\asymp_P q_1^3 x^{-8}\) at
\(x\asymp f(k)\) and \(E\ll n^{-1+\xi+\rho+2\sigma}\).
For example the positive Fejér majorant with order
\(n^{1/7}\) and the classical third derivative estimate
give \(O_P(n^{6/7+O(\rho+\sigma+\xi)})\), on dyadic
shells of the tail. Its term involving \(E\)
also saves. No approximation to \(a_0\) separately
is needed.

## 2. A weighted determinant which retains the congruence

Let a physical box have root-side length \(X\le
n^{4/3-\gamma}\) for a fixed \(\gamma>0\), and
index-side length at most \(n^2\). Translate \(x,k\)
by integer centers \(x_*,k_*\), and use all columns
\(u^i v^j\) with \(u=x-x_*,v=k-k_*\), \(i+3j\le W\).
Here \(W\) is a suitably large fixed integer in
terms of \(\gamma\). The two replacements
\[
 v\mapsto v+a_0P(u+x_*)+k_*,
 \qquad
 v\mapsto v-\lambda P(u+x_*)+q_0\theta+k_*
\]
are separate determinant-preserving upper triangular
column operations when ordered by \(j\); all
terms in a replacement remain in the same monomial
set. The first replacement shows that the evaluation
determinant of any square collection of actual hits
is divisible by \(q_0^{S_j}\), where
\(S_j=\sum_{i+3j\le W}j\).
The second bounds its absolute value by
\[
 O_W(X^{S_i}(q_0\epsilon)^{S_j}),\qquad
            S_i=\sum_{i+3j\le W} i.
\]
The ratio \(S_i/S_j\) tends to \(3\) as \(W\) tends
to infinity (by summing the triangle \(i+3j\le W\)).
Thus \(X^{S_i}\epsilon^{S_j}=o(1)\) for sufficiently
small \(\xi\) relative to \(\gamma\), and the original
integer determinant must vanish. If there are fewer
points than columns the same rank conclusion is
immediate. All points in the box lie on one nonzero
rational polynomial \(Q(u,v)\) of bounded degree.
No assumption about the height or leading term
of \(Q\) replaces (3).

## 3. Two separate local counting tools

**Curves with a large degree in one coordinate.**
On an absolutely irreducible component \(Q_0\) of \(Q\)
of fixed degree, the [Heath-Brown unequal-box bound,
equation (3) as stated by Browning–Heath-Brown](https://arxiv.org/pdf/math/0506497)
is \(O_{W,\eta}(\max(X,L)^\eta
\exp(\log X\log L/\log T))\), where \(T\) is the
largest \(X^iL^j\) among nonzero monomials of \(Q_0\).
In particular degrees \(d_x,d_k\) in the two
variables give the upper bounds
\(O_{W,\eta}(n^\eta L^{1/d_x})\) and
\(O_{W,\eta}(n^\eta X^{1/d_k})\) whenever the indicated
degree is nonzero. Homogenize with first coordinate
one to apply the quoted rational-box estimate.
A rational irreducible component that is not
absolutely irreducible contributes only \(O_W(1)\):
every rational point lies on two distinct conjugate
components and Bézout applies. Factor the auxiliary
polynomial over the rationals before using these
exits.

**Components of \(x\)-degree at most two.** For a
primitive such component \(Q_0\) with \(k\)-degree
\(d_k\), define
\[
 R(v)=\operatorname{Res}_u
       \bigl(a_0P(u+x_*)+v+k_*,\,Q_0(u,v)\bigr).
\]
The degree of \(R\) is at most \(3d_k+d_x\) by the
Sylvester determinant. This resultant is not
identically zero: the first polynomial is
irreducible over \(\mathbb Q(v)\), by its affine
graph in \(v\), its nonzero constant-in-\(v\)
leading coefficient in \(u\), and Gauss's lemma.
Every actual point on the component gives
\(R(v)\equiv0\pmod{q_0}\) by the resultant identity.
This also holds for degree zero in \(u\), when
\(R=Q_0^3\).

The polynomial \(R\) is primitive at every prime
\(p\mid q_0\) not dividing the fixed leading
coefficient of \(P\). Indeed the first polynomial
remains a degree-three irreducible graph, and
\(Q_0\) reduces to a nonzero polynomial of \(u\)-degree
at most two. A drop of that degree upon reduction
introduces only a power of the first polynomial's
unit leading coefficient into the resultant.
At each of the finitely many remaining primes,
the content valuation of \(R\) is bounded uniformly
in \(a_0,x_*,k_*\) and the primitive coefficients
of \(Q_0\). To see this, regard those parameters
as elements of \( \mathbb Z_p^\times\times
\mathbb Z_p^2\times\{Q_0:\text{at least one coefficient
is a unit}\}\), a compact space of bounded-degree
coefficient vectors. The resultant's coefficient
map is continuous and never zero identically
over \(\mathbb Q_p\): the same graph remains
irreducible over \(\mathbb Q_p(v)\), including
if the degree of \(Q_0\) in \(u\) drops, since
the leading coefficient of the cubic is nonzero.
The maximum norm of the resultant coefficients
therefore has a positive minimum on that space.
This uses \(a_0\) a unit precisely at \(p\mid q_0\).

For a polynomial of degree \(D>0\) with coefficient
content valuation \(b_p\), all roots of its
congruence modulo \(p^e\) occupy at most \(D\)
classes modulo \(p^{\max(0,\lceil(e-b_p)/D\rceil)}\).
Otherwise interpolate from \(D+1\) roots pairwise
distinct modulo this pitch; every coefficient would
have valuation at least \(e-D(\lceil(e-b_p)/D\rceil-1)>b_p\),
a contradiction. Applying CRT and the divisor bound
gives \(O_{P,W,\eta}(n^\eta)\) classes for \(v\) of
common pitch \(\gg_{P,W}q_0^{1/D}\), with \(D\) any
fixed upper bound on the degree and \(q_0\) of
polynomial height. A constant nonzero resultant
gives no hits unless \(q_0\) is bounded, by the
same content control. Separately the genuine
cubic congruence in (3) gives, for a pinned \(k\),
\(O_{P,\eta}(n^\eta)\) classes of \(x\) with
pitch \(\gg_P q_0^{1/3}\).

## 4. Uniform power savings after counting the boxes

Put \(a=\log_n q_0\). We may shrink all losses in
(1) after choosing the fixed margins below.

**For \(2\le a\le4\):** choose \(X=n^{5/4}\) and
fix \(W\) as in §2. Choose a fixed
\(0<\kappa\ll 1/(3W+2)\), certainly below \(1/4\),
and let \(L=\lceil n^\kappa\rceil\).
Each \(k\)-bin requires only \(O_P(1)\) root boxes
by (4). For components of \(x\)-degree at least
two, §3 bounds the count per box by \(n^\eta L^{1/2}\).
For the other components the resultant pitch is
\(\gg q_0^{1/(3W+2)}\gg L\), so there are only
\(O(n^\eta)\) possible \(k\)'s. Each has
\(O(n^\eta)\) actual roots by the true cubic pitch
and (4), since
\(E/q_0^{1/3}\ll n^{2a/3-3+\xi+\rho+2\sigma}
=o(1)\) for \(a\le4\). With \(O(n^{1+\rho}/L)\)
bins these costs save a fixed power. For this
range and the preceding \(q_0<n^2\) range no
factorization assumptions enter.

**For \(4\le a\le9/2+1/300\):** use
\[
 b=4/3-1/10000,\quad \kappa=1/3-1/5000,\quad
                   X=n^b,\quad L=\lceil n^\kappa\rceil.
\]
Fix the (larger) \(W\) from §2 for this choice of
\(X\). Each \(k\)-bin needs
\(O_P(n^{h+O(\rho+\sigma+\xi)})\) root boxes,
where \(h=\max(0,a-3-b)\), by (4) and
\(1+\kappa<b\). A fixed \(k\) has at most
\(O(n^\eta)\) roots in **each** such box, since
\(q_0^{1/3}\ge n^{4/3}\) is larger than \(X\).
This last counting uses the box size, not the
possibly wider vertical error \(E\).

* If \(4\le a\le4.49\), then \(h<0.157\).
  Components with \(d_x\ge2\) cost \(n^\eta L^{1/2}\)
  per box and ones with \(d_k\ge8\) cost
  \(n^\eta X^{1/8}\). Both save more than \(n^h\)
  relative to \(L\). All other components have
  \(d_x\le1\), \(d_k\le7\), hence \(D\le22\).
  Their resultant pitch is at least \(c_P n^{4/22}\).
  The per-box bound
  \(n^{O(\eta)}(1+L/n^{4/22})\) also saves more
  than \(n^h\) relative to \(L\).
* If \(4.49\le a\le9/2+1/300\), then \(h<0.1702\).
  Components with \(d_x\ge3\) cost \(n^\eta L^{1/3}\)
  and those with \(d_k\ge9\) cost \(n^\eta X^{1/9}\).
  Both save more than \(n^h\) relative to \(L\).
  The remaining components have
  \(d_x\le2\), \(d_k\le8\), hence \(D\le26\).
  Their resultant pitch is at least \(c_P n^{4.49/26}\),
  again larger by a strict power than \(n^h\).
  The \(1\) in the class count is harmless since
  \(h<\kappa\).

In each range there are \(O_W(1)\) factors per box.
Multiply their bounds by the number of root boxes
and \(O(n^{1+\rho}/L)\) \(k\)-bins, then choose
\(\xi,\rho,\sigma,\eta\) below all strict margins.
This proves (2). The exponent \(9/2+1/300\) is
a convenient fixed endpoint, not an optimization
claim. In particular the previous determinant
condition based on one unpartitioned \(x\)-box,
\(a<13/3\), is not an intrinsic barrier.

## 5. Linear factors and a sharper uniform endpoint

In fact (2) holds with \(9/2+1/300\) replaced by
\(41/9-\tau\) for any fixed \(0<\tau<1/100\),
with a positive power saving depending on \(\tau\),
provided the other losses are sufficiently small.
This uses the polynomial-height auxiliary from §2:
take a primitive coefficient vector from a maximal
nonzero minor of the fixed-size evaluation matrix.
Its coefficients and those of all primitive factors
have polynomial height in \(n\). For the factor
assertion, substitute \(u=T,\ v=T^B\) with a fixed
\(B\) larger than twice the degree, so coefficients
do not collide, and use the elementary bounded-degree
univariate factor-height bound (or Mahler measure).

**An entire factor of \(x\)-degree one costs only
\(O_{P,W,\eta}(n^\eta)\) in an \(x\)-box of width
\(X\ll q_0^{1/3}\).** Write it \(A(k)x+B(k)=0\) in
the actual root coordinate, and take its primitive
integer coefficients. If \(A\) is nonconstant,
\(\gcd(A,B)=1\) over \(\mathbb Q\) by irreducibility
and \(A(k)\) must divide \(B(k)\) and hence the fixed
nonzero integer \(\operatorname{Res}(A,B)\).
The polynomial-height divisor bound and the
degree of \(A\) give the claim. This argument can
read the resultant identity after clearing its
fixed-degree integer coefficients; the standard
Sylvester identity already gives integral ones.
There are no solutions with \(A(k)=0\), since
then \(B(k)=0\) would contradict coprimality.

If \(A=D\ne0\) is constant, write \(x=R(k)/D\)
with \(\gcd(D,\operatorname{coeffs}(R))=1\) and
\(D>0\). A constant graph costs \(O(1)\) since the
true congruence pins \(k\) modulo \(q_0\).
Otherwise put \(d=\deg R\). At actual solutions
\[
 {\cal G}(k)=D^3\{a_0P(R(k)/D)+k\}\equiv0\pmod{D^3q_0}.
\]
The strengthened modulus \(D^3q_0\), not just \(q_0\),
is essential and follows from the *exact* rational
graph equality at the integer root. At any prime
\(p\mid q_0\) outside the fixed leading-coefficient
primes, \({\cal G}\) is primitive modulo \(p\):
if \(p\mid D\), only the unit multiple of \(R^3\)
survives; otherwise composition with the cubic
has degree three times the nonzero effective degree
of \(R\), or the \(k\)-term survives if \(R\) is
constant modulo \(p\). At a bad prime \(p\mid q_0\)
the content loses only a bounded power of \(p\):
compactness applies on \(a_0\in\mathbb Z_p^\times\)
and primitive pairs \((D,R)\) over \(\mathbb Z_p\).
If \(D=0\) at a limit, \(a_0\operatorname{lc}(P)R^3\)
is still nonzero. If \(D\ne0\), composition over
\(\mathbb Q_p\) cannot identically cancel the
separate \(k\)-term, by degrees. All degrees are
bounded and the map is continuous.

Apply the interpolation-of-coefficients root cap
from §3 to \({\cal G}\) of degree at most \(3d\)
at \(p\mid q_0\), including \(p\mid D\). At the
remaining primes dividing \(D\) use directly
\(R(k)\equiv0\bmod D\) and the same cap at degree
\(d\). The possible \(k\)'s thus occupy
\(O_{P,W,\eta}(n^\eta)\) classes of a common pitch
\[
                 J\gg_{P,W}q_0^{1/(3d)}D^{1/d}.
\]
For a fixed such class, substituting \(k=k_*+Jt\)
in \(R(k)/D\) gives a real polynomial in \(t\)
whose leading coefficient has absolute value at
least \(J^d/D\gg_{P,W}q_0^{1/3}\).
A real degree-\(d\) polynomial of leading coefficient
\(b\) lies in an interval of length \(X\) on at most
\(O_d(1+(X/|b|)^{1/d})\) integer inputs: factor its
difference from the interval center over \(\mathbb C\);
at least one factor has small absolute value, so the
real input lies in a union of \(d\) short intervals.
Here \(X\ll q_0^{1/3}\), and the claimed count follows.
No prime or squarefree restriction was used.

Now return to \(4\le a\le41/9-\tau\), and use
\(b=4/3-\zeta,\ \kappa=1/3-2\zeta,\ X=n^b,\ L=n^\kappa\)
with \(\zeta>0\) sufficiently small in \(\tau\).
The same number of root boxes per bin is
\(n^{h+O(\rho+\sigma+\xi)}\), \(h=\max(0,a-3-b)\).
Vertical factors cost \(n^\eta\) per box by the
true-root pitch; linear-in-\(x\) factors now have
the same bound just proved. Components of
\(x\)-degree at least three cost \(n^\eta L^{1/3}\);
components of \(k\)-degree at least thirteen
cost \(n^\eta X^{1/13}\).
The remaining factors have \(d_x=2,\ d_k\le12\).
The resultant degree bound \(D\le38\) from §3 pins
\(k\) to \(O(n^\eta)\) classes of pitch
\(S\gg_{P,W}q_0^{1/38}\). On each class make the
integer affine substitution \(k=k_*+Sj\), and
apply the *same* unequal-box curve bound with
index length \(O(1+L/S)\), not the original \(L\).
Absolute irreducibility is preserved and the
\(x\)-degree remains two, giving per-box cost
\[
                    n^{O(\eta)}(1+L/q_0^{1/38})^{1/2}.
\]
Nonabsolute factors still cost only \(O_W(1)\).

At the limiting \(b=4/3,\ \kappa=1/3,\ a=41/9\),
the three nontrivial exponents after multiplication
by the root-box loss are
\[
 2/9+1/9,\qquad
 2/9+4/39,\qquad
 2/9+(1/3-41/(9\cdot38))/2.
\]
The first equals \(1/3\), and the other two are
strictly less than \(1/3\). The exponents increase
with \(a\) when \(h>0\) and are safely below the
budget when \(h=0\). The fixed \(\tau\) restores
a strict margin in the first; choose \(\zeta\) and
the remaining analytic/divisor losses still smaller.
This proves the stated improvement. The case
\(a<4\) was handled already.

## 6. Subdividing the phase arc: endpoint \(33/7\)

One can improve the uniform bound further to
\(q_0\le n^{33/7-\tau}\) for each fixed small
\(\tau>0\). The improvement comes from a finer
real error, not from a stronger congruence. We
count **all** phase subarcs and charge their
number explicitly.

We can assume \(9/2\le a=\log_n q_0\le33/7-\tau\),
since the other values are already covered.
Choose a small \(\zeta>0\) relative to \(\tau\) and
take
\[
 \nu=(3a-13)/4+4\zeta,\quad
 b=(4+\nu)/3-\zeta,\quad \kappa=b-1-\zeta.
\]
Partition the original arc into \(O(n^\nu)\) arcs
of half-width \(O(n^{-4-\nu+\xi})\). For each
subarc use exactly the same rational approximants
and the same congruence in (3), but its own real
center. The new error in (4) is bounded by
\(n^{a-3-\nu+O(\xi+\rho+\sigma)}\).
The chosen \(b\) is larger than \(a-3-\nu\)
by a fixed positive margin in \(\zeta\), and
\(1+\kappa<b\). Consequently an index bin
of length \(L=n^\kappa\) within a subarc requires
only \(O_P(1)\) physical boxes of width \(X=n^b\).
The total index range in each subarc remains
\(O(n^{1+\rho})\), independently of the center.

Apply the weighted determinant in §2 with the
**subarc** width: one can select a fixed \(W\)
uniformly throughout this \(a\)-range since
\(3b<4+\nu\) by a fixed margin. We also have
\(b<a/3\) with a fixed margin (at the limiting
\(a=33/7\), \(b=10/7<11/7\)), so all vertical
and linear-in-\(x\) factors still have the small
counts in §5. Components of \(x\)-degree at
least three cost \(n^\eta L^{1/3}\).
Components of \(k\)-degree at least eleven cost
\(n^\eta X^{1/11}\). The remaining factors have
\(x\)-degree two and \(k\)-degree at most ten,
and their resultant degree is at most \(32\).
Upon restricting to its classes of pitch at
least \(c_{P,W}q_0^{1/32}\), the unequal-box
bound gives the cost \(n^{O(\eta)}
(1+L/q_0^{1/32})^{1/2}\).

Multiplying by all \(O(n^\nu)\) subarcs and
\(O(n^{1+\rho}/L)\) index bins, the exponents
apart from the vanishingly small losses are
\[
 1+\nu-\kappa,\qquad
 1+\nu-2\kappa/3,\qquad
 1+\nu+b/11-\kappa,\qquad
 1+\nu-\kappa/2-a/64 .
\]
For the last expression, the optional \(1\) in
the class count is absorbed by \(1+\nu-\kappa\).
At \(\zeta=0\) these expressions increase with
\(a\) over the stated range. At the limiting
endpoint \(a=33/7\) the values are
\(\nu=2/7,b=10/7,\kappa=3/7\). Only the second
exponent equals one; the fourth, which is closest
among the other three, saves \(1/448\). Taking
\(a\le33/7-\tau\) supplies the strict margin in
the second, and all sufficiently small losses
preserve it. Thus the original full arc contains
only \(O_{P,\tau}(n^{1-c(\tau)})\) actual roots.
No uniformity or lower occupancy in any individual
subarc was assumed.

## 7. Unbalanced physical boxes: every power gap in \(q_0\) is excluded

In fact (2) holds for \(q_0\le n^{5-\tau}\), for
every fixed small \(\tau>0\) and small enough other
losses. This stronger argument does **not** need
the extra phase subdivision in §6. The integer
congruence itself suffices once the physical
\(k\)-boxes are permitted to be much longer.

It is enough to treat \(4.6\le a=\log_n q_0\le5-\tau\).
Put \(w=5-a\), \(b=4/3-w/6,\ \kappa=1-w\),
\(X=n^b,\ L=n^\kappa\).
Use the same monomial set \(i+3j\le W\) in each
translated physical box. The congruence column
replacement proves divisibility by \(q_0^{S_j}\).
The unmodified box instead bounds the determinant
by \(O_W(X^{S_i}L^{S_j})\); no second column
replacement is needed here. Since
\[
 3b+\kappa=5-\tfrac32 w < a ,
\]
take \(W\) large in the fixed margin \(w\ge\tau\)
to force the determinant to vanish. This is the
stronger box-geometry variant of §2.

In each \(k\)-bin the physical roots occupy an
interval of length \(O_P(n^{1+\rho+2\sigma}L+E)\)
by (4). These two terms both have nominal scale
\(n^{2-w}\), so the number of \(x\)-boxes per
\(k\)-bin is \(n^{h+O(\rho+\sigma+\xi)}\) with
\(h=2/3-5w/6\).
There are \(O(n^{1+\rho}/L)\) index bins.
We have \(b<a/3\), so vertical and linear-in-\(x\)
factors are negligible by §5. Factors with
\(x\)-degree at least three cost \(n^\eta L^{1/3}\).
Factors with \(k\)-degree at least five cost
\(n^\eta X^{1/5}\). For the remaining factors
\(d_x=2,d_k\le4\) and the resultant degree is
at most \(14\). Their genuine \(k\)-progressions
of pitch \(\gg q_0^{1/14}\) let us apply the
unequal-box bound to obtain per-box cost
\(n^{O(\eta)}(1+L/q_0^{1/14})^{1/2}\).

Relative to the available per-box exponent
\(\kappa-h=1/3-w/6\), the margins for the
three estimates are respectively
\[
       w/6,\qquad (1-2w)/15,\qquad (1+25w)/84.
\]
All are positive since \(\tau\le w\le0.4\).
After adding the number of bins and boxes,
sufficiently small losses prove (2) at the
new endpoint. In particular a surviving
critical carrier has both \(q_0,q_1=n^{5+o(1)}\)
in the limit of vanishing inverse losses.

## 8. A restriction on genuinely balanced local curves

Suppose now \(q_0,q_1=n^{5+O(\beta)}\) for a small
\(\beta\), and the original arc contains
\(n^{1-o(1)}\) actual roots, as required by the
near-maximal carrier. Use \(k\)-side \(L=n^{1+O(\beta)}\)
and root side \(X=n^{4/3-\zeta}\) for a small
fixed \(\zeta\gg\beta\). The congruence-only
weighted determinant again supplies bounded-degree
curves in the \(n^{2/3+O(\zeta+\beta+\xi+\sigma)}\)
physical root boxes. By unequal-box counting,
all factors with any monomial \(x^i k^j\) of
limiting weight \(4i/3+j>4\) cost a fixed power
less than \(n^{1/3}\) per box: the weight gap
is at least \(1/3\), since \(4i+3j\) is integral.
Factors of \(x\)-degree at most two are cut as
in §7 (or the linear-in-\(x\) argument), with
fixed margins. Thus only factors of \(x\)-degree
three whose entire support has \(4i/3+j\le4\)
require a new argument. In the translated box
coordinates their shape is
\[
 A x^3+(B_1k+B_0)x^2+(C_2 k^2+C_1 k+C_0)x
                                  +D_4k^4+\cdots+D_0.
\tag{6}
\]

**All factors linear in \(k\) can also be removed.**
A nonconstant \(k\)-coefficient is handled by the
same exact denominator resultant argument as §5,
interchanging \(x,k\). Otherwise write \(k=R(x)/D\)
with \(D>0\), \(\deg R=3\), primitive
\(\gcd(D,\operatorname{coeffs}(R))=1\),
and write \(\ell=\operatorname{lc}(R)\ne0\).
Use actual unshifted variables, which does not
change this primitive condition or the leading
coefficient. At each hit
\[
             H(x)=D a_0P(x)+R(x)\equiv0\pmod{Dq_0}.
\]
Let \(g=\gcd(q_0,\operatorname{coeffs}(H))\).
At every prime dividing \(D\), \(H\) has unit
content, by primitivity; in particular such a
prime does not divide \(g\). Interpolation and
CRT put the roots into \(O(n^\eta)\) progressions
of pitch \(S\gg(Dq_0/g)^{1/3}\). If \(H\) is
identically zero, then \(D=1,g=q_0\), and the
same assertion holds trivially.

If a box has \(K\ge n^{1/3-\delta_0}\) such hits
for a sufficiently small fixed \(\delta_0>0\),
one progression contains \(\gg n^{-\eta}K\).
The physical \(x\)-span gives \(Dq_0/g\ll
n^{3+O(\delta_0+\eta+\beta)}\). The polynomial
\(k=R(x_*+St)/D\) over its integer parameter
has leading coefficient of absolute value
\(\ge |\ell| S^3/D\gg |\ell|q_0/g\).
The real sublevel estimate in §5 and the
\(k\)-box of length \(n^{1+O(\beta)}\) then
give \(|\ell|q_0/g\ll n^{O(\delta_0+\eta+\beta)}\).

The leading coefficient congruence
\(D a_0\operatorname{lc}(P)+\ell\equiv0\bmod g\)
now produces a rational \(a_*/q_*\) of denominator
at most \(|\operatorname{lc}(P)|D(q_0/g)\),
with reduced error
\[
 |q_*\omega-a_*|
   \ll |\ell|/g+q_*/(q_0q_1)
   \ll n^{-5+O(\delta_0+\eta+\beta)} .
\]
Here \(q_*\ll n^{3+O(\delta_0+\eta+\beta)}\), so
Legendre's continued-fraction test makes it a
convergent. Its next denominator is at least
\(n^{5-O(\delta_0+\eta+\beta)}\) by the consecutive
lower bound, and at most \(q_0\) since \(q_0\)
is itself a later convergent. The arc therefore
has another balanced denominator entered from
an exponent-\(3+o(1)\) predecessor. This is
excluded by the proved global bound (2), for
its allowed small losses, because the same arc
has near-linear total occupancy. The argument
does not assume that near-linear occupancy
holds in any one box. Choose \(\delta_0\) first
small enough for that application, and then
take \(\zeta,\beta,\xi,\sigma,\eta\) sufficiently
small in \(\delta_0\) to sum the per-box power
savings.

**Remaining factors with \(d_k=2,3,4\).**
For any such factor let \(H_1(x)=Q(x,-a_0P(x))\)
in actual coordinates (include the box translations)
and \(g_1=\gcd(q_0,\operatorname{coeffs}(H_1))\).
The degree upper bounds from (6) are respectively
\(7,9,12\). Each actual root satisfies
\(H_1(x)\equiv0\bmod q_0\). Cutting to the genuine
\(x\)-classes of pitch \((q_0/g_1)^{1/\deg H_1}\)
up to fixed constants and subpower multiplicity,
and then applying the same unequal-box estimate
with the shortened \(x\)-side, cuts the branch if
the effective modulus \(q_0/g_1\) exceeds
\(n^{14/3+\gamma},n^{3+\gamma},n^\gamma\),
respectively, for a fixed \(\gamma>0\) and small
box losses. A constant nonzero \(H_1\) either
gives no hits or has effectively trivial modulus.

The high-content alternative is genuine, not
a presumed or automatic cancellation. Away from
the fixed leading-coefficient primes, \(H_1=0\bmod g_1\)
is equivalent to \(Q\) being a multiple of
\(k+a_0P(x)\) modulo \(g_1\), since division by its
unit \(x^3\)-coefficient leaves an \(x\)-degree
at most two remainder. Its terms have distinct
degrees \(i+3j\) after substituting
\(k=-a_0P(x)\), with unit leading coefficients,
so the remainder is zero exactly when its
composition is zero. A fixed leading-coefficient
prime can lose a bounded power by triangular
division; no such loss supplies a new selector
at the power scale. These high-content degree-two
to degree-four factors on the limiting weighted
polygon are the current endpoint obstacle. The
[rational normalization cut](balanced-cubic-rational-normalization-cut.md)
excludes their genus-zero factors, and the subsequent [top-form](balanced-cubic-top-form-cuts.md) and [birational](balanced-cubic-weierstrass-blowup-cut.md) cuts handle all those remaining shapes.

## 9. Scope and honest successor

For the [rank-two fine-grid carrier](fine-grid-cubic-spectral-carriers.md#4-rank-two-unbalanced-carriers-one-small-deck-modulus),
its narrowed arc has the form (1), after discarding
the low roots by their moment bound before extracting
the actual high-value progression. Combined with the
[no-skip result](real-cubic-bohr-rational-gap.md),
the remaining critical carriers have a consecutive
pair with **both** \(q_0,q_1=n^{5+o(1)}\) in the
limit of small fixed inverse losses. Even there, a
locally populous curve must have the explicit support
in (6), degree at least two in \(k\), and large
resultant content as specified above.

Treat this remaining algebraic shape, not a
generic bounded-degree curve. Using both convergent
index coordinates without a new equation is
tautological: \(q_1k_0-q_0k_1=\pm P(x)\).
A legitimate successor is a uniform count on
near-congruence-proportional factors (6), or
an independent arithmetic restriction on actual
cubic differences in a critical lifted strip.
Neither the proof nor the existence of a generic
efficient spectral carrier follows from these
model exclusions. The unrestricted \(n^5M^\eta\)
target has not been proved.
