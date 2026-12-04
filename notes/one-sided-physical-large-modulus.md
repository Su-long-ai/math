# A one-sided, all-moduli physical quartet cut

Status: unconditional partial theorem for the original positive scalar eighth moment. The other physical quartet is unrestricted. This does not extract a modulus from the original excess. No assumption of distinctness or of positivity of the scalar.

Let A be n distinct integers of diameter at most M in [-O(M),O(M)], P(X)=aX^3+bX^2+cX+d a fixed integral cubic, a nonzero, and set
\[
 R_B(t)=\#\{(x,y,u,v)\in B^4:P(x)+P(y)-P(u)-P(v)=t\}, \quad E(B)=\sum_t R_B(t)^2 .
\]
All tuples are ordered, with multiplicities. Write L for \(O_{P,\varepsilon}(M^\varepsilon)\), with epsilon shrinkable at each of finitely many uses.

**Theorem 1 (raw class, arbitrary composite modulus).** Count ordered physical pairs with equal score for which the *first quartet alone* lies in some common raw residue class, modulo some \(D\ge D_0\), where \(D_0\ge2\). The original positive count of this union satisfies
\[
 S \ \ll\  L n^2 \sqrt{(1+M/D_0)E(A)}+L n^3 .
\]
One can instead designate the second quartet, take their union, or impose any additional masks of absolute value at most one. No common denominator or derivative-unit assumption on the partner, no independent sampling and no divided-out weight are required. A new large weight on each copy is not such a mask.

Proof. For each D and class with at least two raw members let B denote the full intersection with A and \(m_B=|B|\). Such D are at most M. Counting ordered distinct raw pairs gives exactly
\[
 \sum_B m_B(m_B-1)=\sum_{x\ne y\in A}\#\{D\ge D_0:D\mid x-y\}\ll L n^2.
\]
Consequently \(\sum_B m_B^2\ll L n^2\). Every quartet with two distinct endpoints belongs to the union of these classes (including genuine four-point records, with no specified distinguished endpoint). A first quartet consisting of four identical raw points has scalar zero and contributes at most \(nR_A(0)\ll L n^3\). In each remaining cell the actual positive measure pairs with its unrestricted partner:
\[
 \sum_t R_B(t) R_A(t)\le \sqrt{E(B)E(A)}.
\]
Nonnegative overcounting by all D is harmless. The claimed result follows from the following uniform physical foliation.

**Lemma (index span).** If \(B\subset r+D[0,H]\) then
\[
 E(B)\ll L(1+H)m_B^4 .
\]
Here one retains the original P and integers, so there is no change-of-coefficients constant. For clarity this is the indicator-case localized Hughes--Wooley argument, not a uniformity assumption about polynomial coefficients. Give the first quartet the extra Fourier phase on the index \((x-r)/D\). Its two-plus, two-minus index sum takes at most \(4H+1\) values. Joint orthogonality with the other quartet (one scalar phase only) expresses E(B) as a sum of that many Fourier coefficients of the nonnegative integrand \(|F(\alpha,\beta)|^4|F(\alpha,0)|^4\), with F the physical extension and beta the index phase. Every coefficient is bounded by its zero coefficient, which is \(\sum_t c(t)R_B(t)\), where c(t) is the first quartet count at fixed scalar t and raw linear defect zero.

In this zero-linear-defect quartet arrange the two physical chords as \(x-y=u-v=h\), with first sum \(s=x+y\) and second \(s'=u+v\). Their scalar defect satisfies
\[
 4t=h(s-s')\{3a(s+s')+4b\}.
\]
For \(t\ne0\), divisor factorization of \(4t=O_P(M^3)\) fixes all four endpoints up to L possibilities. At \(t=0\) each of the three vanishing factors allows \(O(m_B^2)\) choices: if h=0 choose two roots, otherwise a first chord fixes the second via s' or its forced affine complement. The unrestricted binary score \(P(x)-P(y)=v\ne0\) has L representations by the factor x-y and the residual quadratic; score zero has \(O(m_B)\) representations since P is cubic. Hence \(R_B(0)\ll Lm_B^2\), while \(\sum_t R_B(t)=m_B^4\). This proves the lemma. Compare [Hughes--Wooley, Theorem 4.1, (4.2), proof pp. 11–13](https://www.math.purdue.edu/~twooley/publ/20210304kdv.pdf). In Theorem 1 take \(H\le M/D\).

**Critical-height consequences.** If \(E(A)\ge n^{5+\delta}\), then the fraction supported by Theorem 1, for \(D_0\ge M/n\), is \(\ll L n^{-\delta/2}\) (plus the negligible all-identical term); interpret as a power saving whenever M is polynomially bounded in n with the epsilon chosen accordingly. At \(M\asymp n^2,\ q\gtrsim n^{1/2+\beta}\), a single raw \(q^2\)-class on one quartet costs only \(L(n^{-\delta/2-\beta}+n^{-1/2-\delta/2})E(A)\). Without a lower bound on E this is an inequality involving the actual energy, not a standalone \(n^5\) theorem for every such D.

**Theorem 2 (short regular value class on one side).** The first quartet only may instead comprise different raw residue classes with a common *value* residue modulo \(D\ge256\), \((D,P'(x)(3ax+b))=1\) at its four points, and raw diameter at most \(D^{3/2}/32\). Then
\[
 S_{\rm reg,short}\ll L n^2 \sqrt{E(A)}+L n^3\ll L n^5.
\]
The final inequality uses \(\int|F_A|^8\le n^4\int|F_A|^4\ll Ln^6\). This is a one-side transfer of [Flatseafly, mechanism transfer, §§3–4, at 02950085](https://github.com/Flatseafly/CubicMomentResearch/blob/02950085eb426d4031d0cb7fe02337329eb0647f/CMR_D3_LV2_TARGETED_R2_20261202/CMR_AI_MATHEMATICAL_MECHANISM_TRANSFER_01.md), not that author's claim for unrestricted partners. To check the precise interface: use the peer's overlapping windows of length \(2\lceil D^{3/2}/32\rceil\). In one raw class Taylor and the two divisibility/length inequalities force the three index power-sum differences to vanish. The resulting joint moment is \(\ll L m^4\) (the cited §3 integer Newton/divisor argument). At most \(3^{\omega(D)}\) regular inverse-image classes per value, by simple Hensel lifting; the triangle inequality in \(L^8\) preserves this bound to a subpower on the union. Discard the all-same-value first quartet directly (at most \(3^4 n\) such quartets, score zero). In each remaining block a fixed fraction of its ordered pairs have different values (each value has at most three preimages). Such a pair supplies \(D\mid P(x)-P(y)\ne0\), at most two windows per modulus. Thus \(\sum m_B^2\ll Ln^2\), and the same original Cauchy step proves the result with other four points unrestricted. Only blocks containing two distinct values need \(D\ll_P M^3\).

**Intermediate spans.** In a single raw class with normalized span H, put \(g_1=(D,P'(r)),g_2=(D,3ar+b)\). For an eight-point single-cell coincidence let L1,L2,L3 be signed differences of the three index power sums. Exactly
\[
 P'(r)L_1+D(3ar+b)L_2+aD^2L_3=0 .
\]
There are \(O(1+Hg_1/D)\) choices of L1. Conditional on L1, L2 is confined to at most one class modulo \(D/g_2\) if solvable, so has \(O(1+H^2g_2/D)\) choices. Then L3 is uniquely determined. For each fixed target vector, the inhomogeneous three-moment count is at most its zero-shift energy by Cauchy on the full three-coordinate four-root histogram. Hence the factor \(1+H\) in the local lemma may be replaced by the smaller of itself and \(O((1+Hg_1/D)(1+H^2g_2/D))\). For common two-unit cells at critical \(D=q^2\gtrsim n^{1+2\beta}\), the relative bound improves to \(L(n^{-1/2-\delta/2}+n^{-3\beta-\delta/2})\). The condition need only be imposed on the designated half; singular classes still have Theorem 1.

**Stationary interface and limit.** In [the actual stationary construction, (2), (13)–(15)](five-root-stationary-pq2-raw-supplier.md), the four entries in \(R_A\) lie in the identical raw j modulo \(q^2\). \(R_B\) need not. Thus the union of the *actual projected scalar pairs* produced there falls under Theorem 1, including cross-level repeated roots. Where \(P(z_A)-P(z_B)\ne0\), a fixed oriented projected pair also has only L antecedents on the displayed colors: the first two binary chords give the nonzero exact \(P(z_A)-P(z_B)\) by (1); the nonzero difference has only L actual oriented lifts; q divides the nonzero within-A chord gap and p the nonzero same-level cross A/B u gap, fixing them to divisor cost. The colors and the two levels are then read from the physical entries (no population weights inverted). Do not apply this last statement to a score-zero stationary difference or a latent choice not present in (4). Critically, (12) of that note gives only a power amplification relative to its retained **hexagon** mass, not relative to E(A); this cut cannot contradict the stationary source without a quantitative cross-space lower bound. Nor does deleting this sector before a projection prove there is a harvestable fifth raw root. Unrestricted original scalar eighth remains open.

Exact positive histogram/divisor regression: [JS](../experiments/one-sided-physical-large-modulus-check.js), three cases incl. a q²=49 cell with nonidentical partner. Columns: n, D0, E, union restricted count (first quartet not all identical), nonzero-score mixed count, nontrivial cells, sum(m²), sum(m(m−1)), sum of unrestricted-partner intersections over cells. Expected:

```
11 4 304215 59942 19344 32 172 100 92964
11 5 326403 124220 31496 43 259 160 199283
12 49 384660 111144 28800 60 307 178 213102
```
