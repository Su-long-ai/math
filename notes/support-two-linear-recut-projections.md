# Two arbitrary independent linear projections of the four true recuts

This strengthens [coordinate-pair independence](./support-two-recut-dominant-image.md) on the **same** original \(t\)-weighted product, carrier decomposition, and typical independent small measuring prime. It includes the two paired-reversal degenerate slope directions. It is a statement about a supplied bounded-degree algebraic forecast, not a signed lower or a complete prime-pricing argument.

For a fixed actual source \(E\), let \(L_1,L_2\) be linearly independent linear combinations over the measuring field of the four original \(H_i(E,F)\). Their coefficient matrix may be determined separately for each actual \(E\). Then outside a fixed-complexity proper bad source locus, **uniformly over this matrix**, \(L_1,L_2\) are algebraically independent on every retained target completion. The characteristic-zero generic geometry and the sufficiently large good-characteristic proof are identical.

Use \(J_i,K_i,G_i,P_i=J_iK_i\), target \(r,s,g\), and the literal four recut rational functions from the coordinate-pair note. Recall
\[
  J_{i+2}=-K_i,\quad K_{i+2}=-J_i,\quad G_i+G_{i+2}=t,\quad P_i=P_{i+2}
   \qquad (i=1,2).
\]
The four \(J_i\) and four \(K_i\) are pairwise distinct generically, all gap/score-pair and gap/gap dominance conditions in that note apply, and \(P_1\ne P_2\) generically (their difference factors into the two actual same-shore signed root differences). Write \(a=J_i(E)\) on a private divisor \(C:r=a\); the symmetric \(s=K_i(E)\) chart works with exchanged names. The simple pole of \(H_i\) is already known.

## 1. At least one reversal companion survives elimination

Write the four coefficient columns as \(c_i\in k^2\). If either \(\det(c_1,c_3)\) or \(\det(c_2,c_4)\) is nonzero, choose such a reversal pair \(i,i+2\). By an invertible change of the two output coordinates make \(H_i\) active in \(L_1\) and absent from \(L_2\), and thereby leave its companion \(H_{i+2}\) active in \(L_2\). On \(C:r=a\), the first form has the private simple pole. The second is regular generically (none of its other \(J\)'s is \(a\), and \(s\) varies).

At \(s=-a=K_{i+2}\) on \(C\), the companion has a genuine pole unless \(g=G_{i+2}\) there. Its numerator factor \(a s-P_{i+2}\) is nonzero at this value because \(a\ne J_{i+2}\). No other remaining term has an \(s-K_j\) pole because the \(K_j\)'s are distinct. If \(g\) itself has a pole at a selected preimage, the companion term has strictly higher order than the other terms and cannot cancel. If \(g\) is finite, the geometric \(g\)-values at \(s=-a\) on the normalization of the fixed target curve form a bounded set depending only on \(a,C\). The opposite score \(G_{i+2}=t-G_i\) of the source varies over a generic \(J_i=a\) fibre by the actual score/gap dominance receiver, so those equalities are excluded generically. For a full three-dimensional target there is instead a free \(g\) at fixed \(r=a,s=-a\). Thus \(L_2\) is nonconstant on \(C\). Taking the leading \(L_1\)-coefficient in a hypothetical polynomial relation gives the same contradiction as in the coordinate-pair note.

These exceptional tests depend on the recut index and the carriers, not on the coefficients of the projected forms.

## 2. Both reversal pairs are rank one

If both determinants vanish and the total coefficient matrix still has rank two, the two pairs span different one-dimensional column lines. Change the output basis so that
\[
        L_1\text{ uses only }H_1,H_3,\qquad
        L_2\text{ uses only }H_2,H_4.
\]
Choose any active \(i\in\{1,3\}\) of \(L_1\). At least one of \((J_i,P_2)\) and \((K_i,P_2)\) is dominant on the source by the coordinate-pair argument, because \((J_i,K_i)\) is dominant and \(P_2\) is nonconstant. Say use \(r=a=J_i\). The other chart interchanges \(r,s\) throughout. On \(C:r=a\), \(L_1\) has a simple pole and \(L_2\) is finite generically. If the latter is nonconstant there, independence follows as before. The possible constant case is the issue.

The **whole** second form has a common exact factor:
\[
                 L_2=(rs-P_2)\,\mathcal B(E,F),
\]
because both \(H_2,H_4\) use the same recut product. Set \(s_0=P_2/a\). For generic fixed \(a\), each target curve \(C\) has geometric points with \(s=s_0\) at which \(g\) is finite, the surface is smooth and \(r,s\) are regular local coordinates (in dimension three take generic \(g\) and a third coordinate). Indeed \((r,s)\) is generically finite separable in dimension two, and all but finitely many \(s\)-values of each generic \(r=a\) fibre meet its good open. As \(P_2\) varies on the actual source's generic \(J_i=a\) fibre, these finite \(s\)-exceptions cost a proper source locus. Take such a point. The other two denominators in \(L_2\) are units there: \(a\ne J_2,J_4\), and \(P_2/a\) cannot equal \(K_2\) or \(K_4\). Also \(s_0\ne K_i\) by \(P_2\ne P_1\). For the other first term one may exclude \(s_0=K_{i+2}=-a\) by the same variation of \(P_2\) at fixed \(a\). Thus \(L_2\) is regular and zero at this point, and \((r-a)L_1\) is regular there.

If \(L_2|_C\) is constant it must therefore be zero. The rational function \(L_2\) on the whole target is not identically zero, by its own active private pole. Let \(\nu=\operatorname{ord}_C(L_2)>0\) and \(z=r-a\). Since \(rs-P_2\) is a unit generically on \(C\), \(\operatorname{ord}_C(\mathcal B)=\nu\). In the smooth local chart at the point \(s=s_0\), \(\mathcal B/z^\nu\) is regular: \(\mathcal B\) has unit denominators, and \(z\) cuts out the sole smooth local component \(C\). Thus
\[
           (z^{-\nu}L_2)|_C=(as-P_2)(z^{-\nu}\mathcal B)|_C
\]
vanishes at \(s=s_0\). The residue of \(L_1^\nu L_2\) is nonzero generically, by the pole and zero orders, but vanishes at that point because \(zL_1\) is also regular there. It is therefore a nonconstant function on \(C\).

If a polynomial relation in \(L_1,L_2\) existed, take its monomials \(L_1^aL_2^b\) of minimal \(C\)-valuation \(\nu b-a\). After extracting their common \(L_1\)-power, their nonzero initial polynomial is a polynomial of the residue of \(L_1^\nu L_2\). It cannot vanish by the just-proved nonconstancy. This proves independence also in the paired-degenerate case. No moment assumption on the target's rational graph \(g=g(r,s)\) was needed.

Only a bounded list of gap coordinates, reversal pairs, and carrier fibre tests occurs in both arguments. Bad source loci therefore have the same uniform bounded complexity before **any** projected coefficient matrix is chosen.

## 3. Matched counting scope

The target/source raw caps of the [coordinate-pair note](./support-two-recut-dominant-image.md) now exclude arbitrary fixed-degree curves in \((L_1,L_2)\), possibly from a small power-size menu chosen separately for each measured prime, exact \(t\), and actual whole source. On the retained true product a curve has conditional cost \(O(p^{-1+\eta})\), and a specified pair of forecast values has \(O(p^{-2+\eta})\) cost outside the bounded exceptional output pairs, by the same dimension/fibre argument. These are after the usual small prime-averaged actual row deletions; the original \(B_t^2/T\) normalization is unchanged. This does not give a supply of such forecasts, or make the fourfold peak in its thinner viable measure disappear.

[Independent chart check](../experiments/check_support_two_recut_projected_slopes.js) uses real original source rows and a deliberately constructed local constant-level field branch to exercise the degeneracy in §2; no actual integer abundance is imputed to that branch.
