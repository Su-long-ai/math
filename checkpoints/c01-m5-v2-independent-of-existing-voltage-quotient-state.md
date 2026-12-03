# C01 checkpoint — m=5 second voltage is algebraically independent of the existing (V1, B09 quotient-holonomy) state

**Status: PROVED clean first-prime hard-level operator-placement no-go. Scalar eighth remains OPEN.**

The order-five return branch has already been shown to be invisible to both existing additive spectral coordinates:

- the first B04 multilevel voltage is equal on all retained arms;
- graph-gap return is identically zero on every common-boundary closed word.

The only remaining already-physical spectral coordinate is the one B09 multiplicative quotient phase.

This checkpoint proves that this does **not** encode the second voltage either.

There is a completely clean retained-prime example
\[
P(X)=X^3+X,\qquad p=47\equiv11\pmod{12},
\]
with one common exact nonzero edge level
\[
t=-470=-10p,
\]
and a connected three-edge graph skeleton, such that the path map
\[
\boxed{
(\text{three independent companion parameters})
\longmapsto
\bigl(
\mathcal V_1,\Theta_{\rm B09},\mathcal V_2
\bigr)
}
\]
has full rank three modulo \(47\).

Consequently the submap
\[
(\mathcal V_1,\Theta_{\rm B09})
\]
has rank two, its generic fibre is one-dimensional, and
\[
\mathcal V_2
\]
is nonconstant on that fibre.

Thus there is no algebraic bounded-fibre transfer
\[
\mathcal V_2
\rightsquigarrow
(\mathcal V_1,\Theta_{\rm B09})
\]
even on the genuine \(p\mid t\) hard-level chart.

This decisively closes the last “reuse an existing spectral coordinate” shortcut for the \(m=5\) return colour.

The order-five branch must therefore be handled by:

- deterministic cycle/conflict structure;
- a higher trace in which the second voltage appears without a new projector;
- or a weighted argument proving that the \(m=5\) branch carries insufficient mass.

---

## 1. Fixed graph skeleton and common exact level

Take graph vertices
\[
X_0=-10,\quad
X_1=-9,\quad
X_2=-8,\quad
X_3=-3.
\]

Thus the three oriented graph chords are
\[
(D_i,C_i)
=
(-10,-9),\;
(-9,-8),\;
(-8,-3).
\tag{1}
\]

Take companion chords
\[
(A_1,B_1)=(-5,4),
\]
\[
(A_2,B_2)=(-6,3),
\]
\[
(A_3,B_3)=(2,-2).
\tag{2}
\]

For
\[
P(X)=X^3+X,
\]
the graph score differences are
\[
272,\quad218,\quad490,
\]
while the companion score differences are
\[
-198,\quad-252,\quad20.
\]

Therefore every edge has the same exact level
\[
P(A_i)-P(B_i)-P(C_i)+P(D_i)
=
-470
=
-10\cdot47.
\tag{3}
\]

All ten displayed physical roots are distinct, and their \(P\)-values modulo \(47\) are also pairwise distinct:
\[
24,14,44,17,11,21,13,30,10,37.
\tag{4}
\]

So this lies on the clean injective first-prime root chart.

---

## 2. Local companion parameters

For each fixed graph edge \((D_i,C_i)\), vary its companion pair \((A_i,B_i)\) on the fixed-level curve
\[
P(A)-P(B)-P(C_i)+P(D_i)=t.
\tag{5}
\]

At the displayed point, use \(A_i\) as a local parameter.

Implicit differentiation gives
\[
\frac{dB_i}{dA_i}
=
\frac{P'(A_i)}{P'(B_i)}.
\tag{6}
\]

All denominators are nonzero modulo \(47\), so the three companion curves are smooth at the witness.

The three local parameters are independent because the graph skeleton and exact level are fixed edgewise.

---

## 3. Normalized first and second voltages

Put
\[
j=A-B,\qquad
r=C-D,\qquad
h=j-r.
\]

Since the common exact level is
\[
t=pK,\qquad K=-10\not\equiv0\pmod{47},
\]
strip the fixed nonzero global constants from the all-unity jet coordinates and use the normalized representatives
\[
\boxed{
V_1
=
K\,\frac r{j-r},
}
\tag{7}
\]
and
\[
\boxed{
V_2
=
K^2\,
\frac{jr(A+B-C-D)}{(j-r)^3}.
}
\tag{8}
\]

On one fixed level these differ from the genuine \(\mathcal V_1,\mathcal V_2\) only by fixed nonzero scalar factors, so algebraic rank is unchanged.

At the witness, modulo \(47\), the three edge values are
\[
(V_{1,1},V_{1,2},V_{1,3})
=
(1,1,3),
\tag{9}
\]
and
\[
(V_{2,1},V_{2,2},V_{2,3})
=
(35,22,43).
\tag{10}
\]

For the path use the additive totals
\[
V_1^{\rm path}
=
V_{1,1}+V_{1,2}+V_{1,3},
\]
\[
V_2^{\rm path}
=
V_{2,1}+V_{2,2}+V_{2,3}.
\tag{11}
\]

---

## 4. Actual B09 quotient phase on the p-divisible level

Because
\[
p\mid t,
\]
the source and graph chord score rows agree modulo \(p\). Therefore the first B09 phase is the ordinary Jacobi/cofactor phase.

For one edge put
\[
\alpha=\frac{A-B}{C-D},
\]
and
\[
\beta=\frac{C-A}{D-B}.
\]

The two physical phases are
\[
\lambda
=
\alpha-\alpha^{-1},
\qquad
\mu
=
\beta-\beta^{-1},
\]
so the actual one-character quotient phase is
\[
\boxed{
\theta
=
\lambda/\mu.
}
\tag{12}
\]

At the three witness edges,
\[
(\theta_1,\theta_2,\theta_3)
=
(37,6,29)
\in(\mathbf F_{47}^{\times})^3.
\tag{13}
\]

All phases are nonzero.

The path multiplicative state is
\[
\boxed{
\Theta
=
\theta_1\theta_2\theta_3.
}
\tag{14}
\]

Locally it is convenient to differentiate
\[
d\log\Theta
=
\sum_i d\theta_i/\theta_i.
\]

Since every \(\theta_i\ne0\), rank in the \(\log\Theta\) coordinate is identical to rank in \(\Theta\).

---

## 5. Exact Jacobian

Differentiate along the three companion curves using (6).

For edge \(i\), record
\[
\left(
dV_{1,i},
\;
d\log\theta_i,
\;
dV_{2,i}
\right)
\]
with respect to the local parameter \(A_i\).

Modulo \(47\), the three columns are
\[
\begin{pmatrix}
1\\7\\14
\end{pmatrix},
\qquad
\begin{pmatrix}
17\\30\\9
\end{pmatrix},
\qquad
\begin{pmatrix}
0\\14\\42
\end{pmatrix}.
\tag{15}
\]

Therefore the Jacobian of
\[
(V_1^{\rm path},\log\Theta,V_2^{\rm path})
\]
is
\[
J=
\begin{pmatrix}
1&17&0\\
7&30&14\\
14&9&42
\end{pmatrix}.
\tag{16}
\]

Its determinant is
\[
\boxed{
\det J
=
32
\not\equiv0
\pmod{47}.
}
\tag{17}
\]

Thus the three functions
\[
V_1^{\rm path},
\qquad
\Theta,
\qquad
V_2^{\rm path}
\]
are algebraically independent to first order at this clean physical hard-level point.

---

## 6. Fibre consequence

The local path component is three-dimensional: one independent companion parameter on each of the three fixed graph edges.

Because the full Jacobian (17) has rank three, the two-coordinate submap
\[
\Phi
=
(V_1^{\rm path},\Theta)
\tag{18}
\]
has rank two at the witness.

Hence its local fibre has dimension one.

Moreover \(dV_2^{\rm path}\) is not in the span of
\[
dV_1^{\rm path},\quad d\log\Theta,
\]
again by (17).

Therefore
\[
\boxed{
V_2^{\rm path}
\text{ is nonconstant along the fixed-}
(V_1^{\rm path},\Theta)
\text{ fibre.}
}
\tag{19}
\]

Equivalently there is no rational identity
\[
V_2^{\rm path}
=
R(V_1^{\rm path},\Theta)
\tag{20}
\]
on the generic path component.

More strongly, the map
\[
V_2^{\rm path}
\longmapsto
(V_1^{\rm path},\Theta)
\]
cannot have uniformly bounded algebraic fibres.

---

## 7. Exact relevance to m=5

On the return-Sidon branch with first difference
\[
m=5,
\]
all retained arms have the same first path voltage:
\[
V_1^{\rm path}=\text{constant}.
\]

The physical multiplicative transform sees only the existing B09 quotient-holonomy state
\[
\Theta.
\]

Equation (19) proves that these two existing spectral coordinates do **not** algebraically determine the second path voltage.

Thus even after using both currently legal spectral coordinates, a positive-dimensional direction remains on which
\[
V_2^{\rm path}
\]
varies.

This is exactly the order-five obstruction.

---

## 8. Consequence for operator placement

The current physical transform is Fourier/Mellin on the existing group state
\[
G_{\rm old}
=
\mathbf F_p
\times
\mathbf F_p^\times,
\]
represented here by
\[
(V_1,\Theta).
\]

The witness proves that the second voltage is a genuinely new coordinate relative to \(G_{\rm old}\):
\[
\boxed{
(V_1,\Theta)
\text{ does not have bounded fibres in }V_2.
}
\tag{21}
\]

Therefore the order-five return-Sidon colour cannot be made spectrally legal by:

- reindexing the first-voltage frequency;
- reindexing graph-gap frequency;
- reindexing the existing B09 multiplicative character;
- or any deterministic bounded-fibre combination of these existing two path labels.

A new \(V_2\)-Fourier projector would still be illegitimate unless the scalar operator itself supplies a physical equality/delta in \(V_2\).

---

## 9. Updated m=5 frontier

The \(m=5\) branch is no longer an operator-identification problem with the existing spectrum. That possibility is now ruled out.

The remaining legitimate routes are structural:

1. use \(V_2\) as a deterministic rainbow/conflict colour in a cycle extraction;
2. exploit the already-proved local finite \(V_2\)-edge fibres together with the B03 turn-code hypersurface avoidance;
3. prove a weighted collision theorem for arms sharing the old state \((V_1,\Theta)\) but varying \(V_2\), without inserting a new projector;
4. continue to the Heisenberg \(m=8\) coordinate only after the \(m=5\) equality branch has been physically isolated.

No global STATUS.md or HANDOFF.md edit is made.
