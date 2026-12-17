# Removing progression content from the short-trade moment quotient

17 December 2026 UTC. **A necessary condition on a large row,
not a proof of S01.** The [earlier absolute Smith bound](polylog-friable-energy-profile-moment-rank.md#5-a-simultaneous-product-bound-for-the-large-primes)
charges a common progression step once per degree. Here a single
substock, selected using only the integers and not their prime
labels, works simultaneously for every degree and trade length in
the stated range. On this stock the logarithmic cost of the
large-prime part of the \(s\)-th factor from the top is at most a
constant times the **record-sum entropy per input**.

## 1. Relative factors and a universal substock

Let \(x_i\) be distinct integers in \([0,h)\), \(N\ge h^\mu\),
\(L=\log h\), with \(0<2\kappa<\mu\le1\). Fix \(A>1\).
Write \(\nu_d(x)=(x,\ldots,x^d)\). On a substock \(B\) put
\[
 \begin{split}
 \mathcal L_d(B)&=\langle\nu_d(x_i)-\nu_d(x_j):i,j\in B\rangle_{\mathbb Z},\\
 \Gamma_{d,s}(B)&=\left\langle\sum_{i\in B}c_i\nu_d(x_i):
 \ c_i\in\mathbb Z,\ \sum c_i=0,\ \sum c_i v_i=0,\
                              \sum |c_i|\le2s\right\rangle_{\mathbb Z}.
 \end{split}
\]
The records \(v_i\) can be arbitrary integer vectors. Let \(T_s\)
be the number of different sums of \(s\) records from \(B\), with
repetitions allowed. For \(1\le s\le d\) let \(g_s\) be the \(s\)-th
**largest** invariant factor of \(\mathcal L_d(B)/\Gamma_{d,s}(B)\).
Use \(d\) factors, pad with ones, and treat a free direction as zero
at the large end of the divisibility list. Thus \(g_s=0\) means
there are at least \(s\) free directions. Write \(g_{s,>}\) for
the part on primes \(q>L^C\).

For sufficiently large \(C=C(A,\kappa)\) and all sufficiently
large \(h\) there is one \(B\), \(|B|\ge Nh^{-\kappa}\), for which
the following holds simultaneously. For all \(1\le s\le d\le L^A\)
and all choices of records with \(\log(2T_s)/s\le\kappa L/4\),
\[
   \boxed{\quad g_s\ne0,\qquad
          \log g_{s,>}\le \frac{2}{\kappa s}\log(2T_s).\quad}    \tag{1}
\]
One may also enlarge the denominator lattice by allowing longer
zero-profile trades in \(B\); this only takes a further quotient.
The statement is relative to \(\mathcal L_d(B)\), not to all of
\(\mathbb Z^d\) in the original coordinates.

To choose \(B\), maximize the number of inputs in one residue class
modulo \(G\), times \(G^\kappa\), over integers \(1\le G\le h\)
and all classes. Take that entire class, writing \(x_i=a+G z_i\)
there. Comparison to \(G=1\) gives the size claim. For every
integer \(Q\ge1\) and every class \(b\) we have
\[
        \Pr_{i\in B}[z_i\equiv b\bmod Q]
                  \le \min(Q,h)^{-\kappa}.                   \tag{2}
\]
When \(GQ\le h\) this is maximality applied to \(GQ\).
Otherwise a class contains at most one point, and
\(|B|\ge h^{\mu-\kappa}>h^\kappa\). The spread of the \(z_i\)
is less than \(h/G\).

Both lattices transform by the **same** invertible rational linear
map in passing from \(z\) to \(x=a+Gz\): constants disappear on
zero-count vectors and the triangular diagonal is \(G,\ldots,G^d\).
Their quotient is unchanged, even at primes dividing \(G\).
For \(q>L^C\), (2) gives more than \(d\) distinct \(z_i\) modulo
\(q\), so \(\mathcal L_d(B)\) in the \(z\) coordinates is the
full lattice locally at \(q\) by the Vandermonde determinant.
In particular the large-prime factors in (1) can equally be read
from the ordinary Smith list of the **normalized** trade rows.

## 2. The product over large primes

Take any product \(Q=\prod_{q\mid Q}q^{e_q}\) on primes \(q>L^C\)
dividing \(g_s\), with arbitrary finite exponents allowed if
\(g_s=0\). It suffices to consider \(Q\le h\), or a product that
first reaches \(h\) upon adjoining its last full prime power. Indeed,
in the latter case there are at most \(1+L/(C\log L)\) distinct
primes; the same bound holds in the former.

For each such prime the Smith form supplies \(s\) polynomials
\(P_{q,j}\) of degree at most \(d\), constant term zero, with
integer coefficients whose rows are independent modulo \(q\).
Their evaluations on every trade sum to zero modulo \(q^{e_q}\).
This follows by taking the \(s\) coefficient directions for the
last \(s\) Smith positions in the normalized coordinates. Define
on \(s\) ordered inputs the map with coordinates
\[
       F_{q,j}(Z_1,\ldots,Z_s)=\sum_{\ell=1}^s P_{q,j}(Z_\ell).
\]
Within each fixed record-sum cell the output of \(F_q\) is
constant modulo \(q^{e_q}\), since two tuples in that cell
differ by a trade of length at most \(s\) on either side.

The Jacobian determinant is nonzero as a polynomial modulo \(q\):
the derivatives remain independent since \(q>d\); row reduction
to distinct leading degrees gives different leading permutation
monomials. Its degree is at most \(s(d-1)\). For independent
uniform samples from \(B\), the probability of a zero modulo \(q\)
is at most \(s(d-1)\min(q,h)^{-\kappa}\) by (2) and the polynomial
zero count with a maximum atom (induct on variables by first
testing the leading coefficient). Take \(C\kappa>2A+4\).
A union bound over the indicated primes leaves at least half
the ordered tuples regular at **every** prime being tested.

In a fixed cell the regular tuples occupy at most \((d+1)^s\)
residue vectors modulo \(q\) by the
[regular-fibre argument](polylog-friable-energy-profile-moment-rank.md#1-a-field-independent-bound).
Briefly, perturb the \(j\)-th equation by \(t Z_j^{d+1}\).
Each regular root lifts uniquely over formal power series by
its invertible Jacobian. Over the Laurent series field every
monomial reduces, by decreasing total degree, to a combination
of monomials with individual exponents at most \(d\).
Evaluations at distinct lifted roots are independent by polynomial
interpolation. Each original regular residue vector also has at
most one lift modulo \(q^{e_q}\) for the prescribed original
output, by solving successively with the same invertible Jacobian.

Consequently CRT and (2) give
\[
     \tfrac12\ \le\
       T_s(d+1)^{s\omega(Q)}\min(Q,h)^{-\kappa s}.             \tag{3}
\]
For \(Q\le h\), \(\omega(Q)\log(d+1)\le(\kappa/2)\log Q\)
by the choice of \(C\), for large \(h\). In the first-crossing
case this term is at most \((\kappa/2)L\), using the prime count
above. Thus a crossing contradicts \(\log(2T_s)/s\le\kappa L/4\).
This also rules out \(g_s=0\), when even one arbitrarily large
prime could be used. Taking the full remaining product proves (1).

## 3. On the actual private sum row

Use the [near-midpoint row](polylog-friable-energy-midpoint-filter.md#1-localize-all-cells-before-private-pruning)
with \(N\ge h^\mu\) for fixed \(\mu>0\). Take either one or both
prime-exponent records of \(x_i,y_i=h-x_i\), at the actual
cutoff \(O(L^{3/2})\). The same \(B\) works for both choices.
Each of the \(O(L^{3/2}/\log L)\) prime coordinates has at most
\(1+O(sL)\) possible sums. Hence
\[
                  \log T_s\ll_A L^{3/2}.
\]
For any fixed \(\eta>0\), uniformly for \(L^{1/2+\eta}\le s\le
d\le L^A\), (1) yields
\[
                    \log g_{s,>}\ll L^{3/2}/s=o(L).           \tag{4}
\]
In particular there is no large prime at all in that position
once \(s\gg L^{3/2}/\log L\) with a sufficiently large constant.
A smaller length may give a stronger rank bound alone, as in the
[original trade theorem](polylog-friable-energy-profile-moment-rank.md#2-consequence-on-the-genuine-smooth-row).

There is also a simultaneous volume consequence. Fix a single
trade cutoff \(S\le d\) and form the quotient with that cutoff.
For every \(s_0=\lceil L^{1/2+\eta}\rceil\le j\le S\), its
\(j\)-th factor from the top divides the corresponding factor
for cutoff \(j\). This follows prime by prime from the surjection
and the number of cyclic factors of each minimum prime-power
order. Positions below \(S\) divide the factor in position \(S\).
Thus the log of the product of all large-prime parts **after the
first \(s_0-1\) positions** is
\[
                \ll L^{3/2}\big(1+\log(S/s_0)+d/S\big).       \tag{5}
\]
For \(S=d\) this is \(O_A(L^{3/2}\log L)\), not \(d\) times
the worst individual estimate.

This still does not supply the
[reverse relation](polylog-friable-energy-profile-moment-rank.md#6-the-missing-reverse-statement).
The largest \(s_0-1\) factors can include free directions; the
small primes have not been charged in (1). Even a membership
test in the trade lattice would not control the integer lengths
of the corrections needed to cancel a specified moment vector.

[Exact replay](../experiments/polylog_friable_relative_smith.py)
tests the common progression change, relative indices, residue
caps, regular prime-power fibres and the product bound on finite
examples. It is not a verification of the asymptotic theorem.

## 4. A joint bound for the capped volume

The same substock admits a stronger bound than (5). Increase
\(C\) so that \(C\kappa>3A+6\). Fix **one** trade cutoff
\(1\le S\le d\le L^A\), and in this section use the decreasing
list \(g_1,\ldots,g_d\) for
\(\mathcal L_d(B)/\Gamma_{d,S}(B)\). Define
\[
 b_j=\begin{cases}
       \min(L,\log g_{j,>})&g_j\ne0,\\
       L&g_j=0.
     \end{cases}
\]
Then, without a smallness assumption on \(T_t\),
\[
       \boxed{\quad \sum_{j=1}^t b_j
          \le \frac{2}{\kappa}\log(2T_t)
             \qquad (1\le t\le S).\quad}                        \tag{6}
\]
This also treats the free positions, **at the cap only**.
It is not a bound on the order of a free group, or on the
uncapped order of an arbitrarily large cyclic factor.

### Choosing a common finite list of primes

Fix \(t\). The large-prime powers in the first \(t\) positions
are nested prime by prime. It is possible to retain finite
exponents \(e_{q,1}\ge\cdots\ge e_{q,t}\ge0\), no larger than
the corresponding valuations (infinite at a free position), with
\[
 Q_j=\prod_q q^{e_{q,j}},\qquad \log\min(Q_j,h)=b_j,\qquad
 \#\{q: e_{q,1}>0\}\le 1+2L/(C\log L).
\]
If no position reaches the cap, keep the whole first product
and all the others. Otherwise let \(i\) be the **last** capped
position among these \(t\). Keep all powers from the uncapped
suffix, starting with \(i+1\) if it exists. At position \(i\)
extend the product at \(i+1\) (or start at one) until it first
reaches \(h\), adjoining the extra powers one prime at a time.
At a free position one may add a single sufficiently large
power of any permitted prime. Carry those exponents unchanged
to every earlier position. This gives the assertion, since each
new prime exceeds \(L^C\). In particular,
\[
        \omega(Q_j)\log(d+1)\le (\kappa/2)b_j                 \tag{7}
\]
for large \(h\), using the actual size of \(Q_j\) in the
uncapped case and the displayed prime count otherwise.

### Triangular lifting with unequal precisions

For each retained prime let \(r_q\) be its last positive position.
Choose the first \(r_q\) Smith coefficient directions in decreasing
order as in §2. We obtain polynomials \(P_{q,j}\), independent
modulo \(q\), with output
\[
           \sum_{l=1}^t P_{q,j}(z_l)
              \quad\bmod q^{e_{q,j}}\quad (1\le j\le r_q)
\]
fixed by the sum of the \(t\) records. This uses \(t\le S\),
not an assumption about generation by trades of smaller length.

Require every leading \(j\)-by-\(j\) minor of the Jacobian, using
the **first** \(j\) polynomial rows and **first** \(j\) variables,
to be nonzero modulo \(q\) for each \(1\le j\le r_q\).
Each determinant is nonzero as a polynomial by the argument in §2.
The total exception probability for uniform independent inputs is
\(O((1+L)d^3L^{-C\kappa})=o(1)\) by (2). Denote this regular
event by \(\mathcal G\).

In a fixed record-sum cell, expose \(z_t,z_{t-1},\ldots,z_1\)
in that order. At step \(j\) the actual later inputs are already
known. For each prime with \(r_q=j\), guess the residue vector
of the first \(j\) inputs modulo \(q\). After subtracting the
known later inputs from the first \(j\) outputs, the regular
fibre bound gives at most \((d+1)^j\) options. For \(r_q>j\)
the residues have already been guessed. For every \(r_q\ge j\)
the first \(j\) output equations still hold to the common precision
\(q^{e_{q,j}}\). By the leading Jacobian condition, each retained
residue vector for these inputs lifts in **at most one way** to
that precision. Thus in each branch the current \(z_j\) lies in
one class modulo \(Q_j\).

The cost of the branch is at most \(\exp(-\kappa b_j)\) for
the current input by (2). More explicitly, use a backward tree of
counts: for each fixed later tuple and previously guessed residues,
sum over the new guesses, then over the at most
\(|B|\exp(-\kappa b_j)\) choices of the current input, then bound
the number of compatible earlier inputs recursively. There is no
use of the marginal cap *conditioned on* belonging to a cell.
Each prime incurs the residue-guess cost only **once**, not at
every step where it is still present. Consequently
\[
 \Pr(\mathcal G\ \text{and this cell})
      \le (d+1)^{\sum_q r_q}\exp(-\kappa\textstyle\sum_{j\le t} b_j)
      \le \exp(-(\kappa/2)\textstyle\sum_{j\le t} b_j)
\]
by (7), since \(\sum_q r_q=\sum_{j\le t}\omega(Q_j)\).
Sum over \(T_t\) cells and use \(\Pr(\mathcal G)\ge1/2\)
to get (6).

### At and beyond the square-root length

For either of the actual record choices of §3, taking \(S=t=d\)
gives \(O_{A,\kappa}(L^{3/2})\) for the total capped volume,
removing the logarithmic loss from summing separate estimates.
At \(t=\lceil\sqrt L\rceil\), provided \(t\le S\), we have the
sharper
\[
        \log T_t=O(L^{3/2}/\log L),\qquad
        \#\{1\le j\le d:b_j\ge\epsilon L\}
                    =O_{\kappa,\epsilon}(\sqrt L/\log L)         \tag{8}
\]
for every fixed \(\epsilon>0\). Indeed the coordinates at primes
\(\le\sqrt L\) cost \(O(\sqrt L\log L)\) in log count. Above that
threshold there are \(O(L^{3/2}/\log L)\) coordinates and the
sum of their nonnegative entries in a \(t\)-record sum is at
most \(O(tL/\log L)\). Stars and bars proves the first assertion.
The second follows from (6) and the decreasing order: the number
in the prefix is already less than \(t\), so none occur beyond
that prefix. The capped bound still leaves the small primes and
the reverse lifting problem in §3 open.

The [finite replay](../experiments/polylog_friable_relative_smith.py)
also checks the reverse exposure with different precisions, new
prime guesses at different steps and repeated complete CRT classes.

## 5. A second cutoff that sees **all** primes

There is a complementary tradeoff if the allowed trade length
can exceed the polynomial degree. Keep the definition of the
quotient with **any** positive \(S\), and the decreasing list
\(g_1,\ldots,g_d\) including free positions; assume at least
\(d+1\) distinct inputs. For every integer \(M\ge2\) put
\(\tilde g_j(M)=\min(M,g_j)\) for a finite factor and
\(\tilde g_j(M)=M\) for a free factor. We have the finite,
record-independent inequality
\[
 \boxed{\qquad
   \log T_t\ \ge\
        \min\left(\sum_{j=1}^{d}\log\tilde g_j(M),\
                        \frac{t\log M}{M-1}\right)
                      \qquad(1\le t\le S).\qquad}               \tag{9}
\]
No progression normalization, restriction on prime divisors or
regular-fibre assumption is needed here. The cap \(M\) will be
much smaller than \(h\).

Indeed, fix one base input. In the quotient \(G\) write \(R\)
for the images of the moment differences from that base, including
zero. These generate \(G\), and \(|tR|\le T_t\): equal sums of
records differ by an allowed trade. Adjoin generators of \(R\)
one at a time and write \(a_i\) for the order of the new generator
modulo all previous ones, allowing infinity and order one.
For integers \(1\le c_i\le a_i\), the sums taking each generator
between zero and \(c_i-1\) times are distinct, by testing the last
index where the coefficients differ. Their number is
\(\prod_i c_i\), and they all lie in \(tR\) if
\(\sum_i(c_i-1)\le t\), by padding with zero.

We record why
\[
             \prod_i\min(M,a_i)\ge\prod_j\tilde g_j(M).         \tag{10}
\]
First let \(G\) be finite. For any \(b\) selected indices, the
subgroup generated by those \(b\) generators has order at least
the product of the corresponding \(a_i\), since restricting the
preceding generators can only increase each successive order.
The order of a \(b\)-generated subgroup is at most the product of
the \(b\) largest invariant factors (pad with ones). To see this
on a prime part, at each exponent \(v\ge1\) its number of factors
of order at least \(p^v\) is at most \(b\), and is bounded by
the same number for \(G\) by inclusion of the order-dividing-\(p\)
subgroups of the \(p^{v-1}\) multiples. Multiply over all levels
and primes. Thus the decreasing logs of the \(a_i\) have prefix
sums no larger than those of the invariant factors and the same
full sum. Subtracting the excess over \(\log M\) proves (10):
the excess sum is the maximum of the prefix sums less the
corresponding prefix length times \(\log M\), including length zero.

In general the generators with infinite \(a_i\) are independent
over the rationals and span \(G\otimes\mathbb Q\). Factor out
their generated subgroup first. The new group is finite, contains
the original torsion subgroup injectively and has successive
orders for the remaining generators dividing the old \(a_i\).
Apply the finite case and the prime-level inclusion above (the
torsion factors divide the corresponding new ones, position by
position). Restoring one factor \(M\) for each free generator gives
(10) as stated.

Take \(c_i=\min(M,a_i)\) if this fits the length budget.
Otherwise decrease these integers until \(\sum_i(c_i-1)=t\);
then \(\sum_i\log c_i\ge t\log M/(M-1)\) by concavity.
This proves (9).

In particular take \(M=\lceil L^\alpha\rceil\) for any fixed
\(\alpha>0\) and allow \(S\ge t=\lceil M L^{3/2}\rceil\) on
the actual row. As in §3, \(\log T_t=O_\alpha(L^{3/2})\),
whereas \(t\log M/(M-1)\gg_\alpha L^{3/2}\log L\).
So the log of the **all-prime** clipped product in (9) is
\(O_\alpha(L^{3/2})\). This permits at most
\(O_\alpha(L^{3/2}/\log L)\) positions reaching that polynomial
cap. It does not bound the excess above the cap, and the
trade cutoff is longer than in (6).
