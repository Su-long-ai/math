# Tuned reflected finite-tail branch: independent paid candidate gate and pencil comparison

**Status.** Proved: the additional [reflected finite-tail (RF) branch](https://github.com/Su-long-ai/math/blob/a7fd61ca706e7dab5b72804cf675db04e22a6b7e/notes/support-b09-adjacent-native-two-cell-edge-bound.md#0-the-previously-omitted-reflected-finite-tail-branch) has rank-two normalized jets after an \(O(nM^\varepsilon)\) true candidate-word deletion, and cannot occur in a normalized affine homothety with any previously classified boundary type or with another RF leaf. This is an independent repair of that missing branch, not a signed lower, and any all-cover conclusion still requires the other case proofs and their hypotheses.

Use the genuine adjacent fixed-word notation of the [candidate-rooted pencil](support-b09-persistent-middle-curve-tangent-pencil.md). In particular the three actual slot scores are distinct as **integers**; reduction may coincide. Work over the algebraic closure of the native measuring field, in sufficiently large characteristic. \(C=(X,Y)\) and \(M=(Z,W_0)\) are actual candidate leaf and middle; set \(J=X-Y,\ J_M=Z-W_0,\ a=f'(X),\ b=f'(Y),\ d_M=f'(W_0)\), all nonzero as in the clean chart. \(c=q(X,Y)/J,\ c_M=q(Z,W_0)/J_M\), with \(q(x,y)=x^2+xy+y^2+\kappa\). The reference middle is \(B=(z,W)\), \(t=W^{-1}\), and \(S=(u,v)\) its reference leaf. The word fixes \(T=d(M)-d(C)\) with the **same** signed increment used in \(d(B)-d(S)\); it may reduce to zero.

## 1. The real missing leading branch and its normalized score quotient

At the tuned RF branch,
\[
 u=-W-\tfrac13Tt^2+O(t^4),\qquad
 v=-z+\tfrac16Tt^2+\beta t^3+O(t^4),\quad T\ne0.
\]
The direct \(\Delta,N\) expansion gives \(\Delta=(-2\beta-zT)t+O(t^2),\ N=(2\beta-zT)t+O(t^2)\), with \(f(z)-f(u)\sim W^3\). Thus a generic prescribed leading nonzero phase \(A(z)\), not identically \(-1\), determines \(\beta=zT(A-1)/(2(A+1))\) and the coefficient in \(N\) is \(-2zT/(A+1)\ne0\). The normalized score equation is simple in the leading head correction and the normalized phase equation is simple in \(\beta\). In this carrier \(A(z)\) is a nonzero multiple of \(q(z,Z)/(-z-Y)\), so the branch is genuinely present on the generic algebraic cover.

Denote the candidate tangent denominator by \(\mathcal A\), middle tangent numerator by \(\mathcal B\), score numerator by \(\mathcal C\), exactly as in the pencil, and write the two normalized coordinates \((\mathcal B/\mathcal A,\mathcal C/\mathcal A)\). For the finite-tail anchor the logarithmic correction at first inverse-head order is
\[
 \log \phi(C,S):\quad d_{\rm anc}\log J-d_{\rm anc}\log(v-Y)
  +u^{-1}d_{\rm anc}\{2v-c-X+2Y+f'(Y)/(v-Y)\}+O(u^{-2}).
\]
Here \(d_{\rm anc}\) means differentiation only in the actual candidate anchor, not in the moving reference. Because \(u^{-1}=-t+O(t^4)\), \(v=-z+O(t^2)\), the leading normalized denominator and score numerator have the forms
\[
 \mathcal A_0=A_*-\frac{a}{z+Y},\qquad
 \mathcal C_0=C_*+\frac1{b(z+Y)},\qquad
 \mathcal B_0=B_*+f'(W_0)\frac{z+2Z}{q(z,Z)}.
\tag{1}
\]
The score ratio is constant precisely when \(D_0=0\), where
\[
 \mathcal D=\mathcal C+\frac{\mathcal A}{ab}.
\]
The tail derivative cancels **exactly** in \(\mathcal D\): \(X_C+T_C/(ab)=\partial_X/a\). From the known middle first log correction \(c_M-W_0+2Z+f'(Z)/(z-Z)\) one obtains
\[
 D_0=-\mathcal V\log\mathcal F,\qquad D_1=[t]\mathcal D=\alpha(X,Y)+\alpha(W_0,Z),
 \qquad
 \mathcal V=\frac{\partial_X}{f'(X)}-\frac{\partial_{W_0}}{f'(W_0)},
\tag{2}
\]
\[
 \mathcal F=\frac{\phi(C,M)}{J J_M},\qquad
 \alpha(U,V)=\frac{2U^2-4UV-V^2-\kappa}{f'(U)(U-V)^2}.
\]
For example the first leaf contribution to \(D_1\) is \((1+c_X)/a=(3X-c)/(aJ)\), and the middle contribution is \((1-(c_M)_{W_0})/d_M=(-3W_0-c_M)/(d_M J_M)\). Thus both \(D_0,D_1\) are **constants in the reference variable \(z\)**, determined by the genuine candidate chord pair. The vector \(\mathcal V\) preserves the fixed score difference with \(Y,Z\) held still. A logarithmic derivative is evaluated only on the actual live chart.

## 2. Payment of \(D_0=D_1=0\) on actual candidate words

Fix native \(Z,T\) with \(f'(Z)\ne0\), and if necessary remove the fixed finite \(Z\)-menu \(Z=-5\beta\) for \(f'(\beta)=0\) (all constants involving small primes are interpreted in good characteristic). For a hypothetical solution branch dominating \(X\), take \(X\to\infty\). For this subsection write \(W=W_0\) for the actual middle **candidate** tail variable undergoing that specialization. Then
\[
 f(W)-f(Y)=f(Z)-f(X)-T,\quad R=f(Z)-f(X),\quad S=R-T,\quad g=Z-X,\quad k=W-Y,
\]
\[
 \mathcal F=\mathcal N/\mu,\quad
 \mathcal N=\frac{f(Z)-f(W)}{(Z-W)^2}-\frac{f(X)-f(Y)}{(X-Y)^2},\quad
 \mu=\frac SR\frac gk-\frac kg .
\tag{3}
\]
Thus \(D_0=0\) is the actual stationarity \(\mu\mathcal V\mathcal N-\mathcal N\mathcal V\mu=0\), including for limiting (but not identically zero) factors.

**Faster than \(X\).** If one tail grows faster, both do, by the score relation. Then \(\alpha(X,Y)\sim-1/(3X^2)\) while \(\alpha(W,Z)\sim2/(3W^2)=o(X^{-2})\), impossible. Both tails slower is also impossible by the cubic score equation.

**Ordinary comparable limits.** Let \(Y/X\to y,\ W/X\to w\). If \(y=0,\ w^3=-1\), the leading \(D_1\) condition \(1+w^{-2}=0\) is impossible. First take \(w\ne0,\ y\ne1\). The score relation and \(D_1=0\) give
\[
 w^3-y^3+1=0,\qquad
 (2-4y-y^2)w^2+2(1-y)^2=0 .                                      \tag{4}
\]
The possibly singular values \(w-y=\pm1,\ w=1-y\) are excluded by (4) in sufficiently large characteristic: at \(w=y-1\) the cubic forces \(y=0,1\), while at \(w=y+1\) the two polynomials have resultant \(1504\); at \(w=1-y\) the remaining two factors after removing \(y-1\) have resultant \(136\). Also \(w=y\) is impossible. Thus the limiting normalized phase is regular nonzero and is
\[
 \frac{\mathcal F}{X}\longrightarrow
 \Phi(y,w)=\frac{w(w-y)(1-y-w)}{(1-y)^2(1-w+y)} .
\]
Keeping \(Y,Z\) fixed, along the score relation \(dW/dX=-f'(X)/f'(W)\to-w^{-2}\), so stationarity implies
\[
 G:=\Phi-y\Phi_y-(w+w^{-2})\Phi_w=0 .                              \tag{5}
\]
This differentiates in the tangent to \(w^3-y^3+1=0\): the leading vector \((-y,-w-w^{-2})\) annihilates that cubic. On (4) with \(w(1-y)\ne0\),
\[
 w=\frac{(y^2+y+1)(y^2+4y-2)}{2(y-1)}
\]
by dividing \(w^3\) by \(w^2\). Substitution into the second equation of (4) and into the cleared numerator of (5) gives two relatively prime polynomials. The integer resultant, up to sign, is \(2^{67}3^{42}\cdot19\cdot29\cdot4969\); a short independent symbolic reproduction is linked below. These fixed primes, and the finitely many others in the ledger, can be excluded as usual.

**\(W=o(X)\), primitive leading \(Y/X=\rho\ne1,\ \rho^3=1\).** Here \(\alpha(X,Y)=O(X^{-2})\). If \(W\) diverges, \(\alpha(W,Z)\sim2/(3W^2)\) dominates, so \(W\) is finite. A limit \(W=Z\) gives a genuine pole of \(\alpha(W,Z)\) since \(f'(Z)\ne0\). A limit at a critical root \(\beta\ne Z\) also gives a pole, since its numerator evaluates to \((\beta-Z)(5\beta+Z)\ne0\) by the \(Z\)-gate. At any remaining finite limit \(W_*\), \(D_1=0\) consequently implies \((c_M)_W(W_*)=1\). Meanwhile \(d(C)=f(Z)-f(W)-T=O(1)\) and \(J\asymp X\), so \(\mathcal N\) tends to \(c_M(W_*)\), with \(\mathcal V\mathcal N\to-1/f'(W_*)\ne0\). The native denominator tends to \(\rho^{-1}-\rho\ne0\) and \(\mathcal V\mu=o(1)\), contradicting stationarity even if \(c_M(W_*)=0\).

**\(W=o(X)\), \(Y/X\to1\), and \(W\to\infty\).** Then \(J\sim-W^3/(3X^2)\). The ratio of the magnitudes of the two terms \(\alpha\) in \(D_1\) has order \(X^4/W^4\to\infty\), so no cancellation.

**\(W\) finite, \(Y/X\to1\).** Now \(J=d(C)/q(X,Y)\), \(q(X,Y)\sim3X^2\), and \(\alpha(X,Y)\sim-1/J^2\) diverges. Thus \(W\) must tend either to \(Z\) or to a critical root \(\beta\ne Z\).

* If \(W\to Z\) and \(T=0\), then \(d(C)=d(M)\sim f'(Z)J_M\), so \(J/J_M\) has order \(X^{-2}\) and \(D_1\) cannot vanish. If \(T\ne0\), then \(d(C)\to-T\), \(J\asymp X^{-2}\), and cancellation in \(D_1\) requires \(J_M^2\sim-J^2\) in valuation notation (leading ratio \(-1\)). Consequently \(\mathcal N\asymp X^4,\ \mathcal V\mathcal N=O(X^4)\). Both claims follow from (3) and \(\mathcal V d(C)=\mathcal V d(M)=1,\ \mathcal VJ=1/a,\ \mathcal VJ_M=1/f'(W)\). Since \(g,k\sim-X\) and \(g-k=J_M-J=O(X^{-2})\), \(\mu=O(X^{-3})\). But \(\mathcal Vg=-1/a=O(X^{-2})\) and \(\mathcal Vk=-1/f'(W)\to-1/f'(Z)\ne0\) make \(\mathcal V\mu\) of exact order \(X^{-1}\): the two differentiated cross fractions add, and \(\mathcal V(S/R)=O(X^{-6})\). Its relative derivative has order at least \(X^2\), while \(\mathcal V\mathcal N/\mathcal N=O(1)\).
* If \(W\to\beta\ne Z\), the \(Z\)-gate again means the numerator of \(\alpha(W,Z)\) has a nonzero limit. Hence \(f'(W)\asymp J^2\) is necessary for \(D_1=0\). The limit of \(d(C)=f(Z)-f(W)-T\) is nonzero: otherwise writing \(W-\beta=\epsilon\), \(d(C)\) is of order \(\epsilon^m\) for \(m=2\) or \(3\), \(f'(W)\) of order \(\epsilon^{m-1}\), and \(J\) of order \(\epsilon^m/X^2\), impossible. Therefore \(J\asymp X^{-2}\), \(1/f'(W)\asymp X^4\). Again \(\mathcal N\asymp X^4,\ \mathcal V\mathcal N=O(X^4)\), now because \(J_M\) tends to a finite nonzero limit. In contrast \(g-k\to Z-\beta\ne0\), \(\mu\asymp X^{-1}\), and \(\mathcal Vk=-1/f'(W)\) gives \(\mathcal V\mu\asymp X^3\), so its relative derivative is of order \(X^4\). No stationarity is possible.

These are all valuation possibilities (the cubic score relation fixes the at-least-comparable maximum scale). Thus the fixed-degree live equations \(D_0=D_1=0\) project to at most boundedly many native \(X\) for each native \(Z,T\). At most \(n\) genuine \(Z\)'s occur. Native root injection reads the actual \(X\); the **original exact** word gives \(f(W)-f(Y)=f(Z)-f(X)-T_{\mathrm{exact}}\), nonzero because the two actual tails are distinct and their scores are injective. The binary divisor readout pays all tails, and the starting exact score pays all remaining slots, at \(O(nL)\). This payment did not count arbitrary modular lifts as integer curves.

## 3. Comparisons and absolute rank on the repaired RF chart

For one more cheap omission exclude \(Y=-Z\) natively, and recall the earlier \(-Y\notin\{q(z,Z)=0\}\) gate. The cost is the same true signed-sum argument as in the [switch-residue predecessor](support-b09-middle-switch-residue-and-comparable-leaves.md#1-charge-special-candidate-endpoints-before-examining-the-cover): fix the actual \(Z\), the permitted \(Y\) has at most one actual lift, and \(f(X)+f(W)=f(Z)+f(Y)-T_{\rm exact}\). If this sum is nonzero, pay the complementary pair by division; if zero, the fixed **nonzero exact** \(T_{\rm exact}\) pays the chosen \(Z,Y\) pair before one free opposite root. The ordinary score injection is all that is needed.

* If \(D_0=0\), the leading score ratio \(\mathcal C_0/\mathcal A_0\) is constant, but its first correction \(D_1/\mathcal A_0\) is **nonconstant** after §2. Meanwhile \(\mathcal B_0/\mathcal A_0\) is nonconstant, with poles at both middle \(q(z,Z)\)-roots. This gives two independent dimensions.
* If \(D_0\ne0\), the leading score ratio is nonconstant fractional linear, with nonzero derivative at \(z=Z\) in one of the two projective charts \((\mathcal B/\mathcal A,\mathcal C/\mathcal A)\) or \((\mathcal B/\mathcal C,\mathcal A/\mathcal C)\). At least one \(\mathcal A_0,\mathcal C_0\) is nonzero there since \(\mathcal C_0+\mathcal A_0/(ab)=D_0\). The first jet of the middle tangent numerator has a genuine double pole at \(Z\); the first jets of \(\mathcal A,\mathcal C\) are regular there since their only own pole is \(-Y\), and the middle score first jet is constant. Thus the transverse jet cannot be proportional to the boundary tangent; in the coordinate \(\mathcal C/\mathcal A\) (or its inverse) the first jet is regular whereas its \(z\) derivative is a unit at \(Z\). This proves absolute rank two.

An affine homothety with nonzero scalar multiplier respects these normalized Laurent coordinates, with their fixed \(t\) from the single actual middle. RF cannot match ordinary finite-tail/high-diagonal, whose leading normalized tangent is finite at the two \(q(z,Z)\)-roots; nor an irreducible degree-two or degree-three finite head, whose leading tangent coordinate is not rational in \(z\). For both-comparable with nonzero leading denominator the score coordinate and its first correction are constant in \(z\); if the leading denominator vanishes then the normalized tangent already has a \(t\)-pole and cannot match RF. For rational finite-head alias the leading score ratio is zero or of rational degree two; in the zero case its first correction is zero or degree two. In either of these remaining comparisons matching would force RF \(D_0=D_1=0\), just removed.

For RF/RF, a nonconstant leading score ratio on both sides must have the same sole projective pole (the zero of \(\mathcal A_0\), possibly infinity); if only one is nonconstant they cannot match. At the two middle \(q\)-roots the ratio of the leading tangent residues forces the same value of \(\mathcal A_{+,0}/\mathcal A_{-,0}\) (or, if their common zero is there, use the matching highest-order pole). But sharing the zero and having the distinct poles \(-Y_+,-Y_-\) makes this ratio nonconstant fractional linear, impossible at two distinct points. When both leading score ratios are constant, matching the first score corrections \(D_{i1}/\mathcal A_{i0}\) with nonzero \(D_{i1}\) forces proportional denominators, again impossible by their different poles.

This restores the RF part of the pencil comparison on the actual closed-word carrier. The [conditional wedge and weighted ledgers](support-b09-adjacent-native-two-cell-edge-bound.md#4-conditional-actual-two-cell-graph-ledger) remain the correct way to put it together; this calculation adds no arbitrary edge-mask or weighted-deletion presumption.

[Exact algebraic regression](../experiments/check_b09_reflected_finite_tail_candidate.py) reproduces the reflected Laurent coefficients, the two separate linear endpoint resultants and the regular elimination certificate with SymPy. The valuation proof, not the symbolic sample alone, supplies the proper-head gate.
