# C07 checkpoint 10 — fixed physical port label is bounded-degree on both source and target sides

**Status: PROVED reverse global port fibre / two-sided label incidence.**  
Issue: #28. Branch: research/c07-external-theorems.

Checkpoint 09 proves:

\[
\text{fixed live source chord }c
\ +\
(\zeta,\theta)
\Longrightarrow
O_P(1)
\text{ target chords across all boundaries.}
\]

The reverse statement is also true.

For one fixed live target chord \(d\), prescribing the same physical B04
voltage \(\zeta=Z\) and the same physical B09 quotient phase \(\theta=T\)
leaves only \(O_P(1)\) source chords.

Consequently, for every live label
\[
\ell=(Z,T),
\]
the physical transition incidence graph
\[
c\longleftrightarrow d
\quad\text{with}\quad
(\zeta(c,d),\theta(c,d))=\ell
\]
has bounded degree on **both** sides.

This is the first all-boundary two-sided incidence statement for the actual
joint port label.

---

## 1. Normalize the target gap

Work over
\[
P_\kappa(u)=u^3+\kappa u.
\]

Fix a live target chord
\[
d=(a,v),
\qquad
q=a-v\ne0,
\]
with nonzero target score
\[
H=P_\kappa(a)-P_\kappa(v)\ne0.
\]

Scale all roots by \(q\).  Put
\[
A=a/q,\qquad
K=\kappa/q^2.
\]
The normalized target is
\[
(A,A-1)
\]
and its normalized score is
\[
\boxed{
h_0
=
K+3A^2-3A+1
=
H/q^3
\ne0.
}
\tag{1}
\]

Let the variable source chord be
\[
c=(x,y),
\qquad
j=x-y.
\]
After scaling, still write its first endpoint \(x\) and gap \(j\).

Scale the prescribed voltage by \(q^3\) and denote it by \(z\).  The quotient
phase \(T\) is dimensionless.

---

## 2. Reverse voltage equation is quadratic in the source endpoint

The source score is
\[
G(x,j)
=
P_K(x)-P_K(x-j).
\]

Because the normalized target gap equals \(1\), the port voltage relation is
\[
z
=
\frac{G(x,j)-h_0}{j-1}.
\]

Thus
\[
\boxed{
V^\vee(x,j)
=
G(x,j)-h_0-z(j-1)
=0.
}
\tag{2}
\]

For every fixed nonzero \(j\),
\[
\deg_x V^\vee=2.
\]

The values
\[
j=0,\qquad j=1
\]
are respectively the zero source-gap lane and the excluded equal-gap voltage
denominator.

---

## 3. Reverse quotient-phase equation

Use
\[
Q_K(u,w)=u^2+uw+w^2+K.
\]

With
\[
y=x-j,\qquad v=A-1,
\]
the actual quotient phase is
\[
\theta
=
\frac{
\bigl(P_K(A)-P_K(x)\bigr)
\bigl(j^2Q_K(A,v)-G(x,j)\bigr)
}{
G(x,j)j
\Bigl(
(A-x)Q_K(v,y)
-(v-y)Q_K(A,x)
\Bigr)
}.
\tag{3}
\]

Fixing \(\theta=T\) and clearing the already-live nonzero denominator gives
\[
\boxed{
\Phi^\vee_T(x,j)=0,
}
\tag{4}
\]
with
\[
\deg_x\Phi^\vee_T=5.
\]

---

## 4. Eliminate the source endpoint

Take
\[
R^\vee(j)
=
\operatorname{Res}_x
\bigl(V^\vee(x,j),\Phi^\vee_T(x,j)\bigr).
\]

Exact symbolic elimination over
\[
\mathbf Z[A,K,z,T]
\]
gives
\[
\boxed{
R^\vee(j)
=
-9\,j^2(j-1)^2\,H^\vee(j),
}
\tag{5}
\]
where
\[
\boxed{
\deg_j H^\vee=11
}
\tag{6}
\]
and
\[
\boxed{
[j^{11}]H^\vee(j)
=
-\Bigl(
h_0^2+3T^2z^2
\Bigr).
}
\tag{7}
\]

This leading coefficient is the decisive point.

The active first-prime pool already satisfies
\[
p\equiv11\pmod{12}.
\]
Hence
\[
-3
\]
is a quadratic nonresidue modulo \(p\).

If the coefficient in (7) vanished, then
\[
h_0^2=-3(Tz)^2.
\]
If \(Tz\ne0\), this contradicts the nonsquareness of \(-3\).  If \(Tz=0\),
it forces
\[
h_0=0,
\]
contradicting the live target-score condition (1).

Therefore
\[
\boxed{
[j^{11}]H^\vee\ne0
}
\tag{8}
\]
for every prescribed live \((z,T)\).

So there is no reverse exceptional label component either.

---

## 5. Absolute reverse fibre bound

For a live solution,
\[
j\ne0,1.
\]

Equation (5)--(8) leaves at most \(11\) possible source gaps \(j\).

For each \(j\), (2) is quadratic in \(x\), hence leaves at most two source
first endpoints.

Therefore
\[
\boxed{
\#\{(x,y):
(\zeta(c,d),\theta(c,d))=(Z,T)
\}
\le22
}
\tag{9}
\]
at residue level.

Restoring physical interval lifts, exact-level provenance and finite
decorations costs only
\[
M^{o(1)}.
\]

---

## 6. Two-sided joint-label incidence graph

Combine CP09 and (9).

For each live physical joint port label
\[
\ell=(Z,T),
\]
define the bipartite graph
\[
\mathcal G_\ell
=
\{(c,d):
(\zeta(c,d),\theta(c,d))=\ell\}.
\]

Then
\[
\boxed{
\Delta_{\rm source}(\mathcal G_\ell)\le32,
\qquad
\Delta_{\rm target}(\mathcal G_\ell)\le22
}
\tag{10}
\]
at geometric residue level, and
\[
\boxed{
\Delta(\mathcal G_\ell)\le M^{o(1)}
}
\tag{11}
\]
on the physical root set with all existing finite labels restored.

Consequently the adjacency operator of every fixed physical label satisfies
the Schur bound
\[
\boxed{
\|\mathbf 1_{\mathcal G_\ell}\|_{2\to2}
\le M^{o(1)}.
}
\tag{12}
\]

This is stronger than a one-sided closing theorem: a fixed joint label is an
almost-matching between source and target chords.

---

## 7. What this changes for the current spectral problem

The local shared-character / voltage transforms previously retained the
source chord as an orthogonal Hilbert coordinate because only the forward
fibre was controlled.

Equations (10)--(12) show that after both physical labels
\[
(\zeta,\theta)
\]
are retained, source and target are interchangeable at subpower incidence
cost.

Thus any remaining power loss in the second \((\xi,\chi)\)-moment cannot be
blamed on a one-port label cell having many sources or many targets.

The only remaining possibility is coherent superposition across **many
different labels** when different centers are synthesized.

This sharply separates two issues:

1. fixed-label incidence: now paid on both sides;
2. cross-label / same-frequency coherence: still open.

---

## 8. Successor

Use the family
\[
\{\mathcal G_\ell\}_{\ell\in\mathbf F_p\times\mathbf F_p^\times}
\]
as the physical label decomposition of the one-port transition operator.

The next operator target is a square-function estimate for
\[
\sum_\ell
e_p(\xi Z_\ell)\chi(T_\ell)\,
A_\ell,
\]
where every \(A_\ell\) is a bounded-degree physical incidence matrix.

A mere triangle inequality would lose the number of labels.  The needed
statement is instead a second-frequency / almost-orthogonality estimate for
the family \(A_\ell\), using the true common-boundary and exact-\(t\)
structure.

If that estimate fails, the overlap matrices
\[
A_\ell^*A_{\ell'}
\]
identify the exact cross-label center-coherence graph that remains.

No global STATUS.md or HANDOFF.md edit is made.
