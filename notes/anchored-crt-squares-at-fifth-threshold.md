# A true CRT square at a fixed nonzero scalar defect forced at the fifth-power threshold

One can shorten the magnetic trace by leaving several actual roots outside the CRT graph. This keeps the eighth moment, as opposed to inferring it from the sixth. In particular a hypothetical \(n^{5+\delta}\) moment forces many **four-root** CRT squares at nonzero common defects supplied by the other four actual roots. This links the spectral inverse directly to the four-point resultant routes. It establishes a new sufficient arithmetic estimate, not the generic resultant upper bound.

Let \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\), \(M\le n^C\) for fixed \(C\), \(P\) an integral cubic of polynomial coefficient height, and \(T_8=\int|F(\alpha)|^8\), \(F=\sum_A e(\alpha P(x))\). Suppose \(T_8\ge n^{5+\delta}\) with \(0<\delta<1\). For \(k=2\) or \(3\), fix \(0<b\le a\) and \(k(a+b)<\delta\), and take distinct primes \(p\asymp n^a,q\asymp n^b\). At all but a power-small fraction of prime pairs there are
\[
                    \gg_\eta T_8 (pq)^{-k}n^{-O(\eta)}
\tag{1}
\]
ordered eight-root scalar equalities of the following kind. All eight actual roots have different scalar scores. Of these, \(2k\) are the actual edges of an alternating cyclic CRT walk (square for \(k=2\), hexagon for \(k=3\)); the other \(8-2k\) are unconstrained actual outer roots. The signed subtotal of the CRT portion is the prescribed opposite subtotal of the outer roots. Moreover it is **nonzero**. The graph may have repeated residue vertices and parallel actual edges; they are not used as if unique CRT cells.

## Proof: multiply the shorter trace by the outer phases

Use the [degree-normalized actual-edge magnetic adjacency](target-threshold-weighted-crt-walks.md), retaining the complete CRT multigraph, and its actual oriented nonbacktracking transfer \(\mathcal B=KU\). Use the [sharper inertia bound](six-root-crt-hexagon-inverse.md#1-nonreal-eigenvalues-are-bounded-in-number-by-the-vertex-dimension) on the number of its nonreal eigenvalues. With \(d_p=n^{1-a}\), \(d_q=n^{1-b}\), typical degree-square estimates give
\[
       s(\alpha)\gg_\eta |F(\alpha)|/(n^{1+\eta}\sqrt{d_p d_q}),\quad
       A_0=(d_p d_q)^{-1},\quad L_0=d_p^{-1},\quad N=O(n^a).
\]
Here \(s\) is the top vertex adjacency eigenvalue. The negative error in the even oriented-edge trace is at most \(2N(A_0L_0)^k\). When \(s\) exceeds a large multiple of \(\sqrt{A_0L_0}\), its positive term is at least \((s/2)^{2k}\) from the true real eigenvalue. All these statements hold for separate amplitudes and arbitrary parallel actual edges.

Now integrate the nonnegative outer factor against the trace:
\[
 \mathcal W_k=\int_{\mathbb T}|F(\alpha)|^{8-2k}\operatorname{tr}(\mathcal B(\alpha)^{2k})\,d\alpha .
\]
The part of \(T_8\) with \(|F|<n^{(1+a)/2+3\eta}\) is \(O_\eta(n^{4+2a+O(\eta)})=o(T_8)\) by the scalar fourth moment. Elsewhere \(s/\sqrt{A_0L_0}\) grows by a power. Therefore
\[
 \mathcal W_k\gg_\eta T_8 n^{-2k-O(\eta)}(d_p d_q)^{-k}
           - O\!\left(N(A_0L_0)^k T_{8-2k}\right).
\]
The unweighted expression obtained by dividing by \(A_0^{2k}\) has positive order \(T_8(pq)^{-k}n^{-O(\eta)}\), and error \(O(N d_q^k T_{8-2k})\). For \(k=2\) use \(T_4\ll n^{2+\eta}\), giving \(n^{4+a-2b+\eta}\); for \(k=3\) use \(T_2=n\), giving \(n^{4+a-3b}\). These are negligible since \(k(a+b)<\delta\) and \(\delta<1\).

The integrated expansion counts actual root tuples with true scalar equality and positive weights at most \(A_0^{2k}\). The entire same-score repeat branch among the eight roots costs \(O_\eta(M^\eta n^5)\) in the original unweighted count by the scalar sixth for opposite-sign cancellations and the divisor binary difference for same-sign repeats. It remains lower order after weighting, by the same constraint \(k(a+b)<\delta\). For \(k=3\) a zero subtotal would be an equal scalar value of the remaining two outer roots, already removed. For \(k=2\) a zero subtotal costs \(O_\eta(M^\eta n^4)\) by two scalar fourth counts. This establishes (1), including the actual nonzero defect assertion.

The same weaker universal variant as for the sixth inverse applies to any two prescribed coprime moduli of the same sizes, including deep prime powers, if \(2k(a+b)<\delta\): using degree-square bounds \(O(n^2)\) with no averaging and \(s\gg |F|/n^2\) gives the lower \(T_8(pq)^{-2k}\) up to subpower. The spectral error is unchanged. The new amplitude threshold \(n^{1/2+a+b/2+3\eta}\) still contributes \(o(T_8)\) by the fourth moment. This does not give a constant fraction after the congruence normalization.

## The actual four-point labels and remaining exponent

For \(k=2\), write the selected CRT square as \((x_1,x_2;y_1,y_2)\), with ordinary defect \(h\), square defect \(D\), and nonzero pure cubic defect \(\ell\). Its four actual across-sign differences are paired twice in incompatible matchings; two divisible by \(p\) and two divisible by \(q\). Thus its four-point resultant \(\mathcal R=(x_1-y_1)(x_1-y_2)(x_2-y_1)(x_2-y_2)\) is divisible by \(p^2q^2\), while \(h,D,\ell\) are divisible by \(pq\). After fixing the four outer roots, the nonzero \(\ell\) is exactly known, so there are only divisor-many possible ordered \(p,q\) for that outer block, even before requiring the individual matching patterns. The basic identity becomes
\[
     12\,\mathcal R/(pq)^2
       =(pq)^2\bigl(h/(pq)\bigr)^4
         +3\bigl(D/(pq)\bigr)^2
         -4\bigl(h/(pq)\bigr)\bigl(\ell/(pq)\bigr).
\]
This uses a variable nonzero level supplied by actual outer roots. The other block need not share the same resultant or satisfy either residue matching. One may discard the equal-resultant diagonal or any already-bound \(O(M^\eta n^5)\) family without affecting (1) in the allowed small-exponent ranges.

It follows, for example, that an \(O_\eta(M^\eta n^5)\) weighted square-count average at arbitrarily small fixed \(a,b\), with genuine outer-root scalar defects, would give the desired unrestricted eighth moment. It would suffice to establish an \(M^\eta n\) completion count per actual outer block averaged in the right weights. The pointwise ordinary-defect bound at one \(h\) and a coarse divisor count of eligible primes are not enough: \(h/(pq)\) still ranges over a long interval. Also the aggregate lower after prime-label summation loses a factor \(n^{a+b}\) (for \(k=2\), since the nonzero \(\ell\) has bounded prime-pair multiplicity). An \(o(T_8)\) bound for a larger shared-divisor stratum does not alone contradict this normalized lower.
