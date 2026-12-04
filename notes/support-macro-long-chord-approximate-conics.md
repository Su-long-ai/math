# A \(3/5\) approximate-determinant bound for a macroscopic long-chord score interval

Let \(f(X)=X^3+\kappa X\) be a fixed integral depressed cubic
(the same bound holds after the usual fixed affine changes), and
fix positive constants \(c_0,C_0\). Consider actual integer ordered
chords \(x,y\in[c_0M,C_0M]\) with \(|x-y|\ge c_0M\).
Uniformly in a real score-window centre \(b\) and \(1\le V\le M\),
the number satisfying
\[
                     |f(x)-f(y)-b|\le V
\]
is at most
\[
       O_{f,c_0,C_0,\epsilon}\!\left(
           M^\epsilon \min\{1+V,\ \max(M^{8/15},\,M^{1/2}V^{1/10})\}
                               \right).                 \tag{A}
\]
The new geometric term improves the elementary \(M^{2/3}\) on long
macro chords at \(V=M\). The minimum's first entry is the
ordinary exact cubic-difference divisor count. This is a
localized scalar/arithmetic bound, not a global eighth proof.

## 1. A degree-two approximate determinant for the actual integer points

Discard empty windows. The actual length assumption makes
\(|b|\asymp M^3\), and the positive branch has unique graph
\(y=F(x)\) where \(f(x)-f(F(x))=b\).
For those x's above the relevant interval the graph may be
extended to a slightly larger positive macro chart. Uniformly
on that chart, \(|F^{(j)}(x)|\ll_j M^{1-j}\) and
\(|F''(x)|\gg M^{-1}\) with fixed sign. For the pure cubic the
second derivative is \(-2b x/F(x)^5\); the fixed linear term
does not change this uniform lower for large \(M\).
The actual score condition is contained in a vertical tube
\(|y-F(x)|\ll V/M^2\).

Let \(\gamma=3-\log_M V\in[2,3]\).
Partition the x-range into intervals of integer-scale length
\(L_x\le M^{1-\lambda}\), where \(\lambda\) is any sufficiently
small fixed enlargement of
\(\max(8/15,(8-\gamma)/10)\). In particular \(\lambda>1/2\)
and we may take \(\lambda<2/3\).
After division of x,y by \(M\), the points on one interval have
local coordinates \(X-X_0=O(M^{-\lambda})\) and
\(w=(f(x)-f(y)-b)/M^3=O(M^{-\gamma})\). The normalized graph
\(Y\) is a uniformly analytic function of these two small
coordinates on a fixed-radius complex chart: the scaled
derivative in \(Y\) is a nonzero unit up to fixed constants.
One may instead use a bounded-order uniform multivariate
Taylor formula.

Use the six integer monomials \(1,x,y,x^2,xy,y^2\).
On dividing each column by its natural power of \(M\), the
product of the removed factors is \(M^8\).
Taylor expansion of the normalized columns shows that all
nonzero terms in their six-row determinant use six **distinct**
local monomials \((X-X_0)^i w^j\): terms with repeated columns
of local monomials vanish. The smallest weight sum of six
distinct monomials of weights \(i\lambda+j\gamma\) is
\[
                 10\lambda+\min(5\lambda,\gamma)>8 .
\]
Indeed \(\gamma\ge3\lambda\); the first five powers
\(1,(X-X_0),\ldots,(X-X_0)^4\) and either the fifth power
or \(w\) give this minimum (reorder them if needed).
Finite Taylor truncation with error of arbitrarily large
bounded order absorbs the omitted terms. The original
determinant is therefore an integer of absolute value
less than one. Every such determinant vanishes and the
whole interval's actual point set lies on one nonzero
integer polynomial of degree at most two. Its coefficients
can be chosen of size \(M^{O(1)}\) by minors of the integer
evaluation matrix; no uniform coefficient of the real
score centre is needed. This is the approximate determinant
principle of
[Heath-Brown's near-curve method](https://arxiv.org/abs/0806.4330),
with the small six-column bound above kept explicit.

## 2. Each auxiliary conic costs only \(M^\epsilon\)

A vertical line has \(O(1)\) points. On any other real line
the mismatch with \(F\) has second derivative of fixed sign
and absolute size \(\gg1/M\). Its set within \(O(V/M^2)\)
consists of boundedly many intervals of length
\(O(\sqrt{V/M})=O(1)\), by second finite differences.
This pays line factors. If the conic's homogeneous
quadratic part has rank two, translate formally to its
rational centre and clear fixed polynomial-height denominators.
If the resulting quadratic norm has nonzero right-hand side,
uniform quadratic ideal/norm divisor and unit packing gives
\(M^\epsilon\) points (as in
[the exact integer matching product proof](upstream-linear-defect-and-one-exact-matching-product.md)).
The zero right-hand side is just real line factors or a point.
Thus only a genuine rank-one quadratic part needs a new argument.

Write the rank-one part as \(a(r x+s y)^2\) with primitive
integers \(r,s\), and integer \(a\ne0\). For integrality of
\(a\), evaluate the homogeneous part at an integer vector with
\(r x+s y=1\). Complete \(u=r x+s y\) to a unimodular integral
coordinate system \((u,v)\). After primitive normalization
the whole auxiliary conic is
\[
                     a u^2+b_1 u+c_1 v+d_1=0 .
\]
Here \(c_1\ne0\) unless there are again merely line components.
The congruence \(a u^2+b_1 u+d_1=0\bmod |c_1|\) is a union
of \(M^\epsilon\) classes, each of spacing at least
\(\sqrt{|c_1|}\). To see this, for a prime power \(\ell^e\)
of \(c_1\), if \(a\) is a unit, complete the square; the roots
of a square congruence are covered by at most two residue
classes of modulus \(\ell^{\lceil e/2\rceil}\) (at most four
at 2). In the even-prime case use
\((2au+b_1)^2\equiv b_1^2-4a d_1\bmod 2^{e+2}\) and divide
the resulting classes in \(2au+b_1\) by 2. For a nonunit
\(a\), either \(b_1\) is a unit and there is at most one simple
lift, or primitiveness ensures \(d_1\) is a unit and there
are no roots. Combine by CRT and the divisor bound.

In the real parametrization set \(u=\sqrt{|c_1/a|}\,z\);
these progressions have z-spacing at least one.
The inverse unimodular change gives quadratic functions
\(X(z),Y(z)\) of z for the original **unscaled** x,y. Their
quadratic coefficients are exactly \(\pm(s,-r)\), with
one common sign. Restrict z to where \(X(z)\) belongs to the
one x-interval, both endpoints are in the macro chart and
the original score inequality holds. This is a union of
\(O(1)\) intervals, since the defining real inequalities
are polynomial of bounded degree. On a component of length
\(H\ge1\), the quadratic \(X\) ranges in an interval of length
\(L_x\), so \(\sup|X'|\ll L_x/H\).
If \(s\ne0\), the fourth derivative of \(F(X(z))\) is
\[
 F^{(4)}(X)X'^4+6F^{(3)}(X)X'^2X''
                         +3F''(X)(X'')^2.
\]
Since \(L_x<M^{1/2-\eta}\) for some fixed \(\eta>0\),
the first two terms are \(o(s^2/M)\), and the last has
fixed sign and absolute size \(\gg s^2/M\).
Meanwhile \(Y\) is quadratic, and the mismatch
\(Y(z)-F(X(z))\) is \(O(V/M^2)\) on the whole component.
The fourth finite difference with equal subintervals gives
\(H^4s^2\ll V/M\le1\).
If \(s=0\), then \(|r|=1\), and the second derivative of
\(Y(z)-F(X(z))\) has absolute value \(\gg1\), since
\(X\) is linear and \((X')^2/M=o(1)\). The same conclusion
\(H=O(1)\) follows from its second finite difference.
Thus every component, including those of length below one,
contains only \(O(1)\) points from each of the surviving
progressions. This pays the parasitic **parabolic** conics
without treating them as nonsplit Pell equations.

Taking the \(O(M^\lambda)\) original intervals proves the
geometric term in (A). Separately any exact nonzero integer
score has \(M^\epsilon\) cubic-difference lifts, and there
are \(O(1+V)\) integer scores in the window. The long root
condition precludes zero score in these nonempty windows.

## 3. Scope on the sparse eighth-moment source

The improvement in (A) is for the **full integer lattice**. In the
critical sparse regime \(n\asymp\sqrt M\) it is not a new improvement
over the direct original-score decoder. In fact for any one fixed
actual raw endpoint from \(A\), a score window of width \(V\ll M^2\)
contains only \(O(1)\) choices for the other endpoint if that other
endpoint lies in a positive macro range \(\asymp M\). This follows
immediately from the real derivative \(f'(x)\asymp M^2\).
Thus with either endpoint macro one has \(O(n)\) actual chords in
such an interval, without a long-gap requirement. The other endpoint
can be arbitrary in the original palette.

On a true eighth-moment score rectangle with \(t=G-I=H-J\), allow
for each one actual \(G\)-chord any interval of width \(O(M^2)\) for
\(t\), and require one endpoint of the \(I\)-chord to be macro.
Choose the source chord in at most \(n^2\) ways, then read one
actual endpoint of the \(I\)-chord and recover the other within
\(O(1)\) choices. This fixes \(t\); the opposite pair has at most
\(M^\epsilon n^2\) true lifts (one whole chord free, the other's
exact score fixed). The specified short-score sector already
costs \(M^\epsilon n^5\), also with divisor-attached marks.
The same argument applies to a predicted interval for the exact
diagonal score sum \(G+J\) or the transverse difference \(G-H\).
No approximate determinant is needed for these sparse conclusions.
When \(n\) is larger than the lattice bound in (A), one may use
the minimum of the two bounds at the level of each physical
score-window lookup. Neither a short-interval forecast nor a
macro carrier is supplied unconditionally on all excess levels.
