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

## 6. Scope and honest successor

For the [rank-two fine-grid carrier](fine-grid-cubic-spectral-carriers.md#4-rank-two-unbalanced-carriers-one-small-deck-modulus),
its narrowed arc has the form (1) after discarding
the low roots by the moment bound before extracting
the actual high-value progression. Thus (2) excludes
a broad class of possible balanced \(q_1\) denominators
while using both the exact modular condition and the
separate small real error on each actual input.
Combined with the [no-skip result](real-cubic-bohr-rational-gap.md),
the remaining critical carriers have a consecutive
pair with \(q_1=n^{5\pm o(1)}\) and large predecessor
\(q_0>n^{41/9-\tau}\), in the limit of small
fixed inverse losses.

For such denominators the number of physical boxes
per \(k\)-bin becomes too costly using the present
resultant-degree versus unequal-box estimates.
A low-degree selector depending only on the CRT
local data has not been proved. Possible successors
are a simultaneous adjacent-convergent determinant
using both index coordinates, or a true arithmetic
restriction on dense exact cubic differences in a
critical lifted strip. A statement about local squares
or generic degree-three congruence alone should not
be mistaken for the needed distribution of actual
cubic chords.
