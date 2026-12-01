# A sharp fixed-defect cut for the rational companion gap and boundary-linear surfaces

Write \(f(x)=x^3+\kappa x\) with polynomial-height integer \(\kappa\), and choose four genuine actual root roles in signed supports of cardinality at most n and polynomial height in M. Orient the two pairs as differences:
\[
 h=X-Y,\quad Q=X^2+XY+Y^2+\kappa,\quad
 u=Z-W,\quad D=Z^2+ZW+W^2+\kappa,
 \qquad hQ+uD=L\ne0 .
\]
Sign reflection of a root is allowed since f is odd. An exact nonzero binary difference has only \(M^{o(1)}\) lifts: its nonzero gap divides it and then one solves a true quadratic. An exact zero score has \(O(n)\) lifts by solving a cubic after one actual endpoint. Thus tuples with either binary score zero already cost \(O_\eta(M^\eta n)\): the other pair has fixed nonzero score L. This note treats the complementary branch.

## 1. Any rational prediction of the companion gap by the first pair invariants

For any fixed-degree supplied rational function \(R(h,Q)\) with polynomial-height coefficients, one has
\[
             \#\{(X,Y,Z,W):hQ+uD=L,\ u=R(h,Q)\}
                       \ll_\eta M^\eta n ,
\]
where R may be chosen after L or an entire actual source quartet supplying L, but not after X. Only points with its supplied denominator nonzero are selected. Thus this gives a marked \(O_\eta(M^\eta n^5)\) cut in the eight-root comparison. In particular it handles a formerly excluded boundary-linear class of the existing gap–cofactor surface argument; it is not a claim that an arbitrary fixed defect forces such a prediction.

Let \(R=A/B\) and
\[
 Q_X(H)=3X^2-3XH+H^2+\kappa,\quad W_X(H)=L-H Q_X(H),\quad
 r_X(H)=R(H,Q_X(H)),\quad s_X(H)=W_X(H)/r_X(H).
\]
At a genuine point \(r_X(h)=u,s_X(h)=D\). Each nonconstant reduced denominator in one of these two rational functions of H is paid: write it as \(V(H)\) against coprime integral numerator \(U(H)\), and integrality at the point gives \(V(h)\mid U(h)\). The nonzero resultant supplies divisor-many possible \(V(h)\), and each has at most boundedly many inverse h. Coefficients after specialization and reduction stay at polynomial height by fixed-degree arithmetic. Each h fixes the other actual endpoint Y, then the other binary nonzero score has divisor-many lifts.

The cubic \(W_X(H)\) is irreducible for all but \(O_\eta(M^\eta)\) actual X: reducibility forces a rational root of this monic-up-to-sign integral cubic, hence an integer root giving \(f(X)-f(X-H)=L\). The fixed nonzero binary difference count pays that list of X. At each such exceptional X choose actual Y (n choices) and finish by the nonzero binary divisor count.

For regular X, if both rational functions reduce to polynomials then their product is irreducible of degree three, so one of them is constant in H. If the corresponding two-variable rational function is not identically H-constant, such specialization happens at only boundedly many X: the numerator of its formal H derivative is nonzero, and to specialize identically zero all its bounded-degree coefficients must vanish. The finitely many X where an unreduced denominator vanishes identically may also be paid this way. If both two-variable functions are nonconstant with respect to H, this reduces all regular X except boundedly many to the divisor case.

Finally both two-variable functions are invariant under \(X\mapsto H-X\) because \(Q_X(H)\) is. Any one that is identically H-constant, hence depends only on X, must therefore be globally constant: the rational identity \(g(X)=g(H-X)\) forces \(g(X)=g(Y)\) for two independent indeterminates. A constant u is paid by choosing one actual companion endpoint (n) and then completing the first binary score. A constant D gives divisor-many companion pairs by the Eisenstein norm \(4(D-\kappa)=(2Z+W)^2+3W^2\), except zero norm with only the origin; this is even thinner on the nonzero score branch. This covers all cases.

For an arbitrary supplied real rational predictor of fixed degree, rational coefficients of bounded height can be substituted on its occupied actual integer labels, preserving the nonzero denominator condition. Use the rational kernel of the linear equations \(A(h,Q)-uB(h,Q)=0\), choosing a basis by bounded minors. Each occupied-label denominator condition excludes a nonzero linear form in the basis coefficients. There are polynomially many labels, and a candidate vector with coefficients \(1,t,t^2,\ldots\) avoids all such forms for some integer t of polynomial height. The chosen rational graph may enlarge the actual set, never delete required points.

In particular the supplied surface
\[
 F(h,Q,D)=(hQ-L)A_0(h,Q)+D A_1(h,Q)=0
\]
has an absolute \(O_\eta(M^\eta n)\) fixed-L count. At genuine nonzero D, division yields \(u=A_1/A_0\) away from \(A_0=0\). If \(A_0\) is nonzero and vanishes on the actual first pair, substitute \(Q_X(H)\): for all but boundedly many X it is a nonzero polynomial in H, giving bounded h and immediate completion. The composite is not identically zero because \((X,H)\mapsto(H,Q_X(H))\) is dominant. If \(A_0=0\) identically, apply this same argument to the nonzero \(A_1\). Thus the virtual boundary \(hQ=L,D=0\) being included identically does not by itself leave this linear-in-D class open.

## 2. Repeated contact along the fixed-defect virtual curve

Let F be rational of fixed degree and height in \((h,Q,D)\), and put \(T=hQ-L\). After scaling, write all relevant identities over the integers. Assume
\[
 T^2\mid F(h,Q,0),\qquad F_D(h,Q,0)\not\equiv0\pmod{T}.
\]
Then exact \(T=-uD\) and \(F(h,Q,D)=0\) give \(D\mid G(h,Q)\) for \(G=F_D(h,Q,0)\). The previous boundary test now holds for this derivative and not for the supplied F: \(G(H,L/H)\) is a nonzero Laurent polynomial. At each fixed actual X, D divides both \(W_X(h)\) and \(G(h,Q_X(h))\). Their resultant is nonzero except at boundedly many X: each common complex H is nonzero and comes from the finite Laurent zero set, and then \(Q_X(H)=L/H\) permits at most two X. At regular X the divisor count for D and the definite norm lift described just above pay all completions. At boundedly many X, just choose actual Y and finish the companion binary score. Thus this genuinely repeated-virtual subclass, including all surfaces smooth at the whole virtual curve with such repeated contact, costs \(O_\eta(M^\eta n)\).

## 3. Equivalent direct cuts for the two honest factors of a binary sum

For true \(f(y)+f(z)-f(c)-f(d)=L\ne0\), write \(V_1\) for either actual factor \(S_1=y+z\) or \(Q_1=y^2-yz+z^2+\kappa\) of the first binary f-sum. Let \(V_2\) be one actual endpoint d, or either actual factor \(S_2=c+d\) or \(Q_2=c^2-cd+d^2+\kappa\) of the other binary f-sum. At any supplied bounded-degree curve \(F(V_2,V_1)=0\) chosen after L but before c, one has \(O_\eta(M^\eta n)\) true four counts. These are coordinate variants of the existing algebraic length and cofactor boundary machinery, with zero and horizontal branches explicit for signed supports.

If \(V_1=0\), the first binary score is zero and L pays the other pair by its nonzero factorization, so cost \(O(M^\eta n)\). Strip powers of \(V_1\) from F. Exceptional horizontal values v with \(F(X,v)\equiv0\) form a bounded list, each paid as follows. At fixed nonzero v, there are \(O(n)\) choices of the first pair (fixed sum) or divisor-many (fixed definite norm). For nonzero second binary score use divisors. If it is zero, then the first pair has the exact nonzero score L, so it only has divisor-many choices even without the v label; the zero-score second pair costs \(O(n)\). This pays the list.

Outside these cases, fix actual c and take the resultant in d of \(F(V_2(c,d),0)\) and \(f(c)+f(d)+L\). Actual \(V_1\) divides both. Common complex solutions force \(V_2(c,d)\) to be a root \(\alpha\) of the fixed nonzero polynomial \(F(T,0)\). For \(V_2=d\), they leave bounded c by a cubic. For \(V_2=c+d\), the exact score at \(c+d=\alpha\) is quadratic in c of leading \(3\alpha\), or zero if \(\alpha=0\) and then cannot be \(-L\). For \(V_2=Q_2\), the score factorization \(S_2 Q_2=-L\) fixes \(S_2=-L/\alpha\) (and \(\alpha\ne0\)), so the fixed sum and definite quadratic norm yield bounded c. Thus only boundedly many actual c's have zero resultant. At those choose d then use nonzero binary sums by divisors, with at most three d at score zero and \(O(n)\) remaining pairs there. At regular c there are divisor-many \(V_1\), each then boundedly many \(V_2\) from the true curve and boundedly many d. A known actual \(V_1\ne0\) and the true first binary score fix both of its factors, hence boundedly many y,z even if that binary score is zero. This proves the sharp count in all indicated coordinates.
