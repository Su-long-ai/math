# Mixed two-port forecasts must recur on a shared horizontal surface in the same true prime bucket

This is a conditional extension of the single-unknown-port exclusion in [the original large-order progression](https://github.com/Su-long-ai/math/blob/2e11cdc6693f4903b2235c7a618839060a48489b/notes/original-large-order-hereditary-field-dispersion.md). The two unknown raw chords may now enter one genuinely mixed polynomial, with the polynomial chosen after the source and the measuring prime. Except for a globally power-small cost, such forecasts have to share whole horizontal surfaces across many **actual** sources in the same prime, exact level and power bucket. The surviving common surfaces project dominantly to both raw chord planes. For the nonpure cubic, their geometric generic curves have no degree-one projection to either elliptic port. These are implications on a supplied forecast population, not a supply of forecasts, a characteristic-zero extraction, or a scalar eighth-moment proof.

## 1. Actual roster and arithmetic normalization

Keep the same \((q,D)\) and original eight roots as in the cited result, with \(q\asymp Q=n^{1+\mu}\), the selected order \(P\in[H,2H]\), and \(q=1\bmod P\). Freeze all role orientations before interpreting the level; one cut suffices, and a fixed number of cuts is harmless. A true row has two ordered chords, with exact scores \(g,f_2=g-D\). At this prime both charts and every retained actual root are live, and retained root/score classes isolate their actual integers. In particular the reduction of an eligible four-root target is injective, both scores are nonzero, and \(D\ne0\bmod q\). A known complete true chord and the level read its nonzero-score companion up to \(L=M^{o(1)}\) by the exact divisor bound. We do not count arbitrary characteristic-zero lifts of native field points.

Use one complete uncolored power bucket on this exact level as a common superset of the two role-colored shores. Write \(m\) for its original physical size, \(m_r\) for its mass with first score \(r\bmod q\), and \(M_2=\sum_r m_r^2\). At most \(2P\) live score residues occur, since the one-variable unary map is the nonconstant rational function \(J_D\) of degree two and the power label leaves at most \(P\) values of \(J_D\). Thus \(m^2\le 2P M_2\). The sums below run over all actual \(q,D,\) and power buckets, including the complete supersets, not an altered weighted Fourier normalization. The size and second-moment ledger of the cited proof gives
\[
 \sum m\ll n^4Q/H,\qquad
 \mathbb E_{P}\sum M_2\ll (T\log n+L n^4Q)/H,\qquad
 \mathbb E_{P}\sum m^2\ll L T,                                      \tag{1}
\]
where the last inequality uses the excess \(T\ge n^{5+\delta}\), \(\mu<\delta\). Constants and polylogarithms can be absorbed in \(L\). The first inequality holds pointwise for each \(P\): there are \(O(Q/H)\) names and at most \(n^4\) actual rows in one orientation. The second uses each nonzero difference of integer chord scores to name only \(O(1)\) primes in the broad dyad, and separates exact equal scores as in the original ledger. Nothing adds an extra reciprocal prime weight.

For each source \(E\), give a possibly \(q,D,\) bucket- and \(E\)-adaptive polynomial \(F_E\in\mathbb F_q[X,Y,U,V]\) of total degree at most \(d\). A family may be combined into its product with total degree \(d\), **provided no factor vanishes identically on the level threefold** below. We count only original marked incidences \((E,F)\) for which the opposite true row \(F\) satisfies \(F_E=0\bmod q\). Coordinates can first be affinely normalized to \(f(x)=x^3+\kappa x\); exclude primes dividing the fixed leading coefficient or the fixed normalization denominators (as well as \(2,3\)). The normalized level is rescaled by the same unit. No forecast of the tautological level equation is admitted.

## 2. Delete nuisance components without charging a menu

Over \(\bar k=\overline{\mathbb F_q}\), use
\[
 X_D:\ f(X)-f(Y)-f(U)+f(V)=D,\qquad R=f(X)-f(Y).
\]
The fibre at \(R=r\) is \(C_r\times C_{r-D}\), where \(C_s:f(x)-f(y)=s\). Each factor has pure dimension one at every \(s\). If \(s\ne0\), \(C_s\) is absolutely irreducible: a factorization of the plane cubic would contain a line. Vertical lines are impossible; substituting \(y=\alpha x+\beta\) forces \(\alpha^3=1,\beta=0\) from its top two coefficients, and then the nonzero constant \(s\) is impossible. The generic fibre of \(X_D\to\mathbb A^1_R\) is geometrically integral and there is no vertical three-dimensional component because all fibres have dimension two. The cubic hypersurface is consequently geometrically integral. In particular, every \(X_D\cap\{F_E=0\}\) is empty or a proper divisor, with degree sum at most \(3d\) for its distinct geometric surface components.

* A vertical surface component contributes just one possible \(r\). Across a source forecast the vertical list has length \(O(d)\), of physical mass \(O(\sqrt{dM_2})\) for that source.
* If a geometric component \(\Gamma\) is not individually defined over \(\mathbb F_q\), its \(\mathbb F_q\)-points belong to \(\Gamma\cap\mathrm{Frob}_q(\Gamma)\), a variety of dimension at most one. The total degree of these curve/point unions for each source is at most \(\sum_\Gamma(\deg\Gamma)^2\le 9d^2\). For a curve where \(R\) varies, intersecting with \(R=r\) takes at most three times its degree in physical residue possibilities. A vertical curve contributes one exceptional \(r\); zero-dimensional components can be added to the bounded-degree budget. Distinct actual \(F\)'s cannot occupy the same eligible raw field point. Thus the per-bucket nuisance cost is \(O(d^2Pm+d\,mM_2^{1/2})\).
* If a horizontal component does not dominate one of the two raw chord planes, the closure of its projection is an affine curve or point of degree at most the component degree (linear projection of raw coordinates). Such a curve either contains a whole score fibre, with at most \(O(d)\) exceptional \(r\)'s per source, or meets that irreducible cubic in at most \(O(d)\) points. In the latter case the one complete physical chord is read from the native residues, and the opposite complete **integer** chord by its exact nonzero score at \(L\)-cost. This gives \(O(LdPm+\sqrt d\,mM_2^{1/2})\) per bucket in either choice of port.

For the degree counts use affine Bézout (sum of degrees of components), so intersections at projective infinity do not create extra raw targets. On (1) all these terms cost
\[
                    O\bigl(L[d^2n^4Q+d T/\sqrt H]\bigr).           \tag{2}
\]
For example, \(\sum Pm\ll n^4Q\) and the mean of \(\sum m M_2^{1/2}\) is at most \(O(LT/\sqrt H)\) by Cauchy in both buckets and \(P\). Estimates are uniform over choices of the forecasts; no coefficient-height requirement.

## 3. Many source references must share the same horizontal surface

Fix \(0<\sigma<1\). On the remainder of one fixed \(q,D,\) bucket, call a horizontal surface component popular if it occurs in at least \(\sigma m/(3d)\) physical source forecasts. It is a property of a component in this one bucket, not of a field-valued abstract source. The degree-weighted total \(\sum_E\sum_{\Gamma\subset F_E}\deg\Gamma\) is at most \(3dm\). Hence the sum of degrees of popular components is at most \(9d^2/\sigma\). This list is independent of which source is later queried, but is not independent of \(q,D,\) or the power bucket. Remove its hit incidences for now.

For any remaining source \(E\), fewer than \(\sigma m\) other sources share even one of its at most \(3d\) remaining light horizontal components. There are at most \(\sigma m^2\) ordered source pairs of this kind and their codegrees are at most \(m\). For two other sources, intersect their two unions of light geometric surfaces. No component of either union is a component of the other. Their common variety has dimension at most one and degree \(O(d^2)\). Consequently there are at most \(O(d^2)\) exceptional \(r\)'s where a component is vertical. On each other score fibre the common target count is \(O(d^2)\) by Bézout and true raw injection. On the exceptional fibres its count is at most \(O(d M_2^{1/2})\) by Cauchy. There are \(\le2P\) possible \(r\)'s, so the off-diagonal codegree on these source pairs is bounded by \(O(d^2P+d M_2^{1/2})\). This already exploits the exact same level, not a free second target row.

Writing \(e\) for the remaining forecast incidences in that bucket, Cauchy over physical target vertices gives \(e^2/m\le e+\sum_{E\ne E'}\operatorname{codeg}(E,E')\). Therefore
\[
 e\ll m+d\sqrt P\,m^{3/2}
        +d^{1/2}m^{3/2}M_2^{1/4}+\sqrt{\sigma}\,m^2.
\]
For the second term use \(\sum m^{3/2}\le(\sum m)^{1/2}(\sum m^2)^{1/2}\) and \(P\asymp H\). For the third use Hölder with exponents \(4/3,4\) and (1). Summed on the original stock, the \(P\)-average of **all** incidences except those on a popular component from its own source forecast is at most
\[
 O\!\left(L\left[
   n^4Q/H+d\sqrt{n^4QT}+T(d^2/H)^{1/4}
   +\sqrt\sigma\,T+d^2n^4Q+d T/\sqrt H\right]\right).              \tag{3}
\]
In particular take \(d\le n^\eta\) with \(\eta<(\delta-\mu)/2\) and \(2\eta<\log_n H\) by fixed margins, and take \(\sigma=n^{-c}\) with any small fixed \(c>0\). This is power-small relative to \(T\). A \(P\) can be selected by the original positive-minus-error ledger using the *uniform* pointwise error bounds just proved, before choosing moving forecasts. Thus if such forecasts meet a polylogarithmic fraction of the retained incidence lower bound on a jointly good progression, that fraction can be taken on the small lists of popular, geometrically integral, \(\mathbb F_q\)-defined, genuinely mixed horizontal components in their original buckets. Averaged (3) alone does not certify a separately prescribed exceptional \(P\).

## 4. Necessary degrees and exact trace on a shared genuinely two-port surface

Put \(F=\bar k(R)\) and ignore only the generic-fibre closed degeneracies in \(R\) when discussing characteristic-\(q\) function fields. With \(s\ne0\), the cubic score model becomes
\[
 E_s:\quad \mathcal Y^2=\mathcal X^3-12\kappa\mathcal X^2-432s^2,\qquad
 \mathcal X=\frac{12s}{x-y},\quad \mathcal Y=3(x+y)\mathcal X.
\]
Indeed \(4s=(x-y)((x-y)^2+3(x+y)^2+4\kappa)\); the inverse recovers the ordinary gap and sum from \(\mathcal X,\mathcal Y\). A horizontal surface dominating both raw planes, after projective closure on the generic smooth product and normalization, gives a curve correspondence between \(E_R\) and \(E_{R-D}\). Each geometric generic component dominates both curve ports: over \(F\) these projections are dominant by the raw plane hypotheses, and over \(\bar F\) the geometric components of an integral generic fibre are conjugate up to the purely inseparable base change, so dominance holds on every one after reduction. Use total degree for maps, not just separable degree.

**Nonpure at the measuring prime, \(\kappa\ne0\bmod q\).** The invariants give
\[
 \Delta_s=-2985984\,s^2(16\kappa^3+27s^2),\qquad
 j_s=\frac{-4096\kappa^6}{s^2(16\kappa^3+27s^2)}.
\]
There is no pole at infinity. The three distinct \(j\)-poles in \(s\), \(\{0,\pm\sqrt{-16\kappa^3/27}\}\), give the places of non-potentially-good reduction. We use [Silverman, AEC VII.5.5 and VII.7.3](https://www.math.ens.psl.eu/~obenoist/refs/Silverman.pdf#page=213) for the integral-\(j\) and inertia criteria; see also [Tate, Theorem 4 and the following isogeny discussion](https://gdz.sub.uni-goettingen.de/download/pdf/PPN356556735_0023/PPN356556735_0023.pdf#page=197). Isogenies, including inseparable ones, identify rational prime-to-characteristic Tate modules and preserve this property after finite extension. The two sets of poles differ because a three-element set cannot be fixed by nonzero translation in characteristic \(q>3\). A finite extension of \(F\) cannot remove a pole or turn a nonpole into a pole at a place above it. Hence there is no nonzero homomorphism between the two generic elliptic curves even over \(\bar F\). No additional prime exclusion is needed beyond the stated normalization exclusions and those where the nonpure parameter reduces to zero, aside from the already excluded \(D=0\bmod q\). No disjointness of all six special places is needed.

If either geometric generic projection of a normalized component had degree one, the curve would be birational, hence projectively isomorphic after normalization, to that elliptic port. The other projection would be an elliptic isogeny followed by translation, a contradiction. Both have degree at least two (indeed the normalized component cannot have genus zero or one: either genus-one projection would be an isogeny, and an elliptic target has a nonzero pullback on a prime-to-\(q\) Tate module of its Jacobian). In addition, the correspondence homomorphism \(\pi_{2*}\pi_1^*:\operatorname{Pic}^0(E_R)\to\operatorname{Pic}^0(E_{R-D})\) is zero. Thus the scheme-theoretic multiset of opposite elliptic points above a varying point \(P_0\) on the first port has constant elliptic sum. Indeed for two such points, subtract their fibres and apply this homomorphism to \([P_0-P_1]\). In a degree-two projection the opposite points are \(Q_0\) and \(T(R)-Q_0\) for this constant-in-\(P_0\) sum. The arithmetic sample need not supply both points.

**Pure at the measuring prime.** The curves become \(y^2=x^3-432\) after adjoining cube roots of their nonzero scores. There is no nonzero homomorphism over \(F\), or over a finite extension with ramification index coprime to \(3\) at some place over \(R=0\). To see this, complete there: \(E_{R-D}\) is untwisted because \(R-D\) is a unit with a local cube root over the algebraically closed residue field, while \(E_R\) still has inertia of order three, acting on the constant model by \((x,y)\mapsto(\zeta_3 x,y)\). An equivariant map to the untwisted model would kill the nonzero isogeny \(\zeta_3-1\), hence would be zero. This argument applies also to a prime-to-\(q\) rational Tate module (or to the descended morphism of the constant good models). Thus a generic graph defined over \(F\) is impossible, but a geometric graph component can exist after a ramified field extension. Any such branch field has ramification index a multiple of three at all places over \(R=0\), and symmetrically over \(R=D\). Do not claim nonexistence over \(\bar F\) in the pure case. The same trace argument for *the whole correspondence defined over \(F\)* is valid since the induced homomorphism is defined over \(F\) and vanishes there.

There is a useful split-prime special-fibre check in the pure case. If \(q\equiv1\bmod3\) is prime and \(r,r-D\ne0\), a graph component **defined over \(\mathbb F_q\)** between the two smooth ports implies \(r/(r-D)\in(\mathbb F_q^\times)^3\). Such a graph yields an \(\mathbb F_q\)-isogeny and the same Frobenius trace. Expanding the Euler character formula for \(y^2=x^3-432s^2\) and summing \(x\in\mathbb F_q\), only the coefficient of \(x^{q-1}\) contributes to the trace modulo \(q\):
\[
 a_q(E_s)\equiv
   \binom{(q-1)/2}{(q-1)/3}(-432)^{(q-1)/6}\,s^{(q-1)/3}\pmod q .
\]
Every constant in front is a unit. Equality forces the claimed cubic residue. Restricting the large-order bank to \(q=1\bmod3\) is possible by applying its same PNT/Bombieri–Vinogradov/Brun–Titchmarsh proof in that fixed class: for the small and middle prime divisor \(p\ne3\), the progression is \(q=1\bmod3p\), so the three leading terms in the shifted-prime argument are all halved. The single divisor \(3\) and higher powers give \(o(Q)\) as before. This does not equate a finite-field cubic-residue equality with an exact rational cubeclass.

## Scope and regression

The carrier list in (3) is still permitted to change between genuine primes, exact levels and power buckets. No step gives characteristic-zero carriers or a \(q\)-independent short name menu. The condition \(F_E=0\) on a substantial stock, and payment for generic higher-degree surfaces and their actual branch occupancy if it is supplied, are separate. The unrestricted scalar theorem remains open.

[Remote regression](https://github.com/Su-long-ai/math/blob/c0f4381a895593a3cc4dd534e08314386ed47357/experiments/check_support_true_mixed_surface_bucket.js) checks a genuine eight-distinct-root pure-cubic pair in the original \(q=47,P=23,D=72036\) bucket. Two explicit mixed forecasts have common points only at their one designated score residue, while the common mixed horizontal factor in another pair persists across 22 score residues. It separately checks 293,092 chord/Weierstrass/invariant cases, translated nonpure pole sets over the quadratic residue extension, and 54,972 split-prime comparisons of cubic classes and elliptic traces. The regression does not infer a high-power asymptotic from the finite fixture.
