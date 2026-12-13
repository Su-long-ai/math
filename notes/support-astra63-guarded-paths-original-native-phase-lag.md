# Two guarded alternating paths at the true same native phase lag

**Original-ledger lower and decoding theorem, not an upper bound.** The actual phase lag, not a crossed auxiliary reading, is divisible by the retained native prime. On each book an alternating three-edge path now has both of its internal vertices uniquely tied to its two neighbors. In the full octet this pins one target vertex per book from the four source vertices and the short marks. The distinction from [guarded four-cycles at a crossed native reading](../checkpoints/original-true-cube-all-vertex-unique-lifts.md) is the native label: here it is the actual phase lag \(v\bmod\ell\).

Let \(A\) be \(n\) actual roots of polynomial height, \(f\) a fixed integral cubic injective on \(A\), \(F(\theta)=\sum_A e(\theta f(x))\), and \(G=|F|^4=\sum C_4(v)e(v\theta)\). Put \(T=\int G^2\), \(T_6=\int|F|^6\), \(H(d)=\int G(\theta)G(\theta+d)\), \(\lambda=\sqrt T/n^2\). Suppose \(T\ge n^{5+\delta}\), and set \(P\asymp\lambda n^{-\eta}\), \(0<2\eta<\delta\). Use a native prime dyad \(\ell\asymp Q\) at polynomial scale, with
\[
 QP\le \lambda^2 n^{-\kappa}\quad\text{for some fixed }\kappa>0 .
\]
In particular \(Q\asymp\lambda\) is allowed, and \(P^2>n\) by a power. All subpower factors may depend on the fixed exponents and \(f\). Fix \(L_0=n^{o(1)}\).

For almost every native prime \(\ell\) there are bounded nonnegative weights, fixed before the real shift is chosen, on proper actual octets with two alternating raw paths and exact book lags \(v,-v\), \(v\ne0,\ \ell\mid v\), so that their true signed sum at each \(d\) with \(H(d)\ge T/L_0\) is \(\gg H(d)/\ell\). The weights are up to \(n^{o(1)}\) per unlabelled octet. Within each ordered path \(a^+-b^--c^+-d^-\), \(b\) is the unique actual root allowed by the two neighboring vertices and their two marks; the same is true for \(c\). (The path in the other book can be oriented to put its own uniquely located negative vertex on the target side.) No bound on the number of mark tuples available before seeing the targets is asserted.

## 1. The class features and vertex guards

Use two disjoint positive-density banks of primes of size \(\asymp P\), outer bank \(\mathcal U\) and middle bank \(\mathcal V\). For each prime \(p\) split each genuine raw residue class into fixed actual blocks of size at most \(\lceil n/p\rceil\), with at most \(2p\) blocks in total. Each block label determines its residue. Let \(G_b(p,q)\) indicate that \(b\) is the unique actual root in the intersection of its \(p\)-block and its \(q\)-block. For each fixed \(b,p\) a rival belongs to the same \(p\)-block (at most \(O(n/P)\) candidates) and its nonzero raw gap must be divisible by \(q\). Consequently
\[
 1-\mathbb E_{q\in\mathcal V}G_b(p,q)\le
       \alpha,\qquad \alpha\ll n^{1+o(1)}/P^2,                   \tag{1}
\]
uniformly in \(b,p\). The two adjacent marks are distinct automatically since the banks are disjoint. Opposite outer labels, or labels in different books, need not be distinct.

Let \(a_x\) be the column vector on the outer class features with entry \(\sqrt{p/|\mathcal U|}\) at \(x\)'s genuine \(p\)-block, zero elsewhere. Let \(B_x\) map middle class features to outer class features and have entry \(\sqrt{pq/(|\mathcal U||\mathcal V|)}G_x(p,q)\) between the two true blocks of \(x\). All these features are real and entrywise nonnegative. Write
\[
 A_\theta=\sum_xe(\theta f(x))a_x,\quad B_\theta=\sum_xe(\theta f(x))B_x,\quad
 C_\theta=B_\theta^*A_\theta-\sum_x B_x^*a_x.
\]
Thus \(C_\theta=\sum_{a\ne b}e(\theta(f(a)-f(b)))B_b^*a_a\). The Fourier coefficient \(c_v\) of the genuine marked and guarded path polynomial is given by
\[
 \mathcal C(\theta)=\sum_v c_v e(v\theta)=\|C_\theta\|^2-E(\theta),\qquad
 E(\theta)=\sum_b\left\|\sum_{a\ne b}e(\theta f(a))B_b^*a_a\right\|^2 . \tag{2}
\]
Indeed in the square of \(C_\theta\) the two outer edges \(a,b\) and \(c,d\) are already between distinct roots; the inner product joins \(b,c\) at their common middle class feature. The term \(E\) removes precisely \(b=c\). The two \(B\)'s guard the two internal vertices. All coefficients \(c_v\) are nonnegative, \(c_{-v}=c_v\), and \(c_v\ll n^{o(1)} C_4(v)\), because after removing equal edges each of the three independent weighted prime averages is subpower for any fixed actual path by the raw divisor bound. These claims refer to literal paths, not merely admissible residue quadruples.

## 2. A one-path comparison with small physical error

Put
\[
 X(\theta)=\sum_{a\ne b}e(\theta(f(a)-f(b)))
                    \mathbb E_{p\in\mathcal U}p\,{\bf1}_{a,b
                    \text{ in the same true }p\text{-block}} .
\]
Cauchy across at most \(2p\) blocks implies \(X\ge |F|^2/2-O(Pn)\) pointwise, and \(X^2=\sum b_v e(v\theta)\) has \(0\le b_v\ll n^{o(1)} C_4(v)\), \(b_{-v}=b_v\). Test \(C_\theta\) against the middle vector whose entry at each \(q\)-block is \(1/\sqrt{2|\mathcal V|q}\). Its norm is at most one. The test is exactly \((X-R)/\sqrt2\), where \(R\) is obtained from the sum defining \(X\) by inserting \(1-\mathbb E_q G_b(p,q)\). Exact outer subtraction is important: there is no \(a=b\) term in \(R\). With \(r(v)=\#\{(a,b):a\ne b,\ f(a)-f(b)=v\}\), (1) gives
\[
 |\widehat R(v)|\le n^{o(1)}\alpha r(v),\qquad \widehat R(0)=0,\qquad
 0\le\widehat{|R|^2}(v)\le n^{o(1)}\alpha^2 C_4(v).              \tag{3}
\]
The divisor factorization of the true nonzero cubic gap gives \(\|r\|_\infty\le n^{o(1)}\); injectivity excludes its center. Also, if \(a\ne b\), each possible component of \(B_b^*a_a\) at the true \(q\)-block of \(b\) is \(O(n^{o(1)}\sqrt{q/|\mathcal V|})\): the remaining \(p\)-average only sees primes dividing the nonzero true raw gap \(a-b\). Hence each such vector has squared norm \(O(Pn^{o(1)})\), and
\[
 \widehat E(0)\ll Pn^{2+o(1)},\qquad
 0\le\widehat E(v)\ll Pn^{1+o(1)}r(v)\quad (v\ne0).              \tag{4}
\]
The latter follows by fixing \(a,a'\) with true score difference \(v\) and summing over \(b\). Therefore (2) and the unit-vector test yield the genuine one-sided comparison
\[
       \mathcal C(\theta)\ge \tfrac14 X(\theta)^2
                  -\bigl(E(\theta)+|R(\theta)|^2\bigr).        \tag{5}
\]
This is not a pointwise positivity claim about \(\mathcal C\).

## 3. Same real shift and same native lag; then put both paths on it

Use the nonnegative shifted average \(D_{\ell,d}(\theta)=\ell^{-1}\sum_{j\bmod\ell} X(\theta+d+j/\ell)^2\). The \(j=0\) term, on the common original two-endpoint bright set, gives
\(\int X^2D_{\ell,d}\gg H(d)/\ell\). Explicitly, set \(b^2=H(d)/(4\int G)\); points where either \(|F(\theta)|^2<b\) or \(|F(\theta+d)|^2<b\) together cost at most \(H(d)/2\). On the rest \(b\ge n\lambda/n^{o(1)}\gg Pn\), hence both \(X^2\)'s dominate a fixed fraction of their original \(G\)'s.

For typical \(\ell\) in its dyad, the error after multiplying (5) by \(D_{\ell,d}\) and integrating is uniformly in the *real* \(d\) at most
\[
 n^{o(1)}\left(Pn^4+\frac{PnT_6+\alpha^2 T}{Q}\right).          \tag{6}
\]
For the center use (3)–(4) and \(b_0\le n^{2+o(1)}\). For nonzero \(v\) use \(b_v\ll n^{o(1)} C_4(v)\), \(\sum_{v\ne0}r(v)C_4(v)\le T_6\) and the actual \(\ell\)-divisor average on \(v\); the center is never averaged this way. Markov may use a divergent subpower tolerance. By \(T_6\le(\int G\cdot T)^{1/2}\), all terms in (6) are power-small relative to \(H(d)/\ell\). The exceptional primes do not depend on \(d\). Removing the main comparison's own \(v=0\) term \(c_0b_0\ll n^{4+o(1)}\) now gives
\[
        \Re\sum_{\substack{v\ne0\\\ell\mid v}} c_v b_v e(-dv)
                      \gg H(d)/\ell .
\]
At each nonempty bin take \(a_v=\min\{K,b_v/c_v\}\) (zero if \(c_v=0\)). The exact nonnegative difference \(c_v b_v-a_v c_v^2\) is at most \(b_v^2/(4K)\). For a typical native prime,
\(\sum_{v\ne0,\ell\mid v}b_v^2\ll Tn^{o(1)}/Q\), again by the nonzero genuine divisor average. Choose \(K=n^{o(1)}\) sufficiently large in terms of this bound and \(L_0\), before seeing \(d\). The same signed lower therefore holds for
\[
             \Re\sum_{\substack{v\ne0\\\ell\mid v}}
                              a_v c_v^2 e(-dv).                \tag{7}
\]
This is the exact matching of *two actual guarded paths* on their true phase lag, not a product of two pointwise error estimates.

The per-octet mark weight is subpower since each of the six edge differences is nonzero and each of their prime averages is subpower on that genuine integer. Also \(a_v\le K\). Without marks, all identified-root octets cost \(O(nT_6)\) (same-sign equality is bounded by \(|F(2\theta)|\le n\)). Divisor averaging on the retained nonzero \(v\) costs another \(1/Q\) for typical \(\ell\), so absolute pruning is power-small compared to \(H(d)/\ell\). Finally the local guard and the two actual neighbor blocks give uniqueness before reading the interior vertex. For the second path reorder or reverse signs consistently to view its unique interior target as determined by its two source neighbors. The phase \(e(-dv)\) is invariant under \(d\mapsto d+j/\ell\), but no high unweighted \(H\) is claimed at those translated points.

The current missing step is a receiver for the **physical pair-sum fiber after the two uniquely read targets**, with the prime marks chosen only from the four source roots and the original native phase. The lower above preserves the original displacement but does not itself give an early prime menu. At a fifth-scale fixture \(\lambda\approx\sqrt n\), the simultaneous strict margins \(P^2\gg n\) and \(P\ll\lambda\) fail; there is no unconditional fifth-scale counting claim.


## 4. Native phase reads the two path endpoints as well

Assume additionally \(PQ\ge n^{1+\xi}\) for a fixed \(\xi>0\), as holds at \(Q\asymp\lambda\). One can require every outer edge endpoint \(x\) to be the unique retained root in its pair of labels
\[
          (\text{true }p\text{-block of }x,\ f(x)\bmod\ell).
                                                                    \tag{8}
\]
Then the four source roots, the **six** actual auxiliary prime labels, and the retained original \(\ell\) determine all four integer target roots on the proper signed stock of (7). This is not uniqueness from the source roots and \(\ell\) alone.

To establish (8), fix \(0<\varepsilon<\xi\) and, for each native \(\ell\), discard the roots \(x\) with more than \(n^{1+\varepsilon}/Q\) *other* roots in their score residue \(\bmod\ell\). For every fixed \(x\), the genuine nonzero integer score gaps and the divisor average give a discarded proportion \(n^{-\varepsilon+o(1)}\) of native primes. Expanding the unsigned eighth moment of the discarded alphabet and marking any one of its eight literal roots shows that the average of this discarded-set eighth moment is at most \(Tn^{-\varepsilon+o(1)}\). Markov, followed by Hölder on the two shifted fourfold books, therefore keeps \(H(d)-o(T/L_0)\) on the retained alphabet \(A_\ell\), uniformly in real \(d\), for typical \(\ell\).

Keep the original fixed raw block partitions. For \(x\in A_\ell\), add the outer-feature mask \(J_x(p)\) that its \((p\text{-block},f(x)\bmod\ell)\) has just one actual root in \(A_\ell\). The potential rivals lie among at most \(n^{1+\varepsilon}/Q\) other roots in this residue. Their nonzero raw differences give, uniformly in the retained \(x\),
\[
       \mathbb E_{p\in\mathcal U}(1-J_x(p))
                 \ll \beta,\qquad
       \beta=n^{1+\varepsilon+o(1)}/(PQ)=o(1)
\]
by a fixed power. Put \(J_x(p)\) on the outer index in **both** \(a_x\) and \(B_x\), and work on \(A_\ell\). The feature identity (2) is unchanged and the guard estimate (1) still holds (it may keep the stronger uniqueness in all of \(A\) for interior vertices). Now \(X\) uses the indicator \(J_a(p)J_b(p)\) in addition to the \(p\)-block match. Its pointwise lower from class Cauchy and then bank Jensen is \(X\ge |F_b|^2/2-O(Pn)\), where \(F_b\) assigns weight \(\mathbb E_p J_x(p)\) to each retained root. The eighth moment of the change from this additional weight is at most \(\beta^8 T\), directly by the positive unsigned expansion and the uniform coefficient bound. Thus the main bright-set lower applies at the same real \(d\), using \(F_b\). All coefficient error upper bounds in (3)–(6), the clipping loss, and proper pruning are dominated by the corresponding coefficients and divisor costs from the **untrimmed** original \(A\). This is why the native dependent masks and alphabet do not invalidate the typical-prime step.

On a book \(a^+-b^--c^+-d^-\), the given source roots \(a,c\) and first two marks determine \(b\) by its guarded physical \(p,q\) block intersection. Then the phase lag condition gives \(f(d)\equiv f(a)+f(c)-f(b)\pmod\ell\), and the third mark gives the actual outer block of \(d\) from \(c\). Guard (8) determines \(d\). Apply this independently to the oppositely oriented second genuine book. At a fixed mark tuple this yields a partial map on the actual source quadruples; reversing the orientations gives the analogous reverse map. Its existence does not estimate how many mark tuples each source can encounter.

Finite [exact regression](../experiments/original_native_phase_guarded_paths.py) checks feature subtraction and a proper native-score fixture with forward and reverse integer decoding. It is not evidence of any asymptotic excess.
