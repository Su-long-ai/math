# Fixed-arity Tarry--Escott on polynomial-sized alphabets: a sharper lower barrier and a short-seed comparison

**Partial results, not a solution of the deterministic polynomial-size question.** Fix \(0<\delta<1\). The question is whether every \(X\subset[-M,M]\) with \(|X|\ge M^\delta\) has two multisets of \(O_\delta(1)\) actual roots, repetitions allowed, whose first and second power sums agree but whose cubic sums differ. Equivalently on the first two moment curve the cubic coordinate is not a Freiman homomorphism of some order bounded only by \(\delta\). The fixed-\(s\) lacunary obstruction from the companion audit does not answer this.

The direct literature match is [Croot--Mao--Yip arXiv:2609.05061, Theorem 1.1 and Section 3](https://arxiv.org/pdf/2609.05061). Their explicit cube construction supplies eight distinct real roots when \(|X-X|\ll |X|^{8/7}\) with suitable constant, not for all polynomial-sized raw sets. Their Section 3 studies the general size/arity threshold via moment-curve \(B_h[1]\) sets, with lower and upper bounds far apart. The argument below makes that lower barrier a little stronger in this particular quadratic projection because it removes truly canceled slots before the alteration count.

## 1. Deterministic counterexamples at arities below \(3/(2\delta)\), not all arities

Fix \(h\ge3\) and \(0<\delta<3/(2h-1)\). There exist actual \(X\subset[1,M]\) of size \(\ge M^\delta\) with no nonpermutation equality of the first two moments with at most \(h\) terms per shore; in particular there is no genuine cubic-discordant relation of that arity.

After canceling all cross-shore equal roots, any prohibited equality gives a minimal support of \(\ell\) distinct roots, each with a nonzero signed coefficient, \(4\le\ell\le2h\). The lower bound 4 follows from the Vandermonde on \(1,x,x^2\). Fix its signed coefficient pattern. The number of actual supports in the full interval is
\[
 \ll_{h,\epsilon} M^{\max(\ell/2,\ell-3)+\epsilon}.
\]
To see this, use Fourier orthogonality on the two moment coordinates, Hölder on the \(\ell\) factors, and invariance of Haar measure under multiplication by the nonzero signed coefficients. For odd \(\ell\) apply Cauchy between the adjacent even moments of the ordinary quadratic Weyl sum. Quadratic VMVT supplies the asserted two exponents. There are finitely many coefficient patterns for fixed \(h\).

Pick independently each raw integer with probability \(M^{\delta'-1}\), where \(\delta<\delta'<3/(2h-1)\). Each actual minimal support then survives with probability exactly \(M^{(\delta'-1)\ell}\); there are no implicit freely padded or canceled roots in this event. Its aggregate expectation is at most the largest of \(M^{\delta'\ell-\ell/2+\epsilon}\) and \(M^{\delta'\ell-3+\epsilon}\). These are both \(o(M^{\delta'})\) uniformly in \(4\le\ell\le2h\): for the first, the worst at small \(\ell\) only asks \(\delta'<2/3\), which follows since \(h\ge3\); for the second use \(\delta'(2h-1)<3\). Delete one actual root from each surviving bad minimal support. The original sample has size \(\asymp M^{\delta'}\) with high probability and the expected deletions are a smaller power, giving the construction. It bounds any eventual \(O_\delta(1)\) result from below by order \(1/\delta\) (roughly \(h\ge3/(2\delta)\)), but cannot refute an arity allowed to grow with \(1/\delta\).

## 2. Arbitrarily sparse polynomial-sized random lifts do have bounded-arity differences

Fix \(h>3/\delta\), and sample a raw alphabet by independent Bernoulli atoms of probability \(M^{\delta-1}\). The same result holds if its size is \(\asymp M^\delta\) with high probability and all fixed configurations of up to \(2h\) different atoms have joint inclusion probability \(\ll_h M^{(\delta-1)k}\) for \(k\) specified atoms. Let \(J_{h,d}\) count actual equalities of all first \(d\) moments of \(h\) ordered roots on each shore.

All \(h\)-tuples map to \(O_h(M^3)\) possible exact first-two-moment vectors, so
\[
       J_{h,2}(X)\gg_h n^{2h}/M^3 .
\]
For \(J_{h,3}\), group the \(2h\) slots into \(k\) distinct roots, with \(\ell\) active net coefficients. Then \(k\le h+\ell/2\); freeing inactive roots and applying the corresponding cubic VMVT/Hölder to active roots bounds the full-interval count by \(\ll M^{k-\min(\ell/2,6)+\epsilon}\), including the permutation case \(\ell=0\). After the inclusion weight \(M^{(\delta-1)k}\), the exponent is \(\delta k-\min(\ell/2,6)\). For \(\ell\le12\) this is at most \(\delta h\); for \(\ell\ge12\) it is at most \(2h\delta-6\). Therefore
\[
        \mathbb E J_{h,3}(X)\ll_{h,\epsilon}M^{\max(h\delta,2h\delta-6)+\epsilon}
                   =o(M^{2h\delta-3})
\]
with a power margin. Markov and the actual cardinality concentration give \(J_{h,2}>J_{h,3}\) with probability tending to one. Both are counts of exact physical equalities, so the difference proves the desired PTE relation in this model. Any deterministic alphabet which avoids this fixed arity instead necessarily has \(J_{h,3}=J_{h,2}\gg n^{2h}/M^3\), a fixed-power deviation from the short-seed model **on the actual trivariate system**. This is an inverse diagnostic only; the inclusion property is not proved for arbitrary sets.

The elementary VMVT/Cauchy argument for all deterministic alphabets at density exponent \(>1/2\) remains in the companion audit. For arbitrary smaller fixed \(\delta\) the present estimates do not manufacture a true bounded-cost relation, nor can they be applied after simply treating an actual sparse congruence class as random. That step is still required to use genuinely high ambient rank in the adaptive modulus sieve.
