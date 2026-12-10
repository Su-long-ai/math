# Concentrated real angular energy supplies an actual compact cubic root block

**Scope.** This is an additional sufficient condition and a complementary suppression estimate, not an unconditional supply of compactness. The source is one true cubic alphabet \(A\) of \(n\) actual raw roots and polynomial height, not a finite-field surrogate. Let \(F(\theta)=\sum_{x\in A}e(f(x)\theta)\), \(f\) a fixed integral cubic. Let \(\Omega\) be a genuine amplitude dyad of measure \(\mu\), \(V\le |F|<2V\) there. Write
\[
 c(d)=\mu^{-1}\int_\Omega e(d\theta),\quad A_j=\sum_{d\in\mathbb Z}|c(d)|^{2j},
 \quad a=\log_n V,\quad b=1-a,\quad \beta_\Omega=\log_n(\mu V^8).
\]
We assume \(\mu V^8\ge n^{5+\sigma}\), \(0<\sigma\le1\) fixed. In exponent comparisons put \(\sigma_\Omega=\beta_\Omega-5\ge \sigma\). Subpower errors are denoted by \(L=n^{o(1)}\); any stated strict inequality of exponents is used with a fixed positive margin. The usual cubic nonzero score-difference divisor bound gives \(T_4\ll Ln^2\), hence \(\mu V^4\ll Ln^2\), \(a\ge(\beta_\Omega-2)/4-o(1)\), \(0\le b\le(1-\sigma_\Omega)/4+o(1)\), and \(A_1=\mu^{-1}\) by Parseval. In particular \(E(\Omega)=\|1_\Omega*1_{-\Omega}\|_2^2=\mu^4A_2\).

For the **complete** dyad, \(\Omega\) is the union of \(O(M^3)\) intervals: \(|F|^2\) is a real trigonometric polynomial of degree \(O(M^3)\), and each of its two threshold equations has \(O(M^3)\) solutions unless it is constant. It is nonconstant here since there are at least two distinct true scores with positive weights. Thus \(|c(d)|\ll M^3/(\mu|d|)\) for \(d\ne0\) by direct integration interval by interval. Any \(|c(d)|\ge n^{-\eta}\) for fixed \(\eta\) has polynomial height. The proof also works with a measurable sub-band provided the spectral mass hypothesis is required on a polynomial-height frequency window. For such a sub-band a later native receiver uses the **newly recomputed full symmetric dyad of the new root alphabet**, not a silently symmetrized law on the old source.

## 1. Quantitative high-angular-energy branch

If
\[
                     \mu A_2\ \ge n^{-\gamma_0},
                  \qquad 0\le \gamma_0\le \sigma^2/10^7 ,
 \tag{1}
\]
there exists a true subalphabet \(B\subset A\) of \(m\ge n^{0.49}\) actual roots and an ordinary integer container \(X\) with
\[
 f(B)\subset v+X,\qquad |X|\le m^{3-\sigma/2},\qquad
 |X+X|/|X|\le m^{(\sigma/2)^2/10^4}.
 \tag{2}
\]
Consequently \(B\) has its **own** genuine high band on which the unrotated signed six-reading native \(p^2\) subboard lower bound exceeds the complete exact-zero unweighted \(O(Lm^4)\) self term by a fixed power. This conclusion about \(B\) does not replace the original alphabet or band in a theorem that demands them unchanged.

### Spectral dyad, integer walk, and the BSG input

Parseval kills the light tail:
\[
 \sum_{|c(d)|<n^{-\gamma_0/2}/\sqrt2}|c(d)|^4
                       \le (2\mu)^{-1}n^{-\gamma_0}.
\]
Therefore a real integer spectral dyad \(S\) with fixed argument sector satisfies
\[
 \tau\le|c(d)|<2\tau,\quad
 \tau\ge n^{-\gamma_0/2-o(1)},\quad
 C_S:=\sum_{S}|c(d)|^2=\mu^{-1}n^{-\gamma},\quad
 0\le\gamma\le\gamma_0+o(1).
 \tag{3}
\]
Indeed the large-coefficient \(L^2\) mass is at least its \(L^4\) mass; pigeonhole among \(O(\log n)\) dyads and four fixed sectors. Let \(N=|S|\), and \(P=1_S/N\). Its real-circle Fourier mean on \(\Omega\) has modulus \(\gg\tau\) by the sector condition. Here multiplying the entire Fourier value by a scalar to check a sector is not rotating an angle. If \(\Omega=-\Omega\), just select one of the two real signs. The spectral labels \(S\) themselves need not be physical chord labels.

Let \(P_j=P^{*j}\), \(u_j=\|P_j\|_2^2\). We have \(u_1=1/N\asymp\mu n^\gamma\tau^2\), \(\|P_2\|_\infty\le u_1\) by Cauchy on ordinary \(\mathbb Z\), and \(u_4=\int|\widehat P|^8\gg\mu\tau^8\) by Jensen on the same real \(\Omega\). The positive dyadic-height decomposition of \(P_2\) has only \(O(\log n)\) possible nonempty levels: support has polynomial height and uniform-source coefficients are positive multiples of \(N^{-2}\). Since \(\|\widehat{P_2}\|_4^4=u_4\), Minkowski gives one ordinary integer level \(Y\) of height \(w\le P_2(d)<2w\) with
\[
                       w^4 E_{\rm add}(Y)\gg u_4/L.
\]
No arbitrary sign is discarded inside a Fourier convolution. As \(w|Y|\le1\), this gives \(w\ge u_4/L\), \(|Y|\le L/u_4\), and \(K_Y:=|Y|^3/E_{\rm add}(Y)\le Lw/u_4\le Ln^\gamma\tau^{-6}\).

Use the actual **integer** Balog–Szemerédi–Gowers input [Reiher–Schoen, Theorem 1.2](https://link.springer.com/article/10.1007/s00493-024-00092-5) at a fixed tolerance: it supplies \(X\subset Y\) with \(|X|\gg|Y|K_Y^{-1/2}\) and \(|X-X|\ll K_Y^4 |X|\). Plünnecke's inequality gives plus doubling at most \(O(K_Y^8)\). Moreover
\[
 P_2(X)\gg \frac{w|Y|}{\sqrt{K_Y}}
   =\frac{w\sqrt{E_{\rm add}(Y)}}{\sqrt{|Y|}}
   \gg L^{-1}\sqrt{u_4/w}
   \gg L^{-1}\tau^3n^{-\gamma/2}.
 \tag{4}
\]
The last inequality uses \(w\le u_1\). This calculation is why an actual dyadic level and the quantitative BSG dependence matter.

### Translate first; recover actual roots by the Schur mass identity

The **integer** identity \(P_2(X)=\sum_{z\in S}P(z)P(X-z)\) supplies one translate \(S'=S\cap(X-z)\) with \(|S'|/|S|\ge P_2(X)\). Because (3) is a single dyad, \(C_{S'}:=\sum_{S'}|c(d)|^2\gg C_S P_2(X)\). This step preserves **spectral** mass; the following step, rather than an assumption about BSG, is what supplies real roots.

On the original \(\Omega\) use \(Q(\theta)=\sum_{s\in S'}\overline{c(s)}e(s\theta)\). Then \(\mu^{-1}\int_\Omega Q=C_{S'}\). With the genuine multiplicities \(r(d)=\#\{x,y\in A:f(x)-f(y)=d\}\),
\[
 \mu V^2 C_{S'}^2\le\int |F|^2|Q|^2
       \le 4\tau^2\sum_{s,t\in S'}r(s-t).
\]
The upper is the true integer Fourier expansion with coefficientwise absolute values. Since \(C_{S'}\asymp\tau^2|S'|\), the true chord sum is \(\gg\mu V^2C_{S'}|S'|\). Set \(m_v=\#\{x\in A:f(x)+v\in S'\}\). Exact double counting gives
\[
 \sum_v m_v=n|S'|,\qquad
 \sum_v m_v^2=\sum_{s,t\in S'}r(s-t).
\]
Thus some ordinary \(v\) has \(m_v\gg\mu V^2 C_{S'}/n\). Take **all those real roots** as \(B\); no canonical root per integer score, and no independence of a postselected set from the spectrum, is needed. Scores of this one actual \(B\) lie in \(X-z-v\). Equations (3)–(4) now give
\[
 \begin{split}
 m&\ge n^{2a-1-3\gamma/2-o(1)}\tau^3
       \ge n^{2a-1-3\gamma_0-o(1)},\\
 |X|&\le L\mu^{-1}\tau^{-8}\le n^{8a-\beta_\Omega+4\gamma_0+o(1)},\\
 |X+X|/|X|&\le L n^{8\gamma}\tau^{-48}\le n^{32\gamma_0+o(1)} .
 \end{split}
\]
The spare exponent in \(m^3/|X|\) is \(\beta_\Omega-3-2a-13\gamma_0\ge \sigma+2b-13\gamma_0 >\sigma/2\). Also \(2a-1\ge(1+\sigma)/2-o(1)\), so \(m\ge n^{0.49}\). Finally \((32\gamma_0+o(1))/.49<(\sigma/2)^2/10^4\) in the given range. This proves (2).

## 2. A polynomial-doubling container is already enough for original signed six

This is the precise receiver used in (2). Suppose \(B\) is real, \(m=|B|\), \(f(B)\) lies in a translate of \(X\), and
\[
 |X|\le m^{3-s},\qquad |X+X|\le m^\kappa|X|,
 \qquad 0<s\le1,\quad \kappa\le s^2/10^4 .
\]
Let \(l=\lceil128/s\rceil+4\), \(\varepsilon=s/128\). Integer \(l\)-sum Cauchy and Plünnecke give \(T_{2l}(B)\ge m^{2l-3+s-l\kappa}\). On \(|F_B|<m^{1-\varepsilon}\), the bound \(T_8(B)\ll Lm^6\) gives \(T_{2l,\rm low}\le Lm^{2l-4}\), since \((2l-8)\varepsilon\ge2\). The high part is therefore the entire lower bound up to constants. As \(|F_B|\le m\), a genuine amplitude dyad of **this** alphabet has amplitude \(V_B\ge m^{1-\varepsilon-o(1)}\), and its own eighth-mass parameter
\(T_{\Omega_B}^*\ge m^{5+s-l\kappa-o(1)}\). The dyad is automatically symmetric; we do not claim it is dominant.

For an actual first-positive-mass chord dyad \(D\) on this band, \(\tau\ge m^{-2\varepsilon-o(1)}\). Use **all** of \(D\): it is already contained in \(X-X\). Fix the true \(2+2\) row \(C\)-layer, palettes and multiplicity before taking primes, just as in [the nondominant signed six subboard proof](https://github.com/Su-long-ai/math/blob/8503a835433e578da25cbb4b16fab7edae4d0e00/notes/support-nondominant-unrotated-native-signed-six.md). The middle positive layer has squared row count \(\ge T_{\Omega_B}^*/L\) because no extra compact chord cut is needed, and the signed block principal is \(\ge \tau^8T_{\Omega_B}^*/(LP)\). This keeps the sign of the sixth reading \(c_t\) exactly. Let \(P=m^\rho\), \(\rho=1+s/4\), \(k=\lceil8/s\rceil\), \(q=p^2\). For typical bank primes the **full signed convolution support of the selected board** has size
\[
 H\le 1+m^{3-s+4k\kappa-\rho+o(1)} ;
\]
indeed \(|kD-kD|\le |2kX-2kX|\le m^{3-s+4k\kappa}\), and each nonzero true integer in that fixed support has a bounded number of bank divisors. Since \(4k\kappa\le .0036s\), the support exponent is \(\le2-1.2464s<2\rho\). Principal removal in signed Parseval costs at most \(H^{1/(2k)}\le m^{s/8+o(1)}\). Using \(l\kappa\le .0133s\) and \(16\varepsilon=.125s\) gives a nonprincipal positive unrotated coefficient at least \(m^{4+0.48s-o(1)}\). The complete unweighted exact self term is \(O(Lm^4)\). This remains a **selected signed board**, not the full unweighted stock.

## 3. Fixed-power spectral dichotomy and the genuinely dispersed side

The above criterion \(\mu A_2\ge n^{-\sigma^2/10^7}\) is convenient but deliberately conservative. There is a stronger **truncated-spectrum alternative**. Fix \(\gamma\ge0\) with \(d_*:=\sigma_\Omega+2b-3\gamma>0\) by a fixed margin. Then one can fix a sufficiently small **positive constant** \(\eta\) so that
\[
             \sum_{|c(d)|\ge n^{-\eta}}|c(d)|^2
                       \ge \mu^{-1}n^{-\gamma}
 \tag{5}
\]
already supplies a true compact root alphabet going into Section 2. No passage to a slowly vanishing, non-power cutoff is needed for this dichotomy.

For clarity the two small parameters are chosen in order. Fix \(0<\epsilon\le d_*^2/(2\cdot10^6)\). Choose a fixed dyadic horizon \(J=2^{\lceil16/\epsilon\rceil+3}\) and then \(\eta=\epsilon/(4J)\). Select a magnitude dyad and argument sector in (5), losing only \(L\); call it \(S\) with \(C_S\ge\mu^{-1}n^{-\gamma-o(1)}\) and \(\tau\ge n^{-\eta}/2\). For uniform \(P\) on \(S\), \(a_j=\|P^{*j}\|_2^2=\int|\widehat P|^{2j}\ge\mu(\tau/\sqrt2)^{2j}\) by same-band Jensen. Thus for \(j\le J\), the nondecreasing exponents \(-\log_n a_j\) lie between 0 and \(\log_n\mu^{-1}+\epsilon+o(1)\le3+\epsilon+o(1)\). The total variation across the dyadic triples is at most twice this range. Some interior dyadic \(j\) therefore has \(a_{j/2}/a_{2j}\le n^\epsilon\), while \(a_{2j}\ge\mu n^{-\epsilon-o(1)}\). Repeat the actual dyadic-height/BSG step with \(P_j\) in place of \(P_2\), \(\|P_j\|_\infty\le a_{j/2}\) and its Fourier fourth mass \(a_{2j}\). It gives \(|X|\le\mu^{-1}n^{\epsilon+o(1)}\), doubling \(\le n^{8\epsilon+o(1)}\), and \(P_j(X)\ge n^{-\epsilon/2-o(1)}\). The exact convolution identity \(P_j=P_{j-1}*P\) again gives \(S'=S\cap(X-z)\) retaining the same fraction; the true score-star double count gives
\[
 m\ge n^{2a-1-\gamma-\epsilon/2-o(1)},\qquad
 3\log_n m-\log_n |X|\ \ge d_*-\tfrac52\epsilon-o(1).
\]
The amplitude lower bound and \(\gamma<(\sigma_\Omega+2b)/3\) imply \(m\ge n^{0.32}\) for large \(n\). Thus \(|X|\le m^{3-d_*/2}\) and normalized doubling exponent is at most \(25\epsilon+o(1)<(d_*/2)^2/10^4\), exactly the hypothesis of Section 2. This proves (5)'s positive alternative with genuine quantitative margins.

For its **dispersed** alternative use the original angular difference law of two independent draws from **one and the same** \(\Omega\), not a single angle substituted for their difference. With \(T=T_8(A)=n^{\beta_T+o(1)}\), let \(p_H\) be the actual normalized histogram of one integer score reading \(H\) on the full original eight-root stock and \(P_H=p_H*\widetilde p_H\). The true [multi-slot histogram bound and conditional mixed-mode inequality](https://github.com/Su-long-ai/math/blob/7292a8073932525d1fbc8f6223f1b09efa10c5f7/notes/support-cubic-two-high-angle-convolution-modes.md#2-actual-one-reading-differences-and-arbitrary-two-angle-modes) give \(\|P_H\|_\infty\le Ln^4/T\) for nonconservation, nonsingle-slot \(H\). Writing \(M_H=\sum_d P_H(d)|c(d)|^2\), failure of (5) gives
\[
 M_H\le n^{-2\eta}+Ln^4 T^{-1}\mu^{-1}n^{-\gamma}.
 \tag{6}
\]
A single-slot reading has a separately paid diagonal \(\ll p_*\) with \(p_*\le Ln^{1/2}T^{-1/4}\) and \(\sup_{d\ne0}P_H(d)\le Lp_*^2\), no larger in power than \(Ln^4/T\) for \(\beta_T\le6\). Thus (6) suppresses all nonconservation readings by a fixed power whenever \(8a-\beta_T-\beta_\Omega+4<\gamma\). Cauchy on the **same physical pairs** bounds the squared mixed mean by \(\sqrt{M_H M_J}\) for arbitrary preset \(|w_E|\le1\), so Markov and a sufficiently small coefficient-box union bound give typical pairs of actual high angles where all designated nonconservation mixed modes are small. The original conservation mode is identically constant and is **not** suppressed.

On a dominant dyad \(\beta_T=\beta_\Omega=\beta=5+\delta\) up to subpower errors, one can choose \(\gamma\) satisfying both strict inequalities whenever \(26a<7\beta-15\), equivalently \(a<(3+\delta)/4+(1+\delta)/52\). For \(\delta>5/8\) this reaches strictly beyond the previous unconditional suppression range \(a<\beta/6\), but it is a dichotomy: either a genuine compact-root receiver supplies the selected native signed above-self peak, **or** same-band mixed nonconservation modes are small. Neither outcome contradicts the scalar excess by itself.

If only the simpler statement \(\mu A_2\le n^{-\gamma_2}\) is given, Cauchy gives \(M_H\le\sqrt{(Ln^4/T)A_2}\) in the multi-slot case, since \(\|P_H\|_2^2\le\|P_H\|_\infty\). The corresponding direct range is \(8a-\beta_T-\beta_\Omega+4<\gamma_2\); in the single-slot case replace \(Ln^4/T\) by \(Lp_*^2\) off zero. A very small saving in \(A_2\) cannot automatically suppress arbitrary intermediate amplitudes. The remaining global task is to force a useful alternative or contradict it on the original stock, not merely to separate it from the conservation mode.


### A wider dispersed-side window for literal two-root readings

A genuinely read chord \(H=f(x)-f(y)\) on two specified slots (or a genuinely read same-sign two-root sum after removing its binary center) admits a stronger absolute histogram on the original eight-root stock. Outside its sole binary center, each score level comes from at most \(L\) pairs of real roots; completing the remaining six true slots costs at most \(T_6\le Ln\sqrt T\). The center itself has \(O(n)\) pair representations, hence its original relative mass costs at most \(q_0=Ln^2/\sqrt T\), power-small in the excess regime. Let \(p'_H\) be the histogram of noncentral records, still normalized by the original \(T\). Then
\[
 \sup_h p'_H(h)\le Ln/\sqrt T,\qquad
 \sup_d(p'_H*\widetilde p'_H)(d)\le Ln/\sqrt T.
\]
All bounds refer to this **actual two-root reading**, not to an arbitrary pair of unequal score slopes in the nonpure cubic.

In the dispersed alternative to (5) this yields
\[
 M_H\ \le\ O(q_0)+n^{-2\eta}
            +L n^{1-\beta_T/2}\mu^{-1}n^{-\gamma}.
 \tag{7}
\]
Indeed all normalized pairs in which a deleted row occurs cost at most \(2q_0\) and the rest split by \(|c|\). The version using only \(A_2\) replaces the last two terms by \(\sqrt{Ln^{1-\beta_T/2}A_2}\) by Cauchy. With one such component and any other fixed component, (7) suppresses the mixed two-angle mode via the same physical-pair inequality. This leaves arbitrary modes which have no such readout untouched.

For two such literal, disjoint-slot two-root readings \(H,J\) there is also a joint bound, after paying both centers. Fixed noncentral \((h,j)\) fixes four actual roots up to \(L^2\) choices, leaving a signed four-root coefficient at most \(T_4\). The joint normalized atom bound and its translated-pair bound are therefore \(Ln^2/T\). Where either \(|c|\) is below \(n^{-\eta}\) charge \(n^{-\eta}\); where both are large charge \(Ln^2 T^{-1} n^{2\eta} C_{\rm large}^2\), by Cauchy on each copy of the common spectral set. The same holds for a preset extra row weight \(|w_E|\le1\), using absolute pair weights dominated by the actual joint stock. This variant does not take a square root of two separate mode bounds.

On a dominant dyad, the common exponent window for these literal-chord variants and the compact alternative is
\[
 8a+1-\tfrac32\beta<\gamma<(\beta-3-2a)/3,
 \quad\text{i.e.}\quad
 26a<\tfrac{11}{2}\beta-6.
\]
For \(\beta=5+\delta\) this reads \(a<(43+11\delta)/52\), reaching beyond \(\beta/6\) when \(\delta>1/7\). The result is still a dichotomy and does not suppress the original conservation mode.
