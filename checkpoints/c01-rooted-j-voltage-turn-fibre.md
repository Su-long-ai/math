# C01 checkpoint — rooted joint C02-J / B04-voltage turn fibre is subpower

**Status: PROVED local physical restriction bridge. Scalar eighth remains OPEN.**

This checkpoint links the current two nontrivial coordinates on a genuine
A05 clean turn:

- C02's nonzero exact potential difference
  \[
  J=\Psi_t(h)-\Psi_t(h'),
  \qquad
  \Psi_t(h)=\frac{h^4+4\kappa h^2-4th}{3};
  \]
- B04's exact native edge voltages
  \[
  d=\frac r h,
  \qquad
  d'=\frac{r'}{h'}.
  \]

Fix the common graph root and the exact nonzero level \(t\).
Then a prescribed triple
\[
\boxed{(J,d,d')}
\]
has only \(M^{o(1)}\) clean physical turn realizations.

No natural-coordinate shifts \(\Delta\Sigma,\Delta\Tau\) are needed.

This is a genuine local restriction theorem for the sparse Jacobi carrier:
the potential-difference code and the two adjacent non-coboundary edge
voltages cannot have a large rooted collision fibre.

## 1. Native turn notation

Use the depressed cubic
\[
P_\kappa(X)=X^3+\kappa X.
\]

Write one oriented native A05 edge as
\[
e=(D,C,A,B),
\]
with graph gap
\[
r=C-D,
\]
companion gap
\[
j=A-B,
\]
ordinary defect
\[
h=j-r,
\]
and exact level
\[
P_\kappa(A)-P_\kappa(B)-P_\kappa(C)+P_\kappa(D)=t\ne0.
\tag{1}
\]

Its B04 all-unity edge voltage is
\[
\boxed{d=\frac r h.}
\tag{2}
\]

Consider two clean adjacent edges
\[
e,\qquad e'
\]
sharing exactly one intended graph root \(C_*\) in the same prescribed graph
role, with no other physical root overlap.

Let their ordinary defects and voltages be
\[
(h,d),\qquad(h',d').
\]

## 2. Fixed \(t,J\) leave only divisor-many defect pairs

For the two same-level records put
\[
J=\Psi_t(h)-\Psi_t(h').
\]

When \(J\ne0\), C02's exact divisor identity gives
\[
\delta:=h-h'\mid3J
\tag{3}
\]
and, for one fixed divisor \(\delta\),
\[
\frac{3J}{\delta}
=
(h+h')(h^2+h'^2+4\kappa)-4t.
\tag{4}
\]

Substitute
\[
h'=h-\delta.
\]
Equation (4) is a genuine cubic in \(h\), with leading coefficient \(4\).
Thus each divisor \(\delta\mid3J\) gives at most three defect pairs.

Since \(J\) has polynomial height,
\[
\tau(3|J|)=M^{o(1)}.
\]
Hence
\[
\boxed{
\#\{(h,h'):t,J\text{ fixed},\ J\ne0\}
\le M^{o(1)}.
}
\tag{5}
\]

## 3. One rooted edge is constant-fibre once \(h,d\) are fixed

Fix one admissible \(h\) and one exact rational voltage \(d\).

Equation (2) fixes the exact graph gap
\[
\boxed{r=dh.}
\tag{6}
\]
If \(dh\notin\mathbf Z\), there is no physical edge.

The intended shared graph root \(C_*\) and the prescribed role now fix the
other graph endpoint.  For example, in the native \(D\to C\) orientation,
if
\[
C=C_*,
\]
then
\[
\boxed{D=C_*-r.}
\tag{7}
\]

The companion gap is also fixed:
\[
\boxed{j=h+r=(1+d)h.}
\tag{8}
\]

The exact level equation (1) prescribes the companion cubic difference
\[
\boxed{
P_\kappa(A)-P_\kappa(B)
=
t+P_\kappa(C)-P_\kappa(D)
=:L.
}
\tag{9}
\]

Put
\[
A=B+j.
\]
Then
\[
P_\kappa(B+j)-P_\kappa(B)
=
3jB^2+3j^2B+j^3+\kappa j.
\tag{10}
\]

On the clean chart
\[
j\ne0,
\]
so (10) is a genuine quadratic equation in \(B\).

Therefore
\[
\boxed{
\#\{e:
C_*,t,h,d\text{ fixed in one role orientation}\}
\le2.
}
\tag{11}
\]

The same statement holds for any of the finitely many role/orientation
variants.

## 4. Rooted turn fibre

Apply (11) independently to \(e\) and \(e'\) for every defect pair from
(5).  The requirement that the two records share only the intended graph
root can only delete solutions.

Hence
\[
\boxed{
\#\left\{
(e,e'):
\begin{array}{l}
e,e'\text{ clean adjacent A05 edges sharing }C_*,\\
D(e)=D(e')=t\ne0,\\
\Psi_t(h(e))-\Psi_t(h(e'))=J\ne0,\\
\rho_{\rm B04}(e)=d,\ 
\rho_{\rm B04}(e')=d'
\end{array}
\right\}
\le M^{o(1)}.
}
\tag{12}
\]

More explicitly, apart from the divisor function of \(3J\), the fibre is
bounded by an absolute constant.

Endpoint-disjointness away from the shared graph root, first-prime colors,
row labels, canonical full labels, A02 codes and the common selector cell
only thin (12).

## 5. Consequences for the voltage-rainbow theta

C01 has already refined the maximal common-boundary theta so that:

- all exact edge voltages are globally distinct;
- all canonical full labels are globally distinct;
- all \(h,\Omega\) colors are globally distinct;
- the arms are root-private;
- nonzero arm boundary codes are distinct.

On one internal graph root of that theta, (12) says that one prescribed
\[
(J,d,d')
\]
turn color has only subpower physical multiplicity.

Thus the actual sparse Jacobi mask has no hidden local multiplicity after
the two adjacent phase coordinates and the genuine C02 turn potential are
retained.

This is stronger than the old rooted
\[
(J,\Delta\Sigma,\Delta\Tau)
\]
fibre for the present purpose: the coordinates \(d,d'\) are exactly the
variables entering the Jacobi phase.

## 6. What this does not prove

The theta is already edge-voltage rainbow, so distinct turns typically have
different \((d,d')\) automatically.  Equation (12) therefore does not by
itself create cancellation.

Its role is to justify a future trace/restriction argument without a hidden
physical completion factor:

> once a turn's two Jacobi voltage coordinates and its nonzero C02
> potential difference are fixed, the physical turn is rooted-divisor-thin.

The remaining obstruction is genuinely **cross-turn coherence among many
different \((J,d,d')\)**, not multiplicity inside one sparse-mask point.

## 7. Successor

Use (12) inside one two-arm cycle of the voltage-rainbow theta.

For every nondegenerate Jacobi coordinate, retain the neighboring turn's
exact
\[
(J,d,d')
\]
rather than only the character value.

A closing theorem may now target the collision energy of these turn colors:
if a high signed trace forces many repeated character ratios, show that the
corresponding distinct rooted turn colors must satisfy a bounded-degree
cross-turn relation.  The local physical fibres will then contribute only
\(M^{o(1)}\).

No global STATUS.md or HANDOFF.md edit is made.
