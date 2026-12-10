# Unrotated native quotient above the complete self term on the specified input and band

**Scope upgrade, not the global upper.** Let $A$ be the original integer alphabet of size $n$, $f$ any fixed integral cubic, at polynomial height $M$. Fix its actual symmetric dominant band $\Omega$, with $V\le |F|<2V$, $\mu=|\Omega|$, and $T=\int |F|^8=n^{5+\delta}\asymp_L\mu V^8$, $L=n^{o(1)}$, $0<\delta\le1$. No hereditary maximality of $A$, reselection of its band, or external compactness hypothesis is required. There is **no extra real-angle rotation** in the result below.

If $V=n^{1-o(1)}$, then for typical bank primes $p\asymp P=n^\rho$, $1<\rho<1+\delta$ with fixed margins, a genuine nonprincipal additive character of $t/p\bmod p^2$ has positive coefficient $\ge T/(P n^{o(1)})$ on a physically selected board. Here $p\mid t$ is the same actual native prime, and **all six** original, unnormalized circle readings $c_U,c_R,c_{U'},c_{R'},c_C,c_t$ occur. On the board $C=U-R=U'-R'\ne0$, $t=U-U'=R-R'$; the sign of the last reading $c_t$ was not screened. This exceeds the complete unweighted exact-$t=0$ self term $Ln^4$ by a fixed power. The same holds for the traditional five readings if the optional positive $c_C$ block multiplier is omitted. It is not a monotonicity claim for adding all unselected rows to the signed board. The nonprincipal character can have order $p$ or $p^2$; an above-self contribution on $t\ne0$ need not exclude deeper $p^3\mid t$. First digit alone is available when also $2\rho>3-\delta$ with slack.

More generally this holds on **any amplitude** for which one of the first-mass positive true chord dyads ($\sum_D r(d)c_d\gg V^2/L$) has coefficient size $\tau=n^{-o(1)}$. For an unconditional fixed near-top strip, $V=n^{1-b}$ and $b<\delta^2/1000$, $\rho=1+\delta/4$, the unrotated second-or-first digit exceeds $n^{4+\delta/4}$ for all sufficiently large $n$. A generally valid [direct one-rotation construction](original-native-nonprincipal-with-one-true-high-rotation.md) needed no additive-combinatorial step; taking its rotation equal to zero was **not** justified. The present proof supplies a different mechanism, extracting a compact physical subdictionary **before** any prime selection.

## 1. The part of compact extraction which never required heredity

Use [the positive chord dyad](original-positive-dyad-excess-and-physical-walk-flattening.md), real $c_d=\mathbb E_{\theta\in\Omega}e(d\theta)$, and the actual chord count $r$. Choose $D=-D$ with $d\ne0$, $c_d\asymp\tau>0$, and its full occurrence count $m=\sum_D r(d)$ so that $m\tau\asymp_L V^2$. Let $P_0(d)=1_D(d)r(d)/m$, and $a_j=\|P_0^{*j}\|_2^2$. We only need the integer estimates
$$
 a_2\le T/m^4\ll L\mu\tau^4,\qquad
 a_8=\int|\widehat P_0|^{16}\ge \mu\tau^{16},\qquad
 \|P_0^{*4}\|_\infty\le a_2.
$$
They follow respectively by expanding original octets, Jensen on the **same** $\Omega$, and Cauchy for the integer convolution. Up to endpoint constants define $\tau$ to be the lower end of the positive dyad.

A dyadic height $u$ of $P_0^{*4}$ with support $X$ satisfies $u^4 E_+(X)\gg a_8/L$. Indeed apply Minkowski for the Fourier $L^4$ norm to the dyadic pieces, using $\|\widehat{P_0^{*4}}\|_4^4=a_8$; polynomial height permits discarding a polynomially small tail. See [the earlier extraction proof, “Physical high-energy level”](https://github.com/Su-long-ai/math/blob/d90f33a38732d16b0c831007bb74e186b2cfddd8/notes/support-positive-dyad-high-amplitude-integer-container.md). Write $K_X=|X|^3/E_+(X)$. Then $u|X|\le1$, $a_8/L\ll u\le a_2$, and
$$
 K_X\ll L(u|X|)^3u/a_8\ll L\tau^{-12}.
$$
[Reiher–Schoen, Theorem 1.2](https://link.springer.com/article/10.1007/s00493-024-00092-5) applied to this finite **integer** set gives $B\subset X$, $|B|\gg K_X^{-1/2}|X|$ and $|B-B|\ll K_X^4|B|$. Therefore $P_0^{*4}(B)\gg u|X|/\sqrt{K_X}\gg L^{-1}\sqrt{a_8/u}\gg\tau^6/L$. Some translate $z+B$ captures this much mass of $P_0$, since $P_0^{*4}=P_0^{*3}*P_0$. Put $D'=D\cap(z+B)$. It contains $m'\gg m\tau^6/L$ **actual chord occurrences**. By signed Plünnecke–Ruzsa applied to $(B,-B)$, for each fixed $k$
$$
 |kD'-kD'|\le |kB-kB|\ll L_k\mu^{-1}\tau^{-16-96k}.
$$
Indeed $|B|\le|X|\ll L/a_8$ and $|kB-kB|\le(|B-B|/|B|)^{2k}|B|$. Neither symmetry of $D'$ nor an interval/$\mathrm{GAP}$ of specified rank is needed. Heredity entered the earlier note's **separate** step finding many translates containing nearly full eighth-moment *raw subalphabets*, not these BSG and physical-edge steps.

## 2. A positive middle level with the correct cutoff chronology

Fix $D'$ first. Let $G'=\sum_{D'} r(d)e(d\theta)$, and let $n_C$ count the genuine four-root rows with $U,R\in D'$ and $C=U-R$. These are the nonnegative coefficients of $|G'|^2$, even when $D'$ is not symmetric. As $\sum_C n_C c_C=\mathbb E_\Omega |G'|^2\ge(m'\tau)^2$, the zero level costs at most $Ln^2$ and levels $c_C<\tau^2/(10L)$ can be discarded at small cost (negative terms do not hurt). On a joint dyad $S$ of $n_C$ and positive $c_C\asymp\kappa\gg\tau^2/L$ with $C\ne0$, Cauchy and $\sum c_C^2=1/\mu$ give
$$
 E_S:=\sum_{C\in S} n_C^2\gg \mu(m'\tau)^4/L\gg T\tau^{24}/L .
$$
The zero-level deletion here is justified whenever $(m'\tau)^2\gg Ln^2$; this follows both for $\tau=n^{-o(1)}$ by $V^4\gg T/(Ln^2)$ and in the stated fixed strip. No old prespecified $C$-menu is assumed to survive the compact cut. This new $S$ is fixed **before** $p$.

Its row count per selected $C$ is $\gg E_S/(Ln^4)$. In the stated regimes that exceeds $Ln$ by a fixed power, so repeated/centered-antipodal within-row roots can be dropped at negligible cost per $C$ by the [true nonzero four-root divisor bound](original-signed-nested-levels-and-translated-octet-cycles.md). Four globally distinct slot colours retain a fixed fraction of the squared row weight by averaging and Jensen. To handle arbitrary noninjective $f$ on the **same** frozen alphabet and band, assign each of the at most three raw roots above any score a fixed index $1,2,3$. Retain one fixed four-slot index pattern after the colouring: Cauchy over at most $3^4$ patterns and another finite pigeonhole retain a constant fraction of $E_S$. This is slotwise injectivity, not replacement of $A$ by a newly extremized set.

At $p$ remove raw roots colliding modulo $p$ with another **different integer score**, and optionally $C=0\bmod p$. Each root and nonzero $C$ has respectively at most $Ln$ and $L$ bad prime names. Applied to the *preselected matched stock* this deletes a negligible fraction at typical $p$, since $P\gg n$ by a power. No claim that all exactly equal or opposite scores of the unsplit alphabet can be removed this way. Retain the actual matching by exact $C$ and $U\bmod p$, with no filter on the later sign or quotient digit. Any surviving pair of rows sharing a physical root has $t=0$: an equal slot forces the partner scores equal mod $p$, then equal as integers, then identical raw partners by their retained slot index.

## 3. The unrotated signed moment and the full-support rather than high-support bound

Set $b_E=c_Uc_R>0$; let $\lambda_p(g)$ sum $c_C b_E b_{E'}c_t$ on these matched rows at $g=t/p\bmod p^j$. For every residue $a$ its Fourier transform is nonnegative real:
$$
 L_p(a)=\sum_{\substack{C\in S\\ u\bmod p}}c_C\,
 \mathbb E_{\theta\in\Omega}\Big|\sum_{\substack{E:\ C_E=C\\ U_E\equiv u\bmod p}}
 b_E e\big(U_E(\theta+a/p^{j+1})\big)\Big|^2 .
$$
In particular Jensen within each block and Cauchy among the at most $p$ residue names for each **exact** $C$ give $L_p(0)\gg\kappa\tau^6 E_S/(Lp)\gg T\tau^{32}/(LP)$. This is the uncut signed $c_t$, not the rotation average with $c_t^2$.

For the actual signed measure $\lambda_p^{*k}$, *all* its support, even after possible alias cancellation, is inside the residues $z/p\bmod p^j$ with $p\mid z,\ z\in kD'-kD'$. By the static integer support and the divisor average, the number of these residues is at most
$$
 H_{p,k}=1+L_k\mu^{-1}\tau^{-16-96k}/P
$$
for a typical $p$. Hence by Parseval and Cauchy even on a signed measure,
$$
 p^{-j}\sum_a L_p(a)^{2k}=\|\lambda_p^{*k}\|_2^2
 \ge L_p(0)^{2k}/H_{p,k}.
$$
Whenever $H_{p,k}\ll p^j$ by a power, the principal contribution $p^{-j}L_p(0)^{2k}$ is negligible, and some $a\ne0$ gives $L_p(a)\gg L_p(0)H_{p,k}^{-1/(2k)}$. In contrast, approximating support by just the large-$c_z$ portion of signed integer coefficients would allow cancellation when different $z$ fold into one digit. The [checked sign-alias example](https://github.com/Su-long-ai/math/blob/dfa1dfb3020a267b82c223b3115677e2a9b037ab/notes/support-native-high-rotation-folded-signed-audit.md) shows why this distinction matters.

If $\tau=n^{-o(1)}$, then $\mu^{-1}\le n^{3-\delta+o(1)}$ and $3\rho>3-\delta$; for $j=2$ there is a fixed support margin. Fixed $k$ arbitrarily large gives an arbitrarily small power loss, equivalently the asserted subpower loss by slow diagonal selection. The intersection of the typical-prime conditions can likewise be taken with a vanishing exceptional fraction. The exact $t=0$ count even without the signed weights is $O(Ln^4)$: with fixed nonzero $U,R$ each true chord has at most $L$ physical lifts. Thus the large nonprincipal value is genuinely above full self. It remains an unsigned-depth dichotomy: a large phase need not distinguish deep nonzero $t$ divisible by $p^3$ without a separate valuation bound. Summing a chosen winner over the typical bank gives order $T/n^{o(1)}$ pooled net, and each nonzero physical lag has only $O(1)$ prime marks.

For $V=n^{1-b}$, use $\tau\gg n^{-2b}/L$ since $m\le n^2$. If $\rho=1+\delta/4,\ k=\lceil4/\delta\rceil,\ b<\delta^2/1000$, then $H_{p,k}\le1+n^{3-\delta-\rho+(24+192k)b+o(1)}=o(p^2)$ by a power. Also $L_p(0)\gg n^{5+\delta-\rho-64b-o(1)}$; the support root costs at most $n^{\delta/4+100b+o(1)}$. This leaves more than $n^{4+\delta/4}$ with slack. All bounds retain their original unnormalized weights.

**Next global gap.** Above-self is a lower, not a forbidden upper. Outside this strip the correct large-amplitude and intermediate four-root witnesses can carry polynomially smaller coefficients, and no independent signed upper on the same native character board is supplied here. Nor is a bound on the original conservation mass $T$ obtained by discarding the other $C$-levels. The unrestricted cubic eighth-moment theorem is still **OPEN**.