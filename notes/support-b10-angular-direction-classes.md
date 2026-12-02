# A genuine angular squareclass decodes B10 line directions

This is independent of the [leading cubic-class payoff](support-b10-dependent-cubic-directions.md): two real leading classes can be independent while the angular classes below match. It pays any short angular menu after the original exposure, any one true non-pure lower line whose depressed score is a pure cube plus a constant, and any one true origin-passing lower line. It does not force these incidences in all short-switched-class fans.

## 1. Uniform subpower count of directions in a specified angular class

Write \(Q(a,b)=a^2+ab+b^2\). For an ordered integer direction \((a,b)\) with \(\gcd(a,b)=1\), \(ab\ne0\), set
\[
                         \mathfrak a(a,b)=\operatorname{sf}\bigl(abQ(a,b)\bigr)
\]
(the signed squarefree class). Uniformly in each supplied \(\mathfrak a\ne0\), the number of such directions of height at most \(H\ge2\) is \(O_\epsilon(H^\epsilon)\).

Indeed put \(r=a/b\), \(d=\mathfrak a(a,b)\). If \(abQ=d w^2\), then
\[
          r^3+r^2+r=d(w/b^2)^2,\qquad y=d w/b^2.
\]
Thus each direction yields a rational point of \(y^2=d(r^3+r^2+r)\). Conversely \(r\) determines a primitive direction up to the two simultaneous signs. The associated integral elliptic model (with \(X=d r,Y=d y\)) is
\[
                  E_d:\quad Y^2=X^3+dX^2+d^2X,
\]
a quadratic twist of \(E_1\), with good reduction off \(6d\) and full \(2\)-torsion over the *fixed* Eisenstein field \(K=\mathbb Q(\sqrt{-3})\). Thus
\[
    \operatorname{rank} E_d(\mathbb Q)\ll 1+\omega(d).
\]
Explicitly the Kummer map for multiplication by two over \(K\) embeds its cokernel into \((K^\times/K^{\times2})^2\); off primes over \(6d\) the good reduction, finite étale map implies that both classes are unramified. The fixed Eisenstein ring has class number one, and its \(S\)-unit classes have dimension \(O(1+|S|)\). This yields the rank bound by taking the cardinality of the cokernel, exactly as in the [fixed-field cubic twist argument](support-b10-dependent-cubic-directions.md#1-an-unconditional-subpower-menu-of-primitive-directions-for-a-fixed-cube-class). No changing quadratic class group is used.

For uniform separation, use the isomorphism to **the one fixed** \(E_1\) over \(\mathbb Q(\sqrt d)\); its invariant \(x\)-coordinate is \(r\). Its absolute canonical height differs from \(\frac12 h(r)\) by an absolute constant (the standard fixed duplication-map height comparison, valid over algebraic points). Conversely for any finite rational \(r=p/q\ne0\) in lowest terms on this twist, \(d=\operatorname{sf}(p q Q(p,q))\) and
\[
                        |d|\le 3\max(|p|,|q|)^4.
\]
It follows that the minimum nonzero canonical height in the rational-point lattice is \(\gg \log(2|d|)\), handling finitely many small \(d\)'s by the positive minimum of each fixed Mordell–Weil lattice. The \(r=0\) and infinite points are torsion; the full torsion factor is uniformly bounded (alternatively use Northcott after mapping to the fixed \(E_1\), since all images have algebraic degree at most two and bounded height). The candidate points have \(\hat h\ll\log H\). The same ball packing and primorial estimate as in the cited cubic twist argument, with \(s=\log(2|d|)\le4\log(2H)+O(1)\), give \(H^{o(1)}\) points uniformly. This uses a fixed comparison curve, so does not require an unproved uniform Lang lower bound across general elliptic twists.

## 2. Which exact physical curvature supplies the class

Given two different true rows in a specified lower column, their actual primitive direction and any actual origin define the full line
\[
                       x=u+a t,\qquad y=v+b t.
\]
For \(a\ne b\) set \(L=a-b\), \(A=a^3-b^3=LQ\), \(K=bu-av\). The score of this line for \(f(X)=X^3+\kappa X\) has leading coefficient \(A\). Let \(B\) be its exact linear coefficient **after depressing the score as a cubic in \(t\)**. Expansion gives
\[
        B= \kappa L-\frac{3abK^2}{A},\qquad
        J:=\kappa-B/L=\frac{3abK^2}{L^2Q}.
\]
For example the unfactored part of the linear correction is
\((a u^2-bv^2)(a^3-b^3)-(a^2u-b^2v)^2=-ab(bu-av)^2\).
These formulas are invariant under shifting the parameter origin; simultaneous direction reversal reverses \(A,L,B\) and leaves \(J\) unchanged.

If \(K\ne0\) the squareclass of \(J/3\) is precisely \(\mathfrak a(a,b)\). Thus equality of this angular class between the two true lower lines, or any specified short set of ratios of their squareclasses, gives an exposed menu. No knowledge of the actual top or shared hub is needed to compute it from the other entire lower block. In particular \(B=0\) with fixed nonzero \(\kappa\) puts the target in the one known angular class \([\kappa/3]\), whether or not the two leading cube classes are dependent. This includes the genuine non-pure cyclic cover where the line score becomes \(A(t+c)^3+c'\). Primitive directions can also be decoded when the literal class of \(-ab\) and the class of the Eisenstein norm \(Q(a,b)\) are jointly supplied. The squareclass of \(-ab\) alone does not determine it.

If \(K=0\), the actual line goes through the origin. This case has a different exact decoder and does **not** require supplying an angular or switched class. The rows are \((a t,b t),(a t',b t')\) with integer parameters by primitivity. If \(a=b\), use the [one constant gap deletion](support-b10-fricke-reduced-denominator.md). Otherwise \(h=L(t-t')\) is nonzero and the raw exact B10 scalar \(d_0\) satisfies
\[
 h\mid d_0,\qquad \frac{d_0}{h}-\kappa=Q(a,b)(t^2+tt'+t'^2)>0.
\]
Thus fixed \(d_0\ne0\) gives divisor-many \(h,L\mid h\), and choices of \(Q\mid (d_0/h-\kappa)\). The quadratic \(Q=3b^2+3Lb+L^2\) fixes \(b\) at most twice, hence \(a\). Now \(t-t'=h/L\), and the displayed positive factor fixes their sum up to two signs via \(4(t^2+tt'+t'^2)=3(t+t')^2+(t-t')^2\). This pays all actual origin passing lower blocks, including the pure case \(B=0\), at each nonzero scalar, for any \(\kappa\).

## 3. Actual U-budget

Expose the third literal chord and the other entire lower block at the shared nonzero \(d_0\), at most \(E_6\) choices [as in the original B10 positive reconstruction](support-moving-ten-root-return-and-polarization-dispersion.md). For a supplied menu of \(J_0\) angular classes before revealing the target block, §1 gives \(J_0 M^{o(1)}\) primitive directions. The actual integer parameter shift divides \(d_0\) (both switched gaps are its multiples), so one has divisor-many ordered switched gaps. The [center norm and true zero-norm separate payment](support-b10-fricke-reduced-denominator.md) give \(M^{o(1)}(J_0 E_6+n^4)\) total actual B10 tuples. The parallel constant-gap and origin decoders need no menu. In the original \(U\) budget any one such private counterpart suffices for a power saving for bounded \(J_0\); with \(L_0\) distinct **qualified** counterparts the main relative term is
\[
                           M^{o(1)} (J_0/L_0)n^{-1/2-\delta/2}
\]
at \(E_8\ge n^{5+\delta}\). The additional \(n^4\) terminal term has its usual \(n^{-\delta+o(1)}/L_0\) relative cost. This is a pre-target actual menu, not an arbitrary class list defined after examining the hidden line.

[Exact regression](../experiments/check_support_b10_angular_direction_classes.js) includes a literal non-pure \(d_0=8772\) private return with directions \((1,-5),(4,-5)\) in angular class \(-105\) but independent leading cube classes \(126,189\), together with a genuinely depressed pure score and an origin-line decoder. The example is a raw ten-root regression, not a growing marked excess family.
