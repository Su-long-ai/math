# Two horizontal increments need a true curve, even at the native prime

This receiver uses the actual \(p\mid t\) positive law, not an independent-prime diffuse approximation. It needs only the native raw atom \(O(p^{-1-\sigma})\) from [1938078d](https://github.com/Su-long-ai/math/blob/1938078d2c3689b151f6098be6b812f27837f89d/notes/support-native-cold-four-slot-rms.md). On the separated [true target transpose](https://github.com/Su-long-ai/math/blob/8e2d1ccbdb3997e2f5ea448b119db1a1313b481a/notes/support-native-transpose-mixed-nonprincipal.md), two known horizontal increments after three fixed source rows leave \(O(p)\) possible whole target raw residue rows. Consequently one can avoid a power-small adaptive menu of increments before the same genuine native four-curl birthday argument, without a \(P\)-co-bin.

## 1. Joint receiver, including both exceptional full dimensions

At the fixed field write the source rows as \(E_i=(x_i,y_i;u_i,v_i)\), \(0\le i\le2\), with nonzero gaps \(J_i,K_i\), upper score \(G_i\), product \(P_i=J_iK_i\). Their pairs \((J_i,K_i)\) are distinct; individual gaps and scores may repeat. The true target is \(F^\top\) in the fixed physical transpose, at the same level \(t\). Write \(r,s,g\) for its two gaps and upper score. In this proof the target gaps are nonzero; a separate alias budget for their zero cases is given in §2. The old horizontal denominators are units. The literal observations are
\[
 H_i=(g-G_i)a_i,\qquad
 a_i=1+\frac{J_i}{r-J_i}+\frac{K_i}{s-K_i}
    =\frac{rs-P_i}{(r-J_i)(s-K_i)} .
\]
In particular, throughout the separated stock \(g-G_i\ne0\). Only compare edges with \(H_i\ne0\), as supplied below. No units of multiplicative words are assumed here.

Prescribe two arbitrary native values \(H_0-H_1=h_1,\ H_0-H_2=h_2\). Put \(A_i=a_0-a_i\), \(B_i=-G_0a_0+G_i a_i\). Off the base \(A_1=A_2=0\), eliminate \(g\) using
\[
       R=(h_1-B_1) A_2-(h_2-B_2) A_1=0.                    \tag{1}
\]
For \(G_0=G_1=G_2\), this is \(h_1 A_2-h_2 A_1\). The three \(a_i\) are linearly independent over constants: among three distinct gap pairs, some gap on one axis is unique, so its pole first kills its coefficient; the remaining two distinct pairs have a private pole as well. Thus (1) is nonzero unless \(h_1=h_2=0\). In that case, the only additional component off the base would be \(g=G_i\), forbidden by the actual transpose scores.

If the \(G_i\) are not all equal, (1) is nonzero for every \(h_1,h_2\). Indeed rebase the two equations if needed. At a unique \(J_i\)-pole the residue, up to a nonzero scalar, is
\[
     h_{jl}+(G_j-G_i)a_j+(G_i-G_l)a_l \quad\text{at }r=J_i ,
\]
where \(j,l\) are the other two indices and \(h_{jl}\) is their prescribed difference. This is nonzero by the \(K_j,K_l\) poles if they are distinct. If they coincide, their single residue is nonzero when \(G_j\ne G_l\). The assertion with axes reversed is identical. If **every** available unique gap test failed this criterion, all the unique gaps on both axes would belong to the same index \(i\), since failure at two indices forces all three scores equal. But then the other two indices have equal gaps on both axes, contrary to the distinct pairs. This proves the claimed nonzero elimination uniformly, including partially repeated scores or gaps.

For the base, if any two \(J_i\)'s coincide then the corresponding \(K_i\)'s differ and \(a_i-a_j=(K_i-K_j)s/((s-K_i)(s-K_j))\ne0\). The same holds with the axes reversed. Otherwise the \(J\)'s and the \(K\)'s are separately distinct. Write
\[
     R_i(r)=\frac{(J_0-J_i)r}{(r-J_0)(r-J_i)},\qquad
     S_i(s)=\frac{(K_0-K_i)s}{(s-K_0)(s-K_i)}.
\]
The base has \(R_1(r)=-S_1(s)\) and \(R_2(r)=-S_2(s)\). A common geometric curve cannot have either variable constant. The pair \(R_1,R_2\) generates the rational field in \(r\): the two degree-two maps have different involutions \(r\mapsto J_0J_i/r\), and so cannot share any proper subfield (both extensions have degree two). Likewise \(S_1,S_2\) generate the field in \(s\). Consequently any common curve is the graph of a Möbius transformation \(s=\lambda r\) or \(s=\lambda/r\); these are the only transformations preserving the common zero pair \(0,\infty\). Matching the separate and simultaneous poles gives \(K_i=\lambda J_i\), respectively \(K_i=\lambda/J_i\), for every \(i\). The scaling has \(S_i(\lambda r)=R_i(r)\), not its negative, and fails in odd characteristic. The reciprocal option requires all \(P_i=\lambda\), and on this curve \(rs=\lambda\) **all three \(H_i\) vanish**. It is therefore excluded by our edge mask. All remaining base points form a bounded finite set.

Thus the native \((r,s,g)\) solution set has dimension at most one and bounded degree. The \(O(p)\) native point bound follows by ordinary fixed-degree curve counting (include finitely many vertical affine \(g\)-lines above base points). Each \((r,s,g)\) lifts to at most four actual raw residue rows: after fixing either nonzero gap, its genuine score equation is quadratic in the raw head. There is no arithmetic use of a *finite* geometric cover at a zero gap.

## 2. Physical mask and adaptive increment avoidance

Start with the genuinely regenerated native roster at fixed \((p,t)\) and the separated binary raw/score screens of the linked transpose note. Use its original nonnegative normalized row measure \(\nu\) and the actual native four-slot absolute atom cap \(\epsilon\ll p^{-1-\sigma}\). After pulling target observations back by \(F\mapsto F^\top\), it has the same atom cap. Everything below is uniform in the real weights within each raw residue cell.

The marked transpose target has zero \(r\) or \(s\) exactly when one original opposite-sign raw pair aliases (for example \(r=x_F-u_F=0\)). Its transposed score vanishes modulo \(p\), and since \(p\mid t\) the other transposed score vanishes as well, whether or not its raw gap vanishes. This is precisely a pair of disjoint true opposite-score divisibilities inside the original row, after undoing the transpose. The scores are nonzero as exact integers after the ordinary physical aliases are paid. The original [hereditary common-divisor pruning](https://github.com/Su-long-ai/math/blob/main/notes/hereditary-scalar-gcd-pruning.md) applies to these two score differences (the other original row untouched): all occupied score cells of the original set had already been made cold. This bounds the omitted rows with the genuine \(B_{p,t}^2\) weighting, because each such row can be paired with every other row at that \((p,t)\), and the nonzero exact \(t\) gives bounded names. The composite version is the fixed union at its literal prime factors. No inverse root selection or one-dimensional conclusion at \(r s=0\) is needed. Trim bins with an atypically large removed fraction by weighted Markov, and retain the rest with comparable masses before applying the stated conditional cap.

For the resulting nonzero-gap product, at most a power-small aggregate change was made; masks after regeneration are accounted with the same incoming weights rather than declared positive. At each original roster the transpose satisfies
\[
        P^\top=P-ab,\quad a=x_F-v_F,\quad b=u_F-y_F,
        \qquad ab\ne0\bmod p.
\]
So if \(a_c=\nu(P=c)\), \(b_c=\nu(P^\top=c)\), then \(a_c+b_c\le1\) and \(\sum_c(a_c+b_c)=2\). As the score difference and the two denominators are units, \(H(E,F^\top)=0\) if and only if \(P_E=P_F^\top\). Thus
\[
 \Pr[H(E,F^\top)=0]\le
        \sum_c a_cb_c\le \tfrac14\sum_c(a_c+b_c)^2\le\tfrac12 .
\]
This uses the **same** row measure on both shores. Any separate power-small exact chart losses are subtracted, not called unary. Partial row discrepancies can be handled in the original weighted average.

Given the two complete real sources \((E_0,E_1)\), let \(\mathcal M(E_0,E_1)\) be any menu of at most \(L\) residues. Then on the same three-vertex product, including both edges \(H_0,H_1\ne0\), its incremental concentration is
\[
 \Pr[H_0(F^\top)-H_1(F^\top)\in\mathcal M(E_0,E_1)]
                         \ll (1+L)\sqrt{p\epsilon}.          \tag{2}
\]
Indeed Jensen repeats the true source \(E_1\) independently as \(E_2\), still testing the same \(E_0,F\). Source gap-pair aliases cost \(O(p\epsilon)\): at each fixed nonzero \((J,K)\) there are \(p\) possible \(G\) and at most four native raw lifts for each. Otherwise §1 with the \(L^2\) choices gives \(O(L^2 p\epsilon)\). Take the square root. If the menu depends on a complete independent real test row, freeze that row first. The transpose may be moved to the source shore instead, as \(H\) is symmetric, but two different orientation estimates are not automatically simultaneous on one conditional four-curl.

## 3. Positive use before the same native birthday

In the common-neighbour test for two actual sources \(E_0,E_1\), retain \(F\) only when both horizontal values are nonzero and their true increment avoids the nominated menu. With no menu the average common-neighbour mass is at least the square of the surviving edge density, hence bounded below. By (2), for \(L<p^{\sigma/4}\) the averaged mass stays bounded below. Apply the original birthday test **now**: co-bin \(F\) by this nonzero-menu-avoiding difference and by the one angular quadratic ratio sign of the two actual rational \(V\)'s. There are at most \(2p\) cells and one obtains \(\gg1/p\) C4 mass at the same genuine \(p\mid t\), with native additive curl zero and angular holonomy square and with the equal incoming horizontal differences outside the whole menu. This conclusion does not pay for \(t\)-dependent naming or force a signal above the birthday floor.

For a squarefree \(m\) from a fixed number \(s_0\) of disjoint polynomial-scale banks, with total exponent fixed sufficiently small (in particular \(m\ll n^{1/2}\)), it suffices to obtain each factor's raw cap on the **same** native \(m\mid t\) measure. One can insist before regeneration that every raw root is cold in its original score class modulo every subproduct \(R\mid m\), by divisor averaging and a finite union. For each subproduct type separately, the sum of the unnormalized squared raw-cell masses over native \(m,t\) is bounded by
\[
 O(1)\sum_{R}\sum_{t\ne0:R\mid t}\sum_{\mathbf c}
                 B_{R,t}(\mathbf c)^2
          \ll T R_0^{-1-\kappa+o(1)} .
\]
Here \(R\asymp R_0\), \(B_{R,t}(\mathbf c)\) are the actual cold-at-\(R\) score-roster counts of [1938078d](https://github.com/Su-long-ai/math/blob/1938078d2c3689b151f6098be6b812f27837f89d/notes/support-native-cold-four-slot-rms.md), and the fixed number of complements of \(R\) for each exact nonzero \(t\) is from divisibility. Score classes dominate raw classes. Divide by the original regenerated marked mass \(\gg T/M^{o(1)}\) and use the same heavy-cell trim separately for each fixed subproduct type, averaging the losses once. For simultaneous nonzero horizontal values, do not union the individual \(1/2\)-loss bounds. At each factor independently two-colour the field values of \(P\). Keep those identical actual rows on both shores for which every \(P\) has colour zero and every \(P^\top\) has colour one. Each actual row survives with probability \(4^{-s_0}\) because \(P\ne P^\top\) at each factor, so one colouring keeps at least this much conditional row mass in each \((m,t)\) roster. Every cross pair then has all literal \(H\)'s nonzero, the raw caps renormalize by at most \(4^{s_0}\), and the original product weights lose only a fixed factor. Now (2) works at each factor on this common measure; use a fixed union over the factorwise menu losses **before** CRT birthday co-binning. The birthday mass is \(\gg1/(2^{s_0}m)\), with all designated differences avoiding their respective menus at all factors. A cap for full \(m\) alone would not imply this conclusion.

[Exact finite-field regression](../experiments/check_support_native_two_horizontal_increments.js) includes genuine pure and nonpure native levels, the two full-dimension base components before masking, bounded fibres after their removal, and state collisions at explicit primes. The true geometry and bookkeeping above are the receiver, not the finite computations.
