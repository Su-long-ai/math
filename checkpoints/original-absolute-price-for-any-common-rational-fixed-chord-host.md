# A common polynomial-height rational host cannot move the original population at fixed matched gaps

This is an absolute, unrestricted count of original integer octets **having a genuinely new exact companion**. It is not an upper on octets having no such extra companion. The alternative alphabet can be chosen after the entire input is known. Its individual rational labels have polynomial height; **no bound on their common denominator** is required.

Let \(A\subset[-M,M]\cap\mathbb Z\), \(|A|=n\), \(f(z)=a z^3+b z^2+cz+d\) with fixed integral coefficients and \(a\ne0\); write \(L=M^{o(1)}\). Let \(B\subset\mathbb Q\) have \(b_0\) elements, each with numerator and denominator at most \(M^C\) in absolute value for fixed \(C\). An original ordered vertex is two directed raw chords \((x,x+r),(y,y+s)\) with all four endpoints in \(A\), nonzero steps \(r,s\), and total cubic gap
\[
 C_0= f(x+r)-f(x)+f(y+s)-f(y).
\]
A companion on \(B\) has the *same two ordered, signed integer steps* but bases \(x',y'\in B\), with \(x'+r,y'+s\in B\), and the same exact rational \(C_0\). Allow either pairing/orientation of the original roots at constant cost. Put
\[
 \Delta=[f(x'+r)-f(x')]-[f(x+r)-f(x)] .
\]
We require \(\Delta\ne0\). When \(\Delta=0\), the other chord's score also remains unchanged: each base is either unchanged or the depressed-coordinate reflection \(x'=-x-r-2b/(3a)\), and the analogous alternatives hold for \(y'\). These up to four trivial isometries genuinely do not satisfy the theorem's nontriviality premise; they can occur everywhere.

**Mixed population bound.** The number of ordered (original vertex, nontrivial companion vertex) pairs, summed over *all* gaps \(C_0\), steps \(r,s\) and bases, is
\[
                         \ll L n b_0^2.
\]
In particular the number of movable original vertices itself obeys this bound; there is no averaging over \(B\).

Partition \(B\) by its fractional part modulo one, with class sizes \(b_\tau\). Both endpoints of an alternative chord of integer step lie in one class. Fix the ordered two classes \(\tau,\kappa\). Read the two actual first-chord endpoints in class \(\tau\) (at most \(b_\tau^2\) choices) and its original base \(x\) (at most \(n\)). This fixes \(r,x',\Delta\) exactly. The remaining two chords must solve
\[
 -\Delta=s(y'-y)[3a(y'+y+s)+2b].
\]
For the chosen second class take its common reduced fractional-part denominator \(v\) (including \(v=1\)). Multiplying by \(v^2\) gives the nonzero integer product of \(s,\ v(y'-y),\ v[3a(y'+y+s)+2b]\). If the prescribed rational target is not an integer after multiplying, no completions occur. Otherwise its polynomial height gives \(L\) signed ordered factor triples. Each such triple determines \(s,y'-y,y'+y\), and hence both bases uniquely. This pays at most \(Ln b_\tau^2\) for this pair of fractional classes. Reverse the two chords; their changes are opposite nonzero, so the same price holds with \(b_\kappa^2\). Finally
\[
 \sum_{\tau,\kappa}\min(b_\tau^2,b_\kappa^2)
       \le\sum_{\tau,\kappa}b_\tau b_\kappa=b_0^2 .
\]
Clearing the lcm of all of \(B\) would lose precisely the uniformity avoided here. Neither integrality of \(B\) nor nondegeneracy of a Pell form nor a bound on the number of field classes is used.

**Unchanged original eighth-stock consequence.** Given a movable original vertex, pair it with a second true original vertex at the same \(C_0\). There are at most \(Ln^2\) such partners even without noncentral restrictions: their count is a Fourier coefficient of \(|F_A|^4\), bounded by its integral. The latter is \(\ll Ln^2\): the centered binary score has at most \(O(n)\) pairs (freeze its first root), all noncentral binary scores have at most \(L\) lifts by the usual factorization, and there are \(n^2\) ordered binary pairs in total. On any dyad with at most \(Q\) partners per gap use \(Q\) instead. Hence the number of genuinely original octets so witnessed, even counting alternative companions with multiplicity, is at most
\[
                 L n b_0^2 \min(Q,Ln^2).
\]
With no dyad restriction and a common rational alphabet \(b_0=O(n)\), this is \(Ln^5\). It also applies with \(B=A\) itself: up to the trivial individual reflections, the original population in any fixed-power excess is necessarily immovable on its own input under even *arbitrary* two-shift fixed-step conservation. A similarly sized common alternative host, even if it is neither a translate of \(A\) nor integral and is chosen after seeing \(A\), cannot change that conclusion. On a full dyadic mass \(T/L\) with \(Q\asymp n^{1+\delta+o(1)}\), \(T=n^{5+\delta}\), a substantial movable share requires at least \(n^{3/2-o(1)}\) alternative rational labels. For a finite menu of hosts replace \(b_0^2\) by the sum of their squared cardinalities. Each nonzero \(C_0\) has only \(L\) old-prime divisors, so charging all those tags does not change the *total* over the bank; this does not double the local prime saving for free.

This excludes a whole class of putative common-alphabet integral/rational gluing mechanisms, not merely the old [canonical common-shift decoder](original-conservative-rational-companion-stars-and-pure-integer-projective-readings.md). It does not exclude a second population whose ordered raw steps change; it does not bar a record-dependent host, small isolated Pell charts, or a large host. In particular, the absence of a second representation of a pair of *chord score changes* is not by itself an upper on the number of equal original total cubic gaps.

## Source-root decoding sharpens the count by a factor n for archimedean-near continuations

If either endpoint in each alternative chord identifies its original base up to at most \(k_0\) predeclared choices from the observed ordered alternative chord (uniformly, also when reversing the two chord roles), replace \(n\) by \(\min(k_0,n)\) in the mixed-pair bound. The factor \(n\) was used *only* to name the original base after the first alternative chord, before applying the opposite nonzero divisor factorization. In particular, when every alternative raw root is within \(1/2\) of its corresponding original integer, simple rounding gives \(k_0=1\); the number of genuinely movable original octets seen by one such host is then \(\le L b_0^2\min(Q,Ln^2)\). This applies in particular to the [all-divisor, real-stable deformation](original-native-and-real-conservative-chord-deformation.md). At \(b_0=O(n)\) its common-host cost is only \(Ln^4\), even for arbitrary signed input and individual rational denominators of unrelated sizes. A fixed-power fraction of total \(T=n^{5+\delta}\) would require \(b_0\ge n^{(3+\delta)/2-o(1)}\) without any dyad restriction, or \(b_0\ge n^{2-o(1)}\) on a full-mass natural dyad \(Q=n^{1+\delta+o(1)}\). These are *necessary* alphabet-size bounds for such a global realization, not constructions attaining them.
