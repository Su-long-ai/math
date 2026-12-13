# A three-tap algebraic receiver when both fitted profiles are piecewise cubic

**Conditional receiver on the actual common field, not a fitted-profile supplier.** In the genuine three-jet stencil, two simultaneous score coordinates suffice if the one-variable profiles on each tap are cubic on subpower many pieces. The input carry in the second score coordinate can still be completely arbitrary. This does not infer low polynomial degree from a small additive defect palette.

## Setup and conclusion

Work in \(\mathbb F_P\), \(\mathrm{char}>5\), with \(f\) an actual cubic of nonzero leading coefficient. Let \(t=u_0\) and \(u=u_1\) be the first two raw jet coordinates at zero. Use three distinct nonzero ordinary tap evaluations as raw coordinates; rescale each by its nonzero Lagrange coefficient at zero, to write them as \(x_1,x_2,x_3\) with
\[
             t=x_1+x_2+x_3,\qquad u=L_1(x_1,x_2,x_3),
\]
where \(L_1\) is fixed and not proportional to \(t\). Rescaling in this way does not affect collision energies or one-variable degrees. In the actual model at \(k=3\), \(n=P^{3/2+o(1)}\).

Suppose some subroster of the actual raw words obeys two coordinate equations
\[
 f(t)=F_1(x_1)+F_2(x_2)+F_3(x_3),\qquad
 K(t)+f'(t)u=G_1(x_1)+G_2(x_2)+G_3(x_3).                       \tag{1}
\]
Here \(K:\mathbb F_P\to\mathbb F_P\) is arbitrary, including the genuine raw-to-score carry; each \(F_i,G_i\) is assumed to be a polynomial of degree at most three. Use the raw one/two-coordinate energy bounds of [the actual simultaneous stencil](../checkpoints/original-adjacent-moduli-and-common-field-stencils.md#4-multiple-taps-actual-carries-and-the-two-simultaneous-energy-tests) on every required pair of ordinary taps, the pairs \((t,x_i)\), and the actual two-jet \((t,u)\) at zero.

Then the subroster has \(P^{5/4+o(1)}=n^{5/6+o(1)}\) elements at most. The same result holds when the pair \((F_i,G_i)\) restricts to cubics on each of a subpower list of arbitrary pieces in each tap: fix one piece per tap and sum the uniform bound. No regularity of the pieces or of the original physical alphabet is required. A subroster of size \(n^{1-o(1)}\) therefore cannot satisfy such a profile assumption.

**Two simple budgets.** \(O(1)\) prescribed \(t\)-rows cost at most \(P^{1+o(1)}\) by the single-axis collision estimate. A relation confining a pair of allowed tap/jet labels to \(O(P)\) possible vectors costs at most
\[
 O(P)^{1/2}\big(P^{3/2+o(1)}+P^{1+o(1)}\big)^{1/2}
                    =P^{5/4+o(1)}
\]
by the two-axis estimate. A bounded number of curves or exceptional affine pair relations may be paid this way. In particular this holds over the algebraic closure when an affine pair relation contains any \(\mathbb F_P\)-points. All remaining intersections below have bounded geometric count for each \(t\), contributing only \(O(P)\).

## 1. Classify affine line components of the first equation

On the plane \(\sum x_i=t\), write
\[
 H_t=f(t)-\sum_i F_i(x_i),\qquad
 J_t=K(t)+f'(t)L_1(x)-\sum_i G_i(x).
\]
In two coordinates \(x_1,x_2\), the homogeneous forms \(x_1^m,x_2^m,(-x_1-x_2)^m\) are linearly independent for \(m=2,3\). Hence if some \(F_i\) has maximal degree \(m\in\{2,3\}\), the top homogeneous degree \(m\) of \(H_t\) is nonzero and independent of \(t\), with at most \(m\) geometric directions at infinity. A reducible affine quadratic or cubic has a line component.

For a **simple** direction \(d\) of that leading binary form, use a line \(x=t s+b v+\lambda d\) with \(\sum s_i=1,\ \sum d_i=\sum v_i=0\), and \(d,v\) independent. The coefficient of \(\lambda^{m-1}\) in \(H_t\) is affine in \(t,b\), with nonzero coefficient in \(b\) by simplicity. Thus the line intercept \(b\) is affine in \(t\). Substitute: all remaining conditions are polynomials in \(t\) of degree at most three. Either they hold for \(O(1)\) \(t\)'s or all these lines lie on a common affine **plane component** of \(H=f(\sum x_i)-\sum F_i(x_i)\).

Such a plane cannot have the four restrictions of \(t,x_1,x_2,x_3\) all with nonzero, pairwise nonproportional linear parts. On a two-dimensional plane, the cubes of four distinct directions are linearly independent by the degree-three Vandermonde determinant (choose coordinates avoiding their points at infinity). The top cubic from \(f(t)\) cannot cancel against the other three. This also covers \(m=2\), when it is the only degree-three term. A constant coordinate is one of the allowed tap/zero-axis exceptions, and two proportional directions give an affine relation between the corresponding pair. Therefore every persistent plane is paid by the stated budgets. In particular no unspecified curve coefficient assumption is being used here.

Next consider a **multiple** direction \(d\), \(\sum_i d_i=0\). Write \(A_i,B_i,C_i\) for the cubic, quadratic, and linear coefficients of \(F_i\).

* If \(m=3\), multiplicity implies \(A_i d_i^2=\xi\) is constant in \(i\). For \(\xi\ne0\), the \(\lambda^2\) coefficient on a line is, up to sign, \(3\xi t+\sum_i B_i d_i^2\), allowing at most one \(t\). If \(\xi=0\), there is only one nonzero cubic coefficient, say \(A_3\), and \(d\) is proportional to \((1,-1,0)\). The line has \(x_3\) fixed. If \(B_1+B_2\ne0\) there is no component. If \(B_1=-B_2\ne0\), the linear coefficient in \(\lambda\) forces \(x_1+x_2\) to a fixed value, i.e. \(x_3=t-\text{constant}\), an allowed pair relation. If \(B_1=B_2=0\), equality of the two linear coefficients \(C_1,C_2\) is necessary. With that equality \(H_t\) depends only on \(t,x_3\), and a nonzero cubic in \(x_3\) gives at most three values for each \(t\). This is a single allowed pair graph, not an individual-line sum.
* If \(m=2\), multiplicity means \(B_i d_i=\xi\) is constant in \(i\). For \(\xi\ne0\), the analogous linear coefficient is \(2\xi t+\sum_i C_i d_i\), so only one \(t\). If \(\xi=0\), there is only one nonzero quadratic coefficient, say \(B_3\), the direction is again \((1,-1,0)\), and the linear coefficient forces \(C_1=C_2\). The remaining equation depends only on \(t,x_3\), with at most two \(x_3\)'s per \(t\).

This handles all reducible \(H_t\) for \(m\ge2\), including the repeated leading directions, by finitely many pair budgets and finitely many \(t\)-rows.

## 2. Nonreducible quadratic and cubic slices

If the remaining \(H_t\) is geometrically irreducible cubic and has a common component with \(J_t\), then \(J_t=\gamma H_t\), allowing \(\gamma=0\) if \(J_t\) is the zero polynomial. The top homogeneous forms make \(\gamma\) independent of \(t\), or else this equality is impossible. Then \(\sum_i (G_i-\gamma F_i)(x_i)\) must be affine on the slice. The three leading direction powers for both degrees three and two are independent, so every \(G_i-\gamma F_i\) is affine. The linear part in \(x_1,x_2\) now requires \(f'(t)\) times the fixed nonzero restriction of \(L_1\) to \(\sum x_i=0\) to equal one fixed vector. This allows at most two \(t\)'s.

For geometrically irreducible quadratic \(H_t\), if \(J_t\) has degree at most two the same argument applies (the cubic coefficients of all the \(G_i\) vanish by leading direction independence). If \(J_t\) has a nonzero cubic head and \(H_t\) divides it, the quotient is \(L(x_1,x_2)+\gamma(t)\). The homogeneous linear \(L\ne0\) is fixed by the cubic/quadratic heads. Comparing degree-two coefficients shows \(\gamma(t)\) is affine in \(t\), since both the degree-two coefficients of \(J_t\) and the degree-one coefficients of \(H_t\) are at most affine in \(t\). Now compare the degree-one coefficients. On the product side, \(L\) multiplies the constant \(f(t)-\sum F_i(t s_i)\), which has a nonzero cubic coefficient; the additional term \(\gamma(t)\) times the degree-one part of \(H_t\) has degree at most two in \(t\). On the \(J_t\) side (regardless of \(K(t)\)) the degree-one coefficients have degree at most two in \(t\), from \(f'(t)\) and the \(G_i\). Thus equality holds only for \(O(1)\) \(t\)'s. After the already paid rows, Bézout gives at most nine remaining geometric points per \(t\).

## 3. When all three first profiles are affine

Write the first equation as \(v(x)=f(t)-c_0\) for a fixed linear \(v\). If \(v\) is proportional to \(t\), it allows only \(O(1)\) \(t\)-rows. Otherwise let \(d\ne0\) span the common kernel of \(t,v\); choose fixed \(s,r\) with \((t,v)(s)=(1,0)\), \((t,v)(r)=(0,1)\). The line in the first equation is
\[
                    x=c(t)+\lambda d,\qquad c(t)=s t+r(f(t)-c_0).
\]
For the second equation to hold identically on this line, its coefficients in \(\lambda\) must all vanish. The cubic coefficient is constant; the quadratic coefficient is a polynomial of degree at most three in \(t\). If these do not vanish identically, there are at most three exceptional rows. If they do, let \(D_i\) be the cubic coefficient of \(G_i\). The vector \((D_i d_i^2)_i\) annihilates \(d\) by the cubic coefficient, and annihilates \(s,r\) by the linear and cubic-in-\(t\) parts of the quadratic coefficient. These three vectors form a basis, so \(D_i d_i^2=0\) in each slot. Only the quadratic and linear terms of the active \(G_i\)'s can now enter the coefficient of \(\lambda\). That coefficient is a linear combination of \(1,t,f(t)\) and \(-f'(t)L_1(d)\), with fixed coefficients. The four scalar polynomials \(1,t,f(t),f'(t)\) are linearly independent. Thus either only \(O(1)\) whole lines survive, or \(L_1(d)=0\). In the latter case \(u=L_1(x)\) belongs to the span of \(t,v\); as \(u\) is not proportional to \(t\), the first equation puts the actual \((t,u)\) zero-jet on a single polynomial graph of size \(P\), paid by its joint collision estimate. Every other line contributes at most three isolated points. This completes the asserted receiver.

**Boundary.** A full-domain small-defect CRT section does not by itself imply a subpower piecewise-cubic realization. Finite-dimensional digit boxes and staircases remain possible at that abstraction. The significance of (1) is that the second actual score jet, with its genuine arbitrary carry \(K\), is sufficient for a rigorous power contradiction *if* one can regularize the jointly fitted one-variable profiles to this degree-three class. Neither that regularization nor the unrestricted scalar eighth-moment bound is proved here.

[Higher matched-degree polynomial extension](support-astra63-higher-degree-three-tap-jet-receiver.md): maximum first-fit degree any fixed \(m\ge4\), with second fits of degree at most \(m\).

[Finite GitHub Actions calibration](https://github.com/Su-long-ai/math/actions/runs/49119718197/job/151098003638) passed eight pure/nonpure-head cases at \(P=43\), choosing the second-jet carry adversarially on every row after taking the maximum possible fibre. It exercised persistent pair planes, two repeated head types, pair-graph and zero-jet graph exceptions, and a quadratic head dividing the cubic leading part. No unpaid row exceeded the Bézout cap in these examples. These are finite checks on the conditional receiver only.
