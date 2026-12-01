# A02 — closing the determinant-zero rank-four rectangle branch

**Status: PROVED.**

This note imports the actual root-pair rectangle interface from A04 and closes
its intrinsic determinant-zero branch.  It also records a uniform fibre bound
for the mixed resultant difference.

For an outer pair
\[
U=(x,w),\qquad s=x+w,\quad p=xw,
\]
and an inner pair
\[
V=(y,z),\qquad r=y+z,\quad v=yz,
\]
the four-root resultant is
\[
R(U,V)=(x-y)(x-z)(w-y)(w-z).
\]

Take a rectangle
\[
(U_0,V_0),\ (U_0,V_1),\ (U_1,V_0),\ (U_1,V_1).
\]
Write
\[
S=s_0+s_1,\quad P=p_0+p_1,\quad
T=r_0+r_1,\quad V=v_0+v_1.
\]
A04's canonical rank-four calculation gives the intrinsic determinant
\[
\mathcal D=(2T-S)(2S-T)-4(P+V).
\tag{1}
\]

## 1. Fix three pair vertices

Fix
\[
U_0,\qquad U_1,\qquad V_0,
\]
and let the fourth pair be
\[
V_1=(y,z),\qquad r=y+z,\quad v=yz.
\]
Put
\[
C=P+v_0.
\]
Then (1) becomes
\[
\mathcal D
=
-2(r_0+r)^2+5S(r_0+r)-2S^2-4(C+v).
\tag{2}
\]

Introduce the difference
\[
d=y-z,
\qquad
v=\frac{r^2-d^2}{4}.
\]
The determinant-zero equation \(\mathcal D=0\) is therefore equivalent to
\[
d^2
=
3r^2+(4r_0-5S)r
+2r_0^2-5Sr_0+2S^2+4C.
\tag{3}
\]

Completing the square gives the exact fixed norm equation
\[
\boxed{
X^2-12d^2=N,
}
\tag{4}
\]
where
\[
X=6r+4r_0-5S
\tag{5}
\]
and
\[
\boxed{
N=S^2+20Sr_0-8r_0^2-48(P+v_0).
}
\tag{6}
\]
In fact direct expansion gives the stronger identity
\[
X^2-12d^2-N=-12\mathcal D.
\tag{7}
\]

Thus the allegedly two-dimensional determinant-zero exceptional surface
becomes, after three actual pair vertices are fixed, one binary quadratic
norm equation.

## 2. Uniform divisor-size fourth-pair fibre

All coefficients in (4) have polynomial height in \(M\), and
\[
|r|,|d|\le 2M.
\]

If \(N\ne0\), apply the repository's uniform quadratic norm estimate
(\`notes/pair-sum-norm-bands.md\`) to
\[
X^2-12d^2=N.
\]
Equivalently use \(X^2-3(2d)^2=N\) in the fixed real quadratic field
\(\mathbb Q(\sqrt3)\).  The ideal-divisor choices are divisor-size and the
norm-one units contribute only \(O(\log M)\) generators in a polynomial box.
Hence
\[
\#\{(X,d):X^2-12d^2=N,\ |X|,|d|\le M^{O(1)}\}
\ll_\eta M^\eta.
\tag{8}
\]

If \(N=0\), irrationality of \(\sqrt{12}\) forces
\[
X=d=0,
\]
so again there is at most one candidate.

Finally \(r\) is determined by (5), and
\[
y=\frac{r+d}{2},\qquad z=\frac{r-d}{2}
\]
are then determined up to the already encoded ordering/parity condition.
Therefore, uniformly in the three fixed pair vertices,
\[
\boxed{
\#\{V_1\in A^2:\mathcal D=0\}\ll_\eta M^\eta.
}
\tag{9}
\]

No scalar-level hypothesis, prime mark, or positivity estimate is needed.

## 3. Global cost of the degenerate rectangle branch

There are at most \(n^2\) choices for each of
\[
U_0,\quad U_1,\quad V_0.
\]
Summing (9),
\[
\boxed{
\#\{\text{actual root-pair rectangles with }\mathcal D=0\}
\ll_\eta M^\eta n^6.
}
\tag{10}
\]

A04 has already proved that the \(n^{4-o(1)}\) genuine marked-edge family
contains
\[
n^{8-o(1)}
\]
eight-root-distinct root-pair rectangles.  Consequently the intrinsic
determinant-zero branch occupies only
\[
n^{-2+o(1)}
\]
of that rectangle reservoir.

This closes the exceptional branch proposed after the A04 rank-four split:
the surviving rectangle reservoir may be assumed to satisfy
\[
\boxed{\mathcal D\ne0.}
\tag{11}
\]

## 4. Fixed mixed-resultant-difference fibres

There is a second useful exact bound that does **not** require
\(\mathcal D\ne0\).

For an outer pair define its monic quadratic
\[
A_i(Y)=Y^2-s_iY+p_i=(Y-x_i)(Y-w_i).
\]
Then
\[
R(U_i,(y,z))=A_i(y)A_i(z).
\tag{12}
\]

Fix again \(U_0,U_1,V_0\), and prescribe one integer value \(k\) of the
rectangle mixed resultant difference
\[
\Delta_\square R
=
R(U_0,V_0)-R(U_0,V_1)-R(U_1,V_0)+R(U_1,V_1).
\tag{13}
\]
Equation (13) is equivalent to
\[
A_0(y)A_0(z)-A_1(y)A_1(z)=L
\tag{14}
\]
for a fixed integer \(L\).

Now choose \(y\in A\).  As a polynomial in \(z\), the left side of (14) has
degree at most two.  It cannot be identically constant on an
eight-root-distinct rectangle.

Indeed, vanishing of both the \(z^2\) and \(z\) coefficients would give
\[
A_0(y)=A_1(y),
\qquad
-s_0A_0(y)+s_1A_1(y)=0.
\]
If \(s_0\ne s_1\), this forces
\[
A_0(y)=A_1(y)=0,
\]
so \(y\) is a shared endpoint of \(U_0,U_1\), forbidden by eight-root
distinctness.  If \(s_0=s_1\), then
\[
A_0(y)-A_1(y)=p_0-p_1;
\]
vanishing would make the two unordered outer pairs identical, again
incompatible with eight distinct roots.

Thus each chosen \(y\) gives at most two \(z\), and
\[
\boxed{
\#\{V_1\in A^2:\Delta_\square R=k\}\le 2n
}
\tag{15}
\]
on the genuine rectangle class.

Consequently a list of \(J\) mixed resultant differences, chosen after the
three pair vertices are exposed, has at most
\[
2Jn
\]
fourth-pair completions.  Globally such a list costs
\[
\boxed{O(Jn^7)}
\tag{16}
\]
genuine rectangles.

For subpower \(J\), this is still a full power below the
\(n^{8-o(1)}\) rectangle reservoir.

## 5. Impact and remaining nondegenerate branch

The A04 split had two proposed branches:

1. \(\mathcal D=0\), an explicit quadratic exceptional surface;
2. \(\mathcal D\ne0\), a genuine bilinear branch.

Equation (10) closes branch 1 outright on the actual root-pair reservoir.

Equation (15) also shows that branch 2 cannot hide on a fixed or subpower
menu of mixed resultant differences after three pair vertices are known.
The surviving problem is therefore a truly broad nondegenerate bilinear
distribution of
\[
\Delta_\square R.
\]

This is exactly the sort of global incidence information that the label-only
counterexample of A04 does not model.  The next step is to combine
\(\mathcal D\ne0\) with the scalar/defect parallelogram identities and the
first-prime mark, rather than returning to abstract \((t,h,q,R)\) support
graphs.


## 6. Closing A09's zero-dot-product alternative

A09's finite-field dot-product theorem applies to the same exact identity
\[
\Delta_\square R
=
(A(U_0)-A(U_1))\cdot(B(V_0)-B(V_1)).
\tag{17}
\]
For every fixed **nonzero** integer value \(\lambda\), away from the
pair-sum-degenerate branches it gives
\[
\#\{\Delta_\square R=\lambda\}
\ll n^{32/5+o(1)}.
\tag{18}
\]
Its only remaining concentration alternative was the zero-dot-product locus
\[
\Delta_\square R=0.
\tag{19}
\]

But (15) with \(k=0\) already controls that entire locus.  There are at most
\(n^6\) choices of \(U_0,U_1,V_0\), and at most \(2n\) fourth-pair
completions, so
\[
\boxed{
\#\{\text{eight-root-distinct rectangles}:\Delta_\square R=0\}
\le 2n^7.
}
\tag{20}
\]

The pair-sum-degenerate branches in A09 also cost only \(O(n^7)\).  Remove
all these \(n^{7+o(1)}\) rectangles from A04's \(n^{8-o(1)}\) reservoir.
A family of
\[
n^{8-o(1)}
\]
rectangles remains with nonzero mixed resultant difference and in the range
where (18) applies.

Dividing the surviving mass by the largest fixed nonzero fibre in (18)
forces
\[
\boxed{
\#\{\Delta_\square R\ne0\}
\ge n^{8/5-o(1)}.
}
\tag{21}
\]

Thus the A09 dichotomy is now resolved unconditionally on the actual
root-pair rectangle reservoir:

> the mixed resultant is forced to expand to at least
> \(n^{8/5-o(1)}\) distinct nonzero values.

This is the first quantitative global incidence expansion obtained by
combining A02's exact fibre classification with A04's rectangle reservoir and
A09's finite-field dot-product estimate.
