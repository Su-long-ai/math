# C02 checkpoint 42 — A2=0 bad reduction is absolute finite on fixed physical colors

**Issue:** #23  
**Branch:** research/c02-projected-fiber-energy  
**Status:** PROVED. This closes the leading-multiplier degree-drop lane. Scalar eighth remains open.

After checkpoints 40--41, the only algebraic cube-product prefix issue left
on the good shape chart is the bad-reduction condition
\[
A_2=0,
\]
where the raw B04 leading-multiplier quadratic drops degree and the monic
\((S,P)\) coordinates cease to be valid.

This lane is also constant-fibre once
\[
(h,t,\Omega)
\]
is fixed.

More precisely, on the live nonzero-gap/nonidentity/nonreflection chart,
\[
\boxed{
(h,t,\Omega)\text{ fixed and }A_2=0
\Longrightarrow O(1)\text{ physical edges}.
}
\tag{1}
\]

A crude uniform bound is \(36\).

The proof again uses the Hadamard coordinates of checkpoints 40--41.

## 1. A2 in Hadamard form

Recall
\[
\alpha=\frac{v+h}{v-h},
\qquad
L=\frac{u-h}{v-h}.
\]

The raw leading coefficient is
\[
A_2
=
3\alpha L^2+3\alpha^2L+\alpha^3-1.
\]

Checkpoint 41 gives the cleared form
\[
\boxed{
A_2
=
\frac{D_3(u,v)}{(v-h)^3},
}
\tag{2}
\]
where
\[
\boxed{
D_3(u,v)
=
(u+v)^3-(u-h)^3-(v-h)^3.
}
\tag{3}
\]

Thus, away from the zero graph-gap lane
\[
v=h,
\]
the degree-drop condition is exactly
\[
\boxed{D_3(u,v)=0.}
\tag{4}
\]

Expanded:
\[
\begin{aligned}
D_3
={}&
2h^3
-3h^2u-3h^2v\\
&+3hu^2+3hv^2\\
&+3u^2v+3uv^2.
\end{aligned}
\tag{5}
\]

## 2. Absolute irreducibility of D3

Since \(h\ne0\), scale
\[
u=hx,\qquad v=hy.
\]
Up to \(h^3\),
\[
\boxed{
d(x,y)
=
3x^2y+3x^2+3xy^2-3x+3y^2-3y+2.
}
\tag{6}
\]

A reducible affine cubic over the algebraic closure must have an affine
linear factor.

### Nonvertical line

Set
\[
y=mx+b.
\]
The coefficients of
\[
d(x,mx+b)
\]
are, from highest to lowest degree,
\[
3m(m+1),
\tag{7}
\]
\[
3(2bm+b+m^2+1),
\tag{8}
\]
\[
3(b^2+2bm-m-1),
\tag{9}
\]
\[
3b^2-3b+2.
\tag{10}
\]

Equation (7) gives
\[
m=0
\quad\text{or}\quad
m=-1.
\]

If \(m=0\), equation (8) gives
\[
b=-1,
\]
but then (10) equals
\[
8\ne0.
\]

If \(m=-1\), equation (8) gives
\[
b=2,
\]
and again (10) equals
\[
8\ne0.
\]

Thus there is no nonvertical line factor.

### Vertical line

Set
\[
x=c.
\]
The coefficients in \(y\) are
\[
3(c+1),
\tag{11}
\]
\[
3(c-1)(c+1),
\tag{12}
\]
\[
3c^2-3c+2.
\tag{13}
\]

The first equation forces
\[
c=-1,
\]
but then (13) equals
\[
8\ne0.
\]

Hence no vertical line factor exists either.

Therefore, in every characteristic different from \(2,3\),
\[
\boxed{
D_3(u,v)\text{ is absolutely irreducible}.
}
\tag{14}
\]

## 3. D3 cannot be a component of the physical sextic

For fixed \((h,t,\Omega)\), the physical projection lies on the even sextic
\[
F_{h,t,\Omega}(u,v)=0
\]
from checkpoint 40:
\[
F(-u,v)=F(u,v)=F(u,-v),
\qquad
\deg F=6.
\tag{15}
\]

The cubic \(D_3\) has both mixed cubic terms
\[
3u^2v,\qquad 3uv^2
\]
and nonzero constant term
\[
2h^3.
\]
Therefore the four reflected irreducible cubics
\[
D_3(u,v),\quad
D_3(-u,v),\quad
D_3(u,-v),\quad
D_3(-u,-v)
\]
are pairwise nonassociate on \(h\ne0\).

If \(D_3\) divided the even sextic \(F\), every reflected cubic would divide
\(F\) as well.

Their product has degree
\[
12,
\]
contradicting
\[
\deg F=6.
\]

Thus
\[
\boxed{
\gcd(F,D_3)=1.
}
\tag{16}
\]

## 4. Absolute physical fibre

By Bézout,
\[
\boxed{
\#\{(u,v):F=D_3=0\}
\le6\cdot3=18.
}
\tag{17}
\]

For each such \((u,v)\), the exact equations
\[
4(t-\Omega)=v(hv+3uw),
\]
\[
8(t+\Omega)=h(h^2+16\kappa+3u^2+v^2+3w^2)
\]
leave at most two \(w\)-values; generically \(w\) is unique.

The inverse Hadamard transform then fixes the four roots.

Therefore
\[
\boxed{
\#\{e:
(h,t,\Omega)\text{ fixed},\ A_2=0\}
\le36.
}
\tag{18}
\]

## 5. Finite-field bad reduction

The proof is algebraic over any field of characteristic different from
\(2,3\).  Hence it also applies after reduction modulo every good first
prime \(p>3\).

Thus a modular degree drop
\[
A_2\equiv0\pmod p
\]
cannot support a positive-dimensional residue family at fixed reduced
\[
(h,t,\Omega).
\]

On the live first-prime scale
\[
M/p=M^{o(1)},
\]
lifting a bounded residue fibre back to physical roots costs only the
already-allowed subpower factor.

So the mod-\(p\) leading-coefficient failure is not a new broad direction
obstruction.

## 6. Remaining bad-reduction menu

The B04 shape formulas also exclude the elementary lanes:

- \(r=0\), equivalently \(v=h\): zero graph gap;
- \(j=0\), equivalently \(v=-h\): zero companion gap;
- \(h=0\): identity direction \(j=r\);
- \(v=0\): reflection direction \(j=-r\);
- non-p-unit chord gaps / denominators on the cleaned first-prime chart.

The first four are the already separated zero-gap / identity / reflection
families.

The last item is not a multiplier-shape algebraic problem; it belongs to the
existing p-unit/root-depth cleanup.

Thus, modulo those previously named sectors, there is no unclassified
B04 multiplier bad-reduction family left.

## 7. Updated cube-product prefix status

Combining checkpoints 40--42:

- prescribed norm \(P=P_0\): absolute finite;
- norm equality \(P_i=P_j\): absolute finite;
- reciprocal norm \(P_iP_j=1\): absolute finite;
- split lane \(P=S^2\): absolute finite;
- companion split root evaluation: thinner;
- leading coefficient \(A_2=0\): absolute finite;
- zero-gap / identity / reflection: already separated.

Therefore every algebraic branch of the inert-prime cube-twist trichotomy
has constant local multiplicity after the physical colors
\[
(h,t,\Omega)
\]
of the relevant edge are fixed.

The remaining work is now **combinatorial/operator aggregation** of these
constant-conflict relations on the root-private cycle/theta carrier, not
further local B04 shape algebra.

The highest-value successor is to feed these constant local-conflict
bounds back into the B03/A05 path extraction and verify that the
cube-product prefix exceptions can be avoided simultaneously with the
existing exact-turn / canonical-label colors at no power loss.

No scalar-eighth closure is claimed.
