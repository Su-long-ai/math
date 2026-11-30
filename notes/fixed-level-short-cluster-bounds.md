# Pointwise nonzero cubic levels in short clusters and at repeated weights

Let \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\ge 1\), \(x_i\in A\), \(\epsilon=(+,+,-,-)\), and
\[
 d=\sum_i\epsilon_i x_i^3\ne0,\qquad z_i=\epsilon_i x_i.
\]
All bounds below count ordered *actual* four-root blocks at that one fixed \(d\). Assume no opposite-side repetition. Rows with a repetition already cost \(O_\eta(M^\eta n)\) at fixed \(d\): for opposite-side repetition choose the repeated root and factor a nonzero two-cube difference; for same-side repetition choose the repeated root and factor the positive other pair's cubic sum. The latter also fixes the pair product after fixing its nonzero sum. In particular, all signed pair sums in the stated nondegenerate class are nonzero. The unresolved goal is \(O_\eta(M^\eta n)\) without any of the stated cluster, linear-label or modular assumptions.

## 1. Any nonzero repeated weight in the signed linear label

For every fixed height exponent \(B\), let \(\alpha,\beta,\gamma\) be any nonzero integers of height \(\le M^B\). After a permutation of the four signed slots, prescribe
\[
 \alpha(z_1+z_2)+\beta z_3+\gamma z_4=Q.
\]
There are uniformly \(O_{B,\eta}(M^\eta n)\) such blocks at level \(d\). This extends the [all-equal case](adaptive-resultant-labels.md#3-divisor-families-in-the-ordinary-defect); the repeated slots need not have opposite original signs.

Put \(U=z_1+z_2\ne0\). Expose \(z_3=a\) from its actual signed copy of \(A\). The pair of equations gives
\[
 U\mid d-a^3-z_4^3,\qquad \gamma z_4\equiv Q-\beta a\pmod U,
 \qquad
 U\mid E(a):=\gamma^3(d-a^3)-(Q-\beta a)^3.
\]
No modular inverse is needed. The polynomial \(E\) is nonzero: if \(\beta\ne\gamma\) its cubic coefficient is nonzero; if \(\beta=\gamma,\ Q\ne0\) its quadratic coefficient is nonzero; and if \(\beta=\gamma,\ Q=0\) it equals \(\gamma^3 d\ne0\). For every \(a\) with \(E(a)\ne0\), the divisor bound lists the signed \(U\), the weighted equation then gives \(z_4\), and the (nonzero) sum and cubic sum of the remaining pair determine its product and hence its roots up to order. At each of the at most three exceptional \(a\), choose the actual \(z_4\) in at most \(n\) ways and complete the pair by the same sum/product identity. Values \(Q\) admitting a solution have polynomial height automatically.

The same repeated-weight proof works for the odd cubic \(f(z)=z^3+kz\) at a nonzero \(f\)-level, in positive underlying coordinates, with
\[
 E(a)=\gamma^3(d-f(a))-(Q-\beta a)^3-k\gamma^2(Q-\beta a)
\]
and the same leading coefficients or nonzero constant. The cluster and line claims below are stated for pure cubes.

## 2. Commensurate real clusters

Fix integer \(G\asymp M\), \(1\le L\le G\), and a bounded set of distinct bounded positive integers serving as center multipliers. A cluster is \(|x-Gr|\le L\). Fix a role assignment \(x_i=Gr_i+t_i\) with \(|t_i|\le L\) to these clusters. A union over all role assignments costs only a bounded factor. Put \(C_j=\sum_i\epsilon_i r_i^{3-j} t_i^j\) for \(j=0,1,2,3\). Then
\[
 d=G^3 C_0+3G^2 C_1+3G C_2+C_3.
\]
Consequently \(C_1\) has \(O(J_1)\) possibilities, and for each \(C_1\), \(C_2\) has \(O(J_2)\) possibilities, where
\[
 J_1=1+L^2/G,\qquad J_2=1+L^3/G.
\]
Indeed the residual terms after \(C_1\) have size \(O(GL^2)\), and after \(C_2\) have size \(O(L^3)\). Crucially \(C_1\) gives a *weighted* physical sum
\[
 \sum_i r_i^2 z_i=G C_0+C_1,
\]
not a fixed ordinary defect.

**At most three clusters in the block.** Some \(r_i^2\) repeats, so section 1 yields \(O_\eta(M^\eta J_1n)\). In particular this is target-size \(O_\eta(M^\eta n)\) for \(L\ll\sqrt G\). The two slots in the same cluster can have the same original sign, so the entire sector need not have any short crossing chord.

**Four distinct clusters.** Two different bounds hold:
\[
 O_\eta\left(M^\eta
 \min\left\{J_1 n L^{1/3},\ n+J_1J_2\min(n,L^{1/2})\right\}\right).
 \tag{1}
\]
For \(n\asymp L\asymp\sqrt G\) the first gives \(O_\eta(M^\eta n^{4/3})\). If \(n\asymp L\ll G^{2/5}\) the second is \(O_\eta(M^\eta n)\). The two bounds use different information:

* **One actual pin and \(C_1\).** Expose one actual root. The other three signed roots have one fixed linear sum with weights \(s_i=r_i^2\) and one fixed cube sum. Eliminating one variable gives a plane cubic in two actual signed offsets, with side \(O(L)\). Its degree-three homogeneous binary part is the restriction of \(\sum_{i=1}^3 Y_i^3\) to \(\sum s_iY_i=0\). It is squarefree over \(\mathbb C\): a multiple projective root would make the two gradients proportional and give \(Y_i=t\sigma_i r_i\) with common \(t\ne0\), \(\sigma_i\in\{-1,1\}\), and \(\sum_i\sigma_i r_i^3=0\). The latter contradicts [Fermat's theorem for exponent three](https://leanprover-community.github.io/mathlib4_docs/Mathlib/NumberTheory/FLT/Three.html) for positive nonzero \(r_i\). Also this binary cubic has **no rational projective root**: such a triple of rational slopes must have one zero by the same theorem, with the other two opposite; distinct weights make the linear homogeneous equation impossible. Thus the binary cubic is irreducible over \(\mathbb Q\), and the plane cubic itself is irreducible over \(\mathbb Q\) by looking at the top parts of any factorization. If it is geometrically reducible, its three geometric components are conjugate lines; each rational point on one is also on a conjugate, so there are only \(O(1)\) such points. If it is absolutely irreducible, [Bombieri–Pila, Theorem 5](https://people.maths.ox.ac.uk/pila/Ovals.pdf) gives \(O_\eta(L^{1/3+\eta})\) integer pairs uniformly in the coefficients. This argument has the same top-form mechanism as the [weighted signed triple bound](weighted-signed-triple-predictors.md#counting-a-signed-triple-at-fixed-weighted-ordinary-sum), but exploits the actual small boxes instead of ambient length \(M\). Alternatively, the squarefree top alone makes any rational absolutely irreducible conic component an instance of the [uniform binary norm bound](pair-sum-norm-bands.md#why-the-norm-estimate-is-uniform), after completing squares: its quadratic top has nonzero discriminant and the completed norm is nonzero (otherwise the conic splits geometrically). For this alternative, a conic with at least five actual integer points has coefficients of polynomial height by solving the five-point linear system, which has a one-dimensional kernel by Bézout. A rational line through the pinned slice could only move two signed coordinates with opposite slopes, by Fermat; the quadratic coefficient of the original cube equation would force their offsets opposite, hence exact cancellation. This is forbidden at nondegenerate points even without the distinct-weight assumption.

* **Simultaneously fix \(C_1,C_2\), with no pin.** In the \(C_1\)-hyperplane the \(C_2\) polynomial remains of degree two: its homogeneous quadratic is a restriction of the nonsingular rank-four diagonal form \(\sum\epsilon_i r_i t_i^2\) to codimension one, hence has rank at least two there. The projective cubic level \(\sum_i\epsilon_i X_i^3=dW^3\) is smooth for pure cubes and \(d\ne0\); it contains no projective plane. Indeed along such a plane the two normal partial derivatives are ternary quadratics with a common projective zero over \(\mathbb C\), and the other partial derivatives already vanish, contradicting smoothness. Hence its hyperplane cubic section is geometrically integral: if a cubic surface in that projective 3-space split or had a repeated factor, it would contain a plane. Therefore no component of the quadratic surface can be contained in that cubic section. The affine slice has dimension at most one and total degree at most six by Bézout. For every nonlinear geometric curve component, some projection to two original coordinates has nonlinear plane image: choose one nonconstant coordinate, and if every pair with it had a linear image every other coordinate would be affine in that one, forcing a line. The image has degree at most six and fibres of size at most six, by linear projection and Bézout with the first coordinate hyperplane. The image may instead be handled by bounded conjugate intersections if it is not defined over \(\mathbb Q\). Thus the same Bombieri–Pila theorem bounds nonlinear components by \(O_\eta(L^{1/2+\eta})\) actual integer points per slice, also trivially \(O(n)\) by fixing one nonconstant coordinate to its actual set. A geometric line not defined over \(\mathbb Q\) has at most one rational point. All rational line components across **every** slice together cost \(O_\eta(M^\eta n)\) by [the uniform pure-cube fixed-level line count](affine-line-cubic-fibre-cut.md#4-pointwise-meta-n-for-the-entire-pure-cube-line-stratum-at-nonzero-level), not \(n\) per slice. That result includes lines with varying ordinary defect; fixed \(C_1\) does not by itself require a fixed ordinary defect on a line.

### Improving the unpinned bound by the six points at infinity

Suppose the four role multipliers are distinct. Put \(\omega_i=\epsilon_i r_i^3\), so \(C_0=\sum_i\omega_i\). There is no proper nonempty subset of the \(\omega_i\) with sum zero: one term is nonzero, two distinct positive magnitudes cannot cancel, and three nonzero terms cannot cancel by Fermat exponent three. After homogenizing the two-label slice and putting \(t_i=r_i Y_i\) at infinity, its infinity equations are \(\sum_i\omega_i Y_i^j=0\), \(j=1,2,3\).

* If \(C_0\ne0\), the infinity scheme consists of six simple points. Indeed, failure of transversality would mean a nontrivial linear combination of the gradients is zero. Since every \(\omega_i\ne0\), all \(Y_i\) would be roots of one nonzero polynomial of degree at most two. If there is only one nonzero value, its index set has \(\omega\)-sum zero by the first moment. If there are two distinct nonzero values \(u,v\), the first two moments have determinant \(uv(v-u)\ne0\), so both groups have sum zero. This is impossible since neither a proper subset nor the whole set has zero sum. Thus the common projective points are transverse, and Bézout gives six of them. Every conic component meets infinity in two distinct points: its infinity intersection scheme is a closed subscheme of the reduced six-point scheme. For a rational conic use an integral planar projection of rank two on its two-dimensional affine span (a suitable pair of coordinate linear forms suffices). The resulting affine isomorphism on that span preserves both points at infinity, so the conic has squarefree quadratic top and the earlier binary-norm argument applies. In this case \(L^{1/2}\) in the unpinned bound can be replaced by \(L^{1/3}\), using Bombieri–Pila on degrees at least three. This reaches target size up to \(L\ll G^{3/7}\) when \(L\asymp n\).
* If instead \(C_0=0\), include the zeroth moment. Vandermonde on the distinct values of \(Y_i\) now makes each group's \(\omega\)-sum zero. The only possibility is the single group of all four, so the infinity support is the one projective point \(Y_1=Y_2=Y_3=Y_4\) (not a reduced six-point scheme). The preceding nonparabolic conclusion cannot be inferred here.

There is a stronger template-dependent implication. If the six simple points form one Galois orbit, a geometric component defined over \(\mathbb Q\) must contain all six by invariance: each affine curve component meets infinity, and its degree is the degree of its intersection with the infinity hyperplane. Consequently either all actual points lie in bounded intersections of conjugate geometric components, or the curve has a geometrically integral degree-six component. For the latter, project using two bounded integer linear forms in the offsets. Choose them so the images of the six distinct directions at infinity are nonzero and pairwise distinct. The finitely many forbidden choices are zeros of nonzero bounded-degree polynomials in the coefficients (preserving each direction and each pair), so coefficients from a fixed finite grid suffice. The plane image then has degree **exactly six**: its infinity line contains the six distinct images, while linear projection cannot increase degree. Fibres are bounded, and these integer linear coordinates still lie in an \(O(L)\) square. Bombieri–Pila yields \(O_\eta(L^{1/6+\eta})\) per slice. Thus on such a template the unpinned bound is
\[
 O_\eta\bigl(M^\eta[n+J_1J_2\min(n,L^{1/6})]\bigr).
\]
It reaches the target when \(L\asymp n\ll G^{6/13}\), and gives \(O_\eta(M^\eta n^{7/6})\) at \(L\asymp n\asymp\sqrt G\). No irreducibility of affine slices was assumed.

One explicit template is \(r=(1,3,4,5)\) in sign order \(+,+,-,-\). In the patch \(Y_3=1\), set \(Y_1=a,\ Y_2=b,\ Y_4=(a+27b-64)/125\). Eliminating \(b\) from the second and third moments gives, up to nonzero scalar, the resultant
\[
 291679a^6+1154688a^5-2582016a^4-148450048a^3
 +395829504a^2+248583168a-6711745536.
\]
The leading coefficients in \(b\) used for the resultant are nonzero constants. Its monic reduction modulo 11 is \(P=a^6-5a^5+a^4+4a^3+5a^2+3a-4\). In \(\mathbb F_{11}[a]/(P)\), \(a^{11^6}=a\), and \(\gcd(P,a^{11^j}-a)=1\) for \(j=2,3\); the two powers reduce to \(a^5+3a^4+2a^3-4a^2-4a+4\) and \(-2a^5+a^4-a^3+5a^2-1\), respectively. These certify irreducibility. The six roots yield six different directions, hence exhaust the six-point scheme and give one orbit.

### Taxicab-center templates (\(C_0=0\)): the quotient quartic

The single point at infinity does not prevent a useful second slice bound. Work in the signed weights \(\omega_i\) above, now with \(\sum\omega_i=0\). Put \(U=t_4/r_4\), \(y_i=t_i/r_i-U\) (so \(y_4=0\)), and \(W_j=\sum_i\omega_i y_i^j\). For \(k=C_1\) we have
\[
 W_1=k,\qquad C_2=W_2+2kU,\qquad C_3=W_3+3UW_2+3kU^2 .
\]
The quotient plane \(W_1=k\) has two coordinates of size \(O(L)\) in a rational lattice with fixed denominators (clear the bounded \(r_i\)). On \(W_1=0,\ y_4=0\) the binary quadratic \(W_2\) is nonsingular: using \(y_1,y_2\) its determinant equals \(-\omega_1\omega_2\omega_4/\omega_3\). Also its two infinity directions have \(W_3\ne0\), since \(W_1=W_2=W_3=0\) would by the zeroth moment and Vandermonde make all four \(y_i\) equal, impossible in that projective plane with \(y_4=0\).

* For \(k=0\) and \(C_2\ne0\), \(W_2=C_2\) is a nonzero binary norm and costs divisor-many \(y\). Then \(C_3=W_3+3UC_2\) fixes \(U\). For \(k=C_2=0\), \(C_3=d\ne0\); on each of the two \(W_2=0\) lines of the quotient through its origin, \(W_3\) is a nonzero homogeneous cubic, yielding at most three \(y\) per line. The remaining translation \(U\) costs at most \(n\) by \(x_4=Gr_4+r_4 U\in A\). Thus the whole \(C_1=0\) part costs \(O_\eta(M^\eta(n+J_2))\), already the target at \(n\asymp L\asymp\sqrt G\).
* For each \(k\ne0\), solve \(U=(C_2-W_2)/(2k)\) and obtain a single plane quartic on \(W_1=k\):
\[
 W_2^2-\frac{4k}{3}W_3=C_2^2-\frac{4k}{3}C_3.
\]
Clearing fixed coordinate denominators gives a standard integer-point problem in an \(O(L)\) box, with at most one reconstruction per quotient point. For fixed \(k\), this constant-term pencil has at most one geometrically reducible value. Its leading quartic is \((L_1L_2)^2\) for independent complex linear forms \(L_1,L_2\), by nonsingularity of the quadratic top \(W_{2,2}\). The two infinity points are smooth: at \(W_{2,2}=0\) the cubic term of \(W_2^2\) vanishes, but the cubic top of \(W_3\) is nonzero by the preceding Vandermonde check, providing the nonzero homogenizing derivative. There is just one geometric branch at each infinity point, meeting the infinity line with multiplicity two. Every affine curve component meets infinity, so any factorization is into two conics, each with leading top the square of a different linear form. Scale their leading terms to \(L_1^2,L_2^2\). Comparing degree three uniquely determines their linear terms, since \(L_1^2\) times the space of linear forms and \(L_2^2\) times that space intersect trivially. Comparing degree two then uniquely determines their constants, since \(L_1^2,L_2^2\) are independent. The remaining coefficients yield either no factorization or one possible constant on the right. For fixed \(d,k\), \(C_3=d-3G^2k-3G C_2\), so at most two \(C_2\)'s give that exceptional value. Those conics cost \(O_\eta(L^{1/2+\eta})\) per slice by Bombieri–Pila or bounded conjugate intersections. All other slices are geometrically integral quartics and cost \(O_\eta(L^{1/4+\eta})\).

In particular, at \(n\asymp L\asymp\sqrt G\) this gives \(O_\eta(M^\eta n^{5/4})\) over the \(C_0=0\) template (including \(k=0\)); at \(n\asymp L\ll G^{4/9}\) it yields \(O_\eta(M^\eta n)\). The full bound here before specialization is \(O_\eta(M^\eta[n+J_2+J_1(L^{1/2}+J_2L^{1/4})])\). As everywhere in the note, only the marked real cluster sector is being counted.

## 3. Two short high-valued clusters without commensurability

Fix two integer centers \(X_1,X_2\asymp M\) and width \(1\le L\le M\). For roles in \(|x_i-X_j|\le L\), put \(h_j=\sum_{i\ {\rm in}\ j}\epsilon_i(x_i-X_j)\). Expanding cubes shows that \(3X_1^2h_1+3X_2^2h_2\) is known up to \(O(ML^2)\) after accounting for the center-cubes. Thus, after choosing either one of the local sums, there are \(O(1+L^2/M)\) options for the other. This is an approximate scalar relation with the stated interval size, not an assertion that the centers share a common divisor.

For \(2+2\) occupancy there are \(O(L(1+L^2/M))\) possible signed pair sums \((U,V)\), including the known center contributions. The remaining equation in signed pair differences \(Y,Z\) is
\[
 3(UY^2+VZ^2)=4d-U^3-V^3.
\]
A nonzero right-hand side costs divisor-many lifts by the uniform binary norm estimate. If it vanishes, \(U^3+V^3=4d\ne0\) determines divisor-many \((U,V)\) by factoring the nonzero \(U+V\), independent of the Taylor windows. For each such pair, exposing one actual root fixes one of \(Y,Z\), and the other has at most two possibilities. For \(3+1\) occupancy, expose the singleton in at most \(n\) ways, use the Taylor bound on the other local sum, and factor the nonzero product of pair sums of the remaining signed triple. Explicitly, \((u+v+w)^3-u^3-v^3-w^3=3(u+v)(u+w)(v+w)\), and each sum is nonzero in our class.

For \(4+0\) occupancy, \(h=\sum_i\epsilon_i x_i\) has \(O(1+L^2/M)\) choices by Taylor, and for fixed \(h\), \(q_*=\sum_i\epsilon_i x_i^2\) has \(O(1+L^3/M)\) choices from the next Taylor term. In fact \(q_*=2X_jh+\sum_i\epsilon_i(x_i-X_j)^2\). For fixed \((d,h,q_*)\) the nonzero resultant is fixed by
\[
 12R=h^4+3q_*^2-4hd,\qquad R=(x_1-x_3)(x_1-x_4)(x_2-x_3)(x_2-x_4).
\]
Its ordered signed factors determine the relative differences in divisor-many ways, leaving only a common translation. If \(h=q_*=0\), the identity forces \(R=0\), excluded. Otherwise the cubic scalar sum is a nonconstant polynomial in the translation (its quadratic and linear coefficients at the given point are \(3h,3q_*\)), so there are at most two translations for each relative shape. These three occupancy arguments show an \(O_\eta(M^\eta(n+L))\) bound for two arbitrary high-valued centers when \(L\ll\sqrt M\); in particular this is target-size when \(L\ll n\) as well. The repeated-weight result for commensurate centers did not need \(L\ll n\).

## 4. A long modular branch with repeated square ratios

Fix an integer \(m\ge\sqrt M\) of polynomial height, bounded nonzero integral weights \(b_i\) with at least two equal, and \((m,6d\prod_i b_i)=1\). Suppose the actual four roots satisfy
\[
 x_i^2\equiv U b_i\pmod m
\]
for an unspecified \(U\). It is automatically a unit: if \(p\mid U,m\), all four roots vanish modulo \(p\) and hence \(p\mid d\). At every \(l=p^e\Vert m\), choose \(\rho_1=1\), \(\rho_i=x_i/x_1\bmod l\); each of the three ratios for \(i\ne1\) is one of at most two square roots of \(b_i/b_1\). Then \(x_1^3 \sum_i\epsilon_i\rho_i^3\equiv d\bmod l\) gives at most three choices for \(x_1\bmod l\), since the sum is a unit on solutions and \(p\nmid 3\). Thus at most 24 selections determine all residues \(r_i=x_i\bmod l\) and \(U\bmod l\). Write \(x_i=r_i+l y_i\). The next digit is
\[
 d-\sum_i\epsilon_i r_i^3\equiv 3l U\sum_i\epsilon_i b_i y_i\pmod{l^2}.
\]
It gives one candidate residue of the *ordinary weighted* label \(\sum_i\epsilon_i b_i x_i\bmod l^2\) for each selection. CRT thus confines that integer label to at most \(24^{\omega(m)}\) classes at step \(m^2\); its range is \(O(M)\), so only \(O_\eta(M^\eta)\) values are possible. Section 1 gives \(O_\eta(M^\eta n)\) blocks at fixed \(d\). This is the four-root version of the [square-ratio predictor for triples](weighted-signed-triple-predictors.md#predicting-the-weighted-ordinary-sum-from-square-ratios). In the eight-point count it gives \(O_\eta(M^\eta n^5)\) for this marked sector whenever after exposing the actual other four roots there are divisor-many admissible choices of \((m,(b_i)_i)\); for example \(m\) may range over divisors of a nonzero polynomial-height integer calculated from those outer roots. It does not force the existence of such a long modulus or weights.

It is not a disguised short crossing-chord sector. In the [primitive transverse cubic family](primitive-transverse-cubic-line-witness.md), write \(X_{i,\pm}=250S_i t\pm H_i(t+2)\), with \(S=(2,16,9,15)\), \(H=(-68,164,-129,139)\). Re-split one actual block as \((X_{1,+},X_{1,-};X_{3,+},X_{4,+})\). Its complementary block oriented to the same scalar level includes both \(X_{2,+},X_{2,-}\), and their gap is \(328(t+2)\). At every prime \(p\mid t+2\) away from a fixed finite set, take \(m=p\), \(U=1\), and \(b=(1000^2,1000^2,4500^2,7500^2)\). These congruences hold since \(X_{i,\pm}\equiv-500S_i\bmod p\), and the block's level at \(t=-2\) is \(2(-1000)^3-(-4500)^3-(-7500)^3\ne0\), a fixed nonzero integer ensuring the unit-level condition outside its primes. For infinitely many \(p\), choose \(t\asymp p^{5/3}\) with \(t\equiv-2\bmod p\) and \(t\equiv3\bmod7\); the interval has length \(\gg p\). With \(M\) the largest of the eight positive roots, \(M\asymp t\) and \(p\asymp M^{3/5}>\sqrt M\) eventually. All relevant crossings are long since the eight leading slopes are distinct. The family certificate supplies its other genuine exclusions; no abundance of collisions in this modular branch is claimed.

Run the [deterministic exact regression](../experiments/fixed_level_short_cluster_checks.py) for the sextic resultant and finite-field certificate, the taxicab quotient identities, and an actual long modular witness.

## Limitation

Neither the commensurate real windows nor the long square-ratio pitch is inferred for a general sparse support. Four distinct critical-scale commensurate clusters are still above the linear target by the estimates here. The separate [fixed-level padding implication](fixed-level-padding.md) and [parametric grid audit](fixed-level-parametric-audit.md) explain why neither generality nor a superlinear sparse counterexample follows from the existing interval or polynomial-parametrization results.
