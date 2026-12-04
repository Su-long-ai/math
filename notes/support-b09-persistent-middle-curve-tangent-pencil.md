# Persistent middle curves: a candidate-rooted tangent pencil and the remaining homothety test

**Status:** proved candidate-rooted reduction and logarithmic-jet calculations, not a closure of all persistent middle curves. In the live fixed-word parallel-necklace chart the sufficient bad-wedge estimate now reduces to excluding a specific affine homothety on each finite one-reference cover. The source of these conditions is the original modular B09 condition on three actual neighboring chord states; no exactification or new positive signed mass is asserted. Main scalar eighth remains **OPEN**.

Use the [all-prime one-cell theorem](https://github.com/Su-long-ai/math/blob/4b2d4a7b012c1b126b2217c822dd206d030f794a/notes/b09-all-prime-irreducible-residue-curve.md) and [the genuine fixed-word setup](support-parallel-necklace-cyclic-rank-one-b09-escape.md). The literal kernel \(\varphi\) and score \(d=f(x)-f(y)\) in this note have the orientation of the all-prime theorem. Work in characteristic \(p\) large relative to the fixed algebraic degrees, with \(p\asymp n\); the actual bank is root- and score-injective and the exact word has fixed bounded length. All roots and phases mentioned at actual points are in their clean charts, including nonzero derivatives at the designated candidate raw roots. Exact score rainbow is enough; distinct partial sums modulo \(p\) are **not** assumed. A true exact score row has \(L=M^{o(1)}\) canonical word ambiguity (here and below, bounded powers of \(L\) are folded into \(L\)).

## 1. One-cell curves and their candidate-rooted derivatives

The preceding theorem excludes a plane-dominant two-reference component in either orientation. There is also no remaining dimension-two constant-score product: if both projections are curves and the score is variable, their fibre product over the score line has dimension at most one. If their scores are constant, say \(s,t\ne0\), a dimension-two component would be all of \(E_s\times E_t\), with \(E_s:d(x,y)=s\). Each such plane cubic is geometrically integral: an affine line factor has form \(y=\zeta x+b\) with \(\zeta^3=1\) from the leading part; the coefficient of \(x^2\) forces \(b=0\), and the constant term then implies \(s=0\). The line at infinity is not a factor. The zero-score chart has no two distinct permitted roots on the score-injective bank.

On \(E_s\times E_t\) the single reference identity would make \(\varphi(c,e)\) multiplicatively separable. Instead let \(e\)'s head equal \(c\)'s head at a moving generic point, and choose a tail different from \(c\)'s tail (when \(s=t\) use another cubic preimage over the algebraic closure). The literal head numerator vanishes, and the switch denominator is minus the tail difference times \(f'\) of that common head, so is nonzero. Both coordinate projections of this moving locus are dominant in their curves. The separated reference factors are generically nonzero there (the head, gap determinant and switch numerator are nonzero rational functions on the corresponding nonzero score curve). This is a contradiction. Thus all live two-reference components are curves or points.

Fix the actual candidate three-chord path \(C=(C_-,M,C_+)\), and consider reference paths \(S=(A,B,E)\) whose two cells are both principal against \(C\). In either cell orient its leaf first, middle second, writing \(C_i\) for the candidate leaf and \(S_i\) for the varying reference leaf. Simultaneous exchange of the two slots preserves the holonomy test by antisymmetry. The base anchor \(w_i=\varphi(C_i,M)\) is live. Let
\[
T_X=f'(y)\partial_x+f'(x)\partial_y,\quad X_X=-\partial_y/f'(y),
\qquad X=(x,y).
\]
Then \(T_Xd=0,\ X_Xd=1\). Use logarithmic derivatives only as the algebraic ratio \(d\varphi/\varphi\), not a choice of a logarithm. At \(C\) the cell differential has the separated form
\[
A_i\,d\theta_i+B_i\,d\theta_M+C_i^*\,d\sigma,
\]
where
\[
\begin{split}
A_i&=T_{C_i}\log\frac{\varphi(S_i,C_i)}{\varphi(C_i,M)},\\
B_i&=T_M\log\frac{\varphi(B,M)}{\varphi(C_i,M)},\\
C_i^*&=X_{C_i}\log\frac{\varphi(S_i,C_i)}{\varphi(C_i,M)}
    +X_M\log\frac{\varphi(B,M)}{\varphi(C_i,M)} .
\end{split}
\]
In these expressions the derivatives act at the **candidate** while the reference is held fixed. In particular both middle logarithmic derivatives use the **same** function of the same actual \(B\). The two mid-reference chords are not independent.

For fixed \(C\), \(A_i=0\) cuts its variable reference leaf to a proper curve: specialize its first raw variable to the corresponding \(C_i\) first raw root, where the logarithmic derivative of the head-score numerator has a genuine simple pole and the two other factors are generically live. This is precisely the [fixed-anchor pole test](support-c4-fixed-transition-rank-drop-edge-count.md) with the slots exchanged. It costs \(O(nL)\) reference words. The usual nonconstant one-reference leaf relation also gives bounded algebraic continuation from generic \(B\): over a generic leaf score curve, at a moving leaf head fixed to the candidate leaf head, \(\varphi(C_i,S_i)\) has the head zero while \(\varphi(B,S_i)\) is generically nonzero as \(B\) varies on its paired score curve. Therefore their ratio is nonconstant and its level cuts that leaf curve finitely. Non-dominating middle projections pay \(O(nL)\); on each remaining component the two one-reference leaf continuations give a bounded-degree generically finite cover of the \(B\)-plane. Only clean covers and actual references on them are needed.

Define two normalized vectors \(L(S)=(B_-/A_-, C_-^*/A_-)\) and \(R(S)=(B_+/A_+, C_+^*/A_+)\). For two references \(S,S'\), if their incoming and outgoing projected middle curves share a component through the actual \(M\), eliminate the two leaf tangent variables. Outside boundedly many ramified or singular middle points per fixed pair, the projected normals are \(L(S)-L(S')\), \(R(S)-R(S')\), and annihilate the same tangent:
\[
\det(L(S)-L(S'),\,R(S)-R(S'))=0.
\]
This remains necessary when either normal vanishes. Boundedly many exceptional points per fixed reference pair cost \(O(L)\) true words by root injection and the exact score word. The projection ramification assertion uses degree bounded independently of \(p\), with \(p\) sufficiently large to make each nonconstant curve projection separable.

## 2. What one directional Jacobian pencil buys

For each direction \(v\in\mathbf P^1(\mathbf F_p)\) set
\[
F_v(S)=(v\cdot L(S),v\cdot R(S)),\qquad J_v=\det d F_v
\]
on a two-dimensional reference cover. Suppose on every retained cover:

1. the pencil \(J_v\) is not identically zero as a polynomial in \(v\) at a generic point;
2. no \(F_v\) is constant.

Then:

- for each \(v\), each noncritical fibre contributes \(O(1)\) geometric points and hence \(O(L)\) actual words;
- for all but \(O(1)\) directions on each cover, the critical locus is a curve, with \(O(nL)\) actual words;
- every individual word off the \(O(nL)\) joint coefficient-zero set is critical for only \(O(1)\) nonidentically-critical directions;
- the finitely many identically-critical directions still have fibres of dimension at most one by condition 2.

For pairs of actual references in a candidate's neighbor roster, charge noncritical pairs from the arbitrary endpoint, mixed critical pairs from the critical endpoint, and doubly critical pairs from either critical endpoint (each has only boundedly many directions). Summing the costs gives \(O(nL)\) times the roster size, not the roster size squared. The \(O(nL)\) completely discarded references within the roster have the same budget. This pays problematic reference wedges **inside that candidate roster**, only requiring average degree super-\(nL\), not a global product of two maxima. It neither quotes ordinary KST on an unrelated residue profile nor discards the true word.

If \(dL\) has rank two at the generic point, then \(J_v\equiv0\) in all directions forces \(dR=\lambda dL\) with a scalar rational function \(\lambda\): apply the condition to \(v=(1,0),(0,1),(1,1)\) in \(L\)-coordinates. Exterior differentiation forces \(d\lambda=0\). In characteristic \(p\), this says \(\lambda\) is a \(p\)-th power, but a nonconstant \(p\)-th power is impossible for these uniformly bounded-degree rational functions (restrict to a generic bounded-degree complete-intersection curve and count pole degrees). The same applies to \(R_i-\lambda L_i\). Thus, once both absolute ranks two are proved, the remaining pencil degeneracy is exactly a **nonzero affine homothety**
\[
R=\lambda L+b \quad(\lambda\in\bar{\mathbf F}_p^\times,\ b\in\bar{\mathbf F}_p^2)
\]
on the complete cover, not merely equality of one scalar phase at the middle. The next sections establish the needed absolute ranks and slope nonconstancy after elementary candidate cuts, and give several homothety exclusions, with the residual explicitly retained.

## 3. The score-only direction is not constant

Take the generic middle boundary \(B=(W,z)\), \(W\to\infty\), \(z\) finite transcendental. A constant normalized score projection for a leaf \(C_i=(X,Y)\) would mean that
\[
V\log \varphi(C_i,S_i)+X_M\log\varphi(M,B)
\]
is constant on the cover, for a fixed direction \(V=X_{C_i}-cT_{C_i}\). The second term has a middle leading simple pole, since \(\varphi(M,B)\sim -j_M W^3/(z-Y_M)\) and \(X_M=-\partial_{Y_M}/f'(Y_M)\).

The leaf possibilities exclude cancellation as follows. Write its raws \((u,v)\) and \(d(u,v)\sim W^3\).

* If both raws are comparable to \(W\), fixed-anchor \(\varphi(C_i,S_i)\) has leading anchor dependence only through \(j_i\). Its leaf derivative thus tends to a constant.
* If both grow as \(W^r\), \(r>1\), primitive leading ratio (distinct cube-root ratio) gives pair phase order \(r+2\) and anchored leaf order \(\max(r,3-r)\). Matching the additional \(W^3\) middle factor is impossible except \(r=3/2\) with leaf determinant cancellation down to \(W^{1/2}\). Here the anchor determinant is \(j_i[Q(u,v)-(u-v)c_i]\), \(c_i=Q(X,Y)/j_i\). If \(Vc_i\ne0\), its logarithmic derivative has an uncancellable \(W\) pole; if \(Vc_i=0\), that derivative is exactly \(V\log j_i\), and anchor derivatives of the other factors tend to zero. Both contradict constant sum. The faster diagonal branch would give pair order \(3r\), whereas the right side has order \(5r\) for \(1<r<3/2\) and at least \(3r+3\) thereafter; it is impossible.
* A single dominant coordinate at order \(W\) cannot have its subordinate coordinate grow as \(W^\eta\), \(0<\eta<1\). With head dominant, the pair phase order is \(2+\eta\) (primitive head ratio) or \(3\eta\) (same head leading), against right order \(6-\eta\). With tail dominant, the pair phase order is \(3\), against \(3+2\eta\). The cancellations at ratios \(1\) and \(-1\) use \(f(u)-f(W)\) or \(f(v)+f(W)\) respectively, so the smaller gap terms are of order \(W^{3\eta-2}\) and cannot change these comparisons.
* If the leaf instead has finite head \(u\) and dominant tail \(v/W\to\rho,\rho^3=-1\), the generic pair phase is \(-W^3\) to leading order. The equation gives \(Q(u,X)=\text{nonzero multiple of }(z-Y_M)\) on the boundary, an irreducible quadratic in \(u\) over \(\bar k(z)\). The leaf log derivative can be written as a constant plus a multiple of \((u+2X)/Q(u,X)\), which is nonrational over \(z\); it cannot cancel the rational middle pole. The special primitive-order cancellation with \(\rho=-1,u=-z\) yields a rational leaf function with poles at the two distinct roots of \(Q(-z,X)\), not a sole middle pole. We remove the fixed discriminant-zero \(X\) roots.
* If the leaf has finite tail \(v\) and dominant head \(u/W\to\lambda,\lambda^3=1\), the pair switch denominator must specialize to higher-order zero (both individual reference phases grow as \(W^3\)). For \(\lambda=1\) this forces \(v=z\), and for primitive \(\lambda\) it forces \(Q(z,v)=0\). The leaf log derivative is a constant plus a multiple of \((v-Y)^{-1}\). If \(v=z\), the poles differ by root injection. If \(Q(z,v)=0\) and \(\kappa\ne0\) in the field, the leaf term is nonrational in \(z\) (the discriminant \(-3z^2-4\kappa\) is nonsquare). If \(\kappa=0\), this last alias is \(v=\omega z\) for a primitive cube root of unity, and the sole leaf pole \(Y/\omega\) differs from \(Y_M\) by score injection. No case cancels the middle pole.

The other slope directions are nonconstant by the tail-pole analysis below: any direction with nonzero tangent component uses the nonconstant middle term proportional to \((z+2X_M)/Q(z,X_M)\). At the large boundary this varies over a constant denominator (or the projection itself has a pole if the denominator vanishes). In the finite-tail and high-diagonal cases the other leading quantities are rational in \(Q(z,X_M)\), whereas \((z+2X_M)/Q(z,X_M)\) is not. In the finite-head case the denominator is nonrational over \(z\), except for the rational aliases \(u=z\) or, in the pure measuring field, \(u=\omega z\), where its two distinct head-cofactor poles are different from those of the middle term. Consequently there is no globally constant slope on the cover. This includes vertical middle curves; one need not falsely assume that every common middle projection is nonvertical.

## 4. Tail-pole boundary types and useful jets

Now take \(B=(z,W)\) with \(z\) finite transcendental, set \(t=W^{-1}\), and write \(Z=X_M\), \(q=Q(z,Z)\). The same literal kernel order comparison gives the following list. An ordinary one-dominant leaf must have its other coordinate finite: for tail-dominant with head of growth \(W^\eta\), the pair phase orders \(2+\eta\) or \(3\eta\) exceed the anchored \(2\eta\); for head-dominant the pair order \(3\) exceeds the anchored \(3-\eta\). Both raws faster than \(W\) with primitive ratio are impossible (pair order \(r+2>\max(r,3-r)\)); in the faster diagonal case \(r<3/2\) is also impossible (pair \(3r\), anchor \(5r-3\)). For \(r>3/2\) the ratio of the two leaf phases tends to \(-1\), forcing the nonconstant \(j_M q\) to be constant. Thus the only faster branch is the high diagonal \(r=3/2\) below. These comparisons use the exact fixed score separation in the algebraic cover, including its reduction equal to zero if that occurs.

The middle anchored log derivative has leading \(d\log(j_M Q(z,Z))\). Its \(t^1\) coefficient is
\[
d\big(c_M-Y_M+2Z+f'(Z)/(z-Z)\big).
\]
For the score lift the first two coefficients are constant in \(z\); its \(t^2\) coefficient has a simple pole at \(Z\). Specifically at an anchor \((X,Y)\) and generic finite head \(u\), the \(t^2\) score coefficient is
\[
C_2(u)=\frac{(2u+c)c_Y+Y+2Q(u,X)/(u-X)}{f'(Y)}.
\]
The direct Laurent replay tests these formulae.

### Matched or aliased finite head

Here the tail \(v/W\to\rho\), \(\rho^3=1\). If \(\rho=1\) and the leading heads differ, the matched relation is
\[
F(u,z)=f(u)-f(z)-c Q(u,X)q=0,\qquad c\ne0.
\]
It is irreducible cubic in \(u\) over \(\bar k(z)\): a rational root is polynomial, degrees force \(u=c q+r(z)\) with \(\deg r\le1\), comparison forces \(r=X\), and then \((u-X)Q(u,X)=f(u)-f(X)\) contradicts \(f(z)\) being variable. If \(\rho\ne1\), put \(R=f(z)-f(u)\). The exact switch is proportional to
\[
\frac{\Delta(z-u)(W-v)R}{(z-u)^2(R-T)-(W-v)^2R}.
\]
Thus \(u\to z\) with \(u-z=O(t^2)\), or \(Q(z,u_0)=0\) with \(R=O(t^4)\) and nonzero native \(T\). A simultaneous \(u_0=z\) with \(\rho=1\) is possible only if \(T\ne0\) and \(u-z=O(t^4)\): the switch denominator is then \(3(z-u)W^2-(W-v)f'(z)+\cdots\), whose leading terms must cancel, with \(W-v=O(t^2)\). All these aliases have \(u_t=0\). The last quadratic splits when \(\kappa=0\), giving \(u=\omega z\) on the boundary, handled as a rational alias. Otherwise, on the nonrational quadratic branch the functions \((u+2X)/Q(u,X)\) and \(C_2(u)\) do not descend to \(\bar k(z)\): compare the two conjugates using \(u+\tilde u=-z,\ u\tilde u=z^2+\kappa\). The respective differences after division by \(u-\tilde u\) have a nonzero factor \((z-X)^2\) and a genuine nonconstant \(1/Q(z,X)\) term. On the matched cubic branch their degree in \(u\) is at most two, so nonconstant functions cannot descend in the prime degree three extension.

For absolute rank let \(B_0(z)\) be the middle tangent leading coefficient, \(a(u)=a_\infty+f'(Y)\partial_X\log Q(u,X)\) the actual leaf tangent denominator at this boundary, and \(C_\infty\) the constant leading numerator of the middle score coordinate. If \(C_\infty=0\), the second normalized coordinate tends to zero, and its first or second transverse coefficient is nonzero: the first is constant over \(a(u)\); if that constant is zero, the second uses \(\rho^{-2}C_2(u)+C_{2,M}(z)\), nonzero by non-descent or by the distinct poles \(z=X/\omega\) and \(z=Z\) for a rational alias \(u=\omega z\) with \(\omega^3=1\). The first normalized boundary coordinate is nonconstant (non-descent, or distinct \(Q\)-root poles for the rational alias). This proves absolute rank two.

If \(C_\infty\ne0\), a rank-one jet would keep the leading ratio of the two normalized coordinates fixed along a transverse variation, forcing
\[
u_t+u_z Z_1(z)=V_1(u).
\]
Here \(Z_1\) is rational with possible finite poles only at \(z=Z\), \(q=0\), or \(B_0'(z)=0\), from differentiating that ratio in \(t,z\). The right side has a genuine double pole at \(u=X\): the coefficient is \(f'(X)^3/(6X^2-\kappa)\) for the matched branch and is multiplied by \(\rho^{-1}\) for the aliases. This follows from the \(f'(X)/(u-X)\) term in the first log correction and
\[
\partial_u\partial_X\log Q(u,X)|_{u=X}=(\kappa-6X^2)/f'(X)^2 .
\]
Fixed critical raw roots are discarded. For the matched branch the first deformation of \(F=0\) is
\[
u_t F_u
=c Q(u,X)q\left[\tfrac32(u+z)+c_i-Y+2X+c_M-Y_M+2Z+
              f'(X)/(u-X)+f'(Z)/(z-Z)\right].
\]
At \(u=X\) take a simple root \(z_0\) of \(G(z)=f(z)+bq-f(X),\ b=c f'(X)\), with \(z_0\ne Z\) and \(B_0'(z_0)\ne0\); \(q(z_0)\ne0\) follows from distinct anchor head scores. If \(F_u(X,z_0)\ne0\), the left side \(u_t+u_zZ_1\) has at most a simple pole. If \(F_u(X,z_0)=0\), \(F_z\ne0\) and the double coefficient is exactly half of the required one: \(F_{uu}=2(6X^2-\kappa)/(3X)\), as \(cq=f'(X)/(3X)\). Neither can agree.

Failure to have such a simple root costs only \(O(nL)\) candidate words. For fixed \(Z\), the bad root menu \(Z,\ B_0'=0\) has size at most three. A squarefree \(G\) with all roots in it determines \(b,f(X)\) up to bounded choices. If the sole simple root \(z_0\) is bad and the other root \(r\) is repeated, compare coefficients to get \(r^2+2r(z_0+Z)+z_0Z-\kappa=0\), again bounded choices; the triple case gives a similar quadratic from \(b=-3r\). Thus \(X\) has a bounded menu for each real \(Z\). Two fixed true head roots then fix the exact nonzero tail-score difference by the actual word, so the complementary tails cost \(L\). The rational alias cases use \(z_0=X/\omega\) and the nonrational ones a root \(z_0\) of \(Q(z,X)\), with \(u_t=0\). If all roots in the nonrational case are in \(B_0'=0\), the quadratics coincide, imposing \(X=4Z,\ 15Z^2+2\kappa=0\). The rational alias \(B_0'(X/\omega)=0\), repeated quadratic discriminant, and the finite critical endpoints have the same \(O(nL)\) price. The derivative \(u_z\) at these chosen nonrational alias points is regular since \(z_0=-2X\) would force \(f'(X)=0\). Thus the double pole is impossible in the aliases too.

### Both raws comparable, and finite tail

With both leaf raws comparable to \(W\), \((u,v)=(\ell W+O(1),\nu W+O(1))\), the leading equations force \(\ell-\nu=1,\ (\ell+\nu)^2=-5/3\); the potentially simultaneous leading denominator zero would force \(\nu=-2\) which is incompatible. (The other formal ordinary-gap solution \(-1\) has one raw finite.) Put \(k=\ell+\nu\). The anchor logarithmic jet is
\[
d\log j_i+t\,d(c_i-5j_i/4-3ks_i/4)+O(t^2),\qquad s_i=X+Y .
\]
Both leading roots are simple on the score/leading determinant constraints, so the next two raw offsets solve invertible linear equations with polynomial coefficients in \(z\) and constant leading matrix. The second jet of the fixed leaf log derivative is polynomial in \(z\); only the first offsets can enter this order. The first leaf tangent correction \(\alpha\) is nonzero outside \(O(nL)\) candidate words, since its defining function \(T_{C_i}(c_i-5j_i/4-3ks_i/4)\) has genuine order-one pole at \(j_i=0\), with numerator specializing to \(12X f'(X)\). This is one own-leaf curve, hence paid.

If the limiting tangent denominator is nonzero, the normalized boundary spans a line with constant score coordinate; global rank one would force that score projection to be constant, contrary to §3. If that denominator vanishes but \(C_\infty\ne0\), the projective limiting map spans the line at infinity, also impossible for an irreducible affine image curve. In the final case \(A=t\alpha+\cdots,\ C^*=t\gamma+\cdots,\ B=B_0-b+\cdots\), rank one would force the tangent slope
\[
\lim_{t\to0}(L_2-\gamma/\alpha)L_1
=\big(B_0-b\big)\big(C_2-(\gamma/\alpha)A_2\big)/\alpha^2
\]
to be constant on that fixed image curve at \(1/L_1=0,\ L_2=\gamma/\alpha\). The second factor is polynomial in \(z\) plus a nonzero simple pole at \(Z\) from the middle score term. The first is \(\beta+\pi(z+2Z)/q\), \(\pi\ne0\). Its inverse cannot have a sole simple finite pole at \(Z\): a quadratic denominator would have either other roots or a double pole, and the linear case has its sole root at \(-2Z\ne Z\) after the fixed \(Z=0\) deletion. Thus this tangent is not constant, proving rank two.

For a finite-tail leaf with head \(u/W\to\lambda,\lambda^3=-1\), the pair phase is \(-W^3(1+t\chi_\lambda(z-v)+O(t^2))\), where \(\chi_\lambda=\lambda^{-1}-1\) for primitive \(\lambda\ne-1\), and \(\chi_{-1}=1\). The leading tail is \(v-Y= -K q\) for a nonzero constant \(K\). On the boundary \(A=a+\alpha/q,\ C^*=c+\delta/q,\ B=\beta+\pi(z+2Z)/q\), \(\pi\alpha\ne0\). If \(c\alpha-a\delta=0\), the boundary line and §3 give rank two. Otherwise the ratio of \(A,C^*\) (use the nonzero denominator at \(Z\)) is nonconstant and has nonzero derivative there when \(Z\ne0\). The \(t^1\) corrections of \(A,C^*\) have at worst simple poles at \(Z\), and the correction of \(B\) has a genuine double pole from the middle head derivative \(f'(Z)/(z-Z)^2\). Thus in these projective coordinates there is a genuine transverse tangent, proving rank two. For the leaf order assertion one may expand
\[
\varphi(C_i,S_i)= -j_i u^3/(v-Y)\left[1+u^{-1}(2v-c_i-X+2Y+f'(Y)/(v-Y))+O(u^{-2})\right].
\]
Solving the leading one-reference equation for \(v_1\) cancels the double \((v-Y)^{-2}\) terms in its anchored first logarithmic derivative; at \(z=Z\) the remaining leaf pole comes only from the first middle log correction, which is simple. Here \(q(Z)=f'(Z)\ne0\).

### High diagonal

The surviving faster branch has \(u\sim U_0W^{3/2}\), gap \(g=u-v\to g_0\) with
\[
g_0=-2j_i(1+(j_M/w_i)q),\qquad 3g_0 U_0^2=-1 .
\]
With \(r=W^{-1/2}\), the first correction is \(g_1=(g_0+2j_i)/(2U_0)\). Indeed the moving pair denominator first correction is relative \(W/(2u)\); the fixed leaf phase is \(-3j_i u^3/(g+2j_i)\) to this order. The fixed leaf log derivative has \(r^1\) term \(d j_i/[U_0(g_0+2j_i)]\), while the middle has no \(r\) correction. Remove fixed candidate zero center (\(T_{C_i}j_i=0\)); it has \(O(nL)\) word price by root injection. The leading \(A,C^*,B\) have the same rational forms as in the finite-tail case. For nonzero \(c\alpha-a\delta\), transform projective coordinates linearly to \((q,h,1)\) with \(h=z+2Z\). The \(r\)-vector in these coordinates changes only the last coordinate by \(-1/(2U_0)\). It is not tangent to the boundary conic \(q\tau=h^2-3Zh\tau+(3Z^2+\kappa)\tau^2\), since the derivative in \(\tau\) is not identically zero on it. If that determinant is zero, once again the boundary line and §3 give rank two.

## 5. Selected affine homothety exclusions and the real residual

For orientation, these statements suffice on some combinations, but not on every finite cover:

- A mixed high-diagonal/ordinary branch has a fractional \(r\)-correction only on the high-diagonal side, with nonzero change in its normalized first coordinate and a nonconstant ordinary boundary first coordinate. This gives a nonzero pencil directly. A vanishing leading ordinary denominator instead creates the unequal pole orders, with the same conclusion.
- Two high-diagonal leaves with \(w_-\ne w_+\) have independent square-root characters in their \(r\)-corrections. Their quadratic factors \(1+(j_M/w_i)q\) can have the same squareclass over \(\bar k(z)\) only if the two constants are equal (even the two-square case would force the same unique discriminant-zero constant). The leading normalized first derivatives in \(z\) are rational and nonzero, so they cannot cancel the two different characters in the directional determinant.
- Two both-comparable leaves with different candidate middle tangent subtractions \(b_i=T_M\log\varphi(C_i,M)\) cannot be homologous: when both limiting denominators \(a_i\ne0\), compare the first normalized correction. Its first-coordinate difference is proportional to
\[
(\alpha_-/a_-)(B_0-b_-)-(\alpha_+/a_+)(B_0-b_+),
\]
which is not identically zero if \(b_-\ne b_+\) and both \(\alpha_i\ne0\). If just one \(a_i=0\), levels of pole orders differ. If both vanish, compare the unequal two leading numerators of the simple \(t^{-1}\) poles; their nonconstant common part and different constants again yield nonzero directional determinant.
- A nonrational finite-head boundary (matched cubic or primitive conjugate head) cannot be affine homologous to a rational-boundary finite tail, rational alias, or both-comparable finite-leading side: its first coordinate is not rational over \(z\). A nonrational opposite degree two versus degree three similarly cannot be homologous. This uses the actual degree of the normalized nonconstant functions, not distinct partial-score residues.

The residual is a **true affine homothety of full two-dimensional normalized jet maps** on a finite one-reference cover, including all combinations not explicitly excluded above. In particular, same-anchor-constant high diagonals, combinations of rational boundaries, and special equal-offset paired finite heads still require control. There is no implication yet that every excess-carrying candidate's references avoid those covers. A valid next step is to force unequal raw anchor poles of the two jet maps on a single such cover, or to project the remaining equal-offset coefficient relations to a bounded-degree curve in two actual distinct candidate roots so the exact opposite scores can be read by divisors.

## Reproducibility

[The exact sparse Laurent regression](../experiments/b09_middle_curve_boundary_jets.mjs) tests the normalized pair phases and the anchored finite-head, finite-tail, both-comparable and high-diagonal Laurent coefficients at eleven primes and three cubics. These tests verify algebraic coefficients, not completeness of any geometry or a positive spectral lower.
