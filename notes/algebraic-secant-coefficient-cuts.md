# Bounded-degree cuts on the actual secant coefficients

Fix \(P(T)=aT^3+bT^2+cT+e\in\mathbb Z[T]\), \(a\ne0\). Let \(A\subseteq[1,M]\cap\mathbb Z\), \(n=|A|\), and fix signs \(\epsilon_i\in\{1,-1\}\) for \(1\le i\le4\). Put \(d_i=y_i-x_i\) for four actual endpoint pairs in \(A^2\), and set
\[
 U=\sum_i\epsilon_i(P(y_i)-P(x_i)),\qquad
 B=\sum_i\epsilon_i(3a x_i+b)d_i^2,\qquad C=\sum_i\epsilon_i d_i^3 .
\]
Uniformly for every single nonzero real polynomial \(F(B,C)\) of degree at most \(D\),
\[
 \boxed{\#\{(x,y)\in A^8:U=0,\ F(B,C)=0\}
           \ll_{P,D,\eta}M^\eta n^5.}
\tag{1}
\]
An \(M^{o(1)}\)-size prescribed family of curves is likewise harmless. **For pure cubes the curve can be chosen arbitrarily after exposing two complete pairs**, even if it passes through those pairs' partial coefficients (Section 4). These are exact sparse-integer bounds, not local modular estimates.

On the cubic level the secant polynomial \(\sum_i\epsilon_i(P(x_i+s d_i)-P(x_i))\) is \(s(s-1)(aCs+B+aC)\); when \(C\ne0\) its third parameter is \(t=-1-B/(aC)\). Thus (1) includes tangency at either endpoint, third point at infinity, fixed \(t\), fixed \(C\), and nonlinear families of varying parameters of large denominator. It does not show that a small collection of such curves captures the general collision.

## 1. Coefficient reduction and zero lengths

Evaluate the finitely many monomials of degree at most \(D\) on all attainable pairs \((B,C)\) in the cut, and choose a row basis of the resulting integer matrix. A nonzero real kernel exists. Solving by minors supplies a nonzero integer kernel vector of polynomial height in \(M\), so one can replace \(F\) by a possibly larger integer cut of uniformly bounded height \(M^{O_{P,D}(1)}\). For a curve chosen after the first two pairs with \(F(B_0,C_0)\ne0\), choose a bounded-height basis vector whose partial evaluation is also nonzero: otherwise the real kernel would have had zero evaluation. The empty case needs no reduction.

For \(v\ne0\), \(P(y)-P(x)=v\) has \(O_{P,\eta}(M^\eta)\) lifts: \(d=y-x\) divides \(v\), and fixing \(d\ne0\) leaves a quadratic with leading coefficient \(3ad\). For \(v=0\), there are \(O_P(1)\) nonzero-length lifts because \(P\) is injective on a sufficiently large positive tail and each of the finitely many head inputs has at most three mates. Consequently the scalar fourth moment of \(P(A)\) is \(O_{P,\eta}(M^\eta n^2)\). When \(d_i=0\), cancel that pair, pay \(n\) possible repeated roots and bound the sixth moment by the fourth moment times \(n^2\) using the trivial sup norm. This gives \(O_{P,\eta}(M^\eta n^5)\). In each following step \(d_i\ne0\).

## 2. First two pairs, then the first resultant

Expose the first two pairs; write their contributions as \(S,B_0,C_0\). The complex image of their coefficient map to \((B_0,C_0)\) is dense: take \(d_2=0\), choose \(d_1\ne0\) for any \(C_0\ne0\), then vary \(x_1\) for arbitrary \(B_0\). Thus \(F(B_0,C_0)\) is a nonzero polynomial in the four exposed roots. By the Cartesian polynomial zero bound it vanishes at \(O_D(n^3)\) anchors. For those anchors choose the full third pair in \(n^2\) ways and complete the last with the binary difference bound, costing \(O_{P,D,\eta}(M^\eta n^5)\).

Assume \(F(B_0,C_0)\ne0\), and expose \(X=x_3\), leaving \(Y=y_3\) unchosen. Set
\[
 G(X,Y)=S+\epsilon_3(P(Y)-P(X)),\qquad
 H(X,Y)=F(B_0+\epsilon_3(3aX+b)(Y-X)^2,\ C_0+\epsilon_3(Y-X)^3).
\]
At any genuine signed missing length \(d=d_4\ne0\), both vanish modulo \(|d|\). Hence \(|d|\) divides the integer resultant \(\operatorname{Res}_Y(G,H)\) evaluated at \(X\).

This resultant is a nonzero polynomial in \(X\) of degree \(O_D(1)\). For \(S\ne0\), \(G\) is absolutely irreducible: after a common depression of the two variables, any complex line component of this cubic would have form \(Y=\zeta X+h\), with \(\zeta^3=1\), \(h=0\) from the quadratic coefficient, and \(S=0\) from the constant coefficient. Vertical and horizontal lines cannot occur. Along the real branch \(P(Y)-P(X)=-\epsilon_3 S\), with \(X\to+\infty\), we have \(Y-X=O_{P,S}(X^{-2})\); thus \(H\to F(B_0,C_0)\ne0\). It cannot vanish identically on \(G=0\). If \(S=0\), every irreducible component of \(P(Y)-P(X)=0\) meets \(Y=X\), where \(H\) has the same nonzero value. For the residual quadratic this follows by restriction to the diagonal, which gives \(P'(X)\); if it splits into lines, their slopes at infinity are the two primitive cube roots of unity, so each intersects the diagonal. This also rules out a common component in that case.

For the \(O_D(1)\) exceptional \(X\) with zero resultant, choose actual \(Y\in A\), and finish with the binary difference count. Summing over the first two pairs gives \(O_{P,D,\eta}(M^\eta n^5)\) for these anchors.

## 3. Fixed missing length and the second resultant

For the other anchors the integer resultant has polynomial height and is nonzero, offering \(O_{P,D,\eta}(M^\eta)\) signed choices of \(d\). For a fixed nonzero \(d\) put \(Z=x_4\). In \((Y,Z)\) the full score equation is
\[
 G(X,Y)+\epsilon_4\big(P(Z+d)-P(Z)\big)=0.
\tag{2}
\]
It is absolutely irreducible: completing the square in \(Z\) leaves a degree-three polynomial in \(Y\), whose odd pole at infinity makes it nonsquare in \(\mathbb C(Y)\). If the full \(F\)-equation does not contain this curve, Bézout gives \(O_D(1)\) completions.

A containment can happen only for \(O_D(1)\) signed lengths depending on the first two pairs, **independently of \(X\)**. Set \(Y=X\) in (2). The two equations on \(Z\) must meet:
\[
 G_4(d,Z)=S+\epsilon_4(P(Z+d)-P(Z))=0,\qquad
 H_4(d,Z)=F(B_0+\epsilon_4(3aZ+b)d^2,\ C_0+\epsilon_4 d^3)=0 .
\]
The resultant in \(Z\) is not identically zero in \(d\): as \(d\to0\) through nonzero complex values both roots of \(G_4\) satisfy \(Z=O_{P,S}(1+|d|^{-1/2})\), by completing the square, so at both roots \(H_4\to F(B_0,C_0)\ne0\). The resultant has bounded degree. At each exceptional length, choose \(Z\in A\) first, then complete \(X,Y\) by the binary \(P\)-difference estimate. Thus the exceptional lengths cost \(O_{P,D,\eta}(M^\eta n)\) per *four* exposed roots, rather than per five. Together with the bounds above and the \(n^5\) ordinary five-root anchors this proves (1). The proof also permits \(J\) adaptive curves per first two pairs, at total \(O_{P,D,\eta}(J M^\eta n^5)\), if each curve avoids that anchor's partial \((B_0,C_0)\).

## 4. Arbitrary four-root-adaptive curves for pure cubes

For \(P(T)=T^3\) divide the quadratic coefficient by three and write \(\beta=\sum_i\epsilon_i x_i d_i^2\), \(\gamma=C\). The conclusion applies to any curve in \((\beta,\gamma)\) and therefore to \((B,C)\). We now remove the restriction that an adaptive curve avoids \((\beta_0,\gamma_0)\).

Among first-two-pair choices, \(S=0\) costs \(O_\eta(M^\eta n^2)\) by the binary divisor bound; at that level the last two chords also have zero joint scalar score and cost \(O_\eta(M^\eta n^2)\). Hence suppose \(S\ne0\). Write \((b_*,c_*)=(\beta-\beta_0,\gamma-\gamma_0)\) and \(a_*=\sum_{i=3,4}\epsilon_i x_i^2 d_i\), so \(3a_*+3b_*+c_*=-S\). The conic
\[
 Q(b_*,c_*)=3b_*^2+3b_*c_*+c_*^2+S c_*=0
\tag{3}
\]
asserts \(a_*c_*-b_*^2=0\). It is a nonsingular projective conic for \(S\ne0\) (its homogeneous determinant is nonzero, a constant times \(S^2\)). The determinant of the sum of the actual two rank-one matrices \(\epsilon_i d_i(x_i,d_i)^{\mathsf T}(x_i,d_i)\), \(i=3,4\), is
\[
   \epsilon_3\epsilon_4 d_3 d_4(x_3d_4-x_4d_3)^2.
\]
Consequently (3) forces the two actual endpoint pairs to be proportional. With positive roots we can write them as \((k u,k v),(l u,l v)\) for coprime positive \(u,v\) and positive integers \(k,l\). Now
\[
                 (v^3-u^3)(\epsilon_3 k^3+\epsilon_4 l^3)=-S\ne0.
\]
Divisor counting of both factors and binary cubic sums/differences gives \(O_\eta(M^\eta)\) lifts per first two pairs. This treats (3) even if all of the adaptive cut lies on it.

Reduce the adaptive polynomial to bounded integer height per anchor as in Section 1. After counting (3), discard its factors \(Q\) (using rational coefficient division and clearing denominators, preserving polynomial height since the degrees are bounded and the leading coefficient in \(b_*\) is constant). For the remaining \(F\), each of the two former resultant nonidentity checks follows from the same fact: the partial \((b_*,c_*)\) image of a **single** signed chord with prescribed nonzero score \(-S\) is dense in (3). It satisfies (3) by the rank-one identity, and its \(c_*=\epsilon_i d_i^3\) is nonconstant, since any \(d\ne0\) admits a complex completion by the quadratic in the base root. The one-chord curve is absolutely irreducible (the fixed nonzero cube difference as in Section 2, or under \(Y=Z+d\) the same curve for Section 3), so an \(F\) lacking \(Q\) cannot vanish identically on it. This proves both resultant claims even when \(F\) passes through the partial coefficients. All remaining steps of Sections 2–3 are uniform per first two pairs. In particular \(J\) independently chosen pure-cube curves per four anchored roots cost \(O_{D,\eta}(J M^\eta n^5)\), with no hypothesis about their orientation, translates or heights.

## 5. Independent direct tangent check

For pure cubes and tangency at \(x\), take \(H=x^2d\), \(J=-d^2(3x+d)\). Their signed sums both vanish. With five roots fixed, the [tangent resultant](tangent-eight-collision-resultant.md) supplies divisor-many candidate lengths \(d\) unless it is zero, a branch independently counted there. For a fixed \(d\ne0\), the *full* \(J\) equation expresses the last base as a cubic polynomial in the lone unchosen third-pair endpoint. Substitute into the full \(H\) equation: the known pair contributes degree one, while the missing pair contributes \(d\) times the square of that cubic. The nonzero degree-six term gives at most six completions per length, with no derivative or length hypothesis.

## 6. Affine lines chosen after five actual anchors, for pure cubes

For pure cubes the adaptive affine assertion admits one more exposed root. After the first two complete pairs and \(X=x_3\) are known, one can choose any one line in \((\beta,\gamma)\), even if it depends on \(X\). After replacing the line by a bounded-height rational one as in Section 1, the first resultant may now vary arbitrarily with \(X\). But \(S=0\) still costs \(O_\eta(M^\eta n^4)\), so take \(S\ne0\). A zero resultant gives a *possibly complex* \(Y_0\) with \(Y_0^3=T=X^3-\epsilon_3 S\). If \(T\) is not an integer cube, the cubic \(Y^3-T\) is irreducible over \(\mathbb Q\). Modulo it, the coefficients of \((Y,Y^2)\) in the two third-pair increments (ignoring their common sign) form the matrix
\[
 \begin{pmatrix}-2 X^2&3 X^2\\X&-3 X\end{pmatrix}.
\]
Its determinant \(3X^3\) is nonzero on the positive root set. Therefore no nonzero rational affine line can contain the fake coefficient point: its pullback is a nonzero polynomial of degree at most two in \(Y_0\) after reduction. If \(T\) is an integer cube, then \(X\) and its integer cube root have prescribed nonzero signed cubic difference; factoring through their difference bounds the exceptional \(X\)'s by \(O_\eta(M^\eta)\) per first two complete pairs, independent of the later line. The fake root need not be positive or in \(A\). Choose actual \(Y\) and finish by the binary divisor bound, at cost \(O_\eta(M^\eta n^5)\) over all anchors.

For nonzero resultant enumerate the signed fourth length \(d\) as before. If the line has nonzero \(\beta\)-coefficient, the full line equation solves \(Z=x_4\) as a polynomial in \(Y\), since \(\beta_4=\epsilon_4d^2 Z\). Substitution into the full scalar equality cannot give an identity: its third-pair term has degree three in \(Y\), whereas the last term is a quadratic of that polynomial, of even degree or constant. Thus there are \(O(1)\) possible \(Y,Z\). If the \(\beta\)-coefficient is zero, the line fixes \(\gamma\), so fixes \(Y\) with a cubic, and a quadratic determines \(Z\). This proves that a list of \(J\) lines can be chosen independently from each five-root anchor, at total \(O_\eta(JM^\eta n^5)\). No analogous assertion for arbitrary degree-two curves chosen after five roots is made: their reduction can vanish at all three fake conjugates.
