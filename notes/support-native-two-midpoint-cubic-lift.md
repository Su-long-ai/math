# Two-boundary cubic carriers: their real midpoint lift and its torsion limit

Support only. Some actual branches cost \(L n\) at a fixed nonzero \(t\), with \(L=M^{o(1)}\). There is a genuine irreducible **two-boundary, two-slope** carrier whose actual fixed-head lift is generically genus four and whose natural elliptic quotient is non-isotrivial and has **no generic torsion over any constant field extension**. That example does not assert a large true roster. Neither point proves the unrestricted eighth moment.

## 1. Exact normal form at the lowest degree

Use the actual four integer roots \(x,y;u,v\) with nonzero ordered gaps \(J=x-y,\ K=u-v\), and nonzero scores
\[
 G=P(x)-P(y),\quad H=G-t=P(u)-P(v),\quad P(w)=w^3+\kappa w.
\]
Work with rational coefficients of polynomial height where height is used. This is a statement about one supplied global component, not a new supplier of low-degree or low-height components. Use
\[
 V=(G-J^3)/J=3xy+\kappa,\qquad V_l=(H-K^3)/K=3uv+\kappa.
\]
Suppose the irreducible global carrier \(F(J,K,G)\) is quadratic in \(K\), has both physical slopes at \(K=H=0\), and contains also \(J=G=0\). By the [two-slope valuation](support-native-mixed-quadratic-carrier-genus.md), its \(K^0\) coefficient is a nonzero multiple of \(H\). Assume the **whole** polynomial, not merely one factor, after specializing the actual upper head \(x=z\) and removing the common \(J^m\), has total degree at most three in \((J,K)\) for generic \(z\).

To see the resulting precise shape, write \(\widetilde W=G-J^3\) before specializing. For monomials \(J^r\widetilde W^s\) the specialized vanishing at \(J=0\) is \(r+s\), and the degree in \(J\) is \(r+2s\): the corresponding leading coefficients are powers of \(3z^2+\kappa\) at zero and of \(-3z\) at infinity. In a polynomial having fixed \(K\)-degree and fixed one of those two degrees, the distinct powers cannot cancel identically in \(z\). For the \(K^0\) term write \(H\, C(J,G)\). Its specialized degree is at most \(m+3\), whereas \(H\) has degree three and nonzero constant \(-t\). Thus for \(C\) one needs \(r+2s\le m\) and \(r+s\ge m\), forcing \(s=0,r=m\). For coefficient \(i=1,2\), after dividing by \(J^m\) every surviving term is \(J^{r+s-m}V^s\) with ordinary total degree at most \(3-i\). Up to a scalar the full physical equation is therefore
\[
 H+K\,B(J,V)+K^2 A(J,V)=0,\qquad \deg A\le1,\quad\deg B\le2.                 \tag{1}
\]
The head dependence at \(J=0\) cannot simply be ignored. In fact \(F=J^m\) times (1) after replacing \(V=(G-J^3)/J\). Irreducibility forces \(m\) to be the minimum power that clears the denominators, and \(m>0\) since otherwise \(F(0,0,0)=-t\). In particular a dependence via \(JV\) only does not suffice.

If the **same** full global polynomial also has total degree at most three after fixing the actual lower head and removing its common \(K\) factor, the shape simplifies further. Write
\[
 A=A_0(J)+a_VV,\quad B=B_0(J)+(b_V+b_{JV}J)V+b_{VV}V^2.
\]
Under the lower specialization, \(\widetilde W=t+K^3-J^3+K V_l\) with \(V_l\) affine in \(K\). The common lower factor is exactly \(K\): after division its constant coefficient in \(K\) is the specialization of the nonzero \(F_K(J,0,t)\) plus \(J^m Q(u,u)\), whose \(u\)-dependence prevents generic cancellation. If \(b_{VV}\ne0\), \(m=2\) and the sole top degree-six term is \(b_{VV}(K^3-J^3)^2\). Otherwise \(m=1\), and the degree-four term is \((a_VK+b_{JV}J)(K^3-J^3)\). Therefore under the stated simultaneous condition
\[
 A=A_0(J),\quad B=B_0(J)+cV,\quad c\ne0,\qquad
 V_l+cV=-K^2-A_0(J)K-B_0(J).                                                 \tag{2}
\]
No statement about small geometric factors of a higher-degree slice is implicit here.

Let \(D=J+cK\) and \(N(J,K)=t-J^3-A_0(J)K^2-B_0(J)K\). The exact equation is \(DV=N(J,K)\). On \(D=0\), the polynomial \(T(K)=N(-cK,K)\) (degree at most three, constant \(t\)) leaves \(O(1)\) \(K\)'s and then \(O(1)\) \(J\)'s. A fixed nonzero lower gap \(K\) supplies at most \(n\) actual pairs; their nonzero upper scores give only \(L\) actual upper pairs (gap divides the score, then solve the fixed quadratic). More generally if \(D\ne0\) is fixed, solve \(J=D-cK\) and freeze the true lower head \(u\). The equation in \(K\) has degree at most three; at \(K=0\) its value is a fixed constant minus \(D(3u^2+\kappa)\), up to a sign according to which side is subtracted. Thus at most two exceptional \(u\)'s can make it identically zero; they cost \(Ln\) via the direct chord-score argument. The other \(u\)'s each give \(O(1)\) \(K\)'s and \(O(1)\) upper roots by the known \(J,G\). If \(T(K)\) is constant, all these true rows cost \(Ln\): polynomial division along \(J=-cK\) and fixed common denominator clearing give a nonzero scaled integer \(D\) dividing a fixed nonzero multiple of \(t\). Indeed \(N(J,K)-T(K)=D\,R(J,K)\) with rational polynomial \(R\), and \(V\) has fixed denominator. For nonconstant \(T\), this divisibility does not price the number of different \(K\)'s.

## 2. What the genuine second midpoint does (and does not) buy

At an actual head \(z=x\), set \(H_z(J)=J^3-3zJ^2+(3z^2+\kappa)J-t\) and specialize \(A,B\) in (1). They become rational polynomials of degrees at most one and two. Put \(S=u+v,\ W=K+2A\). The genuine physical lift is
\[
 A K^2+BK+H_z=0,\qquad W^2+3S^2=R_2(J)=4A^2-4B-4\kappa.                  \tag{3}
\]
This uses the actual two integer lower roots, not merely \(K\mid H_z(J)\).

* If \(R_2\) is constant, bounded denominator clearing and the definite norm make \(L\) possible \(W,S\) in total. With \(B=A^2-\kappa-R_2/4\), substituting \(K=W-2A\) in the cubic leaves the leading \(J^3\) coefficient \(1+2(A')^3\), nonzero for rational \(A'\). Thus this branch costs \(L\) per true head.
* If the normalized base \(A K^2+BK+H_z=0\) is genus one and the normalized cover by (3) is **geometrically connected and unramified**, this also costs \(L\). Exclude the finitely many singular points/ramification of the \(J\) coordinate. A true rational row provides origins on source and base; the degree-two map is then an isogeny, so the dual has a rational order-two kernel on the base. Apply [Naccarato, Theorem 1.1](https://arxiv.org/pdf/2105.04032) on the base. In detail, its squarefree model is \(Y^2=d(J)\), \(3\le\deg d\le4\), with polynomial-height coefficients (take the squarefree part of \(B^2-4A H_z\)). At a true unbranched point write \(J=J_0+X,\ Y_0\ne0\), and take \(q_1,q_2\) the first two Taylor coefficients of the branch \(Y_0+\cdots\). The functions \((Y+Y_0+q_1X)/X^2\) and \((Y+Y_0+q_1X+q_2X^2)/X^3\) have respective poles two and three at this point and no other pole. The Weierstrass relation follows from Riemann–Roch in degree six and constant-size linear algebra after reducing \(Y^2=d(J)\); coefficients and actual point heights are polynomial in \(M\). Clear the fixed model denominators and use a fixed sufficiently large power of \(M\) as Naccarato's height cutoff. There are at most two midpoint lifts per base point. If the cover splits geometrically, the dual-isogeny argument does **not** apply.
* For nonconstant \(R_2\), a true inert-prime screen is available but not a subpower theorem. Put \(T_0=H_z+2A^3+2\kappa A\). Outside fixed denominator primes, an odd \(\ell\equiv2\bmod3\) dividing \(R_2(J)\) forces \(W=S=0\bmod\ell\), hence \(T_0(J)=0\bmod\ell\) by (3). If \(\operatorname{Res}(R_2,T_0)\ne0\), such primes all divide this fixed resultant. No conclusion about the density of eligible arbitrary actual roots follows without more input.

A useful exact branch test is to set \(U=K^2+4AK+4(B+\kappa)\), \(L_1=4A^2-B\), \(L_0=4A(B+\kappa)-H_z\). The base equation gives \(AU=L_1K+L_0\). Thus zeros of \(U=-3S^2\), away from \(A L_1=0\), correspond bijectively to roots of
\[
 \mathcal R=L_0^2-4A L_0 L_1+4(B+\kappa)L_1^2 .
\]
For simple roots of \(\mathcal R\) these are simple zeros on the smooth normalized base (substitute \(K=-L_0/L_1\) locally; the intersection multiplicity is one). In the generic sextic case there are six such simple zeros, no other finite zeros, and the three generic base infinity branches have only even poles. Riemann–Hurwitz gives genus four for the connected cover of the genus-one base. If the lift is an integral degree-six affine curve, the same actual coordinates \((J,K,S)\) have height \(O(M)\); [Castryck–Cluckers–Dittmann–Nguyen, Theorem 3](https://rcluckers.perso.math.cnrs.fr/prints/Cast-Cl-Ditt-Nguy.pdf) bounds them by \(O(M^{1/6}\log M)\) per head. This is a power improvement over using the nominal cubic base alone, not \(L\).

## 3. Actual two-boundary witness with no constant-field generic torsion

Take \(P(w)=w^3,\ t=-30,\ A_0(J)=J,\ B_0(J)=3J^2-2J-45,\ c=1\). The supplied global polynomial is
\[
 F=(J+K)G+30J+J^2K^2+JKB_0(J)-KJ^3 .
\]
It is primitive linear in \(G\): its constant term at \(K=-J\) is \(30J-J^4+2J^3+45J^2\ne0\). It contains **both** boundary lines and has both slopes at both (Newton orders \((1,0,0,\dots)\) upon expanding in \(J\) at \(G=0\), respectively \(K\) at \(G=t\)). It lies in the simultaneous class (2). The four actual distinct positive roots \((x,y;u,v)=(2,1;4,3)\) give \(J=K=1,\ G=7,\ H=37,\ S=7\) and satisfy \(F=0\).

At \(z=2\), \(A=J,\ B=3J^2-8J-33\). The base discriminant and the exact branch polynomial are
\[
 \Delta=5J^4-24J^3-182J^2+408J+1089,\quad
 \mathcal R=89J^6-660J^5-1620J^4+15052J^3+21276J^2-91944J-142848 .
\]
Reduction mod \(11\) verifies squarefreeness of both and \(\gcd(\mathcal R,A L_1)=1\); both preserve degree. At infinity the base has two long slopes \(K/J=k_*\) satisfying \(k_*^2+3k_*+1=0\), and one direction \(J/K=0\). In the former, \(U/J^2\to k_*+11\ne0\); in the latter \(U/K^2\to1\). These three base infinity points are smooth with simple pole of the respective large coordinate (the leading cubic is the product of three distinct linear forms). Hence all these poles have order two. The six simple finite branch points prove genus four. The degree-three and degree-two projective equations form a proper complete intersection. At finite \(J\) all fibres are finite (at \(A=0\), \(B=-33\)); at infinity the genuine conic has rank three, so it shares no component with the three lines of the leading cubic. The connected affine lift therefore has degree six. These conditions hold generically in \(z\) since they hold at \(z=2\).

There is a stronger torsion test valid as \(z\) varies. The binary-quartic coefficient list in descending \(J\)-degree is
\[
 [5,\ -12-6z,\ -266+12z+15z^2,\ 60+270z-12z^2-18z^3,\ 2025-270z^2+9z^4].
\]
Its two standard invariants ([binary quartic Jacobian formula](https://www.cambridge.org/core/journals/canadian-journal-of-mathematics/article/heights-and-quantitative-arithmetic-on-stacky-curves/5A484D7A9F8321A733957DE259C112A8)) have increasing \(z\)-coefficient lists
\[
 I=[194416,4416,-19608,-504,441],\quad
 \mathcal J=[-162907328,-52992,23133888,285984,-880200,-20088,3942].
\]
The Jacobian can be written \(Y^2=X^3-27 I X-27\mathcal J\). Its discriminant is a nonzero constant multiple of \(4I^3-\mathcal J^2\), degree twelve with leading coefficient \(327525120\); the polynomial and its derivative are coprime mod \(7\) with leading coefficient a unit. Therefore the Weierstrass surface over \(\mathbb C\) has twelve nodal irreducible fibres and smooth infinity, using the degrees four and six for the transition at infinity. Its \(j\)-function has simple poles and so is nonconstant. The height pairing for an elliptic surface with no reducible fibres implies that the generic Jacobian has no torsion over \(\mathbb C(z)\): any section other than zero has self-pairing \(2\chi+2(S.O)>0\), with \(\chi=1\). See [Kloosterman, Lemma 4.2 and Proposition 4.5](https://arxiv.org/pdf/1508.04300). In particular a constant number field extension, even one containing all cube roots of unity, cannot supply constant-field generic torsion for this natural elliptic quotient. At the displayed actual head \(z=2\), the base has \(17,22\) points over \(\mathbb F_{13},\mathbb F_{19}\) (both good and split in \(\mathbb Q(\sqrt{-3})\)); prime-to-residue-characteristic torsion injectivity also proves no torsion over that fixed field on this particular specialization. This does not characterize every individual specialization or additional elliptic quotient.

[BigInt regression](../experiments/check_support_native_two_midpoint_cubic_lift.js) checks the actual roots, the squarefree branch certificate, quartic invariants and geometric torsion certificate, the two finite-field counts, and a genuine same-root constant-\(T\) example. It checks algebra, not the proven cited curve theorems.

## 4. The complementary Prym does not hide another elliptic quotient

For the actual \(z=2\) specialization, the double cover and the base have good reduction at \(11\). This is seen in the smooth base with squarefree quartic discriminant and in the six simple disjoint branch points of \(\mathcal R\bmod 11\), with \(A L_1\) nonzero there. The three pole sections remain disjoint, each of order two; the leading unit at each remains nonzero. These local charts construct the smooth proper double cover (over an unramified extension if needed): at branch points use a simple uniformizer, and at poles remove the square of the pole parameter before adjoining the square root. Its Jacobian splits up to isogeny into the base and the dimension-three connected Prym, using the pullback and norm of the degree-two map.

The numbers of base points over \(\mathbb F_{11^r}\) for \(r=1,2,3\) are \(14,140,1274\); for the lifted curve they are \(17,141,1340\). The sums of the \(r\)-th powers of the Prym Frobenius eigenvalues are the base counts minus the cover counts, namely \(-3,-1,-66\). Newton identities and Frobenius reciprocity give
\[
 f(T)=T^6+3T^5+5T^4+28T^3+55T^2+363T+1331
     =T^3g(T+11/T),\quad g(Z)=Z^3+3Z^2-28Z-38.
\]
In counting points, use the finite \((J,K)\) chart, solve the exact quadratic for \(S\), and add the three base infinity points. For the cover, both long branches have two rational lifts each at \(11\), while the vertical branch has two lifts only at even \(r\). Explicitly the long slopes are \(2,6\in\mathbb F_{11}\), and \(S^2/J^2=-k_*/3\) has residues \(3,9\) which are squares. At the vertical branch \(S^2/K^2=-1/3=7\) is not a square.

The cubic \(g\) has no rational root. For any root \(\alpha\) of \(f\), the real element \(\alpha+11/\alpha\) therefore generates a real cubic field. The element \(\alpha\) is genuinely nonreal: by the Weil bound the only real possibilities are \(\pm\sqrt{11}\), which would give quadratic roots of the irreducible \(g\). Thus \(\mathbb Q(\alpha)\) has degree six. It has **no quadratic subfield**: the squarefree mod \(29\) factorization of \(f\) has degrees \(1,1,4\). A quadratic intermediate field would give a Galois-invariant two-block system of size three on the six roots. An element preserving both blocks has only cycles of length at most three, and an element swapping them has only even cycles; Frobenius of cycle type \(1,1,4\) is impossible. Further the \(11\)-adic Newton polygon of \(f\) has slopes \(-1,0\) (its three middle-index threshold gives the vertices \((0,3),(3,0),(6,0)\)), so \(\alpha^m\notin\mathbb Q\) for every \(m\ge1\): if rational then \(\alpha^m=\bar\alpha^m\) and \(\alpha^{2m}=11^m\), forcing valuation \(1/2\). With no quadratic intermediate field this rules out \([\mathbb Q(\alpha^m):\mathbb Q]\le2\). An elliptic factor over \(\overline{\mathbb F}_{11}\) would be defined over some \(\mathbb F_{11^m}\), with at least one Frobenius eigenvalue of degree at most two, among the \(\alpha^m\). Thus none exists. In dimension three a proper nonzero factor or its isogeny complement would have dimension one, so the Prym is geometrically simple.

Endomorphism idempotents specialize injectively at good abelian reduction (extend over the discrete valuation ring by the Néron mapping property; prime-to-residue-characteristic Tate modules preserve the action and hence nonzero idempotents). Thus the Prym is simple over \(\overline{\mathbb Q}\) at \(z=2\), and also over the geometric generic head field by specializing any putative geometric idempotent after finite base change to a place above the smooth \(z=2\) fibre. See also [Cantoral-Farfán–Lombardo–Voight, Proposition 6.1.8 and Remark 6.1.9](https://jvoight.github.io/articles/TypeIIIExample-081623.pdf) for this specialization argument.

Consequently any elliptic quotient of this genuine generic Jacobian over \(\mathbb C(z)\) is isogenous over that field to the base elliptic quotient above. Torsion-freeness is isogeny-stable here: if such an isogenous curve had a rational point of prime order \(\ell\), every Galois element on its \(\ell\)-torsion would have characteristic polynomial \((X-1)^2\), since the cyclotomic determinant is trivial. The isogenous rational Tate modules give the same characteristic polynomial modulo \(\ell\) on the base's \(\ell\)-torsion. Every image element on the base is then unipotent of \(\ell\)-power order, and by Cauchy's theorem the image is an \(\ell\)-group. Its action on \(\mathbb F_\ell^2\) fixes a nonzero vector: the number of fixed vectors is divisible by \(\ell\), and includes zero. This contradicts the torsion-free base. The example thus rules out a universal *generic fixed-field torsion* route through an elliptic quotient, not exceptional arithmetic of specializations, nor the desired bound on actual high-multiplicity source rows.

The [expanded BigInt regression](../experiments/check_support_native_two_midpoint_cubic_lift.js) enumerates the three extension fields, verifies their six counts and Frobenius recurrence, and certifies the mod-\(29\) factorization by the degrees of \(\gcd(f,T^{29^j}-T)\).