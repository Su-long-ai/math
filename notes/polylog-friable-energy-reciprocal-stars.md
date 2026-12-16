# A two-spoke divisor recovery for genuine reciprocal rows

16 December 2026 UTC. **A sharper small-order count, not the
original additive energy.** This strengthens the
[matching estimate](polylog-friable-energy-reciprocal-entropy.md)
at order four and gives an odd-order analogue. It uses the same
canonical valuation layers, without assuming squarefree denominators.

Let \(n=4\) or \(5\), \(q_i\) positive integers of polynomial
height in \(X\), and \(c_i\ne0,\rho\) rationals of polynomial
height (allow \(\rho=0\)). Impose
\[
       \sum_{i=1}^n c_i/q_i=\rho,\qquad
       c_i/q_i+c_j/q_j\ne0\quad(i\ne j).
\]
For arbitrary nonnegative weights on the separate integer stocks,
\[
 \boxed{\displaystyle
    \sum_{\rm above}\prod_i a_i(q_i)
            \ll X^{o(1)}\prod_i\|a_i\|_{2n/(n-1)}.}          \tag{1}
\]
In particular the number of non-multiset-diagonal solutions of
\(1/a+1/b=1/c+1/d\) in an arbitrary stock of size \(N\)
is \(\ll X^{o(1)}N^{3/2}\), improving the \(8/5\) exponent
in the earlier note. In weighted form this error is
\(\ll X^{o(1)}\|a\|_2^3\|a\|_\infty\), by interpolation.
Each literal sum row \(u+v=h\) inherits the same error for the
projective coordinate \(u/v=h/v-1\). This is **not** the
additive energy of its untransformed integer coordinate.

## 1. A fixed triple is harmless if its sum is zero

Two terms with fixed nonzero sum \(A/a+B/b=R\) have a subpower
menu: after clearing denominators,
\((Ra-A)(Rb-B)=AB\ne0\). This applies also when the coefficients
are fixed *after* revealing other polynomial-height data.

Consider any probability distribution on a nonempty subfamily
of solutions with the same three summands summing to zero.
The remaining one or two denominators have only \(X^{o(1)}\)
choices: a zero sum on the remaining terms is excluded.
Given any one denominator of the triple, the other two have
only \(X^{o(1)}\) choices by the same factorization. Thus, writing
\(H\) for Shannon entropy in nats and \(Q=(q_1,\ldots,q_n)\),
\[
           H(Q)\le \tfrac13\sum_i H(q_i)+o(\log X).
\]
There are boundedly many choices of the triple. Henceforth
assume no zero triple.

## 2. Two missing spokes at an arbitrary center

Clear denominators in the original equation and freeze the parts
of all \(q_i\) supported on primes of \(\prod_i c_i\). As in the
[valuation-layer construction](polylog-friable-energy-reciprocal-entropy.md#1-relative-gcd-coordinates-and-the-matched-pair-recovery)
this costs only \(X^{o(1)}\) choices. Every other prime-power
layer of the denominators is incident to at least two indices.
Group layers with the same incidence set \(I\) into \(d_I\).
Let \(Z=(d_I)_I\), and \(Z_i\) be the subvector of coordinates
incident to \(i\). We have \(H(Z)=H(Q)\) on the frozen data and
\(H(Z_i)\le H(q_i)+o(\log X)\), by the ordinary divisor bound.

Choose any center \(l\). Write \(E_i=d_{\{l,i\}}\) for the pure
spoke to \(i\ne l\), \(E=(E_i)_{i\ne l}\), and \(S\) for all
other coordinates of \(Z\). Reveal \(S\) and any \(n-3\) of
the \(n-1\) spokes. For the two missing spokes \(a=E_i,b=E_j\)
the original equation now reads
\[
                A/(ab)+B/a+C/b=R.
\]
The three terms are exactly those at \(l,i,j\), respectively.
All displayed coefficients have fixed polynomial height;
\(A,B,C,R\) are nonzero by the no-triple hypothesis. In fact
\[
                  (Ra-B)(Rb-C)=RA+BC\ne0.                  \tag{2}
\]
If the product vanished, \(B/a=R\) or \(C/b=R\), forcing a
cancellation of the other two terms, which was excluded.
After clearing denominators (2) leaves \(X^{o(1)}\) possible
pairs \(a,b\). The argument does not assume the frozen factors
are coprime to the missing ones.

## 3. Omit the center from the entropy cover

Use any probability distribution on the frozen no-triple stock.
For every set \(J\) of \(n-3\) spokes, the recovery gives
\[
      H(E\mid S)\le H(E_J\mid S)+o(\log X)
                  \le\sum_{i\in J}H(E_i\mid S)+o(\log X).
\]
Average over \(J\). Since \(n\le5\),
\[
          \sum_{i\ne l}H(E_i\mid S)
          \ge\frac{n-1}{n-3}H(E\mid S)-o(\log X)
          \ge2H(E\mid S)-o(\log X).                          \tag{3}
\]
Every coordinate in \(S\) is incident to at least two leaves:
the only exceptions to that coverage were the pure spokes,
which are **not** in \(S\). Consequently, writing \(S_i\)
for the subvector of \(S\) incident to leaf \(i\),
\[
 \begin{aligned}
    \sum_{i\ne l} H(Z_i)
     &=\sum_{i\ne l}\{H(S_i)+H(E_i\mid S_i)\}\\
     &\ge 2H(S)+\sum_{i\ne l}H(E_i\mid S)\\
     &\ge 2H(Z)-o(\log X).
 \end{aligned}
\]
The cover inequality in the middle line is the chain rule in
any common coordinate order. Average over all \(l\) to obtain
\[
          H(Q)\le\frac{n-1}{2n}\sum_i H(q_i)+o(\log X).       \tag{4}
\]
The zero-triple bound also suffices for (4). Applying (4) to
the distribution proportional to the product of the weights
and using relative entropy against the marginal laws proportional
to \(a_i^{2n/(n-1)}\) proves (1), after summing the bounded or
subpower menus.

At \(n=6\) the factor in (3) drops to \(5/3\): the above proof
does not simply continue with the same exponent. But there is
a direct interpolation with the all-order argument. For example
one obtains
\[
            H(Q)\le \tfrac{13}{30}\sum_{i=1}^6 H(q_i)
                        +o(\log X)                            \tag{5}
\]
with no pair cancellation, hence a weighted six-slot bound with
index \(30/13\). To see this, freeze the same special parts
for all six indices and reveal \(Z_l\), hence \(q_l\). On each
conditional stock apply (4) to the other five denominators
with translated right-hand side. The conclusion for arbitrary
laws still holds after splitting into the subpower menus by
the chain rule. Thus \(H(Q)\le H(Z_l)+
(2/5)\sum_{i\ne l}H(Z_i\mid Z_l)+o(\log X)\).
Each mutual information \(I(Z_i;Z_l)\) dominates the entropy
of their common subvector. For fixed \(i\) these common
subvectors over \(l\ne i\) cover \(Z_i\), so their entropies
sum to at least \(H(Z_i)\). Averaging over \(l\) yields (5)
since \(1/6+(2/5)(4/6)=13/30\).

More generally if the coefficient in (4) at \(n-1\) is
\(\alpha_{n-1}\), the same conditional argument yields
\(\alpha_n=(1+(n-2)\alpha_{n-1})/n\).
Starting at \(\alpha_5=2/5\) gives
\(\alpha_n=1/2-2/(n(n-1))\).
The better of this and the earlier matching bound can be used
at each even order. For clarity the six-term application with
**multiset** diagonals removed must also count the case of one
cancelled pair and a nontrivial quadruple. Its unweighted
contribution is at most \(X^{o(1)}N^{5/2}\), so the resulting
six-term error is \(\ll X^{o(1)}N^{13/5}\).

[Finite replay](../experiments/polylog_friable_reciprocal_stars.py)
checks the two-spoke identities, coverage and conditional entropy
bookkeeping. The polynomial-height divisor estimates are analytic,
not fitted to the finite samples.
