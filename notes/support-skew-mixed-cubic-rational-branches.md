# Rational branches of a genuine skew-base mixed cubic on the fixed-level roster

This is a conditional whole-roster **surface input**, not evidence that positive excess lies on the surface. It handles the rationally split portion and the entire genus-zero **one-geometric-pole physical** portion of the width-one mixed cubic left after the two skew boundary lines. It does not bound every irreducible moving genus-one or hyperelliptic branch.

Work with the fixed integral depressed cubic \(f(X)=X^3+\kappa X\), an actual root set \(A\subset[-O(M),O(M)]\), \(n=|A|\), and nonzero \(t\) at height \(M^{O(1)}\). An actual row has directed upper chord \((x,y)\), lower chord \((u,v)\), nonzero scores \(G=f(x)-f(y)\), \(I=f(u)-f(v)=G-t\), nonzero raw gaps \(j=x-y,\ k=u-v\), and actual quotients and lower sum
\[
 U=G/j,\quad V=I/k,\quad S=u+v,\qquad
 4V=k^2+3S^2+4\kappa .
\]
All these labels are genuine integers; \(jU-kV=t\). The usual nonzero exact binary-score divisor bound is used throughout. A fixed exact \(V\) has \(M^{o(1)}\) actual lower chords, since the last equation is a positive definite quadratic norm (the zero right side of \(k^2+3S^2=4(V-\kappa)\) is harmless). A fixed \(k\) has at most \(n\) lower chords; then its known exact \(I\) reads the complementary upper chord by divisors.

In homogeneous coordinates \((j,G;k,G-tW)\), all homogeneous cubic monomials vanishing on the two skew boundary lines have bidegree \((2,1)\) or \((1,2)\). Thus after setting \(W=1\), replacing \(G=jU,G-t=kV\) and cancelling the genuine nonzero \(jk\), a supplied such cubic is
\[
 j A(U,V)+k B(U,V)=0,\qquad
 A=a_1(U)V+a_0(U),\quad B=b_2(U)V^2+b_1(U)V+b_0(U),
\]
where \(\deg a_i\le2,\ \deg b_i\le1\). A nonzero scalar factor is irrelevant; bounded-degree coefficients may have polynomial height. The single-bidegree case itself factors through the two true quotients and is not needed below. We say “physical curve” to mean a curve with the lower sum \(S\) adjoined, not just its quotient projection.

## 1. Rationally split upper-head branch

Let \(U_x(J)=J^2-3xJ+3x^2+\kappa\), and \(R_x(J)=J U_x(J)-t=f(x)-f(x-J)-t\). In the actual row, multiplication by \(V\ne0\) and \(kV=R_x(j)\) give
\[
 [j a_1(U)+R_x(j)b_2(U)]V^2+
 [j a_0(U)+R_x(j)b_1(U)]V+
 R_x(j)b_0(U)=0. \tag{1}
\]
Over \(\mathbb Q(x)\), \(R_x(J)\) is irreducible. A rational root would make \(f(x)-f(y)=t\) with \(y\in\mathbb Q(x)\). Monicity makes \(y\in\mathbb Q[x]\), and comparison of degrees gives \(y=x\) after the cubic and quadratic coefficients, impossible at \(t\ne0\). For **actual integer** \(x\) a reducible \(R_x(J)\) likewise gives an integer \(y\), so the fixed nonzero binary difference bound allows only \(M^{o(1)}\) such \(x\) globally. Exposing any one genuine upper mate and then lifting the lower chord fixes this whole exceptional part at \(M^{o(1)}n\).

Suppose the nonzero \(V\)-polynomial (1) splits over \(\mathbb Q(x,J)\) into linear factors, allowing a degree drop to one; a factor \(V=0\) contributes no actual rows. After omitting a fixed finite list of exceptional actual heads where the rational formulas lose their generic degrees, the actual \(V\) and \(k=R_x/V\) lie on one of at most two rational-function branches in \(J\). If either reduced denominator is nonconstant in \(J\), the integrality of that rational function at an actual \(j\) implies its denominator divides its numerator, hence a fixed nonzero evaluated Sylvester resultant after the coefficients have been cleared. This gives \(M^{o(1)}\) actual \(j\)'s for the fixed \(x\); any lost \(j\) that is a zero of one of the bounded-degree formulas is also thin by its exact upper score.

Here and below coefficient bounds are uniform at bounded degree. For example, clear the fixed coefficient denominators in (1). If its discriminant is a square in \(\mathbb Q(x,J)\), a square root of that polynomial lies in \(\mathbb Q[x,J]\) by unique factorization. Its degree is bounded; its rational coefficients have polynomial height by evaluation on a bounded integer grid, taking rational square roots of the bounded-height values, and interpolation. Rational root formulas, cancellation, and exceptional coefficient or resultant polynomials then have polynomial height by bounded-degree elimination. Exceptional specialization means membership in a bounded finite root list of nonzero polynomials in \(x\), not an assertion about density.

If both \(V(J)\) and \(k(J)\) are polynomials over \(\mathbb Q(x)\), then \(Vk=R_x\) implies one is in \(\mathbb Q(x)\). A fixed value \(V=V(x)\) gives only divisor-many actual lower chords at each head by the positive norm. For \(k=K(x)\), a nonconstant reduced denominator in \(x\) gives divisor-many actual heads by its resultant, and a constant \(k\) pays all rows by the fixed-gap bound already stated. The remaining case is a nonconstant rational polynomial \(K(x)\). Fix the **actual upper mate** \(y\). After clearing a constant denominator, an actual nonzero \(k=K(x)\) divides the fixed resultant of that numerator polynomial with \(f(X)-f(y)-t\); this resultant is nonzero except for boundedly many \(y\), because each fixed root \(x_0\) of the numerator asks for \(f(y)=f(x_0)-t\). At each nonexceptional \(y\) this leaves divisor-many \(k\)'s and hence boundedly many actual \(x\)'s per \(k\). For each exceptional \(y\) expose \(x\) directly. In every case the lower score is exact and has divisor-many actual lifts.

Consequently the split part is \(M^{o(1)}n\) over this supplied surface. In particular \(B(U,0)\equiv0\) is paid: then (1) is linear after cancelling \(V\). Also \(A(0,V)\equiv0\) is paid by interchanging the two true chords and replacing \(t\) with \(-t\). If (1) is independent of \(V\) but nonzero, its finitely many \(J\) roots for each nonexceptional \(x\) are covered by the same exact score decoder. All coefficients in (1) cannot be identically zero in \(x,J\) unless the supplied mixed polynomial is zero: \((J,U_x(J))\) is dominant and \(R_x(J)=JU_x(J)-t\) with \(t\ne0\).

## 2. The full rational one-geometric-pole portions, simultaneously

For an actual fixed head outside the already paid reducible and bounded exceptional lists, take a geometrically integral genus-zero component of the **full physical** curve defined by (1) and \(4V=k^2+3S^2+4\kappa,\ kV=R_x(j)\). The component must have only one geometric pole on the normalization for the joint collection \(j,k,V,S\). Non-\(\mathbb Q\)-defined components and singular rational points are harmless: there are boundedly many rational intersections with a distinct conjugate or singular points per head by bounded degree, and each such point has true bounded or divisor-many score lifts. If a \(\mathbb Q\)-defined genus-zero component has a nonsingular actual rational point, its normalization is rational over \(\mathbb Q\), and the unique joint pole is rational. Choosing it as infinity gives \(j,k,V,S\in\mathbb Q[\tau]\). This argument needs **no bound on the height of \(\tau\) or of the parameterization**.

Constant \(j\) is thin, with only boundedly many such components per head. Otherwise the tower defined first by (1) then by the lower square shows
\[
 d=[\mathbb Q(\tau):\mathbb Q(j)] =\deg_\tau j\in\{1,2,4\}.
\]
Every irreducible factor of the composed polynomial \(R_x(j(\tau))\) has degree a multiple of three: at any algebraic root \(\tau_0\), the field \(\mathbb Q(\tau_0)\) contains the root \(j(\tau_0)\) of the irreducible \(R_x\). Therefore the degrees of the nonconstant polynomial factors \(k,V\) are multiples of three. The exact positive norm implies \(\deg V=2\max(\deg k,\deg S)\) when either entry is nonconstant, with no leading-coefficient cancellation. If \(k\) were nonconstant, \(\deg k\ge3,\deg V\ge6\) and \(\deg V\) would be a multiple of six. Their sum is \(3d\), which could only be \(12\); the only possible pair \((\deg k,\deg V)=(6,6)\) contradicts \(\deg V\ge2\deg k\). Thus \(k\) is constant on the component.

Now \(3S^2=T_x(j)=4R_x(j)/k-k^2-4\kappa\). If the cubic \(T_x(J)\) had three distinct complex roots, each of their three fibres under the polynomial \(j(\tau)\) would have all its multiplicities even. Each such fibre consumes at least \(d/2\) of the finite ramification budget, while the total finite budget is \(d-1\), by the derivative of \(j\). Thus \(T_x\) has a repeated root. Writing that root as \(j_0=x-b\), this gives the **same exact condition for all such components**
\[
 f'(b)=0,\qquad 4(f(x)-t-f(b))=k(k^2+4\kappa). \tag{2}
\]
Do not count the component names. Freeze instead the true upper mate \(y\). Since the actual \(k\) divides \(f(x)-f(y)-t\), (2) gives
\[
                         k\mid 4(f(y)-f(b))
\]
in the fixed number field \(\mathbb Q(b)\) after a fixed denominator is cleared. Except for the finite \(y\) with \(f(y)=f(b)\), a nonzero polynomial-height integer norm now leaves divisor-many \(k\)'s per \(y\). Equation (2) then gives at most three actual \(x\)'s per \(k,b\), followed by the real lower-score divisor lift. At an exceptional \(y\) expose \(x\) directly. This proves \(M^{o(1)}n\) for the **union** of all such components. In particular, it is not a per-curve bound multiplied by an uncontrolled number of moving rational parameters.

A one-pole quotient curve need not remain one-pole on adjoining the genuine lower root or midpoint. Neither (1) being nonsplit nor a curve having several geometric poles or higher genus is a license to apply this one-pole argument. A prescribed bounded-height rational multipole chart can be handled separately by the [existing rational multipole bound](https://github.com/Su-long-ai/math/blob/main/notes/five-anchor-multipole-rational-curves.md); arbitrary moving nonsplit components and a supplier for the original unrestricted scalar collision problem remain open.

[Exact regression](../experiments/support-skew-mixed-cubic-rational-branches.js) checks the genuine width-one identity, recovery of the missing lower gap by the real score, an actual positive norm fixture, an actual one-place critical fixture, and the degree enumeration.
