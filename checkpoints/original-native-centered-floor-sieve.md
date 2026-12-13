# Fixed-power partial-table sieve, including genuine floor carries

**Proved power saving for a family of interactions, not a power
saving for the unrestricted eighth moment.** We strengthen the
[partial interaction sieve](original-native-partial-interaction-sieve.md)
in two ways. A **second moment** of many centered image tests,
rather than one small product image, upgrades the sheet saving to
a fixed power. It also works when there are finitely many genuine
integer carries, including reduced products. The same random
perturbations are used in both tests of an off-diagonal pair.

## 1. The theorem

Work in a [proper native chart](original-native-balanced-score-atlas.md)
of side \(h\) with genuine integer roots \(|x_{ij}|\le h^C\) in
a monotone comparable shell, at most one per cell, and
\[
 f(x_{ij})\equiv c+\alpha i+\beta j\pmod p
\]
at the occupied cells. Here \(f\) is a fixed integral cubic,
\(p>h\) is prime, the reduction has degree three, \(\alpha\ne0\),
and distinct cells have distinct score residues. For a fixed
\(r\ge0\) there is \(\eta_r>0\) such that at most
\[
                         O_{r,C,f}(h^{2-\eta_r})                    \tag{1}
\]
actual cells can simultaneously satisfy
\[
 f(x_{ij})=A_i+B_j+P_0(i,j)+
        \sum_{\nu=1}^r w_\nu
        \left\lfloor P_\nu(i,j)+u_{\nu i}+v_{\nu j}\right\rfloor.  \tag{2}
\]
All coefficients, weights and offsets are arbitrary **real**
numbers. Each polynomial has total degree at most three. The
counted graph need not be a full product and can have arbitrary
holes. For \(r=0\), **every \(\eta_0<1/14\)** is admissible (constants
may also depend on this fixed choice). The proof
also works with \(r\) fixed but the exponent is not claimed
uniform in \(r\).

As before the result applies to the integer lifts \(y_{ij}\) by
restoring the affine terms. In particular the reduced product
\([ij]_m=ij-m\lfloor ij/m\rfloor\) with **any** positive
integer modulus \(m\) is covered; no assumption on the size of
\(m\), on its primality, or on the coprimality of \(m,p\) is
needed. So are finite weighted sums of such terms at different
moduli. Given a profile of this form (without the outside
offsets), for each fixed first corner there are at most
\(O(h^{2-\eta_r})\) occupied ordered rectangles whose mixed lift
equals that of the profile. Indeed on the opposite cells the
difference from the profile is an additive row and column
offset read from the other three corners. The profile can even
be chosen separately for each first corner. This is **not**
a supply theorem for these profiles.

## 2. Centered images

Write \(H\) for \(h\) in estimates below. For an integer clearing
factor \(L\) of polynomial height and a good split prime
\(q\equiv1\bmod3\), set
\[
  S_q=L f(\mathbb F_q),\quad
  w_q(z)=1_{z\bmod q\in S_q}-|S_q|/q,\quad
  W(z)=\sum_q \nu(q)w_q(z)
\]
with probability weights \(\nu\) on a specified prime bank.
As in §3 of the [preceding proof](original-native-partial-interaction-sieve.md),
exclude primes dividing \(L\) or the leading coefficient and take
\(q\) large; then \(|S_q|\le3q/4\). Thus
\[
 |W|\le1,\qquad W(L f(x))^2\ge 1/16.
\]
For **different** primes \(q,q'\) the product \(w_q w_{q'}\)
on residues modulo \(m=qq'\) has normalized Fourier coefficients
supported on units, with squared sum at most one. Both claims
follow directly by CRT and Parseval. The diagonal in an average
of \(W^2\) costs at most \(\max_q\nu(q)\).

## 3. Power version without floors

Let the hit density be \(\rho\ge H^{-\eta_0}\). If the
interaction is separable the common-column divisor argument of
the preceding proof gives \(H^{3/2+o(1)}\) hits. Otherwise
rationalize and keep rows \(I\) of degree at least \(\rho H/2\)
as in §2 there. The cleared matrix on \(I\times[H]\) reads
\[
              z_{ij}=A_i+B_j+\Psi(i,j)
\]
with integer data of polynomial height and nonzero mixed part,
equal to \(L f(x_{ij})\) on at least \(\rho H^2/2\) true cells.
Normalize both shores by \(H\). Choose weights proportional to
\((\log q)/q\) for good split primes in
\([H^{3/10},H^{39/100}]\), also excluding divisors of nonzero
mixed coefficients. Their normalizer is \(\asymp\log H\)
by the prime number theorem in this fixed progression and the
polynomial height. Define
\[
 \Pi(m)=H^{-2}\#\{i,i'\in I:i\equiv i',\ A_i\equiv A_{i'}
                                      \pmod m\}.
\]
The centered second moment on this matrix is at least
\(\rho/32\). The diagonal is \(O(H^{-3/10})\); by Cauchy in
the unit frequencies and (8) in the preceding proof, each
off-diagonal is at most \(O(\sqrt{m\Pi(m)})\). In particular
\[
       \mathbb E_{q,q'} 1_{q\ne q'}\,qq'\Pi(qq')\gg\rho^2.        \tag{3}
\]
The self-pairs \(i=i'\) cost at most \(H^{-22/100}=o(\rho^2)\). For every
other pair let \(B_{ii'}\) be the sum of \(\log q\) over
allowed primes dividing both differences. Its expected multiplier
in (3) is at most
\(O((B_{ii'}/\log H)^2)\le O(B_{ii'}/\log H)\), since
\(0<|i-i'|<H\). Thus the characteristic-set input holds with
a **polynomial** parameter:
\[
   H^{-2}\sum_{i\ne i'\in I} B_{ii'}\ge\sigma\log H,\qquad
                          \sigma=c_1\rho^2.                       \tag{4}
\]

Here are the size checks for the larger degree. In §5 there
take \(k=\lceil C_2\sigma^{-2}\rceil\ll H^{4\eta_0}\) samples;
\(4k<H^{3/10}\), so the same coverage and pigeonhole proof
applies. There are at least \(\sigma H/4\) rich rows on a
nonzero polynomial of degree \(O(\rho^{-2})\) and log-height
\(O(\rho^{-2}\log H)\). Some true column has
\(\gg\rho^3 H\) distinct hits on its pullback.
Put \(D=C_4(1+\rho^{-2})\) with a sufficiently large fixed
constant. The pullback has degree at most \(D\) and log-height
\(O(D\log H)\). Its primitive rational factors have log-height
\(O(D^3\log H)\): substitute \(U=z,X=z^{D+1}\), bound roots
by one plus the height and use the elementary symmetric
functions in degree \(O(D^2)\). Nonzero derivatives at the
integer points have the same log-height bound. Use all
primes \(l\asymp H^{1/2+\theta}\) for fixed
\(0<\theta<1/2-7\eta_0\). Each nonsingular integer point on a
factor is smooth modulo a \(1-o(1)\) proportion of these primes:
one nonzero derivative excludes only \(O(D^3)\) such primes,
and \(6\eta_0<1/2\). At a fixed prime a factor of degree
\(D_i\) and \(X\)-degree at least two has at most \(D_i l\)
classes. The smooth classes cost \(O_{C,\theta}(D_i)\) points
each by §6 there: take a fixed \(s\) with
\((1/2+\theta)s(2s-1)>s(s-1)+Cs\). Average this bound over
the primes rather than summing over a list. Singular points
cost \(O(D_i^2)\) and linear factors in \(X\) cost \(O(D_i)\)
genuine hits by the native-prime rational-map veto applied
with the individual factor degree. Vertical factors use distinct
row indices. Summing with \(\sum D_i^2\le D^2\) gives
\[
        O_{C,\theta}(D^2 H^{1/2+\theta})=o(\rho^3 H),
\]
a contradiction. This proves the floor-free assertion.

## 4. Normalization for the induction

Put \(X=\rho^{-1}\log H\). In a step with a fixed number of
floors, a quantity \(X^{O(1)}\) has constants depending only
on the fixed data and the number of floors. We shall take the
starting power in the density hypothesis sufficiently small.

Remove pure terms into the row and column offsets, also inside
each floor. The latter removal uses
\[
 \lfloor P+u_i+v_j\rfloor
   =\lfloor P\rfloor+\lfloor u_i\rfloor+\lfloor v_j\rfloor
                     +e_{ij},\qquad e_{ij}\in\{0,1,2\}.
\]
Partition by the \(r\) errors, losing at most \(3^r\) in
density, and absorb their fixed values. Subtract integer
parts of the mixed coefficients of each inner polynomial
into the outside polynomial. The remaining inner coefficients
are in \([0,1)\).

On this hit graph the integral features are \(ij,i^2j,ij^2\)
and the \(r\) floor values, all \(O(H^3)\). The exterior
coefficients, initially real, can be taken rational of polynomial
height. Indeed take a spanning forest and impose the alternating
cycle equations for the nontree edges. Each equation on the
\(3+r\) coefficients has integer entries of polynomial height
and is consistent by the given representation. Solve a maximal
independent subsystem with free variables zero; by fixed-size
determinants all coefficients have polynomial height and common
denominator. Gauge the row and column offsets along the forest;
the cycle equations ensure every hit is still exact. If any
floor coefficient disappears, simply invoke induction. Otherwise
after clearing the denominator the integral matrix
\[
 z_{ij}=A_i+B_j+P_0(i,j)+\sum_{\nu=1}^r
                       b_\nu\lfloor P_\nu(i,j)\rfloor             \tag{5}
\]
equals \(L f(x_{ij})\) on all retained hits. Here all \(b_\nu\)
are nonzero integers, and \(P_0\), but **not necessarily** the
\(P_\nu\) for \(\nu>0\), has integer coefficients. In what
follows \(\rho\) denotes the retained density.

## 5. A smooth carry probe and a real polynomial inverse

Take uniform good split primes \(q\in[X^5,2X^5]\), excluding
also the divisors of all \(b_\nu\). There are
\(\gg X^5/\log X\) choices: only \(O_{C,f,r}(\log H)\)
primes were removed. In (5) replace every inner argument by
\(P_\nu(i,j)+U_\nu\), where the \(U_\nu\) are independent
with a fixed smooth symmetric density supported in
\((-1/4,1/4)\). Write \(z_{ij}(U)\) for this integer.
At every true cell all floors stay unchanged with probability
at least \(2^{-r}\), including at integer boundaries.
Hence
\[
       \mathbb E_{i,j,U} W(z_{ij}(U))^2\ge 2^{-r}\rho/16.           \tag{6}
\]
The same \(U\) is used for both primes in the square. The
diagonal is negligible. Applying the off-diagonal Fourier
statement to one pair \(q\ne q'\) gives \(m=qq'\), a unit
\(\xi\bmod m\), and
\[
       \left|\mathbb E_{i,j,U} e_m(\xi z_{ij}(U))\right|
             \gg_r \rho/\sqrt m\ \ge X^{-O(1)}.                   \tag{7}
\]

Let \(v_\nu=\{\xi b_\nu/m\}\in(0,1)\). The function
\[
       e(-v t)\,\mathbb E_U e(v\lfloor t+U\rfloor)
\]
is smooth and 1-periodic with uniformly bounded first two
derivatives for \(0\le v\le1\), by convolution with the fixed
density and quasi-periodicity. Its Fourier series has bounded
absolute sum and tail \(O(1/K)\) outside \([-K,K]\).
Use independence in (7) and truncate at \(K=X^{O(1)}\)
large enough to lose at most half of (7). Some integer
frequencies \(|k_\nu|\le K\) give
\[
 \left|\mathbb E_{i,j} z_i z'_j e(P(i,j))\right|
  \ge X^{-O(1)},\qquad
 P=\frac{\xi}{m}P_0+\sum_{\nu=1}^r(v_\nu+k_\nu)P_\nu,              \tag{8}
\]
where \(z_i,z'_j\) are the row and column unit phases.
Two applications of Cauchy give the same type of lower bound
for the ordinary exponential mean on \([H]^4\) of
\(P(i,j)-P(i',j)-P(i,j')+P(i',j')\).
Every mixed coefficient of \(P\) occurs unchanged in this
four-variable polynomial.

Use [Tao, multidimensional inverse Weyl estimate,
Proposition 8](https://terrytao.wordpress.com/2015/08/06/equidistribution-for-multidimensional-polynomial-phases/).
The four intervals have length \(H\), degrees are fixed, and the
mean is at least \(X^{-O(1)}\). The short-interval alternative
is impossible if \(X\) is a sufficiently small power of \(H\).
We obtain a common integer \(1\le B\le X^{O(1)}\) with
\[
         \|B [i^a j^b]P\|\le X^{O(1)}H^{-a-b}
                        \quad (a,b\ge1).                          \tag{9}
\]
In this display the brackets extract a coefficient, and
\(\|\cdot\|\) is distance to the nearest integer.

## 6. Eliminate a floor exactly

Multiply (9) by \(m\), and subtract \(B\xi P_0\), which
has integral coefficients. There are **nonzero integers**
\(t_\nu=B m(v_\nu+k_\nu)\), bounded by \(X^{O(1)}\),
and a mixed integral polynomial \(J\) of degree at most three
with
\[
       \left|\sum_\nu t_\nu P_\nu(i,j)-J(i,j)\right|
                                      \le X^{O(1)}
                        \quad\text{throughout }[H]^2.
\]
All inner polynomials have only mixed terms by §4. In particular
the integer
\[
          \sum_\nu t_\nu\lfloor P_\nu(i,j)\rfloor-J(i,j)
\]
has at most \(X^{O(1)}\) possible values. Retain the most
frequent value **on the true cells**. Solve this exact equality
for one floor with its nonzero coefficient and substitute in
(5). The remaining cells really satisfy a model with one fewer
floor, not just a congruence or an approximate equation.
Their density is at least \(X^{-O(1)}\).

For clarity on the quantifiers, if the previous case has exponent
\(\eta_{r-1}>0\), take \(\eta_r>0\) so small that
\(\rho\ge H^{-\eta_r}\), after the bounded partition loss, gives
both the exclusion of the short-interval alternative and new
density greater than \(H^{-\eta_{r-1}/2}\) for large \(H\).
This contradicts the previous case. The proof is by induction
from §3 and entails no varying-degree Weyl claim.

## Consequence and boundary

The same assertion covers any fixed expression built from real
total-cubic polynomials, arbitrary row and column terms, real
linear combinations and a fixed finite number of floors.
Indeed at an outer floor write the coefficients of the
inner *integer* floors as integers plus fractional parts;
the integers pass through and the remaining fractions multiply
inner floors differing from their arguments by less than one.
Replacing them by those arguments changes the outer floor by a
bounded integer. Partition by these finitely many errors and
iterate. This does not cover multiplication of two variable
floor outputs or a growing number of layers.

Thus polynomially many profiles per anchor, up to
\(h^{\eta_r/2}\), still miss all but \(O(h^{-\eta_r/2})\)
of the \(h^4\) potential rectangles. This statement is about
density relative to the full table, **not** the weighted
excess. One must still show that the high integer mixed-lag
energy transfers to a forbidden dense pattern or control it
without such a transfer. No such implication is assumed.
