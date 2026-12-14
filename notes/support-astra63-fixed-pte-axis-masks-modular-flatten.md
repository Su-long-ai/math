# Fixed PTE: true-axis masks, prime-grid flattening, and the remaining real quadratic offset

2026-12-14. Independent support branch for L-goldbach-cut-5b31165ddb202c44682a5942.
These are **obstruction consequences** of fixed-order no-PTE, not an unrestricted cubic mean value or fixed-order PTE theorem. All masks and bank elements in §§1–4 are on actual integral tuples. The countermodel in §5 is explicitly **not** made of cubic-root moments. Finite controls, when present, are labeled separately.

## 1. Finite-order convention and the exact weighted dual statement

Write \(e(t)=\exp(2\pi i t)\), \(V(x)=(x,x^2,f(x))\), where \(f\) is a fixed integer cubic, and \(S_j=j(V(X)-V(X))\). A bank in \(S_j\) has a genuine \(j\)-against-\(j\) signed word for each element. Assume no fixed-order vertical witness through some \(K\): \(S_K\cap\{(0,0,z):z\ne0\}=\varnothing\). All statements use only the indicated finite orders, since words pad with identical terms. If all fixed orders fail along a sequence, any fixed choice here is legitimate. Whenever using injectivity of \(\pi_{12}\) on \(S_j\), require \(2j\le K\), not merely \(j\le K\).

For arbitrary complex weights \(w_x\), define
\[
 F_w(\alpha,\beta,\gamma)=\sum_{x\in X}w_x e(\alpha x+\beta x^2+\gamma f(x)).
\]
For \(s\le K\), its \(L^{2s}\) norm in \((\alpha,\beta)\) is **identical at every real \(\gamma\)**: every term of the moment with exact lower score zero has exact third score zero. This holds for all weights, not just the unweighted polynomial. Put \(D_s=|s\pi_{12}V(X)|\ll_s M^3\). Expanding \(F_w^s\), Cauchy in its \(D_s\) true lower Fourier coefficients gives
\[
 \sup_{\alpha,\beta}|F_w(\alpha,\beta,0)|\le
 D_s^{1/(2s)}\sup_{\alpha,\beta}|F_w(\alpha,\beta,\gamma)|.
\]
Replacing \(w_x\) by \(w_xe(-\gamma f(x))\) gives the reversed comparison. More precisely the vector \((e(\gamma f(x)))_{x\in X}\) is in \(D_s^{1/(2s)}\) times the absolutely convex hull of the lower atom vectors \((e(\alpha x+\beta x^2))_x\), by support-function separation in \(\mathbb C^X\) viewed as a real vector space. Thus each entire cubic phase on the actual alphabet has an **exact** complex-measure representation by real lower twists with total variation at most \(D_s^{1/(2s)}\). Finite dimensional compactness supplies a finite atomic representation if desired. It is **not** a representation by linear twists alone or by prescribed rational lower twists.

## 2. Any finite family of true bank masks is simultaneously compulsory

Let \(E_i\) be any nonempty finite banks in fixed \(S_{j_i}\); put \(G_i(\theta)=|E_i|^{-1}\sum_{v\in E_i}e(\theta\cdot v)\). For fixed \(s,t_i\), if \(s+2\sum_i t_i j_i\le K\), then
\[
 \int_{\mathbb T^2}|F_1(\alpha,\beta,\gamma)|^{2s}
             \prod_i |G_i(\alpha,\beta,\gamma)|^{2t_i}\,d\alpha\,d\beta
\]
is exactly independent of real \(\gamma\). Expanding the masks adds only actual signed words, of order at most \(2\sum_i t_i j_i\). A term surviving lower orthogonality therefore has third score zero on the enlarged **true** word. No artificial periodic wrap is inserted. This proof works for signed masks too, though positivity is used next.

At \(\gamma=0\) the physical box \(|\alpha|\le c/M,\ |\beta|\le c/M^2\), for a sufficiently small constant depending only on the fixed orders, gives a lower bound \(\gg n^{2s}/M^3\). On that box every normalized bank sum has modulus at least \(1/2\) and \(|F_1|\ge n/2\). Hence for any fixed \(\epsilon>0\), taking \(s,t_i\) large fixed in terms of the height exponent and \(\epsilon\), every \(\gamma\) has a **common** point with \(|F_1|\ge n^{1-\epsilon}\) and all \(|G_i|\ge n^{-\epsilon}\). Otherwise the product is everywhere at most \(n^{2s-2\min(s,t_i)\epsilon}\), smaller than the positive lower. This argument requires neither an upper bound for the full moment nor large original individual \(\gamma\)-slices in these banks. It supplies a constraint, not a small absolute list of permissible \(\beta\)'s.

## 3. Critical true product chart and the size of its central axis

Now assume the near-six low-fold model \(M=n^{2+o(1)}\), \(|j f(X)|\le n^{2+o(1)}\) at each fixed \(j\). Use the cubic weighted Vinogradov estimate in the form \(J_{s,3}(X)\ll_\varepsilon M^\varepsilon n^{2s-6}\), \(s\ge6\) fixed; replacing \(x^3\) by a fixed cubic \(f\) does not change the exact moment equations after the first two are fixed. This is the weighted interval theorem applied to the sparse coefficients \(1_X\), followed by the trivial \(n^{2s-12}\) padding in the integrand. See [Wooley's nested efficient congruencing](https://arxiv.org/abs/1708.01220). For each exact vector \(v\), its signed coefficient \(R_s(v)\) is at most \(J_{s,3}(X)\) by the absolute Fourier coefficient bound for the nonnegative polynomial \(|F_1|^{2s}\).

Consequently at any fixed \(s\ge6\) the following **physical** banks are large:
* \(K_0=S_s\cap\{z=0\}\) has at least \(n^{4-o(1)}\) elements, by Cauchy over the actual cubic total, costing only \(|s f(X)|\).
* \(K_\infty=S_s\cap\{u=0\}\) has at least \(n^{4-o(1)}\) elements, by Cauchy over the actual first sum, costing only \(O_s(M)\).
* \(B_s=\{b:(0,b,0)\in S_s\}\) has at least \(n^{2-o(1)}\) elements, by Cauchy over the two labels \((u,z)\) jointly, costing at most \(O_s(M)|s f(X)|\).

The quotient \(\pi_{13}S_j\) has at most \(n^{4+o(1)}\) elements. Suppose it reaches \(n^{4-o(1)}\) at a fixed order. This is an explicit hypothesis for the chart and modular conclusions here; it is provided if both genuine axis transversals in the \((x,f(x))\) comparison are available. For each such \((u,z)\) fix one actual \(b\); then adding the entire \(B_r\) in a fixed fold of the true graph gives
\[
 |\pi_{13}S_j|\,|B_r|\le |S_{j+r}|\ll_{j+r} M^3=n^{6+o(1)}.
\]
This uses \(\pi_{12}\)-injectivity of the actual graph, so \(2(j+r)\le K\) is needed. It implies \(|B_r|\le n^{2+o(1)}\) for every fixed \(r\) in scope. In particular each fixed equal-\((u,z)\) fibre has differences in such a true bank, and size at most \(n^{2+o(1)}\).

Select one representative from each first-coordinate fibre of \(K_0\), and one representative from each third-coordinate fibre of \(K_\infty\). The preceding bound shows that the genuine transversals
\[
 A_1=\{(u,b_1(u),0):u\in U\},\qquad
 A_3=\{(0,b_3(z),z):z\in Z\}
\]
each have at least \(n^{2-o(1)}\) choices. With \(B=B_s\) written on the second axis, \(P=A_1+B+A_3\) is a literal direct product of size \(n^{6-o(1)}\); the first and third labels recover the two representatives and then the second recovers \(B\). Its \((u,b)\) projection is also injective by no-PTE. Hence \(B+b_3(Z)\) alone is direct and has \(n^{4-o(1)}\) physical second coordinates in an interval of length \(O_s(M^2)\).

Since \(P+V(X)\) is inside a fixed graph fold with \(O_s(M^3)\) elements, average the actual \((p,x)\) pairs over their sum. **One common real integral translate** \(t-P\) contains at least \(n^{1-o(1)}\) original \(V(x)\)'s, giving
\[
 x^2=t_2-b_1(t_1-x)-b_3(t_3-f(x))-b_x,\qquad b_x\in B.
\]
For arbitrary fixed equal-sum signed folds of the \(u\)-labels of \(A_1\) (or the \(z\)-labels of \(A_3\)), the corresponding \(b_i\) defect belongs to the appropriate actual \(B_r\), since both the first and third coordinates cancel. This is a shared real two-bank chart, not an assertion that either section is affine. The selected raw roots have density only \(n^{-5+o(1)}\) in the entire parameter product.

## 4. Strong weighted modular flatten from the same kernels

Under §3, let \(p\asymp Q=n^{\lambda}\), fixed \(0<\lambda\le2\), be typical in a prime interval. Divisor averaging on \(B_{2s}\) and \(\pi_3 S_s\), both of size at most \(n^{2+o(1)}\) and polynomial height, gives
\[
 |B_{2s}\cap p\mathbb Z|,\quad |\pi_3 S_s\cap p\mathbb Z|
       \ \ll n^{2-\lambda+o(1)}.
\]
Indeed each nonzero integer is divisible by only \(O_{\lambda}(1)\) primes in the interval. Allow a subpower Markov loss to get a common typical set of primes. The first coordinate allows \(O_s(1+M/p)\) genuine multiples. For fixed real first and third values \(u,z\), any two second coordinates of \(S_s\) have their difference in \(B_{2s}\); if both are multiples of \(p\), the resulting fibre is bounded by the displayed true kernel. Therefore
\[
 |S_s\cap (p\mathbb Z)^3|\ll n^{3(2-\lambda)+o(1)},\qquad
 J^{\bmod p}_{s,3}(X)\ll n^{2s+o(1)}p^{-3}.
\]
The modular moment bound follows by summing \(R_s(v)\) over these true aliases, each at most \(n^{2s-6+o(1)}\). Applying arbitrary unit-bounded fixed real offset weights preserves the upper bound, since coefficient magnitudes are bounded by the unweighted counts. Thus at **every** real offset \(\theta_0\in\mathbb T^3\), its full \(p^3\)-grid contains at most \(n^{2s\epsilon+o(1)}\) samples with \(|F_1|\ge n^{1-\epsilon}\). This is a full-grid result, not an upper for a \(\beta\)-adaptive supremum.

If \(p\asymp n^{2+\eta}\) with fixed \(\eta>0\), then for almost all such primes neither true kernel has any nonzero multiple: the union of its prime divisors has size at most \(n^{2+o(1)}\) against \(n^{2+\eta+o(1)}\) primes. Also \(p>2sM\). The only full alias is now the exact zero vector, and for every offset the averaged weighted moment is the exact weighted integer moment. This is an exact modular cubature, not an exact interpolation of arbitrary real phases.

The barrier is quantitative even at \(p\asymp M\): \(\alpha\) offsets in a \(1/p\) cell require only subpower many \(1/M\) subcells (up to tolerance), while \(\beta\) offsets require \(M^2/p=n^{2+o(1)}\), the same order as the number of output \(\gamma\) samples. Do not multiply the per-offset bound and claim a power saving.

## 5. A synthetic chart saturating the real-offset loophole

Let \(L=n^2\), \(Q/L\to\infty\) subpolynomially, and take \(n\) triples \((u_i,r_i,z_i)\) with \(u_i,z_i\) independent random injections into \([L]\) and \(r_i\) independent uniform in \([L]\). Set
\[
 V_i=(u_i,r_i+Qz_i,z_i).
\]
For any fixed order, once \(Q\) dominates that order times \(L\), equality of the second score implies equality of the third, since the signed \(r\)-difference is smaller than \(Q\). The real score-fold support is \(O_s(L)\); raw first and real \((u,z)\) folds have the expected near-maximum capacities \(n^{2-o(1)}\) and \(n^{4-o(1)}\), respectively, at sufficiently large fixed orders on a suitable deterministic sequence.

Here is a simultaneous verification of the claims by the probabilistic method. For a nonpermutation tuple collision, some distinct index has nonzero signed multiplicity. Reveal all other sampled labels in each independent coordinate. Each of the three real coordinate equations fixes at most one remaining label in that coordinate. Its probability is at most \(1/(L-n)\) for an injected label and at most \(1/L\) for \(r\). The fixed-order full moment expectation is \(O_s(n^s+n^{2s}/L^3)\); the analogous \((u,z)\) estimate is \(O_s(n^s+n^{2s}/L^2)\), and the raw first estimate is \(O_s(n^s+n^{2s}/L)\). Markov, followed by slow diagonalization (or just a finite union bound for the finitely many uses), gives these with a subpower loss. The cardinal lower bounds follow by Cauchy; raw two-fold energy is \(n^{2+o(1)}\). The full graph has exactly the support and moment upper exponents used in §§2–4, including the physical axis bounds and the typical complete prime-grid flattening. Scaling \(z_i\) by \(L^2\) retains all the exact collision and support claims and puts its physical height at the usual cubic scale.

Nevertheless for every real \(\gamma\in[0,1]\), take \(\alpha=0\) and \(\beta=-\gamma/Q\). Then the exponential sum at these real frequencies is \(\sum_i e(-\gamma r_i/Q)=(1-o(1))n\) in modulus. For score scaled by \(L^2\) take \(\beta=-\{L^2\gamma\}/Q\) instead. The interval of moving quadratic offsets has length \(1/Q=n^{-2-o(1)}\), still \(n^{2-o(1)}\) cells on the physical \(1/M^2\) scale. Hence even a near-perfect standard-modulus grid bound cannot resolve the continuum by itself. This example violates the genuine equations \(b=x^2,\ z=f(x)\); it is not a candidate counterexample to the fixed-order PTE problem or the stated eighth-moment theorem.

## Next falsifiable step

Use the actual cubic origin of the two bank sections in §3 to rule out the base-\(Q\) type of carry encoding in §5. In concrete terms, seek a power saving for the \(\beta\)-offset count after simultaneously taking the \(K_0,K_\infty,B\) masks at the same real \(\gamma\), or exhibit true same-\((u,b)\) distinct-\(z\) words directly. The modular result is already at the sharp exponent in the synthetic model, so merely re-averaging complete prime grids with generic small-growth hypotheses cannot be credited as that step.
## 6. Genuine cubic rejection along rational lower-coefficient ridges

This is an unconditional **receiver for prescribed real charts**, valid for any height, not a statement that the no-PTE maximizers admit such charts. In particular it rejects the affine mechanism of §5 as an explanation on genuine polynomial roots.

Suppose distinct roots of \(X\) have spacing at least \(d_0>0\). Let \(I\subset\mathbb R\) be an interval of length \(\ell>0\), and let \(\alpha(\gamma),\beta(\gamma)\) be real rational functions of \(\gamma\) of degree at most a fixed \(D\); reduction modulo 1 makes no difference at integral roots. Denote \(\mathcal T=\ell(nd_0)^3\). There is \(c_D>0\) such that
\[
 \ell^{-1}\int_I |F_1(\alpha(\gamma),\beta(\gamma),\gamma)|^2\,d\gamma
 \ll_{D,f} n+n^2(1+\mathcal T)^{-c_D}.
\]
The coefficients of the rational functions are arbitrary real numbers; constants do not depend on their heights, or on poles that meet \(I\).

Here are details to guard uniformity. Normalize \(\gamma=\gamma_0+\ell t\), \(0\le t\le1\), and write the two lower coefficients \(A(t)/E(t),C(t)/E(t)\), with \(A,C,E\) of bounded degree and \(\max_{[0,1]}|E|=1\). For a pair of roots the phase numerator is
\[
 W(t)=(\gamma_0+\ell t)E(t)\Delta f+A(t)\Delta x+C(t)\Delta x^2 .
\]
In the finite dimensional polynomial coefficient norm, the distance of \(tE\) to the scalar span of \(E\) is bounded below uniformly over all such \(E\): the normalized set is compact, and \(tE\) is not a constant multiple of any nonzero \(E\). Select a norm-one real linear functional \(\Lambda\) annihilating \(E\) with \(\Lambda(tE)\ge c_D\). For the whole chart, the same \(\Lambda\) makes
\[
 \Lambda(W)=\ell\Lambda(tE)(g(x)-g(y)),\qquad
 g=f+\frac{\Lambda(A)}{\ell\Lambda(tE)}X
       +\frac{\Lambda(C)}{\ell\Lambda(tE)}X^2.
\]
The symbol \(X\) in this polynomial formula is the polynomial variable; \(g\) retains the fixed cubic leading coefficient.

The derivative numerator \(W'E-WE'\) has coefficient norm at least \(c_D\,\mathrm{dist}(W,\mathbb R E)\). To verify this uniformly, otherwise take unit norm remainders orthogonal to the span of \(E\) and a converging subsequence of these and of \(E\). The limiting derivative numerator is zero, so the limiting rational quotient is constant and its unit numerator is in \(\mathbb R E\), impossible by orthogonality. A degree-\(O_D(1)\) real polynomial with coefficient norm \(\gg_D J=|\Lambda(W)|\) has sublevel set where its absolute value is \(\le J^{1/2}\) of length \(O_D(J^{-c_D})\) for \(J\ge2\). One elementary proof selects degree-plus-one separated points in the sublevel set and uses Lagrange interpolation to upper bound the coefficient norm. On its complement, \(|(W/E)'|\ge J^{1/2}\) since \(|E|\le1\); poles and the zeros of the second derivative numerator cut it into \(O_D(1)\) intervals on which the derivative is monotone. The first-derivative integration bound on each yields
\[
 \left|\int_0^1 e(W/E)\,dt\right|
       \ll_D (1+\ell|g(x)-g(y)|)^{-c_D}.
\]
The rational functions may be assigned arbitrary values at the finitely many poles.

For any real lower coefficients of \(g\), the preimage of an interval of length \(H\) under this fixed-leading cubic is a union of at most three intervals of total length \(O_f(H^{1/3})\). Each connected interval length satisfies this bound by interpolating at four equally spaced points of the interval, since their third divided difference is the fixed leading coefficient. Thus for each \(x\) there are \(O_f(1+H^{1/3}/d_0)\) roots with \(|g(x)-g(y)|\le H\). When \(\mathcal T>1\), take \(H=(nd_0)^3/\sqrt{\mathcal T}\). The close pairs contribute \(O_f(n+n^2\mathcal T^{-1/6})\), and all others contribute \(O_D(n^2\mathcal T^{-c_D/2})\). This proves the receiver without an assumption on near-unit amplitude or on integer lower coefficients.

For example, a set of real \(\gamma\)'s on which there is a near-\(n\) winning profile cannot be covered by rational pieces of bounded degree on intervals of length at least \((nd_0)^{-3}n^\eta\), with total interval length \(n^{o(1)}\), for any fixed \(\eta>0\). This follows by Chebyshev for a small fixed amplitude exponent, or by a slow diagonal. Also allow real frequency approximation with \(M|\alpha-\alpha_{\rm chart}|+M^2|\beta-\beta_{\rm chart}|=o(n^{-\epsilon})\) for the target amplitude \(n^{1-\epsilon}\): the pointwise error in \(F_1\) is then \(o(n^{1-\epsilon})\). At critical height the independent true raw-spacing thinning \(d_0\ge n^{1-o(1)}\), when available, permits intervals as short as \(n^{-6+\eta}\). Shorter pieces can be discarded whenever their **total** length is power-small.

One separate exact texture variant does not need any degree or smoothness. If \(\alpha(\gamma)=A(\{q\gamma\})\), \(\beta(\gamma)=C(\{q\gamma\})\) for arbitrary measurable functions and any positive integer \(q\), orthogonality after \(\gamma=(j+t)/q\) gives
\[
 \int_0^1 |F_1(\alpha(\gamma),\beta(\gamma),\gamma)|^2d\gamma
   \le \#\{(x,y):f(x)\equiv f(y)\pmod q\}.
\]
Indeed the arbitrary texture is exactly fixed for a given \(t\); an off-diagonal pair survives the \(j\)-sum only when \(q\mid f(x)-f(y)\). Thus typical large-prime periodic textures are separately excluded by divisor averaging, even if the number of pieces is very large. The formula does not assert this for arbitrary real drifts appended to the periodic profile.

Both versions use actual cubic structure missed by the synthetic model. The open supply issue is to obtain a real ridge or jointly usable texture from the genuine masked spectrum, as opposed to a completely unconstrained matching of the residual \(\beta\)-cells.

## Finite controls (separate from theorems)

[GitHub Actions job 151312268077](https://github.com/Su-long-ai/math/actions/runs/49186797314/job/151312268077) at workflow head `9dfb519e08b785fc4d43191f98fa686485b180ac` ran `experiments/astra63_fixed_pte_axis_controls.py`. The nine-point synthetic model has 79,459 distinct signed four-fold vectors; its unweighted-multiset exact and mod-503 comparison both give 495, and its minimum sampled ridge amplitude is 8.9906482 over 258 samples (out of 9). In the genuine eight-root cubic control, the true fourth-order PTE defect is 33,930; periodic textures at q=17,41,83 match the direct numeric averages against exact alias caps of 16,8,10 respectively, and four prescribed affine profiles have maximum mean square 8.0001605. These checks are finite arithmetic/numerical calibrations; the universal quantifiers in the receivers depend on their proofs.

## 7. A single carrier with drift, and low-rank carrier resonances

Write \(d_0\) for raw spacing as in §6. Integer-affine drift can be added to the texture if it uses a single integral carrier \(q\):
\[
 \alpha(\gamma)=a\gamma+A(\{q\gamma\}),\qquad
 \beta(\gamma)=b\gamma+C(\{q\gamma\}),\qquad a,b\in\mathbb Z.
\]
For small \(q\le(nd_0)^3 n^{-2\eta}\), with \(A,C\) bounded-degree piecewise rational and a bounded number of pieces, apply §6 on each period/piece. The pieces shorter than \((nd_0)^{-3}n^\eta\) have total length \(O(n^{-\eta})\); all others have the power-scale energy saving. Pure affine drift is already §6.

For large \(q\ge(M/n)^3 n^{\eta}\), \(A,C\) can instead be arbitrary measurable: subdivide into \(q\) periods and project onto
\[
 q\mid g(x)-g(y),\qquad   g=f+aX+bX^2.
\]
A uniform **genuine polynomial** bound for every value fibre is \(q^{o(1)}(1+M/q^{1/3})\) for polynomial-height \(q\), with no height dependence on \(a,b\). For \(p^e\parallel q\), factor \(g-c\) in an algebraic closure of \(\mathbb Q_p\). Since its leading coefficient is the fixed leading coefficient \(a_f\) of \(f\), some one of its three roots has distance from any solution \(x\) of valuation at least \((e-v_p(a_f))/3\). Each of the at most three clusters is contained in a single integral residue class modulo \(p^{\max(0,\lceil(e-v_p(a_f))/3\rceil)}\), by the ultrametric inequality. CRT gives at most \(3^{\omega(q)}\) classes modulo a divisor at least \((q/|a_f|)^{1/3}\). If \(q\) has unbounded height, either it has a prime factor \(p>\max(M,|a_f|)\), giving at most three roots on \([1,M]\), or select a divisor of \(q\) between the asserted lower threshold and that threshold times \(\max(M,|a_f|)\) using successive prime factors. This reduces the upper bound to polynomial height; \(\Gamma\)-frequency periods need not themselves have polynomial height. Thus both regimes use a power-saving mean square. At critical height with the genuine spacing \(d_0\ge n^{1-o(1)}\) they overlap substantially.

A further rigorous extension allows several possibly enormous carriers when their physical-score resonance lattice has rank at most one. Suppose
\[
 \alpha(\gamma)=a\gamma+\sum_{j=1}^r a_j\{k_j\gamma\},\qquad
 \beta(\gamma)=b\gamma+\sum_{j=1}^r b_j\{k_j\gamma\},
 \quad a,b,k_j\in\mathbb Z,\quad k_j\ne0 ,
\]
with \(r\) fixed. Modulo integer phases, subtract integers from \(a_j,b_j\) and put them into \(a,b\), leaving the former in \([-1/2,1/2]\). Choose \(L_*=M^2 n^{2\eta}\) rounded upward (increasing its fixed constant if needed). Put \(g=f+aX+bX^2\) and assume that the short resonance set
\[
 \{m\in\mathbb Z^r:\ |m_j|\le L_*,\
            |m\mathbin{\cdot}k|\le \operatorname{diam}g(X)\}
\]
is contained in \(\mathbb Z v\) for one primitive integer vector \(v\), or consists only of zero. This is a property of the prescribed real chart, **not** a consequence of no-PTE.

To prove the extension, for a pair \(x,y\) write its periodic texture as \(H_{xy}(\theta)=\prod_j e((a_j\Delta x+b_j\Delta x^2)\{\theta_j\})\). Fejér-truncate in every variable to \(|m_j|\le L_*\). The normalized Fejér convolution is pointwise bounded by 1. For one factor with \(|\xi|\ll M^2\), its Fourier coefficient is bounded by \(\min(1,1/|m-\xi|)\), with the value at \(m=\xi\) interpreted by continuity. Splitting the squared error at \(|m|\asymp M^2\) bounds the \(L^2\) truncation error by \(O(M^2/L_*+L_*^{-1/2})\). Along \(\theta_j=k_j\gamma\) each individual marginal is uniform, so replacing the product changes the integrated full squared sum by \(O_r(n^2(M^2/L_*+L_*^{-1/2}))\), uniformly in the pair.

Each surviving term of the truncated integral satisfies \(m\cdot k=-\Delta g\), hence is in \(\mathbb Z v\). Therefore Haar averaging the truncated texture on the kernel of \(v\cdot\theta:\mathbb T^r\to\mathbb T\) does not change the integrated moment. Fejér convolution itself is a positive, pair-independent average of torus shifts. On the fibre \(v\cdot\theta=\tau\), fix all but one coordinate \(i\) with \(v_i\ne0\) and choose uniformly one of the \(|v_i|\) values
\[
 \theta_i=\frac{\tau-\sum_{j\ne i}v_j\theta_j+l}{v_i}\pmod1.
\]
Substitute \(\tau=\{(v\cdot k)\gamma\}\) and fix the Fejér shifts. The resulting original phases have just one integral carrier \(v\cdot k\), both textures are piecewise affine with \(O(1)\) pieces since \(1/|v_i|\le1\), and the ordinary drifts are still the integers \(a,b\). Summing over pairs now gives a positive average of the one-carrier squared sums just bounded. If \(v\cdot k=0\), the conditional phases are constants plus the drift, and mere integer orthogonality gives \(O_f(n)\) since each exact \(g\)-value has at most three roots. If the short resonance set consists only of zero, use this latter observation directly. This proves the extension with a uniform power saving in the overlapping-regime case above. There is no proof here for several independent *short* resonances, or that actual winners admit a bracket-linear description at all.

## 8. Weighted-mask separation forces approximation by the actual peak jets

This reinforces §2: one may choose the coefficients of a true bank mask *after choosing a test \(\gamma_*\)*, with no change in the true Fourier support. It uses different exponent budgets for counting peak cells and amplifying a mask.

Assume the critical height and no-PTE as above. For any fixed real \(\gamma_*\), cover the slice
\[
 \mathcal H(\gamma_*)=\{(\alpha,\beta):|F_1(\alpha,\beta,\gamma_*)|\ge n^{1-\eta}\}
\]
by rectangular cells of radii \(c n^{-\eta}/M,c n^{-\eta}/M^2\) with \(c\) small fixed. The peak-cell count is \(O(n^{14\eta+o(1)})\): away from boundary overlaps, a selected cell meeting \(\mathcal H\) contains a concentric comparable physical neighbourhood on which \(|F_1|\ge n^{1-\eta}/2\), by the two derivative bounds. Count these disjoint after passing to fixed cosets of the lattice, and use the equality of the \(L^{12}\) slice to \(J_{6,3}\le n^{6+o(1)}\). The exponent includes \(12\eta\) from the threshold and \(2\eta\) from the area shrink. Fix a center \(\theta_i=(\alpha_i,\beta_i,\gamma_*)\) for each selected cell.

For any finite bank \(E\) in fixed \(S_j\), put the normalized counting \(L^2(E)\) inner product on its phase vectors. Let \(\mathcal W\) be the complex span of the full two-variable jets at those centers of any fixed total order below \(t\):
\[
  \left[u^r b^d e(\pm\theta_i\cdot(u,b,z))\right]_{(u,b,z)\in E},
  \qquad r,d\ge0,\quad r+d<t.
\]
Use whichever of the two consistent signs makes these the Riesz evaluation-jet vectors for the phase sum \(P\) chosen below; using both only weakens the assertion. For any prescribed \(A>0\), one can choose \(s,t\) fixed depending on \(\eta,A\) and the height exponent, and require no-PTE only through the resulting fixed order, so that
\[
 \mathrm{dist}_{L^2(E)}(1,\mathcal W)\ll n^{-A}.
\]
There is no requirement on the Gram conditioning of the very close peak centers.

Indeed if \(\rho\) is this distance and is nonzero, choose a unit coefficient vector orthogonal to the entire jet span with value \(\rho\) at the origin, by orthogonal projection of 1 to \(\mathcal W^\perp\). The resulting trigonometric polynomial \(P\) with frequencies in \(E\) has coefficient \(\ell^1\) norm at most 1 and all the chosen jets vanish. Its real value modulus at the origin is \(\rho\). At \(\gamma=0\), the physical rectangle of radii \(c\rho/M,c\rho/M^2\) has both \(|P|\ge\rho/2\) and \(|F_1|\ge n/2\) for \(c\) sufficiently small depending on the fixed bank fold. Consequently
\[
 \int_{\alpha,\beta}|F_1|^{2s}|P|^2\big|_{\gamma=0}
   \gg_{s,j} n^{2s}\rho^4/M^3.
\]
At \(\gamma_*\), the complement of the high cells contributes at most \(n^{2s-2s\eta}\). Inside each cell Taylor expansion about its center (with \(\ell^1\le1\) and genuine \(u,b\)-heights \(O_j(M),O_j(M^2)\)) gives \(|P|\ll_{j,t} n^{-t\eta}\); even integrating over all of these cells costs at most \(O_{j,t}(n^{2s-2t\eta})\) in total. The two integrals are **exactly equal** by §2, now using the signed coefficients of \(P\) and the support \(E-E\). Choose \(s,t>(3C+4A)/(2\eta)\) with a fixed margin. Here \(s\) was not used to count the cells. This yields the distance bound with only \(n^{14\eta+o(1)}\) available centers and a fixed number of jets per center.

With the §3 distinct direct product \(E=P=A_1+B+A_3\), average the approximate equality over its independent \(u\) and central-axis \(B\) factors. Their averaging operator is an \(L^2\) contraction. The remaining polynomial factors are fixed-degree polynomials in \(b_3(z)\), since a surviving factor \((b_1(u)+b_3(z)+b)^d\) expands by the ordinary binomial identity. Thus for each real \(\gamma_*\), the full vector \(z\mapsto e(-\gamma_* z)\) on the chosen true \(Z\) is within \(O(n^{-A})\) of the span of the \(n^{14\eta+o(1)}\) prescribed high-\(\beta\) modes on \(z\mapsto b_3(z)\), together with bounded-order polynomial jets. Sign convention can be reversed throughout. This is a forced approximate interpolation statement on the entire true transversal. It places no bound on the coefficients in an ill-conditioned basis, so it is not a claimed Wiener-norm estimate for that **sparse** span. The full-support Wiener estimate in §1 has a different proof and scope. In particular, selecting a real \(\gamma_*\) for which this sparse span cannot approximate its score phase with polynomial accuracy remains open; avoiding each subspace merely exactly would not suffice.

## 9. One common sparse subspace; the exact toric discriminator

The same separation proof in §8 works with the target phase vector at **any other actual near-high point** \(\theta_*\) in place of the constant vector. Fix \(\gamma_*\) and its chosen high-cell jets as before. If the target evaluation has distance \(\rho\) from that same one span, pick orthogonal \(P\) with \(|P(\theta_*)|=\rho\). In the slice at the target's third coordinate, a real physical box of radii
\[
    c\,\min(\rho,n^{-\eta})/M,\qquad
    c\,\min(\rho,n^{-\eta})/M^2
\]
around the target gives \(|P|\ge \rho/2\) and \(|F_1|\ge n^{1-\eta}/2\). Its integral is at least a constant times
\[
   n^{2s-2s\eta}\rho^2\min(\rho,n^{-\eta})^2/M^3 .
\]
To compare this to the \(\gamma_*\) upper bound, use a **weaker** threshold \(n^{1-\eta_1}\) there, with \(\eta_1>\eta\) fixed (for instance \(2\eta\)); only that slice's covering count changes to \(n^{14\eta_1+o(1)}\). Choose the fixed \(s,t\) with \(s(\eta_1-\eta)\) and \(t\eta_1-s\eta\) larger than the fixed height and desired distance budgets. Orthogonality again gives distance \(O(n^{-A})\) for every such target. In particular, with \(E=V(X)\), **one** \(n^{O(\eta)+o(1)}\)-dimensional span anchored at third coordinate zero approximately contains the actual phase vectors of all the high points from the no-PTE slices. The target threshold \(n^{1-\eta}\) is available by the unmasked all-\(\gamma\) moment comparison using another sufficiently large fixed order.

The corresponding **exact** complex-geometric assertion is false for genuine polynomial roots at rank less than \(n/3\). Consider the toric parametrization on \((\mathbb C^*)^3\),
\[
  (u,v,w)\longmapsto (u^x v^{x^2} w^{f(x)})_{x\in X}.
\]
If the inverse image of a complex linear subspace \(W\) projects infinitely often on the \(w\)-coordinate, an irreducible algebraic curve in that inverse image has nonconstant \(w\) (take a generic algebraic curve section of a component dominating the \(w\)-line, or a curve through a point with nonzero differential of \(w\)). On the projective normalization of that curve, a nonconstant meromorphic \(w\) has a place where \(\operatorname{ord}(w)\ne0\). The monomial coordinate functions have orders
\[
 x\,\operatorname{ord}(u)+x^2\operatorname{ord}(v)+f(x)\operatorname{ord}(w).
\]
As a function of \(x\), this is a degree-three polynomial with nonzero leading coefficient. At most three members of \(X\) have any one order. Taking one coordinate function of each distinct order gives at least \(n/3\) linearly independent functions on that curve: in any nonzero constant linear combination, the smallest-order term is unique and cannot cancel. Coordinate functions of a vector in \(W\) span a space of dimension at most \(\dim W\), a contradiction.

This exact algebraic argument allows arbitrary complex \(W\) and doesn't require a ridge shape. It does **not** give a lower bound at polynomial numerical precision for the distance from the toric phase surface to \(W\), or exclude a union of many short approximate components projecting onto the whole unit \(w\)-circle. Existing §8 separation only gives arbitrary fixed \(n^{-A}\) precision under arbitrarily large fixed no-PTE orders, not exact inclusion. A quantitative tube theorem at this scale (or a low-complexity chart extracted from the resulting tube) would be a new sufficient step.


## 10. Critical-height separated vertical defects by coarse cubic decoupling

This section proves actual fixed-order separation in a long **integer**
vertical fibre, not a result for the scalar eighth moment. Let
\(X\subset[-M,M]\cap\mathbb Z\), \(n=|X|\), \(L=\log n\),
\(E=L/\log L\), and let \(f\) be a fixed integral cubic. Write
\(\Gamma(x)=(x,x^2,f(x))\) and
\[
   D_j=\{v\in\mathbb Z:(0,0,v)\in j\Gamma(X)-j\Gamma(X)\}.
\]
For \(1\le W\le n^{3-\eta}\), let \(B\) be an upper bound on the
number of roots in any interval of length \(C_f W^{1/3}\), where the
constant may be increased by an absolute factor. Assume that \(M\) has
polynomial height and
\[
                         BM\le n^2 \exp(C E).                     \tag{21}
\]
In particular, critical height \(M\le n^2\exp(O(E))\) with root
spacing \(n^{1-o(1)}\) satisfies this for \(W\le n^{3-\eta}\).
For every fixed \(A,\eta>0\), under (21) there is a fixed
\(K=K(A,\eta,C,f)\) such that \(D_K\) cannot be covered by
\(\exp(AE)\) intervals of length \(W\). In particular there are
at least \(\exp(AE)\) pairwise \(W\)-separated true cubic defects
after increasing \(A\) by a fixed amount. Here \(n\) counts the actual roots being used **after** any thinning.
Knowing just \(M=n^{2+o(1)}\) does not imply (21), and a prior
subpower thinning need not preserve its quantitative bound.
The quantifier on \(K\)
is important; this does not say that a fixed \(K\) supplies
\(n^c\) different defects.

**Coarse decoupling.** Put \(g(x)=\lfloor f(x)/W\rfloor\), taking \(W\)
integral harmlessly, and \(G(x)=(x,x^2,g(x))\).
Coincidence of six \(G\)-scores on each side forces the two
lower exact equalities and \(|\Delta f|\le6W\).
On these two lower equalities \(\Delta f=a_f\Delta x^3\).
The approximate sixth collision count for these three
constraints is
\[
    \ll_f n^6 B^3 \exp(O_f(\log M/\log\log(3M))).                  \tag{22}
\]
Here are the real thickening details. Use the real curve
\((u,u^2,u^3)\), translating and rescaling the integer interval,
on scale \(u=x/(O(M))\). In its Fourier sum multiply by a common
product of three smooth one-dimensional spatial bumps;
choose their Fourier transforms nonnegative, smooth and compactly
supported about zero. The twelfth power of each bump then has
nonnegative Fourier transform, and it is bounded below in a fixed
neighborhood of zero after normalization. Take the first two Fourier
widths much smaller than \(M^{-3}\); take the third of order
\(W/M^3\), with a constant large enough to count \(|\Delta f|\le6W\).
The normalized weighted twelfth integral therefore dominates the
approximate collision count. Each original atom thickened in this
way belongs to its usual anisotropic cubic cap of parameter
length \(\delta\asymp_f W^{1/3}/M\): the directed third derivative is
exactly vertical, and the first two tiny widths do not interfere.
If \(\delta\) is bounded below one uses the trivial single-cap
version. Schippa's [Theorem 1.7](https://arxiv.org/html/2302.10884#S1.SS2)
costs \(\exp(O(\log(3M)/\log\log(3M)))\) in the resulting twelfth
moment. The formulation with cap-supported summands, or a fixed
overlap of translated grids, gives the usual \(\ell^2\) sum of
the individual cap \(L^{12}\) norms.

A cap with \(m_I\) roots has normalized twelfth integral at most
the sixfold collision count keeping just the exact two lower
equalities: the first two bump transforms vanish at all nonzero
integer-frequency differences, and the vertical transform is bounded.
For triples with given sum and square sum, subtract the mean to obtain
a fixed Eisenstein binary norm; there are \(M^{o(1)}\)
representations, quantitatively \(\exp(O(\log(3M)/\log\log(3M)))\)
by the divisor bound (the zero norm gives at most one triple).
Consequently the cap's sixfold quadratic collision count is at most
\(m_I^6\) times its threefold count, hence at most \(m_I^9\)
times this explicit factor. Its squared \(L^{12}\) norm is
thus \(\ll m_I^{3/2}\exp(O(E))\) times the common bump normalization.
Sum using \(\sum_I m_I^{3/2}\le B^{1/2}n\) to give (22). For
\(B=O(1)\) one can instead use the cap triangle inequality.
Cauchy now implies \(|6G(X)|\ge n^6 B^{-3}\exp(-O_f(E))\).

**An interval cover is a palette even when its centres are far
apart.** Suppose \(D_K\) has a cover by \(\exp(AE)\) intervals of
length \(W\). For each \(j\le K\) and each fixed real integer
pair \(u,v\), pick one actual \(j\)-word in the fibre at \(u,v\)
if there is one. The score differences from that representative
are in \(D_K\), by padding with identical roots. Dividing
by \(W\) and rounding individual terms changes a \(j\)-word
by at most \(j\). Thus every lower fibre of \(jG(X)\) has
size at most \(O_j(\exp(AE))\), independently of the locations
of the cover intervals. There are \(O_j(M^3)\) lower pairs.
Combined with (21) and (22), the total cardinality ratio
\[
            \frac{|K G(X)|}{|6G(X)|}\le \exp(O_{A,C,f}(E))
\]
when \(K\) is fixed. Choose \(K=6\cdot2^R\). Pigeonholing on
dyadic folds supplies \(S=jG(X)\), \(6\le j<K\), with
doubling \(\exp(O_{A,C,f}(E/R))\).

Raghavan's [Theorem 1.4](https://arxiv.org/html/2512.11217) covers
\(S\) by \(n^{O_{A,C,f}(1/R)}\) translates of one convex progression
\(P=\lambda(\Lambda\cap C_0)\) in the torsion-free group \(\mathbb Z^3\).
It has rank \(O_{A,C,f}((\log n)/R)\) and size at most
\(n^{O_{A,C,f}(1/R)}|S|\). In one translate put a transversal \(S_0\)
with at most one point per first-two reading. It has
\(|S_0|\ge |S|n^{-O_{A,C,f}(1/R)}\): take a largest intersecting
copy and apply the fibre cap just proved. Distinct vertical
third readings in any constant dilation of \(C_0\), added
to this transversal, give disjoint points in a larger constant
dilation of \(P\). Such a dilation has at most \(O(1)^r|P|\)
physical points, with no properness requirement: partition
the lattice addresses modulo a fixed integer larger than twice
the dilation, and divide each resulting difference by that
integer inside the original body. The coarse exact vertical
reading size is therefore \(n^{O_{A,C,f}(1/R)}\).

Another translate of the same \(P\) contains at least
\(n^{1-O_{A,C,f}(1/R)}\) actual \(G(x)\)'s, since translating
\(G(X)\) by one fixed \((j-1)\)-word puts it in \(S\).
To recover the true cubic readings, add one more integer
address coordinate \(e_x=f(x)-Wg(x)\in[0,W)\), and read the
last coordinate as \(W\lambda_3+e\). The lower maps do not
involve \(e\); the exact vertical size of this enlarged convex
host is at most \(O(W)n^{O_{A,C,f}(1/R)}\).
Apply [exact vertical occupancy](../checkpoints/original-vertical-convex-occupancy-projected-cubic-spectrum.md)
with its \(M^\epsilon D^{1/3}\) bound, taking \(\epsilon\) small
in terms of \(\eta\) and \(R\) a sufficiently large constant
in terms of the fixed parameters. The chart cannot contain
\(n^{1-O(1/R)}\) roots since \(W\le n^{3-\eta}\). This proves
the claimed separated-defect statement.

**Limits.** The exact integer first and second readings in this
argument are never rounded. Rounding them would enlarge the
actual PTE fibres by different carries and (22) would no longer
yield a genuine vertical statement. If (21) fails for \(W\) and
the original spacing, the approximate VMVT loss \(B^3\) cannot
simply be erased: for an interval of roots the transverse
resolution \(W\) does remove genuine configuration volume.


## 11. Localized modular bridge on the full raw alphabet

This is a further conditional interface, not a way to turn an
unrestricted scalar excess into true PTE. Applied to the return-bridge
argument in the main checkpoint, it preserves **exactly** a given
score residue among two words at the same true raw total. It
does not preserve the exact raw square total.

Use uniform weights or any root law with atoms \(\le1/n\),
take \(M\le n^{2+o(1)}\), and suppose the actual roots are
\(n^{1-o(1)}\)-separated. Fix \(\eta>0\), take a cube modulus
\(D=d^3\le n^{1-\eta}\), and let \(W\) be a positive multiple
of \(D\) at most \(n^{1-\eta}D^{2/3}\). One can also test
the special case \(\Delta f=0\) with **no** score rounding.
Put
\[
 V(x)=\bigl(x,\lfloor x^2/D\rfloor,\lfloor f(x)/W\rfloor,
                  f(x)\bmod D\bigr)\in\mathbb Z^4
\]
with least nonnegative residue as the last integer component, and
lower homomorphism \(\pi(u,v,w,r)=(u,v,r\bmod D)\).
For two \(t\)-words the probability of \(|\Delta f|\le W\)
conditional on equal \(\pi\)-readings is at most
\(O(t^2)a_t/b_t\), in the notation of the return bridge.
Indeed the first two exact integer differences are zero;
the last coordinate can only differ by \(O(t)\) actual
multiples of \(D\), and the third can only differ by \(O(t)\)
integers. Every specific full-vector atom costs at most its
return atom \(a_t\) (Fourier nonnegativity).
The unrounded test uses \(V=(x,\lfloor x^2/D\rfloor,f(x))\)
and \(\pi(u,v,w)=(u,v,w\bmod D)\) instead and has no \(t^2\)
loss when testing \(\Delta f=0\).

For either form \(b_t\gg(t^2M^3)^{-1}\), since the lower
support is of size \(O((tM)(1+tM^2/D)D)\).
At order six a full return implies \(\Delta x=0\),
\(|\Delta x^2|\ll D\) and \(|\Delta f|\ll W\) (or
\(\Delta f=0\) without rounding). Thus
\[
           |\Delta x^3|\ll_f W+D.
\]
On the ordinary normalized real cubic curve, thickening can
use the common Fourier radius
\(O_f(D/M^2+(W+D)/M^3)\); the first entry of the
tested score difference is zero. The real anisotropic
\(\delta\)-cap with \(\delta\asymp_f(D/M^2+(W+D)/M^3)^{1/3}\)
covers all the individual Fourier bumps, as in §10.
Its raw length is \(O_f((DM+W+D)^{1/3})\).
This is a fixed power below the given root spacing, since
\(D\le n^{1-\eta}\), \(W\le n^{1-\eta}D^{2/3}\), and
\(M\le n^{2+o(1)}\). Schippa gives
\(a_6\le n^{-6}\exp(O_{f,\eta}(E))\) by the common bump
triangle inequality. Therefore the start of the return bridge
costs only \(O(E)+3\log^+(M/n^2)\).

In the entire return/packing portion one still works in the
torsion-free full group \(\mathbb Z^4\) (or \(\mathbb Z^3\)
without rounding). Only the lower projection has finite torsion.
The compact-dual argument for the separated-rank cover works
in any fixed integer dimension by taking that many tiny
independent axis frequencies to recover the integer coordinates.
All usage of \(\pi\) in the bridge is either its homomorphism
property, the largest projected return atom, or disjoint physical
translates by different projected labels. No Freiman
theorem for unbounded torsion is required.

For the final chart add integer addresses for the true
remainder \(x^2-D\lfloor x^2/D\rfloor\) and, if rounding,
for \(e=f(x)-W\lfloor f(x)/W\rfloor\). Intersect the address
lattice with the relation that \(e\) modulo \(D\) equals
the last readout modulo \(D\); all genuine address differences
satisfy this. On the true zero-lower slice \(x=x^2=0\),
the coarse square read is among \(O(1)\) true integers.
Moreover a third reading divisible by \(D=d^3\) has
last readout zero mod \(D\). For each of these \(O(1)\)
coarse square choices, the appropriate coset of
\(\ker\pi\) is bounded by the same disjoint-translates packing
that bounds the zero kernel: the translates by representatives
of distinct projected labels remain disjoint. Thus the
cubic divisible vertical cardinality is at most
\(O(1+W/D)\) times the packing bound, with \(O(1)\)
in the unrounded test. The factor \(1+W/D\), rather
than \(W\), uses the genuine lattice congruence.
Now use **the first** exact-vertical occupancy estimate
\( |X'|\ll d D_d \exp(o(\log n))\), not its unrestricted
cube-root version. Since \(d(1+W/D)\ll n^{1-\eta}\)
(up to changing the fixed gap by a constant), and the rank
and packing losses can be taken smaller than that gap,
the final contradiction in the return bridge is unchanged.
This yields the same fixed-order \(\exp(-AE)\) and
logarithmic-power \(n^{-c_\alpha}\) relative estimates under
their respective height hypotheses as in that checkpoint.

The conclusion does not exclude the real cubic low-fold
model: here \(D\le n^{1-\eta}\), where a typical low-fold
set can still have roughly \(n^2/D\) true score aliases, far
larger than the relative power saved. Raising the modulus
to the order \(n^2\) by just widening the square bucket
would give caps of raw length \(n^{4/3}\), not \(n\).
Nor do the equal coarse square reads give true equality
of raw squares. These are separate gaps.


## 12. A necessary projected condition for the many-residue chord bridge

Here \(p\asymp n^{2/3}\), \(m\asymp \sqrt p\), and the true roots
in each retained class are \(x=r+pt\), with \(T_r\) of size
\(m p^{o(1)}\) and distinct residues \(t\bmod p\). We use
only the genuine non-diagonal ordered chords in these classes,
so the number of letters is \(H=p^{2+o(1)}\). The spacing and
dominance assumptions that select such classes are separate.
Keeping \(x=y\) would immediately give
\(a_6\ge (p/n)^{12}=n^{-4}\) from twelve zero letters alone.

Normalize the full chord letter as
\[
   V(x,y)=\frac1p(x-y,x^2-y^2,f(x)-f(y)).
\]
Writing \(h=(x-y)/p\) and \(u_2=(x^2-y^2)/p,u_3=(f(x)-f(y))/p\),
one has the real identity
\[
       4h u_3=3a u_2^2+a p^2 h^4+4bhu_2+4c h^2
\]
for \(f(x)=a x^3+b x^2+c x+e\). Modulo \(p\), the
nonzero chord \(V\) is \(h(1,2r,f'(r))\).
Use arbitrary fixed modulus-one root weights, which can encode
an actual base angle or a fixed tuple of lower \(p\)-adic
frequency digits. The unresolved full-order estimate is
\(a_k\le n^{-6+\epsilon}\) for some fixed \(k\); the lemma
below is only for the shallow field of coefficients, not for
the original integral.

**Shallow modular menu.** For \(j=(j_1,j_2,j_3)\in\mathbb F_p^3\),
write \(L_j(r)=j_1+2rj_2+f'(r)j_3\); these are distinct degree
at most two polynomials for \(p\nmid6a\). If
\[
 S_r(\ell)=\sum_{t\in T_r} w_{r,t}e_p(\ell t),
 \quad B_r(\ell)=|S_r(\ell)|^2-|T_r|,
 \quad g(j)=H^{-1}\sum_r B_r(L_j(r)),
\]
then the exact \(\ell^2\) bound for the row list is
\[
       \sum_{\ell\in\mathbb F_p}|B_r(\ell)|^2
                \le p\,E_+(T_r\bmod p).
\]
This follows by subtracting the diagonal, or directly by
expanding the Fourier transform of the genuinely nonzero
difference law and taking absolute values in each collision.
Without further information,
\(\sum_r E_+(T_r\bmod p)\le p^{5/2+o(1)}\).

Suppose \(|g(j)|\ge p^{-\tau}\). Because \(|B_r|\le p^{1+o(1)}\)
and \(H=p^{2+o(1)}\), its polynomial hits at least
\(p^{1-\tau-o(1)}\) row entries of magnitude
\(\ge p^{1-\tau-o(1)}\). The total list size is at most
\(p^{3/2+2\tau+o(1)}\) by the row \(\ell^2\) bound.
Write \(J\) for the number of qualifying polynomials,
\(I\) for their selected incidences, and \(P_0\) for the
total list size. Two polynomials meet in at most two
positions. Cauchy therefore gives \(I^2\le P_0(I+2J^2)\).
For fixed \(\tau<1/8\), the squared incidence requirement per
polynomial is larger by a power than \(P_0\); hence
\(J\le p^{1/2+3\tau+o(1)}\).
It follows that, for arbitrary fixed \(\epsilon>0\), a
sufficiently high fixed even absolute moment on this shallow
grid is at most \(p^{-5/2+\epsilon}\).

If instead
\(\sum_r E_+(T_r\bmod p)\le p^{2+o(1)}\),
the same argument replaces total list size by \(p^{1+2\tau+o(1)}\)
and gives \(J\le p^{3\tau+o(1)}\) for fixed \(\tau<1/4\).
It then yields shallow moments \(p^{-3+\epsilon}\). This
assumption is not supplied by multiplicity bounds on the
**real** unprojected \(h\)'s. Also, even the stronger shallow
result alone is only \(n^{-2+o(1)}\), not the \(n^{-6+o(1)}\)
needed in the full chord bridge. At deep precision it applies
to the high-digit extensions of a given lower digit tuple with
arbitrary fixed weights; it does not assert that a high child
has a high parent.

**Exact unresolved carry count.** Let \(F(\theta)=\sum_{x\in X}e(\theta x)\).
For a fixed odd \(p\), the desired energy is the count of actual
quadruples with all four in the same raw residue and
\(\Delta S_1=0\bmod p^2\). Equivalently,
\[
 \sum_r E_+(T_r\bmod p)
 =p^{-4}\sum_{a\bmod p^2}
       \left|\sum_{b\bmod p}
       F((a+bp)/p^2)F((a-bp)/p^2)\right|^2 .
\]
To verify the pooled formula, a collision of pair sums modulo
\(p^2\) between two within-row pairs already matches their raw
rows: their residues are half their pair-sum residue because
\(p\) is odd. Expand each pair restriction modulo \(p\).
Applying Cauchy over \(b\) and using global fourth moments
loses a factor \(p\) from the desired average scale. The missing
information is true **bilinear** cancellation at a common \(a\),
not a generic estimate for separately changing frequencies.

A bad quadruple also gives true differences
\(\Delta S_1=p^2 j,\Delta S_2=p^2z,\Delta S_f=p^2w\).
Expanding its actual same-residue words gives the exact
constraint
\[
            w\equiv (3ar+b)z+(c-3ar^2)j\pmod p.
\]
For \(j\not\equiv0\bmod p\) this gives at most two possible
\(r\)'s for fixed genuine \(j,z,w\); for \(j=0\bmod p\)
and \(z\) a unit it gives one when \(p\nmid3a\).
This can distinguish rich two-dimensional \((j,w)\)
fibres along their true \(z\) reading, but it does not
bound multiplicity within one row. In particular the
typical small \(p^2\) score kernel is not by itself a
proof of the displayed row energy assumption.
