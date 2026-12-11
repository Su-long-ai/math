# Conserved rational cross-quartet triples: a fixed-head denominator criterion

This concerns the **same** positive two-by-two physical rectangles, not the separate many-column construction. All heights are polynomial and \(L=M^{o(1)}\) absorbs fixed constants and divisor losses. Let \(f(X)=AX^3+BX^2+CX+E\), \(A\ne0\). Keep the original old prime \(p\asymp P\), exact nonzero cutter \(c\), fixed actual first-row lower head, positive angle and true conditional law. Write
\[
T_8=n^{5+\delta},\quad P=n^{1+\sigma},\quad t=n^a,\quad \lambda\ge n^{-\ell}/L.
\]
Use the existing lower masses
\[
W\gg\lambda T_8Q^2/(LnP^2t^{15}),\qquad D_r\gg\lambda Q^2/(Lt^8),
\qquad Q\gg n^{1+\delta}/L.
\]
Here \(W\) is fixed-head positive rectangle weight, and \(D_r\) is the genuine conditional pair-of-columns weight on a complete physical row word \(r\). Each row has at most \(LQ^2\) column weight.

## Exact companion, physical fiber and central exclusions

For lower \((x,y)\) and upper \((a,b)\), write \(h=a+b-x-y\ne0\), \(D=a^2+b^2-x^2-y^2\). The common shift
\[
r=-D/h-2B/(3A)
\]
preserves their original exact score difference: the change is \(r(3AD+(3Ar+2B)h)=0\). The new second moment difference is \(D+2rh\), so the next shift is \(-r\). This is an involution on actual rational vertices.

For \(r=m/d\) reduced, every companion raw entry has denominator \(d\). For either pair, the score numerator after multiplication by \(d^3\) is \(2Am^3+O(d)\), with integral coefficients. Thus its reduced denominator has exponent exactly \(3v_l(d)\) for \(l\nmid 2A\), and \(3v_l(d)-v_l(2A)\) when \(v_l(d)>v_l(2A)\). The remaining choices for \(d\) involve only fixed bounded valuations. Given \(c\) and exact companion lower score \(w^*\), read \(d\) up to a fixed menu and both companion scores \(w^*,w^*+c\). If both pairs are noncentral, the two integral binary divisor bounds on this denominator lattice read both raw pairs up to \(L\); the inverse involution then reads the complete original vertex. **No extra original raw mate is chosen.**

Centered companions can be removed using the original graph. Work in depressed coordinates, with linear coefficient \(\kappa\). If the companion lower pair is \((X,-X)\), then \(r\) has bounded denominator because it centers the original lower sum. For fixed \(c\ne0\), read the noncentral companion upper pair up to \(L\). Write its sum as \(h\ne0\) and its square sum as \(J_2\). Involution gives \(2X^2=J_2-hr\), and the original lower score is
\[
\mathrm{const}-2Ar^3+3Ah r^2-(3AJ_2+2\kappa)r.
\]
A fixed old row residue reads at most three choices for \(r\bmod p\) at good \(p\); one companion upper root and actual old raw injection then read \(r\) exactly. Without an old residue, choose one original upper root at cost \(n\). Hence centered vertices cost \(L\) per fixed \((c,\text{old row residue})\) and \(Ln\) per fixed \(c\) on the unbinned column side. Swap the pairs for an upper center. These vertex deletions are negligible before the angular/color masks in the original dense cells since \(Q/(P+n)\) has the already available fixed-power margin.

For the denominator criterion, also remove original vertices whose upper or lower raw sum is centered modulo \(p\). Each such pair has fixed raw sum and fixed central score modulo \(p\); the other pair has the same score residue by \(p\mid c\). Each of the two lists has \(O(n)\) genuine pairs, using old raw/score injection. Thus there are \(O(n^2)\) such vertices across all \(c\), losing at most \(Ln^4\) actual marked edges, negligible compared with \(T_8/(LP)\). Outside this deletion, \(p\mid h\) is impossible: equal raw sums \(s\) and equal binary scores would give equal products since
\[
f(a)+f(b)=A s^3+B s^2+Cs+2E-(3As+2B)ab.
\]
Old raw injection would then identify the two actual pairs. In particular all companion denominators remaining are old-\(p\) units.

## Same-prime escape below the root scale

The three conserved actual cross-quartet scores are
\[
c+u^*+y^*,\qquad c+u^*+z^*,\qquad c+v^*+y^*.
\]
Each has two literal representations (companion row upper with companion column lower, and vice versa). Use the invertible affine recoding in order
\[
k^*=v^*-u^*,\qquad X_0=c+u^*+y^*,\qquad \ell^*=z^*-y^*.
\]
Fix exact \(k^*\). For the first vertex, choose the actual first-head mate and one upper root; the remaining upper root is read by old score injection. This gives at most \(n^2\) first vertices. Each sets \(c,u^*\), and \(v^*=u^*+k^*\) reads the complete opposite vertex up to \(L\). Thus
\[
\max_K\mu(k^*=K)\le Ln^3P^2t^{15}/(\lambda T_8)
 \le n^{-\delta+2\sigma+\ell+15a+o(1)}.                  \tag{1}
\]
Conditional on the full physical row, a set \(X_0\) reads the first companion column score; there are at most \(L\) true first columns and at most \(O(Q)\) second columns. Its conditional atom bound is \(LQ/D_r\le Lt^8/(\lambda Q)\). For \(\ell^*\), condition more finely on the actual first column as well, and average: each first column contributes at most \(L/D_r\) to the average of the largest atom, and there are \(O(Q)\) first columns.

For a fresh bank at \(q\asymp n^\beta\), singular rational reduction and extra collisions of distinct rational values cost \(L/|\mathcal Q|\) on average by divisors of actual denominators and cleared difference numerators. In particular take
\[
0<\beta<\min(\delta-2\sigma-\ell-15a,\ \delta-\ell-8a).
\]
The previous same-prime surface argument now applies to the three genuinely conserved scores: choose a nonzero coefficient in the final variable, then another in the second. The three exceptional menus are bounded by conditional collisions at empty prefix, full physical row, and full row plus actual first column, respectively. Add the costs on the same original law without further \(q\)-dependent conditioning. This is \(O(L\sqrt{h/q})\) average captured original weight for degree \(h\), plus denominator-bad mass. Only (1), not the two column caps, blocks superlinear \(q\).

## A conditional superlinear improvement

On a whole-row-word restriction let \(d_1,d_2\) be the first and second companion denominators. Suppose
\[
|3A h_1|/d_1\le n^\eta,\qquad
\gcd(d_1,d_2)\in\mathcal G,\quad |\mathcal G|\le n^\zeta.
\]
The quotient is an actual integer. The gcd menu is fixed for the old context before reading \(k^*\); its entries may be large. Small gcd is one special case.

Fix exact \(k^*\), and guess the true gcd \(g\in\mathcal G\). Then
\[
d_1\mid C_f\,g\,\operatorname{den}(k^*).
\]
Outside the fixed bad primes, a prime exponent of \(d_1\) higher than its exponent in \(g\) gives unequal score-denominator exponents, so survives in the reduced difference. The same holds above bounded levels at the bad primes by the strictly linear high-valuation formula; \(C_f\) absorbs the rest. Thus there are \(L|\mathcal G|\) possible \(d_1\).

After choosing the first-head mate (\(\le n\)), there are \(O(n^\eta)\) actual \(h_1\)'s for a given \(d_1\). This fixes the original upper raw sum. Its true old score residue and noncentral raw sum fix the upper product, hence the actual unordered upper pair. The first vertex now sets \(c,u^*\), and the opposite row is read from exact \(k^*\) as before. This yields a global cap \(Ln^{1+\eta+\zeta}\) per \(k^*\). If the restriction retains at least \(n^{-\epsilon}/L\) of original fixed-head weight, the largest normalized \(k^*\)-atom is at most \(n^{-1-\delta+2\sigma+\ell+15a+\eta+\zeta+\epsilon+o(1)}\). It is a whole-row restriction, so the two column conditionals are unchanged. Therefore the same three conserved scores escape bounded degree adaptive late surfaces for \(q\asymp n^{1+b}\) if
\[
 b+2\sigma+\ell+15a+\eta+\zeta+\epsilon<\delta,\qquad
 b+8a+\ell<\delta.
\]

This is a denominator criterion, not a denominator supplier. The separate global deletion of very small individual denominators does not force either a short gcd menu or a near-primitive first quotient. Common large denominator parts can cancel in the exact difference. The rational identities do not force stars from different vertices to remain mutually disjoint, or yield a common enlarged integer alphabet at critical height. No unrestricted eighth-moment upper follows.
