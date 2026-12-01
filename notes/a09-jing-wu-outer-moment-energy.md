# A09 — Jing–Wu near-diagonal energy forces \(n^{3-o(1)}\) outer-moment shifts

Status: **PROVED external-theorem adaptation**.

This note applies a new 2026 algebraic-surface additive-energy theorem directly
to the outer-pair moment map that generates the colored shifts in A04/A09.
It upgrades the checkpoint-4/5 shift support from \(n^{2-o(1)}\) to
\(n^{3-o(1)}\), and shows that almost all popular colored pair-pairs may be
taken from shifts of multiplicity only \(n^{1+o(1)}\).

## 1. External input

Jing--Wu, *Near diagonal additive energy bound for points on algebraic
surfaces*, arXiv:2608.14467 (2026), Theorem 1.1:

If \(F\in\mathbb R[X,Y,Z]\) is irreducible of degree at least two and
\(X\subset Z(F)\) is finite, then
\[
E_+(X)
\ll_{\deg F,\varepsilon}
\Lambda_F(X)\,|X|^{2+\varepsilon},
\tag{1}
\]
where
\[
\Lambda_F(X)
=
\max\left(
1,\sup_{\ell\subset Z(F)\ {\rm affine\ line}}|X\cap\ell|
\right).
\tag{2}
\]

Thus line concentration is the only loss in their near-diagonal surface
energy theorem.

Source:
https://arxiv.org/abs/2608.14467

## 2. The outer-pair moment surface

For an actual outer pair
\[
U=(x,w)\in A^2,
\]
put
\[
s=x+w,\qquad
u=x^2+w^2,\qquad
T=P(x)+P(w),
\]
where
\[
P(X)=aX^3+bX^2+cX+d,\qquad a\ne0.
\]

Since
\[
x^3+w^3
=
\frac{3su-s^3}{2},
\]
the moment point
\[
\Phi(U)=(s,u,T)
\]
lies on the cubic surface
\[
\Sigma:
\quad
F(s,u,T)
=
2T+a s^3-3asu-2bu-2cs-4d
=
0.
\tag{3}
\]

The polynomial is irreducible over \(\mathbb R\), because it is primitive
and linear in \(T\) with nonzero constant coefficient \(2\).

The map \(\Phi\) is at most two-to-one on ordered pairs: \(s,u\) determine
\[
xw=\frac{s^2-u}{2},
\]
hence the unordered pair \(\{x,w\}\).

## 3. Every affine line on \(\Sigma\) has constant \(s\)

Let an affine line on \(\Sigma\) be parametrized by
\[
s=s_0+\lambda t,\qquad
u=u_0+\mu t,\qquad
T=T_0+\nu t.
\]
Substitute into (3).

The only cubic term in \(t\) is
\[
a\lambda^3t^3.
\]
The mixed term \(-3asu\) has degree at most two in \(t\), and all remaining
terms have lower degree.  Since \(a\ne0\), containment of the whole line
forces
\[
\lambda=0.
\tag{4}
\]

Therefore every affine line contained in \(\Sigma\) is one of the ruling
lines with
\[
s=s_0
\]
constant.  For fixed \(s_0\), the intersection of the surface with that
plane is the single affine line
\[
2T-(3as_0+2b)u+a s_0^3-2cs_0-4d=0.
\]

For a physical moment set
\[
X\subseteq\{\Phi(x,w):x,w\in A\},
\]
a fixed sum \(x+w=s_0\) contains at most \(n\) ordered physical pairs and
hence at most \(n\) distinct moment points.  Thus
\[
\boxed{
\Lambda_F(X)\le n.
}
\tag{5}
\]

No line-avoidance hypothesis on \(A\) is needed.

## 4. Apply Jing–Wu to the active outer vertices

Let \(\mathcal U\) be the outer vertex set actually used by the marked
root-pair graph \(G\) of A04.  Since
\[
|E(G)|=n^{4-o(1)}
\]
and every outer vertex has degree at most \(n^2\),
\[
|\mathcal U|\ge n^{2-o(1)}.
\tag{6}
\]

Let
\[
X=\Phi(\mathcal U)\subset\Sigma.
\]
Because \(\Phi\) is at most two-to-one,
\[
|X|=n^{2-o(1)}.
\tag{7}
\]

By (1), (5), and (7),
\[
\boxed{
E_+(X)
\ll n\,|X|^{2+\varepsilon}
=
n^{5+o(1)}.
}
\tag{8}
\]

Cauchy now gives
\[
|X-X|
\ge
\frac{|X|^4}{E_+(X)}
\ge
\boxed{n^{3-o(1)}}.
\tag{9}
\]

But
\[
\Phi(U_0)-\Phi(U_1)
=
(\Delta h,\Delta q,\Delta t)
\]
up to the fixed coordinate order.  Hence (9) is exactly a lower bound for
the number of physical outer shift triples:
\[
\boxed{
\#\{(\Delta t,\Delta h,\Delta q):
U_0,U_1\in\mathcal U\}
\ge n^{3-o(1)}.
}
\tag{10}
\]

This improves the \(n^{2-o(1)}\) lower bound obtained from the repository's
full-cell collision budget alone.

## 5. Popular marked pair-pairs also occupy \(n^{3-o(1)}\) shifts

Write
\[
r_X(\sigma)
=
\#\{(x_0,x_1)\in X^2:x_0-x_1=\sigma\}.
\]
Equation (8) says
\[
\sum_\sigma r_X(\sigma)^2
\le n^{5+o(1)}.
\tag{11}
\]

For any fixed \(\rho>0\), the total number of ordered moment-point pairs
whose shift has multiplicity greater than \(n^{1+\rho}\) is at most
\[
\frac{E_+(X)}{n^{1+\rho}}
\le
n^{4-\rho+o(1)}.
\tag{12}
\]

Checkpoint 4 supplies \(n^{4-o(1)}\) popular ordered outer pair-pairs,
each with \(n^{2-o(1)}\) actual marked common neighbors.  The moment map
loses only the two orientations of each physical pair, so deleting the
high-multiplicity differences from (12) leaves
\[
n^{4-o(1)}
\]
popular outer pair-pairs.

Every surviving shift is represented by at most \(n^{1+\rho}\) such moment
pair-pairs, hence these popular colored pair-pairs occupy at least
\[
n^{3-\rho-o(1)}
\]
distinct shifts.  Letting the harmless loss tend to zero,
\[
\boxed{
\text{popular colored two-path families occupy }
n^{3-o(1)}
\text{ distinct }(\Delta t,\Delta h,\Delta q).
}
\tag{13}
\]

## 6. The shifted-A03 resonance remains negligible

Checkpoint 5 proves that
\[
3a\Delta q+2b\Delta h=0
\]
holds for only
\[
M^{o(1)}n^2=n^{2+o(1)}
\]
ordered outer pair-pairs.

This is negligible against the \(n^{4-o(1)}\) popular family after the
Jing--Wu trimming.  Thus (13) may be strengthened to
\[
\boxed{
n^{3-o(1)}
\text{ distinct popular shifts with }
3a\Delta q+2b\Delta h\ne0.
}
\tag{14}
\]

For every such shift, checkpoint 4 additionally gives
\(n^{3/2-o(1)}\) exact resultant-difference values on each popular
outer pair-pair realizing it.

## 7. Strategic consequence

The residual is no longer compatible with concentration on a small set of
outer moment directions.

The active outer-pair moment set itself has near-minimal additive energy up
to the sharp \(n\)-loss coming from the physical fixed-sum ruling lines.
Therefore any next theorem should use one of:

1. the \(n^{3-o(1)}\) shift directions together with the
   \(n^{3/2-o(1)}\) resultant-difference expansion on popular marked
   common neighborhoods;
2. additional information that reduces occupancy of the fixed-sum ruling
   lines, which would immediately sharpen (8)--(10);
3. a weighted/relative variant of Jing--Wu on the popular subset.

A theorem addressing only one prescribed shift is now far below the scale
forced by the residual.
