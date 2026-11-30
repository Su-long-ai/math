# Common divisors with a disjoint same-sign pair at a cubic record

In the [affine record setup](extremal-affine-long-primitive-reduction.md),
take \(T\ge n^{5+\delta}\), \(n\ge M^\sigma\), and \(G=M^\rho\)
with fixed positive exponents. In an actual eight-root equality
mark two disjoint pairs of distinct roots. Assume the first pair
has **opposite** signs and the second pair has equal signs.
Requiring their two nonzero integer score differences to share
an integer divisor \(g\ge G\) costs \(O(T M^{-c})\) for a fixed
\(c>0\). Together with the [overlapping cut](record-overlapping-primitivity.md)
and the older opposite/opposite cut, this makes each large marked
prime exclusive to its *one unordered pair* among all 28 actual
pairs of the original eight roots. It does not cut arbitrary
two disjoint pairs both of which have equal signs.

Use the injective score piece of the record. Group
\(A_{g,\gamma}=\{x:f(x)\equiv\gamma\bmod g\}\)
into dyadic size classes \(K,L\ge2\) for the opposite and
equal-sign pair, respectively. Write \(W_{g,K}=\sum_\gamma
|A_{g,\gamma}|^2\) and \(L_{g,K}=\sum_\gamma|A_{g,\gamma}|\),
sums only over the \(K\)-class. Then
\[
 W_{g,K}\ll nK,\qquad
 \sum_g W_{g,K}\ll_\eta M^\eta n^2,\qquad
 \sum_g L_{g,K}\ll_\eta M^\eta n^2/K.
\]
The analogous assertions hold for \(L\). All statements allow
overcounting the actual divisor labels.

## Light at both rows

Suppose \(\max(K,L)\le n^{1/2}\). The raw number of marked
quartets in these classes is
\[
          \sum_g W_{g,K}W_{g,L}\ll M^\eta n^3\min(K,L).
\]
At a fixed signed scalar subtotal \(t\), expose one actual
endpoint \(a\) of the equal-sign pair, of common sign \(\tau\).
The opposite pair contributes \(0\bmod g\), so
\(g\mid t-2\tau f(a)\). If this is nonzero there are only
divisor-many \(g\), then \(O(L)\) mates for \(a\), then
divisor-many completions by the known nonzero binary
score difference on the true opposite pair. The zero
binary difference would force repeated actual roots on the
injective piece and is not included. In the exception
\(t=2\tau f(a)\), there is at most one such \(a\); choose
its actual mate in at most \(n\) ways, use their
nonzero difference to recover divisor-many \(g\)'s, and
complete the same way. Thus the full exact \(t\) profile
has maximum \(\ll M^\eta nL\).
Its squared \(L^2\) norm is at most
\[
          M^\eta n^4 L\min(K,L)\le M^\eta n^5 .
\]
Cauchy with the remaining four signed phases costs at most
\(M^\eta n^{5/2}\sqrt T=o(T)\), with a fixed power margin.

## At least one heavy row

Enlarge both pair phases to all pairs in their respective
rows (including repetitions), by nonnegative exact
coefficient counting. Let \(Z_{g,K}=\sum_\gamma
|F_{A_{g,\gamma}}|^2\) on the \(K\)-class, with \(Z_{g,L}\)
defined similarly. In absolute value the enlarged combined
phase is at most \(\sum_g Z_{g,K}Z_{g,L}\).
Its nonzero Fourier coefficient at \(t\) arises only for
\(g\mid t\), since the majorant is an even signed score phase
in both factors. Thus divisor counting and Cauchy reduce
the squared norm of its nonconstant part to
\(M^\eta\sum_g\|Z_{g,K}Z_{g,L}\|_2^2\).

The local height saving and Minkowski, exactly as in
[the overlapping proof](record-overlapping-primitivity.md#2-heavy-rows-and-two-even-moments),
give
\[
 \|Z_{g,K}\|_4^4
     \ll M^\eta (T/n^5)G^{-\epsilon_0/3}
         \biggl(\sum_\gamma |A_{g,\gamma}|^{5/4}\biggr)^4
     \ll M^\eta (T/n^2)G^{-\epsilon_0/3} W_{g,K}.
\]
In the last step use \((\sum m^{5/4})^4\le
(\sum m)^3\sum m^2\le n^3\sum m^2\). Therefore
Hölder in phase and Cauchy in \(g\) bound the nonconstant
squared norm by \(M^\eta T G^{-\epsilon_0/3}\).

The contribution to the constant coefficient where
both \(Z\)-frequencies are nonzero is \(O(M^\eta n^2)\):
one binary difference multiplicity is at most \(M^\eta\)
and the other sums to at most a divisor factor times
\(n^2\) over all actual choices and labels. The remaining
constant equals \(\sum_g L_{g,K}L_{g,L}\).
It is \(O(M^\eta n^3/\max(K,L))\) by bounding one factor
by \(n\) and using the actual residue incidence sum on
the larger rows. For \(\max(K,L)\ge n^{1/2}\), its square
is \(O(M^\eta n^5)\). Hence in this case the complete
upper after pairing with the remaining phase is
\[
         M^\eta\bigl(T G^{-\epsilon_0/6}+n^{5/2}\sqrt T\bigr)
                      =O(T M^{-c}),
\]
with suitably small divisor losses. Summing the dyadic
classes proves the claim.

For two equal-sign marked pairs the same heavy proof applies.
The light proof does not: without the opposite pair's
zero contribution modulo \(g\), \(t-2\tau f(a)\) no
longer carries the true common divisor from one anchor.
These disjoint configurations are not asserted negligible
here.
