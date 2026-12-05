# Native incidence without fat codegrees: clique rulings are paid, double native reguli do not exist

Follow-on to [the true partial-spread reduction](https://github.com/Su-long-ai/math/blob/4b467b7d94d18bd45d27c8f78cdb2fa837fc207b/notes/support-horizontal-partial-spreads.md), [native Klein complex tests](https://github.com/Su-long-ai/math/blob/eaae498fe4ae28b92d3a80341830851b458e0912/notes/support-native-klein-complex-spreads.md), and [noncontracting simple ramification](https://github.com/Su-long-ai/math/blob/9322431b5660b3c00d6dcc4e0b57d2179569d426/notes/support-native-carrier-ramification.md).

Let \(F(J,K,G)\) be an absolutely irreducible carrier of fixed bounded degree \(d\) with both entire original lines \(F(0,K,0)=F(J,0,t)=0\), \(t\ne0\). On unit actual triples keep the genuine \(H=h\ne0\) adjacency: two lines
\[
 \ell_{J,K,G}(\lambda)=(\lambda,G-\lambda J,K(\lambda J-h))
\]
meet at finite nonzero \(\lambda\) with common third coordinate nonzero, and both raw gap differences nonzero. Over good prime fields there is the following dichotomy:

1. If either of the two explicitly transformed surfaces carries a covering family of admissible clique lines, every independent set has size \(O_d(q)\). This **does** pay the corresponding original hard carriers, including any carrier with a generically contracted admissible ramification component.
2. Otherwise remove \(O_d(q)\) possible vertices in finitely many degeneracy curves. For every retained source, at most \(O_d(1)\) other sources have a positive-dimensional geometric common-neighbour locus. All other distinct pairs have \(O_d(1)\) common neighbours. The adjacency matrix \(\mathsf A\) on the entire retained graph satisfies \((\mathsf A^3)_{ab}\ll_d q\) uniformly even at exceptional endpoints.

The second part is an upper cap, not an equidistribution or geometric irreducibility assertion for the generic three-edge chain.

## 1. Meet geometry and the two literal clique charts

A projective family of pairwise intersecting distinct lines is either concurrent or coplanar: fix an intersecting pair, then every line meeting both belongs to their plane or passes through their intersection. For an irreducible family the two possibilities are closed and one must contain the family. A concurrent family with no genuine live pair lies at infinity (common \((J,K)\)), at parameter \(0\) (common \((K,G)\)), or at \(\lambda J=h\) (common \((J,G)\)). In the genuinely live concurrent case a vertex varies at fixed \((\lambda,u,v)\) with \(\lambda v\ne0\). Set
\[
 S=\overline{\{(P=JK,K,U=KG):F(J,K,G)=0,\ K\ne0\}},
 \qquad
 \lambda P-hK=v,\quad U=(u+h)K+v .
\]
Thus a concurrent family is a contained straight line on \(S\). Conversely an admissible such line yields a live clique: \(J=(h+v/K)/\lambda\), \(G=u+\lambda J\); all distinct \(K\)-values at units give distinct other coordinates, with the same admissible receiver. Any possible points at \(J=0\) or \(K=0\) are excluded from the original chart.

For a plane of line space \(A X_0+B\lambda+C u+D v=0\) in coordinates \([X_0:\lambda:u:v]\), the two endpoint equations of a contained native line are
\[
 A+CG-DhK=0,\qquad B-CJ+DJK=0.
\]
If \(C=0\), \(D=0\), or \(B=0\) in the nontrivial remaining case, the unit lines either cannot exist or lie on one of the above coordinate fibres. Otherwise write \(G=a h K+b\), \(J(aK-1)=c\), with \(a=D/C\ne0,b=-A/C,c=-B/C\ne0\). The genuinely coplanar case is exactly a contained straight line on
\[
 S^\vee=\overline{\{(P=JK,J,W=JG):F(J,K,G)=0,\ J\ne0\}},
 \qquad
 aP-J=c,\quad W=(h+b)J+h c .
\]
Every pair of distinct unit points on this line has all coordinate differences live, and
\[
 \lambda=-h(aK-1)(aK'-1)/c,\qquad \lambda J-h=-h a K'.
\]
Thus these are actual cliques without presupposing that the corresponding \(\lambda\) is fixed on the family.

All saturated coordinate fibres are disposed of before this argument: \(F\) depends on all three variables by irreducibility and the distinct two full boundary lines. In each one-variable expansion the coefficient polynomials share no common curve factor. Consequently their common zero set in the other two coordinates is finite of size \(O_d(1)\), by the bounded-degree resultant/Bézout argument in [the partial-spread reduction §2](https://github.com/Su-long-ai/math/blob/4b467b7d94d18bd45d27c8f78cdb2fa837fc207b/notes/support-horizontal-partial-spreads.md#2-from-the-surviving-independent-unit-triples-to-truly-skew-projective-lines). Remove the unit nodes on these \(O_d(1)\) entire coordinate lines, at cost \(O_d(q)\) possibilities. This is not a small-weights assertion for any specific residue class.

## 2. A genuine sparse payment when an admissible clique family rules either transform

Neither transform is a plane or a quadric. For \(S\), if \(Q(P,K,U)\) were irreducible of degree \(\le2\), substitute to get \(Q_0+KQ_1(J,1,G)+K^2Q_2(J,1,G)\), up to a power of \(K\), which is the defining polynomial of \(F\) under the localization. The lower line forces \(Q_0=0\). If the linear part is nonzero it must be \(c(U-tK)\), \(c\ne0\), but the upper line forces \(KQ_2(0,1,0)-ct=0\) identically in \(K\). If no linear part remains the resulting \(F\) is independent of \(K\), likewise impossible. For \(S^\vee\) exchange \(J,K\) and replace \(G\) by \(t-G\) to get the identical conclusion.

A positive-dimensional family of contained admissible affine lines covers a dense open of its irreducible transformed surface. Since the surface is not a plane or a smooth quadric, through its general point there is a **unique** geometric generator. The elementary ruling facts hold over the algebraic closure in characteristic \(>2\); see [Kollár, *Szemerédi--Trotter-type theorems in dimension 3*, §7, Props. 53 and 55](https://arxiv.org/pdf/1405.2243) (a cone likewise has a unique generator away from its vertex). We only use uniqueness as a set and do not need inseparability exclusion for birational parametrization.

The Fano conditions imposing that a line lies entirely on the surface are bounded degree equations: substitute a line in each Grassmannian chart, and equate its bounded list of coefficients. The set of points outside the unique admissible generator open has dimension at most one and bounded degree, by elimination with these fixed degrees. The admissible generator family likewise has dimension one and bounded degree; on the good open the unique geometric line through an \(\mathbb F_q\)-point is itself \(\mathbb F_q\)-defined by Frobenius uniqueness. There are \(O_d(q)\) possible such generator lines and \(O_d(q)\) exceptional points by the elementary bounded-degree curve point bound. A genuine independent set can use at most one point per generator, by §1. This proves \(O_d(q)\) for arbitrary actual subsets even if this ruling is newly present geometrically in the reduction. There is no complete-spread or generic positive assumption.

If a transformed surface is not *admissibly* ruled, its admissible Fano open is zero-dimensional, hence has \(O_d(1)\) lines by the same fixed-degree equations. Remove them; they contain only \(O_d(q)\) vertices altogether. This includes a surface which is ruled solely by nonadmissible geometric lines.

For a polynomial-height integer carrier admissibly ruled in characteristic zero, the true property persists on all but divisor-many suitable primes: use the fixed bounded-degree Fano chart and express existence of more than the degree bound many distinct admissible lines, equivalently positive-dimensionality. Its constructible coefficient conditions follow by eliminating the fixed number of chart variables over \(\mathbb Z\); the finitely many polynomial values defining a true stratum have polynomial height. Thus in this case the \(O_d(q)\) bound can be used in the original inverse sieve on a logarithmic good bank. The characteristic-zero contracted admissible component of the ramification note gives precisely such a covering concurrent family. This deduction uses no geometric prime splitting or assumption that a generator was rationally prelabelled.

## 3. The fixed native line complex cannot contain both full reguli

Work over an algebraically closed field of characteristic not 2. Every native chart line is a graph over \([X_0:\lambda]\), joining the planes \(\Pi_0:\lambda=0\) and \(\Pi_\infty:X_0=0\). Its endpoints obey the calibration
\[
 K_0=-v/(hX_0)=K_\infty=-v/u
\]
on their respective planes. Conversely a generic such line satisfying the calibration is a native-chart line with unit \(J,K\) if these coordinates are nonzero. Suppose a smooth projective quadric contained dense native chart opens in **both** rulings. Write \(C_0,C_\infty\) for its plane sections.

* If both sections are smooth conics, the two rulings identify \(C_0\) with \(C_\infty\) via projective isomorphisms \(f,g\). Calibration gives \(K_\infty\circ f=K_\infty\circ g=K_0\). The two maps are distinct, with equality exactly at the common plane section points: two generators through the same point meet only there. Thus \(K_\infty\) must have degree 2 and the induced deck involution has two distinct fixed points, exactly the intersection of both sections with \(X_0=\lambda=0\). At an intersection point with \(v\ne0\), the value of \(K_0\) is a pole, so \(u=0\) there. Two distinct intersection points cannot both have \(u=0\) on the common line. At the other point \(v=0\), the value of \(K_\infty\) is 0, so the apparent pole of \(K_0\) is removable (indeed the numerator vanishes there). Since \(X_0\) has only the two simple zeros on \(C_0\), \(K_0\) now has degree at most 1, contradiction.
* If one section is tangent at \(T\), it is the union of two intersecting generator lines. Each ruling identifies the other, smooth conic with a different tangent component. If a component map \(K\) is constant then both must be, with the same constant, impossible for two distinct lines. Otherwise both give degree 1, and the smooth-side map \(K\) has degree 1. When \(T\) is outside the smooth conic, its two preimages on the smooth conic are different, since the two generators through \(T\) meet only at \(T\). They would have to take the same value, impossible. If \(T\) is on the smooth conic, the common plane line meets the quadric at \(T\) with multiplicity two (if it were a generator, the other section would not be smooth). The two incidences with the projection centres are checked below.
* If both sections are tangent, parameterize the quadric by \(\mathbb P^1_s\times\mathbb P^1_t\), with tangent vertices \(T_0=(s_0,t_0)\), \(T_\infty=(s_\infty,t_\infty)\). If both coordinates differ, \(\Pi_0\cap\Pi_\infty\) meets the quadric at the two crossed points \((s_0,t_\infty),(s_\infty,t_0)\). By the two ruling calibrations the finite value \(K_0(T_0)\) must equal \(K_\infty\) at both crossed points. But \(K_\infty=-v/u\) is injective on the common projective line \(X_0=\lambda=0\). If one coordinate is shared, the plane intersection is the common generator and one whole generic ruling meets both planes at the same point on that generator. Its projection to \([X_0:\lambda]\) has rank one, incompatible with being native.

For the single-tangent case where \(T\) is in both planes, the projection centres are \(E_0=[0:0:1:0]\) and \(E_\infty=[0:1:0:0]\). If \(\Pi_\infty\) is tangent, \(E_\infty\ne T\). The function \(K_0\) has degree 1 on the smooth conic despite a double zero of its denominator at \(T\). Thus its numerator vanishes at \(T\), so \(T=E_0\); equality to \(K_\infty(T)=0\) would force \(v\) to vanish to order greater than 2 at \(T\) on the conic, impossible for a nonzero plane linear form.

If \(\Pi_0\) is tangent, \(T=E_0\) would give two distinct constant values. Otherwise \(v(T)\ne0\), so \(K_0(T)=\infty\) and \(T=[0:0:0:1]\) by equality to \(K_\infty(T)\). Since \(K_\infty\) has degree 1 on its smooth conic, its centre \(E_\infty\) lies on that conic. The quadric has equation \(v\lambda+Q_2(X_0,\lambda,u)=0\), because its tangent plane at \(T\) is \(\lambda=0\); the coefficient of \(\lambda^2\) is zero since \(E_\infty\) lies on it. Write \(Q_2=\alpha X_0^2+\beta X_0\lambda+\gamma X_0 u+\delta\lambda u+\epsilon u^2\). Along each native line its constant and quadratic coefficients give respectively \(P_0(G)=\alpha+\gamma G+\epsilon G^2=0\) and \(K=\delta-\epsilon J\) for unit \(J\). In each ruling, \(G=G_i\) is one fixed root for the distinct tangent component hit by the fixed-end calibration, and \(J\) varies (a nonconstant projection of the smooth conic). If one component gives a root at infinity it lies in \(X_0=0\) and one ruling cannot be generically native. Otherwise there are two finite distinct roots and \(P_0'(G_i)\) are opposite and nonzero. The coefficient of \(\lambda\) along that line gives \(hK=\beta+\delta G_i-P_0'(G_i)J\), so both slopes of \(K\) as a function of \(J\) would have to equal \(-\epsilon\), impossible. The case \(P_0\equiv0\) makes the quadric reducible and does not occur.

Consequently both rulings cannot be fully native. In Klein coordinates the unit native lines are a nonempty chart of the two fixed quadrics \(\mathscr K=\mathscr Q_h=0\) from the preceding complex note. A projective ruling of a smooth quadric is a nonsingular conic in the Klein space, so if more than four unit native lines occur in that ruling, restricting \(\mathscr Q_h\) to this conic forces identical vanishing. The nonempty unit chart then gives a dense native open there. In particular there is no pair of opposing rulings each with more than four distinct unit native lines. One entire ruling alone is allowed.

## 4. Common-neighbour and three-chain upper bounds after deletion

For every unit source \(a=(j_a,k_a,g_a)\), its potential neighbours cut a bounded-degree curve on \(F\). The cut cannot be the whole carrier, since the collision equation restricted to the upper boundary \((0,K,0)\) has coefficient \(h j_a\ne0\) in \(K\). Thus \(\deg(a)\ll_d q\). For two sources whose potential-neighbour curves have no shared geometric component in the retained live chart, their common-neighbour count is \(O_d(1)\) by Bézout.

In the nonruled branch of §2, consider an irreducible shared component \(\Gamma\) which meets the retained open of both curves. After the clique and coordinate-fibre deletions, \(\Gamma\) is not pairwise intersecting. So it contains two projectively skew lines. It then contains three pairwise skew lines: otherwise \(\Gamma\) is covered by the two closed incidence conditions with those lines, hence irreducibility forces all lines to meet one of the selected pair, contrary to the other being skew. All source lines meeting every line of \(\Gamma\) are transversals of three fixed pairwise skew lines and belong to a single ruling of their smooth regulus. If more than four such sources exist, their ruling has a dense native open and the original \(\Gamma\) lies in the opposite ruling (choose three now from the source ruling). This forces a dense native open in the other ruling too, impossible by §3. Each \(\Gamma\) of the \(O_d(1)\) components for one source can thus create at most four exceptional partner sources. Consequently
\[
 (\mathsf A^3)_{ab}
    =\sum_{u\sim a}(\mathsf A^2)_{ub}
    \ll_d \deg(a)+\deg(b),
\]
where the diagonal and \(O_d(1)\) bad codegrees use the degree bound. All masks here are original incidence or fixed-degree deletions with \(O_d(q)\) ambient possibilities.

If the generic **three-chain** fibres subsequently have a fixed positive number \(k_q\) of geometric components fixed by Frobenius (not necessarily one), independent of the two generic endpoints, then Lang--Weil on those fibres and this uniform upper on an exceptional \(O_d(q^3)\) endpoint roster give \(\mathsf A^3=k_q q\boldsymbol 1\boldsymbol 1^*+E\), \(\|E\|_{\mathrm{HS}}\ll_d q^{5/2}\). The least eigenvalue is \(\ge-O_d(q^{5/6})\). The top eigenvalue is \(\asymp q\) and the sine angle of its eigenvector with the all-ones vector is \(O_d(q^{-1/2})\) by projecting the third-power eigenrelation orthogonally. This would give independent size \(O_d(q^{11/6})\). The fixed positive generic component-count premise is **not** proved by this note; one rational smooth point by itself will not identify the contribution of all components.

Standalone regression: `node experiments/check_support_native_clique_rulings.js`, checking the real incidence masks, a true one-ruling example, and projective Segre transforms over four small prime fields. Finite checks are not the proof of §3.
