# Same original prime: true fresh-bridge forecast prices and old-ticket audit

**The unrestricted fixed-cubic eighth moment is open.** This note gives upper bounds for predicted subpopulations of the same-prime fresh-bridge supplier. It does not give an upper bound for the entire bridge stock or assert any native nonprincipal bias.

## The single real stock used throughout

Use a dominant even circle band \(\Omega\) of measure \(\mu\), amplitude \(V\), the original \(c_d=\mu^{-1}\int_\Omega e(d\theta)\,d\theta\), and \(T\asymp_L\mu V^8=n^{5+\delta}\), with \(L=n^{o(1)}\). At a typical pre-prime-filtered original \(p\asymp P=n^{1+\beta}\), \(0<\beta<\delta\), take the [common signed shell](../checkpoints/original-all-amplitude-positive-native-shell-and-four-prime-circuits.md) of true nonzero \(t\) with \(p\mid t\), and no identification of \(t\)'s modulo another modulus. Its cardinality \(h\), number \(r\) of original two-chord witnesses per \(t\), and fifth magnitude \(s\) satisfy
\[
 h\asymp_L {1\over \mu P s^2},\qquad
 r\asymp_L {Ts\over V^4}\gg {n^{1+\delta}\over L},\qquad
 V^4\gg {T\over Ln^2}.
\]
The relation with unweighted \(r\) uses \(r=R/\tau^2\), \(R/s\asymp_L T/m^2\) and \(m\tau\asymp_L V^2\); \(R\) is the weighted two-chord shell endpoint. The last bound is \(\mu V^4\le T_4\ll Ln^2\). A loss that is subpower throughout may be absorbed in \(L\). Each old true proper eight-root ticket has sign \({\rm sgn}(c_t)\) and absolute weight comparable to \(\tau^4s\). At every \(t\) there are \(\asymp_L r^2\) tickets. One specified raw root removes at most \(Lnr\) tickets at any fixed nonzero \(t\): fix the true four-root lag side containing that root by the binary divisor argument, then choose the opposite side. This remains valid for the original unit \(C\) and proper gates, which only delete tickets.

Independently color the actual roots with \(k+1\) colors for \(k=2,4\), retaining original tickets wholly in color 0. For each fixed \(t\), the squared influence sum of changing one true root color is at most \(Lnr^3(\tau^4s)^2\), using maximum influence \(Lnr\) and total influence in the unweighted incidence list \(8\,O_L(r^2)\). Bounded differences gives relative constant tolerance failure \(\exp(-cr/(Ln))\) for fixed \(k\). A polynomial number of physical \(t\)'s causes no difficulty. There are no sign colors. Let \(\lambda_t\) be the surviving signed weight, \(S=\sum_t|\lambda_t|^2\), and \(P_0(\theta)=\sum_t\lambda_t e(t\theta)\); thus \(S\asymp_L h(\tau^4sr^2)^2\) and
\[
 \int_\Omega |P_0(\theta)|^2\,d\theta
 \ge\mu|\sum_t \lambda_t c_t|^2\gg S/(LP),
\]
because every term in the sum is positive, even with both signs of \(c_t\) present.

For a fresh color \(j\), write \(F_j=\sum_{x\ {\rm of\ color}\ j}e(f(x)\theta)\). Bernstein on a polynomial whole-circle mesh (use polynomial height for the derivative) gives \(F_j=\pi_j F+O(\sqrt n\log n)\) uniformly, simultaneously with the above old color calibration. Use as the fresh factor
\[
 G_j=|F_j|^2-\#A_j-\sum_{\substack{x,y\in A_j,\ x\ne y\\
                         p\mid f(x)-f(y)}} e((f(x)-f(y))\theta).
\]
The last, optional depletion uses the **same** true \(p\). The total count of its terms is \(\ll L n^2/P\) on a typical original bank, by the ordinary nonzero-integer divisor sieve on the complete true alphabet. Exact score aliases are removed beforehand by the original one-sign injective chart; any \(f=0\) raw roots may be removed at the bounded original price. All forecasts below use this unit version. Each actual fresh chord score \(d_j=f(x_j)-f(y_j)\) is now nonzero and a unit modulo \(p\). Let \(q_v\ge0\) be the Fourier coefficients of \(G_1\cdots G_k\); \(q_v\) is literally the number of fresh ordered chord lists of exact sum \(v\), \(\sum_v q_v\le n^{2k}\), and \(q_v\le T_{2k}\): the latter follows by majorizing the coefficient with the full all-root score-return coefficient (and then integrating \(e(-v\theta)|F|^{2k}\) by absolute value). These facts concern exact integer sums, not independently randomized residues.

Pointwise \(G_1\cdots G_k\ge c_k|F|^{2k}-L n^k\): above a fixed sufficiently large multiple of \(\sqrt n\log n\), all factors are \(\gg_k |F|^2\); below that threshold their absolute values are \(O_k(n\log^2 n)\). Consequently
\[
 \int_{\mathbb T} G_1\cdots G_k |P_0|^2
 \gg {S V^{2k}\over LP};
\]
here \(V^{2k}/P\gg n^k\) by a fixed power for \(k=2,4\). The identity behind this integral attaches to each old lag pair \(t,t'\) exactly the physical fresh lists of sum \(t'-t\); it does not reweight the first five factors of old tickets.

## A half-size compatible stock really can be rounded before the bridge

Fix oriented \(t,t'\). The total absolute weight of colored old pairs is \(|\lambda_t\lambda_{t'}|\). Each first ticket leaves at most \(Lnr\) second tickets touching one of its roots, so the available compatible weight is at least \((1-Ln/r)|\lambda_t\lambda_{t'}|\). From the compatible part choose a deterministic list in an order depending only on the old tickets. Stop on first reaching half the full absolute weight. The overshoot is at most one old pair's actual weight \(O(\tau^8s^2)\). All old products at this pair of labels have the same sign, so the signed mass equals \(\lambda_t\lambda_{t'}/2\) up to that absolute error. Reverse orientations may use matching choices if needed. This balancing does not inspect any fresh root, probe, or phase.

For each fixed \(t\), as the *integer* \(t'\) runs, the coefficients \(q_{t'-t}\) are taken at distinct names. Hence the **total** rounding error is at most \(O(\tau^8s^2 h n^{2k})\ll L S n^{2k}/r^4\). Relative to \(S V^{2k}/(LP)\) this is at most \(LPr^{-4}(n/V)^{2k}=o(1)\) by a power. For \(k=4\) the exponent is at most \(-1+\beta-6\delta+o(1)\), and \(k=2\) is easier. No averaging of the newly chosen bridge stock over primes is used in this step. After this balancing all \(16+2k\) actual raw roots in every term are distinct.

After one complete old ticket \(E\) has been exposed, forecast the opposite exact integer lag \(t'=g(E)\) arbitrarily. As there is only one proposed target for each \(E\), its opposite old weight is at most \(\max|\lambda|\) and \(q_v\le T_{2k}\). Thus the absolute mass is at most \(T_{2k}\max|\lambda|\sum|\lambda|\ll L T_{2k}S\), using comparability of the true \(|\lambda_t|\) on the common shell. This includes arbitrary affine graphs \(t'=at+b\), with or without nonzero slope or injectivity, in particular \(t'=\pm t\). It still holds after the physical ticket mask, and works in either orientation. Its ratio to the bridge scale is \(O_L(P T_{2k}/V^{2k})=O_L(n^{\beta-\delta})\) for both \(k=2\) and \(k=4\); use \(V^4\gg n^{3+\delta}/L\) for \(k=2\) and \(V^8\asymp_L T/\mu\), \(\mu\le Ln^4/T\), for \(k=4\). We do not use a raw zero-lag diagonal price in place of this actual masked graph price.

## New upper 1: even a joint exact chord forecast gets paid

For \(k=2\), let both full old tickets be revealed. An arbitrary forecast of the **exact integer** fresh chord \(d_1\) leaves \(d_2=t'-t-d_1\), and at most \(L\) fresh lifts in all: a fixed nonzero signed binary cubic score has subpower many physical lifts. The estimate is applied after both old tickets, so it is valid for arbitrary (even nonseparable) dependence on them. One may equivalently price any new affine equation that fixes \(d_1\) after the imposed bridge identity and the old labels are known. Its absolute weight on all old pairs is at most \(L(\sum_t|\lambda_t|)^2\le LhS\); compared with the retained bridge scale this is
\[
     {LPh\over V^4}\ll {LT\over r^2 V^4}\ll {Ln^2\over r^2}
       \le n^{-2\delta+o(1)}.
\]
The subtraction is in absolute weight, so neither sign of \(c_t c_{t'}\) is discarded in deriving it. By the same binary receiver one may instead prescribe any two exact raw values in specified fresh slots: any remaining zero binary target is impossible, either by the one-sign nonzero score chart if like signs, or by fresh distinctness and injectivity for opposite signs. Likewise a given one raw value and the full horizontal sum of the four signed transformed roots is priced by the earlier [exact three-factor receiver](support-all-amplitude-signed-horizontal-fibre-and-paired-forecast.md).

For \(k=4\), any three prescribed exact fresh raw values after both full old tickets leave at most \(Ln^3\) bridge lifts, by choosing three of the other five and using the same final binary price. The corresponding absolute relative upper is
\[
 {LPh n^3\over V^8}\ll {Ln^3\over T s^2}
   \ll {Ln^7\over T r^2}\le n^{-3\delta+o(1)}.
\]
Here use \(s\gg r/(Ln^2)\). Power-small menus are allowed within the strict displayed margins. No claim is made for an arbitrarily large menu of real values or unrestricted sums.

In the four-fresh-root case these counts let one delete every bounded-small-coefficient homogeneous integer relation among \(t,t',d_1,d_2\), other than rational multiples of the imposed relation \(t-t'+d_1+d_2=0\). After substitution, a relation with nonzero \(d_1\) coefficient is a joint exact forecast; otherwise it reduces to the one-to-one lag graph just priced, or is impossible because neither lag vanishes. There are \(\ll n^{4\eta}\) vectors of coefficients \(\le n^\eta\), so all forbidden relations cost a power in absolute mass for sufficiently small fixed \(\eta\). This is exact-integer irreducibility for those four names, not absence of all relations among the physical roots.

## New upper 2: full modulo-p forecasts depending on either one old ticket

On the same typical original bank, the true score collision quantity
\[
  D_p=\sum_{b\bmod p}\big|\{x\in A:f(x)\equiv b\bmod p\}\big|^2
        \ll L(n+n^2/P)\ll Ln
\]
follows from the same pre-prime divisor sieve, with the diagonal restored. By Cauchy, every prescribed residue of **one fresh chord** has at most \(D_p\) physical lifts. This is a bound on the complete residue class, without any cutoff on the higher integer lifts.

For \(k=2\) prescribe the residue \(d_1\bmod p=u(E)\) with \(E\) *one revealed full old ticket*; \(u\) may depend on the whole original data and \(p\) available at this point. The other chord necessarily has residue \(-u(E)\), since \(p\mid t,t'\). Sum, for fixed \(E\), over all integer lags of the unexposed old ticket. Each fresh pair determines that lag uniquely, regardless of how many computations predicted the first residue. There are at most \(D_p^2\) fresh pairs with the two indicated residues, and the corresponding old weight on the opposite side is at most \(\max |\lambda|\). Therefore the absolute forbidden weight is at most \(D_p^2\max|\lambda|\sum_t|\lambda_t|\ll LSn^2\). The relative upper is \(O_L(Pn^2/V^4)=O_L(n^{\beta-\delta})\). The assertion is symmetric in which old ticket and which fresh chord forecast is used; a menu of \(n^\eta\) arbitrary outputs per revealed old ticket costs the same power when \(\eta<\delta-\beta\). It specifically **does not** grant a joint two-old-ticket forecast for a whole low-residue class; the uniqueness-of-the-opposite-lag summation would then have different choices for each row entry.

For \(k=4\), prescribe any two of the four fresh unit chord residues after revealing one old ticket. The remaining two exact chords must sum to the opposite prescribed pair sum modulo \(p\); their possible pair count is at most
\[
 \max_{u\bmod p}
    \#\{x_1,y_1,x_2,y_2:f(x_1)-f(y_1)+f(x_2)-f(y_2)\equiv u\bmod p\}
 \le p^{-1}\sum_{a\bmod p}|F(a/p)|^4
 \ll L(T_4+n^4/P).
\]
The first inequality is the positive Fourier triangle inequality with the full original true cubes. For the last, expand the exact sums *before* the prime average: \(T_4\) is all exact zero, while each full genuine nonzero four-root score has only bounded many marks in the original polynomial bank. Markov with subpower slack incorporates this typical condition before selecting the common shell, with no dependence on late forecasts. Since \(\beta<\delta\le 1+o(1)\) and one can take \(\beta<1\), the bound is \(O_L(n^4/P)\). After the same varying-lag summation, the relative price is \(O_L(n^6/V^8)\ll n^{-2\delta+o(1)}\). Again, whole lift classes, but not arbitrary functions of both old tickets.

## Independent finite evidence

[GitHub Actions 48546751794](https://github.com/Su-long-ai/math/actions/runs/48546751794) succeeded on [regression revision b57384029b618a69f26f3b101c97947ddff368cd](https://github.com/Su-long-ai/math/tree/b57384029b618a69f26f3b101c97947ddff368cd). The actual cubic is \(f(x)=x^3-3x\) on 176 true roots, with one native prime \(p=197\). The genuine circle band is the union of two narrow intervals centered at \(\pm11/607\); the code uses its original sinc-times-cosine reading. For \(t=957420,t'=-467678\) the fifth readouts have opposite signs and absolute values \(0.18778,0.19287\) in the same dyad. Each old block uses 180 actual proper octets; 65.247% of the weighted cross pairs are physically compatible. The live phase-blind half selects 16,187 true 20-root bridge records with \(d_1+d_2=-1425098\) and both chord scores units at that \(p\). The old rounding error \(0.000845704\) is less than the largest one-ticket error \(0.002116643\). The test independently expands all four fresh raw slots, with 476 physical choices on 468 original-prime-divisible integer lags, and verifies the exact binary-product count for a score forecast. The displayed finite cross-cell is deliberately **negative** and has one fresh bridge completion per old ticket pair; no finite positive asymptotic supply, forecast sparsity exponent, or global upper is claimed from this fixture.
