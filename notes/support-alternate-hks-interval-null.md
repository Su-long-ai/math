# The literal alternate additive phase has a stronger genuine interval null

**Main scalar \(E_8\) OPEN.** The [same-prime alternate mixed operator](https://github.com/Su-long-ai/math/blob/2d3c8940ea5f940730957b01844f7e974ccd57f6/notes/support-native-hks-alternate-mixed-gram.md) is on the correct raw crossing but does not imply a signed lower from positive mass. At the true fifth-scale pure interval one can see strictly stronger cancellation for the **unmodified alternate** \(H'\) than the \(p^{7/4}\) arbitrary-gauge operator gives. This is a genuinely different signed word from the [ordinary Jacobi interval test](https://github.com/Su-long-ai/math/blob/0663f2e1cae6a83f102b910348c3f06b4a70a525/notes/support-interval-same-prime-hks-benchmark.md).

Use the integer interval \([1,n]\) of pure-cube roots (one padding root can give ambient critical height, outside the unchanged stock). Let \(p\equiv2\bmod3\) grow with \(p\le(\log n)^{1/6}\), and use the original equal **exact** crossed lag \(C\), two-copy genuine co-bin \(a=G\bmod p\) with \(a(a-C)C\ne0\), and the real old \(p\mid t\) restriction. The two true crossed rows are \(E=(x,y;X,Y)\), \(F=(u,v;U,V)\) with their first chord score \(a\bmod p\) and second chord score \(b=a-C\bmod p\). Use the literal phases \(H,H'\), actual nonprincipal \(\xi_1\ne0\), and any \(\xi_0,\chi\) as in the alternate operator.

On this same positive physical population of size \(\asymp n^5/p\), the unmodified signed \(e_p(\xi_1H'+\xi_0H)\chi(Hks)\) has aggregate
\[
                        O(n^5/p^{3/2}),                         \tag{1}
\]
even choosing the frequencies and character separately in every actual \(C,a\) bin and summing the absolute bin contributions. One may allow any crossed-unilateral **source** weights bounded by one, and a target unary weight bounded by one depending on its **first chord's two raw residues only** and the bin. In particular (1) includes the all-unit-weight actual statistic; it is not a bound with arbitrary full target four-root unary phases. On logarithmic primes it gives the exact old arithmetic baseline \(n^5/p\) with a smaller-than-\(n^5p^{-5/4}\) upper for this port.

## 1. A simple pole for the absolute mixed (not relative Gram) phase

Fix one eligible source state \(E\), with \(d_1=x-X\ne0,\ d_2=y-Y\ne0\), then freeze the first target chord \((u,v)\) of score \(a\). In the alternate word from the cited theorem, put \(U_0=u-d_1\) and vary the second target chord \(f(U)-f(V)=b\). For all but \(O(1)\) first-chord states the three values of \(V\) over \(U=U_0\) are geometrically distinct and nonsingular as points of this degree-three chord curve. This follows by excluding the finitely many critical values of \(f(V)\), and each fixed \(u\) occurs on at most three first chord states. The residue of the candidate simple alternate pole is
\[
        (x-u)[f(x)-f(X)-f(u)+f(u-d_1)]
                   =3d_1(x-u)^2(x+u-d_1) ,
\]
so it is also nonzero outside \(O(1)\) first chord states. The second alternate term has a pole at most at \(V=v-d_2\). The additive **old** \(H\) can have a pole here only when the old target ratio \((U-V)/(u-v)=1\), namely \(V=v-d_1\). Thus at least one of the three geometric branches remains at which the stated single mixed additive phase has a genuine simple \(\xi_1 H'\) pole, not canceled by old \(H\). The multiplicative Kummer companion is tame and cannot cancel it. It is immaterial whether this branch is rational, or whether a tame numerator or denominator also punctures it.

The same bounded-genus one-curve Weil bound as in the alternate operator now gives \(O(\sqrt p)\) per good frozen first chord, and \(O(p)\) at each of the boundedly many bad ones. The target unary weight allowed in (1) is constant on each such slice. The total *complete* signed sum over the target raw states at this fixed source is \(O(p^{3/2})\), uniformly in the source, bin, nonzero \(\xi_1\), \(\xi_0,\chi\). This estimate would not be valid just by applying a relative Gram statement to a zero reference, since the old \(H\) pole in the absolute phase must be checked.

## 2. Actual exact-lag averaging, with no idealized field replacement

Take the actual eligible unit raw residue state set \(\mathcal R_c\) at \(C\equiv c\bmod p\); impose the stated bounded-degree unary chart masks, including the source/target \(d_1,d_2\ne0\) if needed. Let \(m_C(\rho)\) count the actual ordered interval rows at exact \(C\) in state \(\rho\in\mathcal R_c\). Let \(\bar m_C\) be their uniform mean on \(\mathcal R_c\). The verified [integer interval law](https://github.com/Su-long-ai/math/blob/7d13491766c82d78c17ed2455bd5feab6bb842fa/notes/support-interval-second-recut-sharpness.md#1-a-uniform-actual-integer-local-law-in-this-small-range) gives the **exact-lag Gram**
\[
              \sum_{C\equiv c}m_C(\rho)m_C(\sigma)
                      =\mathcal K_p(1+O(\epsilon_n)),\quad
              \mathcal K_p\asymp n^5p^{-7},\quad
              \epsilon_n\ll p^{14}(\log n)^{-3+\varepsilon}.
\]
This includes \(\rho=\sigma\). Both raw tuples are units and already satisfy equality modulo \(p\), so every tuple pair has the same smooth lift factor. It follows that
\[
 \sum_{C,\rho}|m_C(\rho)-\bar m_C|^2\ll\epsilon_n n^5 p^{-3},\qquad
 \sum_{C,\rho}|m_C(\rho)|^2\ll n^5p^{-3},\qquad
 \sum_C\bar m_C^2\ll n^5p^{-6}.
\]
These are before any synthetic projection. For example the first estimate follows by canceling the common diagonal, average, and cross Gram main terms, and summing over at most \(p^4\) raw states. The original physical source weights are dominated in absolute value by this true unweighted folded norm.

Replace only the target raw weights with \(\bar m_C\) in each bin, retaining its fixed first-chord residue gauge if present. The operator \(O(p^{7/4})\) on true raw states bounds the total signed error by \(O(\sqrt{\epsilon_n}\,n^5 p^{-5/4})=O(n^5p^{-3/2})\); Cauchy over the actual \(C,a\) bins uses norms independent of the individual bin-mode choices. The reference main term is bounded by the complete one-source estimate in §1 times
\[
    \sum_{C,a}\bar m_C\,m_{C,a}
        =\sum_C |\mathcal R_{C\bmod p}|\bar m_C^2
        \ll p^3\sum_C\bar m_C^2
        \ll n^5p^{-3}.
\]
This gives (1), including arbitrary actual source gauges. Additional target gauges that depend on the *exact* first-chord integers, not only those two residues, need not preserve the displayed Gram mean under projection and were not used.

The actual positive unit box and true raw signed-alias counts are as in the ordinary interval test. Each alternate bad denominator after freezing \(E,u,v\) leaves only boundedly many points on the second chord; all such joint exclusions and if needed the alternate zero numerator/chart exclusions cost \(O(n^5/p^2)\) by the same finite raw count times \(\mathcal K_p\). Exact \(t=0\) costs \(n^{4+o(1)}\). One makes these joint modifications by absolute comparison, not by inserting an arbitrary bad graph into the raw operator. The gain in (1) is a genuine fifth-scale diagnostic; it makes no claim about polynomial \(p\) or a fixed-power excess.

[Finite regression](../experiments/check_support_alternate_hks_interval_null.js) checks the exact residue factor, honest surviving branches under both absolute additive phases, and small complete mixed sums; the true integer normalization is the analytic argument above.
