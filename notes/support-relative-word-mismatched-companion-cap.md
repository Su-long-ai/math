# Original relative word cells stay bounded when lexicographic target companions differ

**Status: proved the missing ambient relative-port point cap for the strict live CP22/23 chart, hence genuine negligible role-cleaning at an already supplied critical word norm. The unrestricted scalar eighth remains OPEN.**

Combine the q-root/q-score injected true fixed-\(h\) CRT book, the actual CP22/23 fixed source ports and lexicographic admissible target choice, and the same-boundary word construction. The old all-boundary version with the *same* companion necessarily applies when both sources choose the same target chord. This note proves the complementary case, without treating the initially mismatched role as if it were already aligned.

## 1. Set up the actual common-boundary but different-companion port

Fix source chords \(c_1=(X_1,Y_1)\), \(c_2=(X_2,Y_2)\) once for this port, and denote their gaps by \(J,K\ne0\), scores by \(g_1,g_2\ne0\). One genuine outer record has common selected positive boundary \(a\) but different chosen negative roots \(v,w\) for the two sources. Order them so \((a,v)\) is the earlier of the two in CP23's lexicographic list, selected by \(c_1\). Since \(c_2\) selected \((a,w)\), the earlier choice was not admissible for \(c_2\). CP22's exact two-by-two admissibility test says one of the **actual integer** equalities
\[
 P(a)-P(v)=g_2,\qquad a-v=K \tag{1}
\]
must hold, in the fixed depressed-coordinate normalization (constant scale adjustments allowed). Shared graph/companion roots are absent by root privacy, and every retained transition is on the standard live native chart. Allowing both options in (1) costs only a finite factor. Roles and ratio orientation can be inverted at constant cost.

For fixed prescribed relative label \((H,\mu)\), \(\mu\ne0\), the two equations are
\[
 \zeta(c_2,(a,w))-\zeta(c_1,(a,v))=H,\qquad
 \nu(c_2,(a,w))/\nu(c_1,(a,v))=\mu. \tag{2}
\]
Everything below counts this literal ratio of two distinct-companion ports; \(v=w\) is not assumed.

## 2. Exact score rejection

If the first equality of (1) holds, the fixed nonzero \(g_2\) gives only \(M^{o(1)}\) actual pairs \((a,v)\) by the nonzero exact cubic-difference divisor theorem. For each pair, the first equation of (2) prescribes \(\zeta(c_2,(a,w))\). With \(a\) now fixed, put \(r=a-w\). Clearing the \(\zeta\) denominator gives a polynomial of degree exactly four in \(r\): the leading term comes from \(r^2 Q_\kappa(a,a-r)\), independently of the label. Thus there are \(O(1)\) residues for \(w\), hence only that many actual chosen roots. The other positive root is fixed up to the fixed-cubic root bound by the literal exact \(h\).

## 3. Exact gap rejection, arbitrary prescribed \(H\) and \(\mu\)

If the second equality of (1) holds, \(v=a-K\), and the live \(c_1\)-to-\((a,v)\) chart forces \(J\ne K\bmod q\). Write \(r=a-w\). For this section use the depressed polynomial \(f(z)=z^3+\kappa z\) and \(Q_\kappa(a,w)=a^2+aw+w^2+\kappa\). The first equation of (2) prescribes
\[
 \zeta(c_2,(a,w))=\mathcal Q(a),\qquad
 \mathcal Q(a)
 =H+\frac{K(g_1-K Q_\kappa(a,a-K))}{J-K}.
\]
This quadratic has coefficients \(\mathcal Q_2=-3K^2/(J-K)\ne0\), \(\mathcal Q_1=-K\mathcal Q_2\). Consequently its additive plane curve is
\[
 r^2 Q_\kappa(a,a-r)-rg_2+(K-r)\mathcal Q(a)=0. \tag{3}
\]
It has no live vertical component \(r=r_0\ne0\): the coefficients of \(a^2,a\) could both vanish only when \(r=K\), whereas at \(r=K\) the \(a^2\) term is \(3K^2\ne0\). Indeed use \(3r^2+(K-r)\mathcal Q_2=0\) in the linear coefficient \(-3r^3+(K-r)\mathcal Q_1\).

On every nonvertical geometric component of (3), choose a place of its normalization where \(r\) has a pole. At that place \(a\) has the same pole order as \(r\): if the order is larger, the term \(3r^2a^2\) dominates every other one; if smaller, \(r^4\) dominates. Writing \(a\sim\xi r\) therefore gives \(3\xi^2-3\xi+1=0\), so \(\xi\ne0\) and \(2\xi-1=\pm\sqrt{-1/3}\). This conclusion holds regardless of splitting of (3).

By the exact voltage identity, the moving target score is \(D=g_2+(1-K/r)\mathcal Q(a)=O(r^2)\); hence its cofactor \(Q_\kappa(a,a-r)=D/r\) is \(O(r)\). With source \(c_2\) fixed and moving target sum \(t=2a-r\sim\pm\sqrt{-1/3}\,r\), the exact denominator expansion (1) of `support-cross-base-vertical-and-internal-alias-exit.md` gives
\[
 B(c_2,(a,w))\sim r^3/3.
\]
Indeed the only order-three terms with source gap/sum fixed are \(r^3/4-r t^2/4\). In the multiplicative coordinate
\[
 \nu(c,d)=\frac{(f(a)-f(X))(j Q_d-rQ_c)}{g\,B(c,d)},
\]
the moving-target numerator for \(c_2\) has order at most four, while the denominator has order three. Thus \(\nu(c_2,(a,w))=O(r)\).

In contrast for \(c_1\) the target \((a,a-K)\) has **fixed** gap \(K\). Its first numerator factor has order three in \(a\), its second order two (nonzero \(J\)), its denominator order at most two in \(a\), with no identically vanishing physical denominator on any retained component. Thus \(\nu(c_1,(a,a-K))\) has pole order at least three at this place. Their ratio tends to zero, contradicting any nonzero prescribed constant \(\mu\) on a whole component of (3). No issue arises on excluded identically dead components.

After clearing the live denominators, (3) and the second equation of (2) have no common live geometric component. Bounded-degree Bézout yields \(O(1)\) residue pairs \((a,w)\), and therefore also \(v\bmod q\). q-root injection gives unique actual physical roots at every residue, and exact \(h\) again reads the remaining positive root up to \(O_P(1)\). The proof is uniform in the actual center data and the specified label; no extra q-column or companion score was posited.

## 4. Ambient cap and exact native-weight excision

Combining the exact score and gap cases with the old aligned point cap, each literal relative one-port cell on the entire original live CP22/23 carrier has \(M^{o(1)}\) physical records, also when its two source arms choose different target companions. This cap is for fixed two actual sources, **moving common boundary**, and the genuine absolute relative label. For a center pair, with independent outer leaves, one factor's point cap and the \(K\)-leaf bound for the other give \(M^{o(1)}K\) words in a specified full label. For fixed native shift there are at most \(K\) physical center pairs, yielding the ambient cell upper \(M^{o(1)}K^2 G^{-8}\) at the original comparable reciprocal row scale.

Therefore (2) of `support-relative-word-common-target-role-cleaning.md` is unconditional **on this already declared live CP22/23 chart**. Removing all \(O(P_B+K^{3/2}+K)\) bad actual source-target pairs costs at most
\[
 M^{o(1)}(P_B+K^{3/2}+K)K^4G^{-16}
\]
in the true word collision norm. The near-\(K^6G^{-16}\) norm, whenever supplied on the original pretrimmed book, survives onto the actual role-compatible carrier at fixed power. No special cap on genuinely off-chart phases is asserted; those remain in their earlier existing axis/denominator ledgers. The weights inside the retained carrier are not renormalized. No paired positive-to-word critical lower or translation-broad exit is proved by this role-cleaning result.
