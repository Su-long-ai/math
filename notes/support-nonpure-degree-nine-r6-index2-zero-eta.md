# Zero \(Z^2\) coefficient in the degree-nine quadratic-projection shape is paid

**Unrestricted scalar theorem OPEN.** This follows the [quadratic-subfield singular pivot](https://github.com/Su-long-ai/math/blob/d12112afbb0dda588bc616da08e7fb7bf8e1c72e/notes/support-nonpure-degree-nine-r6-index2-singular-pivot.md). At raw degree nine, \((\deg r,\deg W,\deg Z)=(6,9,8)\), use the index-two projection to \((r,Z)\) on that retained fixed-head nonpure Picard chart. If \(\eta=0\) in its actual polynomial section \(W^2=\gamma r^3+\eta Z^2+\cdots\), the corresponding level palette is absolutely finite. Thus this whole chart, including where its further divisors vanish, costs \(Ln^4\) physical octets by the earlier exact count. The birational projection and the remaining index-two locus \(\eta(12d+\eta)\ne0\) are not treated here.

## 1. Actual variables

Use the previous coordinate reductions
\[
 r=s^3+ps+q,\qquad
 Z=(-3r+B)s+C_0(s^2+2p/3)-\eta r/4,\qquad
 [4(\ell-f(Z))-r^3-4\kappa r]/(108r)=(s-d)Q_4(s)^2 ,
\]
with \(Q_4\) monic. The two coefficients \(\kappa,\ell\) are read from the trace and norm at \(r=0\). Here \(q\) denotes a polynomial coefficient, not a mark. The five differences \(F_i\) on \(s^i\), \(0\le i\le4\), are obtained after determining \(Q_4\) by the four leading equations. All computation in this note is reproduced by the [exact SymPy script](https://github.com/Su-long-ai/math/blob/11639889d331c43efb54caa9f893fe80255e5221/experiments/check_support_degree_nine_r6_index2_zero_eta.py).

For \(\eta=0\), \(d=0\) is the previous paid singular branch, and the corner \(C_0=0\) was excluded in the previous note. Thus \(dC_0\ne0\). \(F_4=0\) is linear in \(q\) of coefficient \(3d^2/4\), so solve \(q\). Put
\[
         D=d^3\ne0,\quad c=C_0/d^2\ne0,\quad P=p/d^2,\quad u=B/d^3.
\]
Clear the powers of \(d\) and rational constants from the remaining equations, obtaining \(T_i=0\), \(i=0,1,2,3\). Only \(T_0\) still explicitly uses \(d\); its powers \(d^0,d^2\) suffice, and \(d^6=D^2\). In this notation \(T_2\) is linear in \(u\) with coefficient \(576Dc\Delta\), where
\[
             \Delta=-48P+16c^2-24c-27.
\]
This identity and all exceptional pivots are computed from the physical section; the equations are not free choices of parameters.

## 2. Nonzero \(\Delta\)

Solve \(u\) and let \(A_3,A_1\) be the cleared \(T_3,T_1\) numerators. The cleared third numerator has form \(J_0+d^2J_2\). Therefore every real candidate must obey \(Y=J_0^3+D^2J_2^3=0\) as well. Cubing is used only as a necessary equation. The literal \(\operatorname{Res}_D(A_3,A_1)\) factors into powers of \(c,\Delta\), a factor \(48P+16c^2-72c+81\), and a primitive polynomial \(H(P,c)\) of total degree 18 and \(P\)-degree nine.

* For \(H=0\), specialize at \(c=1\). The full \(P\)-degree survives, with leading coefficient \(3298534883328\). The actual \(\operatorname{Res}_D(A_3(1),Y(1))\), as a polynomial in \(P\), is coprime to this full specialized \(H\). Therefore the two eliminants have no common nonvertical component in \((P,c)\); any shared factor of \(H\) retains positive \(P\)-degree at the specialization. Its \(P\)-coefficient content is 1, excluding vertical components too. There are finitely many \((P,c)\).
* On \(48P+16c^2-72c+81=0\), simply substitute for \(P\) **before re-evaluating the \(D\)-degrees**. Both remaining equations become linear in \(D\); their true-degree resultant is a nonzero polynomial of \(c\), so again finitely many \((P,c)\). Using the original degree-two resultant on this exceptional line would just return zero and lose the distinction.

In either case even a finite \((P,c)\) fibre must not be assumed to give finitely many \(D\). The coefficients of \(A_3,A_1\) in \(D\), with the equation \(z_*c\Delta-1=0\), have exact Gröbner basis \([1]\); hence they are never both identically zero in \(D\) on the regular chart. This leaves finitely many \(D\), and then finitely many \((d,C_0,p,B,q)\).

## 3. Zero \(\Delta\)

Put \(P=(16c^2-24c-27)/48\). Now \(T_2\) has the factor \(4c-3\); after division, the remaining affine \(D\)-coefficients are coprime (the coefficient gcd of the original \(T_2\) is precisely \((4c-3)/4\) up to a unit). If \(c\ne3/4\), solve this \(D\)-linear equation. The \(\operatorname{Res}_u(T_3,T_1)\) after that substitution and denominator clearing is a nonzero polynomial in \(c\), hence finitely many \(c\). One leading quadratic \(u\)-coefficient is \(2304(4c-3)^2(4c+9)^4\); the only remaining possible failure \(c=-9/4\) gives the forbidden \(D=0\). Thus even those fibres have finitely many \(u\). If \(c=3/4\) exactly, work directly in the original \(F_3,F_0\) after the \(q\)-solve, with \(C_0=3d^2/4,\ p=-3d^2/4\). Their \(B\)-resultant is a nonzero polynomial of \(d\) of degree 17, and the leading quadratic \(B\)-coefficient of \(F_3\) is a nonzero constant. This gives finitely many shapes on the final pivot.

Thus for each original nonzero \(\kappa\) the geometric shape palette makes the actual integer \(\ell\) belong to a finite list independent of height. The one-place normalizations used only global scaling and parameter translations and preserve \(\ell^2/\kappa^3\); they do not transform a real source, target, weight, or assigned prime in the final count. The [genuine finite-level ledger](https://github.com/Su-long-ai/math/blob/a59e5a68b40a0f50d2d8ab42e5714edd7d806695/notes/support-nonpure-degree-nine-r3-shape-finite.md#4-real-count-and-limits) yields \(Ln^4\) true octets in this scope. No explicit signed signal follows.
