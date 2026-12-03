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

Using the exact source-varying one-port formulas, this forces the two source
chords to be identical, except for a finite rooted reflection-resonance menu.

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
(X-r)^2=z(z-r),
}
\]

so \(X\) belongs to a fixed menu of at most two roots for the fixed target
chord.  On a globally root-private synchronized book, such a fixed-root menu
contains only \(O(1)\) center records and cannot support a power family.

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

## 6. The branch \(A=-1\) is only a finite rooted resonance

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

For one fixed target chord this is a quadratic equation in \(X\).

Therefore the whole reflected branch is supported on at most two physical
center-root values \(X\).

It cannot be a source-dominant two-dimensional component.

On the globally root-private synchronized book, a fixed physical root occurs
in at most one center record.  So the physical mass on (14) is \(O(1)\),
before any further phase or score restriction.

---

## 7. Rooted phase-reduction exceptions are also paid

The source-varying port curve theorem has an additional absolute-size menu
of \(X\)-values where numerator/denominator cancellation can reduce the
generic phase degree.

That menu contains only \(O_P(1)\) fixed physical roots per fixed target
chord.

Again, global strip root privacy allows at most \(O_P(1)\) retained center
records on those rooted slices.

Thus the exceptional rooted menu cannot support a two-dimensional physical
endpoint projection either.

The same applies to the already-separated local one-port degeneration
\(J=0\), which remains on C08's local critical-locus ledger.

---

## 8. Consequence for the full two-port Branch A

Return to the full fixed-relative-output CP90 pair.

If a Branch-A component has two-dimensional endpoint projection, then its
projection to at least one one-port source correspondence must be
source-dominant two-dimensional; otherwise the full component already has
endpoint projection dimension at most one after the second port's fixed
relative-label equations are imposed.

Sections 2--7 show that every source-dominant one-port Branch-A component is
either

1. the complete-port diagonal, physically impossible by root privacy; or
2. a finite rooted resonance, physically \(O_P(1)\).

Hence no unpaid two-dimensional endpoint component exists.

Therefore

\[
\boxed{
\text{CP90 Branch A is completely paid on the live synchronized book.}
}
\tag{15}
\]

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
