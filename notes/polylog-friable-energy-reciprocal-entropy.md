# Strict off-diagonal moments of genuine rational reciprocals

16 December 2026 UTC. **An exact arithmetic estimate.** This note
concerns additive relations among reciprocals of integers, not among
the original integers. No upper bound on the main energy is inferred
by inversion.

Let \(k\ge2\) be fixed and \(\mathcal A\subset[1,X^C]\cap\mathbb Z\),
with \(C\) fixed. Give its members nonnegative weights \(a(q)\).
The contribution to the weighted \(2k\)-th moment
\[
           \sum_{\substack{q_1,\ldots,q_{2k}\in\mathcal A\\
               \sum_{i\le k}1/q_i=\sum_{i>k}1/q_i}}
                          \prod_{i=1}^{2k} a(q_i)
\]
from tuples with **different multisets** on the two shores is
\[
 \boxed{\displaystyle
   \ll X^{o(1)} \|a\|_2^{2k}
       \left(\frac{\|a\|_\infty}{\|a\|_2}\right)^{2k/(4k-3)} .} \tag{1}
\]
The zero weight vector is interpreted separately. For \(N\) distinct
unweighted denominators this is
\(X^{o(1)}N^{\,k-k/(4k-3)}\); the full count equals the exact
multiset diagonal plus this error. For example the nontrivial
four-term count is \(\ll X^{o(1)}N^{8/5}\).
Thus this gives a fixed power at **every fixed order** on any
polynomial-size sparse stock. There is no growing-order assertion.

## 1. Relative gcd coordinates and the matched-pair recovery

We prove a multilinear statement. Put \(n=2s\ge4\). Fix nonzero
rational numbers \(c_1,\ldots,c_n\) and a rational \(\rho\), all of
polynomial height, and consider positive integer \(q_i\le X^C\) with
\[
       \sum_{i=1}^n c_i/q_i=\rho,\qquad
       c_i/q_i+c_j/q_j\ne0\quad(i\ne j).                       \tag{2}
\]
No exclusion of vanishing sums of three or more terms is required.
For weights \(a_i\ge0\) on the respective integer stocks, the
weighted count of (2) satisfies
\[
           \ll X^{o(1)}\prod_i \|a_i\|_{(2n-3)/(n-2)}.          \tag{3}
\]

Clear denominators to make all \(c_i,\rho\) integers. Freeze the
full part \(s_i\) of each \(q_i\) supported on the primes of
\(\prod_i c_i\), and write \(q_i=s_i v_i\). This costs
\(X^{o(1)}\) choices: primes up to \(\sqrt{\log X}\) allow
\(O(\log X)\) possible exponents each, and among larger primes
both their number and the sum of the exponents are
\(O(\log X/\log\log X)\), so stars and bars suffices.
For each prime \(p\) dividing any \(v_i\) its largest valuation
among the \(v_i\)'s must occur at least twice; otherwise multiply
(2) by the lcm of the \(q_i\)'s and reduce modulo \(p\).
It follows that each valuation layer
\[
              I(p,j)=\{i:p^j\mid v_i\},\qquad
               1\le j\le\max_i v_p(v_i),
\]
has at least two indices. Set
\[
             d_I=\prod_{(p,j):\,I(p,j)=I}p,\qquad
             v_i=\prod_{I\ni i}d_I                             \tag{4}
\]
for all \(I\subset[n]\) of size at least two, with empty
products 1. These are canonical coordinates, allowing repeated
prime powers. If \(I,J\) are disjoint then \((d_I,d_J)=1\):
all the layers of any one prime are nested.

Fix any perfect matching \(\mathcal M\) of the indices. Reveal
all coordinates **except** the \(s\) coordinates \(d_{\{i,j\}}\)
for its matched pairs. Then these missing coordinates jointly have
only \(X^{o(1)}\) possibilities. Indeed for a pair \(e=\{i,j\}\)
the corresponding two terms of (2) have sum
\[
        \frac{C_e}{d_e},\qquad
        C_e=\frac{c_i}{q_i/d_e}+\frac{c_j}{q_j/d_e}.
\]
Both quotients in \(C_e\) are fixed since the other matched
pairs are disjoint from \(e\), and \(C_e\ne0\) by (2).
Clear the fixed denominators once to get
\(\sum_{e\in\mathcal M} A_e/d_e=B\) with nonzero integral
\(A_e\) of polynomial height. The matched \(d_e\)'s are pairwise
coprime. Multiplying by their product gives \(d_e\mid A_e\)
for each \(e\). The divisor bound proves the claim. This is a
recovery of a **whole matching**, not just of one variable
given all the others.

## 2. Entropy after contracting a matching

Use any probability distribution on the solutions of (2) with
the \(s_i\)'s fixed. Let \(Z\) be the vector of all \(d_I\) in
(4), \(Z_i\) the subvector incident to \(i\), and \(W_{ij}\)
the common subvector of \(Z_i,Z_j\), i.e. all \(d_I\) with
\(I\supseteq\{i,j\}\). Write \(H\) for Shannon entropy using
natural logarithms and put
\[
                        \delta=\sum_i H(Z_i)-2H(Z).
\]
For every perfect matching we have
\[
              \sum_{\{i,j\}\in\mathcal M} H(W_{ij})
                           \le\delta+o(\log X).                \tag{5}
\]
To see this, use submodularity on each pair:
\(H(Z_i)+H(Z_j)\ge H(Z_i\cup Z_j)+H(W_{ij})\),
where the union is the coordinate subvector. Delete the pure
matched-pair coordinates \(d_e,\ e\in\mathcal M\), from the
union subvectors. Every remaining coordinate belongs to at
least two of these contracted subvectors: it either joins
distinct pairs or has size at least three. Therefore the sum
of their entropies is at least twice the entropy of all remaining
coordinates. This elementary covering inequality follows by
expanding each entropy in a common chain-rule order: conditioning
on fewer preceding coordinates only increases each increment.
By the matching recovery that remaining entropy is at least
\(H(Z)-o(\log X)\), proving (5).

Color the complete graph on \(n\) indices by \(n-1\) perfect
matchings. Explicitly, place \(n-1\) vertices on
\(\mathbb Z/(n-1)\) and pair the last vertex to \(a\), the
others to their reflections about \(a\), for each \(a\).
Omit one matching. The common subvectors of the other \(n-2\)
matchings cover every coordinate except the pure pairs of the
omitted matching. Those missing coordinates again have
conditional entropy \(o(\log X)\). Hence by (5)
\[
       H(Z)\le(n-2)\delta+o(\log X),\qquad
       H(Z)\le\frac{n-2}{2n-3}\sum_i H(Z_i)+o(\log X).         \tag{6}
\]
Each \(Z_i\) has only \(X^{o(1)}\) possibilities at fixed \(q_i\):
it is an ordered factorization of the known \(v_i\) into a fixed
number of factors. Thus one can replace \(H(Z_i)\) by \(H(q_i)\)
in the last upper bound. The correspondence of the full tuple
and \(Z\) is one-to-one on the frozen data.

For the nonempty positive weighted solution stock use its
distribution proportional to \(\prod a_i(q_i)\), and put
\(p=(2n-3)/(n-2)\). The log total weight equals
\(H(Z)+\sum_i\mathbb E\log a_i(q_i)\). By (6) this is at most
\[
 \sum_i\{H(q_i)/p+\mathbb E\log a_i(q_i)\}+o(\log X)
                 \le\sum_i\log\|a_i\|_p+o(\log X).
\]
The last step is Jensen, or nonnegativity of relative entropy
against the law proportional to \(a_i^p\). Zero weights never
enter the probability support. Sum over the subpower frozen
menus to get (3).

## 3. Removing cancellations and an actual sum-row consequence

In a non-multiset-diagonal tuple of (1), cancel all equal
opposite denominators. Their total cost is at most a fixed
combinatorial constant times \(\|a\|_2^2\) per canceled pair.
There remain \(2s\) terms, \(2\le s\le k\), with no opposite
pair. Apply (3) with \(n=2s\), \(\rho=0\), and the original
signs. Since \(1-2/p=1/(4s-3)\), interpolation gives
\[
 \|a\|_p^{2s}\le\|a\|_2^{2s}
       \left(\|a\|_\infty/\|a\|_2\right)^{2s/(4s-3)} .
\]
The exponent is decreasing in \(s\), so this proves (1).
The multiset diagonal itself is at most \(k!\|a\|_2^{2k}\).
All upper bounds permit complex weights after replacing them
by absolute values on the expanded solution set.

For a literal positive row \(x+y=h\), its projective ratios
\(x/y=h/y-1\) have exactly the reciprocal moment in (1) on the
integer denominator menu \(y\). Thus **each such row** has a
strict additive off-diagonal moment bound in this coordinate.
The same holds for any one fixed nonaffine fractional linear
map \((a x+b)/(c x+d)\) of an integer stock, with polynomial
height integral coefficients, \(c(ad-bc)\ne0\), and excluding
its pole. Subtract \(a/c\); the remaining term is a fixed
nonzero multiple of \(1/(cx+d)\). One can either work on a
fixed sign of \(cx+d\), or separately exclude opposite-value
cancellations in the centered coordinates. Without the sign
restriction, opposite values on the **same** shore can cancel;
it would be false to call all such cancellations multiset
diagonals. There is no analogous reciprocal argument for the
affine map \(x\mapsto x\) in the original energy problem.

[Exact small checks](../experiments/polylog_friable_reciprocal_entropy.py)
enumerate the genuine valuation layers, contracted covers, matched
divisibilities, weighted entropy deficits, and multiset removal.
They do not verify an asymptotic exponent by numerical fit.
