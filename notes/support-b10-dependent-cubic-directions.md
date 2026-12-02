# Pay the dependent cubic directions of the true B10 double-line lift

This removes the entire dependent leading-cubeclass case of the [two literal lower lines](support-b10-fan-two-line-degree-nine-lift.md), at arbitrary fan size, in the original positive \(U\)-budget. The arithmetic count actually applies to every private B10 pair satisfying the direction-class condition, even without detecting a line. It does not pay the geometrically possible independent classes or force class dependence.

## 1. An unconditional subpower menu of primitive directions for a fixed cube class

For \(H\ge2\), let \(m\le H^C\) be a positive cube-free integer, with fixed \(C\). Uniformly in \(m\) there are \(O_{C,\epsilon}(H^\epsilon)\) integer pairs
\[
 \gcd(a,b)=1,\quad |a|,|b|\le H,\quad
 a^3-b^3=m w^3\ne0,\quad w\in\mathbb Z.
\]
No additional squareclass of \(ab\) is needed. Signs of the leading coefficient are allowed, since \(-1\) is a rational cube. There are two orientations of each projective direction. Write
\[
 E_m:\quad y^2=x^3-432m^2,\qquad
 x=\frac{12mw}{a-b},\quad y=\frac{36m(a+b)}{a-b}.
\]
The equation is exact, and the rational inverse gives
\[
 \frac a w=\frac{36m+y}{6x},\qquad
 \frac b w=\frac{y-36m}{6x}.
\]
Clear denominators, use \(\gcd(a,b)=1\), and get at most two ordered primitive pairs per rational point. Coordinates on \(E_m\) have ordinary logarithmic height \(O_C(\log H)\); indeed \(|w|\ll H\) and \(m\le H^C\).

**Rank bound uniform in the twist.** Over the fixed field \(K=\mathbb Q(\zeta_3)\), there is a CM automorphism \(\iota(x,y)=(\zeta_3 x,y)\). The degree-three isogeny \(\lambda=1-\iota\) has kernel \(O,(0,\pm12m\sqrt{-3})\), hence a \(K\)-rational kernel identified with \(\mu_3\). Also \(\lambda^2=-3\iota\). Its Kummer map embeds \(E_m(K)/\lambda E_m(K)\) in \(K^\times/K^{\times3}\), with classes unramified outside \(S\), the primes over \(6m\): off \(S\) both the curve and the prime-to-residue-characteristic isogeny have good reduction, the isogeny is finite étale on the abelian scheme, and inverse images of integral local points give unramified classes. The ring of Eisenstein integers is norm-Euclidean, so the class group is trivial; this unramified Kummer subgroup consists of \(S\)-unit classes, of size at most \(3^{1+|S|}\). Thus
\[
 3^{\operatorname{rank}E_m(\mathbb Q)}
 \le |E_m(K)/3E_m(K)|
 \le |E_m(K)/\lambda E_m(K)|^2\le 3^{2(1+|S|)}.
\]
The middle inequality follows since \(\lambda^2\) is multiplication by three up to an automorphism and \(\lambda E_m(K)/\lambda^2 E_m(K)\) is a quotient of the first \(\lambda\) cokernel. This is an elementary uniform rank majorant, not a bounded-rank assertion. For the CM-isogeny Kummer setting see also [Jha, Majumdar and Shingavekar, *Rank distribution in cubic twist families of elliptic curves*](https://arxiv.org/abs/2403.18034). In particular \(r_m\ll 1+\omega(m)\).

**Canonical heights.** Set \(b=-432m^2/u^6\), with \(u\mid6\) chosen so that \(b\) is sixth-power free. Only the fixed primes 2 and 3 can require removing a sixth power, and \(|b|\asymp m^2\). Rescaling to \(y^2=x^3+b\) preserves canonical height. Theorems 1.2 and 1.3 of [Voutier–Yabuta, *Lang's conjecture and sharp height estimates for the elliptic curves \(y^2=x^3+b\)*](https://arxiv.org/pdf/1305.6560) give
\[
 \hat h(P)\gg \log(2m)\quad(P\ \text{nontorsion}),\qquad
 \hat h(P)\ll_C \log H
\]
for the points being counted. For the lower bound, at \(p>3\) the only nonzero valuations of the cube-free twist coefficient \(b\) are 2 and 4, giving Tamagawa index 1 or 3 (types IV and IV*); parts (a),(c) of Theorem 1.2 therefore suffice, or use the general sixth-power-free positive-multiple lower bound cited in its introduction. Its additive constant is harmless for large \(m\); handle the finitely many small \(m\)'s by the positive minimum on each fixed Mordell–Weil lattice. The finite torsion factor is uniformly bounded (also explicitly classified in §6 of that paper). The earlier [Jędrzejak, Proposition 1 and Corollary 1](https://archive.austms.org.au/Publ/Bulletin/V72P2/pdf/722-5007-Jedrzejak.pdf) treats exactly the same cubic twist family.

**Uniform packing.** Use the Euclidean norm \(\sqrt{\hat h}\) on the free Mordell–Weil lattice. With \(L=\log(2H)\), \(s=\log(2m)\), all points lie in a ball of radius \(O_C(\sqrt L)\), and distinct lattice points are separated by \(\gg\sqrt s\). Disjoint balls of half this separation give at most \((1+C'\sqrt{L/s})^{r_m}\) points, times the bounded torsion factor. The primorial bound gives \(r_m\ll 1+s/\log(2+s)\). For \(s\le\sqrt L\) the logarithm of the packing bound is \(O_C(\sqrt L\log L)\); for \(\sqrt L<s\ll_C L\) it is \(O_C(L/\log L)\), using \(s(1+\max(0,\log(L/s)))\ll_C L\). Both are \(o(L)\) uniformly. This proves the stated count for any fixed positive \(\epsilon\), without assuming a rank conjecture or a uniform Faltings theorem.

## 2. Decode the actual target block from its leading class

In a private nonzero B10 return, expose the true third chord giving \(d\ne0\) and the other whole lower block, with the same \(d\). This leaves at most \(E_6\) exposures [as in the original ten-root budget](support-moving-ten-root-return-and-polarization-dispersion.md). For a lower block let its ordered row change be
\[
 (x-x',y-y')=(a\Delta,b\Delta),\qquad \gcd(a,b)=1.
\]
Choose either consistent orientation. Here \(a,b,\Delta\) are nonzero on the actual private branch. In a literal line cell it is precisely the primitive physical direction; in any pair of distinct points it can still be defined, with no assertion of many rows on that line. Its cubic leading class is \(A=[a^3-b^3]\in\mathbb Q^\times/\mathbb Q^{\times3}\) when \(a\ne b\). A direction with \(a=b\) gives exactly the already paid [single constant-internal-gap block](support-b10-fricke-reduced-denominator.md). With both nonzero directions and both cubic axes, neither leading class is trivial by exponent-three Fermat.

If the two leading classes are dependent, the unexposed class is one of the two nontrivial members of the subgroup generated by the known other class: \(A_{\rm other}\) or \(A_{\rm other}^2\). Their integer positive cube-free representatives have polynomial height. By §1 there are subpower many hidden primitive directions. Also \(\Delta\mid d\) by the actual identity
\[
 d=f(x)-f(x')+f(y')-f(y),
\]
so subpower many shifts. Knowing these gives the two *literal ordered switched gaps* \(g_1=a\Delta,\ g_2=-b\Delta\); use the [fixed gap center norm](support-b10-fricke-reduced-denominator.md) to recover all actual centers at divisor cost whenever its exact \(N\ne0\). This step does **not** need to infer the physical squareclass \(D\) from density; the known gaps already give it. The terminal \(N=0\) is the existing whole B10 \(O(n^{4+o(1)})\) budget, not a norm count at zero. The result is
\[
 B_{10}^{\rm dep}\ll M^{o(1)}(E_6+n^4).
\]
More generally any actual menu of \(J\) cube classes chosen **after the same exposure and before the target data** gives \(M^{o(1)}(J E_6+n^4)\). Thus the original \(U\)-companion reconstruction pays the dependent case at relative cost \(n^{-1/2-\delta/2+o(1)}+n^{-\delta+o(1)}\) in \(U E_8\) when \(E_8\ge n^{5+\delta}\), even with just one such private companion. A simultaneous line-cell extraction or a positive denominator condition is not needed for this counting implication.

## 3. Exactly the reducible arithmetic horizon, not necessarily a reducible affine curve

For a smooth \(3+3\) joint degree-nine curve with leading coefficients \(A_1,A_2\) before taking classes, its nine distinct smooth geometric points at infinity have coordinates
\[
 [T_1:T_2:Z:0],\qquad A_i T_i^3=\varepsilon Z^3,\quad Z\ne0.
\]
They are simple since the two derivatives in \(T_i\) are nonzero there. Passing from \(\mathbb Q^\times/\mathbb Q^{\times3}\) to \(K^\times/K^{\times3}\) is injective by the norm of this degree-two extension. The Kummer translations over \(K\) act on these nine points with rank two when the classes are independent, so there is **one** orbit. In the dependent case their Kummer rank is one. The three orbits over \(K\) are indexed by the proportionality relation value \(1,\zeta_3,\zeta_3^2\), after using real cube roots to choose the rational normalization; conjugation fixes the first value and exchanges the latter two. Thus there are **two** orbits over \(\mathbb Q\), of sizes three and six. This horizon alternative alone does not assert an affine component or a uniform Runge count. The arithmetic budget in §2 already pays the whole dependent case, including the genuinely irreducible affine curve and all sizes of the true companion set.

The independent leading classes remain live. For a finite true independent example, the original marked 34-root non-pure witness yields \((16,5),(11,-14)\) and coefficients \(3971=11\cdot19^2\), \(4075=5^2\cdot163\); the two prime-support vectors are independent. This finite test is not an excess family. A separate raw pure-cube ten-root witness with \((12,-1),(10,-9)\) realizes the dependent class \(1729\), using two genuinely different projections and one nonzero score on the same literal roots.

[Exact regression](../experiments/check_support_b10_dependent_cube_directions.js) covers both real witnesses, the inverse map to primitive directions (including negative leading signs and torsion-compatible small classes), and the exact center and shift decoder.
