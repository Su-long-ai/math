# Three resonant score offsets chosen by a genuine two-root pivot

This is an upper on a specified sector of the **original scalar eighth** count. The unrestricted problem remains open.

Fix an actual marked ordered pivot pair \((x_0,y_0)\), \(c=f(x_0)-f(y_0)\ne0\), and attach any three polynomial-height integers \(d_1,d_2,d_3\) with \(d_1+d_2+d_3=-c\). The offsets may depend arbitrarily on the two physical anchors but **not** on the modulus. The other three genuine pairs have chords \(u_i=f(x_i)-f(y_i)\) and \(u_i\equiv d_i\bmod q\) at some selected modulus \(q\), as well as the original exact equality \(c+\sum u_i=0\). Changing the pivot may change all offsets. Count actual octets, not independent score samples.

## 1. Exact pushed-forward frequencies and dyadic bound

For each used modular score class \(E\) (a union of at most \(L=M^{o(1)}\) genuinely good raw classes), suppose the component raw classes obey the true scalar bounds \(T_6(S)\ll L|S|^3\) and \(T_8(S)\ll L G |S|^4\), \(G\ge1\). By Minkowski the coarsened classes obey the same bounds up to \(L\). Assume \(q\) and the integers involved have polynomial \(M\)-height. Under these hypotheses the entire unmarked sector costs
\[
           O\!\left(L\left[n^5+n^{16/3}G^{1/3}\right]\right).
\]
For critical \(M\asymp n^2\) and large prime bank \(p\gtrsim\sqrt M\), the known good-derivatives leaf estimate has \(G\ll L n^{1/3}\), giving \(Ln^{49/9}\). This is useful as a relative excess estimate for \(T\ge n^{5+\delta}\) only when \(\delta>4/9\). More refined near-endpoint ranges appear below. The conclusion does not assume light colour loads.

Discard the \(O_f(1)\) actual roots for which \(f(x)=f(y)\) is possible at distinct integers; this is a fixed positive-definite binary quadratic constraint after dividing by \(x-y\). At one fixed such root the full equation costs \(O_f(T^{7/8})\ll Ln^{21/4}\), which fits the critical \(49/9\) bound; under the general formula above \(16/3>21/4\). A zero physical chord on the remaining alphabet is just an exact diagonal and costs \(nT_6\ll Ln^5\) in the unmarked original union, by \(T_4\ll Ln^2,T_8\ll Ln^6\). If \(u_i=d_i\ne0\) then the \(i\)-th two-root exact fibre is \(L\)-bounded by the physical cubic difference divisor estimate; the two other chords have prescribed total, with at most \(T_4\ll Ln^2\) representations. Summing over the \(n^2\) pivots costs \(Ln^4\). These branches cannot be indiscriminately marked with every modulus when all residuals vanish.

Now require all actual \(u_i\ne0\) and \(u_i-d_i\ne0\). Fix pivot and for each pair index \(i\) dyadically specify its two actual score-colour loads, with smaller \(a_i\ge1\), larger \(b_i\ge a_i\), and \(w_i=\sqrt{a_ib_i}\). At \(q\) let \(v_i(q)\) count the remaining true pairs in these dyads satisfying \(u_i\equiv d_i\bmod q\), without testing other slots. One score class has at most one score partner, so
\[
           v_i(q)\ll n a_i,\qquad \sum_q v_i(q)\ll L n^2.
\]
For the latter, each true nonzero shifted integer \(u_i-d_i\) has divisor-many moduli. In a compatible colour pair product the omitted exact relation and actual zero chord delete at most \(2\min(m_+,m_-)\) entries. When at least one size is at least four, at least half of the product remains; for sizes at most three a nonempty product has a bounded ratio between its full weight and the live count. Ignore empty product blocks. Thus its true product size is comparable to \(w_i^2\) wherever live.

Write \(R_{i,q}(\theta)=\sum e((u_i-d_i)\theta)\) over these real pairs. The frequency set is \(q\mathbb Z\setminus\{0\}\). The true original six-slot count at this fixed pivot and modulus is precisely the constant term of \(R_{1,q}R_{2,q}R_{3,q}\). Equivalently divide all three integer frequencies by the **same** \(q\): equation \(s_1+s_2+s_3=0\) holds with \(s_i=(u_i-d_i)/q\) in \(\mathbb Z\), not just in a finite ring. The product constant is not removable by nonconstant almost-orthogonality across moduli.

The physical cubic divisor bound at fixed nonzero \(u_i\), and then genuine leaf Hölder and Minkowski, give
\[
 \|R_{i,q}\|_\infty\le v_i(q),\qquad
 \|R_{i,q}\|_2^2\ll L v_i(q),\qquad
 \|R_{i,q}\|_3\ll L v_i(q)/w_i,\qquad
 \|R_{i,q}\|_4\ll L G^{1/4} v_i(q)/w_i.
\]
For the last two, use \(\|F_+F_-\|_3\le \|F_+\|_6\|F_-\|_6\), respectively \(\|F_+F_-\|_4\le\|F_+\|_8\|F_-\|_8\), in each actual block. The excluded exact and physical-zero terms have sup norm at most \(2\min(m_+,m_-)\ll w_i\) per block, so their subtraction is allowed. Distinct endpoints between different pairs can be dropped as a positive upper in the original constant term. All pair polynomials are defined at the same actual \(q\).

Set \(a_-=\min_i a_i\) and \(a_+=\max_i a_i\). For one pivot over all moduli and each set of dyads the respective \((\infty,2,2)\), \((3,3,3)\) and \((2,4,4)\) arguments give
\[
 \boxed{\quad L\min\left(n^3 a_-,\,\frac{n^4}{a_+},\,
                         \frac{n^{7/2}G^{1/2}}{\sqrt{a_+}}\right).\quad}
\]
For the second take the total \(\sum_q v_i(q)\) from the largest \(a_i\) and take \(na_j,na_k\) for the other two; \(w_i\ge a_i\) gives the result. For the third choose the largest \(a_j\) in one of the two \(L^4\) slots, take \(\sup_q \sqrt{v_j(q)}v_k(q)\) and use \(\sum_q\sqrt{v_i(q)v_j(q)}\ll L n^2\); divide by \(w_jw_k\ge a_ja_k\). Combining the first and third bounds yields \(Ln^{10/3}G^{1/3}\) per pivot. The whole sum over dyads and pivots has the claimed bound. In particular a light side in any pair (\(a_-\ll L\)), or a nearly full class on both sides of a pair (\(a_+\gtrsim n/L\)), does meet the \(Ln^5\) target. Imbalanced very large \(b_i/a_i\) improves the exact displayed norm bounds before replacing \(w_i\) by \(a_i\). The critical balanced bottleneck is \(a_i\asymp n^{4/9}\), not the very largest leaf. No independence among the shifted residue matches is assumed.

For a prime bank the exceptional possible inflection raw class (\(3a_f r+b_f=0\bmod p\)), with first derivative still a unit, may be kept without the \(G\) assumption for that class. Remove the one possible actual integer inflection root as above. Across primes the actual inflection-class endpoint load \(B_p\) satisfies \(\sum_p B_p\ll Ln\), by divisors of the nonzero **linear** expression at each actual root. Its fixed-offset partner score class has load \(H_p\), with \(\sum_{p:B_p>0}H_p^2\ll Ln^2\): nontrivial internal pairs are paid by nonzero exact score differences and singletons by \(\#\{p:B_p>0\}\ll Ln\). The cubic leaf sixth bound is still valid on the unit first derivative class by the \(O(1)\) true horizontal levels. The bad arm thus has \(L^3\) norm \(\ll L\sqrt{B_pH_p}\), while the other two can use \(Ln\) each. Hölder gives \(\sum_p\sqrt{B_pH_p}\le(\sum B_p^{2/3})^{3/4}(\sum H_p^2)^{1/4}\ll Ln^{5/4}\). The total cost \(Ln^{21/4}\) fits the \(49/9\) bound. Score coprimality/leaf guarantees for general composite strides are explicit hypotheses, not inferred from the prime exception argument.

## 2. Real intersection incidences of heavy palettes across two distinct primes

Here \(p\ge c\sqrt M\) and the modulus bank consists of distinct primes (or more generally pairwise coprime moduli with the same lower bound). Suppose \(K\) of these moduli each have at least \(R\) actual roots in raw colours containing at least \(m\) actual roots, \(1\le m\le R\le n\). Write \(E_{\rm raw}= \#\{x_1+x_3=x_2+x_4:x_i\in A\}\). If \(R m^3\) exceeds a sufficiently large constant multiple of \(n^2\), then
\[
 K \ll L\left(\frac nR+\frac{n^2\sqrt{E_{\rm raw}}}{R^2 m^2}\right).
\]
A bounded initial partition into physical intervals of length \(<c^2 M/8\) is harmless: for each prime retain one interval containing a constant proportion of its old marked mass in raw leaves of load still \(\gg m\) (discard light interval-class fragments, then pigeonhole); cap each prime's number of roots in \([R/C,2R]\) using only classes still of load \(\gg m\). This cap can be implemented by dividing true classes into groups of size comparable to \(m\) and choosing groups until the desired total is reached. If starting from score colours, at least half the mass in each colour lies in raw classes of comparable load, since a prime score has at most three original residue names.

Fix the retained physical interval and its sub-bank, and let \(S_p\) be its retained set at \(p\). For distinct \(p,q\), make the simple bipartite graph between their retained raw labels, with actual integer edges \(x\in S_p\cap S_q\). Simplicity follows from the interval length and the true \(pq\) pitch. There are \(O(R/m)\) vertices on each side. If \(KR\) is larger than a fixed multiple of \(n\), then average intersection size is \(\gg R^2/n\), by \(\sum_v (\#\{p:v\in S_p\})^2\ge (\sum_p |S_p|)^2/n\) and deleting the \(p=q\) terms. The assumption \(Rm^3\gg n^2\) ensures that this exceeds a fixed multiple of the bipartite \(C_4\) threshold \((R/m)^{3/2}\). Discard smaller graphs and use elementary double Cauchy (common-neighbor pairs) and Jensen. This gives
\(\sum_{p\ne q}C_4(p,q)\gg K^2 R^4 m^4/n^4\).
Each resulting cycle has four different actual integer edges. Its alternating sum is divisible by both moduli by cancellation in the raw residue rows, hence by \(pq\); the short physical interval forces the sum to be exactly zero. Conversely a true ordered rectangle has at most \(L\) modulus choices, using one nonzero adjacent difference for each modulus. This proves the asserted upper by \(LE_{\rm raw}\).

This applies directly to the troublesome part of the dyadic receiver when the actual \(v_i(p)\asymp n a_i\) and \(a_i\asymp m\) in the large arm: such a quantity requires \(\gg n\) actual roots in score colours of load \(\gg m\). In the balanced full-load range \(R\asymp n\), the usual divisor budget is \(K\ll Ln/m\); the real CRT bound improves it exactly above \(m>\sqrt{E_{\rm raw}}/n\) (up to subpower factors). At \(m=n^{4/9}\), an independently supplied \(E_{\rm raw}\le n^{3-\sigma}\) with \(\sigma>1/9\) is needed to improve the naive exponent. At raw-Sidon scale \(E_{\rm raw}\ll Ln^2\), it gives \(K\ll L(1+n/m^2)\); the elementary per-modulus cost \(\min(n^3,n^2m^2)\) then pays the balanced full-load bank whenever \(m\gg n^{1/3}\). The unconditioned \(E_{\rm raw}\ll n^3\) does **not** eliminate \(m=n^{4/9}\). Standard prime large-sieve at \(p\asymp\sqrt M\) gives only \(K\ll Ln/m\) in this setting; replacing the actual weighted raw energy by an unproved saving there is not harmless.

## 3. Genuine native four-root-lag interface

The exact residuals satisfy \(u_1-d_1+u_2-d_2=-(u_3-d_3)\ne0\). One may therefore use the native nonzero four-root lag \(t=u_1+u_2-(d_1+d_2)\), the *opposite actual pair* \(u_3\), and the same witness \(q\mid t\), with no independent re-sampling. But having \(q\mid t\) alone does not supply the separate original conditions \(u_i\equiv d_i\bmod q\). Moreover \((d_1+d_2)\) need not be an actual second quartet score unless known from the application. This note bounds a stock in which the three offsets are actually supplied after the real pivot; it neither builds them from an unrestricted excess nor yields a nonprincipal signed lower. The principal zero frequency is retained exactly, rather than removed by \(p\)-adic or Fourier centering.
