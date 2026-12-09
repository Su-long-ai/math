# A single short ordinary square clock tests one explicit sign on the original bank

**The unrestricted cubic eighth moment is open.** Below the true crossed $H'$ and original $I$ are not changed. A common ordinary exponent, chosen from a polynomial-size range and nonprincipal at **every** assigned prime, extracts a weighted one-bit diagnostic. For comparison, the uncrossed port always gives a Gauss-scale response on an old-signed part without selecting on its additive output. The control is *not* evidence that the uncut crossed port has the same response.

## Elementary dyadic averaging lemma

Let all assigned odd primes lie in $[P,2P)$, $P\ge10$, and let $D$ consist of the positive odd integers $\le P/2$. Take three independent uniform $a,b,c\in D$ and the single ordinary exponent $u=(abc)^2\le P^6$. It is odd and a unit at **every** prime of the dyad, for every sample. For each $p$ in the dyad, every nonzero $h\bmod p$ and quadratic character $\chi_p$,
\[
 {\bf E} e_p(uh)={\tau_p\chi_p(h)-1\over p-1}
                    +O(\log(2P)/P),\qquad
 \tau_p=\sum_x\chi_p(x)e_p(x),\quad |\tau_p|=\sqrt p .
\]
This does not average over new choices of prime for any particular edge.

Here are the normalizations. For $\mu$ uniform on $D$, put $m_\rho={\bf E}_D\rho(a)$. Orthogonality gives $\sum_\rho|m_\rho|^2=(p-1)/|D|=O(1)$. For nonprincipal $\rho$, completing the interval of odd residues using additive Fourier inversion gives $|m_\rho|\ll\log(2P)/\sqrt P$: the nontrivial Gauss transforms have size $\sqrt p$, and the sum of the absolute unnormalized geometric progressions of an interval of step $2$ is $O(p\log p)$, prior to the factors $1/(p|D|)$. The normalized multiplicative Fourier coefficients of $x\mapsto e_p(hx^2)$ all have magnitude $\le2\sqrt p/(p-1)$. An odd character gives zero by reflection; an even one is the square of a character, and $x\mapsto x^2$ turns its transform into two ordinary Gauss sums (a principal character contributes $-1$). Its constant coefficient is $(\tau_p\chi_p(h)-1)/(p-1)$. Multiplicative convolution cubes $m_\rho$; the total error is bounded by $O(P^{-1/2})\max_{\rho\ne1}|m_\rho|\sum|m_\rho|^2$, as asserted.

## Original port: a sufficient sign surplus, not a supplied one

On a physically marked graph each edge has its genuine assigned $p_e$, with $h_e=H'_e$ and $i_e=I_e$ both nonzero there. Freeze arbitrary original complex weights $b_e$ before this clock, allowing a source gauge, an old $Q$-mode and prescribed fresh readings; let $W=\sum|b_e|$. Then a single such odd square satisfies
\[
 \left|\sum_e b_e\, [e_{p_e}(h_e)\chi_{p_e}(i_e)]^u\right|
 \ \ge\
 \left|\sum_e b_e\,{\tau_{p_e}\over p_e-1}\chi_{p_e}(H'_e I_e)\right|
           -O(W\log(2P)/P).
\]
Indeed oddness fixes the quadratic character on the left; apply the lemma term by term, bound the $-1/(p-1)$ term, and take an outcome of at least the absolute mean. All edges keep their original weights and assigned primes. There is no fresh source gauge or target selection after seeing the tested sign. If the displayed diagnostic exceeds the source-pooled self plus the error by a power margin, this supplies an actual above-self nonprincipal joint coefficient. No assertion of that inequality is made. The residual arithmetic sign is precisely $\chi_p(ks)\chi_p(H'H_c)$: the first factor belongs to the original target at that prime, the second is truly mixed. No arbitrary sign correction depending on both quartets is allowed.

## Uncrossed control with the true sparse normalization

Write $j=a-y,\ r=A-Y,\ k=b-v,\ s=B-V$ and $C=f(a)-f(y)-f(A)+f(Y)$. The genuine complementary additive measurement on the same inputs is
\[
 H_c=C(jk-rs)/[(j-r)(k-s)],\qquad
 I=H_c(j-r)^2\,ks(k-s)^2 .
\]
Thus $H_c$ is live on this bank and $\chi_p(H_c I)=\chi_p(ks)$ exactly. Suppose $B=|\sum b_e|>0$ before any clock. Rotate this old signed sum to the positive real axis, partition by $p\bmod4$ and by $\chi_p(ks)$. One class has real sum $\ge B/4$; remove primes with negative within-class old real sum. This uses only the old weights and a true target bit, not the new additive test. Since $\tau_p/\sqrt p$ is the same unit on the chosen mod-four class (the classical quadratic Gauss evaluation) and $\sqrt p/(p-1)\asymp P^{-1/2}$, on this retained stock the control diagnostic has absolute value $\gg B/\sqrt P$. Hence an actual common odd square gives a control coefficient $\gg B/\sqrt P-O(W\log(2P)/P)$. We do not claim that every class, or the unselected original bank, has this lower.

For the [low-native actual bank](original-two-literal-native-probe-after-real-secondary-mixed-twists.md), after normalizing comparable edge weights to $\ll1$, $D_{\rm self}=\sum_E(\sum_{p,F}|b_e|^2)^{1/2}\le n^2\sqrt{W}$ since there are at most $n^4$ actual sources. If $B\gg W/(LQ)$ and $W\gg L^2 Q^2P n^4$ by a power, with $LQ\log(2P)\ll\sqrt P$ by a power, the control response exceeds this **source-pooled** self by a power even with that source fixed. This need not exceed the different self which separates $(E,p)$ before taking the square root; the comparison is not flush with every completed algebraic null. It is a universal Gauss contribution on the complementary port. Neither this benchmark nor a split on the tested original sign is the missing excess-specific lower. If instead the available old winner is scaled by an edge normalizing factor, normalize all of $B,W,D_{\rm self}$ together before applying the criterion.

The [single ordinary freezing exponent](original-one-ordinary-exponent-freezes-whole-secondary-bank.md) separately reifies these same native indices while keeping actual old/secondary phases and the original native quadratic value, using $1+K(u-1)$ on its compatible branch; the reified exponent need not be small. The polynomial size above is for the standalone original native quadratic–additive test with the other weights preassigned. This is distinct from the [previous common small divisor](original-common-growing-prime-vector-and-gauss-scale.md), which does not supply a single small unit word uniformly on different assigned primes.

[Physical regression](https://github.com/Su-long-ai/math/blob/b650bd5cf068a7619249c724f542bfc2e2c53db4/experiments/original-square-clock-native-sign-diagnostic.js) checks the exact complete Gauss formula, the slowly incomplete common clock, and the complement identity on genuine eight-distinct-root integral lags for $p=47,53,59$. On those 80, 96 and 112 live orientations the two signs of $\chi_p(H'H_c)$ occur 24:56, 24:72 and 64:48, respectively. These small populations neither certify nor disprove the needed sign surplus.

**Next decisive check:** bound the actual old signed $\chi_p(H'H_c)$ statistic (with the target bit retained) on the same sparse bank, or directly count the remaining records. Equidistribution on the complete one-prime curve and balance after choosing new weights do not answer it.