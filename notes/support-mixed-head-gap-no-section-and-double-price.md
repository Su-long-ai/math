# Mixed actual head/gap projections: a no-section theorem and the degree-two price

**Unrestricted scalar cubic eighth moment OPEN.** On a supplied bounded-degree polynomial-height true raw carrier \(S\) in one actual nonzero crossed level, consider the projection to an **opposite head and the first physical gap** \((u,j)\). A non-dominant image is paid by [the actual head-to-gap menu theorem](https://github.com/Su-long-ai/math/blob/53e3345d4511c3e158e54ee54c432178e96e7e57/notes/support-positive-raw-gap-and-opposite-head-menus.md#2-a-gap-forecast-may-see-one-full-physical-opposite-head). This note excludes actual dominant geometric degree one and pays actual degree two, for every fixed odd cubic after the usual normalization. The excluded exact levels below are bounded in number and already cost \(Ln^4\) in the original ledger. No raw degree or native fibre genus is assumed.

Work with
\[
 f(x)-f(y)=C+f(u)-f(v),\qquad
 f(w)=w^3+\kappa w,\qquad j=x-y,\qquad m=x+y .
\]
The genuine chart has \(j\ne0\). Its affine curve over the rational function field in the actual \((u,j)\) has the literal elliptic model
\[
 {\mathcal E}_j:\quad Y^2=X^3+144\kappa j^2 X
          +432j^3(4C+4f(u)-j^3-4\kappa j),
      \quad X=-12jv,\quad Y=36j^2m .
\]
This follows from \(4(f(x)-f(y))=j(3m^2+j^2+4\kappa)\); the coordinates \(X,Y\) read the remaining raw variables exactly over the base field. It is the quadratic twist by \(j\) of
\[
 {\mathcal E}'_j:\quad y_0^2=x_0^3+A x_0+B(u,j),\qquad
 A=144\kappa,\quad B=432(4C+4f(u)-j^3-4\kappa j).
\]

## 1. No nonidentity rational point over the mixed base

Take \(K\) a fixed number field containing the fixed coefficients (we can take \(\mathbb Q\) after the standard scaling) and work locally at the genuine gap \(j=0\), over \(K[[j]]\). We show that the relatively minimal elliptic surface for \({\mathcal E}'_j\), whose fibre coordinate is \(u\), has a simultaneous **smooth proper model as a surface over this \(j\)-DVR**, after at most unramified extension. This is different from requiring every elliptic \(u\)-fibre to be smooth.

Homogenize \(A,B\) as the usual Weierstrass sections of \(\mathcal O(4),\mathcal O(6)\) on \(\mathbb P^1_u\). The zero section at fibre infinity is smooth. At finite \(u\) the total Weierstrass surface at \(j=0\) fails smoothness only if simultaneously \(y_0=0\), \(3x_0^2+A=0\), \(f'(u)=0\), and \(x_0^3+Ax_0+B(u,0)=0\). There are boundedly many such exact \(C\), depending only on \(\kappa\), removed. This criterion includes the pure case: when \(\kappa=0\) and \(C\ne0\) the finite cusp fibres of the elliptic pencil are still smooth points on its total surface. All other finite \(u\) charts are smooth over the DVR; possible exceptional \(j\)'s in these polynomial equations do not specialize to \(j=0\).

At \(t=1/u=0\), using \(X_\infty=t^2 x_0,\ Y_\infty=t^3y_0\), the only singular section has local equation
\[
    Y_\infty^2=X_\infty^3+A t^4X_\infty+
               b_3 t^3+b_1t^5+b_0(j)t^6,\qquad b_3=1728\ne0 .
\]
Blow up \((X_\infty,Y_\infty,t)\) over the DVR. In the \(t\)-chart it becomes
\[
       Y_1^2=t\big(X_1^3+b_3+A t^2X_1+b_1t^2+b_0(j)t^3\big).
\]
The exceptional line is smooth except at the three simple constant roots of \(X_1^3+b_3\). After an unramified extension containing them, the quantity in parentheses is an étale coordinate there. Each singular section therefore has the ordinary form \(Y_1^2=t\,v_1\), which resolves by blowing up its three coordinates over the DVR (the charts either give \(Y_2^2=v_2\), or \(1=t_2v_2\), or the exchanged chart). The \(X_\infty\)-chart of the first blowup covers the remaining exceptional points and gives the same three sections; the \(Y_\infty\)-chart has no exceptional points. These are the ordinary minimal \(I_0^*\) resolution charts and give a smooth proper surface family. The associated regular elliptic fibration retains the zero section.

By smooth proper base change, the inertia action on \(H^2\) of its geometric generic surface is trivial, hence so is the action on its rational Néron–Severi group by the cycle class map. The [Shioda–Tate identification of the rational Mordell–Weil group with the Néron–Severi quotient](https://smf.emath.fr/system/files/filepdf/AST_1992__209__99_0.pdf#page=3) is equivariant for this actual elliptic fibration, so inertia is trivial on \({\mathcal E}'_j(\overline{K((j))}(u))\otimes\mathbb Q\).

If \(P\in{\mathcal E}_j(K(j,u))\), transport it to \(Q\in{\mathcal E}'_j\) by adjoining \(\sqrt j\). An inertia element changing the sign of \(\sqrt j\) sends \(Q\) to \(-Q\). The preceding statement gives that \(Q\) is torsion. But \({\mathcal E}'_j\) itself has good reduction as an elliptic curve over \(K(u)[[j]]\) (the generic-in-\(u\) discriminant at \(j=0\) is nonzero); its torsion points are fixed by inertia, as each fixed torsion order gives a finite étale group scheme in characteristic zero. In particular the change of sign in \(K(u)((j))(\sqrt j)\) fixes this torsion point. Hence \(2Q=0\).

There is no nontrivial 2-torsion, even over an algebraic extension of the constant field \(K(j)\) followed by the rational variable \(u\). A root \(x_0(u)\) of \(x_0^3+A x_0+B=0\) would be a polynomial in \(u\) by monicity, and degree one by comparing degrees. Writing \(\lambda u+\mu\), the \(u^2\)-coefficient forces \(\mu=0\). The constant term would then be \(432(4C-j^3-4\kappa j)=0\), impossible in the rational gap. This proves \({\mathcal E}_j(K(j,u))=\{O\}\). In particular the actual dominance of geometric degree one cannot occur: solving the raw carrier would give a finite nonidentity section, not the point \(O\).

## 2. Degree two: exact trace zero and the physically named integer gap

Let the true dominant projection from the geometrically integral \(S\) have degree two. Its function field is the field of the displayed affine point \(P\) over \(\mathbb Q(u,j)\), because \(X,Y,u,j\) read the original raw tuple. The nontrivial conjugate \(\sigma P\) satisfies \(P+\sigma P=O\) by the rational no-section theorem. Therefore its Weierstrass \(X\)-coordinate is unchanged, and the actual opposite mate is a rational function
\[
                             v=R_C(u,j).
\]
This projection statement is unconditional in the actual quadratic extension; its square class need not be a function of \(j\) alone. The numerator and denominator in reduced form have bounded degrees and polynomial height on the supplied carrier: project its bounded-degree description to \((u,j,v)\), whose irreducible graph polynomial is linear in \(v\), and use fixed-degree elimination (or the standard polynomial-height isolation of the actual graph over the many true rows). Any denominators in these polynomial coefficients are cleared from the outset.

If \(R_C\) is not a polynomial in \(j\) over \(\mathbb Q(u)\), numerator and denominator are coprime in that field and the \(j\)-denominator is nonconstant. Outside boundedly many \(u\) where the resultant or the leading denominator vanishes, specialize at an actual integer \(u\). For every genuine integer \(v\) the nonzero denominator at \(j\) divides the fixed nonzero specialized resultant by the integer Bézout identity. These resultants have polynomial height, so there are only \(L\) choices of the value of the denominator and boundedly many \(j\)'s per value. Exceptional roots of the denominator on the rational graph are not included: after specializing those good \(u\)'s their numerator is nonzero and the graph has no such true row. At the finitely many exceptional heads, the usual opposite ordinary binary fixed-head receipt costs \(Ln\) per exact \(C\).

If \(R_C\) **is** a polynomial in \(j\) over \(\mathbb Q(u)\), clear its \(j\)-independent denominator to write \(d_u v=N_u(j)\) for each actual head outside finitely many poles. The literal equality gives divisibility of \(C+f(u)-f(v)\) by \(j\) (after the fixed scaling making \(\kappa\) integral). Reducing \(N_u(j)\) to \(N_u(0)\) modulo \(j\), we get the exact integer divisor
\[
       j\ \mid\ d_u^3(C+f(u))-N_u(0)^3-\kappa d_u^2N_u(0).
\]
For all but boundedly many actual \(u\) this right side is nonzero. Otherwise as rational functions \(f(R_C(u,0))=f(u)+C\). A finite pole of \(R_C(u,0)\) would give a finite pole on the left, so it must be polynomial; its degree must be one by degrees. Over \(\mathbb Q\), comparing leading and quadratic coefficients gives \(R_C(u,0)=u\), which contradicts \(C\ne0\). The right side has polynomial height, giving only \(L\) physical gap names before their still unknown mates.

Thus in both cases the *actual* head \(u\) and exact \(C\) give a subpower-sized genuine integer gap menu. The conclusion is the [existing original-weight head-to-gap bound](https://github.com/Su-long-ai/math/blob/53e3345d4511c3e158e54ee54c432178e96e7e57/notes/support-positive-raw-gap-and-opposite-head-menus.md), with its true comparison against the full scalar \(T\). Any previously supplied menu of \(J\) carriers per \(C\) multiplies the gap-menu size by \(J\); if \(J\ll n^\delta\) with fixed slack this branch is paid relative to \(T\ge n^{5+\delta}\). Non-dominant mixed projections are covered by the same head-to-gap theorem, because any nonzero polynomial relation in the literal \((u,j)\) gives bounded size fibres outside boundedly many actual \(u\).

## 3. What the same trace says in degree three

If the actual mixed projection degree is three, summing the three conjugate raw points still gives \(O\) over \(\mathbb Q(u,j)\). Their complete effective degree-three divisor on the elliptic therefore lies in \(|3O|\) and is the section by a rational Weierstrass line. Its three conjugates are distinct, and a vertical line contains at most two affine points of the elliptic. Thus the literal upper midpoint is affine-linear in the actual opposite mate,
\[
                           m=R_1(u,j)v+R_0(u,j).
\]
There is one genuine extra low-complexity branch. If either of the two line coefficients has a pole at the physical place \(j=0\) over \(\mathbb Q(u)\), clear denominators and write
\[
       m=\frac{P(u,j)v+Q(u,j)}{j^eD(u,j)},\qquad e\ge1
\]
with \(D(u,0)\ne0\) and not both \(P(u,0),Q(u,0)\) zero as polynomials. These coefficients have polynomial height on the fixed degree supplied carrier, from the unique degree-three line (or by the graph elimination just used). For a true integer \(m\), \(j\mid P_0v+Q_0\) with \(P_0=P(u,0),Q_0=Q(u,0)\). If \(P_0=0\) identically, the divisor \(Q_0\ne0\) pays outside its bounded exceptional heads. Otherwise combine this congruence, without inverting \(P_0\), with \(j\mid C+f(u)-f(v)\), obtaining
\[
         j\mid P_0^3(C+f(u))+Q_0^3+\kappa P_0^2Q_0.
\]
The right side is not identically zero, since otherwise \(f(-Q_0/P_0)=f(u)+C\), disproved above. It leaves \(L\) actual gaps per \((C,u)\) outside the ordinary bounded exact-head exceptions, and the original gap-menu theorem pays this branch.

Thus an unpriced degree-three mixed projection must have both coefficients regular at \(j=0\). In that case the resulting literal monic cubic for the unknown mate reduces at \(j=0\) to \(f(v)=f(u)+C\), which has no rational section in \(v\) but is an honest cubic extension. Poles at other places and the remaining mixed-variable denominators have not been paid. The main scalar branch is still open.