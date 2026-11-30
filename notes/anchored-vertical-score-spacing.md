# Exact vertical windows at an actual shared divisor

Let \(A\subseteq[1,M]\cap\mathbb Z\), \(n=|A|\), and use pure cubes. Write \(v(a,b)=a^3-b^3\) for signed chords, and consider the exact four-score relation \(v_4-v_3=t\), where \(t\) is the corresponding signed sum of the two remaining true chord scores. Assume all four chord values are nonzero. All bounds keep actual root membership. This is a vertical-spacing cut, not an assertion that the uncontrolled scores lie in narrow windows.

## 1. Effective cube pitch, including nonunits and \(2,3\)

For a given actual endpoint \(b\) and a positive divisor \(g\) of \(a^3-b^3\), set
\[
 Q(g,b)=\prod_{p^e\Vert g}p^{\max\{e-2v_p(b),\,\lceil e/3\rceil\}} .
 \tag{1}
\]
The congruence \(a^3\equiv b^3\bmod g\) restricts \(a\) to at most \(3^{\omega(g)}\) residue classes of common pitch \(Q(g,b)\). In particular \(g^{1/3}\le Q(g,b)\le g\), and \(Q(g,b)=g\) for unit \(b\bmod g\). The pitch is the same whether evaluated at \(a\) or \(b\) for an actual solution.

Indeed, if \(3v_p(b)\ge e\), the congruence is exactly \(p^{\lceil e/3\rceil}\mid a\). This is the second exponent in (1), at least as large as \(e-2v_p(b)\). If \(3v_p(b)<e\), the valuations force \(v_p(a)=s=v_p(b)\). Dividing by \(p^{3s}\) gives a unit cube equation modulo \(p^{e-3s}\); the unit part of \(a\) lies in at most three classes there, so \(a\) lies in at most three classes modulo \(p^{e-2s}\). This exponent is at least \(\lceil e/3\rceil\). For \(p\ne3\), including \(p=2\), unit roots are simple modulo \(p\), hence lift uniquely; modulo 2 there is only one. At \(p=3\), division by one unit solution reduces to \(u^3=1\bmod 3^j\). Then \(u\equiv1\bmod3\), and \(v_3(u^3-1)=v_3(u-1)+1\) for \(u\ne1\), by expanding \(u^2+u+1\) at \(u=1\bmod3\). Thus there is one class when \(j=1\), and at most three when \(j\ge2\). CRT gives (1). No derivative-regularity or squarefree-modulus restriction is used.

For two distinct allowed \(a,a'\) in one progression with both \(\ge X\ge1\), we have
\[
          |a^3-a'^3|\ge 3X^2Q(g,b).
          \tag{2}
\]
Thus any interval of width \(O(X^2Q(g,b))\) meets only \(O(1)\) scores \(a^3-b^3\) in each progression. A sign change or a fixed translation of the score makes no difference.

## 2. Adaptive windows chosen after five actual endpoints

Expose the two full chords that fix \(t\), then expose one prescribed actual endpoint \(b\) of chord 3. Orient its score as \(v_3=\sigma(a^3-b^3)\) for some fixed \(\sigma=\pm1\), leaving \(a\) unknown. Require that chords 3 and 4 share some positive divisor \(g\) of their nonzero vertical scores. When \(t\ne0\) this \(g\) is a divisor of the known \(t\), of height \(O(M^3)\). Choose \(g\) by divisor enumeration. After all these data, allow up to \(J\) real intervals for either \(v_3\) or \(v_4=v_3+t\), each of width \(O(X^2Q(g,b))\), restricting the unseen root \(a\ge X\). The interval centres and \(X\) may depend on the exposed actual roots and \(g\), but not on \(a\) or either endpoint of chord 4.

The total marked exact count is
\[
                        \boxed{O_\eta(M^\eta J n^5).}             \tag{3}
\]
For each choice of the five roots and \(g\), equations (1)–(2) supply \(O_\eta(M^\eta J)\) actual values of \(a\). A known nonzero \(v_4\) has \(O_\eta(M^\eta)\) genuine lifts: its nonzero horizontal length is a signed divisor of \(v_4\) and fixing that length leaves a genuine quadratic in the other endpoint. This proves (3) after making the intermediate divisor losses smaller than \(\eta\). When \(t=0\), the two marked scores match exactly and the two other scores cancel; each pair has \(O_\eta(M^\eta n^2)\) lifts by choosing one full chord then using the divisor bound. This entire branch costs \(O_\eta(M^\eta n^4)\), without any convention about the divisors of zero.

There is also a useful **relative window of the two marked scores**. Suppose that, for some \(g\mid v_3,v_4\),
\[
                   |v_4-v_3|\ll X^2Q(g,b),                       \tag{4}
\]
where \(b\) is one endpoint of chord 3 and its other endpoint \(a\) is at least \(X\). All such pairs of marked chords have \(O_\eta(M^\eta n^3)\) possibilities: choose chord 4 fully, enumerate \(g\mid v_4\), choose \(b\), and apply (2) in the score interval centred at the now known \(v_4\). The remaining two chords have a fixed signed sum and at most \(O_\eta(M^\eta n^2)\) completions. This proves (3) with \(J=1\) for (4), now without assuming a short-list predictor for \(t\). One may choose \(X\) dyadically comparable to the larger endpoint of chord 3: orient that endpoint as \(a\), split into \(O(\log M)\) scales, and absorb this cost. In particular for unit endpoints and \(X\asymp M\), (4) reaches separations \(O(M^2g)\), even for \(g\) below previously used large-divisor thresholds. It is not necessary that the two horizontal lengths, or the two ordinates themselves, be close.

## 3. Weighted effective measure, replacing a uniform window count

A finite collection of windows is not essential. For each admissible anchor tuple \(\lambda\) and divisor \(g\), let \(S_{\lambda,g}\subseteq\mathbb R\) be the permitted vertical score set, allowed to depend arbitrarily on those anchors and on \(g\). Pull it back to the unknown real root:
\[
 C_{\lambda,g}
    =\{u\in[X,M]:\ \lambda_0+\sigma(u^3-b^3)\in S_{\lambda,g}\},
\]
where \(\lambda_0=0\) for the chord-3 score or \(t\) for the chord-4 score in the five-anchor formulation. Define the effective measure
\[
 \mathcal L_{\lambda,g}
       =Q(g,b)^{-1}
            \big|C_{\lambda,g}+(-Q(g,b)/2,Q(g,b)/2)\big|,          \tag{5}
\]
with \(|\cdot|\) Lebesgue length on the real line, and zero for the empty set. The enlargement is open and thus measurable for arbitrary input sets. It is in the **root metric**, so there is no need to dyadically partition the derivative. In each eligible residue progression every hit gives its interval of length \(Q\) in the enlargement; these intervals are disjoint, up to endpoints, for distinct hits of that progression. Consequently the true hit count is at most \(3^{\omega(g)}\mathcal L_{\lambda,g}\).

The five-anchor proof therefore gives the more general inequality
\[
 T_{\rm marked}\ll_\eta M^\eta n^4+
        M^\eta\sum_{\substack{\lambda\ \mathrm{actual\ five\ anchors}\\t(\lambda)\ne0}}
                         \sum_{g\mid |t(\lambda)|}\mathcal L_{\lambda,g}.
 \tag{6}
\]
Only the weighted average of (5) on the actual anchors matters; exceptional large score sets are permitted when their anchors are sufficiently rare. For \(J\) width-\(O(X^2Q)\) windows the inverse images have length \(O(Q)\) by the mean-value theorem on \([X,M]\); each thus costs \(O(1)\) in (5), recovering (3).

There is an alternative weight that uses **actual shared-divisor support** rather than the six-root score distribution. As in (4), anchor a true nonzero chord \(\gamma\) in slot 4 and one true endpoint \(b\) in slot 3. Allow the slot-3 score, or its signed difference from \(v(\gamma)\), to belong to any set \(S_{\gamma,b,g}\) depending on the three actual endpoints and \(g\). In (5) use the corresponding known translation \(\lambda_0\), and sum \(g\mid |v(\gamma)|\). Then
\[
 T_{\rm marked}
    \ll_\eta M^\eta n^2\sum_{g}\ W_g n\,\overline{\mathcal L}_g,\qquad
 W_g=\#\{\gamma\text{ actual nonzero chord}:g\mid v(\gamma)\},
 \tag{7}
\]
where \(\overline{\mathcal L}_g\) is the mean of (5) over exactly those \(W_g\) actual chords and \(b\in A\), and is zero on an empty bin. This follows by selecting the marked pair with the same spacing argument and completing the other two chords at their known signed sum. The total weights obey \(\sum_g W_g\ll_\eta M^\eta n^2\) by the actual divisor count. Thus (7) has the desired scale if the \(W_g\)-weighted mean of the normalized root-metric measures is subpower, even if individual \(\overline{\mathcal L}_g\) are large. Equation (7) is a criterion on real score windows and actual divisor incidence, not an inference from a thin set of Fourier phases.

Ordinary Lebesgue length of the original allowed scores cannot replace (5): a finite permitted set has length zero regardless of its genuine hits, and points well separated in the root metric consume disjoint order-\(Q\) neighbourhoods. Neither the untruncated signed kernel nor the exact cube equation has been shown to supply the criterion in (6) or (7) for generic pairs.

### The full actual score support is too wide in this metric

The size criterion is not automatic even if the allowed scores are *actual*, and even if every score is required to be divisible by \(g\). Take \(n\asymp\sqrt M\), any integer \(1\le g\le M/(100n)\), and \(A=\{X_0+gj:1\le j\le n\}\) with \(X_0\equiv1\bmod g\), \(X_0=M/2+O(g)\). All roots lie in a short fixed neighbourhood of \(M/2\), all true scores are multiples of \(g\), and \(Q(g,b)=g\) for every \(b\in A\). Use \(S_{\lambda,g}\) equal to all nonzero true fourth scores. For any actual five anchors and any fixed \(a_0\in A\), it contains the \(n-1\) scores \(s^3-a_0^3\), \(s\in A\setminus\{a_0\}\). Their inverse points
\[
              u(s)=\left(b^3+\sigma(s^3-a_0^3-t)\right)^{1/3}
\]
all lie in \([M/3,2M/3]\) for large \(M\): the two anchor chords and the selected fourth chord each have magnitude \(O(M^2gn)\), with an absolute constant small enough from their root interval and \(gn\le M/100\). Take the lower root cutoff in (5) to be \(M/3\). On the full interval of \(s\), \(|du/ds|=(s/u)^2\ge1/4\). Selecting every fifth \(s\) supplies \(\gg n\) disjoint open intervals of length \(g\) in (5); hence \(\mathcal L_{\lambda,g}\gg n\) for every actual anchor. The exceptional anchor pairs with \(t=0\) number only \(O_\eta(M^\eta n^2)\) before choosing \(b\). Thus the all-score choice fails the fifth-scale sufficient criterion on an actual set, at \(g=1\) and also for \(g\) of order \(M/n\). This is not a counterexample to the exact moment bound. It shows that score support must be pruned *before* metric thickening, or its alignment with the exact root lattice must be used more finely.
