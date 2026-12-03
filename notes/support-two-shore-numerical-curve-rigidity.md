# Bounded-degree numerical coupling of the two genuine old quartic shores is power-small

**Proved.** Inside one old thick fixed-\((p,t)\) Cartesian cell, no supplied bounded-degree plane curve can carry substantial joint mass of the two actual numerical reductions \((\Lambda_+, \Lambda_-)\). The two numbers use different physical shores of the same two actual records, and the proof keeps the first-prime weights. The result is stronger than just ruling out identical numerical profiles. It does not control an arbitrary two-shore product of character signs.

## 1. Weighted theorem on the original physical cells

Let \(p>3\), \(f(x)=x^3+\kappa x\), and let \(S,T\) be vertex sets of true ordered four-root records at fixed exact \(t\) with \(p\mid t\), as in [the original first-prime note](support-original-first-prime-corrected-discriminant-planar-convolution.md). On either set record its upper and lower moment vectors as \(m=(s,u)\), \(n=(s',u')\). Both are from actual two-root sums and sums of squares. The reduction of its upper score equals that of its lower score:
\[
 \Phi(m)=\Phi(n),\qquad
 2\Phi(s,u)=s(3u-s^2+2\kappa).
\]
In the original raw dictionary no unordered pair can occur on both sides of a single vertex. In the pure case also use the signed-score injectivity of the original mask: no two different raw roots among the four can have the same cubic score. These are per-record conditions, not an assertion of collective independence of the two shores.

Write \(W_S=\sum_{i\in S}b_i\), \(B_S\) for the largest sum of weights on any one moment value **on either shore** in \(S\), and likewise for \(T\). Put \(\epsilon_0=\max(B_S/W_S,B_T/W_T)\), assuming positive total weights. For \(i\in S,j\in T\) set
\[
  \Lambda_+(i,j)=\Lambda(m_i-m_j),\quad
  \Lambda_-(i,j)=\Lambda(n_i-n_j),\qquad
  \Lambda(x,y)=(x^2+2\kappa)^2+3y^2.
\]
For any supplied nonzero polynomial \(F\in\mathbf F_p[X,Y]\) of total degree at most \(d\ge1\), the old weighted mass where \(F(\Lambda_+,\Lambda_-)=0\) is
\[
 \ll_d W_S W_T\,(p\epsilon_0)^{1/(r+1)},
 \qquad r=\binom{4d+4}{4}.                                     \tag{1}
\]
For an affine \(F\), one can use \(r=10\). The result also holds for coefficients in the algebraic closure, with the same bounds. On actual raw-injective fixed-\(t\) cells the other exact nonzero score gives at most \(M^{o(1)}\) lifts after either pair is read from its moment, as in §3 of the first-prime note. Hence with \(p\asymp n\), actual comparable weights \(b_i=n^{-3+o(1)}\), and thickness \(n^{1+\alpha}\) on each shore, the bound is a relative fixed-power saving. A menu of supplied curves can be removed by summing (1). No rounding or transfer to the native selected \(q\)-edges has been made.

There is an optional symmetric same-code restriction: if \(S=T\) and only disjoint \(S_\rho\times S_\rho\) are kept, apply (1) separately. If \(R\) is the number of codes and \(u_0=1/(r+1)\), then
\[
 \frac{\sum_\rho (pB_S)^{u_0}W_\rho^{2-u_0}}{\sum_\rho W_\rho^2}
 \le \left(\frac{pB_S R}{W_S}\right)^{u_0}.
\]
Indeed interpolate the numerator sum between the \(\ell^1\) and \(\ell^2\) moments and use \(\sum W_\rho^2\ge W_S^2/R\). Thus \(R\ll W_S/(pB_S)\) with power slack still pays.

## 2. From a dense relation to a complete weighted rectangle

Normalize the two vertex weights to probability measures \(\alpha,\beta\). If a bilinear zero relation \(\langle U(i),V(j)\rangle=0\) with feature dimension \(r\) has density \(\rho\), there is a complete rectangle with source mass at least \(\rho/4\) and target mass at least \((\rho/2)(\rho/4)^r\). To see this, take the columns with neighbour mass at least \(\rho/2\); their mass is at least \(\rho/2\). Sample \(r\) independent source vertices. For each such column, as long as the span of the sampled \(U\)'s holds source mass less than \(\rho/4\), insist that the next source is a neighbour outside that span. This has conditional probability at least \(\rho/4\). Once the threshold is reached, insist only on a neighbour. Independent increases cannot miss the span threshold after \(r\) of them. The good tuples are recognized by their span mass, independent of the column. Averaging then supplies one tuple whose common neighbourhood has the asserted target mass. All vertices in its source span annihilate all those columns.

The polynomial \(F(\Lambda_+,\Lambda_-)\) has degree at most \(4d\) in the four source moment coordinates, so is a separated bilinear expression with dimension at most \(r\) (monomials as the source features). For \(F\) affine, expand a profile in the four cross features \(\varphi(s,u)=(s,s^2,s^3,u)\). There are at most eight cross features for the two shores plus two singleton terms, giving \(r=10\). Consequently it suffices to rule out a complete rectangle where all four projections (upper/lower on each side) have more than \(C_d p\) distinct moments. In the weighted setting this follows from the span rectangle as soon as \(\rho>C_d'(p\epsilon_0)^{1/(r+1)}\). In the actual geometric argument below, take the constant large enough that passing to boundedly many components and deleting boundedly many \(O_d(p)\) moment fibres is legitimate on both shores; equivalently require each side mass \(>C_d p\epsilon_0\), and lose only bounded factors of mass, not just point count.

## 3. Reconstruction of a polynomial moment map on each side

We work over the algebraic closure \(k\) of \(\mathbf F_p\), factor \(F\) into at most \(d\) factors, and apply the argument to each factor separately. A factor in one variable alone costs \(O_d(p)\) moment values per row or column (fix \(x\) in \(\Lambda\), with at most two choices of \(y\) for a fixed value). We may assume \(F(z,w)\) irreducible and depending on both variables. It is separable in \(w\) if \(p>d\); the bounded smaller primes are covered by enlarging the constant in (1), since each projected support has at most \(p^2\) values and \(\epsilon_0\ge1/p^2\). Let \(E_F\) be the finite set of roots in \(z\) of the leading \(w\)-coefficient and the discriminant (for linear \(w\)-degree the discriminant is \(1\)). Its size is bounded in \(d\).

Set \(\varphi(s,u)=(s,s^2,s^3,u)\). There is an invertible symmetric matrix \(B\) such that
\[
 \Lambda(m-m')-\Lambda(m)-\Lambda(m')+4\kappa^2
   =\varphi(m)^\top B\varphi(m').
\]
In the displayed order \(B_{13}=B_{31}=-4\), \(B_{22}=6\), \(B_{11}=-8\kappa\), \(B_{44}=-6\), with all other entries zero. Any set of more than \(3p\) moments has \(\varphi\)-image spanning affinely: a proper affine hyperplane imposes a nonzero polynomial of total degree at most three on the two coordinates. In the target group choose two five-element anchor groups whose lower \(\varphi(n_j)\) are affinely independent in each group, with all ten upper centres \(m_j\) distinct. This is possible by successively excluding previously used upper moment values (bounded mass cost) and the proper lower affine span (at most \(3p\) moments). Fix one such group. For an unknown source record with moments \((m,n)\), set \(z_j=\Lambda(m-m_j)\), \(w_j=\Lambda(n-n_j)\). The four differences \(w_j-w_0\) give four independent linear equations for \(\varphi(n)\), since the source singleton term cancels. Thus \(n\) is read linearly from the five \(w_j\) and constants.

Consider the variety in \((m,n)\) cut out by \(F(z_j,w_j)=0\) for both anchor groups and by \(\Phi(m)=\Phi(n)\). The degrees and number of components are bounded in \(d\), by Bézout; a projected image of dimension at most one has closure of bounded degree (the degree does not increase under linear projection). Each such bad image contains \(O_d(p)\) \(\mathbf F_p\)-moments by the polynomial grid bound; this remains valid for components defined over \(k\). Therefore some geometrically integral component \(Z\) with both projections dominant carries a bounded positive fraction of the actual source mass, after the bounded bad images are paid. Here and below this means a constant depending only on \(d\), once the rectangle is thicker than a sufficiently large multiple of \(p\epsilon_0\). With \(K=k(s,u)\), the generic \(w_j\)'s are algebraic over \(K\), because each \(z_j\) is nonconstant and \(F(z_j,w)\) is a nonzero polynomial. The Gram readback shows that the function field \(\mathcal E=k(Z)\) is finite over \(K\) and generated by the \(w_j\)'s of either group separately.

For each group, the splitting field of those five equations \(F(z_j,w)=0\) has Galois group contained in a product of five symmetric groups of degree at most \(d\); in particular its order is prime to \(p>d\). It is unramified over all affine divisors of the moment plane except possibly the union of
\[
  \Lambda(m-m_j)=c,\qquad c\in E_F.
\]
Indeed on the complement the equations are separable monic after division by the unit leading coefficient, their discriminants are units, and the splitting extensions are finite étale. This also verifies separability of the embedded extension \(\mathcal E/K\).

The two anchor groups have **disjoint divisorial supports** in these exceptional unions. For \(c\ne0\), a shifted profile \(\Lambda(m-m_j)-c\) is geometrically irreducible: \(g(s)-c\) after translation has two disjoint quadratic factors \((s^2+2\kappa)\pm\sqrt c\), at least one with simple roots, so it is not a square for the quadratic in \(u\). Two such quartics can agree only with identical centres (compare the \(s^3\) and \(u\) coefficients). At \(c=0\) the two irreducible factors are the parabolas \(u-u_j=\pm\sqrt{-1/3}((s-s_j)^2+2\kappa)\); sharing a parabola forces the sign, the centre in \(s\), and the centre in \(u\) to agree, in that order. A parabola cannot be a component of one of the irreducible quartics. Thus \(\mathcal E/K\) is unramified at every finite affine divisor; it is tame also at infinity, because it is contained in a prime-to-\(p\) splitting extension.

Here is a one-variable argument that this forces \(\mathcal E=K\). Regard \(\mathcal E/K\) first over \(k(s)(u)\). Over the geometric constant field \(\overline{k(s)}\) there can be no finite ramification in \(u\): normalization over the \(u\)-line is finite étale on the affine line, since the finite places are precisely the horizontal-over-\(s\) affine divisor places just paid, and finite étaleness persists under constant base change. A tame connected cover of the projective line branched at most at infinity has degree one by Riemann–Hurwitz (the total contribution there is at most degree minus one). Thus \(\mathcal E=C(u)\) with \(C/k(s)\) finite separable: pass to the relative algebraic closure of \(k(s)\) in \(\mathcal E\), over which the function field is regular, then apply the geometric degree-one statement. If \(C/k(s)\) is nontrivial, Riemann–Hurwitz over the algebraically closed \(k\) again gives a finite ramified point \(s=a\) (tameness remains, or follows by the Gauss valuation after adjoining transcendental \(u\)). Its index is unchanged after adjoining \(u\); this contradicts unramifiedness at that affine divisor. So the extension is trivial, as claimed.

Now \(n(m)\in K^2\) has no affine poles: for each affine prime divisor choose the anchor group whose leading coefficients are units there, making its five \(w_j\) integral, and use their linear readback. A rational function on the affine plane with no codimension-one poles is a polynomial (unique factorization). Thus \(Z\) is contained in the graph of a polynomial map for the actual source rows. Repeat in the reverse direction on the target side to obtain two actual dense collections with polynomial moment maps. The coordinate degrees needed below are uniformly bounded: from the score identity we obtain their explicit expressions immediately. The complete rectangle holds between these collections, since only further vertex restrictions were taken.

## 4. Score-preserving maps and the impossible numerical relation

A dominant polynomial moment map \((s,u)\mapsto(\sigma,\theta)\) on a chosen component must satisfy \(\Phi(\sigma,\theta)=\Phi(s,u)\) identically, because the score equation was part of the component construction. In the polynomial ring put \(L=3u-s^2+2\kappa\) and \(L'=3\theta-\sigma^2+2\kappa\). The two factors \(s,L\) are irreducible and coprime, and \(\sigma L'=sL\). Dominance excludes constant \(\sigma\) or constant \(L'\), so the map in these coordinates is one of
\[
  (\sigma,L')=(A s,A^{-1}L)
       \quad\hbox{or}\quad
  (\sigma,L')=(A L,A^{-1}s),\qquad A\ne0.                      \tag{2}
\]
Both maps have bounded degree. The old equation \(F(\Lambda_+,\Lambda_-)=0\) now holds as a polynomial identity in the two independent source and two independent target moment coordinates: for each retained target the polynomial in the source plane vanishes on \(>C_d p\) distinct actual source moments and is identically zero, then apply the same grid bound to each coefficient on the retained target plane.

Write source/target upper moments \((s,u)\), \((v,w)\), and the two nonzero map scales \(A,B\). Since \(\Lambda_+\) depends on \(u,w\) only through \(u-w\), algebraic dependence forces \(\Lambda_-\) also to be independent of their simultaneous shift: over \(k(s,v,u-w)\) any polynomial with positive degree in the remaining free variable is transcendental. A single swapped map (second type in (2)) is impossible: the top \(u,w\)-degree four term of \(\Lambda_-\) is \(108A^4u^4\) if the source alone swaps, or \(108B^4w^4\) if the target alone swaps. If both swap, the top homogeneous term is
\[
 81\big((Au-Bw)^4+(A^2u^2-B^2w^2)^2/3\big).
\]
It cannot be a multiple of \((u-w)^4\). Comparison of \(u^4,u^3w,uw^3\) gives \(B/A=4/3\) and \(A/B=4/3\), forcing \(p\mid7\); comparison also with \(u^2w^2\) gives \(B^2/A^2=3/2\), forcing \(p\mid5\). This is impossible.

For two nonswapped maps the lower sum is \(As\) and the lower square sum \(u/A+b_A s^2+c_A\), where
\[
 b_A=(A^3-1)/(3A),\qquad c_A=2\kappa(1-A)/(3A),
\]
and similarly on the target. Independence of the common \(u,w\) shift now forces \(A=B\), by its quadratic coefficient \(3(A^{-1}-B^{-1})^2\). Independence of the common \(s,v\) shift forces \(b_A=0\): with \(s-v\) and \(u-w\) fixed, the coefficient of \((s+v)^2\) in the lower profile is \(3b_A^2(s-v)^2\), whereas the upper profile is independent of \(s+v\). Hence \(A^3=1\), and
\[
 \Lambda_- = A\Lambda_+ +4\kappa(A^2-A)(s-v)^2+4\kappa^2(1-A).
\]
The variable \((s-v)^2\) is algebraically independent of \(\Lambda_+\) (the latter still contains \(3(u-w)^2\)), so if \(\kappa\ne0\), then \(A=1\). Both maps would be the identity, contradicting raw privacy in each real record. If \(\kappa=0\), the lower moments have \((s',u')=(As,A^2u)\), meaning that the actual lower root pair is the upper pair multiplied by \(A\). Since \(A^3=1\), their individual cubic scores repeat, contrary to signed-score privacy. This exhausts both geometries and proves (1).

## 5. Scope and replay

The argument excludes a fixed bounded-degree *numerical* relation on the genuine common first-prime Cartesian reservoir. It does not turn a set of same signs into a bounded-degree numerical relation: testing a quadratic-character equality is an exponent-\((p-1)/2\) equation, not a bounded-degree one. No unrestricted cross-shore sign product upper or main scalar proof follows here.

[Regression](../experiments/check_support_two_shore_numerical_curve_rigidity.py) verifies the polynomial score-preserving maps and the swap coefficients over the integers, checks the exact separated-rank expression on actual fixed-\((101,1999800)\) integer rows, and checks the pure scaling obstruction when score privacy is intentionally removed. It is an independent algebra check, not a finite approximation of the ramification proof.
