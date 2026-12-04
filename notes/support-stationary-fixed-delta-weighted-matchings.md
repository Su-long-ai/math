# Stationary same-anchor pairs: a fixed or short-menu exact delta is a bounded weighted matching union

**Status: proved original-weight cut on the stationary same-anchor quadratic pairing, not an improvement of the unweighted projection decoder or the scalar eighth.**

Use the actual stationary entries of `stationary-level-rectangles-with-a-new-square-contact.md` and `five-root-stationary-projection-fibre.md`. An entry \(u\) is one labelled physical six-root hexagon, including its actual \((p,q)\), colour \(\mathcal C=(p,q,r,i,j,b',h_A,h_B)\), two literal stationary roots \(\zeta=(z_A,z_B)\), and its true common exact level \(W\). Its original nonnegative coefficient \(w_u\) is left unchanged throughout. Retain the same physical charts; in particular both companion binary differences are nonzero. Properties below remain true if further physical conditions delete some entries.

At one \((\mathcal C,\zeta,W)\), the two opposite binary exact scores are \(W-P(z_A)\) and \(W-P(z_B)\). The uniform difference divisor bound therefore leaves at most \(D_0=M^{o(1)}\) actual labelled entries for that triple. In particular, no new prime is needed for this statement.

Fix a signed nonzero exact difference \(\Delta\). Connect \(u\) to \(v\) if they share \((\mathcal C,\zeta)\) and \(W(v)=W(u)+\Delta\). Each such directed edge in the original stationary construction has \(pq^2\mid\Delta\), by the genuine common class and \(p\)-row congruences of the real full column. In- and out-degree are at most \(D_0\). More generally for any sum of allowed differences using at most \(L\) choices per such block, the degrees are at most \(D_0L\); the menu may depend on the shared \((\mathcal C,\zeta)\).

Consequently by weighted Cauchy--Schwarz, or \(2w_uw_v\le w_u^2+w_v^2\),
\[
 \sum_{\substack{u,v\ {\rm original}\\ {\rm same}\ (\mathcal C,\zeta)\\W(v)-W(u)=\Delta}}
 w_uw_v\ \le\ D_0\sum_u w_u^2.
\]
Uniformly over all physical primes and colours, the number of signed nonzero differences in \([-X,X]\) that are multiples of \(pq^2\) is at most \(2\lfloor X/(pq^2)\rfloor\). Therefore
\[
 \sum_{\substack{u,v\ {\rm original}\\{\rm same}\ (\mathcal C,\zeta)\\0<|W(v)-W(u)|\le X}}
 w_uw_v
 \ll M^{o(1)}\frac{X}{PQ^2}\sum_u w_u^2 . \tag{1}
\]
The true small-difference condition is applied directly to the levels read from the original entries, with no new projector or replacement of their coefficients. The dyadic bands are \(p\asymp P,q\asymp Q\). If \(X<pq^2\), the corresponding block in (1) is empty.

In particular, if an original positive same-stationary-root pairing has off-diagonal weighted mass \(\gg n^\xi\sum_u w_u^2\), then \(|\Delta|\le PQ^2 n^{\xi-\eta}\) accounts for only a power-small fraction for fixed \(\eta>0\). The unit-weight pairing actually has this kind of amplification on the surviving heavy \((\mathcal C,\zeta)\)-buckets: one true level has at most \(D_0\) entries, so once a bucket size is \(n^\xi\) times such a cap, its pair count has the requisite gain relative to its own diagonal. For arbitrary reciprocal weights prove the corresponding **weighted** amplification or first use a genuinely original comparable dyad. An unweighted extraction or a later one-contact \(q^2\) projection bound does not imply it automatically.

A fixed exact \(\Delta\ne0\) also attaches the existing \(p,q\) only subpower-many times since \(pq^2\mid\Delta\), but those primes already belonged to the same colour. This is not a new independently supplied modulus for the five-root prefix. Formula (1) removes the short same-stationary difference branch whenever the positive weighted amplification is available. It does not refund the initial \(nPQ^2\) source normalization or supply original-scale aggregate positive mass on the remaining large differences.
