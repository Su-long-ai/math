# The nonpure one-pole degree-nine branch with ordinary degree three

**Main scalar theorem OPEN.** Continue the [degree-six nonpure one-pole theorem](https://github.com/Su-long-ai/math/blob/b13205f05eca9ca50d91cda404541b24d84cc2c0/notes/support-noncube-one-pole-sextic.md), with the same genuine original score \(K=t-f(X)\), same signed hidden roots \(A,B,C\), and the same \(U=B+C,V=B-C\). This pays \(d=9,\ \deg U=3,\ \deg A=7\) by \(Ln^5\), without a carrier menu. It does **not** pay the other \(d=9\) case \((\deg U,\deg A)=(6,8)\), and does not supply a rational curve from original excess.

## 1. Literal shape and score budget

The exceptional \(K\)'s from the previous Cayley–Salmon/Picard argument still cost \(Ln^5\). In the generic branch that proof gives the genuine one-pole curve class \(3H\): the nine initial lines have intersection 3 each by Galois, and the three fixed-assignment mutually skew lines kill the perpendicular rank-two component. Its unique cubic equation on the surface is \(U^3+W L_2=0\) (modulo a scalar multiple of the surface equation). At infinity, \(U=0\) is the flex tangent, so the section has divisor \(9P\) on the smooth plane cubic; the two restrictions differ by a scalar multiple of the plane cubic equation, which can be subtracted from the ambient section. The affine degrees \(\deg V=9,\deg A=7,\deg U=3\) force the coefficients of \(V^2,AV,A^2,UV,UA\) to vanish in order, since they have unique degrees \(18,16,14,12,10\), respectively. Hence
\[
                                 V=W_3(U)+cA,\qquad \deg W_3=3 .
\]
The coefficient of \(V\) is nonzero because it must cancel the degree-nine \(U^3\). At any fixed \(\kappa\ne0\), it suffices to prove that the ratios \(K^2/\kappa^3\) for this literal shape lie in a finite set independent of \(K\). Then fixing the real \(E,t\) and one of its finitely many \(K\)'s leaves only \(O(1)\) true \(X\)'s and \(Ln\) real target triples (the original signed binary-score divisor argument). The total is \(Ln^5\), all heights.

## 2. Trace equations

Normalize the rational polynomial parameter by \(U=z^3-pz-q\); an algebraic scalar extension for this monic parameter does not affect finiteness. The actual pole orders \(3,7,9\) are coprime, so the parameter is birational and the minimal equation in \(A\) over the \(U\)-line is cubic. In the notation of the sextic equation (6), \(g=c^2/4\) and
\[
			 A+gU=m z+n(z^2-2p/3),\quad
             m=aU^2+bU+d_0,\quad n=hU+e,\qquad a\ne0 .
\]
Its half trace-square \(P_0\) and norm \(S_0\) retain exactly the same formulas in \(m,n,p,Q_0=U+q\). The same constant term identity (6) applies with \(W_3\), \(\kappa=-P_0(0),K=S_0(0)\).

**The \(c=0\) case.** Set \(L_0=p^3/27\). Making \(P_0\) constant successively forces
\(m=a((U+q)^2-L_0),\ n=-pa(U+q)/3,\ \kappa=-p^7a^2/729\).
Indeed \(p=0\) would force \(\kappa=0\); for \(p\ne0\), work in \(U+q\), compare degrees \(4,3,2,1\), and solve those coefficients successively. The norm is \(a^3P_7(U+q)\), where \(P_7(T)=T^7-7L_0 T^5+14L_0^2T^3-7L_0^3T\). If \(q=0\), then \(K=0\) is already paid. Otherwise the monic sextic
\[
                        \frac{P_7(U+q)-P_7(q)}{U}
                         +\frac{U^2}{4a^3}+\frac{\kappa}{a^3}
\]
must be a square. Its degree-one coefficient, after matching the leading coefficients of the cubic square root, forces \(q^2=4L_0\) or \(q^2=12L_0/17\). The degree-two coefficient in the first case gives \(-1/(4a^3)=0\), impossible; in the second it gives \(a^3 L_0^2=-289/196\). But \(ap^2\) is rational (monic rescaling of the original rational \(z\) divides \(a,p\) by the same cube root, which cancels in \(a p^2\)). The forced equality \((ap^2)^3=-729\cdot289/196\) has 17-valuation 2, impossible.

## 3. Finite normalized shapes for \(c\ne0\)

At leading order, \(-a=(pa+3h)^2/(3c^2)\), so \(pa+3h\ne0\). A common algebraic scaling of the three raw coordinates and the induced scaling of the monic parameter sets \(pa+3h=1\) (this quantity scales by the inverse two-thirds power of the common raw scale). Unlike a genus argument, the finiteness here is over \(\overline{\mathbb Q}\); the gauge need not be rational. The invariant \(K^2/\kappa^3\) survives. Then \(a=-1/(3c^2),\ h=(1-pa)/3\). To avoid huge lists of coefficients, [the exact coefficient certificate](../experiments/check_support_noncube_one_pole_nonic_thin.py) constructs them from the trace identities and verifies the following finite eliminations. Write
\[
      p=c^2 P,\quad b=cB,\quad q=c^3 Q,\quad d_0=c^4 D,\quad e=c^3 E .
\]
Eliminate \(E\) by the degree-six coefficient and \(D\) by degree five, except \(2P+3=0\). In that exception they give \(E=0,Q=-3B\); the degree-three and degree-two coefficients give \(Dc^3=\pm1,\ B=0\), and the degree-one coefficient then fixes finitely many \(c\)'s (\(c^3-12c\mp8=0\)). There are no free shapes here.

For \(2P+3\ne0\), equation degrees \(4,3,2,1\) after the substitution have forms
\[
 g_4=0,\qquad c^6g_3+h_3=0,\qquad g_2=0,\qquad c^2g_1+h_1=0 ,
\]
after removing nonzero powers of \(c\). The constant \(h_3\) is \(11337408(2P+3)^2\), so \(c^6\) is determined whenever the equations are soluble. For \(Q=0,B\ne0\), the degree-four equation determines \(B^2\) as a rational function of \(P\), with the branch \(P=0\) impossible, and the degree-two equation gives a nonzero univariate numerator in \(P\). For \(Q=B=0\), eliminating \(c^2\) between the degree-three and degree-one equations gives a nonzero univariate. Thus both yield finitely many tuples.

For \(Q\ne0\), use \(v=B/Q,Z=Q^2\). The degree-four equation is now \(a_1(P,v)Z+a_0(P,v)=0\), with \(\gcd(a_1,a_0)=1\). The degree-two \(g_2\) is quadratic in \(Z\), exhaustively. After setting \(Z=-a_0/a_1\) when \(a_1\ne0\), clear denominators in \(g_2=0\) and in \(h_3g_1^3-g_3h_1^3=0\). The certificate finds exactly the following common-factor possibilities:
\[
 3v+1,\quad 2P-3,\quad 2P+3,\quad 12P^2v+8P^2-9 .
\]
The first makes \(a_1=0\); the second gives \(Z=0\); the third was removed; the fourth forces \(Z=4P^3/27\) and \(g_3=0\) with \(h_3\ne0\). On the remaining bidegree-\((5,4)\) factor the second polynomial is not divisible by it, so the intersection is finite. This elimination is valid also when \(g_1=0\), since it did not divide by \(g_1\).

When \(a_1=a_0=0\), there are finitely many \(P,v\) by their coprimality (their resultant has roots only \(P=\pm3/2\)). The only candidate where \(g_2\) could vanish identically in \(Z\) after \(P=-3/2\) is removed is \(P=3/2,v=-1/3\), as verified by the coefficient ideal containing \((3v+1)^4\). There \(g_3=0,\ h_3\ne0\), impossible. Otherwise the quadratic determines finitely many \(Z\). Thus each normalized shape is finite even over \(\overline{\mathbb Q}\), completing the true score budget of §1.

**Remaining degree nine.** When \(\deg U=6,\deg A=8\), the \(U^3\) and \(V^2\) terms in \(U^3+L_2\) both have degree 18 and need not vanish individually. The same linear-in-\(A\) trace method is not a receipt for that branch.
