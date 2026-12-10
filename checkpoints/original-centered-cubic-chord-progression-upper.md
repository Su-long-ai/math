# All actual cubic chords on a centered progression cost only its index length to the two-thirds

**Unrestricted scalar eighth moment OPEN.** This is an absolute arithmetic estimate at unrestricted raw height, with a consequence on every physical high band, not a heuristic about typical lags. Let \(f(x)=x^3+\kappa x\) after the usual fixed affine change of the true input/output lattice; \(A\) has \(n\) genuine roots of polynomial height \(M\), \(L=M^{o(1)}\). For **any** positive integer stride \(q\) and \(H\ge1\),
\[
 \boxed{\quad \#\{(x,y)\in A^2:0<|f(x)-f(y)|\le qH,\ q\mid f(x)-f(y)\}
               \ll L H^{2/3} .\quad}                                      \tag{1}
\]
The estimate counts ordered physical chords, not distinct score names. For full \(A=[1,N]\) at stride one and \(H\asymp N^3\) its exponent cannot be lowered. A translate inside (1) is not free. The accompanying spectral statement below *does* allow arbitrary translates because it only needs differences within that progression.

Write \(d=jW,\ j=x-y\ne0,\ W=x^2+xy+y^2+\kappa\ne0\), and \(X=x+y\), so \(4W=j^2+3X^2+4\kappa\). All relevant \(q\) are of polynomial height: if \(q\) exceeds the whole score diameter there is no nonzero marked chord. Split \(q=q_1q_2\) so \(q_1\mid j,\ q_2\mid W\) (one may take \(q_1=\gcd(q,|j|)\)). Put \(a=j/q_1,\ b=W/q_2\), nonzero integers with \(|ab|\le H\). Sum over \(L\) possible factorizations of \(q\).
* For \(0<|a|\le H^{1/3}\), the exact \(j=q_1a\) is fixed. As one endpoint varies, \(W=3y^2+3jy+j^2+\kappa\) is a genuine integral quadratic. It lies in the progression \(q_2[-H/|a|,H/|a|]\). [Bourgain–Demeter, Theorem 0.1](https://arxiv.org/pdf/1811.11919) gives \(L(1+\sqrt{H/|a|})\) possible integer \(y\), uniformly in \(j\) and translation. Summing over signed \(a\) costs \(L H^{2/3}\).
* Otherwise \(0<|b|\le H^{2/3}\). For each exact \(W=q_2 b\), the equation \(x^2+xy+y^2=W-\kappa\) is a fixed positive definite Eisenstein norm. A positive represented integer of polynomial height has \(L\) representations by the ordinary divisor bound in the Eisenstein integers; zero gives only \((0,0)\) and a negative target gives none. This costs \(L H^{2/3}\) in total. Neither positivity of \(W\) nor a perfect cubic residue on \(A\) has been assumed.

For an original fixed nonmonic cubic the affine output change scales differences by a fixed nonzero integer \(c\); \(d_\mathrm{orig}\in q[-H,H]\) maps into the same index window at stride \(|c|q\) in (1). The affine input map is injective, so restricting to the inherited lattice cannot increase the bound. A bounded multiplicity of zero score difference can be added as \(O_f(n)\) when needed.

## Consequences on the actual scalar spectrum

Let \(F=\sum_{x\in A} e(f(x)\theta)\), \(|F|\ge V\) on an actual measurable band \(\Omega\) of measure \(\mu\), and \(c_t=\mu^{-1}\int_\Omega e(t\theta)d\theta\). For **any** arbitrarily translated arithmetic progression \(U\) of length \(H\) and any nonzero integer stride,
\[
          \boxed{\quad \mu\sum_{t\in U}|c_t|^2
                        \ll L\,(n+H^{2/3})/V^2 .\quad}                    \tag{2}
\]
Set \(B(\theta)=\sum_{t\in U}\overline{c_t} e(t\theta)\), \(S=\sum_U|c_t|^2\). Jensen on the original band gives \(\int |F|^2|B|^2\ge\mu V^2 S^2\). But the absolute row sum of \((r_{f(A)-f(A)}(t-t'))_{t,t'\in U}\) is \(O(n+L H^{2/3})\) by (1) applied to *the differences*, so Schur bounds the same integral by \(O((n+L H^{2/3})S)\). More generally one may replace \(H^{2/3}\) by \(\sum_i H_i^{2/3}\) for any set \(U\) whose nonzero differences are covered by a union of centered progressions \(q_i[-H_i,H_i]\); no common translation of \(U\) is required.

For a translated real comb \(D=I+\{a/q:0\le a<q\}\) with interval length \(|I|=\ell/q,\ 0<\ell\le1/2\), direct orbit integration on the true circle and (1) give
\[
                   \int_D |F|^2\ll L(n\ell+\ell^{1/3}).                  \tag{3}
\]
Only differences \(d\) divisible by \(q\) survive; their coefficients are bounded by \(\ell\min(1,q/(\ell|d|))\). Split at \(|d|=2^i q/\ell\), use (1) with \(H\asymp 2^i/\ell\), and sum the geometric tail. In particular an interval in the actual high set has length \(\ll L/V^3\) when \(V^2\gg Ln\), and a true dominant \(\Omega\) with \(T\asymp_L\mu V^8\) requires at least \(T/(L V^5)\) such components. One real comb of mass \(\asymp\mu\) covers at most \(L(n/V^2+V^{10/3}/T^{2/3})\) of its total measure; e.g. the second term is at most \(n^{-2\delta/3+o(1)}\) when \(T=n^{5+\delta}\), \(V\le n\). The real measure fraction is also of course at most one. These estimates do not assert any individual gaps between adjacent frequency components or two-sided porosity.

## All-height extension of the prime–lag curve upper

In the [true prime–lag curve theorem](original-native-prime-lag-curve-menu-upper.md), the cost of every affine trajectory, even \(t=kp\) with intermediate slope and completely unbounded higher lifts, is now \(L(n+P^{2/3})/V^2\) by (2). Every such integral trajectory lies in an AP of index length \(O(P)\); no \(m\)-dependent endpoint deletion or near-top-height assumption is needed. Thus a common menu of \(J\) bounded-degree real curves in the original \((p,t)\) coordinates costs at most
\[
        L J\big(P^{-1}+\mu\sqrt P+\sqrt\mu+(n+P^{2/3})/V^2\big).
\]
In particular on a selectable superlinear bank \(P=n^{1+\beta}\), \(0<\beta<\min(1/2,\delta)\), the whole original signed-first absolute spectrum fraction is power-small for \(J\le n^{(1+\delta)/2-\epsilon}\) at **every height and amplitude** under the earlier dominance hypotheses (\(V^4\gg n^{3+\delta}/L,\ \mu\ll L n^{-1-\delta}\)). On banks with \(\beta>1/2\) use the displayed bound, or the stronger radial bound at known top height. For the earlier lag-shell \(H_0\) with \(|H_0|\le L n^{3-\delta}\) and \(\mu s^2 |H_0|\asymp_L1\), (2) also pays a subpower union of rank-one progressions of comparable size at all amplitudes when \(\delta>3/7\), by \(2-2\delta/3<(3+\delta)/2\). What remains is to control a general unstructured shell or to prove that it actually falls in such progressions/curves; neither follows from (1).
