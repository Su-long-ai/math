# C02 checkpoint — repeated nonunit B04 multiplier lane is absolute finite

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED. This closes the last simple-spectrum degeneration needed by the all-branch germ-colour route. Scalar eighth remains OPEN.

For one live B04 edge write
\[
B=\alpha-1,\qquad
Q(\mu)
=
A_2(\mu-1)^2+3A_1(\mu-1)+3B.
\]
The two nonunit infinity multipliers collide exactly when
\[
\boxed{
3A_1^2-4A_2B=0.
}
\tag{1}
\]

On the live fixed-physical-colour fibre
\[
(h,t,\Omega),
\]
this lane has absolute size
\[
\boxed{O(1)}.
\tag{2}
\]
A crude bound is \(48\) physical edges.

Thus the projective multiplier degeneracies are all paid:

- \(A_2=0\): checkpoint 42;
- zero nonunit product: checkpoint 40 with prescribed \(P_{\rm mult}=0\);
- repeated nonunit multiplier: this checkpoint;
- zero graph/companion gap, identity and reflection: existing deleted lanes.

No broad one-edge spectrum-degenerate family remains after the physical colours are retained.

---

## 1. Hadamard coordinates

Reuse checkpoints 40--42:
\[
h=A-B-C+D,
\]
\[
u=A+B-C-D,
\]
\[
v=A-B+C-D,
\]
\[
w=A+B+C+D.
\]

Then
\[
j=A-B=\frac{v+h}{2},
\qquad
r=C-D=\frac{v-h}{2},
\]
and
\[
\alpha=\frac{v+h}{v-h},
\qquad
L=\frac{u-h}{v-h}.
\]

The live chart has
\[
h\ne0,\qquad v\ne\pm h,\qquad v\ne0.
\tag{3}
\]

For fixed \((h,t,\Omega)\), every physical edge projects to the even sextic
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
\tag{4}
\]

---

## 2. Repeated-multiplier equation collapses to one even quartic

Use the cleared quantities
\[
D_3
=
(u+v)^3-(u-h)^3-(v-h)^3,
\]
\[
N_3
=
(u+h)^3-(u-v)^3-(v-h)^3,
\]
\[
\overline A_1
=
(u+v)^2-(u-h)^2-(v-h)^2.
\]

As in checkpoint 41,
\[
A_2=\frac{D_3}{(v-h)^3},
\]
\[
S=
\frac{2D_3-3(v-h)\overline A_1}{D_3},
\qquad
P=\frac{N_3}{D_3}
\]
for the monic nonunit multiplier quadratic
\[
\mu^2-S\mu+P.
\]

Repeated roots mean
\[
S^2-4P=0.
\]
Clearing denominators gives
\[
\bigl(2D_3-3(v-h)\overline A_1\bigr)^2
-4N_3D_3=0.
\]

Exact factorization is
\[
\boxed{
12(v-h)^2
\left(
-h^4-3h^2u^2-3h^2v^2+3u^2v^2
\right)=0.
}
\tag{5}
\]

The factor \(v-h=0\) is the already-deleted zero graph-gap lane. Therefore the live repeated-multiplier curve is
\[
\boxed{
Q_h(u,v)
=
h^4+3h^2u^2+3h^2v^2-3u^2v^2
=0.
}
\tag{6}
\]

---

## 3. Absolute irreducibility

Scale
\[
x=u/h,\qquad y=v/h.
\]
Since \(h\ne0\), (6) becomes
\[
\boxed{
q(x,y)
=
1+3x^2+3y^2-3x^2y^2.
}
\tag{7}
\]

Regard this as a quadratic in \(x\):
\[
3(1-y^2)x^2+(1+3y^2).
\]

A factorization over \(\overline K(y)\) would require
\[
-\frac{1+3y^2}{3(1-y^2)}
\]
to be a square in \(\overline K(y)\).

It is not: it has simple zeros at the two roots of
\[
1+3y^2
\]
and simple poles at
\[
y=\pm1
\]
in every characteristic different from \(2,3\).

Hence
\[
\boxed{
Q_h(u,v)
\text{ is absolutely irreducible}.
}
\tag{8}
\]

---

## 4. It cannot be a component of the physical sextic

Suppose
\[
Q_h\mid F_{h,t,\Omega}.
\]
Because \(\deg Q_h=4\) and \(\deg F=6\), the quotient must be quadratic.
Since both polynomials are even in \(u,v\), it is enough to write in
\[
X=u^2,\qquad Y=v^2
\]
\[
F=Q_h(AX+BY+C).
\tag{9}
\]

Now compare just two top coefficients.

From (4),
\[
[X^2Y]F=9h.
\]
From (6) and (9),
\[
[X^2Y]Q_h(AX+BY+C)=3A.
\]
Thus
\[
A=3h.
\tag{10}
\]

But
\[
[X^2]F=0,
\]
whereas
\[
[X^2]Q_h(AX+BY+C)=3Ah^2.
\]
Since \(h\ne0\),
\[
A=0,
\tag{11}
\]
contradicting (10).

Therefore
\[
\boxed{
\gcd(F_{h,t,\Omega},Q_h)=1
}
\tag{12}
\]
for every fixed physical parameter tuple.

(The sign convention for \(Q_h\) changes both displayed \(A\)-values by a
common sign only; the contradiction is invariant.)

---

## 5. Absolute physical fibre

Bézout gives
\[
\#\{(u,v):F=Q_h=0\}\le 6\cdot4=24
\tag{13}
\]
over the algebraic closure, counting multiplicity.

For one such \((u,v)\), the exact identities
\[
4(t-\Omega)=v(hv+3uw),
\]
\[
8(t+\Omega)=
h(h^2+16\kappa+3u^2+v^2+3w^2)
\]
leave at most two \(w\)-values; generically \(w\) is unique.

The inverse Hadamard transform then fixes \((A,B,C,D)\). Hence
\[
\boxed{
\#\{e:
(h,t,\Omega)\text{ fixed and }3A_1^2-4A_2B=0\}
\le48.
}
\tag{14}
\]

All root-set, row, first-prime, endpoint-disjoint and path restrictions only
decrease this fibre.

---

## 6. Consequence for branch-germ extraction

The nonunit multiplier quadratic now has a simple finite spectrum after
discarding only already-paid constant-fibre/deleted lanes.

Therefore a path extraction may safely work on the chart where each edge has
three distinct finite projective infinity branches:
\[
1,\mu_+,\mu_-.
\]

The next checkpoint upgrades C08's unit-branch six-jet local colour to every
one of the other \(26\) branch words of the native alternating three-edge
block.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
