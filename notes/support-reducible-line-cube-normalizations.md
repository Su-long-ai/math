# Genuine reducible pure lower lines: cube-factor normalization above actual two-line cells

This is a payment for real shared-hub line cells already in the geometric degree-nine branch, and a single-line improvement even without a second line. It does not assert that the actual surviving line polynomials have rational roots. It uses the same original scalar offsets and lower roots as [the two-line lift](support-b10-fan-two-line-degree-nine-lift.md).

## 1. One smooth actual cubic with one rational boundary root

Let the literal lower line be \(X=x+as,\ Y=y+bs\), with primitive integral direction, \(ab(a-b)\ne0\), and
\[
 z^3=F(s)=(x+as)^3-(y+bs)^3-C_0\in\mathbb Z[s].
\]
All data, actual coordinates, and true \(s,z\) have polynomial height in \(M\). A fixed overall sign can be assigned to \(z\). Assume \(F\) is squarefree and has a rational root \(p/q\), written in lowest terms with \(q>0\). Write \(F(s)=\lambda (qs-p)Q(s)\), with \(Q\) a primitive integral quadratic and \(\lambda\) a nonzero integer (Gauss lemma). The factors have polynomial height, by the rational root theorem and polynomial division. The singular and pure-origin cases have already been paid separately in [the single-line class restriction](support-pure-single-line-quadratic-torsion.md).

Discard the at most three zeros of \(z\). The two evaluated factors \(L(s)=qs-p\) and \(Q(s)\) have gcd dividing their fixed nonzero resultant. Thus away from the primes of that resultant and \(\lambda\), \(v_\ell(L(s))\) is a multiple of three. There are \(M^{o(1)}\) signed cubefree classes \(d\ne0\) for which \(L(s)=d u^3\) with \(u\in\mathbb Z\). For each such class, \((d u,q)=1\), because \(L(s)\) is prime to \(q\). The unit congruence
\[
 u^3\equiv-p/d\pmod q
\]
has at most \(3^{\omega(q)}=M^{o(1)}\) classes modulo \(q\) by CRT and the unit cube kernel at each prime power. Write \(u=u_0+qj\) in a chosen class. If the real \(s\)-interval has length \(W\), the possible \(j\)'s have span
\[
 \ll 1+\frac{(qW/|d|)^{1/3}}q=1+(W/(|d|q^2))^{1/3};
\]
the real cube root on any signed interval of length \(D\) has image diameter \(O(D^{1/3})\). This preserves the **actual integer stride** even when the boundary root is not integral. In physical coordinates \((x+ap/q,y+bp/q)\), \(q\) is the common reduced denominator, since \(\gcd(a,b)=1\) and \((p,q)=1\).

Moreover \(v=z/u\) is an integer: its cube is the integer \(\lambda d Q(s)\). Thus
\[
 v^3=\lambda d\,Q\big((d(u_0+qj)^3+p)/q\big)
\]
is a plane equation in actual integers \(j,v\), with polynomial-height coefficients and true \(v\). Its right side is a degree-six squarefree polynomial: the two roots of \(Q\) are simple and neither equals \(p/q\), so each has three distinct preimages under the cubing map in \(u\). The curve is absolutely irreducible. The \(v^3\) monomial in [Chow–Dietmann, Theorem 2.2](https://pure.royalholloway.ac.uk/ws/files/46856877/TowardsVanDerWaerden.pdf#page=6) gives the sharper count
\[
 K\ll_{\epsilon} M^\epsilon\big(1+(W/q^2)^{1/9}\big)
\]
on one such line, uniformly after summing the divisor-small chart menu. Keep the extra \(|d|\) in an individual chart if useful. The same proof works with three rational roots, though that case has the stronger subpower estimate from [the class restriction](support-pure-single-line-quadratic-torsion.md), since its discriminant is square.

## 2. Preserve the genuine degree-nine lift after normalization: \(1/27\) and \(1/81\)

In the genuine two-column case there are two literal lower line parameters \(s_1,s_2\) and one signed actual hub variable \(z\), with the exact offsets already included:
\[
 z^3=F_1(s_1)=F_2(s_2).
\]
Assume both cubics are squarefree and the original lift is geometrically integral of degree nine over \(s_1\), as in the retained branch of the two-line note. In particular the horizontal curve \(H:\ F_1(s_1)=F_2(s_2)\) is geometrically integral and has degree three over \(s_1\) (otherwise adjoining \(z\) would not give degree nine). The same statements hold swapping the axes. A geometric component of lower degree is not part of this argument.

Work over \(k=\overline{\mathbb Q}\). The nine pairs of simple roots of \((F_1,F_2)\) are smooth points of the same horizontal curve. At each such point, both relevant local variables \(s_i-r_i\) and the common score \(F_1(s_1)\) have order one, by the nonzero derivatives. If \(F_1\) has the rational root with linear factor \(L_1\) from Section 1, the two functions \(F_1(s_1),L_1(s_1)\) are independent in \(k(H)^*/k(H)^{*3}\): read valuations at a chosen and a different root of \(F_1\). If \(F_2\) also has a rational root, the three functions \(F_1(s_1),L_1(s_1),L_2(s_2)\) are independent, as seen at the grid types
\[
  (\text{neither root selected}),\
  (\text{only first selected}),\
  (\text{only second selected}),
\]
with valuation rows \((1,0,0),(1,1,0),(1,0,1)\). This proves geometric independence, not merely a comparison of formal exponents. No assertion about independence of field subsets from only a generic split model is needed.

On the actual chart \(u_1^3=L_1(s_1)/d_1\), join \(z\) and \(u_1\) to the horizontal field; the degree over \(k(s_1)\) is \(3\cdot9=27\). With both rational roots join also \(u_2^3=L_2(s_2)/d_2\); the degree is \(3\cdot27=81\). Over \(k(u_1)=k(j_1)\) (see the actual residue progression in Section 1), these geometric degrees are respectively nine and twenty-seven. Choose a small integer linear form in \((s_2,z)\) or \((s_2,z,u_2)\) that separates the generic embeddings over \(k(j_1)\): each pair of embeddings forbids a proper hyperplane, so a bounded integer choice suffices. It gives an absolutely irreducible plane equation whose top monomial in the projected coordinate has degree nine or twenty-seven. Coefficients after clearing denominators are integral polynomials in \(j_1\) of bounded degree; the actual projected literal value is integral and of polynomial height. For every actual \(j_1\), only boundedly many real tuples give it (\(s_1,z\) are fixed, \(F_2(s_2)=z^3\) is cubic, and \(u_2^3=L_2(s_2)/d_2\) gives at most one real \(u_2\)). Therefore the same unequal-box bound yields
\[
 \begin{array}{ll}
 K\ll_{\epsilon} M^\epsilon\big(1+(W_1/q_1^2)^{1/27}\big),
 & \text{one marked rational-root column, counted on that axis};\\[2pt]
 K\ll_{\epsilon} M^\epsilon\big(1+(W_i/q_i^2)^{1/81}\big),
 & \text{both columns rational-root, on either marked axis}.
 \end{array}
\]
Summing the actual signed cube classes and residue choices still costs only \(M^{o(1)}\). The coprime-direction \(q_i\) is the actual boundary denominator. Counting at an arbitrary complex or varying arithmetic branch has not been substituted for counting physical integer carriers.

## 3. Uniform direction inventories in the existing positive aggregate

If the real roots have height \(O(M)\) and a cell has \(K\ge M^\nu\) actual shared-hub rows, write \(H_i=\max(|a_i|,|b_i|)\). The primitive parameter lies in an interval of length \(O(1+M/H_i)\). The earlier sections give the **uniform** inventory
\[
 H_i q_i^2\ll_{\epsilon,\nu} M^{1+\epsilon}/K^e,\qquad
 e=27\text{ on a marked single rational-root axis},\quad e=81\text{ on each if both}.
\]
This can replace the \(e=9\) inventory in [the aggregate crossover](support-b10-global-two-line-crossover.md) on this actual subbranch. The original decoder does not have to predict the exact line or its rational root; it can enumerate every direction in the uniform box \(B=M^{1+\epsilon}/K^e\) on the designated hidden axis. Variant: an already verified large boundary denominator \(q_i\) strengthens that box by \(q_i^2\).

For comparison, at \(M\asymp n^2\), \(E_8\ge n^{5+\delta}\), and real qualified partner multiplicity \(L\asymp K\), the old displayed relative budgets have \(W=B^2\), or \(W=JB\) if there is a genuinely supplied \(J\)-menu of the switched product class on the designated axis. Substitution gives no-class thresholds
\[
 K\ge n^{(7-\delta)/(4e+2)+\eta},
\]
and class-menu thresholds \(K\ge J^{1/(e+1)} n^{(3-\delta)/(2e+2)+\eta}\), with any fixed allowed slack \(\eta>0\). These improve the \(e=9\) thresholds when the rational-root condition holds. The real partner degree \(L\) cannot be replaced by \(K\) if extra original flag restrictions discard most of the rows; retain the underlying budget in \(L\) then. This does not exclude arbitrarily small positive-power shallow cells or any smooth irreducible line polynomial by itself.

[Exact regression](../experiments/check_support_reducible_line_cube_normalizations.js) checks an actual common hub \(z=2\) on two lower lines with smooth rational-root cubics, verifies a split simple horizontal zero grid and disjoint-critical-values certificate modulo \(29\), and exercises an independent literal rational boundary of denominator \(7\) with a genuine positive integer row. The zero grid is a geometric arithmetic test at boundary points, not a claim those boundary points are true positive original roots.
