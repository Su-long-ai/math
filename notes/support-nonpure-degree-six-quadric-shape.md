# Exact degree-six nonpure one-place head curves: two exclusions and the remaining shape equations

**Unrestricted scalar eighth moment OPEN.** On the retained genuine fixed-head cubic of [Picard rank one](https://github.com/Su-long-ai/math/blob/376a2c95377ee4826010bac72b0a6201650e8b4b/notes/support-nonpure-fixed-head-picard-jumps-paid.md), a rational one-place curve of raw degree six is a section by one quadric. Its real rational zero mixed-coordinate case and one singular normal-form branch are impossible at nonzero slice. The remaining rational choices reduce to a fixed, explicitly generated shape curve. No assertion on its genus, integer-point price or existence is made.

## Normalization

Actual signed cubics \(f(T)=T^3+\kappa T\) are fixed and \(\kappa\ell\ne0\). On the polynomial normalization of a supplied one-place degree-six curve outside the divisor head branches, let \(r=X_1+X_2,\ W=X_1-X_2,\ C=X_3\). Their degrees are \((3,6,5)\). By the fixed-head Picard theorem the quadric has leading \(r^2\), and the linear \(W\) coefficient is nonzero by the three degrees. Reparameterize by an affine map and use a common rational dilation of all raw coordinates to make the leading coefficients of \(W,C\) equal to 1. Indeed with old coefficients \(b=W_6,c=C_5\) set the parameter slope \(c/b\) and raw dilation \(\lambda=b^5/c^6\), then translate the parameter to kill the quadratic term of \(r\). The normalized coefficients are \(\kappa'=\lambda^2\kappa,\ \ell'=\lambda^3\ell\). Leading cubic balance now gives
\[
 s=t^3+A t+B,\quad r=-4s/3,\quad
 W=s^2+D s+g C+E,\quad \deg C=5,\quad C_5=1 .
\tag{1}
\]
Every variable here is rational in the normalized characteristic-zero chart.

Reduce the polynomial \(C\) in the degree-three extension \(\mathbf Q(t)/\mathbf Q(s)\), which it generates since its degree 5 is not divisible by three. Write \(\theta=t^2+2A/3,\ T=s-B\). Because the \(C^2\) coefficient of the level relation is \(-g^2s\), trace gives
\[
 C=\widehat C+g^2s/3,\quad
 \widehat C=(s+U)\theta+(v_1s+V)t .
\]
The degree-three coefficient comparison below gives \(v_1=2g/3\). To see the remaining comparisons in short expressions, put \(u_s=s+U,\ v_s=2gs/3+V,\ l_s=s^2+Ds+E,\ c_s=g^2s/3\). Direct traces and norms using \(t^3+At=T\) give
\[
\begin{aligned}
 P &= -A^2u_s^2/3 - 3T u_s v_s + A v_s^2,\\
 N &= u_s^3(T^2+2A^3/27) - A T u_s^2 v_s +(2A^2/3)u_s v_s^2+T v_s^3.
\end{aligned}
\]
These are the \(C\)-depressed cubic linear coefficient and the norm, respectively. For example \(\operatorname{Tr}\theta^2=2A^2/3,\ \operatorname{Tr}(t\theta)=3T,\ \operatorname{Norm}\theta=T^2+2A^3/27\); the mixed norm coefficients are \(-AT\) and \(2A^2/3\). The required identities are
\[
\begin{aligned}
 P &= \kappa'-2gsl_s-g^4s^2/3,\\
 0 &= N+Q,\\
 Q &= c_s^3-g^2 s c_s^2+(\kappa'-2gsl_s)c_s
       -16s^3/27-(4\kappa'/3)s-\ell'-s l_s^2 .
\end{aligned}
\tag{2}
\]
They come from inserting (1) into \(4(C^3+\kappa'C-\ell')+r(r^2+3W^2+4\kappa')=0\). All formulas in (2) can be checked without invoking a decomposition classification.

## The zero mixed coefficient is impossible over \(\mathbf Q\)

For \(g=0\) the identity for \(P\) implies \(V=-A^2/9\), then \(A\ne0\) since otherwise \(\kappa'=0\). The next coefficient gives \(U=-B\), and the constant gives \(\kappa'=A^5/81\). Now
\[
 N=(s-B)^5+\frac{5A^3}{27}(s-B)^3+\frac{5A^6}{729}(s-B).
\]
If \(B=0\) the constant implies \(\ell'=0\), excluded. Compare coefficients in \(N=\ell'+s(s^2+Ds+E)^2+16s^3/27+(4\kappa'/3)s\). The degree-four and degree-two coefficients give \(D=-5B/2\) and \(E=2B^2+A^3/9\). The degree-three coefficient gives \(27B^2+4A^3+64=0\), and the degree-one coefficient then reduces to
\[
                          3A^5-80A^3-1024=0.
\tag{3}
\]
This has no rational root. A reduced denominator is 1 or 3 by the rational-root theorem; denominator 3 fails by clearing \(3^5\), dividing by 3 and reducing modulo 3. For integer \(A\), the two-adic valuation of \(A^3(3A^2-80)\) is 0 if \(A\) is odd, 5 for \(v_2(A)=1\), 11 for \(v_2(A)=2\), and at least 13 otherwise (and \(A=0\) fails). None is 10. This excludes the actual zero-\(C\)-coefficient receiver, not just a loss of genericity.

## The exact nonzero mixed coefficient reduction

Now \(g\ne0\). Put \(X=3A+g^2\). The \(s^4\) coefficient of \(N+Q\) and all coefficients of the \(P\) equation give, uniquely,
\[
\begin{aligned}
 D&=-Ag/3-B+3U/2-5g^3/27,\\
 V&=Ug/3-X^2/81,\\
 E&=\big(A^2U/3-2AVg/3-BUg-3BV/2+3UV/2\big)/g,\\
 \kappa'&=-A^2U^2/3+3BUV+AV^2 .
\end{aligned}
\tag{4}
\]
Then the \(s^3\) coefficient, with \(A=(X-g^2)/3\), is
\[
 -\frac{108BX^2+729U^2g+108UX^2-216UXg^2-4X^3g+
            8X^2g^3+1728g}{2916g}.
\tag{5}
\]
In particular \(X=0\) gives \(27U^2+64=0\) and has no real chart. It can have finite-field solutions, so finite-field enumeration alone does not price the remaining true rational case.

For \(X\ne0\) solve \(B\) from (5), then generate two fixed polynomial equations for \(U,X,g\) by taking the numerators of the \(s^2,s^1\) coefficients of \(N+Q\) after (4)–(5). The constant gives
\[
 \ell'=U^3(B^2+2A^3/27)+ABU^2V+(2A^2/3)UV^2-BV^3 .
\]
At nonzero \(X,g\), these equations lose none of the normalized original rational charts. The [symbolic regression](../experiments/check_support_nonpure_degree_six_trace_reduce.py) checks (2)–(5), the zero-\(X\) sign, and the integral polynomial obstruction (3). The normalized shape points in a successful many-point supplied chart have polynomial height by the rational-carrier height recovery: after three smooth physical markings, the subsequent moves of infinity and the leading-coefficient/translation normalization are rational with polynomial-height entries.

**What remains.** Bounding the rational points on the two-equation shape locus is not the same as finding its coefficients. If its live components are fixed positive-genus curves, fixed Jacobian rank and polynomial-height parameter control would pay them; isolated shapes likewise yield finitely many original \(\ell\)'s for fixed \(\kappa\) after \(\kappa'=\lambda^2\kappa,\ \ell'=\lambda^3\ell\). A genus-zero component, a higher-dimensional component, or a singular specialization must actually be examined. Arbitrarily many modular test matches or an unverified resultant is not a characteristic-zero exclusion. Even completing this degree-six branch would not supply the original rational curves or a signed lower above self.
