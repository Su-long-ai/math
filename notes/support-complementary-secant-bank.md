# A mixing theorem for the literal complementary-secant pole graph, and a preselected second bank

**The unrestricted original scalar eighth moment remains open.** This note gives positive marks at a genuinely different, globally preselected finite bank on the measured original fresh-pole source, not merely the existence of other unnamed factors. The moduli are small fixed powers, with separated scales if there is more than one. This is not an over-height CRT solution or an above-Haar lower at the second bank.

## 1. The exact graph and the spectral bound

Fix a depressed cubic \(f(X)=X^3+\kappa X\), write \(Q_f(r,t)=r^2+rt+t^2+\kappa\), and let
\[
 c(r,t)=\frac{Q_f(r,t)}{t-r}\quad (t\ne r).
\]
Over a sufficiently large prime field \(\mathbb F_q\), the vertices are ordered raw pairs \((r,s)\) outside a fixed-size algebraic exceptional locus of \(O_\kappa(q)\) pairs, including \(r=s\) and \(f'(r)f'(s)=0\). The additional vertex exclusions are specified below. Connect \((r,s)\) to \((t,u)\) when the raw differences are units and \(c(r,t)=c(s,u)\). This is the **literal** unshifted determinant equation
\[
 D=(t-r)Q_f(s,u)-(u-s)Q_f(r,t)=0 .
\]
In particular it is the same one occurring in the exact identity \(R\Phi=Q_f(r,t)Q_f(s,u)N^2/D\), not a surrogate score prediction. Let \(A_q\) be the adjacency on the indicated good vertices, \(J_q\) their all-ones matrix. Then
\[
                    \|A_q-q^{-1}J_q\|_{2\to2}\ll_\kappa q^{5/6}.
 \tag{1}
\]
This uses the length-three path method of [Nuno Arala and Sam Chow, *Incidence geometry and polynomial expansion over finite fields*, §2](https://arxiv.org/abs/2408.02518). Their polynomial graph does not directly equal this rational graph; the following geometric checks supply what is new here.

### The actual neighbor curve

The common slope \(k\) gives the two equations
\[
 t^2+(r-k)t+(r^2+kr+\kappa)=0,\qquad
 u^2+(s-k)u+(s^2+ks+\kappa)=0 .
 \tag{2}
\]
The first discriminant is \(\Delta_r(k)=k^2-6rk-3r^2-4\kappa\), the second \(\Delta_s(k)\). For distinct indeterminates \(r,s\) the two branch pairs are simple and disjoint. Indeed each can repeat only at \(f'(r)=0\) or \(f'(s)=0\), and \(\Delta_r,\Delta_s\) have nonidentically vanishing resultant by varying \(s\) while fixing each of the two roots of \(\Delta_r\). Exclude its zero locus in the vertex coordinates. The biquadratic generic function extension on every remaining source is a field even over the algebraically closed constants, because the two polynomials have disjoint simple roots. The unholed curve from (2) is geometrically irreducible. The raw differences are units on the edge open, so \(k\) is uniquely read. Both coordinate projections of any actual neighbor curve component are nonconstant: for each fixed permitted \(t\), \(k\) is specified and \(u\) lies in a monic quadratic, and vice versa.

For geometric analysis remove the bounded branch-edge holes where either quadratic in (2) or its reversely oriented version has repeated roots. The forward exclusions are \(O(1)\) neighbors on each row by the at most four exceptional \(k\)'s. Reverse exclusions in the \(r,t\) coordinate require \(2r+t+k=0\) and hence \(Q_f(r,t)+(2r+t)(t-r)=0\), a nonzero quadratic in \(t\) with leading coefficient 2; the other coordinate is the same. Thus this symmetric hole deletion changes \(A_q\) by operator norm \(O(1)\), by Schur. For the time being write \(A\) for the analyzed graph after the deletions.

For fixed algebraically closed characteristic-zero constants, the relation as a family over the good source pair is smooth, with geometrically integral or empty fibers: away from the discriminant zeros (2) is finite étale over the open slope line, and the remaining masks are Zariski open. A successive nonempty open path space of three edges is therefore integral. More explicitly start with the smooth irreducible open vertex plane, and at each step base-change the smooth relation along the last-vertex map. Each component of the regular path space is open, maps to a nonempty open subset of the preceding irreducible path space, and meets its generic fiber. The generic fiber is integral, so at most one component occurs. Nonemptiness follows, for instance, from the endpoint-generic deformation below; all three partial paths of that deformation lie in the requisite open relations.

### Absolute irreducibility of the generic fixed-endpoint path

Take the four endpoint coordinates \(x,y,X,U\) as independent transcendentals over an algebraically closed field \(k_0\) of characteristic zero, and put \(K=k_0(x,y,X,U)\). The two intermediate pairs are \((a,b),(c,d)\). We exhibit two smooth points of the same open curve's closure, defined over disjoint extensions of \(K\). The paths at these points themselves are *boundary* paths, not actual adjacency terms.

Choose \(\alpha\in k_0\) with \(3\alpha^2+\kappa=0\). At \(a=c=\alpha\) the middle cleared determinant is zero, because \(Q_f(\alpha,\alpha)=0\). The first and third edge slopes determining \(b,d\) are \(-x-2\alpha,-X-2\alpha\), by \(Q_f(x,\alpha)=(x-\alpha)(x+2\alpha)\). The first/last equations are the two independent quadratic equations in \(b,d\) from (2). Their discriminants are
\[
 (x+2\alpha)^2+6(x+2\alpha)y-3y^2+12\alpha^2,\qquad
 (X+2\alpha)^2+6(X+2\alpha)U-3U^2+12\alpha^2 .
 \tag{3}
\]
They are nonzero, so the derivatives in \(b,d\) of the first/last equations are nonzero. At this point the differential of the middle cleared determinant is
\[
 Q_f(d,b)(dc-da)-3\alpha(d-b)(dc+da).
 \tag{4}
\]
The coefficients of both \(da,dc\) are nonzero generically, since \(b,d\) are independent transcendental functions over \(k_0\) coming from disjoint endpoint variables. Thus all three differentials are independent and the fixed-endpoint path curve is smooth at this point.

The point lies on the genuine open path closure, rather than a boundary component. Locally both \(a-\alpha,c-\alpha\) vary. If \(\alpha\ne0\), (4) gives \(dc-da\ne0\) along the tangent because \(d-b\ne0\). If \(\alpha=0\), the tangent has \(dc=da\) and the exact equation \(c-a=(d-b)Q_f(c,a)/Q_f(d,b)\) gives a nonzero term of order two. Thus the critical raw coincidence is not permanent. The other middle pair \(b,d\) is generically distinct. The first/last unit raw conditions already hold. The common middle slope on this branch tends to \(c(b,d)\), transcendental over \(k_0\); hence neither scalar middle quadratic derivative at the critical slot (limiting values \(3\alpha\mp c(b,d)\)) vanishes. At the other middle slots and at the first/last slots the forward and reverse derivatives are generically nonzero: the \(\alpha\)-pair derivatives at an endpoint \(x\) reduce to \(2x+4\alpha\) and \(x-\alpha\), and the remaining pair coordinates are independent raw variables before the opposite endpoint coordinate is read by \(x=-c(y,b)-2\alpha\). The two varying intermediate rows also leave the exceptional vertex loci. At the boundary \(\Delta_\alpha\) has its double root \(3\alpha\), not a root of the generic \(\Delta_b\) or \(\Delta_d\); all row differences and the other raw derivatives are generic. This verifies actual openness near the smooth boundary point.

The point's residue field is contained in the biquadratic extension \(K_1/K\) from (3). The entirely analogous point \(b=d=\alpha\) has residue field contained in \(K_2/K\), obtained by swapping \(x,y\) and \(X,U\) in (3). In the nonpure case each polynomial in (3) is an irreducible affine conic over \(k_0\): after translating \(x+2\alpha\) its projective quadratic has rank 3. It is not proportional to its swap, by the distinct squared coefficients; polynomials on the two endpoint pairs have disjoint supports. In the pure case each quadratic has two different linear factors, and the two swapped quadratics have no common line: their difference is \(4(x^2-y^2)\), and neither \(x=y\) nor \(x=-y\) is a factor. Thus the four squareclasses have pairwise disjoint nonempty divisor supports, and \(K_1\cap K_2=K\).

The generic fixed-endpoint path is integral over \(K\), since it is the generic fiber of the integral open path space shown above (dominance follows from the two points with independent endpoint parameters and their deformations). Any algebraic constant in its function field embeds by evaluation into each of the residue fields of these smooth points. Indeed that constant, and its inverse when nonzero, satisfy monic equations over \(K\), so lie in the normal local ring and evaluate nontrivially. The extension \(K_1\cap K_2=K\) then rules out all nontrivial algebraic constants (any field embedding into either Galois extension identifies an algebraic subfield with a subfield thereof in a common algebraic closure). In characteristic zero the extension is separable, so the generic path curve is geometrically integral.

### Uniform bad endpoints and all-entry bound

For any allowed fixed endpoints, their two neighbor curves are of bounded degree, and no product of positive-dimensional components is contained in the middle determinant zero locus. To see this, suppose \(c(r,t)=c(s,u)\) on a product of two curves \(C(r,s)\times C'(t,u)\) with both projections of each factor nonconstant. For a generic \((r,s)\), at every lift of the generic vertical coordinate \(t=r\), the left side has a pole. The target \(u\) is finite there (a finite list of poles of \(u\) give finite exceptional \(t\)), so the right side requires \(u=s\). Over characteristic zero, or characteristic larger than the bounded projection degrees, all those lifts exhaust the separable generic fiber. Hence \(C'\) is the graph \(u=\psi(t)\) of a rational function, and \(C\) has the same graph relation \(s=\psi(r)\). Swapping the ordered coordinates in both curves gives a rational inverse for \(\psi\), so it is Möbius. At \(t=\infty\) the left field value is \(t+2r+O(1/t)\); therefore \(\psi\) has its pole at infinity, and coefficient comparison gives slope 1 and shift 0 (characteristic not 3). The curves would be diagonal, excluded. This argument does not require a good endpoint specialization, other than the two nonconstant projections and diagonal deletion.

It follows by bounded-degree intersection and point bounds in dimension at most one that every entry of \(A^3\) is \(O_\kappa(q)\). By constructibility of geometric integrality in a finite-type family, generic geometric integrality in characteristic zero spreads to a parameter open over \(\mathbb Z\) after discarding finitely many primes. Concretely use the fixed polynomial equations and nonvanishing conditions above, shrink to a dense open in the endpoint affine four-space, and clear denominators; one nonzero integer polynomial of fixed degree then cuts out every omitted endpoint tuple at all sufficiently large primes. Over the good parameter open the bounded-degree geometrically integral open curves have \(q+O_\kappa(\sqrt q)\) points by the curve Weil bound (normalization and removal of boundedly many boundary points). Thus with \(N=|V_q|=q^2-O_\kappa(q)\) and \(\|M\|_{\rm HS}^2=O(q^5)\),
\[
                       A^3=q J_q+M .
\]
The \(O(q^3)\) exceptional ordered endpoint tuples each cost \(O(q^2)\) in squared error; the other \(O(q^4)\) each cost \(O(q)\).

No exact regularity of \(A\) is needed. On the orthogonal complement of the normalized constant vector \(u\), interpolation in the real symmetric spectral resolution gives \(\|Aw\|\le \|A^3w\|^{1/3}\|w\|^{2/3}\ll q^{5/6}\|w\|\). On \(u\), apply functional calculus to \(\|A^3 u-qNu\|\ll q^{5/2}\), using \(|\lambda^3-\lambda_0^3|\ge(3/4)\lambda_0^2|\lambda-\lambda_0|\) for real \(\lambda\), \(\lambda_0=(qN)^{1/3}\). This gives \(\|Au-\lambda_0 u\|\ll q^{1/2}\), and \(\lambda_0=N/q+O(1)\). Putting the two subspaces together and restoring the bounded-degree deleted edges proves (1).


## 2. Pair caps on one preselected multiplicative bank

Here the actual source is the **unweighted** scalar law on \(A\) with \(\mathcal T\ge n^{5+\delta}\), \(M\le n^{O(1)}\). A weighted generalization of the next pair-cap statement is not assumed. With one \(q\), use the [common-prime physical two-slot cap](https://github.com/Su-long-ai/math/blob/66bc8fb122a45779c2d859aba70333f4e728ab0d/notes/original-common-small-prime-pair-dispersion-and-three-columns.md) with exponent \(2-\epsilon\), \(0<\epsilon<1/12\), on the actual exact levels \(R_t\ge n^{1+\delta/2}\). There is a useful multivariate version, not obtained by assuming independence across primes.

Fix any positive integer \(r\). Choose disjoint dyadic bands with \(Q_i=n^{\gamma_i}\), \(0<\gamma_1<\cdots<\gamma_r\ll\delta\), sufficiently separated that \(\sum_{i<j}\gamma_i<(\epsilon/8)\gamma_j\) for every \(j\). Require also \(\sum_i\gamma_i<\delta/100\), for example. For typical tuples \((q_1,\ldots,q_r)\), after power-small row and energy deletions on true levels, the distribution of any actual two chosen raw coordinates reduced simultaneously modulo
\[
                       D_I=\prod_{i\in I}q_i
\]
has maximum subprobability \(O(D_I^{-2+\epsilon})\), relative to the initial \(R_t\), for every nonempty \(I\subset\{1,\ldots,r\}\). In particular one such entire tuple can be chosen **before the measured \(p\)-bank**, invariant over all subsequent roots and levels.

Here is the modification of the proof for one subset \(I\). The moduli form a product of disjoint prime bands, and their magnitudes lie within a constant factor of \(Q_I=\prod_{i\in I}Q_i\). If at least \(n^{-\zeta}\) of the tuples have at least \(n^{-\zeta}\) true row mass in heavy pair cells of mass \(\ge Q_I^{-2+\epsilon}\), take \(O(Q_I^{2-\epsilon})\) uniform physical sample rows at that exact \(t\). As in the one-prime argument a fixed sample matches a positive multiple of \(n^{-2\zeta}\) of the row–tuple incidences; a positive multiple of \(n^{-2\zeta}\) of the rows are each matched on that fraction of tuples. There is a nonzero integral polynomial on the two true raw roots vanishing on the sample, of degree \(O(Q_I^{1-\epsilon/2})\) and logarithmic coefficient height \(O(Q_I^{1-\epsilon/2}\log(2M))\), by the same coefficient-box interpolation. A matched row's polynomial value is divisible by **every** prime of the matching tuple. If \(j=\max I\), its matched tuples use \(\gg n^{-2\zeta}|\mathcal Q_j|\) distinct largest-band primes: each specified largest prime occupies only one out of \(|\mathcal Q_j|\) equal-sized tuple sections. Their logarithms sum to \(\gg n^{-2\zeta}Q_j\). The bands are chosen so \(Q_I^{1-\epsilon/2}\le Q_j^{1-\epsilon/4}\), a strict savings absorbing logarithms and small \(\zeta>0\). Therefore the polynomial is exactly zero at every frequently matched row. The actual two-root binary completion bound and grid Schwarz–Zippel allow only \(L n\cdot O(Q_I^{1-\epsilon/2})\) such true level rows, contradicting level width by the chosen exponents. This proves the cap for typical subset tuples. All finitely many subsets, slot pairs and sign orientations are combined by a union bound. Weight exceptional levels/tuples by the actual \(R_t^2\) to select one fixed full tuple with only power-small loss; drop thin levels and repeated rows by the original divisor and energy bounds.

Write \(\mathcal D=\prod_{i=1}^r q_i\). Before the older \(p\)-bank of §3 also discard any row whose actual pertinent raw pair at any \(q_i\) lies in the exceptional vertex locus of §1: it has \(O(q_i)\) cells, so the already proved true singleton caps pay power-small mass. These deletions cost \(o(\mathcal T)\) in the full true exact-level squared law. They are phased **before the complementary mark is imposed**; one cannot simply subtract \(o(\mathcal T)\) after dividing the lower by \(\mathcal D\).

## 3. An actual positive joint bank at complementary poles

Use the pure cubic original fresh-pole setup of [the fixed mixed lower](support-fresh-secant-fixed-mixed.md), after the preceding true row deletions. The auxiliary \(q_i\) spectrum applies to any fixed depressed cubic, but the same-first-signature \(p\)-branch below is the established pure inert one. Use \(p\sim P=n^\beta,\ p\equiv11\bmod12\) with \(\beta>0\) sufficiently small after all the \(Q_i\). The dyadic bands are disjoint. The original affine raw/score head-tail screening and early unary veto still leave \(\gg|\mathcal P|\mathcal T\) unprojected square mass: any previous row deletion of \(o(\mathcal T)\) in the full exact-level squared law removes at most \(o(\mathcal T)\) per p from these already genuine screened products. Thus no optimizer or incomplete pseudo-polynomial is substituted.

At fixed \((p,t)\) co-bin the true **four raw residues**. The original exact cubic sum and injectivity of pure cube mod \(p\equiv2\bmod3\) make the fourth residue determined by the first three, so this costs at most \(p^3\) by Cauchy, just as the pure same-signature cut. Inside a block both true whole-row measures are identical, each with mass \(m_b\). The physical face uses the actual projections \((x,y)\) at source and \((X,U)\) at the transposed target, \(E=(x,y,u,v),F=(X,Y,U,V)\); these are distinct two-slot readings of the *same* actual roster at each exact \(t\). At the auxiliary \(q_i\), apply the determinant graph to these exact projections. Weight the projected measures \(\mu_{b,I},\nu_{b,I}\) on the CRT pairs modulo \(D_I\) by the genuine row multiplicities. For every active set \(I\),
\[
 \sum_b \|\mu_{b,I}\|_2\|\nu_{b,I}\|_2
       \ll R_t^2 D_I^{-2+\epsilon}.
 \tag{5}
\]
Indeed each atom is at most \(O(R_tD_I^{-2+\epsilon})\) by the original \(q_i\)-caps and actual set inclusion before projection, and \(\sum_b m_b\le R_t\). There is no independence of projected coordinates in (5).

Write \(A_{q_i}=q_i^{-1}J_i+B_i\) with \(\|B_i\|\ll q_i^{5/6}\), and expand the product operator \(\bigotimes_i A_{q_i}\) on the CRT coordinates. A term indexed by nonempty active \(I\) applies \(\bigotimes_{i\in I} B_i\) to **only the true marginal modulo \(D_I\)**, with scalar factor \(\prod_{i\notin I}q_i^{-1}\) from the all-ones coordinates. By (5) this has absolute error \(O(\mathcal D^{-1}R_t^2 D_I^{-1/6+\epsilon})\). This partial-marginal step is essential: bounding every term using only the largest composite cap would lose against the smallest prime. The principal term is \(\mathcal D^{-1}\sum_b m_b^2\). Sum over the genuine \(p,t\); the aggregate error is
\[
 \ll_r |\mathcal P|\mathcal T\,\mathcal D^{-1} (q_{\min})^{-1/6+\epsilon},
\]
whereas the aggregate principal contribution is \(\gg|\mathcal P|\mathcal T/(P^3\mathcal D)\). The error is negligible by \(\beta\ll\gamma_1\). Thus simultaneous \(q_i\mid D\) is genuinely imposed on the same weighted-by-multiplicity original \(p\) co-bin product at the intended Haar price.

Use the fixed five-prefix certificate \(B_{E,X}\) of [the complementary denominator theorem](support-fresh-dual-denominator-and-second-jets.md), without a freely imposed auxiliary target-dependent factor. At \(q_i\mid D\), the bad matrix \(q_i\mid B_{E,X}\) has row degree \(O_\kappa(1)\) and column degree \(O_\kappa(q_i)\): after the true vertex/raw gates, its certificate viewed in \(X\) has bounded degree and is not identically zero, by the explicit factors in that theorem and \(x-y,f'(y)\ne0\) mod \(q_i\); then \(U\) is read by the quadratic \(D\) with nonzero leading coefficient \(X-x\). Its norm is \(O(q_i^{1/2})\) by the Schur test. Expand the other \(q_j\)'s exactly as above, always making \(i\) active and replacing its \(5/6\) exponent by \(1/2\). Formula (5) pays this bad marked mass, with an even stronger saving in \(q_i\). Thus on the retained word all chosen \(q_i\) are actual positive-valuation divisors of \(\operatorname{den}(R\Phi)\) and \(\operatorname{num}R\), outside that genuine five-prefix certificate; none divides \(\operatorname{den}R\). At original \(p\), \(p\) really divides the latter denominator and \(p\ne q_i\).

Finish the old genuine row deletions. The same-signature \(p\)-bin forces \(p\mid d=S_E-S_F\) and \(p\mid X-x\); the original screens give \(p\nmid U-y\). True \(d=0\) costs \(Ln^4|\mathcal P|\), by exact \(S,t\) binary divisors. All old undefined actual faces, repeat roots and derivative holes afterwards use their original power-small cost with \(O(1)\) attachment to nonzero \(d\), not a new \(p\) multiplier. Both are negligible against the displayed lower since \(\gamma_i,\beta\) were chosen sufficiently small after \(\delta\). The old unary \(\Xi\) gate is available before the \(p\)-bin if the literal two-face angle is desired. Choose a common actual valuation \(e=v_p(X-x)\) by the usual bounded pigeonhole. If a single global old slope \(\lambda\) is needed, choose it by the original averaging at cost \(P\); on every true same-signature \(p\) block \(H=\lambda(k+r)\) at the corresponding slope. The old principal-deleted genuine angular average can be performed on this static surviving mark: its positive per-edge formula from §2 of the linked lower is unchanged, while its CRT-box averaging error can be made smaller than \(P^{-4}\mathcal D^{-1}\) by enlarging the global coefficient boxes by a fixed power. Equivalently use the prescribed rational numerator-pole Mellin from §10. This gives
\[
               \gg \mathcal T/(P^4\mathcal D \log P)
\]
with the old fixed signed phase at \(p\), and **all** globally preselected auxiliary \(q_i\) genuinely different complementary denominator divisors on those same actual octets. It is a positive mark, not a claim of a nonprincipal excess at the auxiliary primes. If all subset pair caps and their power-small early deletions are independently available for a weighted source, the transfer from (5) is already weighted, but §2 proved the supply here only for the original indicator roster.

The total new modulus is still a tiny fixed power forced by the known thick-level pair sieve, and the complementary mark has its natural \(\mathcal D^{-1}\) price. There is no claim that the product reads all eight integers, that a non-Haar level signal has been forced at the new bank, or that the unrestricted scalar estimate has closed. A valid next test is whether common-value curvature sampling at this actual new bank, combined with a separate large genuine factor of the same \(D\), can reduce the original successful-name burden without replacing the deterministic prime law by an independent model.

[Finite regression](../experiments/check_support_complementary_secant_bank.js) checks the literal symmetric graph, all-entry and Hilbert–Schmidt diagnostics for five small fields and four fixed cubics, plus one exact eight-root fixture with the original p=23 and two simultaneously live complementary primes 83 and 4289. The asymptotic operator and actual integer transfer are proved above, not inferred from the finite checks.


## 4. Weighted actual dyadic source, with different true faces at the auxiliary primes

For sufficiently separated bands the previous transfer can use **only single-prime pair caps**, and then allows different raw-coordinate readings at distinct primes. This also gives a weighted-optimizer version on a genuinely retained dyadic row subroster, with only subpower loss in its true weight. Here \(q_{\rm opt}=8/(5+\kappa_{\rm opt})\), \(\sum_x w_x^{q_{\rm opt}}=1\), \(K=E_8(w)\ge M^\eta\) for fixed \(\eta>0\), as in [the original weighted gap law](original-weighted-raw-gap-dispersion.md). Only the usual integer score and physical product weight \(W_E=\prod_{i\in E}w_i\) are used; no one-root marginal is substituted for a row.

### The two single-prime caps on the genuine weighted source

By the triangle inequality in \(\ell^2_t\), after decomposing the four actual slots by dyadic weight size, one true pattern of four weight classes contributes a same-pattern squared mass \(K_\Omega\ge K/L\), \(L=M^{o(1)}\). Tiny weights \(w\le M^{-C}\) can first be removed by the Fourier triangle bound \(\|F_{\rm tiny}\|_8\le M^{1-C}\), for large fixed \(C\). In that true Cartesian slot pattern let \(n_i\) be the four support sizes, \(N=(\prod_i n_i)^{1/4}\), and orient the slot of smallest size \(n_x\le N\) as \(x\) in \(E=(x,y,u,v)\), by permutations within sign shores and, if needed, overall sign reversal. The actual target uses the same pattern. With row weight varying by at most a fixed factor on this pattern, the squared size of a row weight is at most \(O(N^{-(5+\kappa_{\rm opt})})\). Since all levels have total raw row cardinal at most \(N^4\), levels with raw row count below \(K^{1/2}N^{1+\kappa_{\rm opt}}\) contribute only \(O(K^{1/2})\) to the true squared mass. Restrict to thicker levels. True aliases are covered by weighted §9 of the fresh secant note. Exact \(t=0\) squared mass is at most \(L\|w\|_2^8\); delete it as well.

The only projected raw-coordinate pairs needed will be \((x,y)\) and \((x,u)\), both containing this smallest slot. Run the one-prime characteristic-subset proof of §2 and [66bc](https://github.com/Su-long-ai/math/blob/66bc8fb122a45779c2d859aba70333f4e728ab0d/notes/original-common-small-prime-pair-dispersion-and-three-columns.md) on the actual pattern at each thick \(t\): rows are uniformly comparable in weight, so this proof can sample physical rows with uniform probability. If at least \(M^{-\zeta}\) fraction of primes in a band \(Q=M^\gamma\) have at least \(M^{-\zeta}\) row mass in cells larger than \(Q^{-2+\epsilon}\), then some rational integral polynomial \(F_t(x,y)\) of degree \(d\ll Q^{1-\epsilon/2}\) (or \(F_t(x,u)\)) vanishes on \(\gg M^{-2\zeta}\) actual row mass in that level. The prime-to-height contradiction of §2 works with small \(\zeta\) after \(\gamma,\epsilon\). For each of the \(n_x\) possible actual \(x\) where \(F_t(x,\cdot)\) is not identically zero, there are at most \(d\) companion roots, and at most \(L\) true completions at the exact level by the binary divisor bound. Thus the nonvertical mass is a fraction at most
\[
 \frac{L d n_x}{K^{1/2}N^{1+\kappa_{\rm opt}}}
 \le L d K^{-1/2}
\]
of the physical roster, power-small for \(\gamma\ll\eta\). The majority of caught row mass must then lie on the at most \(d\) exceptional whole values of \(x\) where \(F_t(x,\cdot)\) vanishes identically. This holds even if the \(F_t\) and hence the vertical lists are chosen separately at every exact \(t\).

For arbitrary such lists of \(d\) actual \(x\)'s, let \(R^w_{t,x}\) be the full original weighted row mass with this specified slot fixed, and \(R_t^w\) the full original actual mass at \(t\). The total absolute weight of the list event on a true weighted source--target product is at most
\[
 \sum_t R_t^w \sqrt{d}\Big(\sum_x (R_{t,x}^w)^2\Big)^{1/2}
 \le L\sqrt d K^{3/4}\|w\|_2^2.
 \tag{6}
\]
This is the exact single-slot Cauchy–Parseval calculation in [the early five-prefix certificate bound](support-fresh-dual-denominator-and-second-jets.md): \(\sum_{t,x}(R^w_{t,x})^2=\|w\|_2^2 E_6(w)\). It does not assume independence of two roots within one row, nor per-level uniformity. Therefore the defective levels just considered have total pattern squared weight at most \(L M^{2\zeta}\sqrt d K^{3/4}\ll K M^{-c}\) for a fixed \(c>0\) by the choices of \(\gamma,\zeta\). The same conclusion holds for the other projected pair. Average the exceptional-prime fraction over the remaining **actual pattern** squared weights and choose one fixed common typical measuring \(q\) in each required band, trimming its heavy pair cells and exceptional graph vertices inside the genuine pattern. Finitely many such bands cost a power-small part of \(K_\Omega\). This proves the needed pair caps separately at the preselected primes, relative to the old true pattern row mass, without requiring all six physical pairs or any composite projection cap on an arbitrary weighted optimizer.

### Tensor separation also allows the two genuine different crossing faces

Use very separated bands \(Q_i=M^{\gamma_i}\) with \(\sum_{i<j}\gamma_i<\gamma_j/100\), all sufficiently small after \(\eta\); fix \(0<\epsilon\le1/24\). At each \(q_i\) one may now test **either** of the two distinct actual crossing comparisons
\[
 (x,y;\,X,U)\qquad\hbox{or}\qquad (x,u;\,X,Y)
\]
of the same genuine rows \(E=(x,y,u,v),F=(X,Y,U,V)\). They are two legal opposite-sign pairs and their designation may depend on the preselected index \(i\), not on the unknown row. Both preserve the actual raw displacement \(X-x\) in their \(R\). Use the corresponding five-prefix certificate for each. CRT labels at distinct primes can therefore involve different actual two-coordinate projections.

The proof of (5) needs only the pair marginal at the **largest** active prime \(q_j\) in each tensor term: a finer atom on the genuinely joint active tuple cannot exceed its one-coordinate marginal there. So the analogue of (5) is \(\ll (R_t^{w,\Omega})^2 q_j^{-2+\epsilon}\) for that term, with the same sum over Cartesian old \(p,t\) blocks and the same unchanged physical weights. Relative to \(\mathcal D^{-1}\), its spectral cost is bounded by
\[
                 q_j^{-1/6+\epsilon}
                 \left(\prod_{i\in I\setminus\{j\}} q_i\right)^{11/6}
                   \ll_r q_j^{-c_0}
 \tag{7}
\]
for some absolute \(c_0>0\), by the separation. Any tested certificate-bad component has norm \(O(q_i^{1/2})\) instead of \(O(q_i^{5/6})\), so (7) still holds for each term with that index forced active. This is therefore also a simplification of the indicator transfer for very separated bands: no product-cap hypothesis is needed if only finitely many such widely separated auxiliary primes are desired. No independence of the two face readings is inferred.

### Start the true old measured law on the pattern, without affine regeneration

Choose the actual inert \(p\)-bank \(p\equiv11\bmod12,\ P=M^\beta\) with \(\beta\ll\gamma_1\). The pattern is an original weighted *row* restriction, so we do **not** use the binary affine Jensen proof for it. Before co-binning veto primes dividing any of the finitely many nonzero exact unary internal raw and score differences, the original \(t\), source derivative or \(\Xi\) gates used; true zero derivative and \(\Xi\) are already paid by §§9–10 of the fresh secant note. Each true row loses only boundedly many p's. Therefore the total early loss is \(O(K)\) against \(\gg|\mathcal P|K_\Omega\), exactly by the full original row-product weight bound per removed row. Partition into actual same-first-signature bins, cost \(\ll P^3\). At that point the four original residues are pairwise distinct, and so are the four scores by inert cubic injectivity. Consequently the two rotated crossing comparisons have \(p\mid X-x\) and unit opposite crossing displacement; the actual \(j-r,k-s,g-G\) from the original transpose are units and the quadratic compound sign is \(-1\). These unit statements use common true residue signatures, not a previously assumed affine head/tail marginal. The exact physical six-edge squareclass identity is unchanged on its live rational words. Keep the actual \(p\mid d\), \(p\nmid t\), then deduct the exact \(d=0\), repeats and undefined-face holes at the original weighted §9 prices. For \(d=0\) the temporary multiplier is \(|\mathcal P|\); thereafter the measured p attaches only boundedly often. Those errors are negligible by choosing all the new bands sufficiently small after \(\eta\).

Apply (7) after the \(p\)-bins and the same principal computation as in §3. At actual \(p\), \(H=\lambda(k+r)\) on the chosen true slope and the old projected digit average is unchanged on this static marked stock. Thus the actual weighted optimizer has a genuine dyadic-pattern substock giving at least
\[
                      K/(L P^4\mathcal D\log P)
\]
for the old signed lower at an actual denominator prime, with all auxiliary globally preselected \(q_i\) dividing the complementary rational denominator of their assigned actual crossing face outside the corresponding early certificates. This proof uses actual retained products at every stage, including the old \(p\) restore step; it does not claim the raw weighted pair caps on the entire unrestricted optimizer without choosing a pattern. The gain is simultaneous nonadaptive second-bank names and below-root-window positive transfer, not enough total modulus or any secondary signed excess at \(q_i\).
