# C01 checkpoint — one existing edge determinant cuts the m=5 two-voltage path fibre generically for every depressed cubic

**Status: PROVED positive local bridge for the m=5 branch. Scalar eighth remains OPEN at exceptional-locus / operator placement.**

The preceding checkpoint proves that on a three-edge fixed-graph path the two additive all-unity coordinates
\[
(\mathcal V_1,\mathcal V_2)
\]
have generic rank two, leaving a one-dimensional local fibre.

This checkpoint proves that the missing local dimension can be supplied by an **already-retained physical colour**: the exact Type-II determinant \(\Omega\) of one designated path edge.

For every fixed rational depressed cubic
\[
P_\kappa(X)=X^3+\kappa X,
\]
there is an explicit clean three-edge common-level path component on which
\[
\boxed{
(\mathcal V_1,\mathcal V_2,\Omega_1)
}
\]
has rank three.

In fact three explicit integer graph/companion skeletons cover every rational value of \(\kappa\): the sets of parameter values where their Jacobian witnesses fail have empty common intersection.

Therefore, for every fixed cubic, the universal three-edge path family has a nonempty Zariski-open region on which
\[
\boxed{
\text{fixed }(\mathcal V_1,\mathcal V_2,\Omega_1)
\Longrightarrow
O_P(1)
\text{ algebraic path completions}.
}
\]

The m=5 local obstruction is thus retyped:

- \((V_1,V_2)\) alone: positive-dimensional fibre;
- \((V_1,V_2,\Omega_1)\): generically finite fibre;
- exceptions: one bounded-degree rank-drop locus for the already-physical determinant coordinate.

No new spectral projector is introduced.

---

## 1. Universal setup

Fix a three-edge graph skeleton
\[
D_1\to C_1=D_2\to C_2=D_3\to C_3.
\]

On edge \(i\), let the companion chord be
\[
(A_i,B_i),
\qquad
j_i=A_i-B_i,
\qquad
r_i=C_i-D_i,
\qquad
h_i=j_i-r_i.
\]

Require all three exact edge levels to equal
\[
t:
\qquad
P_\kappa(A_i)-P_\kappa(B_i)-P_\kappa(C_i)+P_\kappa(D_i)=t.
\tag{1}
\]

For fixed graph edge and fixed \(t\), the companion pair moves on a one-dimensional cubic-difference curve.  At a smooth point use \(A_i\) as local parameter; then
\[
\frac{dB_i}{dA_i}
=
\frac{3A_i^2+\kappa}{3B_i^2+\kappa}.
\tag{2}
\]

Use the actual first/second additive path coordinates
\[
\mathcal V_1
=
\sum_i
t\,\frac{r_i}{h_i},
\tag{3}
\]
\[
\mathcal V_2
=
\sum_i
t^2\,
\frac{
j_i r_i(A_i+B_i-C_i-D_i)
}{
h_i^3
}.
\tag{4}
\]

The fixed nonzero global B04 scalar normalizations have been suppressed; they do not affect rank.

For the designated first edge define the exact Type-II determinant
\[
\Omega_1
=
j_1q'_1-r_1q_1,
\tag{5}
\]
where
\[
q_1=P_\kappa[A_1,B_1],
\qquad
q'_1=P_\kappa[C_1,D_1].
\]

---

## 2. Skeleton A

Take graph skeleton
\[
-12\to-11\to5\to-1
\]
and companions
\[
(-8,-10),\qquad
(11,-6),\qquad
(-3,2).
\]

For every \(\kappa\),
\[
h_1=h_2=h_3=1,
\]
and each exact level equals
\[
\boxed{
t_A=\kappa+91.
}
\tag{6}
\]

Differentiate \((\mathcal V_1,\mathcal V_2,\Omega_1)\) along the three companion curves using (2).

The exact Jacobian determinant simplifies to
\[
\boxed{
J_A(\kappa)
=
\frac{
47589120
(\kappa+91)^3
(\kappa+346)
(\kappa+643)
}{
(\kappa+12)(\kappa+108)(\kappa+300)
}.
}
\tag{7}
\]

Thus this witness is smooth/full-rank away from
\[
\mathcal B_A
=
\{-91,-346,-643,-12,-108,-300\}.
\tag{8}
\]

The first value is the zero-level case; the denominator values are tangent-chart singularities.

---

## 3. Skeleton B

Take graph skeleton
\[
-12\to-10\to-4\to-8
\]
and companions
\[
(-6,-11),\qquad
(11,2),\qquad
(4,5).
\]

Now
\[
h_1=h_2=h_3=3,
\]
and
\[
\boxed{
t_B=3\kappa+387=3(\kappa+129).
}
\tag{9}
\]

The same exact differentiation gives
\[
\boxed{
J_B(\kappa)
=
\frac{
7344
(\kappa+129)^3
(4\kappa-46167)
(7\kappa+2266)
}{
(\kappa+12)(\kappa+75)(\kappa+363)
}.
}
\tag{10}
\]

Hence
\[
\mathcal B_B
=
\left\{
-129,\frac{46167}{4},-\frac{2266}{7},
-12,-75,-363
\right\}.
\tag{11}
\]

---

## 4. Skeleton C

Take graph skeleton
\[
6\to-12\to-11\to-8
\]
and companions
\[
(8,12),\qquad
(5,-10),\qquad
(11,-6).
\]

Here
\[
h_1=h_2=h_3=14,
\]
and
\[
\boxed{
t_C=14\kappa+728=14(\kappa+52).
}
\tag{12}
\]

The Jacobian is
\[
\boxed{
J_C(\kappa)
=
-\frac{
344250
(\kappa+52)^3
(11\kappa+2952)
(28\kappa+8397)
}{
343
(\kappa+108)(\kappa+300)(\kappa+432)
}.
}
\tag{13}
\]

Thus
\[
\mathcal B_C
=
\left\{
-52,-\frac{2952}{11},-\frac{8397}{28},
-108,-300,-432
\right\}.
\tag{14}
\]

---

## 5. The three bad sets have empty common intersection

Direct inspection gives
\[
\mathcal B_A\cap\mathcal B_B
=
\{-12\},
\]
\[
\mathcal B_A\cap\mathcal B_C
=
\{-108,-300\},
\]
while
\[
\mathcal B_B\cap\mathcal B_C
=
\varnothing.
\]

Therefore
\[
\boxed{
\mathcal B_A\cap
\mathcal B_B\cap
\mathcal B_C
=
\varnothing.
}
\tag{15}
\]

So for every rational \(\kappa\), at least one of the three explicit path skeletons is simultaneously:
- on a nonzero common exact level;
- smooth in the chosen local companion parameters;
- full rank for
  \[
  (\mathcal V_1,\mathcal V_2,\Omega_1).
  \]

This proves that for every fixed depressed cubic the corresponding Jacobian polynomial is not identically zero on the universal three-edge path space.

---

## 6. Generic finite fibre

The three-edge companion path component has dimension three.

At any point where
\[
J(\kappa)\ne0,
\]
the map
\[
\Phi:
\text{path component}
\to
\mathbb A^3,
\qquad
\Phi=(\mathcal V_1,\mathcal V_2,\Omega_1)
\]
has rank three.

Hence it is generically quasi-finite:
\[
\boxed{
\dim
\Phi^{-1}(u_1,u_2,\omega)
=
0
}
\tag{16}
\]
off one bounded-degree critical locus.

Because all defining equations have degree bounded in terms of the fixed cubic and path length, Bézout gives an absolute \(O_P(1)\) algebraic fibre on the retained open set.

After the finite B03/C06 decoder branches and polynomial-height lifting, this becomes the usual
\[
M^{o(1)}
\]
physical completion scale.

---

## 7. Why this is exactly the missing m=5 coordinate

The m=5 branch fixes the common first voltage and distinguishes arms by the second voltage.

The previous no-go showed:
\[
(V_1,V_2)
\]
leaves one local path dimension.

The present theorem shows that one exact determinant value from a designated edge cuts precisely that remaining dimension.

This is compatible with the edge-level determinant/V2 bridge:
the determinant was already known to encode one edge's second-voltage sheet.

The new content is path-level:
\[
\boxed{
\text{one retained edge determinant is enough to make the three-edge two-voltage path state locally finite}.
}
\tag{17}
\]

---

## 8. Operator meaning

The determinant \(\Omega_1\) is not a new Fourier coordinate.

It is an already-existing exact physical palette label on the hard theta.

Therefore the legitimate next operator question is narrower than before:

> can one designated edge determinant be retained as a Hilbert/deterministic coordinate while applying the existing scalar/voltage operator to the whole arm?

If yes, the m=5 one-dimensional local fibre is paid with no new projector.

If no, the exact place where the scalar trace forgets this designated edge label is the remaining placement obstruction.

The broad positive-dimensional two-voltage fibre is no longer the generic local geometry once the existing determinant palette is used correctly.

---

## 9. Exceptional locus

This checkpoint does not silently delete the rank-drop set
\[
\det d(V_1,V_2,\Omega_1)=0.
\]

For every fixed cubic it is a proper bounded-degree algebraic hypersurface in the three-edge path component.

The next structural task is either:
1. charge this exceptional locus by the B03 hypersurface-avoidance theorem / existing paid resonant lanes; or
2. use another edge position's determinant on the rank-drop component.

Because there are three path edges, the natural robust state is the finite menu
\[
\{\Omega_1,\Omega_2,\Omega_3\},
\]
not a newly invented spectral coordinate.

No global STATUS.md or HANDOFF.md edit is made.
