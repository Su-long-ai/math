# Exact axis predictors at the honest four-root level

Let \(A\subset[1,M]\) have \(n\) elements. Write \(h,k,\ell,R\) for the first three signed moment defects and genuine four-cross-gap resultant of \((a,b;c,d)\in A^4\), and set \(X=a+b+c+d\). Assume exact \(\ell\ne0\), \(R\ne0\). The following are fixed-level bounds for actual roots, not just restrictions modulo a supplied external prime. Coefficient heights and degrees of all supplied integer polynomials are bounded by fixed powers of \(M\) and fixed constants, respectively. The polynomials can be chosen adaptively from a first equal-level block but before seeing the partner.

Put \(S=a+b,\ T=c+d,\ V=c^2+d^2\). The two sides' cubic sums are \((3(V+k)S-S^3)/2\) and \((3VT-T^3)/2\), so
\[
 2\ell=3Vh+3kS-(S^3-T^3).
\]
In particular \(g=\gcd(|h|,|k|)\mid2\ell\) for h≠0. Since \(X=2S-h\), also
\[
                     4\ell\equiv3kX\pmod h.                 
\]
The exact \(h=0\) sector is already paid at O(M^η n) per level by fixing the ordinary defect and choosing one true root; the other signed triple product is nonzero by R≠0. The claims below concern h≠0.

**One graph, monomial at the axis.** Let \(F(H,K)\) be a nonzero integer polynomial with \(F(0,K)=bK^j\), \(b\ne0\) and j≥0. Assume \(F(h,K)\) is not identically zero for that true h. If \(F(h,k)=0\), put \(u=h/g,\ v=k/g\). Then \(u\mid b g^jv^j\), so \(|u|\mid |b|g^j\) by \(\gcd(u,v)=1\). This argument includes k=0 (then |u|=1) and j=0. The fact that \(g\mid2\ell\) gives \(|h|\mid |b|\,|2\ell|^{j+1}\). There are only divisor-many signed h. For each, a nonzero F(h,K) yields boundedly many k; \(R=(h^4+3k^2-4h\ell)/12\) is then fixed, giving divisor-many actual blocks. Thus the total is O(M^η) per supplied predictor. If F(h,K) is identically zero for some h, the relevant h are a bounded list of roots of any one nonzero coefficient polynomial; each may cost O(M^η n) instead. This exceptional list is *not* included in the subpower fibre claim.

In particular any genuine rational graph \(k/h=Q(h)/P(h)\) with \(P(0)\ne0,\ P(h)\ne0\), for supplied integer P,Q, gives only O(M^η) actual blocks at exact \(\ell\): take \(F(H,K)=P(H)K-HQ(H)\). No short denominator, small real width, or low coefficient assumption is used. If \(P(H)=H^eP_1(H)\), \(e≥2\), and \(Q(0)\ne0\), then after cancelling one H the graph gives \(h\mid Q(0)\) and has the same bound by the fixed slope formula. The simple pole case \(e=1\), \(Q(0)\ne0\), need not have either of these arguments.

**Two coupled predictors, arbitrary axis with nonzero resultant.** Let \(F(H,K),G(H,Z)\) be nonzero integer polynomials with both \(f(K)=F(0,K)\) and \(g_0(Z)=G(0,Z)\) nonzero. On genuine blocks satisfying \(F(h,k)=G(h,X)=0\), the congruence above gives
\[
       h\mid f(k),\qquad 
       h\mid J(k),\qquad
       J(K)=(3K)^e\,g_0(4\ell/(3K)),\quad e=\deg g_0 .
\]
Here J is its cleared polynomial expansion; no invertibility of \(3k\bmod h\) was used: multiply each monomial before substituting \(3kX\equiv4\ell\). For all e, J is nonzero since \(\ell\ne0\) and \(g_0\ne0\). If f or J is a nonzero constant, use that integer directly. Otherwise, if the integer resultant \(\operatorname{Res}_K(f,J)\ne0\), the usual Sylvester Bézout identity forces h to divide that nonzero integer. Its height is polynomial in M by the fixed determinant size. As before there are divisor-many h, boundedly many k for every nonidentically vanishing fibre F(h,K), and divisor-many actual lifts given by the genuine fixed-resultant theorem. The bounded list of vertical exceptions costs O(M^η n) per supplied pair unless trimmed or shared across predictor lists. There is no general conclusion when the resultant vanishes.

For example two affine predictors \(k=\alpha h+\beta\) and \(X=\gamma h+\delta\) already imply \(h\mid 4\ell-3\beta\delta\), and hence O(M^η) rather than O(M^η n) lifts if the displayed constant is nonzero. These affine predictor coefficients may be rational of polynomial height after clearing denominators: then use the same axis resultant, or multiply \(4\ell-3\beta\delta\) by the product of their denominators. The criterion concerns only intercepts on h=0 and the true fixed nonzero score, not real order or gaps.

**Mixed counts.** Given one known block of level ℓ, prescribe a menu of K such nondegenerate predictors for the equal-level partner. Summing over at most \(n^4\) visible blocks and all menu positions gives \(O(M^\eta K n^4)\) mixed pairs for the qualifying nonvertical branches, including \(R\ne R'\). Thus a menu size K≤n reaches the target throughout the density range. If vertical exceptions are shared across the whole adaptive menu and have only a divisor-size list of h, they can be handled separately at O(M^η n⁵); a different large union of vertical exceptions cannot be discarded without accounting for that union. These are exact deterministic restriction results for specified graphs, not a forcing theorem for generic cubic collisions.

**On the actual resultant plane.** The same axis criterion applies to any supplied \(F_*(H,R)\) with \(F_*(0,R)=bR^j\ne0\): substitute \(R=(h^4+3k^2-4h\ell)/12\), clear fixed-degree denominators, and the new boundary is a nonzero monomial in k. At each h where \(F_*(h,R)\) is not identically zero, its substitution is not identically zero as a polynomial in k. Thus one pays O(M^η) per genuine forecast, including a rational graph \(R/h=Q(h)/P(h)\) with \(P(0)P(h)\ne0\), not merely equality of R or a narrow band in h. This exact statement also works after depressing a fixed general cubic: replace ℓ in the identity and its mod-h congruences by the actual depressed score d minus κh; all terms added are multiples of h, and d≠0 still supplies the nonzero divisor.

There is a density-dependent cut for every affine resultant graph \(R=\alpha h+\beta\) with arbitrary polynomial-height rational coefficients, including \(\beta\ne0\) where the previous monomial test is unavailable. After substitution the projected plane curve is
\[
        3k^2=-h^4+4(\ell+3\alpha)h+12\beta.
\]
Over \(\mathbb C\) the polynomial on the right can be an exact square only if both lower terms vanish: comparison of the degree-three and degree-two coefficients forces zero linear and constant coefficients in a possible quadratic square root. In that exceptional case the equation has no real points with h≠0. Otherwise it is absolutely irreducible of degree four, so the uniform Bombieri–Pila affine bound in the square of side O(M²) gives O(M^{1/2+η}) pairs (h,k), and divisor recovery pays each actual block. Thus a single affine alignment supplied by the first block, such as \(R'-R=s(h'-h)\) with a known rational s, reaches O(M^η n^5) for \(n\ge\sqrt M\), whether or not the resultants are close. A genuinely through-origin graph has the stronger earlier subpower bound at all densities. No theorem that the unmarked pairs share affine alignment has been made.
