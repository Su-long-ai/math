# Exact nonunit transfer for the high short-multiplier sector

OPEN. This extends [the fully unit high-multiplier proof](polylog-friable-energy-prefix-high-multiplier.md)
to all small real nonunit frames, after paying the large ones.
It still does not bound the product of the four low multipliers.

## Compatible actual d/u palettes without a nonunit fiction

Use a fixed very short polynomial U (e.g. T^.0001 or a little shorter)
and D=T/U. The genuine large-power and pair-gcd trims allow each root's
short cofactor to be chosen using entire private prime powers,
with very small fixed polynomial overshoot. Indeed discard roots
with a large square divisor, so each prime-power block that is
not a single small prime has size at most T^epsilon for epsilon
arbitrarily small relative to the U exponent. The actual shared
prime part has small total logarithmic mass after the pair-gcd
and powerful-part trims. Select a short cofactor by multiplying
the available whole private blocks to U (polynomial overshoot
smaller than all arc margins). Keep all primes ≤(log X)^(.5) in
the d-prefix. Randomly color the remaining primes into five
palettes, one neutral for all four d's and four private short
slots. In each actual word the selected short primes are private
and no split prime crosses its own d/u cut. Thus the assignment
has no conflict and its probability is T^-o uniformly. One
coloring retains that fraction, with each short palette
having enough top primes by the same counting argument as
before. On the enlarged product inventory for each role,
d-support and u-support are now on **disjoint actual palettes**.
They may both have subpower coefficients. The short-root,
pair-gcd, rounding and overshoot margins can be met by choosing
the ultimate target sufficiently close to β=.7498 from below;
no fixed .00001 margin is needed for the final target.

## Genuine gcd frames on the original rational bank

At the actual q, group any product root du by \(g=(du,q)\).
The disjoint palettes force the true factorization
\(g=g_dg_u,\ g_d=(d,q),\,g_u=(u,q)\). Divide d and u by their
respective divisors and put \(q'=q/g\). Then both divided roots
are genuine q′-units; no invertibility is presumed mod q.
The q-unit a's reduce to at most g lifts of each q′-unit,
and their original weight 1/(qQ) gives 1/(q′Q). The new
denominator dyad is Q/g, so this is exactly 1/g times its
natural normalized bank.

For the entire fixed frame, the divided product stock is at
height T/g, with only actual divisor multiplicities and its
true q′-unit gate. The ordinary Ramanujan fourth expansion,
using absolute domination only on its physical coefficients,
costs \(X^{o(1)}(K(T/g)^\beta/g+(T/g)^{4/3}/Q)\)
back in the original bank. Sum the g_d,g_u splits divisor-many,
using the true smooth divisor tails. In particular the entire
\(g\ge U^{1/2}\) family is paid with fixed gain (there is no
need to multiply this paid norm by the entire U inventory;
the complete product weights were present already).
Use the divisor-many fourth-power inequality before summing
norms across frames and ordinary Hölder across the four slots.

For \(g<U^{1/2}\), the divided d menu is at D/g_d and the
complete divided short palette at \(U/g_u\ge U^{1/2}\).
At fixed g_d,g_u apply the previous high short-multiplier
argument on the genuine q′-unit bank. The log denominator
relative to D/g_d changes only by O(log_D U), so the previous
high-mode margin persists at .588. The good-q′ high projection,
and exceptional q′ via its real product Ramanujan bound, are
exactly the preceding proof. Multiplying the normalized
fourth bound back by the complete short-menu mass to the
fourth and the factor 1/g gives at most
\[
 X^{o(1)}\frac1{g_dg_u}
              (D/g_d)^{\beta-\epsilon_0}(U/g_u)^{4/3}
\]
for the high projection on good denominators, with fixed
\(\epsilon_0>0\). The analogous exceptional contribution has
its actual energy diagonal with a fixed saving and offzero
\((T/g)^{4/3}/Q\). Summing smooth g_d,g_u costs subpower:
both reciprocal powers exceed 1/3. Therefore this bound
still covers the unnormalizing short inventory and pays
a high multiplier in any actual slot by fourth Hölder.
The complementary projections can use the triangle inequality
with the corresponding exact frame polynomials.

The residual consists of **four low-multiplier factors** on
their actual reduced ordinary denominators q/g_i; all roots
and short coefficients there are units, and the common
core q/lcm(g_i) loses only O(log_D U) in exponent. No
independence of the complementary CRT digit weights has
been claimed. The signed comparison of those four low
multipliers, not the nonunit projection, is now the remaining
issue on this bank.
