# Every fixed Mellin order on the actual signed cut and the same quantitative auxiliary board

**Main unrestricted eighth moment OPEN.** This extends the audited [same-cut quadratic sieve](https://github.com/Su-long-ai/math/blob/3cd04adf7b134abe78b99e17a304afe42ff9be65/notes/support-original-combined-word-nested-square-sieve.md) and the [main quantitative two-word board](https://github.com/Su-long-ai/math/blob/d0cd2a46/checkpoints/original-joint-literal-sign-tables-quantitative-common-prime.md) to every **fixed** \(m\ge2\), including composite and prime-power orders. The bank is auxiliary; none of its primes is substituted for the actual old \(p\mid t\).

## 1. Per-character bound even for a reducible Kummer cover

Here is the elementary twist argument used instead of assuming a primitive divisor. Let \(X^\circ\) be a smooth geometrically integral affine open of fixed bounded complexity over \(\mathbb F_q\), of dimension \(r=1\) or \(2\), and \(R\) a unit rational function of bounded degree there. Take \(q\equiv1\bmod m\) and a primitive order-\(m\) character \(\chi\). If \(R\) is not an \(m\)th power in the geometric function field, then
\[
                  \left|\sum_{x\in X^\circ(\mathbb F_q)}\chi(R(x))\right|
                         \ll_{m,\deg X,\deg R} q^{r-1/2}.
\]
Crucially, \(R\) may still be a proper \(d\)th power for a divisor \(1<d<m\), and its witness valuation need not be coprime to \(m\).

For \(a\) through representatives of \(\mathbb F_q^\times/(\mathbb F_q^\times)^m\), count the actual twists \(Y_a:z^m=aR(x)\) in \(X^\circ\times\mathbb G_m\). Their varying constants are bounded-degree data. Over the algebraic closure the components are disjoint (finite étale over a smooth base), and \(\mu_m\) acts transitively on their set. The common stabilizer has size \(>1\) since the geometric function is not an \(m\)th power; there are fewer than \(m\) components. On identifying the geometric twists by a chosen \(m\)th root of \(a\), Frobenius changes by the element \(a^{(q-1)/m}\) of \(\mu_m\). Thus the number \(c(a)\) of geometrically integral components fixed by arithmetic Frobenius is invariant under shifting the twist class by the stabilizer. Components moved by Frobenius contribute no rational points on this open. The uniform [Lang–Weil estimate](https://doi.org/10.2307/2372655) gives
\[
              \#Y_a(\mathbb F_q)=c(a)q^r+O(q^{r-1/2}).
\]
Now \(\sum_x\chi(R(x))=m^{-1}\sum_a \chi(a)^{-1}\#Y_a(\mathbb F_q)\). Its \(q^r\) main term vanishes because the primitive \(\chi\) is nontrivial on the nontrivial stabilizer. This justifies the bound even if the twist counts themselves can have nonconstant main terms. The same proof permits removing a bounded set of divisor and singularity cuts before forming the cover. At \(r=1\) it is the usual curve Weil estimate.

## 2. Exact word, actual bit lengths, and the prime window

In the audited [curve geometry](https://github.com/Su-long-ai/math/blob/cc4f9024127a8cdbd0855ecd5026fcb75ef9dc81/notes/support-original-combined-word-curve-ramification.md), every successful private point was chosen **off** the old determinant \(D=jk-rs\) and all the other zeros of \(I\); \(H'\) has a simple pole there and \(I\) is a unit. The same is true along the full-surface private divisor \(B=b-(a-A)\). The companion source's two words are generically both units at that point/along that divisor, with the same bounded exceptional rows as before. Thus for any nonzero pair \((u,v)\in(\mathbb Z/m)^2\) with \(u\ne0\), the literal relative word
\[
  \frac{H'(E,F)^u I(E,F)^v}{H'(E',F)^u I(E',F)^v}
\]
has valuation \(-u\not\equiv0\bmod m\) at the verified private place. The component-twist lemma yields the **same** individual relative bounds \(O(q^{1/2})\) on curves and \(O(q^{3/2})\) on surfaces. This works if \(\gcd(u,m)>1\) as well. This statement uses the existing arithmetic cold-curve cuts, not a blanket claim on all elliptic or singular carriers. When \(u=0,\ v\ne0\), use instead the exact one-coordinate projective Paley factor of \(I\) on the same \(C\)-cut: the Fourier Gauss bound \(\sqrt q\) is valid for every nonprincipal \(\chi^v\), regardless of its order.

Take representatives \(0\le u,v<m\). The rational word \(W_{u,v}=H'^u I^v\) has numerator and denominator of height \(M^{O_f(m)}\); every relevant raw undefined factor before reduction also has fixed polynomial height. Forecasts are nonzero rational numbers of fixed polynomial height, separately chosen by the two physical shores, allowing both fixed true heads and \(C\) and no concealed mixed native label. Take one auxiliary dyadic bank
\[
            \mathcal P_m=\{q\in[Q,2Q]:q\equiv1\bmod m\},\quad
            Q=n^c,\qquad |\mathcal P_m|\asymp_m Q/\log Q.
\]
The [fixed-modulus prime number theorem](https://kskedlaya.org/ant/chap-errorbounds2.html) applies after choosing \(c>0\) small in the original nested proof and then \(n\) large relative to the fixed \(m\) and curve degrees. Pick any one primitive character \(\chi_q\) of order \(m\) at each such prime. A true \(m\)th power of the forecast-normalized word tests as 1 at all but \(O_{f,m,c,C_0}(1)\) bank primes, by the **actual** word, denominator, model and forecast heights. This is the first required nonempty full prime window, not a prime conditioned on the old divisibility event.

The same masks as the quadratic proof are used: ignore a moving factor that belongs to an **unused** letter when forming the single-word finite kernel unless it is a valid unary restriction. On the proper integrals one can impose all raw guards for both letters by changing at most the stated number of prime tests per physical edge. Square the **absolute value** of the complex bank sum. Expand over full compatible roster products first; cross terms are \(K_{q_1}\otimes\overline{K_{q_2}}\), and phase weights from rational forecasts or from later frozen peers are unary of modulus at most one. Nested Walsh deletions, the actual \(V/U\) balancing, and the geometric operator exponents are unchanged. In particular whenever \(T\ge n^{5+\delta}\), \(M\le n^{C_0}\), there is \(\sigma>0\) with
\[
 \sum_{\rm proper\ real\ pairs}
  \left|\,\frac1{|\mathcal P_m|}\sum_{q\in\mathcal P_m}
        A_{g,E,q}B_{g,F,q}\,\chi_q(W_{u,v}(E,F))\,\right|^2
        \ll T n^{-\sigma}.
\]
Here \(g=(C,a,b)\) is the real two-head group, and either separately chosen bounded weight may depend on \(g,q\). Thus both the rational \(m\)th-power forecast match count and the auxiliary nonconstant modes have a fixed power saving. For an \(m\)-power class \(W_{u,v}\), the radical product of its valuations nonzero modulo \(m\) outside any two early unary vocabularies exceeds a fixed power on power-all of the same hypothetical stock: enumerate a small outside radical, its \(m^{\omega}\) bounded exponent choices (subpower), and the earlier supported factors exactly as in the quadratic receipt.

## 3. Quantitative \(m\)-ary board and actual finite check

The second-moment proof of [d0cd2a46](https://github.com/Su-long-ai/math/blob/d0cd2a46/checkpoints/original-joint-literal-sign-tables-quantitative-common-prime.md) now applies with \(m^2\) symbols per cell instead of 4. Fix a board Fourier frequency once for all \(q\), choose one focal cell where it is nonzero, and freeze all other true vertices as functions of the exact \(C\)-level. Other factors separate into unary weights; the same frequency is tested at \(q_1\) and \(q_2\) in the squared average. The expected squared nonprincipal board coefficient is \(O(Tn^{-\sigma}/Z)\) in the original sampling law, \(Z\asymp T\). On proper boards at most \(O(k^2)\) primes fail the actual raw-open or requested nonzero old-lag exclusion: each exact word/lag has polynomial height and the bank primes are dyadically \(n^c\). Complete these absent signs arbitrarily and subtract their actual contribution after Fourier inversion. Exact improper boards are paid separately by the same union-of-real-cells argument in d0cd2a46. With \(s=k^2\le c_1\log n\) and \(c_1\) sufficiently small depending on fixed \(m\), every table in \((\mu_m^2)^s\) simultaneously occurs with relative error \(o(1)\) around \(m^{-2s}\) in the **one** polynomial dyadic bank, on power-all fully proper boards. A genuine marked-old-prime board mask can only be imposed through the explicit density condition of d0cd2a46; the desired table itself may be chosen after seeing the board because the Fourier conclusion is uniform over all tables. There is no native-mark lower.

The [literal fixed-order regression](https://github.com/Su-long-ai/math/blob/5003ba1c500121ec7a8f64e28664c38c975de572/experiments/support_original_fixed_order_cubic_prime_board.js) reuses the same physical sixteen-root \(C=1449\) board, distinct attached true lags and proper native primes. Its eight private valuation blocks are in four unimodular pairs, not just invertible modulo 2. For \(m=3\) it exhausts five consecutive dyadic auxiliary windows of primes \(q\equiv1\bmod3\) (also excluding actual lag and raw-word divisors); the first tested window with all \(3^8=6561\) tables is \([2097152,4194304)\), with 70135 accepted primes and each table seen 1–27 times. The previous dyad is missing 25 tables. These are exact finite counts, not the asymptotic size theorem. A separate exact \(m=8,q=97\) twist fixture checks the distinct geometric-component main terms for \(R(X)=X^d,\ d=1,2,4,8\); for \(d=2,4\) their nontrivial stabilizers indeed cancel the primitive Fourier coefficient despite unequal twist counts.
