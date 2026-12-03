# C03 checkpoint 06 — weighted-first-prime root-private star and an absolute local C02 code fibre

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED bridge. The scalar eighth remains open.

This checkpoint removes one normalization/interface problem between the A01/A05 maximal bad cell and the C02 exact-code machinery.

C02's raw projected-fibre route extracts a root-private family before the first-prime/row-normalized decomposition and therefore still needs a weighted transport lemma. On the actual maximal A01/A05 cell, that transport can be avoided entirely: extract the root-private family **after** the genuine first prime, exact carry, and tiny score rows have already been fixed.

The same argument also sharpens C02's local \((J,\Delta\Sigma,\Delta\Tau)\) fibre: once the first record is fixed, one exact code has absolute physical multiplicity at most \(16\), with no \(J\ne0\) hypothesis and no divisor loss.

## 1. Maximal-band input

Let
\[
E_8(P,A)=n^{5+\delta_*+o(1)}
\]
be a hypothetical maximal-band excess.

The current A05 maximal-band checkpoint, using A01's self-bootstrap, supplies one genuine first prime \(p\), one exact nonzero carry \(t\), and at least
\[
\boxed{
R_p(t)\ge n^{1+\theta-o(1)},
\qquad
\theta=\delta_*/4,
}
\tag{1}
\]
active score rows, while every participating row is tiny:
\[
\boxed{
N_g\le n^{\theta+o(1)}.
}
\tag{2}
\]

After the already-paid four-root degeneracies are removed, choose one four-distinct row-internal record
\[
q_g=(c_g,c'_g)
\]
from each active row \(g\), with
\[
\omega(c_g)-\omega(c'_g)=t.
\tag{3}
\]

All selected records therefore share the same genuine \((p,t)\), but their score rows are distinct.

## 2. The selected record conflict graph has maximum degree \(O(n)\)

Make a graph on the selected records, joining \(q_g,q_h\) when they share at least one physical root.

Fix one physical root \(x\). A selected record containing \(x\) contains, in one of its two chord slots, a physical chord incident to \(x\).

The full oriented chord family has only \(O(n)\) chords incident to one fixed root: choose the other endpoint and one of the finitely many roles/orientations. Since score rows partition the physical chords, and we selected at most one record from each row,
\[
\boxed{
\#\{g:x\in V(q_g)\}\ll n.
}
\tag{4}
\]

Each record has four physical roots, so its conflict degree is
\[
\boxed{
\Delta_{\rm root}\ll n.
}
\tag{5}
\]

No row-size estimate is used in (4)--(5); only the fact that one record was selected per row.

## 3. Greedy extraction gives a polynomial root-private family inside the same \((p,t)\) cell

A graph on \(R_p(t)\) vertices of maximum degree \(O(n)\) has an independent set of size
\[
\gg \frac{R_p(t)}n.
\]
Using (1),
\[
\boxed{
|\mathcal Q|
\ge
n^{\theta-o(1)}.
}
\tag{6}
\]

The records in \(\mathcal Q\) have:

- the same genuine first prime \(p\);
- the same exact nonzero carry \(t\);
- pairwise distinct original score rows \(g\);
- four distinct roots internally;
- pairwise disjoint physical root sets globally.

Consequently every two distinct members of \(\mathcal Q\) form a legitimate endpoint-disjoint cross-row covariance atom with eight distinct physical endpoints.

This extraction is done **inside the already row-normalized first-prime cell**. There is no raw-C02-to-A01 transport and no later reassignment of the first prime.

## 4. Natural coordinates for one signed four-root record

After the fixed affine depression, use C02/A02 coordinates for a signed record \(q\):
\[
D(q)=t,
\]
\[
\Sigma(q)=x+y+z+w,
\qquad
h(q)=x-y-z+w,
\]
\[
\Tau(q)=x^2+y^2+z^2+w^2,
\qquad
k(q)=x^2-y^2-z^2+w^2.
\]

The exact resultant potential is
\[
\Psi(q)=4R(q)-k(q)^2
=
\psi_D(h(q)),
\]
where
\[
\boxed{
\psi_D(h)=\frac{h^4+4\kappa h^2-4Dh}{3}.
}
\tag{7}
\]

A02's natural-coordinate theorem gives an absolute fibre:
\[
(\Sigma,h,\Tau,k)
\quad\Longrightarrow\quad
\text{at most four ordered physical records}.
\tag{8}
\]

Also
\[
8D
=
-h^3-3h\Sigma^2+6h\Tau+6k\Sigma+8\kappa h.
\tag{9}
\]
On the positive physical tail,
\[
\Sigma>0,
\]
so prescribed
\[
(D,\Sigma,h,\Tau)
\]
determines \(k\) uniquely.

## 5. Absolute local fibre for \((J,\Delta\Sigma,\Delta\Tau)\)

Fix one base record
\[
q_0\in\mathcal Q.
\]
For another same-level record \(q\), define
\[
J(q_0,q)=\Psi(q_0)-\Psi(q),
\]
\[
u=\Sigma(q)-\Sigma(q_0),
\qquad
z=\Tau(q)-\Tau(q_0).
\tag{10}
\]

Now fix one exact code
\[
(J,u,z).
\]

Since \(D=t\) and \(q_0\) are fixed, equation (7) forces
\[
\psi_t(h(q))
=
\Psi(q_0)-J.
\tag{11}
\]
This is a genuine quartic equation in \(h(q)\). Therefore
\[
\boxed{
\#\{h(q)\}\le4.
}
\tag{12}
\]

For each such \(h(q)\),
\[
\Sigma(q)=\Sigma(q_0)+u,
\qquad
\Tau(q)=\Tau(q_0)+z
\]
are fixed. Equation (9) fixes \(k(q)\), and (8) leaves at most four ordered physical records.

Hence
\[
\boxed{
q_0,\ D=t,\ (J,\Delta\Sigma,\Delta\Tau)\text{ fixed}
\Longrightarrow
\#\{q\}\le16.
}
\tag{13}
\]

This holds for **every** integer \(J\), including \(J=0\).

No divisor bound
\[
h-h'\mid3J
\]
is needed in the local fixed-base statement.

## 6. Consequence: exact-code spread inside the genuine first-prime cell

Apply (13) to the root-private family \(\mathcal Q\). Fix \(q_0\in\mathcal Q\) and let
\[
\mathcal Q^\star=\mathcal Q\setminus\{q_0\}.
\]

Each exact code
\[
\lambda(q)
=
\bigl(
J(q_0,q),
\Sigma(q)-\Sigma(q_0),
\Tau(q)-\Tau(q_0)
\bigr)
\tag{14}
\]
is used by at most 16 members.

Therefore
\[
\boxed{
\#\{\lambda(q):q\in\mathcal Q^\star\}
\ge
\frac{|\mathcal Q|-1}{16}
\ge
n^{\theta-o(1)}.
}
\tag{15}
\]

Thus every maximal-band counterexample forces, inside **one actual first-prime / one exact-carry cell**, a root-private star with polynomial exact C02/A02 code spread.

This is stronger as an interface statement than taking a raw C02 root-private clique and later asking whether a polynomial fraction survives the first-prime/row-weighted decomposition.

## 7. Normalization audit

The extraction itself does not alter the row weights.

Every covariance atom from two selected records \(q_g,q_h\) retains
\[
\frac1{N_gN_h}.
\tag{16}
\]

By (2),
\[
\frac1{N_gN_h}
\ge
n^{-2\theta-o(1)}
\tag{17}
\]
on the maximal-band row scale.

We do **not** sum (17) over all pairs and claim a new energy lower bound; the independent-set extraction is a structural carrier, not a mass-preserving sparsifier.

The point is instead that the carrier already lives in the correct weighted cell, so all later B03/A02/B01 labels are attached to the original rows and first prime. No normalization convention changes at the interface.

## 8. Relation to B03 and C04

On the generic p-unit chart, C03 checkpoint 04 assigns every record one canonical B03 direction/lift label.

Because \(\mathcal Q\) is globally root-private, choosing any prescribed physical slot as the B03 rooted coordinate gives distinct physical roots across the star. B03's rooted fibre theorem remains available at every star vertex.

For C04, any two records in \(\mathcal Q\) are automatically in the endpoint-disjoint sector, so a rectangle/theta construction built from this star cannot be explained by a hidden shared-root concentration.

The new exact code (14) is also a legitimate local conflict colour: by (13), at one fixed base it has absolute conflict multiplicity at most 16.

## 9. What remains open

Code spread is not cancellation.

The values in (15) may vary coherently, and
\[
J(q_0,q)=\Psi(q_0)-\Psi(q)
\]
is a vertex-potential difference, hence telescopes on closed cycles. It is not a new holonomy phase.

Likewise, simply direct-summing the \((J,u,z)\) values would preserve positive mass but would not create a power saving.

The next step must use the code spread jointly with a genuinely non-cocyclic coordinate, such as

- the B03 exact lift pair / projective direction;
- B01's cofactor phase \(\Omega/g\);
- an A02 crossed transition code whose variation survives around a cycle.

## 10. Updated successor

The highest-value successor is now:

> On the first-prime root-private star from (6), fix the base \(q_0\), retain the exact code \((J,\Delta\Sigma,\Delta\Tau)\), and compare it with the canonical B03 full-lift label of each star edge. Prove that either the joint code is bounded-to-one globally on the star, or a polynomial collision family forces a fixed nonzero algebraic relation among the B03 lifts/directions that can be fed to C04 two-label rigidity.

This successor is entirely inside one genuine \((p,t)\) cell and no longer needs a raw-to-weighted transport lemma.