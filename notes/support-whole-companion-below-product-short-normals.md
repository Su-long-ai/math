# Short-normal compression gives a below-product price for genuine whole-companion codes

**Unrestricted scalar proof OPEN.** This improves the actual sparse-name estimate in [the whole-companion supplier](https://github.com/Su-long-ai/math/blob/782c8c30efb12b33ece5237165e453589a0e12ba/notes/support-whole-companion-primes-sparse-name-price.md). Instead of freezing a prime product near \(M^{m_0}\) merely to price the last remaining \(m_0\)-name dyad, one may freeze a genuinely smaller product
\[
                       Q \ \text{near}\ M^{(1-\varepsilon_0/2)m_0-\theta}
\]
with fixed \(\varepsilon_0>0\) depending on the excess and height exponent, still pricing every code with \(\le m_0\) distinct whole companion indices. At a true fixed level the proof never uses the assignment from the individual prime to the early name. The genuine helper list, matched full three raw coordinates, and original five-known weight remain as in that supplier. Nothing here prices the remaining broad codes.

Work with \(f(X)=X^3+\kappa X\) in the usual fixed injective signed chart, \(T=E_8(A)\ge n^{5+\delta}\), \(M\le n^C\). All underlying raw coordinates have height \(O(M)\). The early helper list size is \(K=P^{2-\eta}\) rounded down at each level, \(m_0=\lfloor(\log n)^\alpha\rfloor\), \(P=n^{\beta/m_0}\), and \(\eta=\eta_0=c_0/m_0\) as in that proof. The five-known counts are \(U_S\); their original total is at most \(n^5\).

First remove all genuine levels \(S=f(k)\) for rational \(k\). In the monic integral normalization \(k\) must be integral and of height \(O(M)\), and fixed affine rational normalizations only give a fixed denominator. Holding two actual signed missing roots \(x,y\), the equation \(f(k)-f(z)=f(x)+f(y)\ne0\) has divisor-many pairs \((k,z)\). Hence \(\sum_{S=f(k)} R_S\ll L n^2\), and \(U_S\ll L n^3\) by the genuine opposite binary completion after fixing three of the five. This discards \(M^{o(1)}n^5\) original weight. On every remaining true exact level there is **no rational affine line contained in the cubic surface**: if all three rational direction slopes vary, Fermat's theorem for cubes prevents their leading cubic sum cancelling; otherwise there are exactly two opposite nonzero slopes, and their quadratic term forces the corresponding intercepts to be opposite too. The line would then have a fixed remaining coordinate \(k\) with \(S=f(k)\). In particular any affine rational line introduced below meets the true level in at most three points, including lines whose direction has a zero coordinate.

## 1. A weighted price for the actual skew-plane alternative

For every fixed nonzero primitive integer normal \(\mathbf a=(a_1,a_2,a_3)\) of polynomial height, let \(R_{\mathbf a}(S,h)\) count genuine triples on
\[
          f(x_1)+f(x_2)+f(x_3)=S,\qquad
          a_1x_1+a_2x_2+a_3x_3=h.
\]
There is a uniform elementary estimate
\[
                         \sum_{S,h} R_{\mathbf a}(S,h)^2\ll L n^3 .       \tag{2}
\]
We give the zero-component cases, since throwing every normal into three nonzero Fourier coefficients would be incorrect.

* If all \(a_i\) are nonzero, integrate the product of the three actual two-frequency factors \(\big|\sum_x e(a_i x\theta+f(x)\phi)\big|^2\) and use Hölder with exponents \(3,3,3\). The map \(\theta\mapsto a_i\theta\) preserves Haar, so each factor uses the ordinary linear/cubic sixth moment. At given real linear sum \(s=x+y+z\) and cubic score sum \(S\), the identity \(f(s)-S=3(x+y)(x+z)(y+z)\) gives divisor-many triples when nonzero. When it vanishes, some actual pair cancels and the remaining raw coordinate equals \(s\); the exceptional square-count over all \(s\) is \(O(n^3)\). Thus the sixth moment is \(O(L n^3)\).
* If exactly one component is nonzero, its fixed linear label enforces equality of the corresponding raw coordinates in the two compared triples, costing \(n\). The two remaining score-sum pairs contribute their ordinary fourth moment \(O(Ln^2)\), since a nonzero binary score has divisor-many representations and the zero cancellation branch costs \(O(n^2)\).
* If exactly two components are nonzero, write them as coprime \(a,b\) in the \(x,y\) positions and the unweighted position as \(z\). For two triples with equal labels, \(x-x'=bd,\ y-y'=-ad\) for a true integer \(d\). Put \(W=f(z')-f(z)\). If \(W\ne0\), then \(d\ne0\) and \(d\mid W\). With midpoint variables \(u=(x+x')/2,\ v=(y+y')/2\), the score equation is exactly
  \[
                 3b u^2-3a v^2 = W/d-\kappa(b-a)-(b^3-a^3)d^2/4.       \tag{3}
  \]
  For a nonzero right-hand side, fix \(z,z'\) (\(n^2\) possibilities), then divisor-many actual \(d\), then divisor-many pairs \(u,v\) by the uniform binary quadratic norm bound. One can clear the \(2,3\) denominators and multiply by \(b\), reducing to \(X^2-DY^2=N\ne0\) with coefficients of polynomial height. If \(D\) is a rational square use integer factors; otherwise work in the quadratic field, choose an ideal dividing \((N)\), and bound the possible unit ratios of polynomial height (uniformly for quadratic fields, unit rank at most one and nontrivial unit log height bounded below in fixed degree).
  
  If the right-hand side of (3) is zero and \(W\ne0\), choose \(d\) first among at most \(n^2\) actual differences from the \(x,x'\) slots; this determines the nonzero exact \(W\), giving \(L\) binary \(z,z'\) choices. With \(d\) fixed one true \(x\) reads \(x'\) and leaves at most two possible \(v\)'s. Thus this branch costs \(O(Ln^3)\), not \(n^4\). Finally \(W=0\) forces \(z=z'\) on the injective real palette. At fixed \(x,y\) the opposite pair \(x',y'\) has exact ordinary weighted sum \(a x+b y\) and exact score sum \(f(x)+f(y)\). Eliminating one variable leaves a nonconstant cubic or quadratic, except when \(a=b\) and that ordinary sum is zero. This is the two actual opposite-root cancellation pairs \(x+y=x'+y'=0\), yielding at most \(n^2\) choices before the common \(z\) factor. Thus this last case also costs \(O(n^3)\). This proves (2) in the potentially singular normal directions as well.

Now let \(\mathcal B_S\) be **any** at most \(K^2\) early planes at each true \(S\), with primitive normals of height at most \(H\), all chosen before a target is read (deduplicate identical planes at each level). A union bound and Cauchy give
\[
\begin{split}
 \sum_S U_S\sum_{\Pi\in\mathcal B_S}\#(\mathcal R_S\cap\Pi)
 &\le \left(K^2\sum_S U_S^2\right)^{1/2}
       \left(\sum_{\substack{0<|\mathbf a|\le H\\ \mathbf a\ \mathrm{primitive}}}
                    \sum_{S,h}R_{\mathbf a}(S,h)^2\right)^{1/2}\\
 &\ll K H^{3/2} L n^{5/2}\sqrt T .                                    \tag{4}
\end{split}
\]
Here \(\sum_S U_S^2\le E_{10}(A)\le n^2 E_8(A)=n^2T\): it is the original five-score polynomial squared, with absolute Fourier value \(|S_A(\theta)|^5\) before any removals, and \(|S_A|\le n\). Restricted five-root rosters only reduce the actual positive \(U_S\). The use of the tenth moment is crucial: replacing it by \(n^8\) would create an erroneous extra half-power at tiny excess. Also (4) uses the true finite normal menu \(H^3\) *globally*, not a free \(H\)-sized plane choice after the target.

## 2. Short linear words between two early names

For distinct early whole companions \(R_i,R_j\) put \(v\) equal to their primitive integer difference direction. (All three coordinates differ by the earlier true disjoint-list selection.) The lattice of integer normals \(\Lambda=v^\perp\cap\mathbf Z^3\) has rank two and covolume \(\|v\|\ll M\); a lattice basis completed by any integer vector pairing to 1 with \(v\) has determinant 1. By elementary planar lattice reduction choose two independent normals \(n_1,n_2\) with \(\|n_i\|\ll\lambda_i\), where the successive minima obey \(\lambda_1\lambda_2\ll M\). One may take the first primitive and shortest.

Fix \(\rho=1-\varepsilon_0\) with \(0<\varepsilon_0<1/2\). If \(\lambda_2\le M^\rho\), retain the two early linear words \(n_i\cdot(X-R_i)\), of evaluated height \(O(M^{1+\rho})\). Unless the target is on the actual pair line, at least one of these two values is nonzero. If \(\lambda_2>M^\rho\), retain just the first word, whose primitive normal is \(O(M^{\varepsilon_0})\). Mark its zero plane as an **early skew plane**, wholly determined by these two actual helper indices. There are at most \(K^2\) such planes per level. Remove the union of all these true planes on the original stock using (4) with \(H\ll M^{\varepsilon_0}\). In particular this does not require a merely combinatorial statement about the majority of names lying in one plane; the stronger actual union is paid. If the target is not in the removed union and not on any of its named pair lines, every early pair of its possible helper names has a nonzero retained word of the short stated height.

Given an unordered actual set of \(m\ge3\) early names, use one fixed connected cycle on these \(m\) vertices. For each cycle edge choose one nonzero short word as above; there are at most \(2^m\) possible choices, regardless of which history the target used at its primes. At every genuinely matched prime the target is congruent in all three raw slots to one actual chosen helper. Both cycle words incident to that helper vanish modulo this same prime. Thus the integer product \(Q^2\) divides the product \(N\ne0\) of the \(m\) short linear words (each is genuinely a physical raw linear condition, not a guessed residue).

For a global selected \(Q\) satisfying
\[
                     Q\ge M^{(1+\rho)m_0/2-\theta},\qquad m\le m_0 ,
\tag{5}
\]
the quotient \(h=N/Q^2\) has \(O(M^{2\theta+o(1)})\) possibilities, since all \(m\) words have size \(O(M^{1+\rho})\). We now need **two independent actual words** to read a line. If all of their normals were parallel, connectedness of the original cycle would place all selected original helper points in one same affine plane with primitive common normal. Every original matched prime would then divide that same nonzero normal evaluation at the target, whose magnitude is just \(O(M^{1+\rho})\), contradicting the much larger actual \(Q\) in (5). Thus two of the chosen genuine normals are independent. Their two integer values are signed divisors of \(Q^2h\), each of size \(O(M^{1+\rho})\). Use the same small-divisor Rankin estimate as in the [previous sparse-name price](https://github.com/Su-long-ai/math/blob/782c8c30efb12b33ece5237165e453589a0e12ba/notes/support-whole-companion-primes-sparse-name-price.md#2-price-an-unordered-group-of-actual-early-names-with-no-assignment-to-the-primes): \(N\) has height \(M^{O(m_0)}\), and counting divisors \(\le M^{2+o(1)}\) with exponent \(s=2\alpha\) gives at most \(M^{4\alpha+o(1)}\) choices each, not the unrestricted divisor bound. The two given affine values place the actual target on a rational affine line, with at most three exact genuine solutions on our levels. The zero-word pair-line cases cost \(O(m^2)\) separately. The \(m=1,2\) branches are excluded by the elementary nonidentical product bound when the chosen \(m_0\) is sufficiently large (and are otherwise directly handled at the corresponding height). Thus after the separately paid skew planes, each unordered name set contributes \(M^{2\theta+8\alpha+o(1)}\) actual triples, forgetting all assignments of its names to primes.

## 3. The same original weight pays both parts below the naive product scale

Freeze \(k\) genuine primes from the original shared-companion supplier with \(Q\) in (5), and with upper height \(M^{(1+\rho)m_0/2-\theta/2}\), by the identical bank averaging (choose \(\beta\) small relative to \(\theta\)). Since \(k=O_C(m_0^2/\beta)\) and \(\eta+\eta_0=2c_0/m_0\), choosing \(c_0\) sufficiently small retains positive original weight \(T'\gg T n^{-\delta_1}\) for a prescribed fixed \(\delta_1<\delta/8\). The five-known level rosters remain unchanged. The genuine skew-plane bound (4) with \(H\ll M^{\varepsilon_0}\) is \(o(T')\) by taking \(3C\varepsilon_0/2+\delta_1<\delta/3\) and the other parameters small; indeed \(K=n^{O(\beta/m_0)}\) and \(T\ge n^{5+\delta}\). It is proved on the full original stock and can be subtracted here with precisely this relative power.

The total remaining sparse branch is \(\ll n^{5+2\beta+C(2\theta+8\alpha)+o(1)}=o(T')\) by the actual at most \(n^{2\beta+o(1)}\) early unordered name sets per level and \(\sum_S U_S\le n^5\). This is now a **fractional improvement in the naive height threshold**: the elementary product argument would only force \(m\gtrsim(1-\varepsilon_0/2)m_0\) labels, whereas we price every \(m\le m_0\) below that higher threshold, at the same original positive normalization. The discarded skew charts are not an uncharged exact geometry alternative. The remaining codes with more than \(m_0\) actual distinct names are still unrestricted; they do not have a global menu price in this proof, so the main theorem stays open.

The [exact weighted sixth-moment regression](https://github.com/Su-long-ai/math/blob/99085e02dfec7246e154fb040e600299e4695a82/experiments/check_support_early_skew_plane_weighted_sixth.js) checks 21 original normal/cubic moment combinations, 247,483 actual paired tuples, 432 nonzero-score zero-norm cases and 20,577 zero-score reflection cases. The genuine raw shared-companion congruence fixture in the earlier note checks the independent exact input needed by the short-normal cycle. These tests verify identities and exception bookkeeping, not the asymptotic estimate by simulation.
