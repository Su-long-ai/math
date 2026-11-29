# Five-anchor moving secant cuts: Möbius parameters and adaptive conics

Take \(A\subseteq[1,M]\cap\mathbb Z\), \(n=|A|\), and a specified pairing of the eight slots with signs \(\epsilon_i\). Count four signed chords with
\[
\sum_{i=1}^4 \epsilon_i (y_i^3-x_i^3)=0.
\]
We assume all chord lengths are nonzero; a zero-length slot already costs \(O_\eta(M^\eta n^5)\) by cancellation and the binary cubic divisor bound. Put \(X=x_3\), \(Y=y_3\), \(Z=x_4\), \(d=y_4-x_4\), and \(\delta=\epsilon_3\epsilon_4\). After the first two complete chords are revealed, use normalized signed sums
\[
S=\epsilon_3\sum_{i\le 2}\epsilon_i x_i^2d_i,\qquad
P=\epsilon_3\sum_{i\le 2}\epsilon_i x_i d_i^2,\qquad
C=\epsilon_3\sum_{i\le 2}\epsilon_i d_i^3,\qquad U=3S+3P+C .
\]
At the five anchors (the first two full chords and \(X\)), define
\[
T=X^3-U,\quad f(Y)=Y^3-T,\quad
A_3=S+X^2(Y-X),\quad B_3=P+X(Y-X)^2,\quad C_3=C+(Y-X)^3 .
\]
Thus \(f=3A_3+3B_3+C_3\), and a genuine completion satisfies
\[
f(Y)+\delta d(3Z^2+3Zd+d^2)=0.
\tag{1}
\]
The coefficient-pair coordinates below are \(\beta=B_3+\delta d^2Z\) and \(\gamma=C_3+\delta d^3\), so the finite third-intersection parameter is
\[
t=-1-\beta/\gamma=\frac{3(A_3+\delta dZ^2)}{\gamma}\quad(\gamma\ne0).
\]
Every arithmetic upper bound is uniform for the given pairing. Divisor factors and other \(M^\eta\) losses can be absorbed by using a smaller internal \(\eta\).

## 1. A priori exceptional anchors

A prescribed nonzero signed cube difference has \(O_\eta(M^\eta)\) bounded integer pairs: their signed difference divides the score, and a quadratic fixes the base after that difference is specified. The sign or positivity of one of the two roots need not be known for this fact.

If \(U=0\), the two visible and the two remaining chords separately cancel in scalar score; altogether there are \(O_\eta(M^\eta n^4)\) choices. Assume henceforth \(U\ne0\). If \(T\) is an integer cube, \(X^3-T=U\) gives \(O_\eta(M^\eta)\) choices of \(X\) per first four anchors; choose \(Y\) and finish by the same nonzero binary score bound, for \(O_\eta(M^\eta n^5)\) total. If \(T\) is not an integer cube, \(f\) is irreducible over \(\mathbb Q\).

We will also occasionally exclude \(C\) an integer cube. This excludes only \(O_\eta(M^\eta n^3)\) choices of the first four anchors: fixing \(x_1,y_1,x_2\), the signed cube \(d_2^3\) and the candidate cube \(C\) have prescribed nonzero difference, depending only on \(d_1\). Again choose \(X,Y\) and finish by the binary bound. In every actual completion the missing score is nonzero because \(d\ne0\) and the positive cube map is injective.

## 2. Arbitrary moving Möbius selectors

**Theorem.** From five anchors, select a list of at most \(J\) rational Möbius functions
\[
t(Y)=\frac{a(Y)}{b(Y)}=\frac{pY+q}{rY+s},
\]
whose coefficients have height \(M^{O(1)}\). The list may vary in any manner with the anchors, but is chosen without observing \(Y,Z,Z+d\). Across all anchors the count obeying one of these selectors, with \(b(Y)\ne0\) and \(\gamma\ne0\), is \(O_\eta(J M^\eta n^5)\). This includes arbitrary rational affine functions of the free sixth endpoint, including constants. The implicit constant may depend on the height exponent.

Use coprime integer polynomials \(a,b\) after clearing denominators and cancelling common factors. For each selector define
\[
H_3=3b A_3-a C_3,\qquad J_3=3b B_3+(a+b)C_3,\qquad H_3+J_3=b f .
\]
Actual completions have \(d\mid H_3(Y)\), \(d^2\mid J_3(Y)\), and both balances hold exactly on adding the fourth signed chord. In particular \(d\) divides the integer resultant of \(H_3,J_3\) in \(Y\). If both are nonzero and the resultant is nonzero, there are divisor-many signed lengths. (An identically zero polynomial is included in the exceptional-resultant case below.) At fixed \(d\), the exact \(J_3\) balance, since \(b(Y)\ne0\), expresses \(Z\) as a rational function of \(Y\), with bounded numerator and denominator degrees. Substituting into (1) cannot be an identity: the degree-three polynomial \(f(Y)\) has an odd-order pole at infinity, whereas \(3Z(Y)^2+3dZ(Y)+d^2\) either has no pole there or an even-order one. Thus there are \(O(1)\) actual completions after each \(d\).

Next consider a zero resultant outside the exceptions in Section 1. A common finite root of \(H_3,J_3\) lies on \(b f=0\). For a zero of \(b\), coprimality gives \(C_3=0\); since \(b\) has degree at most one, such a root would be rational, and \(C=-(Y-X)^3\) would be an integer cube. This was excluded. If one of \(H_3,J_3\) is identically zero then \(f\mid H_3\) directly from the sum identity (including when \(H_3=0\)). Otherwise irreducibility forces \(f\mid H_3\). Write \(N=T\). Modulo \(f\),
\[
A_3=S-X^3+X^2Y,\qquad
C_3=C-U+3X^2Y-3XY^2,\qquad Y^3=N.
\]

* If \(p=0\), then \(q\ne0\) in the zero-resultant case: if \(a=0\), the normalized \(b=1\) gives \(H_3=3A_3\) nonzero of degree one, which is not divisible by \(f\). Comparing coefficients of \(Y^2,Y,1\) in \(3bA_3=q C_3\bmod f\) gives
\[
r=-q/X,\qquad s=qS/X^3,\qquad S^2+P X^3=0 .
\]
If \(P\ne0\), this gives \(O(1)\) choices of \(X\) per four anchors, uniformly over the later choice of selector, followed by \(n\) choices for \(Y\) and the binary divisor bound. Otherwise \(S=P=0\). In that case \(P=0\) by itself gives \(O(n^3)\) choices of the first four endpoints: fix \(x_1,y_1,y_2\) and solve the nonconstant cubic in \(x_2\) coming from \(x_2(y_2-x_2)^2\). Choose \(X,Y\) and finish as before.

* If \(p\ne0\), normalize \(p=1\) over \(\mathbb Q\). Leading terms of \(H_3\), which is divisible by \(f\), give
\[
H_3=L(Y)f(Y),\qquad L(Y)=-Y+3X-q,\qquad a+L=3X.
\]
The reduced \(Y^2\)-coefficient condition is \(r=1-q/X\). In an actual completion the exact balances and (1) give \(H_4=L(Y) f_4\) on the unsigned fourth chord, with \(H_4=3b dZ^2-a d^3\) and \(f_4=d(3Z^2+3dZ+d^2)\). Setting \(z=Z/d\) yields
\[
3(b-L)z^2-3Lz-3X=0.
\]
It follows that \(D(Y)=L(Y)^2+4X(b(Y)-L(Y))\) is a rational square; this remains necessary if the leading coefficient vanishes, since then \(D=L^2\). This is a monic quadratic in \(Y\) with polynomial discriminant \(16X(X-s)\), by \(r=1-q/X\).

If \(s\ne X\), write \(D(Y)=(Y+h)^2-4X(X-s)\). Clear denominators by a square of polynomial height so the necessary rational square becomes an integer square. Factoring the resulting difference of squares, whose right-hand side is a nonzero integer of polynomial height, gives \(O_\eta(M^\eta)\) choices of \(Y\) for each five-anchor selector. Complete by the binary divisor bound.

If \(s=X\), the remaining two reduced coefficient identities give \(rS=-(S+P)\) and \(S-U=(1-r)rS\). Hence \(U=S(1-r+r^2)\), \(C=S(1+r)^2\), and \(SC=P^2\), including when \(S=0\). For the first two chords the rank-one determinant identity reads
\[
SC-P^2=\epsilon_1\epsilon_2 d_1d_2 (x_1d_2-x_2d_1)^2 .
\]
Therefore, fixing \(x_1,y_1,x_2\) determines at most one \(y_2\). This is another \(O(n^3)\) anchor exception, handled independently of the selector.

These cases prove the theorem, including the exceptional Möbius function that can interpolate a rational coefficient ratio on all three fake cubic conjugates. No such selector is asserted to exist naturally for generic tuples.

**Example from a marked coordinate.** On a specified finite secant, \(R_3=X+t(Y-X)\). If a proposed target \(\rho\) for \(R_3\) is known from the five anchors, the condition \(R_3=\rho\) gives the selector \((\rho-X)/(Y-X)\). More generally, if a marked condition has the form \(R_3=\alpha Y+\beta\) with coefficients specified from five anchors, then \(t=(\alpha Y+\beta-X)/(Y-X)\) is covered. If a different fully exposed chord coordinate of \(R\) is required to match an affine function of \(Y\), its associated \(t\) is affine in \(Y\). These are exact implications of prospective-coordinate constraints, not automatic conditions on a generic \(R\). A plane constraint in prospective coordinates gives a Möbius selector whenever its substituted coefficient of \(t\) does not vanish.

## 3. Fully adaptive quadratic cuts: exact bound on the primitive branch

Assume one chooses at most \(J\) nonzero rational conics \(F(\beta,\gamma)=0\) (allowing degree smaller than two) from each five-anchor prefix. It suffices to use conics of polynomial integer height: if needed, choose a short rational kernel vector by minors on the finitely many monomial evaluations on all attainable points of a cut from that anchor. The replacement cut can be larger; the bounds apply to it. The same observation treats real conics.

For each conic set \(w=Y-X\) and
\[
H(Y)=F(P+Xw^2,C+w^3).
\]
The map from conics to polynomials in \(w\) is injective, and its image lies in the span of \(1,w^2,w^3,w^4,w^5,w^6\): first translate the variables by \(P,C\) and note that the six monomials have exactly these distinct degrees after substitution. In particular \(H\ne0\). Outside the exceptions \(U=0\) and \(T\) a cube from Section 1, precisely two cases occur:

1. **\(f\nmid H\):** The nonzero resultant \(\operatorname{Res}(f,H)\) lists divisor-many possible signed \(d\), since \(d\mid f(Y)\), and the two missing-coordinate increments are divisible by \(d^2\) and \(d^3\), giving \(d^2\mid H(Y)\).
2. **\(f\mid H\):** Write \(H=f L\). The quotient is in \(\mathbb Z[Y]\) when \(F\) is integral, since \(f\) is monic. Since \(f=(X+w)^3-T\) has constant term \(U\), the coefficient of \(w\) in \(f^2\) is \(6X^2U\ne0\). Therefore \(f^2\nmid H\) (both sides have degree at most six); irreducibility gives the nonzero integer
\[
\mathcal R=\operatorname{Res}_Y(f,L).
\]
It lists divisor-many **primitive signed lengths**
\[
\boxed{\qquad \ell=d/\gcd(d,Z)\ \mid\ 3\mathcal R. \qquad}
\tag{2}
\]
Indeed, for \(e=v_p(d)\), \(z=v_p(Z)\), both increments to the coordinates have valuation at least \(\min(2e+z,3e)\). Thus \(H(Y)\) has at least this valuation. If \(z<e\), the first term \(3Z^2\) in \(3Z^2+3Zd+d^2\) has uniquely least valuation, including at \(p=3\), and (1) gives \(v_p(f(Y))=e+2z+v_p(3)\). Consequently \(v_p(L(Y))\ge e-z-v_p(3)\), and \(v_p(f(Y))\ge e-z\). The resultant Bézout identity implies \(v_p(3\mathcal R)\ge e-z\). For \(z\ge e\) no divisibility at \(p\) is requested in (2).

For any fixed signed \(d\ne0\), the exact conic and the score have \(O(1)\) solutions in \((Y,Z)\), with no exceptional length. The score in (1) is absolutely irreducible because its completed-square discriminant in \(Z\) has odd degree in \(Y\). Write the conic coordinates as \(\beta=b_Y+\kappa Z\), \(\gamma=c_Y\), where \(b_Y\) has degree two, \(c_Y\) has degree three, and \(\kappa=\delta d^2\ne0\). The pullback of a nonzero conic cannot vanish identically, since \(c_Y\) is nonconstant and \(Z\) varies independently. If it were divisible by the score, degree in \(Z\) requires the conic's \(\beta^2\)-coefficient \(A\) to be nonzero; the quotient then must be constant by comparing leading coefficients of \(Z^2\). But the conic's \(Z\)-coefficient is \(\kappa(2A b_Y+B c_Y+D)\) for coefficients \(B,D\) of \(\beta\gamma,\beta\). It cannot be constant when \(A\ne0\), by the different degrees three and two. This contradicts the score's constant coefficient of \(Z\) as a polynomial in \(Z\); now apply Bézout.

It follows that for coprime missing endpoints, or more generally \(g=\gcd(d,Z)\le G\), the five-adaptive conic count is \(O_\eta(J G M^\eta n^5)\). The entire first case \(f\nmid H\) already costs \(O_\eta(J M^\eta n^5)\), without a gcd bound.

There is a complementary exact bound \(O_\eta(J (M/G) M^\eta n^5)\) on \(g\ge G\). On the only remaining case \(f\mid H\), enumerate the primitive length \(\ell\) by (2) and then the possible primitive base \(u=Z/g\le M/G\). From (1), eliminating \(g^3\) with \(K=3u^2+3u\ell+\ell^2>0\) gives
\[
\beta=B_3-\frac{u\ell}{K}f,\qquad
\gamma=C_3-\frac{\ell^2}{K}f.
\]
Here \(u>0\) and \(u+\ell>0\). The polynomial \(\gamma\) has degree three with leading coefficient \(3u(u+\ell)/K\). The polynomial \(\beta+\ell\gamma/(3(u+\ell))\) has degree exactly two, with leading coefficient \(Xu/(u+\ell)\). The six monomials of degree at most two in this nonsingular affine-coordinate change have distinct leading degrees \(0,2,3,4,5,6\), so no conic vanishes identically after the substitution. This leaves \(O(1)\) possibilities for \(Y\); its value determines \(g^3\) and hence \(g>0\).

Choosing both tails, for any \(0\le\theta\le1/2\), the union of \(g\le M^\theta\) and \(g\ge M^{1-\theta}\) costs \(O_\eta(J M^{\theta+\eta}n^5)\). This does not yet improve the critical-density bound for all adaptive conics: in the middle range the signed primitive length is controlled but the primitive base and common factor still range over a balanced product. The conic relation itself also remains an additional assumption, not yet a generic selector.

## 4. A power gain for all five-anchor adaptive conics

**Theorem.** Including the balanced branch, the full count for \(J\) conics chosen after five anchors is
\[
O_\eta(J M^{1/4+\eta} n^5).
\tag{3}
\]
At \(n\asymp M^{1/2}\) this is \(O_\eta(J M^\eta n^{11/2})\), strictly below the \(M^\eta n^6\) elementary full bound. It still does not give \(M^\eta n^5\) for the general conic stratum.

By Section 3 it suffices to fix one of the divisor-many nonzero signed primitive lengths \(\ell\) in the case \(f\mid H\). View the exact conditions as two polynomials in \(Y\):
\[
\begin{aligned}
G_1(Y,g,u)&=f(Y)+\delta g^3\ell K(u),\\
G_2(Y,g,u)&=F(B_3+\delta g^3u\ell^2,\ C_3+\delta g^3\ell^3),
\qquad K(u)=3u^2+3u\ell+\ell^2.
\end{aligned}
\]
Their resultant \(R(g,u)\) is a nonzero polynomial of absolutely bounded degree in \(g,u\). Indeed, fix any nonzero complex \(g\); then \(d=g\ell\) is fixed and \(Z=gu\) varies. The fixed-\(d\) argument in Section 3 gives only finitely many complex common zeros, and \(G_1\) is monic of degree three in \(Y\), so the specialized resultant cannot vanish identically in \(u\). For actual roots, \(g,u,u+\ell\) are strictly positive, and \(K(u)>0\), so we remove all irreducible components on \(g=0,\ u=0,\ u=-\ell,\ K(u)=0\). Any remaining vertical \(g=g_0\) or horizontal \(u=u_0\) line is also excluded: the fixed-\(d\) or fixed-\(u\) argument of Section 3 works over \(\mathbb C\) when the stated nonzero factors are retained, and gives only finitely many common zeros (the score fixes at most three \(g\)'s for each \(Y\) with \(u\) fixed).

We next show that there is no remaining oblique line, and every remaining irreducible conic has leading quadratic part a nonzero multiple of \(gu\). Consider the normalization of the complex projective closure of any irreducible component of degree at most two not already excluded. Coordinate functions \(g,u\) are nonconstant; at a pole of \(u\) let \(b\) be its positive pole order, which is at most two because the degree of the projection to \(u\) is at most two. Suppose \(g\) does not vanish at this place, and let \(a\ge0\) be its pole order (zero means finite and nonzero). The right-hand side of
\[
Y^3=T-\delta g^3\ell K(u)
\]
has pole order \(3a+2b\), not divisible by three. It is not a cube in the component's complex function field, so the monic cubic \(G_1\) is irreducible there. Since the resultant vanishes identically on the component, \(G_2\) must vanish in the extension given by \(G_1=0\). At a place of that extension above the chosen pole, measure orders in units of the base uniformizer (orders can thus be fractional). The pole order of \(Y\) is \(a+2b/3\), the pole order of \(\gamma=C_3+\delta g^3\ell^3\) is \(3a+2b\) because its \(Y^3\) term strictly dominates all other terms, and the pole order of \(\beta=B_3+\delta g^3u\ell^2\) is
\[
\begin{cases}
3a+b,&a\ge1\quad(a>b/3),\\
4b/3,&a=0.
\end{cases}
\]
In either case, writing these last two pole orders as \(p,q\), we have \(0<p<q<2p\). Consequently the monomials \(1,\beta,\gamma,\beta^2,\beta\gamma,\gamma^2\) have pairwise distinct pole orders \(0,p,q,2p,p+q,2q\); no nonzero conic \(F\) can vanish. This contradiction shows \(g\) vanishes at every pole of \(u\). This is impossible on an oblique line, where both functions have a pole at the same point. On an irreducible conic it forces a point at infinity \([0:1:0]\) in projective coordinates \([g:u:w]\), and the nonconstant \(g\) has a different pole where \(u\) is finite, giving \([1:0:0]\). The leading quadratic part must therefore be a nonzero multiple of \(gu\).

Such an axis-aligned irreducible hyperbola has \(O_\eta(M^\eta)\) actual integer pairs with \(g,u\le M\). If fewer than five, there is nothing to show. Otherwise five attained integer points determine its normalized polynomial \(gu+a g+b u+c\): two distinct irreducible conics cannot share five points, and a nonproportional second polynomial of degree at most two would contradict Bézout as well. Solving the four-monomial linear system by minors gives rational coefficients of polynomial height in \(M\). Now factor \((g+b)(u+a)=ab-c\), whose right side is nonzero by irreducibility, clear denominators, and apply divisor counting.

All other absolute components have degree at least three. A non-real component has only boundedly many real points unless it agrees with its complex conjugate, by Bézout, so it suffices to use the real-defined absolute components. By [Bombieri–Pila, *The number of integral points on arcs and ovals*, Duke Math. J. 59 (1989), Theorem 5](https://people.maths.ox.ac.uk/pila/Ovals.pdf), a degree-\(D\) absolutely irreducible curve contributes \(O_{D,\eta}(N^{1/D+\eta})\) integer points in the square \([0,N]^2\), uniformly in the coefficients. In the middle range \(M^{1/4}<g<M^{3/4}\) we have \(u\le M/g<M^{3/4}\). Hence each remaining component gives \(O_\eta(M^{1/4+\eta})\) feasible \((g,u)\), and the score fixes at most three \(Y\)'s per pair. The small-\(g\) and large-\(g\) tails have the same bound from Section 3. Summing over primitive lengths, conics and five anchors proves (3).

## 5. Why a generic selector is an additional arithmetic task

Over \(\mathbb C\), even with the five anchors and an arbitrary \(Y\) with \(f(Y)\ne0\) held fixed, the image of the possible last chord in \((\beta,\gamma)\) is dense in the nonsingular conic
\[
3b^2+3bc+c^2+f(Y)c=0,\qquad b=\beta-B_3(Y),\quad c=\gamma-C_3(Y).
\]
The identity follows by eliminating the missing rank-one term \(\delta dZ^2\) using (1). Conversely any point with \(c\ne0\) lifts to some \(d\) via \(c=\delta d^3\), then \(Z\) via \(b=\delta d^2Z\). This conic cannot be contained in finitely many constant-\(t\) lines. Since this holds for each such fixed \(Y\), a finite list of five-anchor rational functions \(t(Y)\) is not an algebraic consequence of the original equality. The conics themselves are infinitely distinct as \(Y\) varies: after translating back to \((\beta,\gamma)\), the coefficient of \(\beta\) is the nonconstant cubic \(-6B_3(Y)-3C_3(Y)\). Thus no finite family of fixed five-anchor algebraic equations can cover all complex completions either. This does not give an integer counterexample or exclude a selector applying only to high-energy integer configurations.

## 6. Anisotropic upgrade to \(M^{1/6+\eta}n^5\)

For full five-anchor adaptive conics the exponent \(1/4\) in (3) can be improved to \(1/6\), giving \(O_\eta(J M^{1/6+\eta} n^5)\), or \(O_\eta(J M^\eta n^{16/3})\) at critical density. Retain the same nonzero resultant \(R(g,u)\), primitive length \(\ell\), and removal of inadmissible components.

Any absolute component \(D(g,u)=0\) of degree \(D_0\) with more than \(D_0^2\) attained integer points has an integer defining polynomial of height \(M^{O(1)}\): the evaluation kernel on degree-at-most-\(D_0\) monomials is one-dimensional by Bézout, and an integral null vector of polynomial height follows by minors. Components with fewer attained points already cost \(O(1)\).

**No difficult component has a partial degree one.** A component of partial degree one is a graph \(g=P(u)/Q(u)\) or \(u=P(g)/Q(g)\), with coprime integer polynomials of polynomial height. If \(Q\) is nonconstant, then at an integer argument \(v\) we have \(0\ne Q(v)\mid P(v)\), so \(Q(v)\mid\operatorname{Res}(P,Q)\ne0\). This gives divisor-many arguments and corresponding points.

For a polynomial graph \(g=P(u)\), at infinity \(u\) has pole order \(b=1\) and \(g\) a pole of order \(a\ge1\). Any common algebraic root \(Y\) of the two exact equations then has pole order \(a+2b/3\) measured in units of the base uniformizer, and the orders of \(\beta,\gamma\) are \(p=3a+b\) and \(q=3a+2b\), with \(p<q<2p\). The six conic monomials have distinct pole orders. Unlike in Section 4, this argument does not need irreducibility of the scalar cubic: if the resultant is identically zero on the graph then some algebraic root is common; in its function field an extension of the chosen place already has these pole orders.

For a polynomial graph \(u=P(g)\) of positive degree \(k\ne3\), use the corresponding orders \(a=1,b=k\). Now \(p=\max(3+k,2+4k/3)\), whose entries are unequal, and \(q=3+2k\); still \(p<q<2p\). For \(k=3\) write \(u=\kappa g^3+\lambda g^2+\mu g+\nu\), with \(\kappa\ne0\). The leading coefficients \(h\) of the three scalar branches \(Y\sim h g^3\) satisfy \(h^3=-3\delta\ell\kappa^2\). At most one can cancel the leading \(\beta\)-coefficient \(Xh^2+\delta\ell^2\kappa\). If the scalar cubic is irreducible over \(\mathbb C(g)\), the common-root property forces it on all three branches, whereas the noncancelled branches have \(p=6,q=9\) and make this impossible. Otherwise the scalar right side \(T-\delta\ell g^3K(P(g))\) is the cube of a polynomial of degree three. Its constant term \(T\) is nonzero and its \(g,g^2\) coefficients are zero; hence that root must have the form \(h g^3+j\). A surviving common root must use a branch with leading cancellation, so \(X h^2=-\delta\ell^2\kappa\), and combining with the equation for \(h^3\) gives \(h=3X\kappa/\ell\in\mathbb Q\). The \(g^6\) coefficient of the cube is \(3h^2j\), rational, so \(j\in\mathbb Q\), contradicting that the integer \(T=j^3\) is not an integer cube. This disposes of all polynomial graphs.

**The cubic leading part.** The remaining single components have both partial degrees at least two and total degree at least three (the hyperbolas have already been counted in Section 4). For total degree three, the top homogeneous part must have a monomial with \(u\)-exponent at least two and a monomial with \(g\)-exponent at least two. If the former fails, the equation is \(c u^2+B(g)u+A(g)=0\), \(c\ne0\), \(\deg B\le2,\deg A\le3\). If \(\deg B=2\), the large branch \(u\sim -B(g)/c\) at \(g=\infty\) has respective pole orders \((g,u)=(1,2)\), by the quadratic discriminant of degree four. If \(\deg B\le1\), then \(\deg A=3\) gives discriminant of degree three and pole orders \((2,3)\). Both yield pole orders \(3a+b,3a+2b\) for \(\beta,\gamma\), since \(a>b/3\), which contradict the conic relation for any common root just as above. If the \(g\)-exponent assertion fails, the identical quadratic-discriminant reasoning in \(g\) yields orders \((2,1)\) or \((3,2)\), also contradictory.

**Rectangular counting.** Partition \(g,u\) dyadically. The resulting bounding rectangles \([0,G]\times[0,V]\) have \(GV\le4M\) on occupied boxes because \(gu=Z\le M\); take \(G,V>1\). Apply the affine specialization of [Browning–Heath-Brown, *Plane curves in boxes and equal sums of two powers*, Math. Z. 251 (2005), equation (3)](https://arxiv.org/pdf/math/0506497) to the absolute component, using primitive homogeneous triples \((1,g,u)\). It gives
\[
O_{\eta,D_0}\left(M^\eta \exp\!\left(
\frac{\log G\log V}{\log \max\{G^iV^j:[g^iu^j]D\ne0\}}
\right)\right).
\]
Write \(a=\min(\log G,\log V)\) and \(b=\max(\log G,\log V)\). For total degree at least four, the denominator is at least \(\max(4a,2b)\), so the quotient is at most \(\min(b/4,a/2)\le(a+b)/6\). For degree three the leading-part result gives denominator at least \(a+2b\), and \((a+b)(a+2b)-6ab=(b-a)(2b-a)\ge0\), yielding the same bound. Because \(a+b\le\log(4M)\), the count in each box is \(O_\eta(M^{1/6+\eta})\). The score fixes at most three \(Y\)'s per pair. Sum over boxes, primitive lengths, the bounded number of components, selected conics, and five anchors. This proves the stated \(M^{1/6+\eta}n^5\) estimate.
