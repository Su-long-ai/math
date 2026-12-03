# C01 checkpoint — fixed (V1,V2) three-edge path fibres are positive-dimensional; V3 is the first local finite coordinate

**Status: PROVED local-dimension no-go for an m=5 path-fibre closure. Scalar eighth remains OPEN.**

The m=5 branch now has:
- exact local edge encoding of the second voltage by the existing determinant palette;
- no legal existing spectral coordinate for the path V2;
- a genuine weighted fixed-order return mass.

A remaining tempting route is to seek a direct path theorem:

> fixed common graph skeleton + fixed exact edge levels + fixed first and second path voltages
> (V1,V2)
> determine only M^{o(1)} physical arms.

That route is algebraically false already on a clean three-edge hard-level component.

For a fixed three-edge graph skeleton, each companion pair moves on one independent exact-level cubic curve. The path family is therefore three-dimensional.

At the clean p=47, t=-470=-10p witness already used for the m=5 spectral-independence theorem, the differential of (V1,V2) has rank exactly two.

Hence its generic algebraic fibre has dimension one.

By contrast the full Heisenberg jet (V1,V2,V3) has rank three on generic three-edge components, as proved in C01 commit ee36a6190204947d715b177252347510de84822e.

Therefore:

\[
\boxed{
(V_1,V_2)\text{ is not a locally finite path state;}
\qquad
(V_1,V_2,V_3)\text{ is the first generic local finite all-unity state.}
}
\]

This sharply limits the m=5 strategy:
- fixed-V2 path fibre counting cannot close it;
- exact determinant rainbow does not change that unless determinant values are fixed, not merely distinct;
- m=5 must be handled by weighted/global aggregation;
- on the subbranch where V2 is also equal, one must proceed to the m=8 Heisenberg central coordinate.

---

## 1. Three-edge fixed-skeleton domain

Fix a connected graph skeleton
\[
X_0\to X_1\to X_2\to X_3
\]
and one common exact nonzero edge level t.

On edge i, the graph chord is fixed and the companion chord (A_i,B_i) moves on the exact cubic-difference curve
\[
P(A_i)-P(B_i)
=
t+P(C_i)-P(D_i).
\tag{1}
\]

On the clean noncritical branch this is a one-dimensional irreducible curve.

The three companion curves vary independently, so the product path component has dimension
\[
\boxed{3.}
\tag{2}
\]

---

## 2. Clean first-prime witness

Use
\[
P(X)=X^3+X,
\qquad
p=47,
\qquad
t=-470=-10p,
\]
with graph skeleton
\[
-10\to-9\to-8\to-3
\]
and companion points
\[
(-5,4),\quad(-6,3),\quad(2,-2).
\]

All physical roots and their score residues are distinct, and all three exact edge levels equal t.

The previously computed directional derivatives along the three independent companion curves are the columns
\[
(dV_1,d\log\Theta,dV_2):
\]
\[
(1,7,14),\qquad
(17,30,9),\qquad
(0,14,42)
\pmod{47}.
\tag{3}
\]

Discard the quotient-holonomy row. The Jacobian of (V1,V2) is
\[
J_{12}
=
\begin{pmatrix}
1&17&0\\
14&9&42
\end{pmatrix}.
\tag{4}
\]

The minor using columns 1 and 3 is
\[
\boxed{
1\cdot42-0\cdot14
=
42
\ne0
\pmod{47}.
}
\tag{5}
\]

Therefore
\[
\boxed{
\operatorname{rank}d(V_1,V_2)=2
}
\tag{6}
\]
at a clean physical hard-level point.

---

## 3. Positive-dimensional fixed-(V1,V2) fibres

The domain has dimension three and the map has rank two at the witness.

Hence the generic fibre dimension of
\[
\Phi_{12}:
\mathcal X_1\times\mathcal X_2\times\mathcal X_3
\to
\mathbb A^2,
\qquad
\Phi_{12}=(V_1,V_2),
\]
is
\[
\boxed{
3-2=1.
}
\tag{7}
\]

Thus there is no uniform O(1) algebraic fibre theorem for fixed path (V1,V2) on the generic three-edge component.

In particular, the m=5 second voltage is not merely missing an elementary divisor estimate: the local geometry itself has one continuous degree of freedom after both additive path voltages are fixed.

---

## 4. Exact determinant rainbow does not remove this dimension by itself

The determinant bridge says that on one edge, after fixing source, exact level and first voltage, the second voltage is a bounded transfer of the exact Type-II determinant.

But a rainbow condition only says different physical edges carry different determinant values.

It does not fix the three determinant values on the path.

Along the one-dimensional fibre (7), the edge determinants may vary while remaining pairwise distinct.

Therefore determinant-rainbow is a conflict/privacy condition, not a codimension-three path equation.

It cannot turn the fixed-(V1,V2) fibre into a finite set without an additional global constraint.

---

## 5. V3 supplies the missing local coordinate

C01 commit ee36a6190204947d715b177252347510de84822e proves on every generic three-edge fixed-graph component that
\[
\boxed{
\operatorname{trdeg}
\mathbf k(V_1,V_2,V_3)=3.
}
\tag{8}
\]

Equivalently the full Heisenberg jet map
\[
\Phi_{123}
=
(V_1,V_2,V_3)
\]
is dominant of full rank three.

Hence a generic prescribed triple has zero-dimensional fibre:
\[
\boxed{
\dim\Phi_{123}^{-1}(u_1,u_2,u_3)=0.
}
\tag{9}
\]

After the finite B03/C06 decoder branches, this is the first all-unity local state with a genuine bounded-degree path completion theorem.

---

## 6. Consequence for the m=5/m=8 split

The local geometry now matches the low-order return classification exactly:

- m=2: first voltage differs; existing additive spectrum sees it.
- m=5: first voltage equal, second voltage differs; V2 is a real new path coordinate, but fixing (V1,V2) still leaves one local dimension.
- m=8: first and second voltages equal, Heisenberg central coordinate differs; adding V3 fills the remaining local dimension.

So the sequence
\[
V_1,\quad V_2,\quad V_3
\]
is not an accidental jet expansion. It is the exact local dimension ladder for a three-edge path.

---

## 7. Updated m=5 frontier

The following m=5 routes are now ruled out:

1. reindex V2 into an existing additive spectral coordinate;
2. encode V2 by the existing B09 quotient state;
3. use the modular determinant-cycle relation as an independent conservation law;
4. prove a generic bounded fibre for a fixed path (V1,V2).

The only remaining m=5 options are genuinely global:
- weighted collision/energy control across the one-dimensional fibres;
- an additional already-physical path code which cuts that fibre;
- or a structural argument showing the scalar trace forces equality of a third coordinate, thereby entering the m=8/full-Heisenberg state.

No global STATUS.md or HANDOFF.md edit is made.
