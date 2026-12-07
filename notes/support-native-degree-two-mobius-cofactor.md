# Double elliptic native covers with a connected score fibre

**Unrestricted \(E_8\) remains open.** This is a characteristic-zero whole-surface receiver, under the hypotheses below. It does not produce an algebraic surface from the original positive stock or control the number of surfaces when they have not already been supplied.

Let \(f(z)=z^3+\kappa z\), with fixed integer \(\kappa\); let \(A\subset [1,M]\cap\mathbb Z\), \(|A|=n\), and \(L=M^{o(1)}\) with fixed degree and \(\kappa\) constants understood. Fix an actual nonzero integer \(C\). On a geometrically integral, rationally defined, degree-\(\le D\) surface \(S\) of true rows \((x,y,u,v)\), put
\[
 a=f(x)-f(y),\quad b=f(u)-f(v)=a-C,\qquad
 j=x-y,\quad k=u-v.
\]
Keep nonzero scores \(a,b\). Let \(F_0\) be the relative algebraic closure of \(\mathbb Q(a)\) in \(\mathbb Q(S)\), and \(X/F_0\) the proper smooth connected generic score fibre. These are the conventions of [the small-genus native receiver](https://github.com/Su-long-ai/math/blob/675ae3a2/notes/original-small-genus-native-surface-fibres.md), not fibres with a raw head fixed.

**Claims.**
1. If both native elliptic projections of \(X\) have degree two and \(F_0=\mathbb Q(a)\), then \(S\) has \(O_{\kappa,D}(Ln)\) true rows. This includes genus four and five.
2. If both degrees are two and the genus is three, the same bound holds over **any** \(F_0\). This part does not assume geometrically connected fibres over the original \(a\)-line.
3. Independently of genus or Stein degree, the same bound holds on a bounded-degree whole surface with a true nonconstant fractional-linear relation between \(a/j\) and \(b/k\) **over \(\mathbb Q(a)\)**. A fractional-linear relation over an unspecified extension of \(\mathbb Q(a)\), or a relation after translating a native elliptic origin by a moving point, is not the hypothesis.

A nondominant chord-plane projection is already paid: its points lie on a degree-bounded planar curve, giving \(O_D(n)\) actual ordered roots on that side; the other chord score is determined and its integer roots cost \(L\) by the gap divisor. Likewise the singular locus of \(S\), or a bounded-degree exceptional curve in \(S\), contains only \(O_D(n)\) true rows. One way to see the latter is to use a nonconstant raw coordinate on each irreducible component, and intersect its coordinate hyperplanes with the curve.

## 1. Two degree-two covers, involutions, and shared branch points

The actual chord models are
\[
 E_a:\ Y^2=H^3-12\kappa H^2-432a^2,\quad
 H=12a/j,\quad Y=36a(x+y)/j,
\]
and similarly for \(E_b\). Write \(\pi_a,\pi_b\) for the native projections. Their Jacobian cross-homomorphisms are zero unless we are in a previously paid case. For nonpure \(f\), this follows from the translated finite sets of nonintegral \(j\)-places of \(E_a,E_b\) (same source as above, §1). In the pure case, over the algebraic-constant extension of \(F_0\), either the two score cube classes are dependent and [the existing §3](https://github.com/Su-long-ai/math/blob/675ae3a2/notes/original-small-genus-native-surface-fibres.md#3-from-a-geometric-cube-relation-to-a-true-integer-price) gives the physical bound, or the cubic-twist descent there gives zero Hom. For \(F_0=\mathbb Q(a)\), the pure classes are independent by valuations at \(a=0,C\).

For degree two the deck involution \(s_i\) acts on \(J_X\) by \(\pi_i^*\pi_{i*}-1\). Zero cross-Hom makes the two actions commute. They are distinct, since their invariant differential lines are the two distinct elliptic factors. Faithfulness of the standard map \(\operatorname{Aut}(X)\to\operatorname{Aut}(J_X)\) for genus at least two (e.g. strong Torelli cited in the native receiver) gives a Klein-four action on \(X\). Genus below two is already excluded by orthogonality and the existence of both elliptic maps. The quotient \(Z=X/\langle s_a,s_b\rangle\) has genus zero, since there are no jointly invariant differentials, and has an \(F_0\)-point from the origin of \(E_a\). Thus \(Z\simeq\mathbb P^1_{F_0}\). The original curve is the normalized fibre product of the two distinct quadratic extensions \(F_0(E_i)/F_0(Z)\).

Each double cover \(E_i\to Z\) has four geometric branch points. If \(r\) of them are shared, each of the \(8-r\) branch points for \(X\to Z\) has inertia two and contributes two to Riemann–Hurwitz (cyclic tame inertia cannot be Klein four). Hence \(g(X)=5-r\). For genus three, the two shared points form a Galois-stable unordered pair. They lift uniquely to two points fixed by the descended involution on each \(E_i\). A genus-zero-quotient involution of an elliptic curve with origin is \(P\mapsto T-P\): subtract its value at the origin to get an automorphism fixing the origin and use the induced action \(-1\) on differentials. The two fixed points therefore differ by nonzero two-torsion. This difference is rational over \(F_0\), since swapping the points negates their difference without changing it. Thus both actual chord curves have nontrivial rational two-torsion over \(F_0\).

Its coordinates give \(t=12a/H\), \(t^3+4\kappa t=4a\), and a corresponding \(t'\) for \(b\). These monic roots lie in \(\mathbb Q(S)\), so are regular on the smooth rational locus and take integer values at genuine integer rows. The nonzero equation
\[
 (t-t')(t^2+tt'+t'^2+4\kappa)=4C
\]
has only \(L\) integer solutions: choose the first factor as a signed divisor, solve the remaining quadratic, whose leading coefficient is nonzero. Each resulting \(a,b\) has \(L\) lifted chord pairs. This proves claim 2 without fixing the Stein field.

## 2. The unextended rational score field has no nonzero section

For \(\kappa=0\), adjoining \(r\) with \(r^3=a\) makes the model constant, \(Y_0^2=H_0^3-432\), over the rational field \(\mathbb Q(r)\). Any such point is constant because there is no nonconstant map from \(\mathbb P^1\) to an elliptic curve. If \(H_0\ne0\), its original coordinate \(r^2H_0\) does not descend to \(\mathbb Q(a)\). If \(H_0=0\), \(Y_0^2=-432\) has no rational solution. Thus \(E_a(\mathbb Q(a))=\{O\}\).

For \(\kappa\ne0\), the geometric elliptic surface is rational: factor \(Y^2+432a^2=H^2(H-12\kappa)\) on the left over \(\overline{\mathbb Q}\) and eliminate one of the two linear factors. Its minimal fibres are \(I_2\) at \(a=0\), two \(I_1\) at the roots of \(16\kappa^3+27a^2\), and \(IV^*\) at infinity. Indeed its discriminant is \(-2985984a^2(16\kappa^3+27a^2)\) and \(c_4=2304\kappa^2\); after \(H'=z^2H,Y'=z^3Y,z=1/a\), removing the quadratic term gives orders \(4,4,8\) for \(a_4,a_6,\Delta\), respectively. By the Kodaira table and Shioda–Tate (Schütt–Shioda, [Elliptic Surfaces](https://arxiv.org/pdf/0907.0298), §4.5 and Cor. 6.13), the geometric Mordell–Weil rank is \(10-2-1-6=1\). Here the Picard number of the rational surface is ten, also read from its Euler number \(2+1+1+8=12\).

The geometric function-field torsion injects into the product of fibre component groups, of orders two and three (ibid. Lemma 7.3 and Cor. 7.5). There is no geometric function-field two-torsion by \(t^3+4\kappa t=4a\) and the degree of a composite rational map. The three-division polynomial would require
\[
 H^3(H-16\kappa)=1728a^2(H-4\kappa).
\]
A nonconstant rational \(H(a)\) would give degree \(4\deg H\) in place of degree two; the rational function on the left after division by \(H-4\kappa\) is reduced because \(\kappa\ne0\). Constant \(H\) cannot solve the equation either. The geometric function-field group is therefore torsion free. Its nonzero section \((0,12\sqrt{-3}a)\) spans the rationalized rank-one group and is taken to its negative by constant conjugation. There is no fixed nonzero vector, so \(E_a(\mathbb Q(a))=\{O\}\) for nonpure \(f\) also.

Apply the same result to \(b=a-C\). Under the trivial-Stein hypothesis, both descended involutions in §1 are inversion. Both native \(H\)-functions are then degree-one coordinates on the *same* \(Z\): they differ by an element of \(\mathrm{PGL}_2(\mathbb Q(a))\). In terms of actual unshifted cofactors this is precisely the independent receiver in §3.

## 3. The exact unshifted cofactor receiver

The identity on the true surface is
\[
 Q_2=\frac{A(a)Q_1+B(a)}{D_1(a)Q_1+E(a)},\qquad
 Q_1=a/j,\quad Q_2=b/k ,
\]
where the four coefficients are rational in \(a\), and \(AE-BD_1\ne0\). Equivalently
\[
 k=(a-C)\frac{D_1(a)a+E(a)j}{A(a)a+B(a)j}. \tag{1}
\]
We may bound degrees and clear denominators with coefficient heights \(M^{O_{\kappa,D}(1)}\) without assuming a height for the supplied surface. In fact the image of \(S\) under the degree-bounded polynomial map to \((a,j,k)\) has bounded degree and is the irreducible graph hypersurface of (1) on the generic \((a,j)\)-plane. Its primitive minimal polynomial \(U(a,j)k-V(a,j)\) has degree at most one in \(j\) separately in \(U,V\). On the nonzero-gap chart the map from raw rows is finite: for fixed gap and score each raw midpoint satisfies a monic quadratic after inverting the gap. Any equally low-degree equation not proportional to the minimal equation therefore vanishes along a bounded-degree curve or a smaller set of true rows, which has \(O_{\kappa,D}(n)\) points. If there are more true rows, the kernel of evaluations of monomials through the degree of the minimal equation is one-dimensional. Fixed-size integer minors give the claimed polynomial height, and division by \(a\) and \(b\) recovers coefficients in (1) with bounded degrees and polynomial height. If there are fewer rows, we are done. Finitely many \(a\)'s at poles, determinant zeros, or excluded specializations cost \(L\) per score by exact chord divisors.

Fix a true first head \(x\), so \(a=P_x(j)=j(j^2-3xj+3x^2+\kappa)\). A reduced rational formula \(k=W_x(j)/V_x(j)\) with nonconstant denominator over \(\mathbb Q(x)\) costs only \(L\) rows per \(x\), except boundedly many \(x\). For each good \(x\), clear common coefficient denominators, and \(V_x(j)\) divides \(W_x(j)\), so divides their nonzero integral resultant up to an equally permissible constant. It has divisor-many signed values; a nonconstant bounded-degree polynomial reads \(j\) back from each, and the remaining chord at \(b=P_x(j)-C\) costs \(L\). Excluded \(x\)'s cost \(Ln\) in total, by choosing their upper mate and using the exact lower score. All symbolic specializations and resultants use bounded degree, polynomial-height polynomials.

* If \(A,B\ne0\), the graph \(j=-aA(a)/B(a)\) gives a genuine finite pole in \(j\) over \(\mathbb Q(x)\). Along it \(j\ne0\) generically, and \(P_x(j)=a\) is a quadratic in \(x\). No component dominating \(a\) can have \(x\) constant, since this would give a rational inverse to a cubic \(P_x\). Hence some component dominates \(x\), and the numerator in (1) does not vanish on it by the nonzero determinant. If \(A=0,E\ne0\), exchange the two shores and apply the same argument to the inverse Möbius relation.
* If \(A=E=0\), write \(jk=W(a)=abD_1/B\). A finite pole \(a_0\) of \(W\) gives a pole of \(k=W(P_x(j))/j\): the generic cubic \(P_x(j)=a_0\) has three distinct roots (its repeated-root condition is \(f(x)-a_0=f(c)\) for a critical point \(c\) of \(f\)), at least one nonzero. Otherwise \(W\) is polynomial. If \(W(0)\ne0\), use the pole at \(j=0\); if \(W(C)\ne0\), exchange shores and use \(k=0\). In the remaining case \(W=abW_0(a)\) with \(W_0\) polynomial, and \(Q_1Q_2W_0(a)=1\). Thus both integer cofactors divide the fixed polynomial-height coefficient denominator of \(W_0\). Fixing a cofactor prescribes \(x^2+xy+y^2\), a norm in the fixed Eisenstein field, giving \(L\) upper chords by ideal divisors and its finite units; the zero norm does not occur on the live chart. Then the exact other score gives \(L\) lifts.
* If \(B=0\), then \(A,E\ne0\). Write \(k=R_0(a)+jR_1(a)\), \(R_0=bD_1/A,\ R_1=bE/(aA)\ne0\). A finite pole of either coefficient survives at some generic root of \(P_x(j)=a_0\), since a nonzero leading polar coefficient is at most affine-linear in \(j\). Otherwise both are polynomials. Their composite \(K_x(j)\) is nonconstant: the degrees of its two nonzero summands differ modulo three. If \((R_0(C),R_1(C))\ne(0,0)\), \(K_x\) and \(P_x-C\) are coprime over \(\mathbb Q(x)\). A common root would have to be a fixed \(j_0\) with \(P_x(j_0)\equiv C\ne0\), impossible. Since the actual integer \(k=K_x(j)\) divides \(P_x(j)-C\), the integral resultant after clearing coefficients gives \(L\) possible \(k\), and hence \(j\). Finally if both values at \(C\) vanish, \(k=b(S_0(a)+jS_1(a))\) for rational polynomials \(S_i\). The integer cofactor \(Q_2\) divides their fixed common coefficient denominator. Use the lower Eisenstein norm as above, then the upper exact score.

All these receivers act on unchanged rows. If a collection of at most \(J\) such surfaces is given independently for each real \(C\), its original squared-roster contribution is bounded by \(O_{\kappa,D}(LJn\sum_C U_C)\), where \(U_C\) is the full four-root roster size, hence by \(O_{\kappa,D}(LJn^5)\). This conditional statement does not supply those surfaces. It does not include unknown-degree native covers, or claims of generic trivial Mordell–Weil after a Stein base change.

Regression: [check_native_degree_two_mobius.py](../experiments/check_native_degree_two_mobius.py) tests exact Weierstrass and division-polynomial identities, resultant/divisor terminals, and genuinely disjoint four-root compatible fibres with branch overlaps zero and one.
