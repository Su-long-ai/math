# The dual native axes have smooth cubic fibres and transverse true pair secants

This is a genuinely **cubic-specific** cut on the [same dual growing native stock](support-two-growing-native-off-diagonal.md), not a statement about the abstract Sidon model or an additional source. On either native axis, the two real binary pairs being compared reduce to a smooth \(f(X)+f(Y)=S\) cubic at almost all of its selected factors, and both genuine raw endpoint separations and their ordinary raw-sum difference are units there. Here and below “almost all” means an arbitrarily prescribed fixed fraction of exceptions, outside power-small original mass, not a rate uniform as that fraction varies with \(n\). This does not pay all vertical folds or prove the unrestricted scalar theorem.

## 1. Cold same-sign binary sums with a fixed nonlinear test are globally payable

Use the actual affine-hereditary indicator maximizer \(A\), \(T=K n^{5+\kappa_0}\), \(E_8(B)\le K|B|^{5+\kappa_0}\) for \(B\subset A\). Fix a nonzero polynomial \(P(S)\) of bounded degree, of fixed integral coefficients (the proof also permits coefficients of polynomial height if fixed for the whole original corpus and if the tested large characteristics do not annihilate the whole reduction). Let \(m\) run over actual squarefree subproducts of either of the two growing banks, requiring \(m\ge n^\sigma\) for fixed \(\sigma>0\). Exclude any fixed bad characteristics, and take \(\gamma_i<1\) as is harmless. There are \(n^{1+\max\gamma_i+o(1)}<n^2\) total allowed moduli.

Call a residue cell of the original score \(f(A)\) cold if it has size at most \(n^{1-\sigma_0}\), for fixed \(\sigma_0>0\). A true ordered binary pair is eligible for \(m\) when both endpoints belong to real cold cells and its exact score sum \(S=f(x)+f(y)\) satisfies \(P(S)\equiv0\bmod m\). We count only distinct roots. Each nonzero \(P(S)\) attaches only divisor-many \(m\). For \(P(S)=0\) there are at most \(\deg P\) exact values of \(S\), with divisor-many actual pairs at each by the positive-tail binary sum bound. Even retaining these finite exceptional sums in the amplitude estimates costs \(L\) pairs per modulus; since there are fewer than \(n^2\) moduli it is harmless. Thus the sum over \(m\) of genuine eligible pair counts is at most \(L n^2\), with \(L=n^{o(1)}\). This avoids treating \(P(S)=0\) as an integer to which divisor bounds apply.

For a fixed \(m\) write its allowed residues as \(z\in Z_m\), \(P(z)\equiv0\bmod m\). CRT gives \(|Z_m|\le(\deg P)^{\omega(m)}=L\). For each \(z\), the corresponding actual pairs are between endpoint score cells \(c\) and \(z-c\). Use a random two-colour partition of the actual roots (one common partition works for all cells) and temporarily keep first endpoint colour 0 and second colour 1. Every distinct ordered pair keeps probability \(1/4\), so the true polynomial is four times the expectation of the partitioned one. This gives complete positive coefficient products of score cells without a diagonal subtraction or hidden singleton cost. Put \(u_c=(n_{c,0}n_{z-c,1})^{1/2}\) for the actual retained cells. Then \(\sum_c u_c\le n\), \(\sum_c u_c^2\) is at most the actual relevant distinct-pair count \(w_{m,z}\), and \(\max_c u_c\le n^{1-\sigma_0}\). By hereditary Hölder on the two cell factors and elementary interpolation, the fourth power of the \(L^4\) norm of the partitioned pair polynomial is at most
\[
 K\left(\sum_c u_c^{(5+\kappa_0)/4}\right)^4
 \le K(\max_c u_c)^{\kappa_0}(\sum_c u_c)^3\sum_c u_c^2
 \le K n^{3+\kappa_0-\sigma_0\kappa_0}w_{m,z}.
\]
Average the partition by Minkowski/Jensen and combine the \(L\) possible \(z\)'s by the \(\ell^4\) inequality. If \(G_m\) is the actual eligible binary-sum polynomial, then \(\sum_m\|G_m\|_4^4\le L T n^{-\sigma_0\kappa_0}\).

Now mark any original private scalar octet with two disjoint binary pairs, one on the positive and one on the negative side of the true equality, having sums \(S,S'\), actual nonzero difference \(l=S-S'\), and \(S\equiv S'\bmod m,\ P(S)\equiv0\bmod m\) at one allowed \(m\). Require the four original endpoints cold at that \(m\). The coefficient of \(G_m\overline G_m\) at \(l\) counts these actual pairs (as well as harmless extra pairs), and \(l\ne0\) attaches only divisor-many \(m\) because the congruence implies \(m\mid l\). Divisor-Cauchy, Parseval and Cauchy with the remaining four actual scalar roles show that their total original octuple mass is at most
\[
                        L T n^{-\sigma_0\kappa_0/2}.          \tag{1}
\]
The remaining four slots carry their original signs; the needed \(L^2\) norm is always \(T^{1/2}\) by absolute values. No claim about a zero \(l\) leg is needed. This is distinct from the known paired-difference pruning: the marked score forms in (1) are **same-sign actual binary sums** and the modulus attaches by a fixed nonlinear polynomial. Both original paired differences and (1) operate on unrenormalized actual octuples.

## 2. Application at the two actual axes, all four curves

In generating the dual \(U,V\) stock, impose also the original [all-subproduct cold-root masks](https://github.com/Su-long-ai/math/blob/68279cb55665e60879502162d3ed3d88c5bb05e7/notes/support-growing-small-prime-native-product.md) independently in the two actual banks. For each fixed true root this is a \(1-o(1)\) eligibility condition jointly with the binary-sum and individual root masks of that proof, so its early Jensen generation and projection budgets are unchanged. Thus for each medium subproduct \(m\) of either actual bank, every eligible true root's full \(A\)-score bucket has size \(L(1+n/m)\). For any fixed fraction of that bank's factors this is genuinely cold as required in (1). One can also insist that all actual \(f'(x)\) are units at every selected prime, exactly as in the original rootwise marked-mask proof, removing the finitely many actual critical roots first.

Write the four physical scores as \(S+t,S,S'+t,S'\), as before, with \(t,d=S-S'\) nonzero. At \(q\mid U\) compare each real positive pair with the real negative pair within its own physical row; their score difference is the true \(t\). At \(q\mid V\) compare the corresponding real physical pairs across the two rows; their score difference is the true \(d\) (up to the fixed orientation). These signs correspond to the original eight-slot equation. Both comparisons are of the precise type of (1).

For \(f(X)=X^3+\kappa X\), the plane cubic \(f(X)+f(Y)=s\) is geometrically nonsingular in characteristic \(q>3\) provided
\[
                 s(27s^2+16\kappa^3)\ne0\bmod q.
\]
At infinity the two leading coordinate derivatives cannot vanish together at a projective point. Affinely a common critical point has \(X^2=Y^2=-\kappa/3\). If \(Y=-X\) its value is \(s=0\); if \(Y=X\), then \(s=4\kappa X/3\) and \(27s^2+16\kappa^3=0\). This is a sufficient test for smoothness over the algebraic closure, not just at rational points (in the pure case it simply excludes \(s=0\)). Apply (1) with \(P(S)=S(27S^2+16\kappa^3)\). If any one of the selected physical score comparisons has exceptional values at a fixed positive fraction of its actual \(U\) or \(V\) factors, their product is an allowed medium cold modulus in (1), with the true nonzero level \(t\) or \(d\) as its exact attachment. A physical octuple attaches only \(n^{o(1)}\) dual bank labels because both levels are truly nonzero. Hence the exceptional part of the genuine native stock is power-small even after the actual marked weighting. Outside it all four indicated score curves are nonsingular at all but the chosen small fraction of each bank's factors. No random independence of native score discriminants is being asserted.

## 3. Genuine raw-sum and raw-coordinate secants

At any one of these good factors, let \((x,y),(a,b)\) be the actual matched head-tail binary pairs, with equal cubic sum \(s\ne0\bmod q\). If \(x+y=a+b=h\bmod q\), then \(h\ne0\) because the actual depressed cubic is odd. The identity
\[
                  f(x)+f(y)=h^3+\kappa h-3hxy
\]
then gives \(xy=ab\bmod q\). Thus the two unordered pairs agree. The actual raw head/tail interval split forces the **ordered physical** aliases \(x\equiv a,\ y\equiv b\). Also if only one of the root **score** residues agrees in corresponding slots, the other agrees from the actual equal score sum. A single corresponding raw-root alias of course implies this same score conclusion. In all these cases the two disjoint opposite-sign actual crossing score differences have that prime divisor. Choose any medium product of the offending factors; the original [hereditary common-divisor pruning](https://github.com/Su-long-ai/math/blob/main/notes/hereditary-scalar-gcd-pruning.md) applies with the same all-subproduct cold-root masks, and the attachment level is exactly \(t\) or \(d\). Thus at all but the chosen small fraction of actual factors, every native compared pair has both genuine raw coordinate differences, their raw-sum difference, and the two score coordinate differences units. These are actual simultaneous secants between different affine points of the same smooth cubic, transverse to the zero raw-sum relative direction. This concerns the physical matching dictated by each native axis. It does not remove other vertical folds, a slope-one translation fold, or arbitrary non-corresponding aliases.

This cut is compatible with the dual phase lower. Its bad material is at most \(T n^{-c_2}\) for some fixed \(c_2>0\) once the allowed fractional threshold is fixed in advance. Choose the old probe exponent \(\rho\) sufficiently small after this saving if removing bad physical tuples from the final signed sum; the original amplitudes are \(n^{o(1)}\), and the genuine unsigned dual supply itself is \(Tn^{-o(1)}\). No desired upper is inferred from these smooth charts; one still needs a same-source arithmetic or incidence estimate on the actual two-axis marks.

## 4. A uniform true third intersection at inert live factors

The genuine prime menus may be taken in the fixed class \(q\equiv11\bmod12\) (and split across the same disjoint annuli). In particular they are inert in the cube roots of unity, so \(d_1^3+d_2^3=0\bmod q\) implies \(d_1+d_2=0\bmod q\). The transverse true raw sum above therefore makes the cubic leading coefficient a unit at all the retained inert factors.

For actual matched pairs \(A=(a_1,a_2)\), \(B=A+(d_1,d_2)\), with true signed score difference \(\ell=S_B-S_A\), set
\[
 c_3=d_1^3+d_2^3,\qquad
 c_2=3(a_1d_1^2+a_2d_2^2),\qquad
 z_*=-1-c_2/c_3,\qquad W=A+z_*(d_1,d_2).
\]
The actual \(c_3\) is nonzero whenever this chart occurs at a retained factor. An exact rational identity is
\[
     f(W_1)+f(W_2)=S_A+z_*\ell .
\]
Indeed the exact polynomial of the score along the actual line, minus \(S_A\), is
\(z(z-1)(c_3z+c_3+c_2)+z\ell\).
Thus at every retained native factor this **same rational** \(W\) reduces to the Vieta third intersection with the smooth score cubic. If the line is tangent at an endpoint modulo a particular prime, this statement counts multiplicity; no distinct third point is silently asserted. The rational point is unaffected by reversing the two real endpoints, because that changes \(z_*\) to \(1-z_*\). It is not an additional physical root pair in \(A^2\): on the real positive tail \(c_2>0\) and \(c_2+3c_3>0\), hence \(z_*<-1\) or \(z_*>2\). The exact score discrepancy \(z_*\ell\) carries the old native divisor at its unit factors, not a newly supplied independent prime name. This gives one consistent arithmetic line-section receiver on each of the four true comparisons without freezing a residue secant or a separate field extension.

[Exact finite check](../experiments/check_support_dual_native_cubic_secant_chart.js) verifies the discriminant test and raw-sum uniqueness over multiple genuine fields and both pure and nonpure cubics. The asymptotic paired-cold pruning is by (1), not numerical extrapolation.
