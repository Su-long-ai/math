# The two physical product–score projections cannot both collapse

This is an exact geometric supplement to the [joint native helper envelopes](support-native-whole-helper-algebraic-envelope.md) and their [degree-four](support-quartic-product-score-projection-torsion.md) and [degree-five](support-quintic-product-score-two-infinity.md) product-score cuts. It applies to all fixed degrees and all genera. It does **not** assert a simultaneous curve supplier on arbitrary excess, and does not move one measured old prime to another.

Let \(f(z)=z^3+\kappa z\) over an algebraically closed field of characteristic zero or \(>3\). The actual scalar level is
\[
 f(x)-f(y)-f(u)+f(v)=t .
\]
For its two actual chord matchings write
\[
 \begin{array}{llll}
 j=x-y,&k=u-v,&Z=jk,&g=f(x)-f(y),\\
 r=x-u,&s=y-v,&\widetilde Z=rs,&\widetilde g=f(x)-f(u).
 \end{array}
\]
The physical transpose is \((x,y,u,v)\mapsto(x,u,y,v)\), preserving the exact signed level. Work on the open set
\[
             Zg(g-t)\,\widetilde Z\widetilde g(\widetilde g-t)\ne0 .
\]
At the actual integer injective tail this covers the relevant private-root cases. Over a native \(p\mid t\) it is a specified real unit chart, not automatically all original residue types.

**Theorem.** If both projected pairs lie in prescribed algebraic plane curves \(C,\widetilde C\), the locus has dimension at most one on the stated open set. The statement holds even at \(t=0\), in particular at an original old native factor. Degrees alone bound the number and degrees of its curve components.

## 1. Two intrinsic places on the whole physical projected fibre

On a fibre with \(Z,g\) fixed, \(j\) is the free gap and \(k=Z/j\). The true mid-sums \(m=x+y,\ n=u+v\) satisfy
\[
 m^2=(4g/j-j^2-4\kappa)/3,\qquad
 n^2=(4(g-t)j/Z-Z^2/j^2-4\kappa)/3 .
\]
Their two squareclasses are independent by the odd pole of the first at \(j=0\) and of the second at \(j=\infty\), with exchanged even orders for the other member. Thus this whole physical fibre is a geometrically integral one-dimensional open curve, not a disjoint choice of individual formal root branches.

At a place \(j=\infty\) over an algebraic closure of the constant field of the fibre, put \(c^2=-1/3\), \(\nu^2=4(g-t)/(3Z)\). The two possible sign choices have
\[
 m=cj+O(j^{-1}),\qquad n=\nu j^{1/2}+O(j^{-1/2}).
\]
The fractional orders are formal on the normalization; equivalently use a parameter \(j^{-1/2}\) on a ramified branch. Put \(a=(c+1)/2,\ b=(c-1)/2\), so \(a+b=c,\ ab=-1/3,\ a^3=b^3\ne0\). Using the actual cross pairing,
\[
\begin{aligned}
 \widetilde Z
   &=(x-u)(y-v)
     =ab j^2-\tfrac12 c\nu j^{3/2}+O(j),\\
 \widetilde g
   &= f(x)-f(u)=a^3j^3+O(j^{3/2}).
\end{aligned}
\]
Here \(x=aj+O(j^{-1})\), \(y=bj+O(j^{-1})\), while each of \(u,v\) has size \(j^{1/2}\); in particular there is no order \(j^{5/2}\) term in \(\widetilde g\). Therefore, with the literal rational function on the **crossed projected plane**,
\[
 {\cal J}(\widetilde Z,\widetilde g)
   =\frac{(\widetilde g^2-\widetilde Z^3)^4}{\widetilde Z^{11}},
 \qquad
 \lim_{j=\infty}{\cal J}=-27\left(\frac{g-t}{Z}\right)^2.       \tag{1}
\]
Indeed \(a^6=(ab)^3\) so the order-six terms cancel, and the next term of the difference is \(c\nu\,j^{11/2}/6\). This coefficient is nonzero on the stated open set. Its fourth power divided by \((ab)^{11}\) yields the indicated \(-27\) independently of the two signs. There is also the exact limiting value
\[
                     \lim_{j=0}{\cal J}=-27(g/Z)^2 .           \tag{2}
\]
To get it swap the two original chords, so \(j\leftrightarrow k\), \(t\mapsto-t\), \(g\mapsto g-t\). The crossed \(\widetilde Z\) stays fixed and \(\widetilde g\) negates; hence \({\cal J}\) is unchanged. Neither step assumes a particular genus on either projected curve.

## 2. Why two curve projections force a contradiction

If an irreducible component of the claimed locus had dimension at least two, the first projection has image dimension exactly one since its fibres have dimension one. The whole generic fibre over the first image curve must be present by irreducibility and dimension. The crossed projection of this generic fibre is nonconstant, already by the leading term of \(\widetilde Z\) in the above expansion, so it dominates a component of the fixed crossed image curve. At places \(j=\infty\) and \(j=0\) the image is at a place of \(\widetilde Z=\infty\) on its normalization. A rational function on that fixed crossed curve has only finitely many possible finite values at those places, all constants in the algebraically closed base field. Thus (1), (2) force \((g-t)/Z\) and \(g/Z\) both constant along the first image (their squares are constant; char \(\ne2\)). If \(t\ne0\), this fixes \(Z\) and \(g\), contradicting the curve image.

If \(t=0\), the same conclusion in the reversed argument obtained by the involutive physical transpose says \(\widetilde g/\widetilde Z\) is constant along the fixed crossed curve. But on the generic original fibre this ratio has a pole at \(j=\infty\), with nonzero leading term proportional to \(j\); contradiction also in this case. This proof is over the actual indicated field, with no need to infer that a particular nonzero arithmetic coefficient survives modulo \(p\).

## 3. Exact integer and native raw prices; the missing supply

For two bounded-degree curves at a fixed actual nonzero \(t\), the open true raw set just proved is a finite bounded-degree union of curves and points. A nonconstant physical coordinate on each curve gives \(O_d(n)\) actual tuples in the original \(n\)-element palette, or \(O_d(p)\) native residue tuples over \(\mathbb F_p\). These are uniform bounds by Bézout and the dimension conclusion. They remain true if the degree changes or a curve becomes geometrically reducible modulo an actual old factor: primitive integral equations remain nonzero polynomials after reduction at every prime.

Consequently any subpower per-true-level menu of both such supplied actual curve labels, imposed on the **same original row**, gives a scalar total \(L n^5\) on the indicator law or on the freshly regenerated comparable dyad of the original optimizer, by fixing the other four-root row. On old weighted \(D\mid t\) stock, if both projected constraints genuinely hold on the same medium product \(R\mid D\), the elementary CRT count gives \(O_d(1)^{\omega(R)}R\) possible full raw types and the original raw-atom bound \(R^{-1-\sigma}\) pays the prescribed menu on that same weighted measure.

As a conditional symmetry diagnostic, on a row law invariant under physical transpose from identical unary masks, let \(B\) be those rows whose first projection belongs to a single prescribed subpower menu of such curves (per level/factor as required). Apply the actual two-projection receiver to \(B\cap B^\top\). When that intersection is power-small on the original law by one of the preceding prices, \(\Pr(B)\le(1+\Pr(B\cap B^\top))/2\). Thus a near-full one-orientation curve concentration cannot be combined with this actual symmetry. A positive submass alone, however, does not imply overlap with its transpose, and a color-screened signed chart may not be invariant. No simultaneous projection collapse has been forced from arbitrary excess; the main theorem remains open.

[Finite regression](../experiments/check_support_two_matchings_projection_collapse.js) verifies the exact symbolic coefficient −27 and 326 actual finite-field raw receiver records in the two ordinary matchings, including 72 at the native equation t=0. These checks are not an asymptotic supplier of both curves.
