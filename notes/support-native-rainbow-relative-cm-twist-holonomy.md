# Relative exact CM twists and a true four-edge no-holonomy cut

**Proved.** Two distinct real source pairs and any prescribed **relative** exact quartic-twist class permit only \(n M^{o(1)}\) genuine target records at their shared exact native \(t\), outside the already paid single-edge exceptions. The class need not come from a small-height ratio and neither absolute class is prescribed. This gives a same-old-weight exclusion of any subcritical menu for the four-edge exact quartic holonomy. Additionally, no bounded-degree exact polynomial relation between the two incident corrected norms can hold on a surviving thick portion of the original rainbow.

## 1. Pairwise coprime geometrical ordinary-norm polynomials

For a fixed real source upper pair \((x_i,u_i)\), use \(S_i=x_i+u_i,\ A_i=x_i^2+u_i^2\), and define
\[
 F_i(a,b)=((a+b)-S_i)^4+3(a^2+b^2-A_i)^2 .
\]
This is the literal corrected \(\Lambda\) of that physical upper quartet. An identical argument applies to the lower pairs. Assume the two source pairs are different as unordered real pairs; the sixteen-root private rainbow ensures this. Work over \(F=\mathbf Q(A_0)\), \(A_0^2=-3\). Each \(F_i\) splits into the two conics
\[
 L_i^2\pm A_0U_i=(1-\sigma A_0/2)s^2-2S_i s
       +S_i^2+\sigma A_0 A_i-(\sigma A_0/2)d^2,\quad
 s=a+b,\ d=a-b,\ \sigma=\pm1 ,
\]
where \(L_i=S_i-s\), \(U_i=A_i-a^2-b^2\). Both leading diagonal entries are nonzero. After completing the square in \(s\), the constant, times \(1-\sigma A_0/2\), is
\[
 \sigma A_0(A_i-S_i^2/2)+3A_i/2\ne0.
\]
Indeed \(A_i>0\) for distinct actual integer roots, so its real part is strictly positive. Hence each conic is geometrically irreducible. For different signs the \(ab\) coefficient \(2\) agrees while the \(a^2,b^2\) coefficients differ, prohibiting scalar proportionality. For the same sign equality of polynomials forces the same source sum and sum of squares, and hence the same unordered source pair. Thus the four conics are distinct irreducibles, and the specialized resultant
\[
 {\cal R}(a)=\operatorname{Res}_b(F_1(a,b),F_2(a,b))
\]
is a nonzero polynomial. Both polynomials are monic up to the constant leading coefficient \(4\), so no roots at infinity in the \(b\)-specialization create an identity. Its degree is bounded absolutely and for actual \(a\) its size is polynomial in \(M\).

## 2. Relative class becomes a subpower absolute menu after one real coordinate

Fix an exact prescribed ratio class \([c]\in F^\times/F^{\times4}\). If it has a real target realization, choose a positive rational representative \(c\) of height \(M^{O(1)}\), for example the ratio furnished by one realization. This is for bounding the fibre uniformly, not a prediction from an unknown target. The criterion for two positive rationals to be in the same class is equivalence by a rational fourth power or by nine times one, as proved in the [corrected-norm note](support-native-rainbow-corrected-binary-norm.md). Thus the ratio imposes congruences of valuations modulo four at all rational primes other than \(3\), with support from the numerator and denominator of \(c\).

Now fix one actual target root \(a\) with \({\cal R}(a)\ne0\). The true integer gcd of \(F_1(a,b)\) and \(F_2(a,b)\) always divides \({\cal R}(a)\); this is the standard resultant Bézout identity with integer coefficients specialized at the true \(b\). For any rational prime \(\ell\nmid 6{\cal R}(a)\operatorname{num}(c)\operatorname{den}(c)\), a factor of \(F_1(a,b)\) cannot also divide \(F_2(a,b)\). The ratio condition consequently forces its exponent in \(F_1(a,b)\) to be a multiple of four. In particular the fourth-power-free part \(B_0\) of \(36F_1(a,b)\) lies in the menu supported by the prime divisors of
\[
 6{\cal R}(a)\operatorname{num}(c)\operatorname{den}(c).
\]
Each exponent is \(0,1,2,3\), and the integer defining the support has polynomial height, so there are at most \(4^{\omega(\cdot)}=M^{o(1)}\) possible exact parameters \(B_0\), including any possible factors of \(2,3\). This uses no equidistribution of the associated residue twists.

Apply the [full-height single-class fibre](support-native-rainbow-full-height-corrected-cm-twist-fibre.md) to the true source and first incident edge with this menu. It gives \(M^{o(1)}\) full real target records for the fixed \(a\), outside that note's already paid exact fifth-scale exceptions. Sum over the \(n\) choices of \(a\). Since the condition is symmetric in the two target upper slots, when only one slot is an exceptional specialization of \({\cal R}\) use the other slot for this count. When both are exceptional there are only \(O(1)\) true upper pairs, and the exact other score fixes the remaining pair up to a subpower. Reordering here is solely a counting convenience, not a change of the signed phase. Hence the relative fibre is \(n M^{o(1)}\).

More generally the same proof covers a specified class \([F_1^{e_1}F_2^{e_2}]\) whenever at least one of the fixed exponents is odd: use that factor for the absolute menu. It does not bound relations with both exponents even by this argument. Both norms must involve the same two target slots; comparing an upper norm with a lower norm would involve four target coordinates.

## 3. Companion algebraic incidence on exact values

The map of two target moment variables
\[
 (s,T)\longmapsto ((s-S_1)^4+3(T-A_1)^2,\ (s-S_2)^4+3(T-A_2)^2),
 \qquad T=a^2+b^2 ,
\]
is dominant: its Jacobian is \(24[(s-S_1)^3(T-A_2)-(s-S_2)^3(T-A_1)]\), which vanishes identically only for equal source moments. The physical moment map \((a,b)\mapsto(s,T)\) is itself dominant. Thus any nontrivial polynomial of bounded degree \(D\) in the two incident exact norms, even with coefficients fixed after exposing other vertices, pulls back to a nonzero polynomial of degree at most \(4D\) in the two target slots. It has \(O_D(n)\) zeros on \(A^2\); the true remaining pair contributes its fixed-score subpower number of lifts.

For two specified absolute values, there are even at most six solutions in the target moment plane. If \(A_1=A_2\) then the difference gives a nonzero cubic in \(s\), and \(T\) is quadratic. If \(A_1\ne A_2\) it expresses \(T\) as a polynomial in \(s\) of degree at most three. For \(S_1\ne S_2\) its cubic term is nonzero, so substitution gives a genuine polynomial of degree six, and for \(S_1=S_2\) it gives a fixed \(T\) and a quartic in \(s\). The bound concerns absolute values, not pairs of relative class labels.

## 4. The original weighted signed four-edge exclusion

Write \(\Lambda_{01},\Lambda_{21},\Lambda_{23},\Lambda_{03}\) for the corrected norms on the upper side of the actual four-edge trace; an independent identical statement holds for the lower side. The exact quartic holonomy class is
\[
 \left[\frac{\Lambda_{01}\Lambda_{23}}{\Lambda_{21}\Lambda_{03}}\right]\in F^\times/F^{\times4}.
\]
Expose the two actual source vertices \(0,2\) and target vertex \(1\) before looking at target \(3\). A specified holonomy class prescribes the relative class of the two incident norms \(\Lambda_{23},\Lambda_{03}\) across the same actual unknown target pair. The preceding bound uses the *shared exact* \(t\), irrespective of the two different genuine old marks on those edges. It does not identify the \(q\)'s, redraw roots or touch the small-\(R\) phases.

Thus a menu of \(J\) preassigned holonomy classes (it may depend on the three exposed vertices) gives absolute original trace mass \(J n^{1+o(1)}N_t^3/n^{12}\) on the true private thick cells. Compared to the old same-pad signed lower \(n^{-o(1)}\rho_t^4 N_t^4/(R^4 n^{12})\), this is a power-small loss if \(JR^4\le n^{\eta-\varepsilon_0}\) and \(N_t\ge n^{1+\eta}\). In particular one can exclude the trivial holonomy class without a new loss in power provided \(4\theta<\eta\). By the same calculation one can exclude an exact bounded-degree polynomial holonomy after specializing the known edges, so long as the resulting polynomial in the two incident norms is truly nonzero. A purely even relation in fourth-power classes is not deduced. No claim is made that the old signed phase itself equals this holonomy or that the actual four \(q\) fields are connected by a global elliptic group law.

**Regression.** [The standalone BigInt script](../experiments/check_support_rainbow_relative_twist_resultant.js) confirms the nonzero specialized resultants and gcd divisibility on 53,600 target specializations of two true source pairs, using exact Sylvester determinants (and a repeated-source negative control). On the original rough 16-root cycle, the upper and lower holonomy ratios both have valuation \(1\) at \(13\), so neither is a fourth power even in \(F\).

**Remaining.** This upgrades the exact-class residual to broad genuinely nontrivial relative holonomy. It does not turn the existing lower into an upper for unrestricted classes. A squareclass analogue or an analytic use of broad exact quartic holonomy with the genuine equal-score kernel would be a separate step.
