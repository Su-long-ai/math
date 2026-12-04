# Native signed operator with rational forward corrections in the genuine gap and score

Keep the genuine old mark \(p\mid t\), \(t\ne0\), and the live, globally raw/score-injective bank of the [literal native operator](https://github.com/Su-long-ai/math/blob/6e4b9e2114a6982384ea2d514aecc8526a7470c1/notes/support-native-score-curve-forecasts.md#2-arbitrarily-row-dependent-rational-score-corrections-in-the-old-signed-operator). This note extends its score-only calibration to **both the actual target upper gap \(r\) and the actual common target score \(h\)**, without changing any weight, mask or prime. Before choosing either Fourier variable, for each whole genuine source \(E\), prescribe arbitrary rational \(A_E(r,h),B_E(r,h)\) of uniformly bounded degree \(D\) over the old field. Keep only terms on their common live chart (\(B_E\) is finite and nonzero). The same weighted full-Haar \(S_4\) bound holds for
\[
 (H-A_E(r,h),\ V/B_E(r,h)).
\]
Whole-row and whole-column gauges, and arbitrary static edge masks, retain exactly their earlier scope. This is an upper, not an automatic lower for the old positive scalar input. In particular this permits target-dependent rational adjustments, **not** a tabulated adjustment by both raw endpoints.

## 1. Source pairs and the target surface

Use the original literal orientation \(E=(a,b)\), second source \(E'=(a',b')\), target \(F=(c,d)\); source gaps \(j,k,J,K\), sums \(X,Y,X',Y'\), common native scores \(g,g'\); target gaps \(r,s\), sums \(u,v\), common native score \(h\). Thus
\[
 H_E=(g-h)\left(\frac r{j-r}+\frac k{k-s}\right),\quad
 V_E=\frac{\phi(a,c)\phi(b,d)}{\phi(a,b)\phi(c,d)},\quad
 3ru^2=4h-r^3-4\kappa r,\quad 3sv^2=4h-s^3-4\kappa s.
\]
Pairs with \(j=\pm J,\ k=K,\ Y=Y'\), or \(K/k\in\{-2,-1/2,4,1/4\}\) cost \(O(Ln)\) true partners per fixed original source. Indeed one prescribed native sum or gap and one selected actual endpoint determine the whole other chord by the old raw injection; its exact score and the fixed exact \(t\) determine the opposite chord up to the usual divisor factor \(L=M^{o(1)}\). Source sums and gaps are nonzero in the signed-private bank. Work in good characteristic \(p>7\) and regard the stated exclusions as exceptional pairs, **not** discarded individual edges. Every true chart requires \(h\ne g,g'\).

The relative additive equation for fixed \((r,h)\), after subtracting the two rational corrections, still has separate poles \(s=k,K\) with nonzero residues. Thus all live fibres over \((r,h)\) are bounded. A two-dimensional joint level would dominate this plane. To exclude it, fix \(r\) transcendental, write \(K_0=\overline{\mathbb F}_p\), and use a place over \(h=\infty\) of the target curve over \(K_0(r)(h)\). The target vertical \(\phi(c,d)\) cancels **identically** from \(V_E/V_{E'}\); the two source verticals are fixed units.

## 2. First jets at this place

Write \(F_{a,b}(z)=z(b-a)/((a-z)(b-z))\). When the relative additive prescribed value has order at most one at infinity, a finite regular limiting \(s_0\) satisfies
\[
 F_{k,K}(s_0)=L_0(r)
\]
for a rational \(L_0\) (which absorbs \(F_{j,J}(r)\)); we impose no restriction on \(L_0\). If the prescribed order is greater than one, the relative additive equation can only approach one of the simple poles \(s_0=k,K\); the Laurent expansion of \(s-s_0\) then uses integer powers of \(h^{-1}\) by solving in the inverse of that simple pole. At any simple limiting root, the same conclusion follows by ordinary formal Hensel. A root at \(s=0\) or \(s=\infty\) is simple in its corresponding local coordinate because \(k\ne K\).

For a finite, nonzero, nonresonant limit \(s_0\notin\{-2k,-2K\}\), the relative multiplicative leading value is a fixed nonzero scalar times
\[
 \frac{r+2J}{r+2j}\cdot\frac{s_0+2K}{s_0+2k}.
 \tag{1}
\]
Thus a rational relative prescription forces \(s_0\in K_0(r)\) by the nonconstant lower Möbius factor. The actual horizontal first jet from the [literal gap/score receiver](https://github.com/Su-long-ai/math/blob/510c3f269faed5554749a85471faa817c46e8d79/notes/support-native-gap-score-forecast-jets.md) is
\[
 \phi(a,c)=-\frac{3j u^3}{8(2j+r)}
 \left(1+\frac{3r+2X(r-j)/(r+2j)}{u}+O(u^{-2})\right).
\]
In the ratio its \(3r\) term cancels. Put
\[
 f_0(r)=X\frac{r-j}{r+2j}-X'\frac{r-J}{r+2J},\qquad
 g_0(s)=Y\frac{s-k}{s+2k}-Y'\frac{s-K}{s+2K}.
\]
If \(s_0\) is a simple root, the relative \(h^{-1/2}\) coefficient must vanish, giving
\[
 f_0(r)\sqrt r+g_0(s_0)\sqrt{s_0}=0
 \tag{2}
\]
with the two actual independent sign choices for the square roots. Here \(f_0\) has exactly two genuine simple finite poles and is not zero. A constant \(s_0\) gives a rational second term, impossible against the first term which is nonzero times \(\sqrt r\).

For nonconstant \(s_0\) the derivative at it is generically nonzero, and \(g_0(s_0)\ne0\). Equation (2) implies \(s_0=rW(r)^2\) with \(W\in K_0(r)^\times\), and \(f_0+Wg_0(rW^2)=0\). A pole of \(W\) at \(0\) is impossible since \(rW^2\) then tends to infinity, \(g_0(\infty)=Y-Y'\ne0\), and \(f_0\) is regular there. A nonzero finite pole of \(W\) consumes one of the two finite poles of \(f_0\). But the distinct values \(-2k,-2K\) each also have a distinct finite nonzero preimage under the nonconstant rational map \(rW^2\); neither \(0\) nor \(\infty\) can map to a finite nonzero value by odd valuation. At these preimages \(W\) is finite and nonzero, and they consume both finite poles of \(f_0\). Therefore \(W\) is polynomial. Because \(g_0(\infty)\ne0\) and \(f_0\) is bounded at infinity, \(W\) is constant.

Matching the two genuine poles and their coefficients now yields either:
* **Direct:** \(k=W^2j,\ K=W^2J,\ Y=-X/W,\ Y'=-X'/W\). The two underlying shared native scores imply \((W^6-1)j^2+4\kappa(W^2-1)=0\) and the same with \(J^2\). Thus \(W^6=1\) and \(\kappa(W^2-1)=0\). If \(W^2=1\) the two source chords repeat or are signed-reflected. In the remaining pure case their raw coordinates agree up to the cube-root scaling and simultaneous signed reflection, so their individual signed cube scores repeat. Both are excluded by the original signed-private bank.
* **Crossed:** \(k=W^2J,\ K=W^2j,\ Y=X'/W,\ Y'=X/W\). Fixing the actual other upper head \(x'=(X'+J)/2\) forces the nonzero cubic \(YW^3-2x'W^2+k=0\). Thus this costs \(O(Ln)\) true partner references per source, by original injection and exact-score recovery, even if \(p\) is much bigger than \(n\).

## 3. The stationary and resonant places

The double limiting roots are essential once the forecast uses \(r\). Indeed
\[
 F'_{k,K}(s)=\frac{(K-k)(kK-s^2)}{(k-s)^2(K-s)^2}.
\]
Any double root \(s_*\) has \(s_*^2=kK\), hence is a constant and not \(0,k,K\). By the source-pair exclusions it is not \(-2k,-2K\). Comparing the quadratic term in \(s-s_*\) against the \(h^{-1}\) coefficient in the relative additive equation gives \(\delta^2\in K_0(r)\), where \(\delta=\overline{(s-s_*)\sqrt h}\); slower decay would give an unmatched term and \(\delta=0\) is permitted. The logarithmic derivative of the lower Möbius in (1) at \(s_*\) is a nonzero constant. Its variation contributes that constant times \(\delta\) to the relative first jet. The other two contributions are a nonzero rational multiple of \(\sqrt r\) and a constant proportional to \(g_0(s_*)\). If the latter is nonzero, vanishing of the jet would force \(\delta=C(r)\sqrt r+c\) with nonzero \(C(r)\) and \(c\), whose square is not in \(K_0(r)\). If it is zero, write \(s_*=wk,\ K=w^2k\). Since \(w\ne1,-2,-1/2\), the equality \(g_0(s_*)=0\) gives \(Y'=-Y(1+2w)/(w+2)\). Prescribing the actual other lower head \(z'=(Y'+K)/2\) gives
\[
 (2z'-k w^2)(w+2)+Y(1+2w)=0 .
\]
Its leading coefficient is \(-k\ne0\), so these reference pairs again cost \(O(Ln)\) per source.

For \(s\to0\), \(v\) grows at least as \(h\). The two lower horizontals have their usual nonzero leading order \(v^3\), with coefficients regular in \(s\), and first relative corrections \(O(1/v)\); their ratio provides no \(h^{-1/2}\) term. For \(s\to\infty\), \(v/s\to\pm\sqrt{-1/3}\), and \(s,v\) use integer Laurent powers after choosing the sign, so again the entire lower ratio provides no half-step. For \(s_0\in\{-2k,-2K\}\) the limiting root is simple. In this case \(v/\sqrt h\) has leading coefficient in \(K_0^\times\) and an integer Laurent expansion over \(K_0(r)\). The entire lower ratio is then Laurent in \(h^{-1/2}\) over \(K_0(r)\), regardless of its leading order. If that order is nonintegral the rational prescription already fails; otherwise the relative \(h^{-1/2}\) coefficient from it lies in \(K_0(r)\) and cannot cancel the nonzero upper term in \(K_0(r)\sqrt r\). This reasoning also covers the simple-pole limiting \(s_0=k,K\), which are nonresonant under the stated gap exclusions. Thus no other dominant components remain.

## 4. Original weighted normalization

For nonexceptional first pairs the live joint relative fibre has dimension at most one and degree \(O_D(1)\) after clearing only the actual live denominators. On each one-dimensional component some original raw root is nonconstant. Slice it among the \(n\) allowed original residues and use Bézout plus raw injection; this gives \(O_D(n)\) actual targets for every fixed joint relative value. No count of all field points, no independent new prime, and no replacement variable is used.

Use this cap on the equality of two true corrected relative labels in the original additive × full multiplicative Haar expansion of the fourth moment. Exceptional first pairs have at most \(O(Ln)\) partners, and the other pairs have at most \(O_D(n)\) fourth-corner choices after the third corner is fixed; either costs \(O_D(LnR_{p,t}^3)\) with the original unit-mask cap. For the actual original normalization, \(S_0=\sum R_{p,t}^2\), \(\sum R_{p,t}\le Ln^4\), and the same Hölder bound is \(O_D(L S_0(n^5/S_0)^{1/4})\). Original static signed weights are kept; a coefficient cap, if used instead of a unit mask, enters at its fourth power before taking the fourth root. The Haar average and the requirement that the forecast be chosen before mode sampling are unchanged. This proves an expanded set of admissible rational corrections, **not** that any such correction makes the old positive scalar lower into a coherent mixed Fourier lower.

The [symbolic regression](../experiments/check_support_native_gap_score_relative_gauges.py) checks the actual stationary derivative and coefficient, both physical head equations, and direct/crossed first-jet formulas. It does not replace the above place-by-place argument.
