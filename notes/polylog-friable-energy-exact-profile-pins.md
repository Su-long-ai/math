# Exact prime-profile cancellation after high-order continuation

16 December 2026 UTC. **A necessary condition on a hypothetical
large true row. Not an upper bound on the row size.**
The [earlier continuation](polylog-friable-energy-bracket-continuation.md)
stopped before the number of middle-layer terms. Here the
continuation is taken far enough to recover *every distinct actual
product*, with high-order pins retained. We also give a shorter
route to every prime-power residue of polynomial logarithmic size
and explain a dimension obstruction to closing the argument.

## 1. Real and arithmetic normalizations

Use \(L=\log T\) and a literal positive row of polynomially many
distinct books \(x_i+y_i=h\), both coordinates coprime to \(h\),
from the [private dyadic reduction](polylog-friable-energy-whole-word-ratio-moments.md).
In particular \(h=T^{1+o(1)}\), all primes are at most
\(y=O(L^{3/2})\), and
\(x_i=c_x a_i,\ y_i=c_y b_i\) with fixed factors and
squarefree private variables on two disjoint palettes.
As in the earlier continuation, take a common interval of width
\(T^{-\delta}\) in \(\log(x_i/y_i)\) with polynomially many
books, for some fixed small \(\delta>0\). Choose any even
\(k=2m\asymp L^\alpha\) distinct books in this interval,
where \(\alpha>7/2\) is fixed. Put
\[
 M_S=\prod_{i\in S}x_i\prod_{i\notin S}y_i,\qquad
 \xi_i=\log(x_i/y_i)-\min_j\log(x_j/y_j),\qquad
 \lambda_S=\sum_{i\in S}\xi_i\qquad (|S|=m).
\]
Thus \(M_S=C_* e^{\lambda_S}\) with \(C_*>0\) independent of
\(S\), and \(0\le\lambda_S\le kT^{-\delta}\).

Use the constant-power-one deletion in the
[balanced tensor construction](polylog-friable-energy-balanced-bracket-jets.md#2-a-high-rank-supply-with-small-integer-coefficients).
Its good subsets have, for a common positive integer \(A\),
\[
  A\mid M_S,\qquad (A,h)=1,\qquad
  \max_S M_S/A\le T^W,\quad W=C\sqrt{k}\,L^{1/4}\log L .         \tag{1}
\]
Here and below maxima over supported subsets suffice. To recall
why the bound still works for this **larger** \(k\), retain
\((c_xc_y)^m\) exactly and, at each variable prime with \(n_p\)
incidences, keep the nonnegative rounded lower bound on
\(n_p/2-O(\sqrt{n_p}\log L)\) prime occurrences. The discarded
logarithm is at most
\[
 O\left(\log L\sum_p\sqrt{n_p}\log p\right)
           \ll \sqrt{kL\,y}\,\log L
\]
by Cauchy. The difference of any middle-layer logarithm from
\(\frac12\sum_i\log(x_i y_i)\) is at most \(kT^{-\delta}\).
In particular (1) incurs **no** \(O(k/L)\) height loss due
to comparing each true input separately with \(T\).

The exact profile is
\[
 P(S)=\left(\sum_{i\in S}(v_p(x_i)-v_p(y_i))\right)_{p\le y}.
\]
Equality of profiles is equivalent to equality of \(M_S\).
The number of profiles is at most \((k+1)^d\), where
\(d\le\pi(y)\) counts the variable primes. Indeed fixed factors
have constant total on the middle layer, and at a variable
prime there are at most \(k+1\) counts. The log of this bound
is \(O(L^{3/2})\), much smaller than \(k\).

## 2. A universal implication for small integer vectors

Let \(c=(c_S)_{|S|=m}\) be **any** integral vector supported
on the good subsets of (1), with \(|c_S|\le1\), satisfying
\[
        \sum_{S\supset I}c_S=0 \qquad (|I|\le m-D_0),
        \qquad D_0=\lceil\sqrt k\log L\rceil.                 \tag{2}
\]
There are at least \((1-o(1))\binom{k}{m}\) linearly independent
such vectors. In fact the deletion removes a superpolynomially
small fraction by the same fair-bit estimate and conditioning on
the middle layer. The number of tests in (2) is at most
\(2^k\exp(-2D_0^2/k)\). Each test on a Boolean vector takes
at most \(2^k+1\) integer values. Subtract one member of the
largest common answer class from all its members, on the good
coordinates only. The dimension bound follows because the
intersection of a translate of the Boolean cube with a
dimension-\(b\) space has at most \(2^b\) points.
No invariant-tensor assumption is needed for (2).

For every such \(c\), put \(D_F=\lceil C_\delta W(1+d\log(k+1))\rceil\).
For a sufficiently large fixed constant,
\[
 \boxed{\displaystyle
           \sum_{\substack{S\supset I\\P(S)=v}}c_S=0
             \quad\text{for every } v,\quad |I|\le m-D_F.}    \tag{3}
\]
Here \(D_F=o(k)\) since \(\alpha>7/2\). Thus a high order
of vanishing persists in **each separate true product fibre**.
Both included and excluded pins are allowed at the indicated
total cost by inclusion-exclusion.

A second version applies to every small integer vector in the
original bracket span with \(\max_S |c_S|\le\exp(O(k))\)
and the same support. For those vectors replace \(D_F\) by
\(D_F+O_\delta(k/L)\); their initial tests (2) hold since a
product of \(m\) brackets vanishes on every pin of fewer
than \(m\) slots at the all-equal input. Neither version
asserts a statement for arbitrary large real coefficients.

## 3. Proof by a variable multiplicity budget

For a desired number \(Z\ge2\) of integer nodes with
\(\log Z\ll 1+d\log(k+1)+\log k\), set
\[
 \Delta=\left\lceil C_\delta
       \left(W(1+\log Z)+\frac{\log^+\|c\|_\infty}{L}\right)
                        \right\rceil.
\]
Assume \(\Delta=o(k)\); constants in \(C_\delta\) may be
increased finitely. We prove, for all \(|I|\le m-\Delta\),
\[
 F_I(n):=\sum_{S\supset I}c_S e^{n\lambda_S}=0
                           \qquad(0\le n\le Z,\ n\in\mathbb Z). \tag{4}
\]
At integer \(n\ge0\) the quantity \(C_*^n F_I(n)\) is an integer
multiple of \(A^n\). If \(F_I(n)\ne0\), therefore
\[
                             |F_I(n)|\ge T^{-Wn}.              \tag{5}
\]
For \(n=1\) another divisibility is available directly from
(2). Write \(M_S=(\prod_i y_i)\prod_{i\in S}(-1+h/y_i)\).
On expanding, every coefficient of \(h^j\) with
\(j\le m-D_0-|I|\) disappears: for each selected \(j\)-set
\(J\) that coefficient contains \(\sum_{S\supset I\cup J}c_S\).
All denominators here divide the prefactor. This proves
divisibility by at least \(h^{m-D_0-|I|}\), coprime to \(A\).

For inclusion pins of size between \(m-\Delta\) and \(m\),
the log of the unsigned coefficient total is bounded by
\[
      B_*=\log^+\|c\|_\infty+\Delta\log(2k),
\]
because at most \(\Delta\) further members of \(S\) are free.
Together with (1) and the preceding divisibility this gives (4)
at 0 and 1 with initial pin budget
\(m-D_0-\lceil C(W+B_*/L)\rceil\).
Here and at each further step, proving it at a given pin size
suffices for **all smaller sizes**, by summing over its
extensions: each eligible monomial is counted equally often.

Suppose all nodes \(0,\ldots,N\) are known, \(N=2^s\).
Reduce the pin budget by
\[
                     B_N=\left\lceil C'_\delta
                           (W+B_*/(LN))\right\rceil.           \tag{6}
\]
At the new budget all derivatives of order \(j<B_N\) vanish
at the old nodes, since \(\lambda_S^j\) expands into tests with
at most \(j\) extra inclusions. For \(N<t\le 2N\), put
\(b=B_N(N+1)\). The repeated-node real interpolation remainder,
as in the [earlier proof](polylog-friable-energy-bracket-continuation.md#2-interpolation-to-growing-integer-powers),
gives
\[
 |F_I(t)|\le \exp(B_*+2NkT^{-\delta})
           \frac{(2NkT^{-\delta})^b}{b!}
          \le \exp(B_*+2NkT^{-\delta})
                      (2ekT^{-\delta}/B_N)^b .
\]
Taking \(C'_\delta\) large makes this strictly less than
\(T^{-2WN}\), for all large \(L\) and every \(N\ge1\).
Equation (5) closes the doubling. Importantly the term
\(B_*/(LN)\) in (6) is summable over the doublings.
The total pin loss including the initial step is at most
\[
 D_0+O_\delta(W(1+\log Z)+B_*/L)\le\Delta ,
\]
since \(\Delta\log(2k)/L=o(\Delta)\). This also justifies using
the stated high-pin coefficient bound at every step.

Take \(Z=\max(2,(k+1)^d)\), and use the Vandermonde matrix
of the distinct positive numbers \(M_S/C_*\) in (4). Its
columns are independent over the reals. This proves (3).
In particular the number relevant here is **not**
\(\binom{k}{m}\), which would be much too large.

## 4. A faster projection at small prime powers

For every fixed \(C>0\) and prime power \(q=p^a\le L^C\),
one has simultaneously
\[
       \sum_{\substack{S\supset I\\M_S\equiv u\bmod q}}c_S=0
                  \quad (|I|\le m-D_q),\qquad
       D_q=\lceil C_{\delta,C}W\log k\rceil                  \tag{7}
\]
for the unit-bounded coefficients. More generally use the same
extra \(O_\delta(k/L)\) loss as above for the bracket vectors.
This is an *integer* zero, not just a congruence, and it also
applies to the normalized products \(M_S/A\) (on the support).

In fact for a \(q\)-periodic indicator \(f\) on the integers,
let \(\nabla f(n)=f(n+1)-f(n)\).
Then \(\nabla^q f\equiv0\bmod p\) by the prime-power binomial
identity and periodicity, so \(\nabla^{qE} f\equiv0\bmod p^E\)
by iteration on the periodic quotient functions. The Newton
polynomial
\[
           \sum_{j<qE}(\nabla^j f)(0)\binom{n}{j}
\]
equals \(f(n)\bmod p^E\) for every nonnegative integer \(n\),
by the finite binomial expansion of the shift operator.
Use \(E=O(k)\) sufficiently large that \(p^E>2^k\|c\|_\infty\).
From (4) with \(Z=qE\) all ordinary polynomial moments through
degree \(qE-1\) vanish exactly, including the above rational
polynomial. The desired integer sum is divisible by \(p^E\)
and smaller in absolute value. This proves (7) without
assuming any product is a unit.

## 5. Limitation of dimension counting

The universal assertion in (3) is stronger than constructing
*some* vectors with the indicated zeros. The latter is possible
even for arbitrary profile labels with the same cardinality
bound. At any \(D\) the number of additional inclusion tests
is at most
\[
               (k+1)^d\,2^k\exp(-2D^2/k).
\]
For \(D=D_F\) and \(d\ge1\) this is again negligible compared
with \(\binom{k}{m}/k\). The same Boolean pigeonhole argument
can therefore impose all these tests in advance and still
produce almost full rank. The polynomially many congruence
tests in (7) do not change this conclusion. A contradiction
would require, for example, a *particular* small vector passing
the original tests but violating a fibre test, not a count of
the vectors already known to pass.

[Finite replay](../experiments/polylog_friable_exact_profile_pins.py)
checks the initial arithmetic expansion, product profiles,
integer Vandermonde recovery, prime-power Newton filters and
pin extensions. It does not establish a bound on the number
of true books.
