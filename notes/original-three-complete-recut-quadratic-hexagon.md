# Three complete physical recuts at one old quadratic character: all curvature/secant nuisances cancel modulo squares

This upgrades the [old quadratic head-factor pattern supplied on the same auxiliary graph](original-small-state-statistical-conductor-boundary.md#3-positive-simultaneous-old-quadratic-tags-on-the-same-auxiliary-pattern). Use **complete literal multiplicative words**, not merely their head factors. The resulting observable is the quadratic product of three different complete recuts of the same eight real roots. We prove a uniform spectral upper and a positive sign-pattern statement for that product at the fixed old prime. We do **not** assert either for a nominated single recut or for its mixed additive–Mellin mode.

## 1. Exact face transpose and a six-edge squareclass identity

Index the eight actual roots by \(x_{ijk}\), \(i,j,k\in\{0,1\}\), in the retained exact collision. The \(k=0,1\) slices are the original complete records \(E,F\), each with
\[
     t=f(x_{00k})-f(x_{10k})-f(x_{01k})+f(x_{11k})\ne0 .
\]
Write \(s_z=f(x_z)\), and use the orientations of increasing bits. Permuting axes never invents roots: the equality of the two displayed levels is the zero alternating three-dimensional difference, also yielding two equal levels in each other orientation. The **original native prime** \(p\mid t\) is kept fixed for every evaluation. It need not divide the transposed orientation's different integer level; no such assumption is needed for the face identity below.

For an oriented face arrange its true roots as \(x,y\) in the first chord, \(u,v\) in the second. Set \(Q(z,z')=z^2+zz'+z'^2+\kappa\), \(j=x-y,\ r=u-v\),
\[
 N=(x-y)Q(u,v)-(u-v)Q(x,y),\qquad
 D=(u-x)Q(v,y)-(v-y)Q(u,x),\qquad
 \phi(x,y;u,v)=(f(u)-f(x))N/D.
\]
Transposing the face takes \((x,y;u,v)\mapsto(x,u;y,v)\): its literal numerator determinant is \(-D\) and its denominator determinant is \(-N\). Therefore on the live chart one has the **exact rational** identity
\[
     \phi(x,y;u,v)\,\phi(x,u;y,v)=(f(u)-f(x))(f(y)-f(x)).                \tag{1}
\]
This does not follow by dropping \(N/D\) per edge; it uses the other real face orientation.

For distinct axes \(a,b,c\) write \(\phi_{ab}^{c=h}\) for a face with chords in direction \(a\), compared along \(b\), other coordinate \(c=h\). Use the three cyclic choices of
\[
   V_a=\frac{\phi_{ac}^{b=0}\phi_{ac}^{b=1}}
             {\phi_{ab}^{c=0}\phi_{ab}^{c=1}},\qquad
       (a,b,c)=(1,2,3),(2,3,1),(3,1,2).
\]
These are three **actual complete** four-face checkerboards on exactly the same cube. The second can equivalently be inverted for a convention with the original outer records unchanged: inversion does not affect a quadratic character. Modulo rational squares every division in the three words has the same class as multiplication. Hence (1) applies once in *both* orientations for each of the six geometric faces. The score edge in direction \(d\) appears once for each zero in the two other starting bits. The three edges from \(000\) appear twice and the three ending at \(111\) not at all. Exactly the middle six remain:
\[
 \boxed{\ [V_1V_2V_3]=
   \left[\prod_{\substack{|z|_1=1,\ z_d=0\\d=1,2,3}}
                     (s_{z+\mathbf e_d}-s_z)\right]\ 
   \text{in }\mathbb Q^\times/\mathbb Q^{\times2}. \ }                  \tag{2}
\]
The same calculation holds at every odd prime at which the faces are units. The squareclass is signed: the identity with the increasing-bit edge signs does not neglect a \(-1\). This is parity-specific; it is not a claimed cancellation for a generic primitive multiplicative character.

## 2. A fixed old-prime operator, with only two crossing score edges

Keep the original \(k\)-shore and set \(P_E=s_{100},Q_E=s_{010}\) (similarly \(P_F=s_{101},Q_F=s_{011}\)). In the six-edge product only \(P_F-P_E\) and \(Q_F-Q_E\) cross from \(E\) to \(F\); the remaining four are unary. More exactly the other factors are \((s_{110}-s_{100})(s_{110}-s_{010})\) and \((s_{101}-s_{001})(s_{011}-s_{001})\). At the fixed old \(p\) let \(\chi\) be its actual quadratic character. Thus, on the live chart, \(\chi(V_1V_2V_3)\) is a row/column unit calibration of \(D_\chi(P_E,P_F)D_\chi(Q_E,Q_F)\), with \(D_\chi(z,w)=\chi(w-z)\).

The genuine feature map \(E\mapsto(P_E,Q_E)\bmod p\) has multiplicity \(L=M^{o(1)}\) at this exact \(t\). Each known score residue yields at most three possible raw residues and each used physical root is isolated in the original allowed palette. Given the two actual **antidiagonal** roots, the remaining two have known exact *sum* \(t+P_E^{\rm exact}+Q_E^{\rm exact}\), not a difference. On the fixed positive tail this is nonzero. Since \(f(x)+f(y)=(x+y)(x^2-xy+y^2+\kappa)\), a nonzero exact sum reads the two roots up to divisor multiplicity. The old difference decoder after two heads must not be substituted here. On more general signed charts isolate the zero-sum exception separately; we assert the result for the original strict positive tail.

On a true subroster of \(b\) records the full-field tensor kernel with its unary calibrations consequently has spectral norm \(\ll Lp\), by the Paley Gram identity. We next account for the exact difference between that extension and the three complete face words. Internal \(k\)-slice faces \(ab\) use precisely the old row vertical \(N,D\), already screened; their transposes require the same two determinants by (1). All score edges inside a retained row are nonzero at this old prime by raw/score isolation on the prescribed private row (retain the usual distinct-score row gates). For a face crossing \(E,F\), hold the entire source \(E\); its fixed raw chord is \(x,y\). The bad \(N=0\) or \(D=0\) lies on a bounded-degree plane curve in the two actual target chord endpoints: \(N\) has nonzero quadratic part proportional to \(x-y\); \(D\) has nonzero cubic part \(uv(v-u)\). There are \(O(n)\) possible native pairs from the isolated palette by coordinate slicing, including any vertical lines; each true pair determines the other chord at divisor cost, using the same original integer \(t\) and the unchanged orientation along \(i\) **or** \(j\). The extra score-edge holes across \(k\) also cost \(Ln\) per source by one true head plus mate. All six faces in both arrangements and both shores can thus be kept at a total \(Lnb\) erased ordered pairs. The reverse degree has the same bound. A matrix of bounded entries on these holes has spectral norm at most \(Ln\) by the row/column absolute-sum test. Therefore even the zero-extended, all-faces-live matrix satisfies
\[
      \big\|\big(\chi(V_1V_2V_3)(E,F)\big)_{E,F\in B}\big\|_{\mathrm op}
                         \ll L(p+n).
\]
Arbitrarily prescribed additional mode-dependent pair masks are **not** free. The proof really accounts for the specific physical holes above.

## 3. Actual positive simultaneous signs of complete-word products

Restore the original \(w_Ew_F\) on a true one-key auxiliary bin, exact \(t\), old \(p\asymp n^{1+\beta}\), small \(q\asymp Q=n^\sigma\), and normalize by \(W_B=(\sum w_E)^2\). A bounded rank-\(R\) correction costs at most \(L(p+n)\sqrt R/b\) in normalized correlation. In particular any small native \(q\)-state test, even after arbitrary true unary recalibrations, costs at most \(L(p+n)q/b\). This uses \((j,k)\bmod q\) as the state on the fixed shifted-curvature bin and its one common sign palette.

For a fixed simple graph on a bounded number of original row positions, prescribe an arbitrary \(\pm1\) sign for **the complete product in (2)** on every edge, while simultaneously testing any bounded function of the full auxiliary \(q\)-state tuple. Its normalized signed/pattern mass differs from \(2^{-|G|}\) times the same auxiliary mass without the old tags by \(O_G(L(p+n)q/b)\). The proof is the sign-indicator expansion of [the previous same-stock lemma §3](original-small-state-statistical-conductor-boundary.md#3-positive-simultaneous-old-quadratic-tags-on-the-same-auxiliary-pattern): in each nonconstant term freeze all vertices but an oscillating edge, and all other old signs become unary. Charge any forbidden face or physical endpoint collision at its proven \(O_G(Ln/b)\) fraction. Consequently on original bins with \(b\gg U n^{-\varepsilon_1}/Q\), \(U\ge n^{1+\delta-o(1)}\), take \(\beta+2\sigma+\varepsilon_1<\delta\) and obtain a fixed-power error. In particular a constant proportion of original auxiliary all-private rectangles has odd quadratic holonomy in the product of the **three complete old words**. Then at least one of the three has truly odd old quadratic holonomy, irrespective of unary recalibrations. One can also impose the auxiliary nongauge condition on these same vertices at the cost explicitly allowed by its previously verified positive mass.

**What remains.** This supplies a genuinely fixed old quadratic diagnostic for full recuts rather than the individual head factor. It requires all three true \(\varphi\)-orientations; it does not select in advance which single recut is nongauge, nor give a comparable lower for the original linear signed sum. Fixed positive/negative sign populations establish dispersion, not coherent bias. A mixed old additive frequency or a primitive Mellin mode at order \(>2\) cannot be inferred from (2). The global scalar residual remains open.

[Exact regression](../experiments/original-cube-transpose-quadratic-holonomy.js): 144 literal transpose products and 12 rational six-edge identities (checked by verifying the full quotient is a positive rational square), then actual native \(p=30029,\ t=-43992485\) unit checks. On the original sixteen-root data the three recuts may have different signs; swapping the two negative slots of the first whole record, preserving the same physical roots and same \(t,p\), yields complete-product table \((-1,1;-1,-1)\) with old quadratic holonomy \(-1\). The swapped record is a test of the cube identity, not a claim that its earlier one-key auxiliary roster assignment is unchanged.