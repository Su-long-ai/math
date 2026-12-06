# True factor-coordinate grids and tangent windows in the original matching

Fix the original matching with conductor \(D\), score residue \(s\), and actual distinct endpoint dictionaries as in [the native matching quotient](https://github.com/Su-long-ai/math/blob/64c4642e5ed0d193cc16105c533583b1e0b3253f/notes/support-native-matching-pair-quotient-energy.md). For each actual edge set
\[
 h=x+y,\qquad Q=x^2-xy+y^2+\kappa,\qquad S=f(x)+f(y)=hQ\ne0.
\]
All weights are the original weights restricted to the stated face, and \(L=M^{o(1)}\). These are **factor-coordinate** grid conditions on the actual matching; they put no rationality hypothesis on a curve of the physical roots \((x,y)\). They supplement, not supersede, [raw AP rectangles](https://github.com/Su-long-ai/math/blob/0f4b4310441c83690e63bb37e7c5e9bd7dd08599/notes/original-local-ap-matching-energy.md) and [unequal-width raw affine lattices](https://github.com/Su-long-ai/math/blob/202c0235c202f516fce15a4b995133357326ecd5/notes/support-native-affine-lattice-matching-energy.md).

## 1. Factor polynomial shears, with nearly square-root coordinate volume

Let \(P\in\mathbb Z[u]\) have any fixed degree at most \(r\), and choose the two physical **factor** coordinates as
\[
 h=h_0+a u,\qquad Q=P(u)+b v,\qquad
 0\le u<U,\quad 0\le v<V,\qquad ab\ne0.
\]
Set \(D_*\) equal to the largest divisor of \(D\) coprime to \(ab\). For the actual squarefree conductor this just drops the genuine prime factors of \(ab\). When
\[
 (r+4)!\ U^{(r+1)(r+2)/2+1}\,V^2<D_*,
 \tag{1}
\]
the exact weighted fourth energy on the chart is at most
\[
 \int_0^1\left|\sum_{e\ \mathrm{in\ chart}}w_e\,e(\alpha S_e)\right|^4d\alpha
                 \ll L\Bigl(\sum_{e\ \mathrm{in\ chart}}|w_e|^2\Bigr)^2 .
 \tag{2}
\]
As always the same estimate holds for the original integer carries \((S_e-s_0)/D\). For independently chosen factor arithmetic progressions (\(r=0\)), (1) is \(24(UV)^2<D_*\), with virtually **square-root** coordinate volume and genuinely unequal sides. A side of length one is already a bounded-degree rational projected chart, without a length threshold. The statement is useful when the raw paired roots are not close in either coordinate.

**Determinant supplier.** Use the \(r+4\) monomials
\[
              1,u,u^2,\ldots,u^{r+1},v,uv.
\]
The actual relation \((h_0+a u)(P(u)+b v)-s\equiv0\bmod D_*\) supplies a column relation whose coefficient of \(uv\) is the unit \(ab\) modulo \(D_*\). Thus every square row determinant is divisible by \(D_*\), **also over prime powers**; the unit coefficient lets one express one column as a linear combination of the remaining columns. The sum of the \(u\) degrees is \((r+1)(r+2)/2+1\); the sum in \(v\) is only 2. The determinant bound is the left side of (1). Therefore it vanishes as an integer. Nonzero maximal minors produce a nonzero primitive polynomial
\[
                 A(u)+(B_0+B_1u)v=0
 \tag{3}
\]
of fixed degree on the same actual parameter points. Fewer than \(r+4\) rows can instead be paid directly. No shift of the physical score and no rational reconstruction from one modulus has been used.

**Rationality and real fibres.** If the coefficient of \(v\) vanishes identically, (3) is a finite set of vertical lines. If it is nonzero, the only components are vertical lines from a common factor and one rational graph in \(u\). A pure \(v\)-linear equation, an isolated factor value \(u=u_0\), and a constant-\(Q\) image are all included. With \(ab\ne0\) the displayed parameter map to \((h,Q)\) is a polynomial isomorphism over \(\mathbb Q\); its coordinate change need not be invertible over every original native prime. On the open \(h\ne0\), the subsequent map \((h,Q)\mapsto(h,hQ)\) even has inverse \(Q=S/h\), so these genuine projected components remain rational of bounded degree in \((h,S)\) (or a point). No physical edge in the stated positive tail has \(h=0\). A fixed \((h,Q)\) gives at most two ordered root lifts, since
\[
                    3(x-y)^2=4(Q-\kappa)-h^2.
\]
At constant nonzero \(S\) the original \(h\mid S\) divisor bound also suffices. The [uniform rational matching receiver](https://github.com/Su-long-ai/math/blob/24dbedc9135016ea032844ee4a8f01cd23b57eb3/notes/original-rational-matching-score-energy.md) now applies directly, using actual physical lifts and original weights. It prices a fixed \(h\) by a true quadratic lag divisor and a fixed \(Q\) by the positive Eisenstein norm. That receiver's coefficient uniformity may also be obtained from bounded-degree interpolation on the actual polynomial-height projected points. A bounded number of components costs a constant under the fourth-norm triangle inequality.

## 2. An arbitrary mixed affine factor lattice

If instead \((h,Q)=\mathbf h+A(u,v)\) with \(A\in{\rm Mat}_{2\times2}(\mathbb Z)\), \(\det A\ne0\), retain \(D_*\) coprime to \(\det A\). The six monomials of total degree at most two have separate sums 4 and 4. At each \(p\mid D_*\), the nonconstant polynomial \(hQ-s\) in the local coordinates has at least one unit coefficient, since the affine substitution is invertible and its degree-two part is a product of two independent lines. Thus \(6!(UV)^4<D_*\) forces an actual degree-at-most-two local equation. The same argument works for the largest coprime subproduct of prime powers, allowing the choice of unit column to vary by prime power and applying CRT to the resulting determinant divisibility. Lines, rational conics, conjugate line pairs, and lower-dimensional cases all satisfy (2). A smooth conic with at least one actual rational point has rational normalization over \(\mathbb Q\); conjugate components contribute only a bounded intersection of distinct conjugates for rational points. The map to \((h,S)\) has bounded degree and the inverse noted above, so there is no implicit assumption that the physical raw roots parametrize rationally. A singular \(A\) puts all projected pairs in one real factor line and needs no determinant bound.

## 3. Wide genuine score bands in a short actual ordinary-sum interval

Here \(a=b=1\). Fix \(h_0\ge1\), an actual interval \(h\in[h_0,h_0+B)\) with \(1\le B\le h_0\), and a score band \(|S-S_0|\le W\) on the same original \(D,s\) matching. If the band is nonempty, one can use the score \(S_0\) of some actual edge as its centre after increasing \(W\) by at most two. Because \(x,y>0\), \(S_0\ll_\kappa h_0^3\) in magnitude in this h-window. With \(u=h-h_0\) there is the exact identity
\[
 Q-\frac{S_0}{h_0}+\frac{S_0u}{h_0^2}
        =\frac{S_0u^2}{h_0^2(h_0+u)}+\frac{S-S_0}{h_0+u}.
 \tag{4}
\]
Round each of \(S_0/h_0,\ -S_0/h_0^2\) to an integer and put the leftover into \(v\). The integer \(v\) ranges over an interval of length \(O_\kappa(1+B^2+W/h_0)\); translating it by its lower endpoint only alters \(P\)'s constant. This is a **real** degree-one factor shear, not an arbitrary modular assignment. By (1) with \(r=1\) it is enough that
\[
             B^2(1+B^2+W/h_0)<c_\kappa\sqrt D
 \tag{5}
\]
for a sufficiently small fixed \(c_\kappa>0\). In particular \(B\le c'_\kappa D^{1/8}\), \(W\le c'_\kappa h_0\sqrt D/B^2\) suffice, with absolute constants for a fixed cubic (small bounded D can be handled directly, or omitted). For \(B=1\) the fixed ordinary-sum chart is already paid with no score-band limit. The width is a true **integer score** width; the carry interval width is \(O(1+W/D)\), which may still be a large power of \(n\) at critical raw height. This is not an additional conditioning on a selected lag or modulus.

**Stock and remaining gap.** In a real \(D,s\) matching these results pay any single chart or subpower family of supplied charts even if the chart is chosen from the actual data. For many charts of the same class, the [cross-box lag estimate](https://github.com/Su-long-ai/math/blob/202c0235c202f516fce15a4b995133357326ecd5/notes/support-native-affine-lattice-matching-energy.md#4-a-separate-cross-box-receipt-using-exact-score-intervals) still needs control of the different-box score-difference overlaps; cutting by disjoint ordinary-sum intervals does not make those differences disjoint. The original exterior D stays outside the fourth-moment sum. No cover, cancellation, or main E8 proof is asserted.

[Exact regression](../experiments/check_support_factor_lattice_matching_energy.js) verifies 5,960 determinants of actual matched factor coordinates (5,260 nonzero over the integers), 6,320 literal shear identities up to degree three, 7,973 exact tangent identities, 1,580 physical lift checks and 158 additional prime-power product-grid determinants. The prime-power table is a ring-algebra check, not a newly supplied growing native conductor.
