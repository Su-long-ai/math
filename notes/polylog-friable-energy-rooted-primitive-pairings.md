# Short primitive legs in every true pairing at one maximum

19 December 2026 UTC. **A pruning of the actual rooted second
moment, not an upper bound on its all-long primitive remainder.**
Use the same frozen stock \(A(H)\), cardinal \(N\), ordinary
energy \(E=E(A(H))\), and shared largest root \(n\) as in the
[common-maximum two-copy receiver](polylog-friable-energy-common-maximum-two-copy-tail.md).
Both genuine completions have \(n=x_i+y_i-z_i\) and, if
marked, the same original \(q\mid n-x_i=y_i-z_i\).
Their six non-anchor roots are distinct after the previously
paid shared-root cases.

Eliminate just the shared \(n\). The six signed slots now
have three positive and three negative signs. Any of the
fifteen perfect matchings of these slots produces three
actual signed values \(k_1,k_2,k_3\) with sum zero.
Opposite signs give a difference; two equal signs give a
sum with its sign. All three values are nonzero: opposite
signs cannot represent coincident roots in this receiver,
and same-sign sums of positive integers are nonzero.
No divisor recovery is used on any discarded zero leg.
The original \(n\) is determined by its first triple;
this enlargement does not add an independent seventh root.

For one fixed matching put \(g=\gcd(|k_1|,|k_2|,|k_3|)\).
The sector \(\min_i |k_i|/g\le T\) has count at most
\[
                      H^{o(1)} E\,N(1+T)^\alpha.             \tag{1}
\]
Here the same frozen smooth progression cap with exponent
\(\alpha\) is used as in the earlier notes. In particular
one can take the limiting full-stock exponent \(1/3\).
No smoothness is required of \(g\) or of the signed values.

Indeed fix \(g\) and the choice of short leg. Enlarge its
first mass to all nonzero actual pair values of that sign
type with \(g\mid k,\ |k|\le gT\). Fix a first root;
the second root is in a genuine interval of length
\(O(gT)\) and in one progression modulo \(g\).
This gives at most \(H^{o(1)}N(1+T)^\alpha\) for that first
mass; nonunit classes can first be divided by their actual
common divisor with the modulus. At each fixed short value,
Cauchy for the other two true shifted legs gives at most
\(\sqrt{E_{g,2}E_{g,3}}\), where \(E_{g,i}\) is the
squared sum of the corresponding **nonzero** ordered
pair profile on \(g\mathbb Z\). Over all positive \(g\),
\[
                       \sum_g E_{g,i}\le H^{o(1)}E
\]
by the divisor bound on each literal nonzero value of
size at most \(2H\). The full positive sum profile and the
full difference profile each have squared norm \(E\).
A second Cauchy over \(g\) proves (1), including all
actual rough \(g\)'s without a separate menu. If \(q\)
divides every leg in the chosen pairing, we may sum over
\(q\mid g\); the corresponding divisor bound uses the
true \(q\)-divisible profile norms instead. In the native
all-difference pairing (gaps \(h_1,-h_2,h_2-h_1\))
these are precisely the strict marked difference energy.
An arbitrary pairing need not have all three original
divisibilities. Its bound can drop the mark for fixed \(q\);
this does not license summing an unrelated full label menu.

In a near-extremal application with \(\mathcal E\ge H^\beta\),
\(C\ge\mathcal E H^{-o(1)}\), and \(N\le H^{\alpha+o(1)}\)
as in the rooted tail, Jensen gives the scale
\(\mathcal E^2H^{-\alpha-o(1)}\). Thus (1) deletes these
sectors in the union of the fifteen actual matchings
with a fixed-power margin when \(T=H^\gamma\) and
\(\gamma<\beta/\alpha-2\). For \(\beta=.748\) and the
limiting full-stock \(\alpha=1/3\), this is \(\gamma<.244\).
All surviving pairings must have long **primitive** legs,
not merely long physical legs. The pruning includes
large true common gap content as a special case, but also
cases where the common divisor is smaller and the physical
legs are all individually long.

A finite comparison at \(H=50000,\ y=61\) uses shared
\(n=40138\) and triples
\((20210,33337,13409)\), \((16082,34751,10695)\).
Both literal rows have the required equality and are
cross-coprime; all seven roots are squarefree and the
part of \(n\) private to the other six is \(427\).
All absolute paired values among the fifteen matchings
are at least \(1414\); the six all-difference matchings
have smallest primitive legs, in some order,
\(516,707,1414,2714,5387,6801\).
But the mixed matching
\[
 (20210-16082,\ 33337+10695,\ -13409-34751)
      =(4128,44032,-48160)
\]
has common divisor \(1376\), leaving the primitive
values \((3,32,-35)\). This is only a finite witness of
different arithmetic coverage, not an extremal example.

The ordinary short-leg bound in the
[three-difference receiver](polylog-friable-energy-short-leg-transverse-six-root.md)
and the [native exterior modulus](polylog-friable-energy-common-modulus-external-receiver.md)
do not take this word-dependent common divisor in all mixed
sum/difference matchings. The general high-private,
low-overlap receiver with all these normalized legs long
is still unbounded at the required exponent. S01 remains open.
