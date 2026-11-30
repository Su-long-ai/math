# Actual signed quadratic pair-label operators for scalar cubic collisions

This is a second independent pair-label mean alongside [the ordinary pair-label operator](ordinary-pair-label-mixed-operator.md). It applies to exact scalar collisions regardless of the original cubic product or resultant classes.

Let \(P(x)=a x^3+b x^2+c x+d\) be a fixed integral cubic, \(a\ne0\). Work with the actual set \(A\subset[1,M]\), \(n=|A|\), on its fixed monotone one-sign tail as necessary for ordinary scalar score bounds. The fixed finite head and repeated slots are [already handled](exact-cubic-cut-and-complement.md). In all pair-difference banks omit repeated roots. Fix the same signs in each signed pair being compared.

## 1. Signed square rows have uniform nonzero score-difference multiplicity

Use the label \(q=\varepsilon_1 x^2+\varepsilon_2 y^2\) of a signed pair. We claim that for any fixed **nonzero** integer score difference \(H\), there are \(O_{P,\eta}(M^\eta)\) pairs of ordered actual pairs having the same label \(q\) and that score difference, even though \(q\) is not fixed. The quadratic term \(bq\) in the score difference cancels, as does the constant term \(d(\varepsilon_1+\varepsilon_2)\), so only \(F(x)=a x^3+c x\) matters.

**Sum pair.** It suffices to use signs \(+,+\), since conjugation handles \(-,-\). Put \(s=x+y\), \(s'=x'+y'\), \(w=x-y\), \(w'=x'-y'\), \(e=s-s'\) for the two pairs. The sum scores satisfy \(2(F(x)+F(y))=-a s^3+(3a q+2c)s\). Thus
\[
 2H=e\bigl(3a q+2c-a(s^2+ss'+s'^2)\bigr).
\]
Here \(e\ne0\), since otherwise both scores coincide. Choose \(e\mid 2H\), at divisor cost. The gaps satisfy
\[
 w^2-s'^2=w'^2-s^2=\frac{4H-a e^3-4ce}{3ae}.
\]
If the fixed right side is not an integer no solution is possible, and if it is a nonzero integer, factor \((w-s')(w+s')\) to choose \(w,s'\) at divisor cost. Then \(s=s'+e\), and \(q,x,y,x',y'\) follow up to bounded sign choices. If it is zero, then \(|w|=|s'|\) and \(|w'|=|s|\), incompatible with \(|w|<|s|\), \(|w'|<|s'|\) for actual positive roots. The same contradiction holds with both inequalities reversed if the two ordered pairs each have one positive and one negative coordinate.

**Difference pair.** Take signs \(+,-\); swap the two slots for the reverse signs. Put \(u=x-y,\ u'=x'-y'\ne0\) and \(s=x+y,\ s'=x'+y'\). Then
\[
 q=us=u's',\qquad 4(F(x)-F(y))=a u^3+4c u+3a q^2/u .
\]
Write \(u=g r,\ u'=g r'\) for signed coprime integers \(r,r'\) and positive \(g=\gcd(|u|,|u'|)\). Since \(q\) is a common multiple, put \(q=g rr'v\) with \(v\) signed integral (allow \(v=0\)). Subtracting the scores gives
\[
 4H=g(r-r')\bigl(a g^2(r^2+rr'+r'^2)+4c-3a rr'v^2\bigr).
\]
Thus \(e=r-r'\ne0\), and both \(g\) and \(e\) can be selected from divisors of \(4H\). The identity now reads
\[
 rr'(g^2-v^2)=\frac{4H/(ge)-4c-a g^2e^2}{3a}.
\]
If this is a nonzero integer, choose \(rr'\) by divisors, solve the quadratic for \(r,r'\) with known difference \(e\), and obtain \(v^2\). The actual endpoints follow from \(u,u'\) and \(s=r'v,\ s'=rv\), up to bounded choices. If the right side is zero, then \(|v|=g\), and \(|s|>|u|\) and \(|s'|>|u'|\) for positive actual roots imply both \(|r'|>|r|\) and its reverse. With opposite coordinate signs in each pair the two strict inequalities reverse, giving the same contradiction. A noninteger right side again gives no solution. No positive-root argument about sign of \(u\) is needed.

**Zero score difference.** At fixed square row and fixed score there are boundedly many ordered pairs. For the sum case the equation in \(s\) displayed above is cubic with nonzero leading coefficient; each \(s\) then determines the two roots up to order. For the difference case write \(T\) for the fixed score after subtracting \(bq\); then
\[
 a u^4+4c u^2-4Tu+3a q^2=0
\]
is a genuine quartic, and a nonzero \(u\) gives \(s=q/u\). Thus a row with \(m_q\) actual pairs contributes \(O(m_q)\) to its own zero Fourier coefficient. In particular there is no problem at \(q=0\) if it has any nonrepeated pairs after a general affine change; the explicit quartic is valid there too.

## 2. Uniformity for any fixed quadratic polynomial label

Replace \(x^2\) by any common integral quadratic \(Q(x)=A_2 x^2+A_1x+A_0\), \(A_2\ne0\), with coefficients of stipulated polynomial height in \(M\). This quadratic may be chosen separately after independent anchors in the applications below. Put \(U=2A_2x+A_1\), so \(4A_2 Q(x)=U^2+4A_2A_0-A_1^2\). For fixed signed roles this translates and rescales the row labels bijectively. Also \((2A_2)^3P((U-A_1)/(2A_2))\) is a genuine integral cubic in \(U\), of polynomial height; clearing this fixed denominator rescales score differences without affecting counts. The preceding factorizations were uniform in the transformed cubic coefficients because they use only divisors of nonzero polynomial-height integers.

The \(U\)'s need not lie on a one-sign tail. Split pairs into the bounded number of ordered sign patterns of their \(U\)-coordinates. Within a bank the two compared pairs have the same sign pattern, so either both strict midpoint-gap inequalities hold in the directions used in §1 or both reverse. If one \(U\)-coordinate is zero, that actual root is unique, and at a fixed signed square row the other coordinate is determined by its square up to two choices; with a fixed sign it is unique. Such banks have no nonzero differences within a row. Repeated actual roots in a difference bank are excluded as before. Consequently all row estimates below hold for an individual sign-pattern bank, and for the sum over these finitely many banks by elementary finite Cauchy–Schwarz. We do not assume a divisor estimate for nonzero coefficients crossing **different** transformed \(U\)-sign patterns.

## 3. Mixed ordinary–square collision kernels and adaptive rows

Let \(F_q(\beta)\) denote a row bank \(\sum e(\beta\,\mathrm{signed\ pair\ score})\) for a particular quadratic label \(q\), and \(F(\beta)=\sum_{x\in A}e(\beta P(x))\). All row weights are actual. One may omit any entries of a row independently. For a single sign-pattern bank the previous section gives
\[
 \sum_q |F_q(\beta)|^2=\sum_H c(H)e(\beta H),\qquad
 c(0)\ll n^2,\qquad 0\le c(H)\ll_{P,\eta}M^\eta\quad(H\ne0).
\]
The ordinary scalar fourth moment is \(O_{P,\eta}(M^\eta n^2)\), by the fixed nonzero two-root score divisor bound on the original monotone tail. Therefore, as in the ordinary-label proof,
\[
 \sum_q\|F_q F^2\|_2^2\ll M^\eta n^4,\qquad
 \sum_q\|F_q F\|_2^2\ll M^\eta n^3.
 \tag{1}
\]
The nonzero coefficients in the first estimate are bounded using the total coefficient mass \(n^4\) of \(|F|^4\), and similarly \(n^2\) in the second. Also for a single row, if its pair mass is \(m_q\le 2n\) (fix one endpoint and solve a quadratic for the other), then
\[
 \|F_q F\|_2^2\ll M^\eta(m_q n+m_q^2)\ll M^\eta m_q n.
 \tag{2}
\]
For this use the \(O(m_q)\) diagonal coefficient of \(|F_q|^2\), and the divisor bound for every nonzero coefficient of \(|F|^2\). The bounded sign splitting in §2 preserves all three estimates.

Choose one marked pair in each four-slot group of a scalar collision, using an ordinary signed pair label or a signed quadratic pair label independently on the two sides. Let \(K(s,t)\ge0\) be an actual weight on their labels. The pointwise operator argument and integrated Cauchy using (1) give
\[
 T_K\ll M^\eta n^4 \|K\|_{\ell^2\to\ell^2}.
 \tag{3}
\]
In particular a fixed nonzero bounded-degree algebraic relation \(G(s,t)=0\) gives target \(O(M^\eta n^5)\) even for one ordinary and one square label (for example a genuine parabola \(t=(s-s_0)^2+C\) with arbitrary permitted coefficient heights). Away from exceptional lines each row and column has bounded degree. There are only boundedly many exceptional full rows/columns: a polynomial in the other label can vanish identically only at a common zero of its coefficient polynomials, one of which is nonzero. For the full-row/column norm use **at most \(n^2\) realized pair labels** on the other side, so its norm is \(O(n)\), regardless of the physical extent \(O(M^2)\) or larger of square labels. One cannot replace \(\sqrt{M^2}\) by \(n\) at the critical density.

An algebraic relation can also depend on **one exposed actual root in each four-slot group**. For each of the \(n^2\) such anchor choices, leave the signed marked pair and one unmarked root on each side. In the bounded-degree parts, the second bound in (1) works in (3) with \(n^3\) in place of \(n^4\); the anchor phases are units. For each exceptional full row, use (2) to pair its \(F_qF\) against the remaining unrestricted scalar product \(F^3\): their norms are at most \(M^\eta n\) and \(M^\eta n^2\), respectively. The latter follows from the fourth moment and the supremum \(n\). The count per anchor choice is therefore still \(O(M^\eta n^3)\), including exceptional rows/columns. Summing gives \(O(M^\eta n^5)\) for any such mixed ordinary–quadratic constraint, requiring that the specialized polynomial relation not be identically zero.

In fact, if the fixed label in a full row or column is the **quadratic** one and is not its reflection row, this exceptional piece is \(O(M^\eta n^{9/2})\) over the \(n^2\) anchors. Indeed \(U^2+V^2=C\) has divisor-many solutions for \(C>0\) by Gaussian integer factorization, only \((0,0)\) for \(C=0\), and none for \(C<0\). For a difference row, \(U^2-V^2=C\ne0\) has divisor-many solutions by factoring. At \(C=0\) the only possibilities are the removed repeated roots or the reflection \(U=-V\), that is, \(x+y=-A_1/A_2\). Thus outside this sole possible difference row, \(m_q\ll M^\eta\) and (2) improves \(\|F_qF\|_2\) to \(O(M^\eta n^{1/2})\). Pair this with \(\|F^3\|_2\ll M^\eta n^2\) and sum over anchors. For \(Q(x)=x^2\) on positive roots the reflection cannot occur. This refinement does not improve a full exceptional line whose fixed side carries only an ordinary label.

The own-outer-pair list construction also transfers. An outer actual pair may choose an average of at most \(J\) candidate quadratic labels for its inner pair, without seeing the inner pair or the final score. Define \(G_q\) to be the outer bank sum and \(N_q\) its actual pair mass. Positivity and the row identity give \(\|F_qG_q\|_2^2\ll M^\eta(m_qN_q+N_q^2)\), because a fixed nonzero outer two-root score has divisor-many lifts. With \(\sum m_q\le n^2\) and \(\sum N_q\le J n^2\), Minkowski gives \(\|\sum_q F_qG_q\|_2\ll M^\eta J n^2\). Thus two independent own-label banks with \(JJ'\le n\) give \(O(M^\eta n^5)\) directly; a single bank with \(J\le\sqrt n\) can be used in the usual mixed absorption inequality. No overlap/multiplicity restriction is imposed on the two banks' labels.

## 4. A fully summed two-coordinate bank with curvature in the square coordinate

There is also a genuine mixed ordinary–square bank not needing a short label list. In one four-slot group write \(s\) for the inner pair's signed ordinary label, \(q\) for its signed \(Q\)-quadratic label, and \(t\) for the outer pair's actual signed scalar score. Take nonzero integers \(u,v\), a fixed integer quadratic \(\Phi\) with nonzero quadratic coefficient, and any function \(\Psi\) taking integer values on the actual outer score set. Define its two labels by
\[
 h_1=u s+\Psi(t),\qquad h_2=v q+\Phi(t).
\]
Let \(B_{h_1,h_2}(\beta)\) be the actual scalar score bank for the four roots with these labels. On expanding the two label equations via orthogonality,
\[
 \sum_{h_1,h_2}\|B_{h_1,h_2}\|_2^2
 =\int_{\mathbb T^3}|F_{1,Q,P}(u\alpha,v\gamma,\beta)|^4
                     |H(\alpha,\gamma,\beta)|^2\,d\alpha\,d\gamma\,d\beta ,
\]
where \(F_{1,Q,P}=\sum_{x\in A}e(\alpha x+\gamma Q(x)+\beta P(x))\) and
\(H=\sum_t c_2(t)e(\alpha\Psi(t)+\gamma\Phi(t)+\beta t)\) with actual outer score multiplicities \(c_2(t)\). Signed inner roles simply conjugate their factors, leaving the displayed absolute product.

By Hölder, the last integral is at most the \(2/3\) power of the joint sixth moment for \((x,Q(x),P(x))\) times the \(1/3\) power of the joint sixth moment for \((\Psi(t),\Phi(t),t)\). The first is \(O(n^3)\) by Newton identities: equality of signed linear, quadratic and cubic sums in this sixth moment fixes the three elementary symmetric functions, and hence the unordered triple. The nonzero \(u,v\) preserve Haar measure. For the second drop the \(\Psi\) equation for an upper bound; equality of the sums of \(t\) and \(\Phi(t)\) gives equality of \(\sum t_i\) and \(\sum t_i^2\). At fixed sum \(T\) and squares \(U\), any triple solves
\[
 (3(t_1+t_2)-2T)^2+3(t_1-t_2)^2=6U-2T^2,
\]
which has divisor-many possibilities by the elementary quadratic norm (or one solution if its right side is zero). The outer signed score multiplicities are \(O(M^\eta)\) on the tail with distinct opposite-sign pairs, by binary cubic factorization. Thus their weighted sixth moment is \(O(M^\eta n^6)\). Altogether the two-coordinate bank has square mean \(O(M^\eta n^4)\).

In particular a comparison kernel on two such bank-label vectors gives \(T_K\ll M^\eta n^4\|K\|\). Curvature may be present solely in \(h_2\): \(\Psi\) can be zero or linear, so this is not just a subdivision of the earlier nonlinear ordinary bank. No unmarked collision is asserted to satisfy one of these relations; the result is an independent algebraic label tool for, among other branches, comparisons of unrelated numeric power classes.

**Fixed-polynomial, one-coordinate variant.** If \(Q\) is a fixed integral quadratic, one may discard \(h_1\) altogether. [Hughes–Wooley, Theorem 3.1, equation (3.1)](https://www.math.purdue.edu/~twooley/publ/20210304kdv.pdf) gives \(\|\sum_{|x|\le N}a(x)e(\alpha_1\phi_1(x)+\alpha_2\phi_2(x))\|_{L^6(\mathbb T^2)}\ll_\epsilon N^\epsilon\|a\|_2\) for fixed integer polynomials \(\phi_1,\phi_2\) of positive nondecreasing degrees whose derivatives are linearly independent over \(\mathbb Q\). This applies to \((Q,P)\) by their differing degrees and to \(a=1_A, N=M\). For \(h=vq+\Phi(t)\), exact orthogonality gives the same integral as above, now with \(F_{Q,P}(v\gamma,\beta)\) and \(\sum_t c_2(t)e(\gamma\Phi(t)+\beta t)\). Hölder and the preceding parabola sixth-moment bound again give \(\sum_h\|B_h\|_2^2\ll M^\eta n^4\). We only use this citation for fixed \(Q,P\); the elementary two-coordinate claim above does not need coefficient-uniform constants from that theorem and can be used with adaptive \(Q\) of polynomial height.
