# A rooted critical-value palette for a non-pure depressed cubic

**Proved local palette, including actual interpolation basepoints.** This extends the fixed-target rooted bound in [the pure critical-value note](support-pure-rooted-branch-values.md). It makes no claim about terminal visibility along a full path or about arbitrary unrestricted eighth moments. Removal of the special branch values on the native-prime sector, irreducibility of paths, and conversion to a global graph statement are separate arguments.

## 1. The exact non-pure lifted edge

Work in the positive depressed physical coordinates of \(P(x)=x^3+\kappa x\), \(\kappa\ne0\), at polynomial height; allowing rational \(\kappa\) only requires clearing a fixed denominator throughout. On a genuine distinct-root edge \(X,Y,A,B\), put
\[
 \begin{gathered}
 h=Y-X,\quad H=A-B-Y+X,\quad Q=A^2-B^2-Y^2+X^2,\\
 v=(A-X)^2-(B-X)^2-(Y-X)^2,\quad
 w=(A-X)^3-(B-X)^3-(Y-X)^3,\\
 t=P(A)-P(B)-P(Y)+P(X)\ne0.
 \end{gathered}
\]
Here \(w\ne0\) by Fermat at exponent three on the three nonzero physical displacements. Homogeneously translating the four roots with a common base \(\mathcal W\), the true cubic edge curve is
\[
     w T^3+3\mathcal W v T^2+(3\mathcal W^2+\kappa)H T=t,\qquad
     \mathcal W'=\mathcal W+hT.
\]
The actual point is \((\mathcal W,T)=(X,1)\). Its projection derivatives, computed before normalizing any curve, vanish respectively only when
\[
     3(t-XQ)-2\kappa H=0,\qquad 3(t-YQ)-2\kappa H=0 .
\]
For fixed nonzero integral \(\kappa\) and macro \(X\gg M^{1-\rho}\) the first equality confines \(H\) to subpower-many actual congruence classes from \(3t\equiv2\kappa H\bmod X\), hence \(O_\eta(M^{\rho+\eta})\) actual \(H\)'s in its interval. Each fixed \(X,H,t\) gives divisor-many physical edges by the signed triple ordinary/cubic factorization, as before (the \(\kappa\) contribution is fixed by the ordinary sum). The opposite endpoint argument is identical. If \(\kappa\) drifts with \(M\), this version instead needs good control of \(\gcd(X,2\kappa)\) in the actual coordinate scale, rather than claiming a uniform unit.

## 2. Rooted finite non-special branch menu

Fix literal \(X\) with \(X(3X^2+\kappa)\ne0\), and exact nonzero \(t\). Prescribe any finite branch value \(b\) of the first projection outside
\[
                     b=0,\quad b=X,\quad 3b^2+\kappa=0 .
\]
Outside the fixed-level exceptional anchors described in §3, of which there are only \(M^{o(1)}\) for each \(t\), there are only \(M^{o(1)}\) actual rooted edges having that critical value. The same applies to the second projection by reversal (which changes the sign of the oriented \(t\)) and by fixing its own literal root. All bounds use the fixed polynomial-height setting; \(M^{o(1)}\) here means \(O_\eta(M^\eta)\) for each \(\eta>0\).

Write the cubic at the physical base as \(F_X(T)=U T+V T^2+W T^3\), where \(U=(3X^2+\kappa)H,\ V=3Xv,\ W=w\), and \(U+V+W=t\). Set
\[
 \lambda=b/X,\quad a=\frac{3X^2+\kappa/\lambda^2}{3X^2+\kappa}\ne0,\quad T_0=t/\lambda^3.
\]
After replacing the interpolation parameter by \(\lambda T\) at base \(b\) and dividing by \(\lambda^3\), the specialized polynomial is \(G(T)=aU T+V T^2+W T^3\). It has a repeated root \(r\ne0\) at value \(T_0\). If \(b\) is attained, it has bounded degree and polynomial height: it is a finite root of the edge discriminant in the base coordinate. That discriminant is not identically zero, even before a smoothness cut. At the two opposite bases \(z\) with \(3z^2+\kappa=0\) its values are \(4t(3zv)^3-27W^2t^2\) and \(4t(-3zv)^3-27W^2t^2\), whose sum is nonzero. The repeated root \(r\) lies in \(K=\mathbb Q(b)\) since its polynomial has degree three. If \(u=1/r\), after clearing fixed coefficients in \(G\), the denominator ideal of \(u\) divides a fixed integral multiple of \(T_0\): for each prime with \(v(r)>0\), \(G(r)=T_0\) and the lack of a constant term give \(v(T_0)\ge v(r)\) in integral normalization. Thus a fixed rational integer \(D_0\) of polynomial height makes \(D_0 u\) algebraically integral. Nothing requires unique factorization of elements or a fixed field discriminant.

The repeated-root equations and the true \(F_X(1)=t\) give the exact formulas
\[
 aU=W/u^2+2T_0u,\qquad
 V=-T_0u^2-2W/u,\qquad
 W=\frac{u^2(t+T_0u^2-2T_0u/a)}{u^2-2u+1/a}.
\]
The final denominator stays nonconstant after reducing the rational function over \(K\). Indeed its constant coefficient is \(1/a\ne0\), and the inner numerator modulo that denominator is
\[
                 t-T_0/a+2T_0(1-1/a)u .
\]
If \(a\ne1\) this has nonzero linear coefficient, so at most one of the distinct denominator roots can cancel. If \(a=1\), since \(\kappa\ne0\) and \(b\ne X\) one has \(\lambda=-1\), so this remainder is \(2t\ne0\). Write the unreduced polynomials as \(R,N\). If \(R(u)=0\) at a true point, \(N(u)=0\) as well; at most one such common root exists. **Do not evaluate the reduced rational function at the common root:** it does not determine the original \(W\) there. Section 3 handles this true exceptional fibre separately.

When \(R(u)\ne0\), \(W\) is an actual integer. Substitute the algebraic integer \(D_0u\) and multiply both reduced polynomials by a common fixed algebraic integer denominator to get \(N_1,R_1\in\mathcal O_K[T]\), with nonzero resultant. The nonzero \(R_1(D_0u)\) divides \(N_1(D_0u)\), hence divides that resultant by the Sylvester identity. All degrees are bounded and the field, coefficients, roots and resultant have polynomial height; in particular the absolute norm of the resultant is a nonzero integer of size \(M^{O(1)}\).

There are divisor-many ideal divisors, uniformly over fields of bounded degree, by factoring this rational integer and using at most \([K:\mathbb Q]\) primes over each rational prime. For each principal ideal the generators with the above height bound differ by units whose archimedean logarithms lie in a box of side \(O(\log M)\), up to translation: all conjugates of a nonzero integral generator are polynomially bounded from above, and their product has absolute value at least \(1\). Distinct log vectors are separated by a fixed positive distance in bounded degree (Northcott gives a positive lower bound for the height of non-torsion units of that degree); the torsion unit multiplicity is also uniformly bounded. Thus polylogarithmically many denominator values occur per ideal, without a regulator or unique factorization of elements. The nonconstant denominator has bounded degree, so this bounds \(u\), then \(U,V,W\), and hence \(H\). At fixed \(X,H,t\) standard signed-triple factorization gives divisor-many rooted completions: for \(S=B+Y-A=X-H\) and \(L'=B^3+Y^3-A^3=P(X)-t-\kappa S\),
\[
            S^3-L'=3(B+Y)(B-A)(Y-A).
\]
The factors are all nonzero by positivity and distinctness, and determine the three roots.

## 3. The actual common-root fibre

If \(R(u)=N(u)=0\), \(u\) is the unique common root and is fixed by \(X,b,t,\kappa\). The genuine repeated-root equations give \(W=u^2(aU-2T_0u)\), then \(V=3T_0u^2-2auU\). Thus the physical ordinary moment pair satisfies the affine line
\[
 Q=\beta H+\alpha,\qquad
 \alpha=\frac{T_0u^2}{X}\ne0,\qquad
 \beta=2X-\frac{2au(3X^2+\kappa)}{3X}.
\]
If the line is not defined over \(\mathbb Q\), it has at most one rational point (two distinct rational points determine a rational line); the preceding fixed-\(H\) bound applies. Otherwise its rational coefficients have polynomial height and we can use an integer resultant.

First, at the fixed nonzero level \(t\), delete the \(M^{o(1)}\) integers \(X\) for which \(P(X)-t=P(s_0)\) with any rational \(s_0\). For integral coefficients monicity forces \(s_0\) integral, and the nonzero \(X-s_0\) divides \(t\); each difference then gives a quadratic in \(X\). For rational coefficients, first clear to an integer polynomial and use the rational root theorem to find one common denominator of polynomial height for \(s_0\); rescale both roots by that denominator in the same difference factorization. Each deleted \(X\) originally supports \(O_\eta(nM^\eta)\) edges: pin \(Y\), and use nonzero prescribed \(P(A)-P(B)\) with divisor-many realizations; the \(O(1)\) values of \(Y\) giving zero score have at most \(O(n)\) realizations each. Thus the anchor deletion is a valid rooted-graph cut, not a conjecture about the absence of rational points.

For a retained anchor put \(S=X-H\), \(Q'=B^2+Y^2-A^2=X^2-Q\), and \(L'=P(X)-t-\kappa S\). The exact identity is
\[
     2(L'-S^3)=3(Q'-S^2)(B+Y),\qquad
     Q'-S^2=-S^2+\beta S+X^2-\beta X-\alpha.
\]
The quadratic on the right is coprime to \(P(S)-(P(X)-t)\), since the latter is a cubic with no rational root. Neither evaluated quadratic nor evaluated cubic can vanish at an actual point. After denominators are cleared, the evaluated quadratic therefore divides a fixed nonzero integer resultant, up to fixed factors included in its polynomial-height bound. There are divisor-many possibilities for that value and at most two \(S\) per value. Now \(B+Y\) is fixed by the quotient, \(A=B+Y-S\), and \(B^2+Y^2=Q'+A^2\), leaving at most two ordered \((B,Y)\). This pays the entire common-root fibre without assigning it a value of the reduced rational function.

The common-root case can really occur. For \(\kappa=882,\ (X,Y,A,B)=(34,35,11,4)\) one gets \(H=6,v=-372,W=14832,t=2988\). At \(b=24\) the raw repeated interpolation parameter is \(1/2\). The normalized \(u\) above has \(R(u)=N(u)=0\); nevertheless \(P(X)-t=66304\) lies strictly between \(P(33)\) and \(P(34)\), so the anchor is not among the deletions. The [exact regression](../experiments/support-nonpure-rooted-critical.py) includes this fixture and audits the identities on independently chosen true distinct roots.
