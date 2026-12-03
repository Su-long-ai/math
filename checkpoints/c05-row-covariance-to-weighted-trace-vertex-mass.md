# C05 checkpoint 12 — exact vertex-mass bridge from the row covariance to the C02 weighted trace

**Status: PROVED normalization/typing bridge. Scalar eighth remains OPEN pending insertion of the genuine joint spectral projector before absolute values.**

Issue: #26.  
Branch: \`research/c05-interface-integration\`.

C02 checkpoint 45 proves the genuine multilevel shared-character fourth-trace theorem for a physical source/target family with vertex masses

\[
0\le b_c\le \beta,\qquad \mu=\sum_c b_c,
\]

at the target scale when

\[
\beta=n^{-2+o(1)},\qquad \mu\le n^{o(1)}.
\]

The remaining normalization question was whether those hypotheses match the
actual A01/A05 row-normalized covariance, whose one atom has weight

\[
\frac{n^{-4}}{N_gN_h}.
\]

They do, with no crossed-row substitution and no positive-cycle
renormalization.

The correct state is a **decorated selected chord**: keep one deterministic
physical chord of the original four-root record together with the entire
record provenance as a Hilbert/support decoration.  Give a record in row
\(g\) the vertex mass

\[
\boxed{
b_q=\frac1{n^2N_g}.
}
\]

Then an endpoint-disjoint covariance atom \((q,s)\), in rows \(g,h\), has
exact product mass

\[
\boxed{
b_qb_s
=
\frac{n^{-4}}{N_gN_h}.
}
\]

Moreover:

\[
\boxed{
\max_q b_q\le n^{-2},
}
\]

and after summing one fixed exact nonzero level \(t\),

\[
\boxed{
\mu_t:=\sum_q b_q
=
\frac1{n^2}\sum_g\frac{C_g(t)}{N_g}
\le M^{o(1)}.
}
\]

If several original records project to the same physical selected chord,
the fibre is only \(M^{o(1)}\) because fixing that chord and \(t\) fixes the
exact score of the complementary chord, and the existing binary
cubic-difference theorem gives only \(M^{o(1)}\) complementary physical
chords.

Thus the C02 trace may be run on decorated chord states with

\[
\boxed{
\beta=n^{-2+o(1)},\qquad \mu\le M^{o(1)},
}
\]

while the full original row weights, exact lifts, A02/B03 labels and
record provenance remain present.

This is the normalization bridge that checkpoint 11 tried to obtain
incorrectly by dividing a holonomy count by \(p(p-1)\) a second time.
The target-scale factor in C02 checkpoint 45 comes from the physical atom
cap \(b_q\le n^{-2}\), not from a second projector normalization.

---

## 1. Original fixed-level record space

Fix one genuine first prime \(p\) and one exact nonzero level

\[
t.
\]

Let \(\mathcal R_g(t)\) be the retained four-root records in original row
\(g\), and

\[
C_g(t)=|\mathcal R_g(t)|.
\]

Write one record as an ordered pair of physical oriented chords

\[
q=(c_0(q),c_1(q)),
\]

with

\[
\omega(c_0)-\omega(c_1)=t,
\qquad
\omega(a,b)=P(a)-P(b).
\]

Because the first-prime conditional is on \(p\mid t\), both chords have the
same original score row \(g\pmod p\).

The live endpoint-disjoint covariance is

\[
\mathcal Q_t^{\rm disj}
=
\sum_{g\ne h}
\sum_{\substack{q\in\mathcal R_g(t)\\
s\in\mathcal R_h(t)\\
q\cap s=\varnothing}}
\frac1{N_gN_h}
\tag{1}
\]

before the explicit outer \(n^{-4}\).

C03 checkpoint 01 proves that the corresponding normalized atom is exactly

\[
\boxed{
\frac{n^{-4}}{N_gN_h}.
}
\tag{2}
\]

No other power of \(n\) may be inserted.

---

## 2. Split the normalized atom into two vertex masses

Define, for every retained record,

\[
\boxed{
b_q:=\frac1{n^2N_{g(q)}}.
}
\tag{3}
\]

Then for an atom \((q,s)\),

\[
\boxed{
b_qb_s
=
\frac1{n^4N_{g(q)}N_{g(s)}}.
}
\tag{4}
\]

Thus (4) is exactly the normalized scalar row-covariance atom (2).

This is not an inequality and not a dyadic approximation.

The original reciprocal row factors have simply been split symmetrically
between the two record vertices.

---

## 3. Deterministic selected-chord state

Choose once and for all one of the finitely many admissible role/orientation
conventions and, for each record \(q\), select one physical chord

\[
c(q)\in\{c_0(q),c_1(q)\}.
\]

Do **not** identify records with the same selected chord.

Define the decorated state

\[
\boxed{
\widetilde c(q):=(c(q);q,\text{all exact provenance}).
}
\tag{5}
\]

The decoration may include:

- the other two physical roots of the record;
- original row \(g\);
- exact level \(t\);
- first-prime provenance;
- A02/B03 code values;
- exact lifts/carries;
- endpoint-disjoint support labels.

The B09/B04 geometric coordinates used by C02 are evaluated on the selected
physical chord \(c(q)\); the remaining data are carried as support/Hilbert
coordinates.

Each decorated state inherits mass

\[
\boxed{
b_{\widetilde c(q)}=b_q.
}
\tag{6}
\]

Consequently

\[
\boxed{
\beta_t
:=
\max_{\widetilde c}b_{\widetilde c}
\le n^{-2}.
}
\tag{7}
\]

No multiplicity theorem is needed for (7), because the states are not
collapsed.

---

## 4. Fixed selected chord has only subpower record provenance

The decoration is nevertheless harmless for C02's geometric cell counts.

Fix a selected physical chord

\[
c=(x,y)
\]

and the exact record level \(t\).

Its exact score

\[
\omega(c)=P(x)-P(y)
\]

is fixed.  The complementary chord \(c'\) must satisfy one prescribed exact
binary cubic score:

\[
\boxed{
\omega(c')
=
\omega(c)-t
}
\tag{8}
\]

or the sign-reversed version under the finite alternate orientation.

The uniform binary cubic-difference theorem already used in the C04/C02
book/provenance checkpoints gives, for every nonzero prescribed
polynomial-height score,

\[
\boxed{
\#\{c'\in A^2:\omega(c')=\omega(c)-t\}
\le M^{o(1)}.
}
\tag{9}
\]

If the right side of (8) is zero, injectivity on the retained monotone
physical tail or the already-separated zero-score branch applies; in either
case it does not create a new polynomial fibre in the generic residual.

Therefore

\[
\boxed{
\#\{q\in\mathcal R(t):c(q)=c\}
\le M^{o(1)}.
}
\tag{10}
\]

Endpoint-disjointness and every exact code only thin this set.

Hence every constant physical target fibre in C02 checkpoint 45 remains
\(M^{o(1)}\) after full record decoration.

This is the exact reason one may retain record provenance rather than
collapse it before the spectral trace.

---

## 5. Total vertex mass on one exact level

Sum (3):

\[
\begin{aligned}
\mu_t
&=
\sum_{q\in\mathcal R(t)}
\frac1{n^2N_{g(q)}}\\
&=
\boxed{
\frac1{n^2}
\sum_g\frac{C_g(t)}{N_g}.
}
\end{aligned}
\tag{11}
\]

The integrated fixed-level record theorem gives

\[
C_g(t)\le D N_g,
\qquad
D=M^{o(1)}.
\tag{12}
\]

Therefore

\[
\mu_t
\le
\frac{D}{n^2}
\#\{g:C_g(t)>0\}.
\tag{13}
\]

There are at most \(p\) residue rows and on the live first-prime scale

\[
p=n^{2+o(1)}.
\]

Thus

\[
\boxed{
\mu_t\le M^{o(1)}.
}
\tag{14}
\]

Equivalently, after dividing all \(b_q\) by one harmless common subpower
factor, C02's normalization \(\mu\le1\) holds.  Since checkpoint 45 is
homogeneous in the weights, restoring that common factor costs only
\(M^{o(1)}\).

No dyadic row restriction is required.

---

## 6. Exact covariance matrix realization

Let \(\widetilde c(q)\) and \(\widetilde d(s)\) be the decorated selected
states on the two sides of an endpoint-disjoint atom.

A C02-type physical matrix may use edge amplitude

\[
\boxed{
A(\widetilde c(q),\widetilde d(s))
=
1_E(q,s)\,
\sqrt{b_qb_s}\,
\kappa(q,s),
}
\tag{15}
\]

where

\[
|\kappa(q,s)|\le1
\]

contains all unit physical phases, the shared B09 character, the genuine
multilevel voltage frequency and deterministic support labels in the
correct proof order.

By (4),

\[
\boxed{
|A(q,s)|^2
=
1_E(q,s)
\frac{n^{-4}}{N_gN_h}.
}
\tag{16}
\]

Thus the Hilbert--Schmidt edge energy of the matrix is exactly the
normalized positive row-covariance atom mass on its support.

This is the correct operator normalization for invoking the weighted
fourth-trace theorem.

---

## 7. Insert C02 checkpoint 45

C02 checkpoint 45 proves on the genuine multilevel/shared-character chart

\[
\frac1{p(p-1)}
\sum_{\chi,\xi}
\|A_{\chi,\xi}^{\rm multi}\|_{S_4}^4
\ll
\beta\mu^3+n^2\beta^2\mu^2.
\tag{17}
\]

For the decorated record states above,

\[
\beta=n^{-2+o(1)},
\qquad
\mu\le n^{o(1)}.
\]

Therefore

\[
\boxed{
\frac1{p(p-1)}
\sum_{\chi,\xi}
\|A_{\chi,\xi}^{\rm multi}\|_{S_4}^4
\ll
n^{-2+o(1)}.
}
\tag{18}
\]

All original row factors are already inside \(b_q\); none may be multiplied
in again.

Equation (18) is a genuine target-scale **operator fourth-trace estimate**
for the decorated fixed-level physical state.

It is not yet a statement that the whole scalar residual equals the left
side of (18).

---

## 8. What is still missing

The remaining question is now purely proof order / operator placement:

> does the actual scalar endpoint-disjoint expansion reach the matrix
> \(A_{\chi,\xi}^{\rm multi}\) while the genuine A03/B09 character and the
> genuine zero-multilevel-voltage projector are still present, before any
> endpoint-energy absolute value?

If yes, the local normalization required by C02 checkpoint 45 is already
exactly the original \(n^{-4}/(N_gN_h)\) normalization.

If no, the first step that destroys the character/voltage operator must be
identified explicitly.

There is no remaining atom-cap, row-weight, selected-chord provenance, or
exact-level normalization gap.

---

## 9. Relation to the retracted checkpoint 11

Checkpoint 11 incorrectly tried to obtain a target power by taking the
already-expanded joint-holonomy support count and dividing by \(p(p-1)\)
again.

The present bridge uses the correct mechanism:

\[
\boxed{
\text{target scale}
=
\text{physical vertex atom cap }n^{-2}
+
\text{joint weighted trace theorem},
}
\]

not

\[
\text{holonomy support count}/[p(p-1)].
\]

The Fourier/character average in (17) has already used its normalization
exactly once.

---

## 10. Successor

Construct the scalar-to-trace intertwining map explicitly.

Start from A03's character-twisted fixed-\((p,t)\) collision form before
absolute values, perform the deterministic A04/B09 role switch, and verify
that:

1. the source/target decorated record masses are exactly (3);
2. the one physical character becomes
   \(\chi(\lambda/\mu)\) up to vertex unit gauges;
3. on the all-unity zero-return branch the B04 projector becomes the
   genuine multilevel voltage frequency used in checkpoint 45;
4. every remaining label is support/Hilbert decoration.

A successful identity here plugs the actual scalar branch directly into
(18).  No further local fibre theorem is required.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
