# Cubic ruler graphs with two or more isolated heads

**Supplied class-three cuts only.** Work at \(M\le n^{2+o(1)}\),
\(T\ge n^{5+\delta}\), \(\delta>1/12\), with the actual signed
four-score and four geometrically connected degree-nine heads. Use
the same original dyad and colour rules as
[the connected ninth-fibre checkpoint](original-connected-ninth-fibre-cubic-colours.md).
A leading ruler edge joins two heads when the common binary top
is nonzero modulo the ambient score. This note pays the missing
\(2+1+1\) or \(1+1+1+1\) connected component sizes, not disconnected
degree-nine fibres or the supply of a cut.

All ruler palettes below preserve the same \(T,R,r_H\) as in that
transfer. Recall
\[
 J\ll L(1+n^{2/9-2\delta_T-w}),\qquad
 J_1\ll L(1+n^{13/18-2\delta_T-3w/2}),\quad
 s\ge n^{1-w-o(1)},\quad s\ge n^{\delta_T-o(1)}
\]
when \(T=n^{5+\delta_T}\), \(R=n^{1+\delta_T+w+o(1)}\), \(w\ge-o(1)\).
Thus \(J^3J_1\ll s n^{-c}\) with appropriately small losses, as
checked in [the binary-ruler case](original-disconnected-binary-cubic-rulers.md#4-nonzero-square-free-triples-calibrate-a-coefficient-drift).
An affine line palette can use any affine subvector of the
specialized coefficients, which is determined by the true
selected ternary curve.

## 1. Exactly one ruler edge and a calibrated triple

Let the ruler edge connect heads \(x,y\), so the only allowed
binary repeated terms are in \(u,v\). All pure cubic weights
agree and are removed by the true score. Write the common cubic
top as
\[
 G_3(u,v)+\alpha_x yuv+\alpha_y xuv+\alpha_u xyv+\alpha_v xyu,
          \qquad G_3=d u v^2+e u^2v,\quad (d,e)\ne(0,0).
\]
Both \(\alpha_u,\alpha_v\ne0\): each of the heads \(u,v\) loses
\(G_3\) and must have an actual ninth-degree component.
Let \(G_*\) be a specified nonzero coefficient of \(G_3\).
At head \(x\) normalize by \(G_*\). Its quadratic subvector has
drifts \(\alpha_y/G_*,\alpha_u/G_*,\alpha_v/G_*\) in entries
\(uv,yv,yu\). If \(\alpha_y\ne0\), read \(\alpha_y/G_*\) as a
static label at head \(y\); the quadratic coefficient-line
palette at \(x\) then fixes both other ratios from the line
direction. If instead \(\alpha_x\ne0\), interchange \(x,y\).
One more static palette at a left head fixes the lower
diagonal \(a_v/G_*\) and \(d/G_*\) (or the corresponding
orientation if \(d=0\)): the diagonal is unchanged under a left
anchor since there is no cross repeated term. Normalize at
the chosen right head \(u\) by \(\alpha_u\), so that its actual
\(v^2\) coefficient is \((a_v+d u)/\alpha_u\).
The preceding at most \(LJ^2J_1\) classes then recover that
actual anchor, a contradiction.

## 2. The two left triples vanish

Take \(\alpha_x=\alpha_y=0\). Normalize at \(u,v\) by
\(\alpha_u,\alpha_v\) respectively. The nonzero ratio
\(\alpha_v/\alpha_u\) belongs to a palette of size \(LJ_1\)
from the quadratic line at \(x\) as before, now without trying
to determine its absolute scale. This guess is introduced
only **after** the following constant label refinements.

Write \(B_{uv}\) for the quadratic coefficient only when
needed, and \(B_{xy},B_{ux},B_{vx}\) for the coefficients with
those displayed subscripts. If \(B_{ux}/\alpha_v\ne
B_{vx}/\alpha_u\), put \(t=B_{vx}/\alpha_u\). This is readable
at \(u\) as a non-drifting coefficient, giving a palette of
size \(LJ\). At \(v\), using that palette, read
\(b=B_{ux}/\alpha_v\) and
\(I=(b_x-tB_{xy})/\alpha_v\), where \(b_x\) is the true
coefficient of the linear \(x\) term. In fact the helper
linear \(x\) coefficient minus \(t\) times its \(xy\)
coefficient is exactly \(I\), since their respective drifts
are \(B_{vx}/\alpha_v\) and \(\alpha_u/\alpha_v\).
The list rule applies using the genuinely drifting \(xy\)
coefficient. It leaves \(LJ^3\) classes \((t,b,I)\). At
\(u\) the same linear expression minus
\((\alpha_v/\alpha_u) I\) recovers
\((\alpha_v/\alpha_u)(b-t)u\). Combining the separate ratio
palette gives at most \(LJ^3J_1\) candidate anchors, enough.
The identical argument applies with \(y\) instead of \(x\).

When no contrast remains put
\[
 d_x=B_{ux}/\alpha_v=B_{vx}/\alpha_u,\qquad
 d_y=B_{uy}/\alpha_v=B_{vy}/\alpha_u,
 \quad X=x+d_y,\quad Y=y+d_x.
\]
Writing \(R(u,v)=\alpha_v u+\alpha_u v+B_{xy}\), completion
of the mixed quadratic gives the exact representative
\[
          P=XYR(u,v)+aX^2+bY^2+\ell X+hY+G(u,v) .                    \tag{1}
\]
Constants are included in the last binary polynomial.
Use a right orientation whose repeated cubic is nonzero,
say \(u\) with \(d\ne0\). If \(a\ne0\) or \(b\ne0\), a
common non-drifting own-block diagonal \(a\) or \(b\) is
read at the opposite left head in scale \(G_*\), and at
the chosen right head in scale \(\alpha_u\). Small static
palettes thus determine \(\alpha_u/G_*\); another static
palette supplies \(a_v/G_*,d/G_*\) at a left head, and
the original \(v^2\) coefficient recovers \(u\) as in §1.

Suppose \(a=b=0\) and \(\ell\ne0\). At head \(y\) normalized
by \(G_*\) the nonconstant coefficient vector is affine,
and the \(xu\) coefficient is \(Y\alpha_v/G_*\). Read the
linear \(x\) coefficient at the unique point of its line
where \(xu\) has coefficient zero. This is the formal
\(Y=0\) point, so that coefficient is \(\ell/G_*\).
At head \(u\) normalized by \(\alpha_u\),
\(d_x=B_{vx}/\alpha_u\) is statically readable. Set \(y=-d_x\)
in its actual specialized polynomial. The linear \(x\)
coefficient now reads \(\ell/\alpha_u\), independent of that
head (the \(XY\) term vanishes). Thus a line palette and
a static palette give the missing scale, and the same
diagonal anchor recovery applies. The case \(h\ne0\) uses
head \(x\) and the analogous reading of \(d_y\).
No reciprocal or determinant is taken when its indicated
nonzero coefficient is absent.

## 3. The last product chart: exact mixed character energy

The remaining form is \(P=XYR(u,v)+G(u,v)\).
At head \(x\) the simultaneous ratio of the \(yu,yv,y\)
coefficient entries is
\[
          [\alpha_v:\alpha_u:B_{xy}];
\]
all three have common multiplier \(X/G_*\). Any zero \(X\)
fixes one actual raw root and costs \(Ln\) at its \(H\).
The head \(u\) gives a single-valued \(d_x\) palette since
\(B_{vx}/\alpha_u=d_x\). Using those at most \(LJ\) guesses,
head \(x\) reads **jointly** the above projective shape
of \(R\), and all coefficients of \(G/G_*\) by setting
\(y=-d_x\). Its \(yu\) coefficient actually drifts.
The list-colour rule gives a joint palette of size \(LJ^3\),
not a product of separately refined palettes. The shifts
are fixed within that palette: it includes \(d_x\);
\(d_y\) can be read without a further palette using the
same line's coefficient ratio if needed, or fixed by
one more \(LJ\) constant-colour restriction at \(u\), where
\(B_{vy}/\alpha_u=d_y\). In the latter conservative version
use \(LJ^4\) joint shapes below (the exponent still saves).

For each such fixed profile, after removing finitely many
raw zeros and the rational line \(R=G=0\), the original
owner satisfies
\[
                XY\cdot R_0(u,v)/G_0(u,v)=\lambda_H\ne0 ,
\]
where \(R_0,G_0\) are the fixed normalized shapes and
\(\lambda_H\) may vary arbitrarily at every true score.
The discarded line costs \(Ln\) per level: \(R=0\) is a
genuine linear condition in \(u,v\) with both slopes
nonzero, leaving \(O(n)\) pairs, and the true complementary
binary score bound gives \(L\) pairs for each. If \(R=0\)
but \(G\ne0\) no owner exists; if \(G=0\) but \(R\ne0\)
then \(XY=0\) as already discarded.

Here all rational shifts and coefficients needed in the
factorization have height \(M^{O(1)}\), by the same
bounded-minor argument as in the binary-ruler note. Use
the abelian group \(\mathbb Z\times\mathbb Q^\times\) with
additive score and multiplicative nonzero second coordinate.
Let \(A_0\) count actual left pairs with image
\((g(x)+g(y),XY)\), and \(B_0\) count right pairs with image
\((g(u)+g(v),R_0/G_0)\). For the fourth (additive group)
energy of \(A_0\), drop the score: a product of four
nonzero integral linear factors after clearing the fixed
denominators has only \(L\) factorizations, so
\(\mathsf E(A_0)\ll Ln^4\).
For \(B_0\), drop the second coordinate: the resulting
faithful four-vs-four signed cubic sum count is at most \(T\).
Using Cauchy on the correlations, the joint convolution \(e\)
therefore satisfies
\[
            \sum_{H,\lambda}e(H,\lambda)^2
               \le \sqrt{\mathsf E(A_0)\mathsf E(B_0)}
               \ll L n^2\sqrt T .
\]
For arbitrary supplied \(\lambda_H\), retaining the initial
weights gives \(\sum_H r_H e(H,\lambda_H)\ll L n T^{3/4}\).
Even the conservative \(LJ^4\) shape count is safe: relative
to \(T\) the nonfloored exponent is at most
\[
            -\tfrac14-\tfrac{\delta_T}4+
                     4(2/9-2\delta_T)=\tfrac{23}{36}
                                            -\tfrac{33}{4}\delta_T<0
\]
at \(\delta_T>1/12\); the floored term is easier.
This pays the product chart without a low-complexity
\(\lambda_H\) assumption. No estimate on the energy of
an arbitrary set of rational numbers was used.

## 4. No ruler edge

All pure weights then agree and there is no repeated mixed
top coefficient. After removing the pure score part the top
is fully square-free. All four triple coefficients must
be nonzero, else the corresponding head has degree at most
six. If any lower diagonal is nonzero, use the common-ruler
subcase of
[the connected cubic checkpoint, §3](original-connected-ninth-fibre-cubic-colours.md#3-dense-rank-degeneration-of-the-top-cubic);
otherwise use
[the fully multi-affine proof](original-multiaffine-ninth-fibre-line-lift.md).
This completes the completely isolated ruler case as well.

**Scope and validation.** These are theoretical coefficient
and true global energy payments. No new computation or
numerical regression is claimed.
