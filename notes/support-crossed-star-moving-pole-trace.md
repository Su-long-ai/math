# Conditional third crossed-star cut: a moving literal pole forces a nonzero trace

**Result.** Work in the actual two-anchor short-C4 panel of [47e48a9f](https://github.com/Su-long-ai/math/blob/47e48a9f10c9691c730ef4c4860bac15ade19086/notes/c4-double-holonomy-true-four-column-panel.md), reduced at one good native prime. Two bounded-degree geometric star curves with nonconstant right heads and with a two-long head-infinity place **on each curve** cannot have rank-one crossed kernel, except on \(O_D(n)\) actual anchor pairs \(i,k\) in a root-injective family of \(n\) anchors. The exception is obtained from a geometric Mordell-Weil trace at one of the anchors, not from a supplied menu of integral virtual witnesses. This is a conditional third true relative-test bound after the three-reference/two-test rigidity. It neither supplies those head-infinity types on the positive input, nor transfers the old positive mass to a nonprincipal signed mode, nor closes the scalar eighth.

## 1. Geometry and normalizations

Use the literal B09 factor and the two witness scores on each true star, in the [pole-order note](support-crossed-star-pole-orders.md), §1:
\[
 T_J(L)=A_j(z)\frac{\phi_\beta(c)}{\phi_\alpha(d)},\qquad
 A_j(z)=-\frac{\phi_{(i,z)}(k,j)}{\phi_{(i,j)}(k,z)} .
\]
Here \(J=(j;\alpha=(x,y),\beta=(X,Y))\) and \(L=(z;c=(a,b),d=(u,v))\): the first and second witness scores on the \(J\) side are \(f(i)-f(j),f(k)-f(j)\) and on the \(L\) side \(f(i)-f(z),f(k)-f(z)\), for \(f(x)=x^3+\kappa x\). Write \(r_w=w_1-w_2,\ Q_w=w_1^2+w_1w_2+w_2^2+\kappa,\ R_w=Q_w/r_w\). A two-long place means all four witness endpoints have finite nonzero slopes with respect to its right head at infinity, distinct within each pair. Use normalized projective curves and their places over an algebraic closure. If the star-curve degrees are bounded by \(D\), increase the good-prime threshold so the head projections are separable and have degree less than the characteristic. Assume regular anchors \(f'(i)f'(k)\ne0\), distinct anchor scores, and smooth opposite elliptic fibers at the two anchor scores. Each failure costs only \(O(1)\) choices of \(i\) per \(k\), or the interchanged counterpart.

Suppose \(T=U(J)V(L)\) rationally on a product of the two curves. The earlier pole-order calculation then forces **every** \(j=i\) place to have \(\alpha\) finite diagonal with \(v(Q_\alpha)<v(r_\alpha)\), and \(\beta\) parallel at infinity. At \(j=k\) the roles swap. Both conclusions hold on \(L\) too by reciprocity. The leading residues at \(j=i\) and \(j=k\), with finite diagonal heads \(\eta,\theta\), give
\[
 F_\eta(d)F_\theta(c)=\text{constant}^{\times}A_i(z)/A_k(z),\quad
 F_h(a,b)=\frac{f(a)-f(h)}{-ab+h(a+b)+2h^2+\kappa}.          \tag{1}
\]
The anchor quotient on the right has no pole at the two anchors. At \(z=k\), \(c\) is parallel at infinity, so \(F_\eta(d)\) must vanish and the finite \(d\) head has score \(f(\eta)\). The mirrored assertion holds at \(z=i\).

In fact the finite raw head \(\eta\) is constant across the places over \(j=i\), not just its score. For any two such heads \(\eta,\tilde\eta\), the normalized \(j=i\) leading residues yield proportional \(F_\eta(d)\) and \(F_{\tilde\eta}(d)\). At a fixed two-long candidate infinity their leading terms are identical, so these functions are equal. By (1), comparing either to one and the same \(z=k\) place gives equal raw head scores. The numerators of these functions therefore coincide, and equality of the denominators gives
\[
 (\eta-\tilde\eta)\,[\,u+v+2(\eta+\tilde\eta)\,]=0 .
\]
The midpoint \(u+v\) is nonconstant because \(d\) is parallel infinity at \(z=i\). This proves raw-head constancy. It also holds for the other anchor and the other curve.

## 2. A moving actual switch pole

Use a fixed two-long place \(L_\infty\) on the candidate curve. The exact ordinary denominator factor of \(A_j(z)\) vanishes on
\[
                  R_{(i,j)}=R_{(k,z)}.                       \tag{2}
\]
Above \(L_\infty\) take the branch of (2) with \(j\to i\); it exists and is simple as a Laurent function of \(1/z\). More explicitly,
\[
      (j-i)z\longrightarrow f'(i)\ne0 ,
\]
because \(R_{(i,j)}=-f'(i)/(j-i)+O(1)\) and \(R_{(k,z)}=-z+O(1)\). Each branch of the normalized reference curve over \(j=i\) pulls back to places over this same equation (use the finite separable head projection). Each component of (2) so obtained dominates both curves. A separable rational product \(U(J)V(L)\) has no moving pole along any such component.

The zero from this ordinary denominator is genuine in \(A_j(z)\) at each component through this corner. Its ordinary numerator after removal of nonzero gaps has \(R_{(k,j)}-R_{(i,z)}\sim z\); the two switch brackets are \((k-i)z^2(1+o(1))\) and the common head score \(f(k)-f(i)\) is a unit. The reference \(\alpha\) at \(j=i\) is finite diagonal. In \(\phi_\alpha(d)\) the switch bracket has leading \(uv(v-u)\) at the two-long place (independent of the bounded source); its head difference has order three and nonzero leading term. Thus \(1/\phi_\alpha(d)\) cannot cancel the moving pole (any zero from its ordinary factor goes in the wrong direction). All generic gap factors are nonzero as rational functions along a component dominating the curves. Consequently the numerator of the literal \(\phi_\beta(c)\) must vanish along the component, forcing at least one of
\[
                   f(X)=f(a),\qquad R_\beta=R_c .             \tag{3}
\]
No claim that the factors are nonzero at the corner itself is being used; this is an identity along each moving divisor, where the factors are rational. The \(\phi_\beta\) denominator can only add to the pole if it vanishes there.

At this \(j=i\) corner \(\beta\) is parallel infinity with nonzero bounded score \(D_k=f(k)-f(i)\). Hence \(r_\beta\sim D_k/(3X^2)\), \(R_\beta\sim9X^4/D_k\). At the chosen candidate infinity \(a\) is a nonzero leading multiple of \(z\), and \(R_c=(f(i)-f(z))/(a-b)^2\) is a nonzero leading multiple of \(z\). In a common Puiseux/Laurent field over this branch of (2), (3) therefore forces pole slope \(\mathrm{pole}(X)/\mathrm{pole}(z)\) to be either **1** (head equality) or **1/4** (ordinary equality). In the first case the cube of its normalized leading coefficient is fixed by the chosen candidate place. In the second case the fourth power is fixed. This also proves the mirrored conclusion at the other anchor, now using the genuine moving zero \(R_{(k,j)}=R_{(i,z)}\) and its required cancellation by the denominator witness. Equivalently exchange \(i,k\) on the literal kernel, which inverts \(T\) up to the corresponding orientation. Both slopes are intrinsic: \(\mathrm{pole}(z)\) in the pulled-back parameter is \(v_J(j-i)\) times the same ramification multiplier. Neither a numerical test nor a field-characteristic argument substitutes a target ordinate for a real root.

## 3. Fifth powers from the fixed two-long normalization break trace cancellation

Suppose the finite diagonal head \(\eta\) at \(j=i\) is regular. All \(m=[\bar k(C_J):\bar k(j)]\) reference conjugates have the same \(\eta\) by §1. Fix the preceding candidate two-long place. For a generic finite source the leading coefficient of \(\phi_\beta(c)\) there is \(r_\beta\) times a constant depending only on the candidate slopes; likewise for \(\phi_\alpha(d)\). Indeed \(Q\) of the target dominates its linear gap in the ordinary bracket, and the target head and switch leading coefficients have no source dependence. The leading coefficient of \(A_j(z)\) is \((k-j)/(i-j)\). If \(T=U(J)V(L)\), divide by these leading coefficients. For every two reference conjugates over the **same** \(j\), this shows the exact equality of their normalized functions
\[
       \frac{\phi_\beta(c)/r_\beta}{\phi_\alpha(d)/r_\alpha}    \tag{4}
\]
on the candidate curve. This equality occurs before (2) is imposed.

Now use the \(j=i\) leading reference residues of (4), over a common completion containing all conjugates. The \(\beta\) numerator is
\((9/(2D_k))X^5(1+o(1))\), because \(\phi_\beta(c)\sim 3X^3/2\). The \(\alpha\) denominator is
\(-R_\alpha F_\eta(d)(1+o(1))\). Regularity gives
\[
        R_\alpha\sim-\frac{f'(\eta)^2}{f'(i)(j-i)} .
\]
All coefficients except the leading \(X\) are common across conjugates. In particular their \(X\) have the same pole order and the same fifth power of the leading coefficient. Transport the common completion to the branch \(j=j(z)\) of (2). Equivalently use a common tame Laurent extension of the candidate completion; separability and the ramification bound allow it here. This preserves the common-order and fifth-power assertions. Section 2 then puts all conjugates in the same slope class and also fixes the **third** power of all leading coefficients (slope 1) or their **fourth** power (slope \(1/4\)). Since both 3 and 4 are coprime to 5, these coefficients are identical. It is legitimate to compare the powers coming from (4) and (2): (4)'s expansion first treats \(L\) generic to eliminate its common \(F_\eta(d)\); the remaining equality of leading constants lies in the reference local field, and only then is the same \(j=j(z)\) substituted for all embeddings.

Use the exact elliptic curve over \(\bar k(j)\) with \(s=f(k)-f(j)\):
\[
 V^2=W^3-12\kappa W^2-432s^2,\qquad
 W=12s/(X-Y),\quad V=36s(X+Y)/(X-Y).
\]
Its origin corresponds to parallel infinity. At the smooth fiber \(j=i\) every conjugate is in the formal neighbourhood of the origin. Its formal parameter \(-W/V=-1/[3(X+Y)]\sim -1/(6X)\) has the same nonzero leading coefficient across all \(m\) conjugates. The formal group law starts with addition, so their trace has nonzero leading coefficient \(m\) times this coefficient. The head degree is less than the characteristic. Hence the trace is a **nonzero** geometric section of the elliptic pencil and meets the origin at \(i\).

## 4. Critical matches and the bounded anchor menu

Fix a matched pair of finite virtual heads, one from each star curve, obtained at opposite anchor faces by (1). If either head is regular, apply §3 in the corresponding orientation. If both are critical and \(\kappa\ne0\), their common cubic score forces the heads to be identical: the two critical values are distinct. At the matched candidate place put \(u=h+\varepsilon,\ v=h+\epsilon\). From \(v(Q_d)<v(u-v)\), and \(Q_d\) having no constant term, both increments have the same nonzero leading coefficient. Then \(F_h(d)=(3h\varepsilon^2+\varepsilon^3)/(-\varepsilon\epsilon)\) is a unit, contradicting the zero required by (1). For the pure case two critical heads both equal zero. Write their common increment order as \(b\). Then \(v(Q_d)=2b<v(r_d)\), and regularity of the actual anchor gives \(e=v(z-k)=v(r_d)+2b>4b\). But \(F_0(d)=-u^2/v\) vanishes to order exactly \(b\), while the paired parallel witness has pole order at least \(e/4\) by the mirrored use of §2 on this candidate curve. Its \(F_\theta\) has that same pole order. Their product has a pole, again contradicting (1). This uses two separate two-long places (one on each curve), not the assertion that the matched virtual roots are accessible actual roots.

For completeness, the nonzero trace has a **uniform bounded-height** menu on the actual pencil. For each fixed \(k\) as above, its minimal elliptic surface has \(\chi=1\): the displayed polynomial equation is a global Weierstrass model with line bundle \(\mathcal O(1)\). At finite places it is minimal because \(c_4\) is a unit for \(\kappa\ne0\); in the pure case \(k\ne0\), all zeros of \(s\) are simple and \(v(a_6)=2<6\). At infinity the rescaled \(a_6\) and discriminant are units. The pure \(k=0\) is a single anchor and may be removed directly. In good characteristic this is a rational elliptic surface over the algebraic closure. The original multisection is of degree \(\le D\) in affine star coordinates; the meromorphic degrees of \(W,V\) on its normalization are \(O_D(1)\). The same is true after moving to the normal closure of its head projection, of degree at most \(D!\). The trace section has meromorphic coordinate degree \(O_D(1)\): each of the at most \(D\) additions uses a bounded-degree morphism on the elliptic curve product, equivalently the ordinary addition and doubling rational charts (using the vertical/zero charts when needed). Height under finite base change, or the explicit minimal-model intersection formula, then gives canonical height \(O_D(1)\). In the explicit formula \(P\cdot O\) is bounded by the pole degree of \(W\) in local minimal charts, with at most a bounded adjustment at infinity.

We use [Schütt–Shioda, Elliptic Surfaces, arXiv:0907.0298v3](https://arxiv.org/abs/0907.0298v3), §§8.4, 11.6–11.9, Corollary 11.8, and Proposition 11.14, for the rational surface criterion, positive geometric Mordell-Weil height, local intersection formula, rational-surface rank and torsion, and height base change. Uniform packing is elementary: rank at most eight, the finitely many Kodaira corrections at total Euler number twelve give a uniform lower bound for positive heights, and the torsion order is uniformly bounded. A fixed height ball therefore has \(O_D(1)\) sections. For every nonzero section in it, intersections with the origin occur at \(O_D(1)\) finite smooth fibers by the same formula (or the bounded coordinate pole degree). The result applies over the geometric base, not just to traces rational over the prime field. Thus each actual \(k\) allows \(O_D(1)\) actual \(i\) in this orientation; the reverse case is charged with the anchors interchanged. Root injection gives \(O_D(n)\) actual anchor pairs, independent of the prime size. This is a roster bound, not a bound on a weighted sum without a supply/placement lemma.

## 5. Scope and next gate

The only eliminated rank-one products here have one two-long place at infinity on **each** normalized irreducible component. The three-actual-reference/two-relative theorem bounds curve degrees if its hypotheses hold, but does not assert these infinity types. A fourth actual reference does not sample a virtual place; the proof only rules out a whole rank-one bad component under stated conditions. Remaining cases include curves whose branches at head infinity are all one-sided, parallel, or otherwise of unequal pole order. No \(n^3\) global panel upper, arithmetic transfer, or main theorem is claimed.

The [companion regression](../experiments/check_support_crossed_star_trace_boundary.js) checks the exact literal moving switch, common source-gap normalization, parallel order-five coefficient, smooth formal parameter, and coprime-power rule over good finite fields; it does not claim existence of a physically rich product of star curves.
