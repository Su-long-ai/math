# C02 checkpoint 40 — all B04 multiplier-norm lanes are absolute finite fibres

**Issue:** #23  
**Branch:** research/c02-projected-fiber-energy  
**Status:** PROVED. This supersedes the exceptional-locus caveat in checkpoint 39. Scalar eighth remains open.

Checkpoint 39 reduced a fixed multiplier norm to a bounded-degree
elimination problem and left a possible exceptional parameter locus.

There is in fact **no positive-dimensional exceptional norm family** on the
live B04 chart.

The clean proof uses Hadamard coordinates on the four physical roots.
For fixed
\[
(h,t,\Omega)
\]
and any prescribed multiplier product
\[
P_{\rm mult}=P_0,
\]
the live physical edge fibre has absolute size
\[
\boxed{O(1)}
\]
uniformly over every field of characteristic different from \(2,3\).
A crude bound is \(36\) physical four-root edges.

Consequently the generic norm lanes
\[
P_1=P_2,\qquad P_1P_3=1
\]
from the inert-prime cube-twist trichotomy are now fully constant-fibre once
the comparison edge fixes the target norm.

No residual broad direction family survives in these norm lanes.

## 1. Hadamard coordinates

For one B04 edge
\[
e=(D,C,A,B)
\]
write
\[
\boxed{
h=A-B-C+D,
}
\tag{1}
\]
\[
\boxed{
u=A+B-C-D,
}
\tag{2}
\]
\[
\boxed{
v=A-B+C-D,
}
\tag{3}
\]
\[
\boxed{
w=A+B+C+D.
}
\tag{4}
\]

The inverse transform is
\[
A=\frac{w+h+u+v}{4},
\]
\[
B=\frac{w-h+u-v}{4},
\]
\[
C=\frac{w-h-u+v}{4},
\]
\[
D=\frac{w+h-u-v}{4}.
\tag{5}
\]

Let
\[
j=A-B,\qquad r=C-D.
\]
Then
\[
\boxed{
j=\frac{v+h}{2},
\qquad
r=\frac{v-h}{2}.
}
\tag{6}
\]

The live nonzero-gap/nonreflection chart is
\[
\boxed{
h\ne0,\quad v\ne h,\quad v\ne-h,\quad v\ne0.
}
\tag{7}
\]

The B04 shape coordinates become
\[
\boxed{
\alpha=\frac{v+h}{v-h},
\qquad
L=\frac{u-h}{v-h}.
}
\tag{8}
\]

Thus the multiplier shape is independent of the total translation coordinate
\(w\).

## 2. Exact level and cofactor determinant in Hadamard coordinates

For the depressed cubic
\[
P_\kappa(X)=X^3+\kappa X,
\]
the exact edge level
\[
t=P_\kappa(A)-P_\kappa(B)-P_\kappa(C)+P_\kappa(D)
\]
is
\[
\boxed{
16t
=
h^3+16\kappa h
+3hu^2+3hv^2+3hw^2
+6uvw.
}
\tag{9}
\]

The cofactor determinant
\[
\Omega=jq'-rq
\]
is
\[
\boxed{
16\Omega
=
h^3+16\kappa h
+3hu^2-hv^2+3hw^2
-6uvw.
}
\tag{10}
\]

Adding and subtracting:
\[
\boxed{
4(t-\Omega)
=
v(hv+3uw),
}
\tag{11}
\]
\[
\boxed{
8(t+\Omega)
=
h(h^2+16\kappa+3u^2+v^2+3w^2).
}
\tag{12}
\]

These identities are exact and require no division.

## 3. Eliminate w: the physical invariant curve is even of degree six

Put
\[
A_0=4(t-\Omega)-hv^2.
\tag{13}
\]
Equation (11) says
\[
A_0=3uvw.
\]

Eliminating \(w^2\) from (12) gives the polynomial equation
\[
\boxed{
\begin{aligned}
F_{h,t,\Omega}(u,v)
={}&
3hu^2v^2
\bigl(h^2+16\kappa+3u^2+v^2\bigr)\\
&+h\bigl(4(t-\Omega)-hv^2\bigr)^2\\
&-24(t+\Omega)u^2v^2
=0.
\end{aligned}
}
\tag{14}
\]

Important structural facts:
\[
\boxed{
F(-u,v)=F(u,v)=F(u,-v),
}
\tag{15}
\]
and, since \(h\ne0\) and \({\rm char}\ne3\),
\[
\boxed{\deg F=6.}
\tag{16}
\]
For example the coefficient of \(u^4v^2\) is \(9h\).

Every physical edge with fixed \((h,t,\Omega)\) projects to this even sextic.

## 4. Multiplier product is one cubic in (u,v)

The B04 leading coefficient is
\[
A_2(\alpha,L)
=
3\alpha L^2+3\alpha^2L+\alpha^3-1.
\]

Using (8),
\[
A_2(\alpha,L)
=
\frac{
(u+v)^3-(u-h)^3-(v-h)^3
}{(v-h)^3}.
\tag{17}
\]

Likewise
\[
A_2(\alpha,L-1)
=
\frac{
(u+h)^3-(u-v)^3-(v-h)^3
}{(v-h)^3}.
\tag{18}
\]

Therefore
\[
P_{\rm mult}=P_0
\]
is exactly the cubic equation
\[
\boxed{
G_{P_0}(u,v)=0,
}
\tag{19}
\]
where
\[
\boxed{
\begin{aligned}
G_\rho(u,v)
={}&
(u+h)^3-(u-v)^3-(v-h)^3\\
&-\rho\bigl(
(u+v)^3-(u-h)^3-(v-h)^3
\bigr).
\end{aligned}
}
\tag{20}
\]

For reference, its expanded form is
\[
\begin{aligned}
G_\rho
={}&
3(1-\rho)u^2v
+3h(1-\rho)u^2\\
&-3(\rho+1)uv^2
+3h^2(\rho+1)u\\
&+3h(1-\rho)v^2
+3h^2(\rho-1)v\\
&+2h^3(1-\rho).
\end{aligned}
\tag{21}
\]

## 5. Irreducibility classification of the norm cubic

Scale
\[
u=hx,\qquad v=hy
\]
using \(h\ne0\).  Reducibility of the affine cubic over the algebraic
closure would force an affine linear factor.

### Nonvertical line

Assume
\[
y=mx+b.
\]
Substituting into \(h^{-3}G_\rho\), the \(x^3\) and constant coefficients
give
\[
m\bigl(m\rho+m+\rho-1\bigr)=0,
\tag{22}
\]
\[
(\rho-1)(3b^2-3b+2)=0.
\tag{23}
\]

If \(\rho\ne1\):

- \(m=0\) forces \(b=-1\) from the \(x^2\)-coefficient, contradicting
  \(3b^2-3b+2=8\ne0\);
- for \(\rho=-1\), (22) again forces \(m=0\), the same contradiction;
- otherwise
  \[
  m=\frac{1-\rho}{1+\rho}.
  \]
  The \(x^2\)-coefficient gives
  \[
  b(1+\rho)^2=2(\rho^2+1).
  \]
  Substitution into the \(x\)-coefficient forces
  \[
  \rho(\rho-1)^2(\rho+1)^2=0.
  \]
  Under the current case this leaves \(\rho=0\), which gives \(b=2\),
  again contradicting
  \[
  3b^2-3b+2=8\ne0.
  \]

Thus no nonvertical linear factor exists for \(\rho\ne1\).

### Vertical line

Put
\[
x=c.
\]
The coefficients in \(y\) include
\[
c\rho+c+\rho-1=0,
\tag{24}
\]
\[
(c^2-1)(\rho-1)=0.
\tag{25}
\]

For \(\rho\ne1\), (25) gives \(c=\pm1\).

- \(c=-1\) makes (24) equal \(-2\ne0\);
- \(c=1\) forces \(\rho=0\), but the remaining constant coefficient is
  \(8\ne0\).

Hence there is no vertical factor either.

Therefore
\[
\boxed{
\rho\ne1
\Longrightarrow
G_\rho\text{ is irreducible over }\overline K
}
\tag{26}
\]
for every field \(K\) of characteristic different from \(2,3\).

At the single exceptional norm value,
\[
\boxed{
G_1(u,v)
=
-6u(v-h)(v+h).
}
\tag{27}
\]

So the full reducibility classification is explicit.

## 6. No irreducible norm cubic can be a component of the physical sextic

Assume first
\[
\rho\ne1,-1.
\]

By (21), both mixed cubic coefficients
\[
u^2v,\qquad uv^2
\]
are nonzero.  Hence the four irreducible cubics
\[
G_\rho(u,v),\quad
G_\rho(-u,v),\quad
G_\rho(u,-v),\quad
G_\rho(-u,-v)
\]
are pairwise nonassociate.

If \(G_\rho\) divided the even polynomial \(F\), then (15) would force all
four reflected cubics to divide \(F\).  Their product has degree \(12\),
contradicting
\[
\deg F=6.
\]

Thus no common component exists for
\[
\rho\ne\pm1.
\]

### The value rho = -1

Here \(G_{-1}\) is irreducible and even in \(u\):
\[
\frac12G_{-1}
=
2h^3-3h^2v+3hu^2+3hv^2+3u^2v.
\tag{28}
\]

If it divided \(F\), evenness of \(F\) in \(v\) would force
\[
G_{-1}(u,v)G_{-1}(u,-v)
\]
to divide \(F\).  Both sides have degree six, so they would be associates.

But the product on the left has zero \(u^2v^4\)-coefficient, while from
(14)
\[
\boxed{
[u^2v^4]F=3h\ne0.
}
\tag{29}
\]
Contradiction.

Hence \(G_{-1}\) is not a component.

## 7. The split norm rho = 1 has no live component

By (27), the three candidate lines are
\[
u=0,\qquad v=h,\qquad v=-h.
\]

The latter two are precisely the zero-gap lanes:
\[
v=h\Longleftrightarrow r=0,
\]
\[
v=-h\Longleftrightarrow j=0,
\]
excluded by the live B04 chart.

For \(u=0\), equation (14) becomes
\[
\boxed{
F(0,v)
=
h\bigl(4(t-\Omega)-hv^2\bigr)^2.
}
\tag{30}
\]
This is not the zero polynomial because \(h\ne0\).

Therefore \(u=0\) is not a component either.  It meets the physical sextic
in at most two \(v^2\)-values.

Thus the split norm value \(\rho=1\) also has no positive-dimensional live
family.

## 8. Absolute fibre bound

For every prescribed
\[
P_0=\rho,
\]
the sextic \(F=0\) and cubic \(G_\rho=0\) have no common live component.

By Bézout,
\[
\boxed{
\#\{(u,v):F=G_\rho=0\}\le18
}
\tag{31}
\]
over the algebraic closure, counting multiplicity.

For one such \((u,v)\):

- if \(uv\ne0\), (11) fixes \(w\) uniquely;
- if \(u=0\), (30) applies and (12) leaves at most two \(w\)-values;
- \(v=0\) is the reflection direction and is removed.

The inverse Hadamard transform (5) then fixes the four roots.

Hence a crude uniform physical bound is
\[
\boxed{
\#\{e:
(h,t,\Omega,P_{\rm mult})\text{ fixed}\}
\le36.
}
\tag{32}
\]

Endpoint-set membership and all path/core restrictions only decrease this.

## 9. Canonical and prefix consequences

Checkpoint 38 gives the finite bridge from a physical edge to canonical
\[
(a,U)
\]
and B04 shape labels.

Equation (32) now proves the desired norm-lane local conflict with **no
exceptional parameter locus**:
\[
\boxed{
(h,t,\Omega,P_{\rm mult})
\Longrightarrow
O(1)\text{ canonical }(a,U)\text{ labels}.
}
\tag{33}
\]

Therefore:

### Generic norm equality
Fix edge 1.  Then
\[
P_2=P_1
\]
and fixed
\[
(h_2,t_2,\Omega_2)
\]
leave at most \(36\) physical edge-2 choices.

### Reciprocal norm equality
On the nonzero-product chart,
\[
P_1P_3=1
\]
is the same theorem with
\[
P_3=P_1^{-1}.
\]

So both generic norm lanes in the inert-prime twist trichotomy are fully
constant-fibre.

Checkpoint 39's exceptional set
\[
\mathcal E_{\rm norm}
\]
is therefore unnecessary on the live chart; this checkpoint supersedes
that caveat.

## 10. Remaining cube-twist branches

After (32), the cube-product prefix frontier is reduced to the split lanes
\[
P_i=S_i^2
\]
and the finite-field ratio-orbit split alternatives, plus explicit
bad-reduction cells.

Those are no longer generic norm problems.

The next highest-value calculation is to insert
\[
P=S^2
\]
into the explicit B04 formulas (22)--(24) of checkpoint 38 and classify the
resulting shape curve.  The target is to show it is exactly the already-known
identity/reflection/split-direction menu, or else prove an analogous
fixed-\((h,t,\Omega)\) absolute fibre by the same Hadamard method.

No scalar-eighth closure is claimed.
