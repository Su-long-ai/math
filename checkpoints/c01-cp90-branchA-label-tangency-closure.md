# C01 checkpoint — CP90 Branch A label-normal tangency has no new two-dimensional physical component

**Status: PROVED closure of the C08 label-only shared-normal branch on the live root-private chart. Scalar eighth remains OPEN on Branch B score-coupled tangency and the already-separated one-port local-degeneration charts.**

C08 factors the genuine CP90 relative-map rank drop, on the live
one-port-immersion chart, into

\[
\text{A. } h_x\parallel h_y
\]

or

\[
\text{B. } \alpha_x-\alpha_y\in\operatorname{span}(h_x,h_y).
\]

This checkpoint closes Branch A at the only endpoint dimension which was
still unpaid.

Fix the actual relative output cell

\[
\Psi(x,y)=\psi_*.
\]

Suppose an irreducible Branch-A component has a two-dimensional endpoint
projection.  Then, already on **one** physical port, the fixed translated
one-port correspondence must have a two-dimensional component on which its
label-hypersurface normal is shared.

Using the exact source-varying one-port formulas, this forces each port into
one of only two algebraic possibilities: the literal port diagonal or a
reflection reparameterization.  The reflection possibility by itself fixes
only a bounded q-root-residue menu; it is **not** paid by root privacy alone.
The second companion port is what removes it on a two-dimensional component.

More precisely, for one fixed physical target chord

\[
d=(z,z-r),\qquad r\ne0,
\]

write the source chord as

\[
c_{X,j}=(X,X-j)
\]

and the genuine one-port map as

\[
F_d(X,j)
=
\bigl(
\zeta_{X;d}(j),
\theta_{X;d}(j)
\bigr)
\in \mathbf G_a\times\mathbf G_m.
\]

Away from the already-known finite rooted phase-reduction menu and the
one-port Jacobian-zero chart, Branch A has no source-dominant
two-dimensional translated-tangency component other than

\[
\boxed{Y=X,\qquad \ell=j.}
\]

That is exactly the complete-port diagonal already excluded by global root
privacy.

The only second affine reparameterization possibility forces

\[
\boxed{
X+Y=2r,
\qquad
(X-r)^2=z(z-r).
}
\]

This is only a bounded **residue** menu for one port and is not, by itself,
a physical-count bound.  However a full two-dimensional Branch-A component
must also leave one free parameter on the companion port.  Applying the same
one-port classification there forces either a companion diagonal or a second
reflection.  The diagonal gives a zero-coordinate target lane; two
reflections force the two target chords to be signed reflections of one
another.  Both are outside the retained live tail.

Therefore:

\[
\boxed{
\text{every power-rich Branch-A fixed-relative-output component has
endpoint projection dimension }\le1.
}
\]

All such components are already paid by the terminal-curve / exact-score
ledger.

Hence Branch A is closed; the only new CP90 tangency mechanism left on the
live immersion chart is Branch B.

---

## 1. One-port label coordinates and the Branch-A normal

Use the depressed cubic

\[
P_\kappa(U)=U^3+\kappa U.
\]

For fixed target

\[
d=(z,z-r),
\]

put

\[
F_d(X,j)
=
(a(X,j),b(X,j))
=
\bigl(
\zeta(X,j),\log\theta(X,j)
\bigr),
\]

where \(\log\theta\) is differential notation only.

The one-port Jacobian is

\[
J
=
a_Xb_j-a_jb_X.
\]

On the live chart

\[
J\ne0.
\]

Therefore \((a,b)\) are local coordinates on the source-chord surface, and

\[
dX
=
\frac{b_j\,da-a_j\,db}{J}.
\]

So the first two components of the C08 label-only normal are exactly

\[
\boxed{
u(X,j)
=
\left(
\frac{b_j}{J},
-\frac{a_j}{J}
\right),
}
\]

the gradient of the recovered physical root \(X\) in one-port label
coordinates.

C08 Branch A,

\[
h_x\parallel h_y,
\]

in particular implies, on the left port,

\[
\boxed{
u(X,j)\parallel u(Y,\ell).
}
\tag{1}
\]

The vector \(u\) is nonzero because \(J\ne0\).

---

## 2. Fixed translated one-port correspondence

Inside one fixed relative-output cell, the one-port labels differ by one
fixed group translation

\[
g=(Z_0,Q_0)\in\mathbf G_a\times\mathbf G_m.
\]

In additive/logarithmic local coordinates this is

\[
F_d(Y,\ell)
=
F_d(X,j)+g.
\tag{2}
\]

Because \(F_d\) is locally invertible on \(J\ne0\), every source-dominant
irreducible component of (2) is locally the graph of a finite branch

\[
(Y,\ell)=\varphi(X,j).
\]

Differentiate (2).  Group translation has identity differential in
\((Z,\log Q)\), so

\[
DF_d(Y,\ell)\,D\varphi
=
DF_d(X,j).
\tag{3}
\]

Hence

\[
DF_d(Y,\ell)^{-1}
=
D\varphi\,DF_d(X,j)^{-1}.
\tag{4}
\]

Take the first row.  The first row of \(DF^{-1}\) is exactly \(u\).  Writing

\[
D\varphi
=
\begin{pmatrix}
Y_X&Y_j\\
\ell_X&\ell_j
\end{pmatrix},
\]

equation (4) gives

\[
u(Y,\ell)
=
Y_X\,u(X,j)
+
Y_j\,v(X,j),
\tag{5}
\]

where \(v\) is the second row of \(DF_d(X,j)^{-1}\).

The rows \(u,v\) are linearly independent.

Therefore (1) is equivalent to

\[
\boxed{
Y_j=0.
}
\tag{6}
\]

This is the key simplification: label-normal tangency says that, on the
translated correspondence branch, the new physical center root \(Y\) is
independent of the old source gap \(j\).

---

## 3. A two-dimensional component forces whole source-gap curves to translate

Assume Branch A has a two-dimensional component whose projection to the
source one-port variables \((X,j)\) is also two-dimensional.

Then (6) holds identically on a dense open set, so locally

\[
Y=\psi(X).
\]

Fix a generic \(X\) and vary \(j\).  Equation (2) then gives a
positive-dimensional equality between the two source-varying one-port
curves

\[
\Gamma_{X;d}
=
\overline{
\{F_d(X,j):j\text{ live}\}
}
\]

and

\[
\Gamma_{Y;d}
=
\overline{
\{F_d(Y,\ell):\ell\text{ live}\}
}.
\]

The existing rooted one-port theorem proves that, outside an absolute-size
menu of exceptional \(X\)-values, each curve is birationally parameterized
by its physical source gap.

Therefore the common translated component yields a Möbius
reparameterization

\[
\ell=\phi(j).
\tag{7}
\]

The physical voltage has exact pole divisor

\[
2[\infty]+[r].
\]

Thus \(\phi\) fixes \(\infty\) and \(r\), so

\[
\boxed{
\phi(j)=A j+r-Ar,
\qquad A\ne0.
}
\tag{8}
\]

No quotient-phase information is needed after this point.

---

## 4. The voltage leading terms force \(A=\pm1\)

For fixed target \(d=(z,z-r)\), the exact voltage expansion is

\[
\boxed{
\zeta_{X;d}(j)
=
rj^2+r(r-3X)j+O(1)
+
\frac{
3r^2(X-z)(X+z-r)
}{j-r}.
}
\tag{9}
\]

The translated-curve identity is

\[
\zeta_{Y;d}(\phi(j))
-
\zeta_{X;d}(j)
\equiv Z_0.
\tag{10}
\]

Comparing the \(j^2\) coefficient in (9)--(10) gives

\[
rA^2=r.
\]

Since \(r\ne0\),

\[
\boxed{
A^2=1.
}
\tag{11}
\]

So there are only two cases.

---

## 5. The branch \(A=1\) is exactly the complete-port diagonal

If

\[
A=1,
\]

then

\[
\phi(j)=j.
\]

Comparing the linear coefficient in (9) gives

\[
r(r-3Y)=r(r-3X),
\]

hence

\[
\boxed{
Y=X.
}
\tag{12}
\]

Thus

\[
\ell=j
\]

and the two source chords are literally identical:

\[
(Y,Y-\ell)
=
(X,X-j).
\]

Then also

\[
Z_0=0,
\qquad
Q_0=1
\]

on the live curve.

This is exactly C01's already-classified complete-port diagonal.  Two
distinct center leaves in the synchronized book cannot share those two
physical roots, so global root privacy removes this branch.

---

## 6. The branch \(A=-1\) and why one port alone is not enough

If

\[
A=-1,
\]

then

\[
\phi(j)=-j+2r.
\]

Comparing the linear coefficient in (9) gives

\[
r(3Y-5r)=r(r-3X),
\]

hence

\[
\boxed{
X+Y=2r.
}
\tag{13}
\]

Now compare the simple-pole residues at \(j=r\).

Write

\[
R_X
=
3r^2(X-z)(X+z-r).
\]

Under \(\phi\), the local coordinate is multiplied by \(A=-1\), so the
transformed residue is

\[
-R_Y.
\]

For (10) to be constant,

\[
R_X=-R_Y.
\]

Using \(Y=2r-X\), exact simplification gives

\[
\boxed{
(X-r)^2=z(z-r).
}
\tag{14}
\]

For one fixed target chord this is a quadratic equation in the **field
coordinate** \(X\).

This proves that a source-dominant reflected one-port tangency cannot vary
freely in \(X\), but it does **not** by itself bound the number of literal
physical roots lifting one residue.  Root privacy must not be used as a
residue-to-integer injectivity statement here.

The reflected lane is removed only after the second companion port is used.

---

## 7. A two-dimensional full Branch-A component would need two free ports

Return to the full CP90 pair with fixed left and right target chords

\[
d_L=(z_L,z_L-r_L),
\qquad
d_R=(z_R,z_R-r_R).
\]

Suppose a Branch-A component has two-dimensional endpoint projection on the
live one-port-immersion charts.

If the left port is diagonal, Section 5 already gives a complete shared
physical source chord, which is the known root-private port-diagonal lane.

So consider the only other generic possibility: the left port is reflected.
Then

\[
X+Y=2r_L,
\qquad
(X-r_L)^2=z_L(z_L-r_L).
\tag{15}
\]

The left free parameter is the source gap \(j_1\).

For the **full** component still to have dimension two, the right fixed-label
correspondence must contribute another free source-gap parameter.  On its
live birational chart, Sections 2--6 apply verbatim to the right port.

Thus the right port is either diagonal or reflected.

### 7.1 Right port diagonal

The right diagonal gives

\[
Y=X.
\]

Together with \(X+Y=2r_L\),

\[
X=Y=r_L.
\]

Insert this into the left residue relation in (15):

\[
0=z_L(z_L-r_L).
\]

Hence one endpoint of the fixed left target chord is zero.

This is the already-separated zero-coordinate / denominator chart, not a
live two-dimensional component.

### 7.2 Right port reflected

The right reflected branch gives

\[
X+Y=2r_R.
\]

Comparing with the left relation,

\[
\boxed{r_L=r_R=:r.}
\tag{16}
\]

The two residue identities are then

\[
(X-r)^2=z_L(z_L-r)
\]

and

\[
(X-r)^2=z_R(z_R-r).
\]

Subtracting,

\[
\boxed{
(z_L-z_R)(z_L+z_R-r)=0.
}
\tag{17}
\]

The literal target chords in the clean two-port word are distinct, so
\(z_L\ne z_R\).  Therefore

\[
\boxed{
z_L+z_R=r.
}
\tag{18}
\]

But then

\[
d_R
=
(z_R,z_R-r)
=
(r-z_L,-z_L),
\]

while

\[
d_L=(z_L,z_L-r).
\]

So the two fixed target chords are exactly signed reflections of one
another.

After the standard tail cleanup in depressed coordinates, all but
\(O_P(1)\) physical roots have one sign.  A signed-reflection target pair
cannot lie in the retained endpoint-disjoint one-sign tail.  The bounded
initial sign exceptions remain on their existing baseline ledger.

Hence the two-reflection case is also non-live.

---

## 8. Consequence for the full two-port Branch A

On the generic one-port birational / nonzero-phase chart, every
two-dimensional Branch-A endpoint component must therefore enter one of:

1. a complete source-port diagonal;
2. a zero-coordinate target lane;
3. a signed-reflection target pair.

All three are already excluded from the retained live synchronized book.

If a one-port projection is not source-dominant two-dimensional, then its
image already has dimension at most one; imposing the second port cannot
increase that endpoint dimension, so the component is on the existing
terminal-curve ledger.

The finite phase-reduction / \(J_LJ_R=0\) one-port charts are **not** folded
into this argument; they remain exactly where C08 placed them, on the
separate local-degeneration ledger.

Therefore

\[
\boxed{
\text{CP90 Branch A has no new live two-dimensional endpoint component.}
}
\tag{19}
\]

This closure uses both physical ports and does not assume residue-to-literal
root injectivity.

---

## 9. Updated CP90 exceptional ledger

After this checkpoint:

1. denominator / zero-phase charts — existing ledgers;
2. one-port local degeneration \(J_LJ_R=0\) — existing bounded-degree
   one-center critical loci;
3. complete-port diagonals — universal rank drop but root-private impossible;
4. augmented rank-five determinant-zero — paid by exact-score constancy;
5. **Branch A label-only tangency** — paid by this checkpoint;
6. **Branch B score-coupled tangency** — only remaining genuine shared-normal
   branch.

So the next rank-drop target is precisely

\[
\boxed{
\alpha_x-\alpha_y
\in
\operatorname{span}\{h_x,h_y\},
}
\]

on fixed relative-output components with two-dimensional endpoint
projection.

No global STATUS.md / HANDOFF.md edit is made.
