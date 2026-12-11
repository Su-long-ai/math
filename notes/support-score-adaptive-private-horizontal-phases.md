# Same-horizontal TT*: score-pair-adaptive laws and a private signed receiver

**The unrestricted scalar eighth moment remains open.** This prices previously unrestricted, separately score-adaptive relations on actual sixteen-root records. The nonprincipal quadratic lower below reaches the Gaussian baseline, not a contradiction to the upper. In particular none of the following assumes that substantial scalar excess supplies a short second-defect dictionary.

Let \(A\subset[-M,M]\cap\mathbb Z\), \(n=|A|\), and \(f\) a fixed integral cubic. Write \(L=M^{o(1)}\), and assume polynomial height when comparing powers of \(n\). For each genuine ordered quartet let \(s=\sum f(x_i), u=\sum x_i,w=\sum x_i^2\). Write \(M_s(u,w)\) for this distribution, \(r_s=\|M_s\|_1\), and \(D_s=M_s*\widetilde M_s\) for the actual score-\(s\) octet profile. Write \(h=\Delta_1,v=\Delta_2\), \(C=\sum_sD_s\), \(N(h)=\sum_v C(h,v)\), \(T=\sum_s r_s^2\), and
\[
 S=\sum_hN(h)^2,\qquad B_*=\sum_{h,v}C(h,v)^2\le L n^6\sqrt T .
\]
The last bound is [the actual three-moment Hausdorff--Young receiver](support-lai-wu-v2-horizontal-tt-and-moment-graphs.md#1-verified-external-input-and-the-true-scalar-tt-problem), using weighted cubic \(\Lambda^{12}\); the equality of scores determines \(\Delta_3\) from \(h,v\). Here \(S\) means two original scalar-equal octets with the same **exact** \(h\), not two independent scalar layers or a modular approximation of \(h\).

## 1. Two true scores may jointly choose their entire displacement

For each actual ordered pair of scores \(s,t\) put
\[
 R_{st}(d_1,d_2)=\sum_{h,v}D_s(h,v)D_t(h-d_1,v-d_2).
\]
Its \(\mathbb T^2\) Fourier transform is \(\widehat D_s\widehat D_t\ge0\), because \(\widehat D_s=|\widehat M_s|^2\). Consequently the integer profile is maximized at \((0,0)\), separately for **each** \((s,t)\). After seeing both true scores, one may choose an arbitrary menu of at most \(J\) simultaneous integer shifts in the first and second raw defects. Their total actual sixteen-root mass is at most \(J\sum_{s,t}R_{st}(0,0)=JB_*\). In particular at \(d_1=0\) the second-defect difference may depend arbitrarily on both genuine scalar scores. This is not the earlier graph where \(h\) alone chose the relation. Allowing \(v+v'\) instead at an arbitrary subset of the score pairs costs at most another \(JB_*\): reflect \(\gamma\) in the second profile and use Cauchy--Schwarz on \(\widehat C(\alpha,\gamma)\widehat C(\alpha,-\gamma)\).

There is also an exact baseline for arbitrary nontranslation relations. First three power sums of a quartet are fixed by \((s,u,w)\). The Hadamard variables with fixed mean have fixed sum of squares and fixed product, so a nonzero product costs the divisor bound and the zero product costs a two-squares representation (\(0\) gives one). Thus \(\|M_s\|_\infty\le L\). Young gives \(\|D_s\|_2\le L r_s^{3/2}\). If each \((s,t,h)\) may independently choose an arbitrary \((v,v')\) bipartite graph of maximum left and right degrees \(J,K\), its total cost is
\[
 L\sqrt{JK}\Big(\sum_s r_s^{3/2}\Big)^2\le L\sqrt{JK}\,n^4T.
\]
The same proof allows a graph directly between \((h,v)\) and \((h',v')\) with those degree bounds for each pair of true scores. The stronger \(B_*\) upper for translates uses positive definiteness and does not extend to these arbitrary graphs by this argument.

## 2. A signed receiver on the actual sixteen-distinct stock, without a deletion loss

For an ordinary prime \(p\) define the genuine positive alias multiplicity
\[
 Z_p=\sum_{h,v,v':\,v\equiv v'\ (p)} C(h,v)C(h,v').
\]
In a prime dyad \(p\asymp P=n^{\Omega(1)}\), divisor averaging of actual nonzero integers \(v-v'\) gives \(Z_p\le B_*+L S/P\) on almost all primes, with a subpower loss accepting a vanishing exceptional fraction. The same \(p\) works for all following tests; its choice uses only the full actual \(Z_p\).

For each \((s,t)\), take a test \(\psi_{st}:\mathbb F_p\to\mathbb C\) of normalized finite Fourier size \(\sup_{a\in\mathbb F_p}|\widehat\psi_{st}(a)|\le K\); it may be chosen after both true scores and the prime are known. The sign or phase is read at the actual integer \(v-v'\bmod p\). One may sum over arbitrary pairs of true scores (in particular \(s\ne t\)) and exactly the sixteen-distinct root records, with arbitrary independent quartet masks on the four shores. Then
\[
 \left|\sum_{\rm actual\ chosen\ records} \psi_{st}(v-v')\right| \le 4^{16} Kp Z_p . \tag{1}
\]
Masks here are indicators or complex factors of modulus at most one, separately on each individual quartet, not dependent on the other score (or absent). No independently chosen joint mask on the two *octets* is allowed. For full records without any masks the constant follows directly by positivity pair by pair, without the factor \(4^{16}\).

For the private assertion, independently color every actual raw root with one of four colors and keep only quartets entirely in their designated colors, with distinct roots also within each quartet. Averaging makes each sixteen-distinct word survive with probability \(4^{-16}\); all other words are absent. Write \(M_{s,i}\) for the four actual reduced quartet arrays, and for \(a\bmod p\) put \(U_i(\alpha,a)=\sum_s|\widehat M_{s,i}(\alpha,a/p)|^2\). Orthogonality in \(\alpha\) imposes the shared **integer** \(h\), while the test expansion uses \(a\bmod p\). At each \((\alpha,a)\), sum the absolute products of the four transforms first by the two true scores; Cauchy on each score sum gives \(\prod_i U_i^{1/2}\). Hölder in \((\alpha,a)\) gives
\[
 K\prod_{i=1}^4\left(\sum_{a\bmod p}\int_{\mathbb T} U_i(\alpha,a)^2\,d\alpha\right)^{1/4}
 \le Kp Z_p .
\]
Indeed for an indicator mask each bracket equals \(p\) times its own real subalphabet alias count; for complex masks its expansion is majorized in absolute value by the same positive actual count. Average over colors. No estimate for the size of discarded repeats is needed for (1). This is important for comparing to a small signed scale rather than to \(S\).

Both \(\chi(v-v'-g_{st})\) (Legendre with \(\chi(0)=0\)) and \(e_p(a_{st}(v-v'-g_{st})^2)\) with \(a_{st}\ne0\) have \(K\le p^{-1/2}\). Thus the actual signed upper is
\[
 L\{S/\sqrt P+\sqrt P B_*\} .
\]
At \(P\asymp S/(n^6\sqrt T)\), if \(T\ge n^{5+\delta}\) and \(S\ge n^{4+\eta}T\) for fixed positive margins, the dyad is at least of scale \(n^{(1+\delta)/2+\eta}\) and the upper is \(L S/\sqrt P\). Removing \(v-v'\equiv0\bmod p\) if desired costs at most \(Z_p\), not \(S\). The same Fourier upper continues to apply with the extra phase \(e_p(b_{st}(v-v'))\) on each quadratic test, since it translates its normalized frequency profile.

There is a sharp limitation on interpreting a large ordinary quadratic mode. On the unmasked sixteen-distinct, different-score stock, repeats and same-score terms cost \(Ln^4T\) by the [horizontal pair-sector bounds](support-lai-wu-v2-horizontal-tt-and-moment-graphs.md); hence under the displayed \(S\) hypothesis the stock, also with \(v-v'\not\equiv0\), has \(S'=S-o(S)\). Distribute its positive weights by \(x=(v-v')^2\bmod p\). The distribution is supported on at most \((p-1)/2\) nonzero squares, so Parseval gives
\[
 \sum_{a\ne0}\left|\sum_x b(x)e_p(ax)\right|^2
 =p\sum_x b(x)^2-S'^2\ge\frac{p+1}{p-1}S'^2 .
\]
Some nonprincipal signed mode has size \(\ge S'/\sqrt{p-1}\) on **that same private stock**. By (1) this matches, up to subpowers, the proved upper scale. The lower is a support-level Gauss baseline and does not imply a further excess. A distribution with uniform nonzero input differences modulo \(p\) already attains this scale. A bound stronger than the Gauss baseline for the actual phases needs information beyond occupation of quadratic residues.

### Actual conditional diffusion, not only a global nonzero mode

For each pair of true scores, let \(b_{st}\) be the actual private same-\(h\) weight on \((v-v'-g_{st})^2\bmod p\), where the centers \(g_{st}\) may be independently chosen (the distribution can include its zero value). Write \(W_{st}=\|b_{st}\|_1\). Since its support has size at most \((p+1)/2\),
\[
 \max_{a\ne0}\left|\sum_x b_{st}(x)e_p(ax)\right|^2
 \ge \frac{p\|b_{st}\|_2^2-W_{st}^2}{p-1}
 \ge \tfrac12\|b_{st}\|_2^2 .
\]
Choose the maximizing \(a\) **separately** for each actual pair, and multiply each test by the unit phase that makes its signed sum nonnegative real. These are precisely among the tests in (1), even when \(s=t\) is left out. Hence
\[
             \sum_{s,t}\|b_{st}\|_2\ll \sqrt p Z_p. \tag{2}
\]
An arbitrary menu of at most \(J\) residues of \(v-v'\), chosen separately by each actual pair of scores, has its image on at most \(J\) squares. Its total true mass is therefore \(\ll \sqrt{Jp}\,Z_p\), which is \(L S\sqrt{J/P}\) at the optimized dyad. More generally set \(K_{\rm eff}(s,t)=W_{st}^2/\|b_{st}\|_2^2\) for occupied layers. The combined weight of layers with \(K_{\rm eff}\le K_0\) obeys the same bound with \(K_0\) in place of \(J\). Thus, on a \(1-o(1)\) fraction of positive private weighted records of a hypothetical large \(S\), **the actual condition on their two scores still has \(P^{1-o(1)}\) effective second-difference residues** (absorbing subpowers in the threshold). This rules out narrow conditional residue menus and is stronger than general global quadratic sign balance. The centers can be optimized after seeing the true scores and the prime, but not after seeing the shared \(h\) within a score pair. The proof is unaffected by fixed independent shore masks; excluding \(v-v'\equiv0\bmod p\) afterwards changes total mass by at most \(Z_p\).


## 3. An unscaled native receiver on the original eight roots

There is a companion on the original score-equal octets, without any assumption on \(S\). Set \(U=\Delta_1+B_0\Delta_2\), with an input-fixed integer \(B_0>8M\) of polynomial height. Then \(U=0\) forces \(\Delta_1=\Delta_2=0\), and scalar conservation forces \(\Delta_3=0\); weighted cubic \(\Lambda^8\) costs \(Ln^4\). Each true score layer is a positive autocorrelation of the actual row statistic \(u+B_0w\). Therefore the same flat tests on \(U\), chosen separately by score, cost \(Kp\) times the true \(p\mid U\) multiplicity. Two-color polarization with distinct shores gives it on exactly eight-distinct octets up to an absolute constant. Divisor averaging gives
\[
 \left|\text{signed original count}\right|\ll L(\sqrt P\,n^4+T/\sqrt P)
\]
for \(K=p^{-1/2}\). At \(P\asymp T/n^4\) this is \(L\sqrt{n^4T}\). These are the encoded lower raw moments of one true octet, not a different native slope, discriminant or quotient digit.

If the original octet also carries a genuine ordinary \(r\)-mark \(r\mid t\), where \(t=t(X)-t(Y)\) and the row statistic \(t(X)\) is a two-slot score sum (or sign-equivalent complementary sum), group first by the true \((s,t(X)\bmod r)\). Removing \(t=0\) is subtraction of the same statistic with the exact score cut, where each smaller group inherits the test of its big group. Both counts are bounded by the marked alias count. The exact \(t=0\) total is at most \(Ln^4\) by the two genuine fourth moments of the complementary two-slot sums; over typical \(r\asymp R\) the untrimmed mass is \(\le L(T/R+n^4)\). On later independently chosen typical \(p\asymp P\), even on exactly private roots, the signed upper becomes
\[
 L\{\sqrt P\,n^4+(T/R+n^4)/\sqrt P\}.
\]
With \(R=n^{1+\sigma}\), \(0<\sigma<\delta\), and \(P\asymp (T/R)/n^4\), this pays a fixed power relative to the original positive \(T/R\) scale. The test can depend on the common true score and its one shared residue class, but does not depend on a coupled post-hoc choice of the two shores. The same proof as (2), with each true score layer (or each actual score and native residue bin) as the index of a nonzero quadratic test and a freely chosen unit phase, gives a bound on the sum of those layers' collision norms. In particular any \(J\)-residue menus for \(U\) depending on the true score or on its actual native bin have cost at most \(L\sqrt J\{\sqrt P\,n^4+(T/R+n^4)/\sqrt P\}\) on that native marked and zero-lag-removed stock. For the unrestricted original octets set \(T/R+n^4\) to \(T\). Choosing the mode on the zero-lag-removed positive distribution is allowed; the preceding signed bound controls the subtraction for those very tests. Apart from the square baseline there is no correlation lower for a predetermined sign.

## 4. Overheight combined score and second difference, conditioned on the actual shared h

The scale can be improved when the menu is allowed to depend on the actual \(h\), not freely on both exact scores. Give an original octet its code \(z=v+B_1s\) with \(B_1>16M^2\) of polynomial height; more generally replace \(B_1s\) by any polynomial-height integer encoding selected separately for each \(h\), with distinct score labels separated by more than \(16M^2\). For two rows with the same \(h\), equality of their codes forces both the same exact score and the same exact second defect. Consequently the exact zero count has the much smaller bound
\[
 E=\sum_{h,v,s}D_s(h,v)^2\le L\sum_s r_s^3\le L n^2T .
\]
After choosing the encoding, define \(Z^z_p\) to count actual same-\(h\) pairs with \(p\mid z-z'\). The true bounded-height divisors again give \(Z^z_p\le E+LS/P\) for almost all \(p\asymp P\).

For any test of \(z-z'\bmod p\) of normalized Fourier size \(K\), chosen separately by \(h\), the full count is at most \(KpZ^z_p\), since for each \(h,a\) the entire full octet spectrum is one positive squared modulus. For exact physical privacy, split the four literal quartets by four colors as before. Each of the two octets now has its own actual Fourier profile in \(z\) at fixed \(h\); Cauchy over \((h,a)\) bounds their product sum by the geometric mean of their two alias terms, both majorized by \(pZ^z_p\). This proof even allows arbitrary separate masks on each **whole octet**, chosen without seeing the other octet. To require different exact scores, subtract the expression with \(s=s'\); on that smaller term apply Cauchy over \((h,s,a)\), whose positive alias terms are subcounts of the same \(Z^z_p\). Thus there is no charge of a bare shared-root or same-score count against the small signed scale.

Applying a quadratic mode and the per-layer argument of (2), now by actual \(h\), gives
\[
 \sum_h\|b_h\|_2\ll \sqrt p Z^z_p
 \qquad\Longrightarrow\qquad
 \operatorname{mass}\{z-z'\bmod p\in{\cal M}_h,\ |{\cal M}_h|\le J\}
 \ll \sqrt{Jp}Z^z_p .
\]
This time \(b_h\) is the actual distinct-score private square-code distribution at \(h\). At \(P\asymp S/(n^2T)\) and \(S\ge n^{4+\eta}T\), one has \(P\ge n^{2+\eta}\), beyond the raw height when \(M\asymp n^2\), and the bound is \(L S\sqrt{J/P}\). In particular almost all the actual weighted \(h\)-layers have \(P^{1-o(1)}\) effective **encoded** differences on this truly overheight bank. This is not overheight diffusion of the unencoded second defect or a claim about scores conditional on both exact scores simultaneously.

One can also first require \(q\mid s-s'\ne0\) at an independent \(q\asymp Q=n^\sigma\), and choose the later phase/menu by the exact \(h\) and their shared score residue mod \(q\). Before removing equality and repeats, group by \((h,s\bmod q)\). Cauchy gives the positive count \(\ge S/q\); exact same score costs \(Ln^4N(0)\). The previously paid repeats and shared-raw-root pairs cost \(Ln^4T\) unmarked, and after \(s-s'\ne0\) their true divisor-average over \(q\) is only \(Ln^4T/Q\). The upper for the full divisor-marked population is \(L(S/Q+n^4N(0))\). At critical height \(N(0)\le Ln^{5-3/44}\), hence if \(T\ge n^{5+\delta}\), \(S\ge n^{4+\eta}T\), and \(\sigma<\delta+\eta+3/44\) by a fixed margin, almost all such \(q\) retain \(\gg S/Q\) genuine private pairs with distinct scores and divisor \(q\). For such a \(q\), the later \(p\) sees total untrimmed mass at most \(LS/Q\) and exact encoded self at most \(Ln^2T\); hence choose \(P\asymp S/(Q n^2T)\). The same bound gives \(L(S/Q)\sqrt{J/P}\) for adaptive \(J\)-residue menus. The \(p\)-bank is still overheight if \(\sigma<\eta\). Here subtraction and color averaging use the exact same \((h,s\bmod q)\) groups; one never divides a physically different \(S\) by a guessed prime density.

## 5. A real endpoint rules out automatic short displacement from large TT*

Take \(f(x)=x^3\) and the actual critical-height dilation \(A=d[1,n]\) with \(d\asymp n\). The score range lower and the classical dense cubic eighth upper give \(n^5/L\le T\le Ln^5\); all true \(h\) lie in \(O(n)\) integer multiples of \(d\). Thus \(S\ge n^9/L\). After dividing the two true frequencies by \(d,d^3\) Haar measure is unchanged. By [Lai--Wu v2](https://arxiv.org/html/2611.32210v2#S2), \(N(0)\le Ln^{9/2}\) here; the planar sixth bound is \(Ln^3\) and the scalar sixth bound is \(Ln^{7/2}\) by interpolation. Fixing one common physical root across the two octets costs \(\ll LT\sqrt{n^3n^{9/2}}\le Ln^{35/4}\). Internally repeated-root rows have profile \(N_{\rm rep}(h)\) with supremum \(\le Ln^4\) and total \(\le Ln^{9/2}\): opposite signs contribute a free root times the planar/scalar sixth moment, and on the same sign apply seven-factor Hölder to the fixed nonzero dilate. Hence \(\|N_{\rm rep}\|_2^2\le Ln^{17/2}\), and deleting pairs involving one such row costs \(o(S)\) by Cauchy. The same-score part is at most \(Ln^4N(0)\le Ln^{17/2}\) by the one-score Young estimate in the earlier horizontal note.

Consequently genuine sixteen-distinct, distinct-score pairs already have \(S\ge n^9/L\) at this real fifth-scale endpoint. Nevertheless any family of at most \(J<n^{1/2-\epsilon}\) second-defect difference offsets separately for each actual pair of scores captures \(o(S)\), by §1 and \(B_*\le Ln^{17/2}\). Thus the size of \(S\) at its fifth-scale endpoint cannot by itself be converted to short score-adaptive displacement structure. This is not a counterexample to the scalar conjecture or to a new mechanism that quantitatively consumes fixed-power excess.

[Finite actual-root regression](../experiments/support-score-adaptive-private-horizontal-phases.js) checks the profile positivity, score-pair shifts, coloring argument, and discrete Gauss square baseline. It makes no asymptotic claim.
