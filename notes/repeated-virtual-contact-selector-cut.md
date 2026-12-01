# Repeated virtual contact of moving implicit selectors

This extends the old nonzero-resultant conic mechanism to arbitrary fixed degree. It gives a new branch for supplied smooth implicit cubics, not a generic forecast theorem.

Fix actual anchors as in the three-pin selector, with regular irreducible cubic \(\tau(H)\). Put \(E=K+Q_0(H)\ne0,\ S=y+z\) and \(\tau(h)=3SE\) on genuine completions, so E divides \(\tau(h)\). Let \(F(H,K)\) be a supplied rational polynomial of fixed degree with polynomial-height coefficients (or use Bézout and rationalization with the same absolutely irreducible component if the given real curve has many actual labels). If its virtual specialization \(F(H,-Q_0(H))\) is identically zero, factor off virtual components \(K+Q_0(H)\), which contain no admissible E-nonzero points.

## Double virtual contact: an absolute separator

Suppose now that the supplied \(F\) has \(\tau^2\mid F(H,-Q_0(H))\), and is smooth at those three virtual points. Then every actual anchor cell has only \(O_\eta(M^\eta)\) genuine completions, uniformly in all allowed heights.

Indeed Taylor-expand (a fixed integer scaling absorbs all rational denominators, including the quotient by \(\tau^2\)):
\[
 F(H,E-Q_0(H))=F(H,-Q_0(H))+E F_K(H,-Q_0(H))+E^2 G(H,E).
\]
At an actual zero, the first term is divisible by \(E^2\), since \(E\mid\tau(h)\). Hence \(E\mid F_K(h,-Q_0(h))\). If the derivative specialization and \(\tau\) had a common root \(\gamma\), repeated contact gives
\[
 0=\frac d{dH}F(H,-Q_0(H))\big|_{H=\gamma}
   =F_H(\gamma,-Q_0(\gamma))-Q_0'(\gamma)F_K(\gamma,-Q_0(\gamma)),
\]
so both plane partials vanish at that virtual point, contrary to smoothness. Their fixed nonzero univariate resultant is therefore divisible by E. It pays divisor-many E values, and each nonzero E costs divisor-many completions by the actual gap factorization. The sign and size of coefficients do not matter.

For any absolutely irreducible rational cubic (smooth or singular elsewhere), this virtual smoothness is automatic: a singularity at one root of the irreducible cubic would force three distinct conjugate singularities, while an irreducible plane cubic has at most one. In particular any smooth cubic with virtual specialization of full degree six has only the simple-contact-through-the-conjugate-triple residual; the possibility of a double virtual cubic factor is paid absolutely. The same argument applies in sheared coordinates provided the actual E is exactly linear in the remaining square label, with any fixed denominators cleared. Bad anchors and opposite repeats are paid as already established.

## The more general leading normal term

Write \(F(H,E-Q_0(H))=\sum_i C_i(H)E^i\), and let \(v_i\) be the multiplicity of the factor \(\tau\) in the nonzero \(C_i\). Put \(r=\min_i(i+v_i)\) and \(C_i=\tau^{v_i}A_i\). The actual identity \(\tau=3SE\) and division by \(E^r\) show, after a uniform rational-denominator clearing, that
\[
 E\ \Bigm|\ \sum_{i+v_i=r}A_i(h)(3S)^{v_i}.
\]
This is just an exact reduction of the first nonzero normal-degree term at the three conjugate virtual points. In particular if there is a unique minimum with \(v_i=0\), then \(E\mid A_i(h)\) and coprimality with \(\tau\) pays the cell as above. If there is a unique minimum with \(v_i>0\), the divisor conclusion instead applies to \(E/\gcd(E,(3S)^{v_i})\), up to the fixed clearing constants already absorbed in \(A_i\). It does not automatically bound that shared gcd on arbitrary supports. The generic simple contact with more than one minimal term remains unbounded by this argument.

## A genuine smooth cubic specimen

In the older 2+2 conventions, take genuine partner \((1,2;3,4)\) and genuine source \((5,29;17,27)\), both at score \(-82\). The partner labels are \((H,K)=(-4,-20)\), \(L=H^2+6H\), \(D=-(H+3)^3-55\), and true \(R=K-L=-12\) with \(3(a+b)R=2D(H)\). Consider
\[
 F(H,K)=K^3+29K^2+(743+70H-2H^2)K+6724-30H-2H^2+28H^3.
\]
This contains that actual point and satisfies \(F(H,L(H))=D(H)^2\). The derivative specialization has remainder \(2H^2-71H+5\bmod D\) and resultant \(38152701\) against D (up to order sign); indeed the pointwise proof uses the fixed scale \(4F\) since the actual divisor identity is with \(2D\), not D. At the actual \(H=-4\), \(4F_K(H,L(H))\) is divisible by \(R=-12\). The reduced mod-5 discriminant in K is \(-H^6+2H^5+2H^3-1\), squarefree by the Euclidean algorithm. The highest homogeneous part restricted to \(H=1\) is \(K^3-2K+28\) of discriminant \(-21136\), also nonzero mod 5; there is no point at \([H:K]=[0:1]\) at infinity. Therefore the plane cubic is smooth. For the affine verification it suffices that the discriminant in K is squarefree: a singular point that is a double K-root gives a repeated discriminant root after separating the third root by Hensel; a triple K-root directly gives a repeated discriminant root by the cubic formula. The specimen is a genuine repeated-contact branch, not a formal virtual-only condition.
