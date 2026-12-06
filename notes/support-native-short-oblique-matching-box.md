# Quadratic energy on true oblique short parallelograms of the native matching

The unrestricted cubic eighth moment is **OPEN**. The [earlier skew affine volume theorem](https://github.com/Su-long-ai/math/blob/202c0235c202f516fce15a4b995133357326ecd5/notes/support-native-affine-lattice-matching-energy.md) already allows the two raw coordinate directions to be coupled with arbitrarily large coefficients when the basis is invertible at sufficient native primes. This is the rank-one supplement: even primes where the two directions become dependent can count toward the effective native conductor. No larger number of permissible boxes in a global cover is claimed.

## The actual statement

Use the [actual squarefree-conductor matching](https://github.com/Su-long-ai/math/blob/64c4642e5ed0d193cc16105c533583b1e0b3253f/notes/support-native-matching-pair-quotient-energy.md): physical ordered pairs \(e=(x,y)\) from its two raw palettes with \(S(x,y)=f(x)+f(y)\ne0\), \(f(X)=X^3+\kappa X\) for fixed integral \(\kappa\), and \(S(x,y)\equiv s\bmod D\). Heights including \(D\) are polynomial in \(M\), and \(L=M^{o(1)}\).

Take an arbitrarily chosen physical parallelogram parametrization
\[
 (x,y)^\top=c+A(u,v)^\top,\qquad
 0\le u<H_u,\quad 0\le v<H_v ,
\]
where \(c\in\mathbb Z^2\), \(A\in\mathrm{Mat}_2(\mathbb Z)\), and \(\det A\ne0\) over \(\mathbb Q\). Here \(H_u,H_v\) are positive integers. Put \(H=H_uH_v\), \(P=S(c+A(u,v)^\top)-s_0\), where \(s_0\) is any representative of \(s\), and
\[
 D_{\rm act}=\prod_{\substack{p\mid D,\ p>3\\ P\not\equiv0\text{ as a polynomial over }\mathbb F_p}}p.
\]
Equivalently, apart from 2 and 3 this deletes exactly the prime factors dividing the content of \(P\), not all factors of \(\det A\). If \(H\le D_{\rm act}^{1/300}\), then for all complex weights on the actual retained pairs,
\[
 \int_0^1\left|\sum_e w_e\,e(\alpha S(e))\right|^4d\alpha
            \le L\left(\sum_e |w_e|^2\right)^2.                 \tag{1}
\]
The same is true for the actual integer quotients \((S(e)-s_0)/D\). This is a symmetric power bound with \(H_u=H_v\); one may use \(H_u=H_v\le D_{\rm act}^{1/1000}\) for a conservative simple form. No bound on \(A,c\) enters the constants. Bounded \(H\) is immediate.

For each retained \(p>3\) where \(A\) has rank 1, \(P\) is a polynomial in one affine-linear parameter. It is identically zero exactly in the following case: \(s=0\bmod p\) and the image line is \(y=\eta x\), where \(\eta^3=-1\) and \(\kappa(1+\eta)=0\bmod p\). Indeed if the variable direction is vertical or horizontal, its cubic term is nonzero; otherwise write \(y=\eta x+d\). The three nonconstant coefficients give \(1+\eta^3=0\), \(3\eta^2d=0\), and \(\kappa(1+\eta)=0\), successively. The rank-zero case is just the original score of the constant point. In particular, for unit \(s\) the effective conductor uses every \(p>3\) with \(A\not\equiv0\bmod p\), irrespective of the determinant's valuation.

## A local cubic supplied by the native congruence itself

Use all ten monomials \(u^iv^j\) with \(i+j\le3\) in the evaluated matrix of the \(D\)-matching rows in this parallelogram. Every ten-row determinant is divisible by \(D_{\rm act}\), since for every one of its primes the actual polynomial \(P\) gives a nontrivial dependence. Its absolute value is at most \(10! H_u^{10}H_v^{10}=10!H^{10}\), the sum of the exponents of each variable across these columns being ten. For \(H\) beyond an absolute bound all ten-row determinants vanish as integers. Choose a maximal nonsingular minor and one additional column, producing an exact nonzero primitive integer polynomial \(F(u,v)\) of degree at most three on all the actual rows, with
\[
                    B:=\max(1,\|F\|_\infty)\le 9!H^{10}.
\]
Each minor uses a subset of columns, so it satisfies the same product-length bound. This choice does not require a rational-curve cover, and \(B\) is independent of the potentially much larger basis, center and score residue.

If \(F\) is not a smooth geometrically integral plane cubic, its rational points are on a bounded number of rational lines, conics or rational singular cubics, apart from boundedly many rational intersections of non-rational conjugate components. A nontrivial affine linear change preserves their degrees and rationality. Thus (1) is exactly the [weighted rational matching receiver](https://github.com/Su-long-ai/math/blob/24dbedc9135016ea032844ee4a8f01cd23b57eb3/notes/original-rational-matching-score-energy.md), using the original nonzero scores and Minkowski to combine components. Smaller isolated subsets are harmless by their bounded size. The remaining case is a smooth cubic \(F\).

## Affine invariants for the genuine smooth component

Write \(F=F_3+F_2+F_1+F_0\) in binary homogeneous parts and let \(\Delta_{\rm sm}\ne0\) be its projective discriminant (degree 12 in the coefficients). Outside its primes and the excluded characteristics, the reduction is geometrically irreducible. If \(p\mid D_{\rm act}\), a shared component with \(P\bmod p\) therefore requires proportionality of the two cubics. A nonzero univariate polynomial in a linear form (the rank-one chart) is never proportional to this smooth geometrically irreducible cubic. A nonzero constant \(P\bmod p\) (including rank zero) contributes no points. We need tests only for proportionality at rank-two primes.

1. **Top form.** For rank two the leading form of the real local score is \(L_1^3+L_2^3\), where \(L_1,L_2\) are independent linear forms. Its three projective roots are distinct in characteristic \(>3\). If the binary discriminant of \(F_3\) vanishes over \(\mathbb Q\), no such proportionality is possible. Otherwise no separate loss for primes dividing this binary discriminant is needed: the following necessary coefficient identities already account for every rank-two proportionality. The derivatives \(\partial_u F_3,\partial_v F_3\) are linearly independent over \(\mathbb Q\) since otherwise a binary cubic is a cube of a linear form.
2. **Quadratic depression.** If \(F_2\) lies outside the span of these two quadratic derivatives, their three coefficient columns have a nonzero determinant (degree at most 3), and its nondivisors cannot be proportional: the rank-two actual score is depressed by translating to \(x=y=0\) modulo \(p\). In the remaining case, choose a nonzero two-row minor \(\Delta\) of the derivative coefficient columns, of size \(O(B^2)\). Solve
   \[
   F_2+(a/\Delta)\partial_u F_3+(b/\Delta)\partial_v F_3=0,\qquad a,b\in\mathbb Z .
   \]
   This gives the unique depression over the rationals. At a rank-two proportionality prime, let \((\tau_1^*,\tau_2^*)\) be the actual modular depression. Cramer's numerator identities in the selected two equations give \((a,b)\equiv\Delta(\tau_1^*,\tau_2^*)\bmod p\), even at \(p\mid\Delta\). The exact change \(U=\Delta u-a,\ V=\Delta v-b\) gives
   \[
         \Delta^3 F((U+a)/\Delta,(V+b)/\Delta)=F_3(U,V)+\Lambda(U,V)+C_0
   \]
   with integral linear \(\Lambda=\lambda U+\mu V\), \(|\lambda|+|\mu|\ll B^5\) and integral \(C_0\). These bounds follow by homogeneous expansion since \(a,b,\Delta=O(B^2)\).
3. **Depressed linear form.** At a rank-two proportionality prime, the depressed top form is proportional to \(L_1^3+L_2^3\), and the cleared linear form is proportional to \(\Delta^2\kappa (L_1+L_2)\); this follows from the polynomial Cramer numerator identity, and it is the zero form if \(\Delta\equiv0\bmod p\). Hence
   \[
                       I:=F_3(\mu,-\lambda)=0\bmod p.
   \]
   This includes the case of vanishing linear form modulo \(p\). If \(I\ne0\) as an integer, it has size \(O(B^{16})\). If \(I=0\) exactly and \(\Lambda\ne0\), its primitive linear form divides \(F_3\) over the rationals.

In all cases of **nonzero** obstruction the product of primes at which shared components or bad reduction are possible divides a nonzero integer of size \(O(B^{28})\): the projective discriminant degree 12 plus the terminal invariant degree 16 is the largest competing bound. There is no separate binary-discriminant or Cramer-minor cost. Rank-one primes outside the same bad integer remain useful, even if all of the useful conductor is made from such primes. Consequently the product of transverse primes is \(\gg D_{\rm act}/H^{280}\), exceeding \(\max(H_u,H_v)\) in the claimed range for all sufficiently large \(H\). At each such prime there are at most nine common affine residue pairs by Bézout (or none if the actual restricted score minus residue is a nonzero constant). CRT gives at most \(9^{\omega(D)}=L\) \((u,v)\) residue pairs. Each lifts to at most one integer pair in the actual parameter rectangle. This is an upper on the **entire local support**, so (1) follows directly there. The earlier bound at unit score that omits the projective discriminant relies on the native curve itself being irreducible in an invertible chart. Rank-one native polynomials can be reducible even for unit score; this supplement does not omit their projective bad-reduction factors.

## When the obstruction vanishes exactly

A smooth cubic with \(\Lambda\ne0\) and \(I=0\) has
\[
               F_3(U,V)+\Lambda(U,V)=-C_0,\qquad C_0\ne0,
\]
since the zero level would have the primitive rational linear factor of \(\Lambda\). By Gauss's lemma the primitive integral linear form divides \(F_3+\Lambda\) over the integers. Its nonzero value on an actual row divides \(C_0\), leaving \(L\) possibilities. Fixing any one such value leaves a line meeting the cubic in only boundedly many points, by geometric integrality. Thus there are \(L\) actual pairs, with no exact equality needed between the localized polynomial and the physical cubic. In particular there is no rational-cube requirement on an auxiliary stride ratio.

If \(\Lambda=0\), one has a separable binary cubic at a nonzero fixed level. Over the splitting field of the binary form (degree at most 6), multiply its three geometric linear forms by bounded-degree algebraic-integer scaling factors of polynomial height. At any integral \((U,V)\) each nonzero resulting evaluation has prime-ideal support above the fixed rational primes dividing the norm of the normalization constant times \(C_0\). These constants and \(U,V\) have polynomial height in \(M\); this uses the polynomial bound on the actual box lengths, not a bound on its physical affine basis. The [bounded-degree ideal/unit count](https://github.com/Su-long-ai/math/blob/24dbedc9135016ea032844ee4a8f01cd23b57eb3/notes/original-rational-matching-score-energy.md#2-multiple-boundary-places-cost-l-points-even-when-not-rational) gives \(L\) possibilities for the ratio of two distinct evaluated linear factors. It fixes the projective pair \([U:V]\); the fixed nonzero cubic level leaves at most three scalings. This argument is uniform also when the binary cubic is not split over \(\mathbb Q\).

In either exact carrier case the full local support is \(L\), implying (1) by the trivial finite support fourth-moment bound; changing between the original score and its genuine integer quotient preserves all four-term equalities exactly.

## Scope

A union of \(J\) such skew boxes in one class costs a factor \(J^2\) in (1) after partitioning multiply-covered actual pairs. This uses the same matching and actual outer weight \(D\). Any matching with an excess power \(\eta\) retains essentially full energy after deleting a chosen union of at most \(n^{\eta/2-\epsilon}\) allowable oblique boxes. No result here supplies one of those covers, bounds cross-box energy separately, or prices the original unrestricted matchings. In particular the exterior \(D\) is not discarded.

[Regression](../experiments/check_support_native_oblique_matching_box.js) uses actual integer affine coefficients, checks exact depression and the cubic invariant after clearing rational translations, exercises the rank-one cancellation/noncancellation distinction, and includes a true two-edge matching whose affine determinant is the actual good rank-one prime. Its small field examples test the identities, not the growing-length exponent.
