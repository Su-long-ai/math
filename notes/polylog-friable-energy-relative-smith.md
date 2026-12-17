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
