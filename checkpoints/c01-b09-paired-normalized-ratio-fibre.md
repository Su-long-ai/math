# C01 checkpoint — the two B09 normalized-ratio coherent fibres have absolute joint physical fibre

**Status: PROVED paired-ratio physical fibre theorem. Scalar eighth remains OPEN.**

The one-phase B09 spectrum checkpoint identifies an exact rank-one
gap-scale obstruction.

For the first crossed cofactor phase, the coherent invariant is
\[
\frac{g}{j^2},
\]
where \(g\) is the original row score and \(j\) its chord gap.

The second switched phase has the identical structure on the crossed chord:
its coherent invariant is
\[
\frac{\rho}{\ell^2}.
\]

This checkpoint proves that the two coherent mechanisms cannot persist
simultaneously on a large generic physical family.

For four pairwise distinct roots
\[
x,y,u,v
\]
with all four relevant chord scores nonzero, fix
\[
\boxed{
r_1=\frac{P(x)-P(y)}{(x-y)^2},
\quad
r_2=\frac{P(u)-P(v)}{(u-v)^2},
}
\tag{1}
\]
\[
\boxed{
r_3=\frac{P(u)-P(x)}{(u-x)^2},
\quad
r_4=\frac{P(v)-P(y)}{(v-y)^2}.
}
\tag{2}
\]

For the depressed cubic
\[
P_\kappa(X)=X^3+\kappa X,
\]
the fibre of
\[
(x,y,u,v)\longmapsto(r_1,r_2,r_3,r_4)
\]
has absolute geometric size at most
\[
\boxed{16}
\tag{3}
\]
on the endpoint-distinct generic chart.

Thus the rank-one fibre of the first B09 phase and the rank-one fibre of
the switched phase have only constant physical intersection.

The linear families seen before generic cleanup come exactly from root
overlap or zero crossed-score lanes.

## 1. One normalized chord ratio is an Eisenstein conic

For any ordered pair \(a\ne b\), put
\[
R(a,b)
=
\frac{P_\kappa(a)-P_\kappa(b)}{(a-b)^2}.
\]

Since
\[
P_\kappa(a)-P_\kappa(b)
=
(a-b)(a^2+ab+b^2+\kappa),
\]
the equation
\[
R(a,b)=r
\]
is
\[
\boxed{
Q_r(a,b)
=
a^2+ab+b^2-r(a-b)+\kappa
=0.
}
\tag{4}
\]

Therefore the joint fibre (1)--(2) is the intersection in
\(\mathbb A^4\) of four quadrics:
\[
Q_{r_1}(x,y)=0,
\tag{5}
\]
\[
Q_{r_2}(u,v)=0,
\tag{6}
\]
\[
Q_{r_3}(u,x)=0,
\tag{7}
\]
\[
Q_{r_4}(v,y)=0.
\tag{8}
\]

It suffices to prove there is no positive-dimensional component on the
four-root-distinct chart. Bézout will then give \(2^4=16\).

## 2. Projective infinity set

Homogenize with coordinate \(T\):
\[
Q_r(a,b;T)
=
a^2+ab+b^2-r(a-b)T+\kappa T^2.
\]

At
\[
T=0,
\]
all four equations forget \(r_i\):
\[
a^2+ab+b^2=0.
\]

Let \(\zeta\) be a primitive cube root of unity over the algebraic closure.
Every nonzero solution has ratio
\[
a/b\in\{\zeta,\zeta^2\}.
\]

Normalize
\[
y=1.
\]
Write the four edge ratios at infinity as exponents
\[
(e_1,e_2,e_3,e_4)\in\{1,2\}^4
\]
for
\[
x/y,\quad u/v,\quad u/x,\quad v/y.
\]

Compatibility leaves exactly six projective infinity points:
\[
\boxed{
\begin{array}{c}
(1,1,1,1),\quad(2,2,2,2),\\
(1,1,2,2),\quad(2,2,1,1),\\
(1,2,2,1),\quad(2,1,1,2).
\end{array}
}
\tag{9}
\]

## 3. First-order rank-drop conditions at infinity

A direct Jacobian calculation of the four homogenized quadrics gives the
following necessary conditions for a formal curve branch through an
infinity point.

For the two points
\[
(1,1,1,1),\ (2,2,2,2),
\]
rank can drop only if
\[
\boxed{
r_1=r_4,\qquad r_2=r_3.
}
\tag{10}
\]

For
\[
(1,1,2,2),\ (2,2,1,1),
\]
rank can drop only if
\[
\boxed{
r_1=-r_3,\qquad r_2=-r_4.
}
\tag{11}
\]

For
\[
(1,2,2,1),\ (2,1,1,2),
\]
rank can drop only if
\[
\boxed{
r_1-r_2+r_3-r_4=0.
}
\tag{12}
\]

Outside (10)--(12), the projective intersection is already locally
zero-dimensional at infinity, so no affine curve component can close
there.

## 4. The mixed infinity branch reduces to the first two resonances

Assume (12).

Solve the first three conics formally near either mixed infinity point and
insert them into the fourth.

The first nonzero residual coefficient occurs at order \(T^2\) and is,
up to a nonzero absolute scalar,
\[
\boxed{
(r_2-r_3)(r_2+r_4).
}
\tag{13}
\]

Therefore a formal curve branch requires
\[
r_2=r_3
\quad\text{or}\quad
r_2=-r_4.
\]

Together with (12):

- if \(r_2=r_3\), then
  \[
  r_1=r_4,
  \]
  which is exactly (10);
- if \(r_2=-r_4\), then
  \[
  r_1=-r_3,
  \]
  which is exactly (11).

So every possible positive-dimensional component is already contained in
one of the two explicit resonance families (10) or (11).

## 5. First resonance family: \(r_1=r_4,\ r_2=r_3\)

Write
\[
r_1=r_4=R,
\qquad
r_2=r_3=S.
\]

Subtract equations (5) and (8):
\[
\boxed{
(x-v)(x+v+y-R)=0.
}
\tag{14}
\]

On the endpoint-distinct chart
\[
x\ne v,
\]
hence
\[
\boxed{
y=R-x-v.
}
\tag{15}
\]

Subtract equations (6) and (7):
\[
\boxed{
(x-v)(S+u+v+x)=0,
}
\tag{16}
\]
so
\[
\boxed{
u=-S-x-v.
}
\tag{17}
\]

Substitute into the remaining two conics. They become
\[
F_R(x,v)
=
x^2+xv+v^2
-3R(x+v)
+2R^2+\kappa
=0,
\tag{18}
\]
\[
F_S(x,v)
=
x^2+xv+v^2
+3S(x+v)
+2S^2+\kappa
=0.
\tag{19}
\]

Their difference is
\[
\boxed{
F_R-F_S
=
-(R+S)\bigl(-2R+2S+3x+3v\bigr).
}
\tag{20}
\]

### If \(R+S\ne0\)

Equation (20) fixes
\[
x+v.
\]
Then (18) fixes
\[
xv.
\]
So there are at most two ordered pairs \((x,v)\), hence finitely many
quadruples.

### If \(R+S=0\)

Equations (15) and (17) give
\[
u=y.
\]
This is a forbidden physical root overlap.

Therefore the first resonance family has no positive-dimensional component
on the four-root-distinct chart.

## 6. Second resonance family: \(r_1=-r_3,\ r_2=-r_4\)

Write
\[
r_1=R,\quad r_3=-R,
\qquad
r_2=S,\quad r_4=-S.
\]

Subtract equations (5) and (7):
\[
\boxed{
(y-u)(R+u+x+y)=0.
}
\tag{21}
\]

Endpoint-distinctness gives
\[
\boxed{
x=-R-u-y.
}
\tag{22}
\]

Subtract equations (6) and (8):
\[
\boxed{
(u-y)(-S+u+v+y)=0,
}
\tag{23}
\]
so
\[
\boxed{
v=S-u-y.
}
\tag{24}
\]

The remaining conics become
\[
G_R(u,y)
=
u^2+uy+y^2
+3R(u+y)
+2R^2+\kappa
=0,
\tag{25}
\]
\[
G_S(u,y)
=
u^2+uy+y^2
-3S(u+y)
+2S^2+\kappa
=0.
\tag{26}
\]

Their difference is
\[
\boxed{
G_R-G_S
=
(R+S)\bigl(2R-2S+3u+3y\bigr).
}
\tag{27}
\]

### If \(R+S\ne0\)

The sum
\[
u+y
\]
is fixed and then the product \(uy\) is fixed, so only finitely many
solutions remain.

### If \(R+S=0\)

Equations (22) and (24) give
\[
x=v,
\]
again a forbidden root overlap.

Thus the second resonance family also has no positive-dimensional component
on the live chart.

## 7. Bézout conclusion

Every possible curve component would have projective closure meeting
infinity.

Sections 3--6 show that all formal infinity branches are either
zero-dimensional or force a forbidden equality
\[
u=y
\quad\text{or}\quad
x=v.
\]

Therefore the four-quadric intersection is zero-dimensional on the generic
four-root-distinct chart.

Bézout gives
\[
\boxed{
\#\{(x,y,u,v):
(r_1,r_2,r_3,r_4)\text{ fixed}\}
\le16.
}
\tag{28}
\]

This is an algebraic-closure count. The physical first-prime root core can
only reduce it.

## 8. Connection to the two B09 phases

For the A04-switched plus transition,
\[
g=P(x)-P(y),
\qquad
h=P(u)-P(v),
\]
\[
j=x-y,
\qquad
k=u-v.
\]

The first B09 phase has coherent normalized ratios
\[
r_1=\frac g{j^2},
\qquad
r_2=\frac h{k^2}.
\]

For the switched chord pairing,
\[
\rho=P(u)-P(x),
\qquad
\rho+\delta=P(v)-P(y),
\]
\[
\ell=u-x,
\qquad
\ell'=v-y,
\]
the second phase is
\[
\boxed{
\mu_+
=
\frac{(\rho+\delta)\ell^2-\rho(\ell')^2}
{\rho\,\ell\,\ell'}.
}
\tag{29}
\]

Its coherent ratios are
\[
r_3=\frac{\rho}{\ell^2},
\qquad
r_4=\frac{\rho+\delta}{(\ell')^2}.
\]

Equation (28) therefore says:

> the rank-one gap-scale fibre left invisible by the first phase and the
> rank-one crossed-gap fibre left invisible by the second phase have only
> constant physical intersection.

This is exactly the physical rigidity missing from the one-phase spectrum
audit.

## 9. Scope

The theorem uses the generic B09 chart:

- four roots pairwise distinct;
- all four chord gaps nonzero;
- all four corresponding score values nonzero.

The large fibres found before these deletions lie on:

- \(u=y\) or \(x=v\) root-overlap components;
- zero crossed-score components.

Those are already separated/paid in the current B09/A05 architecture.

## 10. Successor

This theorem is a **joint coherent-fibre** statement, not yet a global
paired-operator norm.

The next operator target is now precise:

1. decompose the first B09 phase by its normalized ratio
   \(r_1=g/j^2\);
2. on each coherent block, retain the second phase's normalized ratio
   \(r_3=\rho/\ell^2\);
3. use the constant joint fibre (28) to prevent simultaneous rank-one
   replication before summing the paired Bessel norm.

A successful Schur/TT* implementation should recover the factor \(p-1\)
lost in the one-phase operator, leaving only the expected \(\sqrt p\)
complete-field scale.

No global STATUS.md or HANDOFF.md edit is made.
