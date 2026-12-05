# A strictly nonprincipal quadratic sign on the actual commuting rainbow prime

**Summary.** There are two distinct assertions. (i) The [already supplied physical rainbow cells and their original unshifted mark](https://github.com/Su-long-ai/math/blob/25cb871d0568a1eb4adee1bbaddfac4e00abbabd/notes/original-all-axis-commuting-rainbow-prime-core.md) can keep a globally fixed prescribed quadratic sign in any fixed number of newly calibrated score ratios, **at their same actual q**, without losing their witnesses or inserting new raw roots. (ii) A new unshifted mark on the product of three far-pole calibrations can itself have prescribed negative quadratic sign at full original exponent, with the original exact \(p,t\) roster and weights. In both cases each calibrated ratio is the same actual rational in all three cuts. Neither statement provides a nonseparable original B09 lower or an unrestricted scalar bound.

## 1. The same actual edge, q, and all three cuts

In the notation of the rainbow source let \(a+e=b+c=s\), \(D=a-b=c-e\), \(t=a-c=b-e\), all literal integer scores of the same four physical chords. If the original exact roster uses \(D\) rather than \(t\), interchange the two names; the formulas below are symmetric in them. For every far \(K\) define
\[
 \rho_K(x)=\frac{K+x}{K-x},\qquad V_K=\frac{\rho_K(a)\rho_K(e)}{\rho_K(b)\rho_K(c)} .
\]
At fixed exact \(t\) this is \(J_{t,K}(a)/J_{t,K}(b)\), where \(J_{t,K}(u)=\rho_K(u)/\rho_K(u-t)\). The \(D\)- and \(s\)-cuts give their own two unary expressions for the *same* \(V_K\), as in the linked rainbow source. The formula
\[
 J_{t,K}(u)=\frac{(K+t/2)^2-(u-t/2)^2}{(K-t/2)^2-(u-t/2)^2}                    \tag{1}
\]
exhibits the true midpoint symmetry \(J_{t,K}(u)=J_{t,K}(t-u)\).

We need a pole audit over a prime field. Let \(t,u,u-t,v,v-t\) be units. For \(u\not=t/2\), the divisor in the variable \(K\) of \(J_{t,K}(u)\) has four distinct simple members \(\{\pm u,\pm(u-t)\}\) with signs. At \(u=t/2\) it instead has its two distinct members with exponents \(2,-2\). Two generic unordered supports coincide only for \(v=u,t-u\). Indeed \(v\) must be \(\pm u\) or \(\pm(u-t)\); comparing the remaining square to \((u-t)^2\) or \(u^2\) gives just those two possibilities, as \(t,u,u-t\) are units and the field is odd. In the exceptional two-point case, there is only one such \(u\), and the other generic support contains an unmatched simple point. Thus outside \(v=u,t-u\), the rational function \(J_{t,K}(u)/J_{t,K}(v)\) has some simple divisor and cannot be an \(\ell\)-th power for **any** \(\ell>1\). At the two aliases it is identically one on units. By the classical complete multiplicative Weil bound (see [Cochrane–Pinner, equation (1.3), pure multiplicative case](https://www.math.ksu.edu/~cochrane/research/stepmix.pdf)), its normalized nonprincipal character sum over \(K\bmod q\) is \(O(q^{-1/2})\), uniformly in the character's order. Each excluded numerator/denominator point, including \(K=0\) if required, is one of boundedly many omitted terms.

Now start with the **already marked** nontrivial \(V_{K_0}\) at the original \(q\) from the rainbow source, with the same original physical edge weights, arbitrary frozen submasks if desired, and its actual endpoint-isolation conditions. These imply that the four chord score residues are units; nontrivial order of \(V_{K_0}\) ensures \(Dts\ne0\bmod q\) by the literal numerator difference there. In particular the two exceptional identities \(v=u,t-u\) do not occur in the chosen cut. Choose any fixed number \(m\) of additional integers \(K_j\) independently in far polynomial-height intervals of length \(\gg Q_{\max}^3\). Modulo every considered \(q\), each is uniform up to total variation \(O(q/\mathrm{length})\). Prescribe any fixed signs \(\epsilon_j\in\{+1,-1\}\). For each single actual real edge, at its **same already marked q**, the probability that all are live and
\[
                         \chi_{2,q}(V_{K_j})=\epsilon_j\qquad(1\le j\le m)
\]
is \(2^{-m}+O_m(q^{-1/2})\). This only uses the above one-parameter estimate and independence of the new integer parameters, not independence of old marks or of the original edge weights. Hence some one globally fixed tuple of calibration integers retains a fixed proportion of original marked weight. No auxiliary chord is introduced.

Most importantly, on each old \((q,a,\pi)\)-cell of the rainbow theorem, all these conditions depend **only on the same four score residues \(\pi\)**. Each entire cell is kept or dropped; any certified same-q private rainbow family of physical companions in a surviving cell remains unchanged. If using the asymptotic all-good-edge version rather than a pre-certified family, first discard the globally \(o(T/L)\) rainbow exceptions, then average these cellwise sign gates. The old unshifted \(V_{K_0}^k=1\) and its genuine q are still present. Do not confuse the new prescribed sign with the sign of \(V_{K_0}\) itself.

## 2. A bare composite mark whose own sign is genuinely negative

A related variant imposes negative quadratic sign on the **same unshifted rational that is being tested**, without selecting an independent probe or resampling old \(p,t\). In each frozen original true \(p,t\)-product put
\[
        J_\star(u)=\prod_{j=1}^{m}J_{t,K_j}(u),\qquad
        V_\star=\prod_j V_{K_j},\qquad m\ge3 .
\]
The \(K_j\) are chosen independently uniform in far polynomial-height intervals and are then frozen globally. Each \(K_j\) can be taken positive \(>1000(1+G)^5\), where \(G\) bounds every exact chord score. In the real exact roster, each factor in (1) is positive and nonconstant in \((u-t/2)^2\), and has derivative of the sign of \(t\); so the product is strictly monotone there. Given \(t\), its exact fibre contains at most two integer score values and hence \(O(L)\) original physical rows. The identical geometric formula holds in the other two cuts. For a fixed residue source pair, a nonvacuous root-of-unity test of this product puts the other score in at most \(2mk\) possibilities: the degree-\(m\) rational map in the squared midpoint is nonconstant, since otherwise equal leading coefficients force a constant 1 and the observed \(V_\star\) would be trivial.

Use \(k\) even and fixed, and primes \(q\equiv 1+k\bmod 2k\). This residue class is primitive because \(k\) is even. The subgroup \(\mu_k\) contains nonsquares, so its annihilator \(\mathcal H\) does **not** contain \(\chi_2\). Require
\[
                       V_\star\in\mu_k,\qquad \chi_2(V_\star)=-1 .              \tag{2}
\]
For any nonnegative true product weights, the exact count at fixed q and calibrations is
\[
 \frac{k}{2(q-1)}
 \sum_{\chi\in\mathcal H}\left(
 \left|\sum_{\text{usable }R}\omega_R\chi(J_\star(g_R))\right|^2
 -
 \left|\sum_{\text{usable }R}\omega_R(\chi\chi_2)(J_\star(g_R))\right|^2
 \right).                                                                  \tag{3}
\]
Usage includes the original static unary raw/score ambient gates, \(q\nmid t\), and actual pole/numerator units for each \(K_j\). These \(K_j\)-dependent unit masks are inside both sums. An alias \(g_F=g_R\) or \(g_F=t-g_R\bmod q\) makes the ratio 1 and cancels between the two squared matrices **term by term**, even with these masks. On every nonalias pair, all characters in the *negative* matrix are nonprincipal; the independent far calibrations give a product expectation \(O_m(q^{-m/2})\) after reduction to fields, by §1. For this bound one may first remove the \(O(LU)\) exact rows on \(g=t/2\), and for each row its divisor-many bad primes \(q\mid g(g-t)(2g-t)\). The positive principal matrix survives with its actual pair terms equal to \(1-O_m(1/q)\). The positive other matrices on the nonalias set need not be nonnegative after subtracting aliases; if one drops them, use the **same** \(O_m(q^{-m/2})\) expectation for their nonalias expansion as well. There are at most \(2(q-1)/k\) nonprincipal matrices. With \(m\ge3\) their combined loss is \(o(1)\) relative to the principal pair mass. Pairs with nonexact modular aliases or a deleted nonzero score numerator attach only boundedly many bank primes per pair/row. Their total harmonic cost is \(O_{C,k}(1/Q_{\min})\) relative after fixing \(k\). Exact score aliases cost \(O(LU)\) at each roster; the q-ambient cleanliness loss is \(O_C(n/Q_{\min})\) per actual row in the weighted bank. Thus (3) retains its positive principal main term on the real same old product after taking the calibration expectation, not just on a complete field.

On an actual broad bank \(n^{1+\mu}\le q\le n^{1+\nu}\), \(0<\mu<\nu<\delta_0\), with true widths \(U\ge n^{1+\delta_0}\), prime harmonic Mertens for this **fixed** progression gives
\[
 \frac{k}{2\phi(2k)} \log\!\frac{1+\nu}{1+\mu}\,(1-o(1))
\]
times the old mass, with the elementary dyadic normalization if needed. Since \(k/\phi(2k)\) is unbounded along fixed even primorials, one may make the average marked multiplicity greater than any fixed required number before letting \(n\to\infty\). Each nontrivial actual pair has only \(O_{C,k,m}(1)\) such q's, by factoring the nonzero numerator of \(V_\star^k-1\) (an exact positive \(V_\star=1\) cannot carry a negative sign). Average and freeze one whole tuple of calibrations globally, then retain positive actual mass with many distinct q's. All these q's really carry **both** tests (2). Here the original old \(p\mid t\) and exact \(t\) were retained through positivity; q is the new larger-prime name, not an alias for p.

The prior rainbow extraction can use this product instead of the single-pole mark on genuine surviving physical edges. Nonprincipal (2) guarantees \(q\nmid Dts\), since \(q\mid Dts\) would make all \(V_{K_j}=1\bmod q\) on units. The same degree, role colors, and vertex ledger use \(2mk\) rather than \(2k\); the same sharp scale is unchanged. Neighboring edges in a rainbow family share the actual new q and residues, **not necessarily each other's old exact t or old p**. Imposing common exact t in the anchored projection would itself freeze one of the changing scores and is not asserted.

Even the exact one-value receiver survives if desired. The identity \(a^3+e^3-b^3-c^3=3Dts\) and the far Taylor expansion give
\[
 \frac{(V_\star-1)/(V_\star+1)}{\sum_j K_j^{-3}}
 =Dts+O_m(G^5/K_{\min}^2+G^9/K_{\min}^6).
\]
This follows either from adding \(\operatorname{arctanh}\) of the individual fractions or directly from \(\log\rho_K(x)=2(x/K+x^3/(3K^3))+O(G^5/K^5)\); the error is \(<1/2\). Thus a single exact \(V_\star\) reads \(Dts\) by rounding, and then \(D,t,s\) and all original moments at divisor cost off its usual nonzero gates. It still does not price the observed prime names.

## 3. The growing-order short global progression, with sign on one literal calibration

There is a signed version of the [existing global sublinear prime menu](https://github.com/Su-long-ai/math/blob/c43a1333c312fc3f4c59f0599965b25a5d330ed9/notes/original-sublinear-global-prime-menu-and-algebraic-price.md). Use its Bombieri--Vinogradov selection of a single growing odd prime \(P\asymp n^\epsilon\), but choose the reduced class \(q\equiv 1+2P\bmod 4P\) in a dyadic bank \(q\asymp Q=n^{1+\nu}\) with \(0<\nu<\epsilon<(1+\nu)/2\), fixed slack. The scale \(Q\) should still be below the hard true roster width. The modulus \(4P\) is legitimately within the averaged range; this fixes one global real bank of size \(\asymp Q/(P\log n)<n\). The root cleaning is **averaged over candidate \(P\)**: a prime \(q\) in the full bank is in only \(O_\epsilon(1)\) of these classes, since \(P\mid q-1\). Each actual original row loses \(O_C(n)\) candidate \(q\)'s in total before sorting by \(P\). Markov in \(P\), using the original outer row/pair weights, and the good Bombieri--Vinogradov choices therefore give one good bank with relative weighted loss \(O(Ln/Q)=o(1)\). It would be wrong to assert \(n=o(Q/P)\) on the already shortened bank.

Now use only two independent far calibrations and the actual ratio
\[
                    W=V_{K_1}V_{K_2}^{\,2}.
\]
It is the same actual rational in all three cuts; its row function is \(J_{t,K_1}J_{t,K_2}^2\), with all the preceding exact monotonicity/fibre conclusions. On the selected prime class \((q-1)/(2P)\) is odd. Let \(\mathcal H\) annihilate \(\mu_{2P}\); it has odd order and excludes \(\chi_2\). The desired negative sign of \(W\) is exactly the negative sign of the **single literal \(V_{K_1}\)**, not just of a composite:
\[
                       \chi_2(W)=\chi_2(V_{K_1}).
\]
The same harmonic projector as (3) has first terms \(\chi(V_1)\chi^2(V_2)\), second terms \((\chi\chi_2)(V_1)\chi^2(V_2)\). In all terms other than principal or \(\chi=1\) in the second matrix, both characters are nonprincipal, since \(\mathcal H\) has odd order. The two independent Weil averages give \(O(q^{-1})\) per nonalias pair; summing \(O(q/P)\) terms is \(O(1/P)=o(1)\) of the principal term. The one extra negative term is \(O(q^{-1/2})\). Aliases cancel as before. Consequently the true expected marked incidence at each good \(q\) is \(\gg (P/q)\) times the old (pre-filtered) product mass.

On this progression the only negative-sign element of \(\mu_{2P}\) not having exact order \(2P\) is \(-1\). Its exact projector averages \(O(B_q/q)\): expand all \(q-1\) characters; the principal is \(1/(q-1)\), \(\chi_2\) has one Weil factor, and all others two, with alias contributions exactly zero. Hence it is negligible versus \(P B_q/q\). After globally freezing both calibrations, the actual exact-order-\(2P\) stock has incidence \(\gg B/L\) on the preselected short bank, with \(\chi_2(V_{K_1})=-1\) on every marked pair. Each true exact pair has \(O_C(P)\) witnesses by the nonzero cyclotomic numerator, so underlying distinct pairs are at least \(B/(LP)\). Local residue ambiguity is \(O(P)\) as before. The primitive order polynomial is now \(\Phi_{2P}\) of degree \(P-1\), so it has the same degree obstruction in the existing low-degree five-root forecast price. This is not a proof of arbitrary forecasts.

The negative-base score-ratio bridge is exact: for the [Airy--Paley \(G(x)=B_0+x^2\) score ratio](https://github.com/Su-long-ai/math/blob/f8bc16665e39e69be71643782d01a49f38c03a80/notes/support-old-prime-airy-paley-score-ratio.md) set \(B_0=-K_1^2\). Each product of two \(G\)'s remains positive over the integers on the far chart. Since \((K_1^2-x^2)\rho_{K_1}(x)=(K_1+x)^2\), all four \(\chi_2(-1)\) factors cancel and this **literal** quadratic ratio equals \(\chi_2(V_{K_1})\) on units. At the exact order-\(2P\) mask, however, one must subtract the projector for \(\mu_P\); its annihilator contains \(\chi_2\) and the signed expansion includes an unavoidable principal term. Thus the true sign at the selected mask is not a lower for the [unmasked restricted Airy--Paley upper](https://github.com/Su-long-ai/math/blob/c9cbe008d33171759c797a1b193acbca7393e2ca/notes/support-old-prime-restricted-high-low.md).

**Harmonic boundary.** At any fixed original exact \(t\), \(V_K\) (and its composite) is a ratio of two unary row gauges. Negative sign on such a calibrated score ratio is **not** a nonseparable same-mode lower for the literal raw-endpoint B09 cofactor. Filtering on a product with that cofactor would in general create an edge mask depending on the phase. The original fixed-mode upper cannot be assumed to apply to such a mask. What is verified here is signed structure on the *same true q and same rainbow cells* and, separately, a new full-exponent bare composite q test that has its own nonprincipal sign.

[Exact regression](../experiments/support_rainbow_same_q_quadratic_calibration.js) checks the ± pole exponents in small finite fields, both Fourier/projector normalizations, and the actual 18-root rainbow C4 at \(q=47\) with multiple elementary calibration choices and exact consensus rounding.
