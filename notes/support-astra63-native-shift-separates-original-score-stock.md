# Genuine raw shifts separate the original high-angle stock

**Conditional on the critical near-sixth low-fold model; the scalar eighth theorem remains OPEN.** A genuine raw translation is not an operation that can be assumed to leave original scalar high angles coherent. In this model a literal nonzero integer translation has mixed real eighth moment at most \(n^{5+o(1)}\) against the unshifted sum, **at any real displacement**. There is also a fixed-native-\(p^3\) discrete version and a quantitative obstruction to replacing translated scores by actual unshifted scores while retaining the old lower score labels. None of these assertions bounds the unshifted central winner.

Let \(f\) be a fixed integral cubic of degree three with leading coefficient \(a\), \(X\subset[-M,M]\cap\mathbb Z\), \(|X|=n\), \(M=n^{2+o(1)}\), \(S=f(X)\), and assume \(|kS|\le n^{2+o(1)}\) for every fixed \(k\). Write
\[
 F(v)=\sum_{x\in X} e(v f(x)),\qquad F_h(v)=\sum_{x\in X} e(v f(x+h)).
\]
The same actual \(x\)'s are used in both polynomials, but \(x+h\) is not asserted to belong to \(X\). Put \(L=n^{o(1)}\), allowed to change. The [all-grid score-kernel bound](https://github.com/Su-long-ai/math/blob/d17bd17b18/checkpoints/original-critical-all-grids-and-raw-square-lifting.md) and the scalar fourth-moment divisor estimate are the only nontrivial external inputs to §1.

## 1. Continuous mixed moment at every literal nonzero short raw translation

Uniformly over real \(d\) and integers \(0<|h|\le n^{1+o(1)}M\),
\[
 \boxed{\quad
 \int_{\mathbb T}|F(v)|^4|F_h(v+d)|^2\,dv\le L n^3,\qquad
 \int_{\mathbb T}|F(v)|^4|F_h(v+d)|^4\,dv\le L n^5 .
 \quad}                                                                  \tag{1}
\]
The same bounds hold for subsets in the slots and weights of modulus at most one. Indeed, use triangle inequality on the **actual** six-root congruence with an exact equality imposed by integration. A genuine solution has
\[
 f(x_1)+f(x_2)+f(z+h)=f(y_1)+f(y_2)+f(z'+h).
\]
Let \(R=f(x_1)+f(x_2)+f(z)-f(y_1)-f(y_2)-f(z')\in 3S-3S\). This is the negative of the difference of the two actual \(h\)-chord score increments, so \(R\in h\mathbb Z\) and \(|R|\ll_f |h|M(M+|h|)\) by the exact difference factorization below. The all-grid theorem with \(D=|h|,\ K=1+|h|/M\le n^{1+o(1)}\) leaves only \(Ln\) possible true \(R\)'s, simultaneously for every such \(h\).

For each nonzero \(R\), the factorization
\[
  -R/h=(z-z')\bigl(3a(z+z'+h)+2b_f\bigr)
\]
(\(b_f\) is the quadratic coefficient of \(f\)) makes the two actual roots \(z,z'\) divisor-many: a signed divisor determines their difference, and the quotient fixes their sum. At \(R=0\) the two algebraic branches allow only \(O(n)\) actual pairs. Thus over all allowed \(R\) the total number of ordered choices \((R,z,z')\) is \(Ln\). For each such choice the remaining two-against-two **true** score sum has prescribed difference, whose representation number is at most \(T_4(F)\le L n^2\) by Cauchy on the binary score sum histogram. This proves the first estimate. The second uses \(\sup|F_h|\le n\). A displacement \(d\) contributes only a unit phase to the actual six-root equality; no raw roots or score differences are resampled. The proof also shows the sharper general upper \(L n^2(n+|(3S-3S)\cap h\mathbb Z\cap[-C_f|h|M(M+|h|),C_f|h|M(M+|h|)]|)\) before the low-fold assumption is used.

For a genuine high scalar overlap put
\[
 H(d)=\int |F(v)|^4|F(v+d)|^4\,dv,\qquad
 d\mu_d(v)=|F(v)|^4|F(v+d)|^4\,dv/H(d).
\]
If \(H(d)\ge n^{6-o(1)}\), (1) and the sup norm on one of the two unshifted factors give
\[
                  \int |F_h(v+d)|^2d\mu_d(v)\le n^{1+o(1)} .              \tag{2}
\]
The same bound holds with \(F_h(v)\) or \(F_h(v+d')\) for any fixed real \(d'\). The unshifted \(F(v),F(v+d)\) are both at least \(n^{1-o(1)}\) on \(\mu_d\)-almost all of the mass: the mass of a fixed-power smaller one is bounded using the other factor's scalar fourth moment. Thus on this **same old true real distribution** a shifted sum is power smaller. For every predeclared family of \(n^{\gamma+o(1)}\) nonzero shifts with \(\gamma<1\), and fixed \(\epsilon>0\), all their shifted amplitudes are simultaneously at most \(n^{(1+\gamma)/2+\epsilon}\) off a vanishing \(\mu_d\)-fraction by Markov and the union bound. In particular the conclusion is not just about almost every auxiliary prime or a newly selected real direction.

By Cauchy on the true mixed score sums, (1) also gives the nearly maximal physical growth
\[
                          |2S+f(X+h)|\ge n^{3-o(1)}.
\]
This remains true if each of the three summands uses a possibly different actual subpalette of size \(n^{1-o(1)}\). If \(k\) shifted roots have scores in one translate of a fixed signed fold of the original \(S\), then the two original scores plus those restricted translated scores lie in a set of size \(Ln^2\). Their energy is at least \(n^2 k^2/L\) by Cauchy, but at most \(Ln^3\) by (1), so \(k\le n^{1/2+o(1)}\). The argument also pays at most \(n^{3/2+o(1)}\) actual ordered shifted pairs whose **sum** of scores lies in a fixed translated signed fold: use the \(Ln^5\) mixed eighth bound and Cauchy on the two unshifted scores plus those indexed shifted pairs. These count true integer inclusions, not phase-near matches.

This also rules out an approximate phase replacement that preserves multiplicities of almost all the original roots at these angles: a bijection back into almost all of \(X\) with total unit-phase error and number omitted \(o(|F(v)|)\) would force \(F_h(v)=F(v)+o(|F(v)|)\), contrary to the separation. A radically reweighted or sufficiently thinned alphabet is not ruled out by this argument. The usual fifth-scale dense interval is not a counterexample, since it does not satisfy the critical near-six low-fold hypothesis.

## 2. True balanced-prime transport: individual and collective replacement

Fix \(p\asymp n^{1-\eta}\), \(0<\eta<1/3\), outside the finite divisors of \(6a\), and let \(h=p^2j\) with \(p\nmid j\). On almost every such \(p\) the [physical power projection](https://github.com/Su-long-ai/math/blob/61206379cf31c04c4ea4a6433dd260dd6b8e8998/checkpoints/original-typical-prime-powers-by-physical-extrapolation.md) supplies at least \(p^2/L\) distinct representatives of \(2S\bmod p^2\). By translating the actual fixed signed score fold kernels with these representatives, every single fibre modulo \(p^2\) of a prescribed fixed signed fold of \(S\) has size at most \(L n^2/p^2\le n^{2\eta+o(1)}\). The raw load parameter \(\mathcal B_p=\sum_{r\bmod p}|\{x\in X:x\equiv r\}|^2\) is at most \(L n^2/p\) by the all-grid theorem (or the standard true divisor average).

The actual Taylor expansion gives
\[
                 f(x+h)\equiv f(x)+p^2j f'(x)\pmod{p^3}.                \tag{3}
\]
As a warm-up, if \(f(x+h)\bmod p^3\) can be replaced by *any* member \(G\) of a prescribed fixed signed fold of \(S\), then \(G-f(x)\) lies in a fixed-fold true \(p^2\)-kernel; \(j f'(x)\bmod p\) is thus in a common menu of at most \(n^{2\eta+o(1)}\) values. Each gives at most two classes for \(x\), by the quadratic \(f'\) and invertible \(j\). Raw Cauchy leaves at most \(n^{(1+3\eta)/2+o(1)}\) actual roots on which this exact replacement is possible. The bound is uniform in \(j\), not just an average over shifts. For the entire first pair on one shore replace the derivative by \(f'(x)+f'(y)\); each menu entry is a relation of degree at most two at each residue vertex, so the number of replaceable true pairs is at most \(L n^{2\eta}\mathcal B_p=n^{1+3\eta+o(1)}\).

More strongly, keep the actual native marked stock in which a true four-against-four equality has separately matching binary two-root **score residues** modulo the same \(p\), and both binary residues are noncentral (the [fixed binary raw-phase note](support-astra63-native-prime-raw-residue-antimenu.md) pays any central or repeated-root deletions when a near-six stock is used). Denote by \(d_h\) the first-block score lag when its four original raw arguments are all evaluated at their shifted arguments \(x+h\), without replacing any of their original physical owners. Then \(d_h-d_0\equiv p^2j\Delta f'\pmod{p^3}\), where \(\Delta f'\) is the difference of the two shores' first-block derivative sums. If \(d_h\) has an exact replacement mod \(p^3\) by a score \(G\) from a prescribed fixed signed fold, the same kernel argument, now on \(G-d_0\), limits \(j\Delta f'\bmod p\) to the common \(n^{2\eta+o(1)}\)-entry menu.

For fixed binary score and fixed derivative sum, there are at most six ordered residue pairs. Indeed in depressed coordinates \(g(t)=t^3+\kappa t\), if \(s=x+y,u=xy\) and \(C=g(x)+g(y)\), \(K=g'(x)+g'(y)\), then
\[
             u=(3s^2+2\kappa-K)/6,\qquad s^3-Ks+2C=0.
\]
The leading coefficient is always nonzero; recover \(x,y\) from the quadratic with sum \(s\) and product \(u\). A fixed derivative **difference** between native first-block pairs hence gives a bounded-degree relation in both directions on their residue pairs. The occupancy-square inequality bounds its physical pairs by \(O(\mathcal B_p^2)\). Choose the other two source roots in \(n^2\) ways; the other target pair has a fixed **exact** binary score, noncentral because its old residue is noncentral, so only divisor-many completions occur. Summing the common menu bounds all exact lag replacements by
\[
                    n^{4+4\eta+o(1)}.                                   \tag{4}
\]
Thus a genuine stock of size \(T_8/p=n^{5+\eta-o(1)}\) has only a fraction \(n^{-1+3\eta+o(1)}\) of these possible replacements, even allowing \(G\) to depend on all eight genuine roots and on \(j\). For a physically bounded set of translations \(0<|h|\le O(M)\), the list of \(j\)'s has size \(\le n^{2\eta+o(1)}\); if \(\eta<1/5\), a union bound still rules out exact lag replacement for **every** such nontrivial shift on almost all of the same physical stock.

If instead only approximate phase equality at \(v=b/(q p^3)\), \(p\nmid bq,\ q=n^{o(1)}\), is needed, (4) has the following bounded scope. Insist that \(G\equiv d_h\bmod p^2\) (the exact old lower score labels). Phase accuracy \(\|v(G-d_h)\|\le\rho\) then allows at most \(O(1+\rho q p)\) possible residues of \((G-d_h)/p^2\bmod p\), since multiplication by \(b\) permutes these residues. Accordingly the relative replacement bound becomes \(n^{-1+3\eta+o(1)}+\rho n^{2\eta+o(1)}\). No such estimate for unconstrained approximate phase replacement is claimed. Likewise, if the physical **integer** error \(|G-d_h|\) is at most \(U\), without a \(p^2\) precondition, enumerate \(O(1+U)\) exact discrepancies and use the actual translated \(p^2\)-fibre for each, giving the exact relative cap times \(O(1+U)\).

An additional direct consistency check is genuine growth of the **mixed score set** under every such shift. The chord values \(\{f(x+h)-f(x)\}\) are in \(p^2\mathbb Z\), and by (3) their normalized image modulo \(p\) has \(\gg p/L\) values: raw Cauchy gives \(|X\bmod p|\ge n^2/\mathcal B_p\), and the derivative is at most two-to-one. Translating those distinct chords by the \(p^2/L\) actual score representatives yields
\[
                      |2S+f(X+h)-S|\ge p^3/L=n^{3-3\eta-o(1)} .
\]
Thus one cannot assume the translated scores lie in the same low-growth integer host.

## 3. Discrete mixed separation for the original high grid

On the true grid \(v=\theta+b/(q p^3)\) for arbitrary real \(\theta\), the analogue of the first bound of (1) is
\[
 \sum_{b\bmod qp^3}|F(\theta+b/(qp^3))|^4
         |F_h(\theta+d+b/(qp^3))|^2\le q n^{6+o(1)} .                   \tag{5}
\]
Orthogonality on the full grid imposes a genuine congruence mod \(qp^3\); discarding the additional \(q\)-constraint and the unit phases from \(\theta,d\) bounds it by \(qp^3\) times the actual count modulo \(p^3\). On that count the old six-root score difference \(R\in3S-3S\) is divisible by \(p^2\) and has at most \(n^{2\eta+o(1)}\) possible integer values. For each **fixed true \(R\)**, (3) requires \(j(f'(z)-f'(z'))=-R/p^2\bmod p\) in the two shifted slots. The two-way quadratic relation gives \(O(\mathcal B_p)\) actual pairs \(z,z'\). Then the remaining two-against-two unshifted score difference is a prescribed **integer**, so at most \(T_4\le Ln^2\) realizations remain. This counts \(\le n^{3+3\eta+o(1)}\) congruence sextuples, proving (5) after multiplication by \(qp^3\).

For a fixed \(h\), on the original high grid \(|F(v)|\ge n^{1-o(1)}\) at most \(q n^{2\sigma+o(1)}\) points can have \(|F_h(v+d)|\ge n^{1-\sigma}\). On a near-full old grid with at least \(q n^{1-3\eta-o(1)}\) genuinely distinct high points, this is a power-small fraction for \(2\sigma<1-3\eta\). For all \(O(n^{2\eta+o(1)})\) physically bounded shifts as above, the union is power-small if \(2\sigma<1-5\eta\), hence needs \(\eta<1/5\). No larger size for the old high grid is presumed from an arbitrary balanced-down exponent, and \(q\) alone does not improve these ratios.

The [finite checks](../experiments/astra63_conservative_native_scatter.py) verify the genuine true/shifted equalities, exact derivative pair decoder and \(p^3\) kernel interface, as well as actual mixed-count, central non-equivalence, and grid controls. They do not assume that the finite test palettes satisfy the asymptotic low-fold model.

## 4. Lower-degree shears on the same original raw roots

No translated roots are needed for the following variant. Write \(F_Q(v)=\sum_{x\in X}e(v(f(x)+Q(x)))\) for an integral polynomial \(Q\) of degree at most two. If \(Q(t)=\alpha t^2+\beta t+\gamma\) and \(\alpha\ne0\), let \(D=\gcd(|\alpha|,|\beta|)>0\). The true mixed six equality now forces the old score discrepancy \(R\) to equal \(Q(z)-Q(z')=(z-z')(\alpha(z+z')+\beta)\). Its possible true \(R\)'s are in the short score kernel at \(D\) with \(K\ll 1+(|\alpha|+|\beta|/M)/D\). Thus if \(D\) is of polynomial height and \(K\le n^{1+o(1)}\), every nonzero \(R\) determines divisor-many real pairs and the zero case at most \(2n\). Exactly as in §1 this gives \(\int|F|^4|F_Q(\cdot+d)|^2\le n^{3+o(1)}\).

For a genuine linear shear \(\alpha=0,\ \beta\ne0\), use \(D=|\beta|,\ K=1\). The true \(R\)-menu has size \(Ln\); each nonzero \(R\) prescribes one raw difference \(R/\beta\). The total multiplicity of those gaps is at most \(L n^{3/2}\) by Cauchy and the known near-Sidon raw energy, including the \(n\) zero-gap tuples. This gives mixed six \(\le n^{7/2+o(1)}\). If \(\beta=p^2j\) at a typical native prime as in §2, the true \(R\)-menu has at most \(Ln^{2\eta}\) entries by the entire \(p^2\)-kernel, lowering the mixed bound to \(n^{3+\eta+o(1)}\). In particular a shear's raw phase may be interpreted as a literal lower-degree scalar polynomial perturbation **on the same raw arguments**, but there is still no inheritance of the old unperturbed high overlap. None of these perturbation estimates applies to the unchanged central polynomial \(Q=0\).

The translation of size \(qp^3\) illustrates a boundary between continuous and discrete angles: if it is within the extended bound of §1, the continuous bound still holds; at individual exact grid points \(v=b/(qp^3)\) that translation is a period of the \(f\)-phase and \(F_h(v)=F(v)\). This does not violate the real mixed moment. Estimate (5) requires \(h/p^2\) a unit modulo \(p\), so it does not apply to that period.

## 5. Literal lag substitution at any small integer shift, not necessarily \(p^2\)

The exact physical obstruction needed for a true small Weyl shift \(h=j\) does not require a \(p^2\)-multiple. Fix a predeclared list \(\mathcal H\) of \(J\) nonzero integers with \(|h|\le n^{1+o(1)}M\) and fix one signed fold of the original \(S\). For every \(h\in\mathcal H\), let \(d_0,d_h\) be the first-block lags from §2. If some actual score-fold value \(G\) satisfies \(|G-d_h|\le A\), where \(A\ge0\) is an absolute integer score tolerance, write the genuine error \(r=G-d_h\). Then \(R=G-d_0\) lies in a fixed signed fold of \(S\),
\[
    R-r=d_h-d_0=h\,[g_h(x_1)+g_h(x_2)-g_h(y_1)-g_h(y_2)],\qquad
    g_h(x)=f'(x)+h(3ax+b_f).
\]
Its real size is \(\ll |h|M(M+|h|)\) and \(R\equiv r\bmod |h|\). For each of the \(2\lfloor A\rfloor+1\) possible **integer** errors \(r\), the translated version of the short-grid bound, \(D=|h|\), \(K=1+|h|/M\), leaves \(Ln\) possible actual \(R\)'s.

Fix the four genuine source roots, the error, and \(R\). Then the **exact** sum \(g_h(y_1)+g_h(y_2)\) of the two first target quadratic values is prescribed. Completing squares writes its solutions as representations of one fixed polynomial-height integer as a sum of two integer squares, hence gives \(L\) possibilities uniformly, including at zero. The second target pair then has its true binary cubic score prescribed and, whenever it is noncentral over the integers, gives another \(L\) possibilities by the ordinary cubic divisor argument. Thus at most \(L J(1+A)n^5\) true original octets can meet these substitution tests, without any modular resonance assumed. In the noncentral old native matched stock the complementary target binary score is certainly noncentral over the integers.

If the first true score lag \(d_0\ne0\), each such octet can lie in the old \(p\)-matched stock for only \(O(1)\) primes \(p\asymp n\), since \(p\mid d_0\). The list of \(h\) and the physical tolerance must be fixed before the prime bank is averaged, but the shift entry and \(G\) may subsequently be chosen even after both true shores. Hence for almost every balanced prime the relative share of a true matched stock of order \(T_8/p\) is at most \(L J(1+A)n^5/T_8\). For \(T_8=n^{6-o(1)}\) this is power-small whenever \(J(1+A)\le n^{1-\epsilon}\). The true zero first-block lag costs at most \(T_4^2\le L n^4\) in each original matched stock and can be ejected separately. For \(A=0\) this rules out exact **integer** substitution for all shifts in a power-short literal interval on the overwhelming majority of the same native stock. The argument does not unwrap an arbitrary approximate circle equality or a \(p^3\) residue match at these general small shifts.

The [short literal test](../experiments/astra63_conservative_native_scatter.py) checks the integer identities and the exact sum-of-two-squares receiver on original same-score shores; it adds no unverified claim for circular phase approximations.

## 6. Even a circle match fails at the old high-angle law if the substitute is chosen first

Let \(Z_4=4S-4S\). The genuine probability law \(d\mu_d(v)=|F(v)|^4|F(v+d)|^4\,dv/H(d)\) has Fourier support in \(Z_4\) (the same is true for \(|F(v)|^8\,dv/T_8\)). Fix a predeclared polynomially short list of nonzero true shifts as in §5, and a positive **fixed** integer harmonic cutoff \(K_0\). If for a genuine old octet, some shift and any fixed-fold candidate \(G\) have
\[
                       k(G-d_h)\in Z_4,\qquad 1\le |k|\le K_0,
\]
then \(k(d_h-d_0)\) belongs to a larger but still fixed signed fold of original scores. This integer is divisible by \(kh\), and its real range is \(O(|kh|M(M+|h|))\). The same §5 exact quadratic-pair argument with grid pitch \(|kh|\) and a union over the fixed \(k\)'s prices these octets by \(L J n^5\) before marking, and by the same power-small relative share after the true native prime divisor average. For most genuine original records under the §5 conditions, all such harmonics are therefore absent for **every** allowed \(G\) and \(h\) at once.

Choose one such \(G,h\) for the fixed record **before the real angle is drawn from the old \(\mu_d\)**. The circle distribution of \(v(G-d_h)\) then has its first \(K_0\) nonzero harmonics zero. A positive Fejér kernel of order \(K_0\), shifted to the center of each interval of length \(O(1/K_0)\), has integral one against this distribution and is \(\gg K_0\) on that interval. Covering gives the approximate replacement probability
\[
                 \mu_d\{\|v(G-d_h)\|\le\rho\}
                              \ll \rho+K_0^{-1} .                         \tag{6}
\]
One may let \(K_0\) tend to infinity sufficiently slowly by diagonalization; no polynomial rate follows from a fixed-fold hypothesis. The candidate may be chosen after seeing the genuine source, target and shift, not after the real phase. A finite menu chosen before the phase costs its cardinality in (6).

There is also a direct continuous precision estimate: for nonzero \(D=G-d_h\), the number of nonzero harmonics \(kD\) in \(Z_4\) is \(L\max(n,M/|D|)\) by the full-width all-grid theorem. Without requiring initial harmonics to vanish, Fejér of order comparable to \(1/\rho\) therefore bounds (6) by \(L\rho\max(n,M/|D|)\). When a candidate may be selected *after* \(v\) from a whole fixed signed fold \(\Gamma\), divisor-count instead at each \(z\ne0\) in \(Z_4\): \(\#\{(k,G):z=k(G-d_h),\,G\in\Gamma\}\le M^{o(1)}\) uniformly for the actual physical \(d_h\). Union and Fejér give \(\ll L\rho (|\Gamma|+|Z_4|)\le L\rho n^2\) for nonzero differences, without any nonadaptivity; the exact \(D=0\) occurrence was separately paid in §5. This latter all-candidate estimate only has force at microscopic precision \(\rho\ll n^{-2}\), not an arbitrary useful orbit-scale approximation.

The finite \(p^3\) analogue applies when \(h=p^2j\), \(p\nmid j\). On the genuine grid with \(Q=q p^3\), normalize the nonnegative weights \(|F(\theta+b/Q)|^4|F(\theta+b/Q+d)|^4\) to a probability on \(b\bmod Q\). Its discrete Fourier support is contained in \(Z_4\bmod Q\). If a harmonic \(k(G-d_h)\) hits that support, it is congruent to an actual \(z\in Z_4\bmod p^3\) as well. Then \(k(G-d_0)-z\), in a fixed old signed fold, is **truly divisible** by \(p^2\) and has quotient congruent to \(kj\Delta f'\bmod p\). For every fixed \(k\ne0\) this is the same shared derivative menu and is paid by (4). Thus the same absence and bound (6) apply to the phase \((\theta+b/Q)(G-d_h)\) on the original grid with exactly these weights, not a fresh or uniformly resampled grid. A separate conditioning on a tiny high-point subcollection should not be substituted for the full weighted grid without accounting for the mass it retains. For an explicitly near-six grid overlap, the ordinary mixed fourth grid count and a sup bound show that the subset with both original factors at fixed-power-near-unit amplitudes carries almost all of the weight. As in the continuous case, selecting \(G\) freely after reading the real grid point is not excluded at ordinary coarse precision.

The [harmonic check](../experiments/astra63_conservative_native_scatter.py) keeps the genuinely matched raw tuple, verifies the exact signed support interface at two native primes, and distinguishes integer from congruence support.

## 7. Old score Fourier combinations cannot approximate these shifted phases in mean square

Fix an actual record, and write \(\mathcal H_\Gamma=\operatorname{span}\{v\mapsto e(vG):G\in\Gamma\}\) in \(L^2(\mu_d)\), where \(\Gamma\) is any prescribed fixed signed fold of the original true scores. If Section 6 excludes all nonzero first-harmonic aliases, then the unit vector \(e(vd_h)\) is exactly orthogonal to the whole of \(\mathcal H_\Gamma\). Thus its \(L^2(\mu_d)\) distance to every such Fourier combination is at least one, without any bound on the coefficients or on the number of original frequencies used. The coefficients may be chosen after the complete physical record, the original prime and the proposed shift, but are scalars independent of the running real angle \(v\). The same holds in the old weighted finite grid in the corresponding \(p^2\)-translation range of §6. This is stronger than just excluding a fixed single approximating value in (6).

More generally, take a predeclared set \(\mathcal I\) of \(J\) distinct genuine integer translations, including zero if desired, with \(|h|\le n^{1+o(1)}M\). For most of the same old proper, nonzero-lag prime-matched stock when \(J^2\le n^{1-\epsilon}\), the spaces
\[
                          e(vd_h)\,\mathcal H_\Gamma,\qquad h\in\mathcal I ,
\]
are **pairwise orthogonal** in \(L^2(\mu_d)\). To see this, an inner product could survive only if \(d_h-d_{h'}+G-G'\in Z_4\). This requires \(d_h-d_{h'}\) in a fixed signed fold of the original score set. But
\[
  d_h-d_{h'}=(h-h')\left[\Delta f'+(h+h')\Delta(3ax+b_f)\right].
\]
This is literally the same quadratic pair recovery as §5, with stride \(|h-h'|\), real width \(O(|h-h'|M(M+|h+h'|))\), and degree-two pair read \(f'(x)+(h+h')(3ax+b_f)\). The all-grid bound and divisor arguments leave \(Ln^5\) original octets per prescribed distinct shift pair before requiring the old prime. Union the \(J^2\) cases and average by \(p\mid d_0\ne0\), exactly as in §5. With the unweighted near-six \(T_8\) and old \(W\) this costs a fraction \(L J^2/n\). No approximation in phase amplitude is used.

For shifts \(h=p^2j\) in the old finite \(Q=q p^3\) comb take distinct \(j\bmod p\). Now the difference modulo \(p^3\) is \(p^2(j-j')\Delta f'\) with a unit \(j-j'\bmod p\). The quantitative derivative-pair obstruction of §2 supplies the finite-grid orthogonality for most old \(W\) whenever \(J^2\le n^{1-3\eta-\epsilon}\), without that list needing to precede the prime choice. A visible unshifted high signal can still live entirely in the central \(h=0\) space; these orthogonality facts give no lower bound whatsoever in the other spaces. They rule out a specific route that tries to realize several genuine translated phases by one old-score Fourier reservoir.

The [different-shifts finite check](../experiments/astra63_conservative_native_scatter.py) uses an actual score-equal, native-matched ordered eight-root record and verifies the signed exact difference identity as well as disjointness from the old finite Fourier support in its test window.
