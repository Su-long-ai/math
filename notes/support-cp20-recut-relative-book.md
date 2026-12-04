# Genuine CP20 recut: two independent outer chords have a linear joint relative fibre on a root-private book

**Proved on the original companion-refined CP20 carrier, without an added C01 potential gate.** Keep one genuine shared additive frequency and one genuine shared B09 character. On a root-private synchronized \(K\)-book and a dyadic original row size \(G\), every physical common-boundary four-edge word bin \((H,\nu)\) has weight \(O(K^3G^{-8})\), instead of the phase-blind \(K^4G^{-8}\). Its joint collision energy is \(O(K^7G^{-16})\), and the genuine **unrefined original operator's** normalized joint fourth moment obeys that same upper with only an absolute factor. The one-power gain is conditional on the stated actual book and preserves the two independent outer leaves. It does not imply a lossless nonprincipal transfer or the scalar eighth theorem.

This is the **literal recut** \(\zeta\), not the different graph voltage \(H_g\) in [the shared additive-scale frame](support-shared-additive-scale-frame.md). The input projection is the actual [CP20 shared two-port form](https://github.com/Su-long-ai/math/blob/main/checkpoints/c08-joint-collision-two-port-schatten-factorization.md); the port definitions are [the literal target label](https://github.com/Su-long-ai/math/blob/main/notes/integrator-two-port-voltage-phase-label-curve.md). The result does not replace either true outer leaf by its center's companion leaf.

## 1. Records, common boundary and weights

Use a good \(p>7,\ p\equiv2\bmod3\), a raw/score-injective physical dictionary at \(p\), and a root-private synchronized book \(\mathcal B\) of \(K\) actual four-root records at one nonzero exact level \(t\) with \(p\mid t\). The original native prime can be called \(q\) in the CRT-strip construction. Distinct records have disjoint roots and their directed residue labels are the original ones. On the usual live chart each center has the two **actual shared-head** source chords \((x,y_1),(x,y_2)\) with \(y_1\ne y_2\), fixed for that center. Remove centers with \(P'(x)=0\bmod p\); by raw injectivity and root privacy at most two records are removed.

For a walk \(W=(s,e,u)\), the original polarized construction chooses a first actual target chord in \(s\) and a second actual target chord in the **independent** \(u\). Keep the actual choices, all live and cross-code masks, and the original weight
\[
 \omega(W)=N_e^{-2}N_s^{-1}N_u^{-1},\qquad N_e=N_{g(e)}.
\]
Strengthen its ordered boundary by also recording the two chosen actual companion roots. For a given original ordered boundary, each head already determines its unique real outer record by root privacy, and each head has at most two possible chosen tails there. Thus at most four bins refine each original boundary. The positive common-boundary square loses at most four by Cauchy. If only pairs from distinct centers are counted then subtract \(O(K^3G^{-8})\) for their forced diagonal; the supplied \(\gg K^4G^{-8}\) off-diagonal source remains of the same order for large \(K\). The phase is still attached **before** the refined boundary sum and square. The refined fourth energy is not identified with the unrestricted unrefined one; §4 transfers the upper by pointwise Cauchy, without asserting equality of word bins.

When two walks share this refined boundary they share both literal target chords, with neither companion newly chosen. There are \(O(K)\) possible actual target chords on each side (at most four per outer record). Any chord's actual parent outer record is unique. The masks can only thin counts.

## 2. One actual relative recut and its exceptional quotient fibre

Depress \(P(X)=a_0 X^3+\kappa X+c_0\) in the residue field; a fixed affine translation does not change the raw gaps, actual score differences or live flags. For source \(c=(x,y)\), target \(d=(a,b)\), write \(j=x-y,\ r=a-b,\ G=P(x)-P(y),\ D=P(a)-P(b)\). Put \(Q(v,w)=(P(v)-P(w))/(v-w)\) as a polynomial. The literal port functions are
\[
 \zeta(c,d)=\frac{r(G-D)}{j-r},\qquad
 \theta(c,d)=
 \frac{[P(a)-P(x)] [j^2Q(a,b)-G r]}
      {jG[(a-x)Q(b,y)-(b-y)Q(a,x)]}.                        \tag{1}
\]
On the live chart the first is the recut and the second is exactly the original C08 one-character phase. We keep the source and target gaps, the two true denominators and the literal phase factors nonzero, as in the original construction.

Fix another true source chord \(c'=(x',y')\) from a different root-private center. Consider the fibre with given
\[
 h=\zeta(c,d)-\zeta(c',d),\qquad \vartheta=\theta(c,d)/\theta(c',d).
                                                               \tag{2}
\]

**Different native source gaps.** Suppose \(j\ne j'\). From the actual additive equation, exactly
\[
 D=\frac{G(j'-r)-G'(j-r)-h(j-r)(j'-r)/r}{j'-j}.              \tag{3}
\]
If a positive-dimensional live component exists, \(r\) is nonconstant there: a fixed nonzero \(r\) would fix \(D\), and \(D/r=Q(a,a-r)\) is a genuine quadratic in \(a\). On its completed normalization consider first a pole of \(r\). Then \(D=O(r)\), so \(Q(a,b)=D/r\) stays finite. Both roots must go to infinity with the same order, \(b/a\to\rho\) with \(\rho^3=1,\rho\ne1\), and \(r\) has that same pole order. This follows directly from the nonzero cubic leading coefficient and \(1+\rho+\rho^2=0\).

For easy limiting bookkeeping, let \(m=(b-y)/(a-x)\). The unchanged quotient (1) can also be written
\[
 \theta(c,d)=
 \frac{j r Q(a,x)}{mG}\,
 \frac{D/r^2-G/j^2}{\,Q(b,y)/m-Q(a,x)\,}.                  \tag{4}
\]
At the pole of \(r\), \(D/r^2\to0\), \(m\to\rho\), and the last denominator has leading term \(a_0(\rho-1)a^2\). The two sources' quotients therefore have ratio tending to \(j'/j\), which a constant \(\vartheta\) must equal.

Next take a zero of \(r\) on the same normalization. If \(h\ne0\), (3) gives a genuine simple pole of \(D\) as a function of \(r\), since \(jj'\ne0\). If \(h=0\) and \(Gj'-G'j\ne0\), (3) instead gives a nonzero limit of \(D\). In either case \(Q(a,b)=D/r\) has a pole, so \(a,b\) have parallel poles with \(r\to0\). In (4), \(m=1+(j-r)/(a-x)\) and the last denominator has leading term \(-2a_0 j a\). Also \(r(D/r^2-G/j^2)=Q(a,b)-rG/j^2\) has leading term \(3a_0 a^2\). This gives \(\theta(c,d)\sim -3a_0 a^3/(2G)\), and hence \(\vartheta=G'/G\). Combining the two places, or using \(Gj'-G'j=0\) directly in the single remaining case \(h=0\), proves the necessary condition
\[
       \boxed{G/j=G'/j',\qquad \vartheta=j'/j.}             \tag{5}
\]
There is no exceptional list depending on the unknown target. If (5) fails, the fibre (2) has \(O(1)\) residue points, by bounded-degree Bézout on the live chart. This part needed no assumption that \(\rho\) belongs to the ground field.

**Equal native source gaps.** For a fixed \(c\), only \(O(1)\) possible actual heads \(x'\) of \(c'\) can have any positive-dimensional fibre. If \(j=j'\) and \(G=G'\), the exact residue equation for a same-gap chord is the quadratic \(G/j=3a_0 x'^2-3a_0jx'+a_0j^2+\kappa\), so there are at most two heads. If \(G\ne G'\), the first equation in (2) now fixes \(r\), as \(r\mapsto (G-G')r/(j-r)\) is a Möbius function. The relative quotient can have a positive-dimensional fibre only if it is constant as a function of \(a\) on this fixed-gap line.

At \(a=x\) the first quotient \(\theta(c,d)\) has a genuine zero: its denominator there is a nonzero multiple of \((j-r)P'(x)\). Thus constancy of its nonzero ratio to the second forces the latter to vanish at \(a=x\) as well. Score injectivity gives \(P(x)\ne P(x')\), so the second numerator's **other** factor must vanish there. Reversing the reasoning at \(a=x'\) gives
\[
 R_r(x)=G'/j^2,\qquad R_r(x')=G/j^2,\qquad
 R_r(a)=\frac{Q(a,a-r)}r.                                 \tag{6}
\]
Both expressions compare rational functions, so the two test heads need not be in the live domain themselves. Subtracting, using \(x\ne x'\), gives
\((j+r)(x+x')=2jr\). At \(r=-j\) this is impossible. Otherwise insert \(x'=2jr/(j+r)-x\) in the first equation of (6). The resulting rational equation in \(r\) is not an identity: as \(r\to-j\), its left side is regular, whereas \(G'/j^2\) has a quadratic pole from \(x'\). The degrees are absolute, so only boundedly many \(r,x'\) are possible. One actual head identifies the whole center in the book. Outside these \(O(1)\) center exceptions, **every** fibre (2) for equal gaps is bounded.

## 3. The exceptional two-port labels cannot align on many source pairs

Fix the first center \(e\) and a prescribed total label \((H,\nu)\) for the four-edge relative word. At each port write \(\vartheta_i\) for the relative phase (2), and use the actual signs in the original combination, \(h_1\epsilon_1+h_2\epsilon_2=H\), \(\vartheta_1^{\epsilon_1}\vartheta_2^{\epsilon_2}=\nu\). Under the usual opposite traversal signs \(\epsilon_1=-\epsilon_2\). Conjugation or simultaneous reversal only changes the fixed inputs \((H,\nu)\).

The equal-gap exceptions of §2 cost \(O(1)\) actual second centers per first center. Beyond those, the only way the two one-port fibres can both be large at the required labels is (5) on each port. With \(\beta_i=j_i'/j_i\) this imposes \(G_i/j_i=G_i'/j_i'\) and the prescribed relation \(\beta_1^{\epsilon_1}\beta_2^{\epsilon_2}=\nu\). These are on the two actual source chords with one shared true head \(x\), respectively \(x'\). Put \(A_i=3x^2-3xj_i+j_i^2\). In depressed affine coordinates the simultaneous cofactor equations are
\[
     3x'^2-3x'j_i'+(j_i')^2=A_i \qquad (i=1,2).            \tag{7}
\]
A known \(\kappa/a_0\) cancels. For opposite traversal signs, put \(j'_1=\beta l_1,\ j'_2=\beta l_2\) with fixed nonzero \(l_1,l_2\) determined by \(\nu,j_1,j_2\). If \(l_1=l_2\), the two actual source negative endpoints would agree, excluded. Otherwise subtract (7):
\[
 x'=\frac{\beta^2(l_1+l_2)-(A_1-A_2)/(l_1-l_2)}{3\beta}.
\]
Inserting this into one equation yields a nonzero bounded-degree polynomial in \(\beta\). Its Laurent coefficient of \(\beta^2\) before clearing is \((l_1^2-l_1l_2+l_2^2)/3\ne0\) on \(p\equiv2\bmod3\); a vanishing would give a nontrivial cube root of unity in the base field. There are \(O(1)\) actual heads, hence second centers. If the two orientation signs were chosen in the same sense, use \(j'_1=l_1/\beta,\ j'_2=l_2\beta\); subtracting (7) gives \(x'\sim l_2\beta/3\) at infinity and insertion into the first equation has nonzero leading coefficient \(l_2^2/3\). The finite excluded \(j'_1=j'_2\) again cannot be actual. This proves the same statement without requiring a sign convention beyond the stated physical exponents.

Thus for every fixed first center and prescribed \(\nu\), only \(O(1)\) second centers can have simultaneously exceptional one-port labels aligned at \(\nu\). The estimate is independent of \(H\).

## 4. Actual outer-pair summation and normalized energy

For any other ordered pair of distinct centers, count the true choices of its two independently chosen outer chords giving the requested \((H,\nu)\). If the second-port label is not exceptional in §2, read one of the \(O(K)\) **actual left chords**. The joint label of the right chord is then fixed by \((H,\nu)\) and the left label, and its actual fibre has \(O(1)\) choices. If the second-port label is exceptional, its relation to \(\nu\) makes the first-port label nonexceptional by §3. Exchange sides, paying \(O(K)\) again. This counts physically distinct outer leaves, not the off-support same-record substitution. It does not average over a second additive or multiplicative frequency.

The good source pairs therefore contribute \(O(K^2 K)\) four-edge words to the bin. The \(O(K)\) bad source pairs contribute at most \(O(K\cdot K^2)\). Including the true repeated-center diagonal, if desired, adds only \(O(K^3)\). Thus uniformly on genuine dyadic original populations \(N_r\asymp G\),
\[
 M_{H,\nu}\ll K^3G^{-8},\qquad
 \sum_{H,\nu} M_{H,\nu}\ll K^4G^{-8},\qquad
 \sum_{H,\nu} M_{H,\nu}^2\ll K^7G^{-16}.                  \tag{8}
\]
The word weight is still exactly \(N_e^{-2}N_{e'}^{-2}N_s^{-2}N_u^{-2}\); no new dyadic pad is used. By the original CP20 factorization, with the refined boundary recorded, the last quantity is
\[
 \frac1{p(p-1)}\sum_{\xi,\chi}\|K^{\mathrm{ref}}_{\xi,\chi}\|_{HS}^4 .
\]
For the original unrefined CP20 matrix, retain the literal phases and simply write each boundary coefficient as the sum of its at most four true refined coefficients. Thus at **each same** \((\xi,\chi)\), including nonprincipal modes,
\[
 \|K^{\mathrm{old}}_{\xi,\chi}\|_{HS}^2
 \le 4\|K^{\mathrm{ref}}_{\xi,\chi}\|_{HS}^2.
\]
Square this inequality and take the genuine complete Haar average: the **original** fourth moment and hence its original joint collision energy are \(O(K^7G^{-16})\) as well. This uses no comparison of individual old label bins to individual refined label bins. The same upper applies when restricting this *nonnegative frequency moment* to actual nonprincipal subbanks without renormalizing, but (8) is **not a nonprincipal lower**. A \(K^{-1}\) uniform density ceiling for the weighted label bins is still above the uniform \(1/[p(p-1)]\) density on the physical \(K\lesssim p\) ranges.

The [regression](../experiments/check_support_cp20_recut_relative_book.js) uses thirteen disjoint actual positive cube records at \(p=167,t=73647\), 1,716 true candidate walks and 15,640 distinct-center common refined-boundary words. It checks 31,060 exact relative-recut score inversions, twenty original shared additive/Mellin evaluations before the weighted boundary square (including the original/companion-refined coefficient comparison), 3,700 equal-gap and 6,588 shared-head eliminant checks, and 1,520 real center pairs with a common old boundary but different companions, which must not be identified pointwise. It is a finite control, not a supplier of the unrestricted root-private book or a claim of final scalar closure.

## 5. Stronger different-gap cut: genuine per-port averaged \(S_4\)

At the same good primes \(p\equiv2\bmod3\), the candidate exceptional different-gap label (5) itself cannot occur for two non-reversed, different actual source chords. Indeed put \(C=G/j=G'/j'\ne0\) and let \(T=\lim_{r\to\infty}D/r\). Equation (3) shows \(T\in\mathbb F_p\). At a pole of \(r\), \(b/a\to\rho\) is a nontrivial cube root of unity and so is **not** in \(\mathbb F_p\). Boundedness of \(Q(a,b)\) improves the earlier slope approximation to
\(b=\rho a+O(a^{-1})\), since in \(b=\rho a+\varepsilon\) the linear term \(a_0(1+2\rho)a\varepsilon\) cannot be balanced by \(\varepsilon^2=o(a\varepsilon)\).

Rewrite (4) at this candidate:
\[
 \theta(c,d)=
 \frac r C\,\frac{Q(a,x)}{Q(b,y)-mQ(a,x)}
                  (D/r^2-C/j).
\]
Using \(m=\rho+(\rho x-y)/a+O(a^{-2})\), the first-order relative coefficient of
\(Q(a,x)/(Q(b,y)-mQ(a,x))\) is
\((\rho+1)(\rho\Delta x-\Delta y)/[\rho(\rho-1)a]\), where \(\Delta x=x-x'\), \(\Delta y=y-y'\). Indeed the linear coefficient of the denominator before division is \(a_0[(\rho+1)y-2\rho x]\), with quadratic coefficient \(a_0(\rho^2-\rho)\). The \((D/r^2-C/j)\)-ratio has first coefficient \(T(j'-j)/(Cr)\). After converting \(1/a=(1-\rho)/r+O(r^{-3})\), the total \(1/r\) coefficient of the ratio, following its nonzero constant \(j'/j\), is therefore
\[
 -\frac{\rho+1}{\rho}(\rho\Delta x-\Delta y)
           +\frac{T(j'-j)}C
 =-\Delta x-\rho(\Delta x+\Delta y)+\frac{T(j'-j)}C .
\]
Constancy would force \(\Delta x+\Delta y=0\) since the other terms are in \(\mathbb F_p\). Then the two chords have the same midpoint, and their equal \(Q(x,y)=C\) forces equality of their squared gaps. With \(j'\ne j\) this is precisely reversal of the actual chord. Raw injectivity makes a reversed residue chord an actual reversal, not a new distinct record with disjoint roots. Thus all different-gap fibres are bounded except the single reversed source chord. No simultaneous two-port alignment theorem is needed for this stronger prime-restricted proof of (8).

It also gives the **actual one-port** averaged Schatten bound. Let \(X_{\xi,\chi}\) be one genuine coherent port matrix on actual chosen target chords and actual centers, with the same \(\zeta,\theta\) from (1), original coefficient \(a_e b_d=1/(N_eN_s)\) when chord \(d\) belongs to real outer record \(s\), and any prescribed physical mask or frequency-independent unit decoration. The original cross-code intermediate spaces \((e,0),(e,\sigma)\) are allowed: each physical edge is present once at the plain index and once at its actual \(\sigma\), so a four-edge Schatten expansion has only a fixed number of copies of each physical term. Write \(A_2=\sum_e a_e^2,\ A_4=\sum_e a_e^4,\ B_2=\sum_d b_d^2,\ B_\infty=\max_d|b_d|\). Then
\[
 \frac1{p(p-1)}\sum_{\xi,\chi}\|X_{\xi,\chi}\|_{S_4}^4
 \ll A_2^2 B_2 B_\infty^2+A_4B_2^2.                       \tag{9}
\]
Here expansion and the single actual Haar orthogonality compare **two common target chords** \(d,d'\) at the same relative \((\zeta,\theta)\) for a fixed source pair. For a good source pair, reading \(d\) leaves \(O(1)\) choices of \(d'\) and costs \(B_2 B_\infty^2\). The repeated source, reversed source, and equal-gap exceptional source pairs form a graph of bounded degree in either direction by §2 and the preceding paragraph (the property of having a positive-dimensional fibre is symmetric). Their source weight sum is \(O(A_4)\) by \(a_e^2a_{e'}^2\le(a_e^4+a_{e'}^4)/2\), and their target weight is bounded by \(B_2^2\). This proves (9), including original nonuniform row weights without reusing \(N_e\) as a selectable phase tag. If several physical occurrences share a target chord, its column count must be charged before applying this ledger.

On a true root-private dyadic \(K\)-book (9) is \(O(K^3G^{-8})\) on each port. This is also an independent route back to the joint fourth bound: for each actual \((\xi,\chi)\), \(\|X_{\xi,\chi}DY_{\xi,\chi}\|_{HS}^4\le\|X_{\xi,\chi}\|_{S_4}^4\|Y_{\xi,\chi}\|_{S_4}^4\). The first factor is always \(O(K^4G^{-8})\) by its genuine Hilbert–Schmidt bound, and (9) averaged on the other gives \(O(K^7G^{-16})\). This factorization uses the actual independent leaves and the same \((\xi,\chi)\), not an independently resampled second port.

Outside a root-private source inventory but still at fixed exact \(t\), a prescribed directed source chord has \(M^{o(1)}\) complete center lifts by the exact opposite binary score bound on the ordinary clean sector. Thus bounded exceptional **chord** degree can alternatively be implemented with that subpower occurrence cost. The corresponding statement for a boundary that forgets many physical outer companions still requires a real merge/load bound; a factor of four in §4 was specific to the root-private outer book.

The regression independently expands this primitive first jet in \(\mathbb F_p[\rho]/(\rho^2+\rho+1)\): all 31,092 trials agree, and each vanishing trial is the exact chord reversal, not a new clean source.
