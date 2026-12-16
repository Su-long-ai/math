# Exact continuation and a leading-term exclusion for balanced brackets

2026-12-16 UTC. **A stronger necessary condition, not an energy
estimate.** This sharpens [the initial integer jets](polylog-friable-energy-balanced-bracket-jets.md)
on an actual clustered positive row. The analytic step below is
real Hermite interpolation with repeated nodes. No extrapolation
of subset-sum independence is used.

## 1. Clustered private books and a height parameter

Use the fixed squarefree role palettes of the
[whole-word reduction](polylog-friable-energy-whole-word-ratio-moments.md#1-exact-private-cutoff).
The hot primitive sum row obtained by fixing the first book
and dividing the other books by their common internal gcd has
\[
 x_i+y_i=h,\quad x_i=c_x a_i,\quad y_i=c_y b_i ,
\]
where \(a_i,b_i\) are squarefree on disjoint fixed palettes,
and \(c_x,c_y\) are fixed (after division by the common gcd).
All the roots are \(T^{1-o(1)}\), and \(\log h=(1+o(1))L\)
for \(L=\log T\). Each \(x_i,y_i\) is coprime to \(h\).
A polynomial number of distinct such books is available.
Partition the real values \(\log(x_i/y_i)\) into bins of
width \(T^{-\delta}\) for a sufficiently small fixed
\(\delta>0\). At least one bin still contains polynomially
many books. Choose any
\(k=2m\asymp L^{3/4}\) distinct books in that bin and write
\[
 \xi_i=\log(x_i/y_i)-\min_j\log(x_j/y_j),\qquad
 0\le\xi_i\le\ell=\max_i\xi_i\le T^{-\delta}.
\]
In particular \(\ell>0\). We only need the original
constant-power-one deletion in the bracket construction.
For a surviving \(m\)-subset \(S\) put
\(M_S=\prod_{i\in S}x_i\prod_{i\notin S}y_i\).
All these positive integers have a common divisor \(A\),
coprime to \(h\), such that
\[
         \frac{\max_{|S|=m}M_S}{A}\ \le T^W,\qquad
         W=C\sqrt{k}\,L^{1/4}\log L=o(k/\log k).             \tag{1}
\]
Indeed use the common \((c_xc_y)^m\) **exactly** and at
each private prime the nonnegative rounded lower bound from
the original deletion test. The loss in comparison with
\(\tfrac12\sum_i\log(x_i y_i)\) is at most
\(O(\log L\sqrt{k L y})\) in the logarithm by Cauchy.
For constant subset size the latter half sum differs from
\(\log M_S\) by at most \(k\ell\). A sufficiently large
fixed \(C\) gives (1). Using exact fixed factors avoids an
unquantified radical loss multiplied by a growing power.

Fix **any** short bracket vector \(c\) produced this way.
We only use integral coefficients, a bracket expansion,
the given support, and \(\sum_S|c_S|\le \exp(2k)\).
For disjoint pinned sets \(I,J\subset[k]\) let
\[
 F_{I,J}(t)=\sum_{\substack{S\supset I,\ S\cap J=\varnothing\\|S|=m}}
            c_S\exp(t\lambda_S),\qquad \lambda_S=\sum_{i\in S}\xi_i .
\]
The pin count is \(j=|I|+|J|\).
For any nonnegative integer \(n\), a nonzero \(F_{I,J}(n)\)
has size at least \(T^{-Wn}\). In fact the integer numerator
\(\sum c_S M_S^n\) over the indicated terms is divisible by
\(A^n\); the positive common scaling denominator
\((\prod_i y_i)^n \exp(mn\min_i\log(x_i/y_i))\) is at most
\((\max_S M_S)^n\). Its integrality is not required.
At \(n=0,1\), the sum vanishes for \(j\le m-\lceil 2W\rceil\):
use the untouched bracket factors of \(h\) as well, as in
the original jet proof. At zero the signed second coordinates
in that proof give a harmless constant sign across the layer.

## 2. Interpolation to growing integer powers

Put \(B=\lceil 16W/\delta\rceil\), \(j_0=m-\lceil 2W\rceil\).
For each integer \(s\ge0\) with \(j_0-sB\ge0\),
\[
 F_{I,J}(n)=0
 \quad(0\le n\le2^s,\ n\in\mathbb Z,\ j\le j_0-sB).            \tag{2}
\]
This uses the same \(c\) throughout and does not impose any
new deletion tests as \(s\) grows.

Suppose the old interval is \(0,\ldots,N\), \(N=2^s\).
At the new pin budget every derivative of order \(d<B\)
of \(F_{I,J}\) vanishes at every old node. Expand
\(\lambda_S^d=(\sum_i \xi_i{\bf1}_{i\in S})^d\);
each term is an old test with at most \(d\) additional pins.
By the repeated-node interpolation remainder, for \(N<t\le2N\),
with \(D=B(N+1)\),
\[
 |F_{I,J}(t)|
   \le e^{2k+2Nk\ell}\frac{(k\ell)^D(2N)^D}{D!}
   \le e^{2k+2Nk\ell}(2e k\ell/B)^D .
\]
The first estimate follows directly by subtracting a multiple
of \(\prod_{n=0}^N(t-n)^B\) to create one extra zero and
applying repeated Rolle; the derivative is bounded on
\([0,2N]\). For \(L\) sufficiently large the logarithm of
the last expression is at most \(-\delta LBN/3\), uniformly
in \(N\ge1\). This is strictly less than \(-2WNL\).
The arithmetic lower bound at integers proves the next step.
One can therefore reach
\(\exp(\Omega(k/W))\) consecutive powers even with a fixed
positive proportion of pins. This is still much less than
the general number \(\binom{k}{m}\) of frequencies.

## 3. Isolated leaders are impossible after moderate pinning

Let \(j\le j_0-sB\), put \(N=2^s\), and suppose \(N\ge 10k\).
If the pinned support is nonempty, no single term can have
strictly largest \(\lambda_S\) separated from every other
term by
\[
                       g\ \ge 1000 k^2\ell/N.                  \tag{3}
\]
A singleton support is impossible already at \(n=0\).

To see this, set \(t_*=N/(100k\ell)\), which exceeds \(N\).
Interpolate again using the \(N+1\) old zeros, this time
with multiplicity one. The same remainder gives
\[
 |F_{I,J}(t_*)|\le
       \exp(2k+N/100)\,(e/100)^{N+1}<1/2.
\]
On the other hand, the leading integer coefficient has
absolute value at least one and its exponential factor is
at least one. The sum of the other terms, relative to that
factor, has modulus at most
\(\exp(2k-t_*g)\le e^{-8k}\), a contradiction.
The evaluation at \(t_*\) is a real estimate only; no
arithmetic lower bound was asserted for a nonintegral power.

For example, two equally sized clumps with middle gap
\(\gg\ell\) give a concrete forbidden coordinate: the
subset of the upper clump cannot have nonzero coefficient.
Moreover any subset obtained from that one by exchanging
\(d\) elements in each direction is forbidden if
\(2d\le m-C_\delta W\log k\) for a sufficiently large
constant. Pin the entering bits to 1, the departing bits
to 0. The desired subset is the unique possible leader in
the remaining full layer, with the same middle gap.
Then take \(s=\lceil 4\log_2 k\rceil\).
This statement is conditional only on the indicated
geometric separation of the chosen inputs.

## 4. Limit of this particular argument

Most middle-layer coordinates can survive an exclusion of
the above size: the typical exchange count is \(m/2+O(\sqrt k)\)
and \(W\gg\sqrt k\). In particular dimension alone still
does not give a surviving forbidden leader. If one organizes
many clumps in a geometric hierarchy, the number of available
doublings is proportional to **the remaining pin budget**
\((m-j-O(W))/B\), not \(k/B\) independently of the pins.
It is not valid to pin almost all of a monomial and still
use the unpinned continuation length. The missing ingredient
is a genuine exposed monomial, or another nonvanishing
argument, on the constrained short-vector space.

[Finite replay](../experiments/polylog_friable_bracket_continuation.py)
tests the integer normalizations, derivatives and elementary
inequality constants. Small examples do not simulate the
asymptotic height saving.
