# The separated sextic ternary chart is impossible

This is an exact continuation of the [ternary carrier and Picard exit](support-ternary-carrier-degree-and-picard-exits.md#4-generic-rational-picard-group-and-the-next-exact-degree-six-form). It closes the degree-six rational-polynomial one-place branch when the linear term in the lone lower-degree root vanishes in the forced affine quadric. It does not close the coupled coefficient, any higher degree, or the unrestricted moment.

Assume \(f(X)+f(Y)+f(Z)=T\ne0\), \(f(U)=U^3+\kappa U\), and a rational-polynomial parametrization of exact maximal degree six with \(s=X+Y\), \(v=X-Y\), \(\deg s=3,\ \deg v=6,\ \deg Z=5\). Assume its quadric form is **separated**
\[
 v=A s^2+B s+D,\qquad A\ne0.
 \tag{1}
\]
Then there is no such parametrization over \(\mathbb Q\), even without a sign condition on its evaluated roots.

## 1. Normalization and trace

Translate the rational parameter so the cubic \(s\) has no quadratic coefficient. If its leading coefficient is \(a\ne0\), and \(Z\) has leading coefficient \(z_5\), the leading identity gives \(3(Aa)^2+4(z_5/a)^3=0\). A rational solution of this nonzero cusp has \(Aa=6\ell^3,\ z_5/a=-3\ell^2\), with \(\ell=-(Aa)/(2z_5/a)\in\mathbb Q^\times\). Rescale the parameter by \(\ell^{-1}\), relabel \(a\), and divide all coordinates by \(a\). Use \(S=s/a,\ V=v/a,\ Z_*=Z/a,\ k=\kappa/a^2,\ T_*=T/a^3\) and write
\[
 S=t^3+p t+q,\quad V=6S^2+bS+d,\quad
 S^3+3S V^2+4Z_*^3+4k(S+Z_*)=4T_* ,
\]
where \(p,q,b,d\) are rational and \(Z_*\) has leading coefficient \(-3\) in degree five.

Over \(\mathbb Q(S)\), \(t\) has degree three. The element \(Z_*\) generates the same cubic extension: its pole order five is not a multiple of the order three of \(S\), so it is not in \(\mathbb Q(S)\). Its displayed monic cubic has trace zero and linear coefficient \(k\). A polynomial of degree at most five in \(t\) is in the span of \(1,t,t^2\) with coefficients affine-linear in \(S\). With \(E=t^2+2p/3\), trace zero therefore gives \(Z_*=a_1(S)t+b_1(S)E\) with \(b_1(S)=-3S+y\), \(y\in\mathbb Q\). Taking the coefficient of the minimal polynomial via \(-\operatorname{Tr}(Z_*^2)/2\) gives
\[
 p a_1^2 -3(S-q)a_1 b_1-\tfrac{p^2}{3}b_1^2=k.
\]
The coefficients of \(S^3,S^2,S\) now give \(a_1=p^2/3\) and \(p^2(y-3q)=0\).

The norm is found by \(\operatorname{Tr}(Z_*^3)/3\) (for trace-zero cubics):
\[
 N(Z_*)=a_1^3(S-q)+\tfrac{2p^2}{3}a_1^2 b_1-p(S-q)a_1 b_1^2
       +b_1^3\left((S-q)^2+\tfrac{2p^3}{27}\right).
\]
The remaining comparison is
\[
 -N(Z_*)=\tfrac34 S(6S^2+bS+d)^2+\tfrac14S^3+kS-T_*.
 \tag{2}
\]
Its coefficients in \(S^4,S^3\) give \(b=-6q-3y,\ d=5p^3/9+3qy+y^2/4-1/36\). All comparisons here are of exact integer or rational polynomials; there is no height restriction.

## 2. Two rational contradictions

When \(p=0\), \(k=0\), and the \(S^2\) coefficient of (2) gives \(q=(y^3-y)/(18y^2+2)\). Its \(S^1\) coefficient, after substitution and clearing the always-positive denominator, gives
\[
  1215 y^8-7020 y^6-486 y^4-108 y^2-1=0.
\]
For \(u=y^2\ge0\), the rational-root theorem forces \(0\le u\le1\); the equation is strictly negative there, since \(1215u^4-7020u^3\le0\).

When \(p\ne0\), \(y=3q\). The constant coefficient gives \(T_*=q(5p^6+135p^3 q^2+729q^4)/27\), so \(q\ne0\). The \(S^2\) coefficient then forces \(4p^3+27q^2+1=0\). Substituting this in the \(S^1\) coefficient gives \(3p^5-5p^3-1=0\). Its only possible rational roots are \(\pm1,\pm1/3\), none a root.

## 3. Exact interface for the remaining coupled case

If \(V=6S^2+b_0S+cZ_*+d\) with \(c\ne0\), put \(Z_*=Y-(c^2/4)S\) and \(V_0=6S^2+bS+d\), \(b=b_0-c^3/4\). Then \(Y\) has trace zero and the cubic linear/constant coefficients are
\[
 P_S=(3c/2)S V_0+(3c^4/16)S^2+k,\qquad
 Q_S=(3/4) S V_0^2+(1/4-c^6/64)S^3+(1-c^2/4)kS-T_*.
\]
Set \(a_1=cS+x\), \(b_1=-3S+y\), comparing \(P_S\) and \(Q_S\) with the trace/norm formulas in §1. The leading coefficient of \(a_1\) follows by matching degree three in \(P_S\). These identities eliminate \(b,x,d,k,T_*\) by consecutive coefficients. In particular, put \(R=c^2+12p\). The remaining linear coefficient of \(P_S\) is, up to a fixed nonzero factor,
\[
 cR^2(2c^2-R)-72yR(2c^2-R)+1296cy^2+432c-216 R^2 q.
\]
For \(c\ne0\), \(R=0\) is impossible over \(\mathbb Q\) because \(3y^2+1\ne0\). With \(h=36y/R\), the exact value is
\[
 q=\big[(c-2h)(2c^2-R)+c h^2\big]/216+2c/R^2 .
\]
The last two equations are the \(S^2,S\) coefficients of \(Q_S+N(Y)\). Thus the genuine remaining carrier shapes have a concrete two-equation moduli model in \(c,R,h\); the fixed physical \(\kappa\) rescales as \(\kappa=a^2k,\ T=a^3T_*\). No arithmetic finiteness assertion for this coupled moduli curve is made. The [exact rational symbolic regression](../experiments/check_support_ternary_sextic_trace.py) verifies the coefficient eliminations in §§1–2 and the \(R,q\) formula in §3.


## 4. Two further coupled exits and an exact resolvent consequence

Keep \(c\ne0\). The coefficient \(y\) in \(b_1=-3S+y\) cannot vanish over \(\mathbb Q\): after substituting \(y=0\) in the exact \(q\) above, the coefficient of \(S^2\) in \(Q_S+N(Y)\) requires
\[
 R^6+2592R^3-186624=0 .
\]
Equivalently \(w=4(R/12)^3\) satisfies \(w^2+6w-1=0\), impossible rationally.

If the actual label \(f(Z)-T\) is irreducible, the polynomial \(S=t^3+pt+q\) is an irreducible cubic and its root field is that of \(f(Z)-T\). Thus \(q\ne0\). For the nonpure fixed \(\kappa\ne0\), \(p=0\) makes that field a pure cubic field, with discriminant class \(-3\). Hence \(4\kappa^3+27T^2=3r^2\) for a rational \(r\); its denominator squared divides 3, so \(r\) is integer. The exact nonzero norm
\[
 3(r-3T)(r+3T)=4\kappa^3
\]
gives only finitely many such actual \(T\) for fixed \(\kappa\). More generally any supplied exact quadratic discriminant-class menu for these irreducible cubic fields can be paid by the analogous nonzero quadratic norm, but no finite menu for the entire coupled sector is inferred here.

For pure \(\kappa=0\), the same \(p=0\) branch is also impossible over \(\mathbb Q\). In the cubic field at \(S=0\) the form of the root is \(x t+y t^2\) with \(t^3=-q\ne0\). The requirement that its cube is rational forces \(xy=0\) by comparing the \(t,t^2\) components. The first cut gives \(y\ne0\); then \(x=0\), and the coefficient equation of §3 gives \(y=c^3/72\). Under this substitution and \(p=0\), the coefficient of \(S\) in \(Q_S+N(Y)\), after the indicated eliminations, is a nonzero rational constant times
\[
 (c^2+12)(5c^6+1728)(c^2-6c+12)(c^2+6c+12),
\]
strictly nonzero over the reals. Thus the still-open coupled rational sextic must have \(c,p,q,y\ne0\) in the irreducible-label branch; in the nonpure case \(p=0\) was paid independently of the full moduli classification.
