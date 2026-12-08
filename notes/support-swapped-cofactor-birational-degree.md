# The exact swapped plane degree is twenty or twenty-four

This is a strengthening of the [two actual same-head cubic receiver](https://github.com/Su-long-ai/math/blob/de96a675db2e47dff3db815ab88200921472f87c/notes/support-two-actual-cofactor-cubic-recuts.md), in the same exact physical variables. The unrestricted eighth moment remains open. A first actual cubic forecast and an independently supplied swapped plane forecast of **degree at most 19** are jointly priced by \(L(n^5+n^{5/2}\sqrt T)\); if the first cubic has neither primitive cube ratio direction at infinity, the swapped degree threshold is **23**. Neither forecast is asserted automatically supplied by the original excess.

Name the true opposite quartet, exact directed level \(S\ne0\), and actual fifth head \(h\). The three remaining physical roots are \(z,u,v\), with \(S=F(h)-F(z)+F(u)-F(v)\). The two projections are
\[
       (X,Y)=(Q(h,z),Q(u,v)),\qquad
       (X',Y')=(Q(h,v),Q(u,z)).
\]
Here \(Q\) is the literal quadratic cofactor of the true cubic \(F\), leading coefficient \(a\ne0\). All scores used in the binary terminal are nonzero. The first receiver, as in the linked note, reduces to an irreducible first plane cubic \(C\) with \(P(X,0)=c_0K_h(X)\ne0\). The \(L\) bad \(h\)'s, the first rational \(z\)-cover (including the split branch with wrong finite poles), and the first split fixed-gap flex retain their proved prices from the [rational cubic and companion poles](https://github.com/Su-long-ai/math/blob/899f69ad98e2b4b256e01d8821c541cd98190eb9/notes/support-tied-rational-cofactor-cubic-punctures.md). In particular the unpaid geometric raw curve \(D\) has two successive degree-two covers to \(C\): first the true \(z\)-quadratic \(E\to C\), then the true companion midpoint \(D\to E\). A geometrically split latter cover cannot contain a physical hit with nonzero midpoint, by the same cubic-residue \(\sqrt{-3}\) test. Thus \(D\to C\) has degree exactly four on this branch. Work with smooth projective normalizations, and use geometric points for all orders unless stated.

As proved in the predecessor, \(D\) has **six finite wrong places**, two over each of the three upper \(Y=0\) wrong branches. At each \(z\) is finite, both \(u,v\) have a simple pole, their leading ratio is \(\alpha=\omega\) or \(\omega^2\), and \(X',Y'\) have pole order two. The corresponding image directions of \((X',Y')\) are
\[
                             \Omega_\pm=[\omega^{\pm1}:1:0],
 \qquad\text{three places over each}.
\]

## 1. Full pullback infinity divisor in the swapped projection

The projective line at infinity cuts \(C\) in a divisor of total degree three. Let \(m_P\) be its multiplicity at a point \(P\) of the normalization. No point of \(C\) is \([1:0:0]\): the leading coefficient in \(P(X,0)=c_0K_h(X)\) is nonzero. Thus \(Y\) has pole order \(m_P\) at every infinity place, and \(X\) has pole order at most \(m_P\). Summed over the raw curve the resulting \(Y\)-pole degree is \(4\cdot3=12\).

It is harmless to put \(F\) into depressed coordinates by shifting every root by the same rational \(b/(3a)\); the quadratic cofactor is then \(a(x^2+xy+y^2)+\kappa\) for a rational constant \(\kappa\). This does not affect any pole order. At a place of \(D\) over \(P\), let \(x,y\) be the actual nonnegative \(X,Y\) pole orders, with \(y=e\,m_P\) and \(0\le x\le y\). Put \(g=u-v\), \(M=3a(u+v)\) in these depressed coordinates. Then
\[
 g=\frac{S-(h-z)X}{Y},\qquad M^2=12aY-3a^2g^2-12a\kappa .
\]
If \(x<y\), \(z\) has smaller order than \(y/2\) (or is finite), and \(g\) has pole order at most \(3x/2-y<y/2\) when \(x>0\), or is regular when \(x=0\). Both \(u,v\) then have pole order \(y/2\) with the same leading coefficient, and \(Y'\) has pole \(y\) and \(X'/Y'\to1\).

If \(x=y\), write \(\rho=\lim Y/X\), \(U=\lim u/z\), and \(V=\lim v/z\). The midpoint formula bounds \(u,v\) by the order of \(z\), and gives
\[
                  (U-V)\rho=1,\qquad U^3-V^3=1,\qquad
                  U^2+UV+V^2=\rho .                              \tag{1}
\]
If \(Y'\)'s leading coefficient cancels, then \(U\in\{\omega,\omega^2\}\), \(V=0\) by (1), and \(\rho=U^2\in\{\omega,\omega^2\}\). Thus away from those first two directions the maximum of the swapped pole orders is \(y\), realized by \(Y'\).

The two first exceptional directions with \(Y/X=\omega,\omega^2\) either both occur or neither occurs, and each has intersection multiplicity one when present (conjugate directions within total degree three). The upper cover has one place, ramified of index two, over each; hence \(z\) is simple there. Since \(4\rho^3-1=3\ne0\), the midpoint extension is unramified with two raw places. At one, called bright, \(U=0\), \(v,z\) have simple poles, and both \(X',Y'\) have pole two with \(X'/Y'=\rho\). At the other \(V=0\), so \(v\) is regular (not merely of smaller pole order: the initial pole order is one), and \(u-z\) has a simple pole because \(U\ne1\). The exact score
\[
                         (u-z)Y'=S-F(h)+F(v)
\]
is regular there; thus \(Y'\) is regular, as is \(X'\). Each first exceptional direction therefore contributes only two instead of four to the swapped hyperplane pole degree.

These are also the **only** mapped first-infinity places with direction \(\Omega_\pm\). Indeed \(x<y\) gave ratio \(1\); if \(x=y\) and the swapped direction is primitive, \(v\) and \(z\) are nonzero at leading order. Applied to the swapped variables, (1) with \(\rho'=Y'/X'\) implies
\[
         3(u/v)(z/v)=\rho'-1/(\rho')^2=0 ,
\]
so \(u\) has no leading term. Then \(\rho=V^2\) is the same primitive direction and the place is bright. Outside the listed places, \(z,g,u,v\) are regular, because \(Q(h,z)=X\), \(Y\ne0\), and the exact quadratic midpoint identity give this successively.

It follows that the degree of the basepoint-free projective pullback \([X':Y':1]\) is exactly \(12+12=24\) when the first directions are absent, and \(12+(12-4)=20\) when present. This is just the sum of the maximum pole orders of the two affine coordinate functions, which makes their three projective sections basepoint-free.

## 2. The swapped projection is birational

Let \(C'\) denote its actual image. The extension degree \(d'=[\overline{\mathbb Q}(D):\overline{\mathbb Q}(C')]\) belongs to \(\{1,2,4\}\): the new upper mate \(v\) is quadratic from \(Q(h,v)=X'\), after which the exact score gives \(u-z\) from \(Y'\ne0\), and the companion midpoint is quadratic. If \(d'=4\), or if \(d'=2\) and \(v\) already belongs to the image field, there is a midpoint involution fixing \(v\) and taking \(z\) to the reflected \(u\) (to \(-u\) in depressed coordinates). But \(\deg z\le 4\deg(X:C\to\mathbf P^1)/2\le6\). On the other hand \(u\) has its six simple finite wrong poles and at least one pole above first infinity: some companion endpoint has an additional pole since \(Y\) does, and the first midpoint involution interchanges the reflected \(u,v\). Thus \(\deg u\ge7\), excluding this automorphism.

It remains to rule out \(d'=2\) with \(v\) quadratic over the image field. The nontrivial automorphism fixes \(X',Y'\) and takes \(v\mapsto-v-h\) in depressed coordinates. At a finite wrong place let \(z_0\) be the finite residue of \(z\) in those coordinates and let \(\alpha\in\{\omega,\omega^2\}\) be the leading ratio \(u/v\). The exact regular score \(F(u)-F(v)\) forces
\[
                             u=\alpha v+O(v^{-1});
\]
there is no constant term by comparing the term in \(v^2\) in the depressed cubic. Hence
\[
                 \lim\frac{Y'-\alpha^2X'}{a v}=\alpha z_0-\alpha^2 h.  \tag{2}
\]
If the automorphism sends this place to another finite wrong place, its image has the same leading \(\alpha\) because the swapped plane direction is fixed. Reflection of \(v\) reverses the limit in (2), so the two residues satisfy \(z_0+z_0'=2\alpha h\in\mathbb Q(\omega)\). Both are roots of the same rational irreducible cubic \(B_h\) after the rational shift. This cubic stays irreducible over \(\mathbb Q(\omega)\). For different roots the sum in that field would put the third root there; for equal roots it would put the root itself there. Neither is possible. Therefore all six finite wrong places would have to be sent to different first-infinity places with one of the two unchanged image directions \(\Omega_\pm\). Section 1 exhibits at most two such first-infinity places. This contradiction excludes degree two and proves birationality.

Consequently the **actual swapped plane image degree is exactly 20 or 24**, according to the presence of the first pair of primitive directions. Its homogeneous top polynomial has primitive factor \(X'^2+X'Y'+Y'^2\) with multiplicity exactly eight or six, respectively: the six finite poles contribute order two at three branches for each direction, and the bright first-infinity point contributes two more per direction when present. This also gives a receiver in higher degree if the supplied second top form does not contain the required power. A bounded-degree swapped forecast not containing this actual irreducible image cannot share the raw carrier; Bézout on the true score surface therefore pays \(L\) physical completions per opposite quartet and fifth head. Together with the old flex ledger this gives the claimed global weights.

## 3. Exact checks on true inputs

[Regression](https://github.com/Su-long-ai/math/blob/62d0be0dce82183cdd6e433bc79d68c574488961/experiments/check-swapped-cofactor-birational-degree.js) verifies the three leading equations and the two possible primitive directions in eleven split characteristics. It also checks a **genuine degree-twenty pole-profile fixture**, not just an arbitrary top form. For the true act \(F(t)=t^3,\ h=1,\ S=-44\) with physical quartets \((1,2;3,4)\) and \((13,9;6,12)\), \(K_h=X^3-3X^2-132X-1936\). The first cubic
\[
                        K_h(X)+X^2Y+XY^2-236Y=0
\]
contains the actual hit \((X,Y)=(7,37)\). Its three infinity points are simple, with both primitive directions and \([0:1:0]\). Smoothness is certified by the coprimality after substituting \(Y=(236-X^2)/(2X)\) from the \(Y\)-polar in eleven good characteristics; \(X=0\) has nonzero \(Y\)-polar. The actual midpoint is nonzero. The [previous true rational fixture](https://github.com/Su-long-ai/math/blob/899f69ad98e2b4b256e01d8821c541cd98190eb9/notes/support-tied-rational-cofactor-cubic-punctures.md) instead has a single first infinity place and hence exact swapped degree twenty-four. Neither fixture establishes that two useful forecasts or their pole profiles are supplied on an asymptotically excessive population.


## 4. A single arbitrary fifth-root cubic: exact raw degree twelve

On the same hard branch, the full raw projective curve in \((z,u,v)\) has **degree exactly twelve**. The six finite wrong points each contribute one to the affine raw pole divisor. At first infinity, if \(x<y\), the maximum of the true three raw poles is \(y/2\) because \(u,v\) have that order; if \(x=y\), \(z\) itself realizes \(y/2\) and the midpoint identity bounds \(u,v\) by it. The sum here is half the pullback of the first plane \(Y\)-pole degree \(4\cdot3=12\), hence another six. There are no other raw poles. The map given by \((z,u,v)\) is birational to its image: these are its original raw functions and determine \(X,Y,z\) and the companion midpoint. Thus six plus six is the actual projective degree, not just the degree of a chosen pair of equations.

For original integers bounded by \(M\), apply [Paredes–Sasyk, Theorem 1.9](https://arxiv.org/pdf/2101.12174#page=3) to this integral affine three-coordinate curve at raw height \(M\). Its estimate is uniform in all cubic forecast coefficients and in the five actual named roots. There are \(L M^{1/12}\) genuine hard-branch completions per prefix. Including the prior absolutely paid branches and true fixed-gap flex gives, for just **one** arbitrary actual implicit cofactor-plane forecast of degree at most three,
\[
                           W_{\rm hit}\ll L\left(n^5 M^{1/12}+n^{5/2}\sqrt T\right).
\]
The main diagonal chart costs are smaller here. In the critical \(M\le n^{2+o(1)}\) case this excludes fixed-proportion coverage of an \(n^{5+\delta}\) excess for \(\delta>1/6\), with no second forecast or prescribed coefficient height. It is not an absolute fifth-power bound for a single cubic at every tiny \(\delta\).

There is also an exact symmetric consequence of the two-forecast theorem. Apply the **same** first cubic forecast, from the same opposite quartet and same physical head, to both negative-slot recuts. Swapping the two negative slots is a measure-preserving involution of the original octets. Thus if the one-recut forecast covers weight \(W\) then its intersection with the swapped hit event is at least \(2W-T\), and the joint receiver bounds that intersection. On any fixed-power excess this forces \(W\le T/2+o(T)\), even when the first single-cubic determinant threshold is not met. It does not rule out coverage of an arbitrary smaller positive fraction.
