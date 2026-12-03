# C03 checkpoint 94 — normalize order 10 to a fourth exact additive return voltage

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED exact additive normalization of the new order-10 return coordinate. Scalar eighth remains OPEN at spectral/operator placement.

Checkpoint 93 proves that \(c_{10}\) is genuinely independent of
\[
(c_2,c_5,c_8)
\]
on the actual alternating three-edge path family, so the first-return order
can be \(m=10\).

The composition law is not arbitrary.  The order-10 cocycle can be removed
exactly.

For an all-unity path germ
\[
F(W)
=
W+\sum_{j\ge2}c_j(F)W^{-j},
\]
write
\[
C(F)=c_2(F),\qquad
F_5(F)=c_5(F),\qquad
I(F)=c_8(F),\qquad
T(F)=c_{10}(F),
\]
and let
\[
D_c=3ac-b^2
\]
be the fixed ambient-cubic invariant.

Define
\[
\boxed{
\mathcal A_{10}(F)
=
T(F)
+
D_c\left(
\frac{16}{3}I(F)
+
\frac23 C(F)F_5(F)
+
\frac49 C(F)^3
\right).
}
\tag{1}
\]

Then for every two finite all-unity physical path words,
\[
\boxed{
\mathcal A_{10}(F_2\circ F_1)
=
\mathcal A_{10}(F_1)
+
\mathcal A_{10}(F_2).
}
\tag{2}
\]

Hence
\[
\boxed{
\mathcal A_{10}(F^{-1})=-\mathcal A_{10}(F).
}
\tag{3}
\]

So order \(10\) is not merely another coordinate on the six-dimensional
three-edge shape variety.  It is an exact **additive path voltage**.

If two common-boundary arms agree through order \(9\), then they agree in
\[
c_2,c_5,c_8
\]
by checkpoint 93, so the lower-order correction in (1) cancels and
\[
\boxed{
c_{10}(F_i^{-1}F_j)
=
\mathcal A_{10}(F_j)-\mathcal A_{10}(F_i).
}
\tag{4}
\]

Thus the \(m=10\) return-Sidon branch is another exact additive-voltage
branch, not a generic higher-jet branch.

## 1. Composition laws through order 10

Write for two germs
\[
C_i=c_2(F_i),\qquad
F_i=c_5(F_i),\qquad
I_i=c_8(F_i),\qquad
T_i=c_{10}(F_i).
\]

Direct Laurent composition gives
\[
\boxed{
C_{12}=C_1+C_2,
}
\tag{5}
\]
\[
\boxed{
F_{12}=F_1+F_2-2C_1C_2,
}
\tag{6}
\]
\[
\boxed{
I_{12}
=
I_1+I_2
+
3C_1^2C_2
-
5C_1F_2
-
2F_1C_2,
}
\tag{7}
\]
and, using the universal lower passive identities from C01/C03,
\[
\boxed{
T_{12}
=
T_1+T_2
+
D_c\left(
-16C_1^2C_2
+26C_1F_2
+10F_1C_2
\right).
}
\tag{8}
\]

No edge-shape assumption enters these four composition identities beyond the
common ambient cubic.

## 2. Exact cancellation of the cocycle

Put
\[
P(C,F,I)
=
D_c\left(
\frac{16}{3}I
+
\frac23CF
+
\frac49C^3
\right).
\tag{9}
\]

Using (5)--(7), direct expansion gives
\[
\begin{aligned}
&P(C_{12},F_{12},I_{12})
-
P(C_1,F_1,I_1)
-
P(C_2,F_2,I_2)
\\
&\qquad=
D_c\left(
16C_1^2C_2
-26C_1F_2
-10F_1C_2
\right).
\end{aligned}
\tag{10}
\]

This is exactly the negative of the cocycle in (8). Therefore
\[
(T_{12}+P_{12})
=
(T_1+P_1)+(T_2+P_2),
\]
which proves (2).

The identity path has \(\mathcal A_{10}=0\), so applying (2) to
\[
F^{-1}\circ F=\mathrm{id}
\]
gives (3).

## 3. One-edge exact formula

Use the standard B04 all-unity shape coordinates
\[
B=\alpha-1,\qquad L,
\]
and
\[
K=9a^2t
\]
for one oriented exact nonzero edge level.

The exact edge recursion gives, after substitution into (1),
\[
\boxed{
\mathcal A_{10}(e)
=
-\frac{D_cK}{9B^5}\,
\mathcal P_{10}(B,L;K,D_c),
}
\tag{11}
\]
where
\[
\begin{aligned}
\mathcal P_{10}
={}&
39B^4D_c^3
-2B^4K^2
-12B^3K^2L
-6B^3K^2
\\
&-12B^2K^2L^2
-36B^2K^2L
-4B^2K^2
\\
&-36BK^2L^2
-24BK^2L
-24K^2L^2.
\end{aligned}
\tag{12}
\]

Thus the new additive edge voltage is an explicit bounded-degree rational
function of the genuine B04 shape.

No transcendental or path-dependent definition is being introduced.

## 4. Pure-cube ambient polynomial

If
\[
D_c=0,
\]
then (11) gives
\[
\boxed{
\mathcal A_{10}(e)=0
}
\tag{13}
\]
for every edge.

By additivity,
\[
\boxed{
D_c=0
\Longrightarrow
\mathcal A_{10}(\mathcal P)=0
}
\tag{14}
\]
for every finite physical path.

Moreover checkpoint 93's composition law shows \(c_{10}=0\) on the
pure-cube all-unity subgroup once the lower universal identities are
inserted.

Therefore:

- the new \(m=10\) branch is a **generic-cubic \(D_c\ne0\)** phenomenon;
- it disappears identically in the pure-cube ambient case.

This is useful separation rather than a defect.

## 5. Independence from the first three return coordinates

At the alternating three-edge fixture
\[
(B_1,L_1)=(1,1),\quad
(B_2,L_2)=(2,1),\quad
(B_3,L_3)=(3,1),
\]
with
\[
(+K,-K,+K),\qquad D_c=K=1,
\]
checkpoint 93 gives
\[
\rank d(c_2,c_5,c_8,c_{10})=4.
\]

Since \(\mathcal A_{10}\) differs from \(c_{10}\) by a polynomial in the
first three coordinates,
\[
\boxed{
\rank d(c_2,c_5,c_8,\mathcal A_{10})=4.
}
\tag{15}
\]

So \(\mathcal A_{10}\) is genuinely independent of the preceding
\[
c_2,\ c_5,\ c_8
\]
on the generic-cubic alternating path variety.

## 6. Return-Sidon interpretation

Take two common-boundary arms \(F_i,F_j\) from the fixed-order return-Sidon
theta and suppose their first difference is at order \(10\).

Then equality through order \(9\) implies
\[
c_2(F_i)=c_2(F_j),
\]
\[
c_5(F_i)=c_5(F_j),
\]
\[
c_8(F_i)=c_8(F_j).
\]

Using (3),
\[
\mathcal A_{10}(F_i^{-1}F_j)
=
\mathcal A_{10}(F_j)-\mathcal A_{10}(F_i).
\]

All correction terms in (1) cancel, so
\[
\boxed{
c_{10}(F_i^{-1}F_j)
=
\mathcal A_{10}(F_i^{-1}F_j).
}
\tag{16}
\]

Thus the Sidon colour at \(m=10\) is exactly the difference of one
additive physical path coordinate.

This is formally analogous to

- \(m=2\): first B04 voltage;
- \(m=5\): second additive voltage;
- \(m=10\): the new additive voltage \(\mathcal A_{10}\).

It differs from \(m=8\), whose natural normalized coordinate is the
noncommutative Heisenberg center.

## 7. Operator scope

Equation (2) does **not** license a new Fourier projector in
\(\mathcal A_{10}\).

At present the scalar operator has an existing additive frequency for the
first B04 voltage, but no proved existing spectral state dual to
\(\mathcal A_{10}\).

Therefore the valid conclusion is arithmetic/formal:

\[
\boxed{
m=10
\Longrightarrow
\text{exact additive return voltage already present in the physical germ}.
}
\]

The next operator question is whether this coordinate can be transferred,
with bounded multiplicity or by an existing intertwiner, to an already
retained physical additive state.  If not, it remains a deterministic
cycle/conflict colour.

## 8. Updated low-order return list

The rigorously classified first-difference orders are now:

\[
\boxed{
m<11
\Longrightarrow
m\in\{2,5,8,10\}.
}
\tag{17}
\]

with

- \(m=2\): existing multilevel additive voltage;
- \(m=5\): second additive voltage \(E\);
- \(m=8\): Heisenberg central coordinate \(Z\);
- \(m=10\): new additive voltage \(\mathcal A_{10}\).

Orders \(11+\) remain to be classified only when they feed a legal
operator/cycle step.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
