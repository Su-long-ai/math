# C03 checkpoint 28 — the many-colour Mellin rectangle is a nondegenerate Möbius curve away from two source-potential axes

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED exact global holonomy geometry / degeneracy classification. Scalar eighth remains OPEN.

C04 checkpoint 21 proves that every fixed pair of affine-centre colours has bounded mixed codegree, up to one constant-size parallel-parabola source cluster. C03 checkpoint 23 shows why this is not yet a global direct sum: the multiplicative-character trace permits mixed colours whenever the four edge values satisfy the full \(W_\square\) holonomy equation.

This checkpoint eliminates the colour labels from that equation and writes the **whole many-colour survival locus** directly in the natural potential plane.

Put
\[
A(q)=k(q)+\Tau(q),\qquad
B(q)=k(q)-\Tau(q).
\]
Then
\[
\boxed{
W_\square(q,r)
=
\frac94\,
\bigl(A(r)-A(q)\bigr)
\bigl(B(r)-B(q)\bigr).
}
\tag{1}
\]

Take two source records \(q_0,q_1\), one fixed target \(r\), and a second target \(s\). On the nonzero-\(W_\square\) chart, the full multiplicative-character rectangle condition
\[
W(q_0,r)W(q_1,s)
=
W(q_0,s)W(q_1,r)
\tag{2}
\]
is, away from the two source degeneracies
\[
A(q_0)=A(q_1)
\quad\text{or}\quad
B(q_0)=B(q_1),
\]
the graph of a **nondegenerate fractional-linear (Möbius) map** from \(A(s)\) to \(B(s)\).

Thus the surviving many-colour obstruction is not an arbitrary relation among colour labels. It is a concrete \((1,1)\) curve in the natural potential plane.

## 1. Translate the first source to the origin

Because (2) depends only on potential differences, translate \(A,B\) separately and write
\[
P(q_0)=(0,0),
\qquad
P(q_1)=(a,b),
\]
\[
P(r)=(x,y),
\qquad
P(s)=(u,v).
\tag{3}
\]

The live nonzero edge conditions for the two edges ending at \(r\) are
\[
xy\ne0,
\qquad
(x-a)(y-b)\ne0.
\tag{4}
\]

The constant \(9/4\) in (1) cancels from the rectangle equation.

Equation (2) becomes
\[
xy(u-a)(v-b)
=
uv(x-a)(y-b).
\tag{5}
\]

Expanding and collecting by \(u,v\),
\[
\boxed{
(ay+bx-ab)\,uv
-a x y\,v
-b x y\,u
+abxy
=0.
}
\tag{6}
\]

This is a curve of bidegree at most \((1,1)\) in \((u,v)\).

## 2. Möbius form

Put
\[
C=ay+bx-ab.
\tag{7}
\]

Equation (6) may be written
\[
v(Cu-axy)=bxy(u-a).
\tag{8}
\]

Whenever the denominator is nonzero,
\[
\boxed{
v
=
\frac{bxy(u-a)}
{Cu-axy}.
}
\tag{9}
\]

So the second target potential lies on a fractional-linear graph.

The exceptional denominator value is already part of the projective completion of the same \((1,1)\) curve; no extra component is created.

## 3. Exact nondegeneracy determinant

The Möbius map in (9) has coefficient matrix
\[
\begin{pmatrix}
bxy & -abxy\\
C & -axy
\end{pmatrix}.
\]

Its determinant is
\[
\begin{aligned}
\Delta_{\rm Mob}
&=
-abx^2y^2+abxy\,C\\
&=
abxy(C-xy).
\end{aligned}
\]

But
\[
C-xy
=
ay+bx-ab-xy
=
-(x-a)(y-b).
\]

Hence
\[
\boxed{
\Delta_{\rm Mob}
=
-abxy(x-a)(y-b).
}
\tag{10}
\]

On the live nonzero-\(W\) chart (4), this gives the exact criterion
\[
\boxed{
\Delta_{\rm Mob}\ne0
\iff
a\ne0
\text{ and }
b\ne0.
}
\tag{11}
\]

Equivalently, the only source-pair degeneracies are
\[
\boxed{
A(q_0)=A(q_1)
\quad\text{or}\quad
B(q_0)=B(q_1).
}
\tag{12}
\]

No affine-centre colour equality appears in this degeneracy criterion.

## 4. Meaning of the two degeneracy axes

In the natural coordinates
\[
A=k+\Tau,\qquad B=k-\Tau.
\]

Up to the harmless normalization used elsewhere in C01,
\[
A
\propto
x^2+w^2
\]
is the positive/outer same-sign pair-square potential, while
\[
B
\propto
y^2+z^2
\]
is the negative/inner pair-square potential.

Thus (12) says that the only way the global \(W_\square\)-holonomy curve can lose its Möbius rank is:

- the two source records have the same outer square potential; or
- the two source records have the same inner square potential.

These are genuine vertex-potential coincidences.

C01 proves strong joint fibres after adding original row or cofactor phase, but the equality of one potential coordinate alone is not presently a subpower physical fibre. Therefore checkpoint 28 records these axes as **explicit remaining degeneracies**, not as already-paid sectors.

## 5. Relation to C04 checkpoint 21

C04 checkpoint 21 fixes two affine-centre colours
\[
c=(z,\eta),
\qquad
c'=(z',\eta')
\]
and proves bounded mixed common-target fibres.

Checkpoint 28 instead allows all four edge colours to vary and imposes only the character-survival equation (2).

The two results are complementary:

- C04: fixed colour pair \(\Rightarrow\) at most \(24\) common targets, modulo a constant source cluster;
- C03: after summing all colours coherently, every surviving second target potential lies on the single Möbius curve (6).

Therefore a fixed-power many-colour obstruction must simultaneously exploit:

1. many different affine-centre colours;
2. many physical records lying over a family of these Möbius curves;
3. or one of the source-potential axes (12).

There is no longer an unconstrained colour-pair degree of freedom.

## 6. The curve is genuinely degree one in each potential coordinate

Assume the nondegenerate branch
\[
ab\ne0.
\]

Under (4), the determinant (10) is nonzero. Therefore (6):

- cannot factor as a vertical line times a horizontal line;
- cannot be constant in \(u\);
- cannot be constant in \(v\);
- defines a bijective projective Möbius correspondence between \(u\) and \(v\).

So, after fixing
\[
(q_0,q_1,r),
\]
there is at most one target \(B\)-potential for every target \(A\)-potential, and vice versa.

This is stronger than the generic statement “a bounded-degree curve remains”.

It identifies the exact complete model to which a future character or sparse-incidence estimate must be applied.

## 7. A useful symmetric form

Without translating the first source, write
\[
A_i=A(q_i),\quad B_i=B(q_i),\quad
A_r,B_r,\quad A_s,B_s.
\]

Then (2) is
\[
\boxed{
(A_r-A_0)(B_r-B_0)
(A_s-A_1)(B_s-B_1)
=
(A_s-A_0)(B_s-B_0)
(A_r-A_1)(B_r-B_1).
}
\tag{13}
\]

Equivalently, whenever all factors are nonzero,
\[
\boxed{
\frac{A_s-A_1}{A_s-A_0}
\frac{B_s-B_1}{B_s-B_0}
=
\left[
\frac{A_r-A_1}{A_r-A_0}
\frac{B_r-B_1}{B_r-B_0}
\right]^{-1}.
}
\tag{14}
\]

Thus the surviving target set is one level set of the product of two ordinary projective cross-ratios.

This is the invariant form of the Möbius equation.

## 8. Why this does not yet close the physical trace

A natural potential point can still carry as many as
\[
O(nM^{o(1)})
\]
physical records at one scalar level before the original row/cofactor coordinate is retained.

Also, a nondegenerate Möbius curve may contain many distinct potential points.

Therefore checkpoint 28 does **not** claim a subpower physical closing fibre.

The next gain must use one of the already-proved second coordinates:

- original score row \(g\);
- cofactor phase \(\lambda_{\rm cof}\);
- paired B09 normalized-ratio code;
- or the multi-level B04 voltage.

The point is that these second coordinates now act on a one-dimensional Möbius carrier, rather than on an arbitrary two-dimensional potential cloud.

## 9. Exact successor

There are two sharp successors.

### A. Möbius + cofactor phase

Use C01's constant generic fibre
\[
(D,\Tau,k,\lambda_{\rm cof})
\Longrightarrow O(1)
\]
and its bounded row-to-phase incidence inside one potential point.

Prove a weighted \(C_4\) / TT* estimate for physical records whose potential points lie on one nondegenerate Möbius curve (6), retaining the cofactor phase before cluster collapse.

### B. Pay the source axes first

Treat separately
\[
A(q_0)=A(q_1)
\]
and
\[
B(q_0)=B(q_1).
\]

If row normalization plus the pair-square divisor structure puts these two axes at target scale, then every remaining character-surviving rectangle has genuine Möbius nondegeneracy (10).

Do not sum fixed affine-centre colour-pair estimates by triangle inequality.

## 10. Verdict

**PROVED:** the complete many-colour \(W_\square\)-character holonomy is a \((1,1)\) Möbius curve in the natural potential plane.

**UNIQUE DEGENERACIES:** equality of the two source \(A\)-potentials or equality of the two source \(B\)-potentials.

**NEXT:** combine this one-dimensional carrier with the already-proved row/cofactor second coordinate.
