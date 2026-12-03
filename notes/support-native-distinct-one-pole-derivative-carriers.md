# Actual distinct companion: all inert one-pole polynomial carriers

This is a direct across-column arithmetic cut for the genuine [different-chord derivative](support-native-distinct-derivative-discriminant.md). It is not a finite-field-to-integer lift claim for an arbitrary curve. At an inert native prime \(q\equiv2\bmod3,\ q>7\), every modular derivative curve whose six target root coordinates are rational polynomials in one parameter is removed by bounded **original source or gap menus**, or forces two true target roots to be fixed and hence has only divisor-many actual fixed-level lifts. This includes all affine-line components and all geometrically rational components with just one common geometric pole. Multipole or positive-genus modular components are not covered.

Use the two actual ports \((x,y_i)\) and target triples \((a,v_1,v_2),(a',v'_1,v'_2)\). Write \(j=x-y_i\) and \(G=f(x)-f(y_i)\) within each port, \(f(X)=X^3+\kappa X\), \(R(X,Y)=X^2+XY+Y^2+\kappa\), \(r=a-v_i\), \(D=f(a)-f(v_i)\), \(s=(x+y_i)/2\). For each port retain the true \(z=r(G-D)/(j-r)\) and the literal canonical voltage quotient
\[
 \theta=\frac jG\,(f(a)-f(x))\,\frac{R(a,v_i)-(G/j^2)r}{(a-x)R(v_i,y_i)-(v_i-y_i)R(a,x)}.
\]
The tested derivatives are \(z_i'-z_i=b_i\) constant and \(\theta_i'/\theta_i=m_i\ne0\) constant, with \(U=f(v'_1)+f(v'_2)-f(v_1)-f(v_2)\ne0\) in \(\mathbf F_q\). All live nonzero and signed root restrictions remain; the ordinary critical-source mask \(f'(x)f'(y_i)\ne0\) is used. We work with identities in \(\mathbf F_q(T)\) on the alleged polynomial carrier, not bounds on evaluation traces after arbitrary interpolation.

## 1. Highest degrees and constant directed gaps

The exact expression
\[
 z=D-G+jR(a,v)+\frac{j(jR(a,v)-G)}{r-j}
 \tag{1}
\]
holds on the live chart. Let \(H\ge1\) be the maximum degree of the six roots. In (1) the terms following \(D\) have degree at infinity at most \(2H\), even if a gap is constant. The two additive derivative identities and the fixed shift \(U\) therefore give
\[
 \deg(f(a')-f(a)),\ \deg(f(v_i')-f(v_i))\le2H .
\]
In characteristic inert for cubes the leading coefficients of any degree-\(H\) paired root agree; their difference is constant since the cubic divided difference then has degree \(2H\). Where both corresponding gaps are nonconstant, the reciprocal terms in (1) individually have degree at most \(2H-1\), and the leading quadratic terms of \(R\) agree. If a port has both its roots of degree \(<H\), its corrections automatically have degree \(<2H\).

Suppose the shared \(a\) has maximal degree and one gap is constant. Its partner gap is then constant as well. In the true midpoint \(m=(a+v_i)/2\), the voltage is a quadratic with leading coefficient \(3r^2/(r-j)\). Its leading equality gives
\[
 r'=r \quad\hbox{or}\quad r'=\frac{jr}{r-j},
\]
and the linear coefficient then forces the two midpoints equal; their difference was constant. If \(r'=r\), the shared \(a'=a\). In the other case, with \(m\) large,
\[
 \theta=-\frac{3j}{G(r+2j)}m^3
   \left[1+\left(\frac{3r}{2}+\frac{2s(r-j)}{r+2j}\right)m^{-1}
          +O(m^{-2})\right].
\]
At \(r=-2j\) the pole order changes and cannot match its distinct swapped gap. Otherwise equality of the first relative coefficients yields the bounded source-only gap menu
\[
                    (3r-2j)(r+2j)+4s(r-j)=0.                         \tag{2}
\]
Here the coefficient \(3\) of \(r^2\) is nonzero. Thus a nontrivial constant-gap swap is paid directly on the original port; do not refine the conditional row denominator by this gap.

If the shared \(a\) is maximal and neither gap is constant, the stricter \(<2H\) observations in (1) force \(a'=a\). So, off (2), this orientation always has its maximal shared root fixed.

## 2. The only nonlinear degree balance has a finite source menu

Consider a single port with the positive target coordinate \(a=a'\) fixed as a polynomial of degree \(H\), and a changing \(v,v'\) of maximum degree \(m<H\). The same subargument applies to the reversed orientation described below. Exact cross multiplication gives
\[
 (z'-z)(r'-j)(r-j)
 =(v'-v)\big[-R(v',v)r'(r-j)+j(D-G)\big].                              \tag{3}
\]
Inertness ensures \(\deg R(v',v)=2m\) when \(m>0\): \(1+\lambda+\lambda^2\ne0\) for nonzero leading ratio over this field. The two main terms in the bracket have degrees \(2m+2H\) and \(3H\); both exceed the denominator degree \(2H\) unless their leading degrees match and cancel. Thus a changed negative root requires \(H=2m>0\). If one root is constant its phase pole order cannot match the moving root (a constant coinciding with the live-forbidden vertical is already excluded). Otherwise the two moving roots have degree \(m\) by comparing the literal ratio. At \(a\) dominant the first canonical expansion is
\[
 \theta=-\frac jG\frac{a^3}{v}
    \left[1+\frac{2v}{a}+\frac yv+O(T^{-2m})\right],
\]
so a constant ratio implies \(v'=\lambda v+\beta\) (the difference after leading rescaling is a bounded polynomial). Equation (3) then gives \(a=A v^2+Bv+C_0\): its leading nonzero branch in \(a/v^2\) is simple, being the nonzero root of \(A^2(jA-L)\), where \(L=1+\lambda+\lambda^2\). Ordinary expansion in \(1/v\) first gives the quadratic polynomial part and residual \(O(1/v)\); that residual is a polynomial in the original parameter, hence zero. In particular \(jA=L\).

For the alternate vertical numerator \(f(v)-f(y)\), the corresponding expansion begins \(-(j/G)v^2[1+2v/a+y/v+O(T^{-2m})]\) instead. The same rescaling argument works (use the unit leading ratio and characteristic not two). Comparing the first relative coefficient gives, in the canonical and alternate cases respectively,
\[
 \beta=(\lambda-1)(2\lambda/A-y),\qquad
 \beta=(\lambda-1)(y/2-\lambda/A).                                   \tag{4}
\]
If \(\lambda=1\) these give \(\beta=0\), contrary to a change.

Let \(P=r-j,\ P'=r'-j\) as quadratics in \(v\). Their difference is linear nonzero. An unshared root is canceled in its own voltage because the voltage difference is constant. At a shared root \(v'=v\), the two pole numerators agree and the two denominator derivatives differ by \(1-\lambda\); if both roots are simple, their residues can agree only when canceled. If one root is double, a nonzero numerator would give mismatched pole orders, while a zero numerator makes the simple pole regular and then requires cancellation of the double pole as well. Thus both voltages are polynomial, and the exact gate factor \(D-G=3j(v-y)(v+x)\) at \(r=j\) gives
\[
       P=A(v-y)(v+x),\qquad
       P'=\frac A{\lambda^2}(v'-y)(v'+x).
\]
Comparing linear coefficients gives \(\beta=(\lambda-1)(j-\lambda/A)/2\). Comparing degree five in the bracket of (3), which must vanish when \(\lambda\ne1\), gives \(B=(1+2\lambda)\beta/j-(1+\lambda)\), whereas \(P\) gives \(B=L+1\). Elimination yields the fixed root menu
\[
                      (\lambda+1)(7\lambda^2+4\lambda+7)=0.           \tag{5}
\]
Together (4)–(5) impose a bounded **source-only** mask: \(x+y=5\lambda/A\) in the canonical case, or \(y-j=\lambda/A\) in the alternate case, where \(A=L/j\). Each is a nonzero homogeneous linear condition on the two actual source residues for each of the at most three \(\lambda\)'s. A fixed \(\lambda\) causes at most a bounded choice of one source root, allowing the rare zero intercept case to be exposed in the other order. This is not a menu of freely introduced exact target parameters.

Consequently if the shared positive coordinate is maximal, after paying (2) and (5) no negative coordinate can change, contradicting \(U\ne0\).

## 3. A maximal negative root and actual integer lifts

If neither shared positive root is maximal, use (1) more sharply: on any port involving a maximal negative root its gap is nonconstant and the leading coefficient of \(R\) matches, while any other port has corrections \(<2H\). Hence every maximal negative root is **unchanged**, not merely shifted. Now the other negative slot has a constant nonzero score shift \(U\); its two polynomial roots must both be constants. Otherwise inertness matches their leading terms and a nontrivial polynomial shift has nonconstant cubic difference.

Reverse the port of the unchanged maximal negative root, exchanging both pairs of endpoints. The voltage changes sign and the original canonical quotient becomes the alternate literal vertical quotient up to an irrelevant sign. Thus §2 applies to any proposed change of the lower coordinate \(a\), and outside its source mask \(a'=a\). If \(a\) moves, changing the remaining stationary negative root is impossible by (3) with \(m=0\): the bracket has dominant degree \(3\deg a\), larger than the denominator. Otherwise both this positive root \(a\) and one negative root are constants on the line or one-place curve.

This final case is paid on the **real fixed exact \(h\) leaf**. The original signed-injective mask reads both fixed true roots from their native residues; the other opposite pair has a fixed exact nonzero score difference. This gives divisor-many actual records (a zero difference violates the existing clean roots). If both negatives are stationary the curve also has a single \(C\)-column. The source-only equations in §2 and the actual prescribed gap in §1 cost \(O(n^5 M^\varepsilon)\) on the original single-leaf incidence by the same exposed-source/divisor-prime and retained-complement readback ledger as the [actual affine stencil](support-native-same-target-affine-gap.md). They are not free deletions on a subsequently normalized derivative fibre.

For a geometrically rational \(\mathbf F_q\)-component with one common geometric pole on its normalization, that pole is rational and the coordinate functions are polynomials in a parameter over \(\mathbf F_q\). Components not defined over the field meet their conjugates at only boundedly many actual raw points. Hence the calculation covers all one-common-pole rational components. It does not exclude rational components with multiple poles, positive genus, or unproved extraction of one of these carriers from the original mass.

[Finite critical-balance replay](../experiments/verify_support_native_one_pole_critical_search.js) tests the exact critical parabolic coefficient candidates and both vertical quotient identities on small inert fields, separately from the proof.
