# True distinct-chord companion derivatives: absolute voltage anchors force bounded fibres

**Result.** Use the actual C02 companion role \(c_i=(x,y_i)\), \(d_i=(a,v_i)\) with shared positive source and target roots but two genuine, possibly different target negative roots. At an inert native prime \(q>3\), fix the two starting absolute additive voltages, the two additive derivatives and the two multiplicative derivative ratios. If the original target-score jump \(C'-C\) is nonzero modulo \(q\), then only \(O(1)\) ordered pairs of active target triples survive in the live chart. The source-only exceptions are an ordinary \(n^5M^{o(1)}\) original incidence deletion.

In particular, on CP94-A (where the derivatives are fixed on the same full records), a predetermined subpower menu of the **two starting absolute voltages** would pay that complete fibre in the existing injective strip. The theorem does not synthesize the menu, and does not require both ports to share the full target chord. It neither relabels an old polarization nor concerns the scalar Fourier weight transfer.

## 1. Genuine data and the source-only exceptional charts

Write \(f(z)=z^3+\kappa z\), \(j_i=x-y_i\), \(G_i=f(x)-f(y_i)\). Assume native units \(j_iG_i\ne0\), and all \(\theta_i\) are defined and nonzero on both leaves. On unprimed and primed real leaves respectively put \(r_i=a-v_i\), \(D_i=f(a)-f(v_i)\), and \(r_i'=a'-v_i'\), \(D_i'=f(a')-f(v_i')\). Absolute voltages \(z_i,z_i'\) satisfy
\[
 r_i(D_i-G_i-z_i)+j_i z_i=0,\qquad
 r_i'(D_i'-G_i-z_i')+j_i z_i'=0 .
\tag{1}
\]
The prescribed nonzero exact/native score jump here is
\[
 C'-C=u\ne0\quad\text{in }\mathbf F_q,\qquad
 C=f(v_1)+f(v_2),\quad C'=f(v_1')+f(v_2').
\tag{2}
\]
For the main physical one-per-native-column strip, a nonzero true shift between distinct native columns gives this \(u\); a mere nonzero integer multiple of \(q\) is not sufficient. The genuine phase ratios are \(m_i=\theta(c_i,d_i')/\theta(c_i,d_i)\in\mathbf F_q^\times\); the phases are given in (1) of [the affine gap note](support-native-same-target-affine-gap.md), separately evaluated on \(v_1,v_2\).

Discard the source-only conditions \(\kappa^2+j_iG_i=0\). At each original \(q\) with the clean raw mask, fixing \(i,x\) gives only four choices for \(y_i\), because \(j_iG_i=(x-y_i)^2R(x,y_i)\) has degree four and leading coefficient one in \(y_i\). The other negative root has at most \(n\) choices and the fourth source root is read from the original native score equality modulo \(q\). As in [the affine gap original bad-chart ledger](support-native-same-target-affine-gap.md), the target at fixed original true level has at most \(n^{2+o(1)}\) completions, and the first mark attaches to its literal score difference. The root-scale original bank has \(O(n)\) primes: this deletion costs \(n^5M^{o(1)}\) original positive source/target incidences. In fact the proof below only needs one of the two single-port source curves to avoid the exception, but the separate deletion is convenient and cheap.

## 2. A long infinity branch is compulsory somewhere on a putative curve

For any fixed absolute \(z_i\) rewrite (1) in the unprimed port as
\[
 3\,[r_i(a+v_i)]^2=-r_i^4-4\kappa r_i^2+4(G_i+z_i)r_i-4j_i z_i .
\tag{3}
\]
Over the algebraic closure this live curve is irreducible. Indeed a quartic with no cubic term that is a square up to scalar must be a scalar times \((r_i^2+b)^2\); matching coefficients would require \(z_i=-G_i\) and \(j_i z_i=\kappa^2\), the paid source-only exception. With \(r_i\ne0\), (3) is birational to the actual ordered port and no removed component is resurrected. At \(r_i=\infty\) it has long branches with \(a=\infty\) and \(v_i/a=\omega\), either primitive cube root.

If a live positive-dimensional solution to all the prescribed labels existed, take an irreducible curve in it. The function \(a\) cannot be constant: (1) would fix the other two unprimed roots up to finitely many possibilities; (2) and the [absolute triple-fibre bound](support-native-distinct-companion-absolute-voltages.md) then give finitely many primed triples. Thus its projection onto the first irreducible absolute port curve is dominant. Every place of that port curve extends to a place of the solution curve. Choose a place where the first port is long. The other port is not assumed independent of it; it is merely one of two kinds at this same place, as follows.

## 3. The two local profile expansions

Write \(a\) large; expansions can be made in \(1/a\) on each of the indicated simple scaled branches. From \(D_i=G_i+z_i-j_i z_i/r_i\), if \(r_i\) does not tend to zero then \(D_i\) is bounded and \(v_i\) shares the order of \(a\) with cube-root ratio. A finite nonzero \(r_i\) or a growing \(r_i=o(a)\) would make \(D_i\sim3a^2r_i\) unbounded; consequently this kind is long. For long ratio \(v_i/a\to\omega\ne1\), the scaled defining equation is simple (its limiting derivative in \(v_i/a\) is \(-3\omega^2\)). Expansion gives
\[
 v_i=\omega a+\frac{\kappa(1-\omega)}{3\omega^2a}
 -\frac{G_i+z_i}{3\omega^2a^2}+O(a^{-3}),\qquad
 D_i=G_i+z_i+O(a^{-1}).
\tag{4}
\]
The actual quotient phase has
\[
 \theta_i=
 \frac{a}{j_i\omega}
 \left(1-\frac{K_i(\omega)}a+
  \frac{B_i(\omega)-j_i^2z_i/[G_i(1-\omega)^2]}{a^2}
  +O(a^{-3})\right),\qquad
 K_i(\omega)=\frac{j_i+(2x+y_i)\omega}{3},
\tag{5}
\]
where \(B_i(\omega)\) depends on the fixed source and \(\kappa\), not on \(z_i\). To check the \(z_i\)-dependent coefficient, (4) shows the first change in \(v_i\) is at \(a^{-2}\); in the cubic cross bracket this first changes order zero, which is relative order \(a^{-3}\). In the cofactor write \(j_i^2R(a,v_i)-G_i r_i=-G_i r_i(1-j_i^2D_i/(G_i r_i^2))\); its first relative \(z_i\)-dependent term is exactly the displayed order \(a^{-2}\). The first relative coefficient in (5) is also (5) of the affine gap note with the old slope \(a/v_i=\omega^{-1}\) and \(D_i=O(1)\): its \(K_i^{\rm old}/(1-\omega)\) equals \([j_i+(2x+y_i)\omega]/3\).

If \(r_i\to0\), then it is short: \(r_i=\gamma_i/a+O(a^{-2})\), \(\gamma_i^2=-j_i z_i/3\). For \(z_i\ne0\) the balance \(3(ar_i)^2+j_i z_i=0\) is simple for either \(\gamma_i\); for \(z_i=0\) the live equation is \(D_i=G_i\), and its simple short solution has \(r_i=G_i/(3a^2)+O(a^{-3})\), \(\gamma_i=0\). Then
\[
 D_i=3\gamma_i a+O(1),\qquad
 \theta_i=-\frac{3a^3}{2G_i}
 \left(1-\frac{x+y_i+\gamma_i/j_i}{2a}+O(a^{-2})\right).
\tag{6}
\]
Indeed the two first cross-bracket terms in this short regime are
\(-2j_i a^2-[j_i(x+y_i)+\gamma_i]a\); the remaining numerator factors have no first relative \(a^{-1}\) term. The different pole orders one and three distinguish the long and short cases in an actual phase-ratio equation.

## 4. Equality of both oriented profiles contradicts the nonzero score jump

At the chosen unprimed place,
\[
 C=2 f(a)-D_1-D_2=2a^3+A_1a+O(1).
\]
Likewise for the primed place, because \(C'\) has a pole by (2), so by the earlier absolute pole ledger \(a'\) has a pole. Hence \(a'=\eta a+O(a^{-1})\), \(\eta^3=1\): first use the leading cubics, then factor \(a'^3-a^3\) and use (2). Equal pole orders of the actual ratios imply each primed port is the same long/short kind as its unprimed partner.

In the first, chosen long port, let \(\omega,\omega'\) be the two actual long slopes. Its leading ratio is \(\eta\omega/\omega'\in\mathbf F_q\), a cube root of unity. Inertness forces it to be one, so \(m_1=1,\ \eta=\omega'/\omega\). Matching the constant term of (5) gives \(K_1(\omega')=\eta K_1(\omega)\). But if \(\omega'\ne\omega\) the difference is \(j_1(1-\eta)/3\ne0\); thus \(\omega'=\omega,\ \eta=1\). In the second port, if long its leading ratio is also one and its long slope is preserved. If short, its leading ratio from (6) is one, and comparison at the first relative order forces \(\gamma_2'=\gamma_2\), hence \(z_2'=z_2\). This includes the zero-voltage short branch.

Consequently the coefficient of \(a\) in both score expansions is now the same (only short coefficients \(3\gamma_i\) enter it), and \(a'-a=O(a^{-2})\). Comparing the next absolute \(a^{-1}\) term in (5) forces \(z_i'=z_i\) in every long port; the possible shift \(a'-a\) cannot affect that coefficient. Now in the chosen long port the local phase function is exactly the same Laurent series in both variables: its implicit series is determined by the same absolute voltage and the same long slope. It has a simple pole, so its inverse local series (apply inversion to \(1/\theta_i\) in \(1/a\)) is unique. The equality of phases therefore gives \(a'=a\) in the completed field, hence as rational functions on the putative curve. The same unique local implicit series on each long/short branch gives \(v_i'=v_i\) for both ports. This implies \(C'=C\), contrary to the native nonzero \(u\).

We have excluded all positive-dimensional live components without imposing an unjustified independent choice of the second port’s branch. Clearing the fixed-degree live equations and applying the bounded-degree isolated-fibre Bézout bound now gives \(O(1)\) ordered active triples on both leaves. The original signed-injective strip lifts these residues uniquely; the unused fourth roots are read from the known native score and fixed level as in the absolute bound. A predetermined \(J\)-element menu for \((z_1,z_2)\) costs \(O(J)\) true record pairs at the fixed actual derivatives and native displacement. This is meaningful only if the menu is supplied before reading the unknown absolute voltages.

The [regression](../experiments/check_support_native_distinct_companion_absolute_derivative.js) checks 360 third-order long expansions, 216 short expansions and 72 inert sign comparisons. It also checks 25,609,112 actual finite-field derivative comparisons with nonzero native score jump across three inert fields and three pure/nonpure coefficients; the observed maximum ordered residue fibre was ten. Those finite checks illustrate but do not replace the proof, and they do not generate an original heavy input with a short absolute-voltage menu.
