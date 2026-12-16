# Signed high-order endpoint trades within a single exact product fibre

16 December 2026 UTC. **A construction, conditional only on a large row.
It is not yet an upper bound on that row.** This gives genuinely
nonzero trades, not just a numerical surplus of columns over jet
constraints. Coefficients at the level of individual curves are
restricted to \(0,\pm1\).

## 1. Statement

Put \(L=\log T,\ s=\lfloor\sqrt L\rfloor\), and suppose there are
\(N=T^{\kappa+o(1)}\) books
\[
  x_i=y_i+dk_i,\qquad d=T^{\nu+o(1)}>0,\quad 0<\nu\le1,
  \qquad 0<|x_i|,|y_i|\le T^{1+o(1)}
\]
of nonzero integers, with \(d,k_i\) positive integers, distinct
ratios \(y_i/k_i\), and all \(|x_i|,|y_i|\) smooth at cutoff
\(O(L^{3/2})\). We can take a substock to arrange the given size.
This includes both the [large score menu](polylog-friable-energy-private-quotient-collisions.md)
and the [primitive sum row](polylog-friable-energy-adelic-bracket-height.md#1-literal-input-and-a-two-scale-sampling-lemma):
for the latter take \(d=T=h,\ k_i=1\) and negate the second root.
Write
\[
 F_I(t)=\prod_{i\in I}(y_i+k_i t),\qquad |I|=s.
\]
Fix \(0<b<\kappa\) and \(B=\lfloor T^{bs}\rfloor\).
There is a **single** fibre with \(F_I(0),F_I(d)\) prescribed
on which the following holds. Pick nonnegative integers \(a,c,q\)
with \(a+c+q\le s\); put \(\tau=(a+c)/s,\ \xi=q/s\).
Consider all balanced differences
\[
 G=\sum_{I\in A} F_I-\sum_{I\in C} F_I,\qquad
 A\cap C=\varnothing,\quad |A|=|C|\le B
\]
of subsets of this fibre such that
\[
            t^a(t-d)^c\mid G(t),\qquad \deg G\le s-q.      \tag{1}
\]
The zero difference is allowed. Define
\[
 E=(1+b)\tau-\tfrac12\nu\tau^2
             +(1-\nu+b)\xi+\tfrac12\nu\xi^2 .
\]
Then these differences include at least
\(\exp((b-E-o(1))s^2 L)\) distinct polynomials and their rational
linear span has dimension at least
\[
                       (1-E/b-o(1))s.                       \tag{2}
\]
Both bounds are useful for \(E<b\). The exponents and error terms
are uniform in the three integer orders for fixed \(b\).

For example, with \(\nu=.75,\kappa=.2488,b=.245\) one can take
\(a=c=\lfloor .10s\rfloor,\ q=0\): \(E\le .234\).
On a primitive row with \(\kappa>.08\) take \(b=.08\);
\(a=c=\lfloor .0375s\rfloor,\ q=0\) gives \(E\le .0781875\).
Alternatively \(a=c=\lfloor .025s\rfloor,\ q=\lfloor .16s\rfloor\)
gives \(E\le .07835\), forcing nontrivial cancellation at **three**
places. The first two endpoints already agree in order zero for
every balanced difference; this is lower-order in the ledger.

## 2. Independent blocks and their sums

By [the root rank bound](polylog-friable-energy-private-quotient-collisions.md#5-a-nearly-full-span-of-true-endpoint-curves),
some fixed fibre has \(\exp((\kappa-o(1))sL)\) curves and any
subfamily with at least half its cardinality spans dimension
at least \(R=(1-o(1))s\), taking a common integer lower bound.
Greedily choose \(B\) pairwise disjoint blocks, each of \(R\)
linearly independent curves. This is possible since \(BR\)
is less than half the cardinality of the fibre.

Here is the counting fact we use. In a rational vector space, let
\(B\) finite sets each have linear rank at least \(r\).
The sums taking **zero or one** vector per set have at least
\(\binom{B+r}{r}\) distinct values. Indeed, first choose a single
linear projection to \(\mathbb Q^r\) preserving rank \(r\) on
each block. The product of the corresponding nonzero minor
polynomials is nonzero over the infinite field. No nonzero
polynomial of degree \(m\le B\) can vanish on all projected sums:
for \(m>0\), take mixed finite differences in directions chosen
from \(m\) distinct blocks at zero. The result is \(m!\) times
the polarized leading form on those vectors. It vanishes for all
choices, hence identically by multilinearity and spanning, a
contradiction. The constant case follows by evaluating at zero.
Counting monomials proves the fact, also for \(r=0\).

In particular the block sums form a set of at least
\(\exp((b-o(1))s^2 L)\) different polynomials. This step is needed
because the number of formal signed expressions alone need not
bound the number of different polynomial values from below.

## 3. Counting jets sequentially

Give each block selection a key consisting of its size, its first
\(q\) coefficients in descending order from degree \(s\), and
then its first \(a,c\) Taylor coefficients in ascending order
at \(0,d\), respectively. Use ordinary power series
coefficients, not unnormalized derivatives. The size component
has at most \(B+1\) possible values.

Each \(k_i\le T^{1-\nu+o(1)}\) by the book equation.
A coefficient at degree \(s-\ell\) is an integer of absolute
value at most
\(T^{(1-\nu+b)s+\nu\ell+o(s)}\) in each sum, by expansion.
Thus the descending coefficients contribute at most
\(((1-\nu+b)\xi+\nu\xi^2/2+o(1))s^2 L\) to the log of the number
of keys.

Reveal the two ascending jets in any interleaving preserving the
order at each endpoint. After \(j\) terms in total, of which
\(i\) at zero, take the difference \(G\) from a representative of
the current key. By division by monic integer polynomials,
\[
        G(t)=t^i(t-d)^{j-i}P(t),\qquad P\in\mathbb Z[t].
\]
On \(|t|=2d\), both distance factors are at least \(d\), and
\(|y_i|+2dk_i\le T^{1+o(1)}\) for each book. Therefore
\[
       |P(0)|,|P(d)|\le
       \max_{|t|=2d}|P(t)|\le T^{(1+b)s-\nu j+o(s)}.
\]
The next coefficient differs from the representative by
\((-d)^{j-i}P(0)\) or \(d^i P(d)\), respectively. Only the
integer \(P(0)\) or \(P(d)\) is to be counted. The total log
key count is at most \((E+o(1))s^2 L\), including selection
size. The factor \(-\nu\tau^2/2\) would be lost by counting the
two endpoint strings independently.

Some key now supports at least
\(\exp((b-E-o(1))s^2 L)\) different sums. Subtract a fixed sum
in that key, then cancel any repeated curves; this proves the
cardinality assertion with the balancing and coefficient bounds.

Finally let \(W\) be the span of all allowed differences and
\(w=\dim W\). After quotienting by \(W\) every block still has
rank at least \(\max(0,R-w)\), but sums with the same key
have identical images. The counting fact in that quotient gives
\[
          \binom{B+\max(0,R-w)}{\max(0,R-w)}
                 \le\exp((E+o(1))s^2 L),
\]
which proves (2).

## 4. What is still missing

This does not assert that a particular jet above the required order
survives. Even with unit signed coefficients the number of terms
can cost \(T^{bs}\); in particular the construction alone does not
give a simultaneous real smallness and integer divisibility
contradiction. The fixed endpoints ensure that the two ordinary
smooth products are unchanged *for each individual curve*, which
is stronger than balancing the total exponent vector over an
arbitrary signed combination. Further use of that condition is
needed.

[Exact replay](../experiments/polylog_friable_endpoint_jet_trades.py)
checks independent block sums, the sequential jet divisibilities,
nonzero two-ended trades on a genuine finite row, and the
parameter inequalities. Finite fixtures are not an asymptotic proof.
