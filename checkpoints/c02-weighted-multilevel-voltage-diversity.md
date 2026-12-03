# C02 checkpoint — reciprocal-row weighted voltage diversity on the C08 hard exact level

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED weighted aggregate non-coboundary theorem. Scalar eighth remains OPEN.

The previous C02 checkpoint proves an unweighted statement:

> a superlinear physical chord family of size \(N\) realizes at least
> \(N/n\) distinct nonzero multi-level B04 triangle voltages.

For the scalar residual, the relevant hard-level quantity is not raw chord
cardinality but the genuine reciprocal-row mass
\[
A_t=\sum_g\frac{C_g(t)}{N_g}.
\]

This checkpoint upgrades the triangle-voltage theorem to exactly that
normalization.

At one fixed nonzero exact level \(t\), push the record weights
\[
1/N_g
\]
onto the first chord of each ordered record.  Exact-score divisor sparsity
gives a subpower atom cap on the resulting chord measure.

If
\[
A_t\ge n^{1+\delta-o(1)},
\]
then:

1. the weighted mass of all zero-holonomy / denominator / shared-endpoint
   triangle degeneracies is \(o(A_t^3)\);
2. each prescribed voltage value carries at most
   \[
   n^{1+o(1)}A_t^2
   \]
   weighted triangle mass;
3. hence the same **genuine reciprocal-row hard level** realizes at least
   \[
   \boxed{n^{\delta-o(1)}}
   \]
   distinct nonzero multi-level B04 voltage values.

No one-record-per-row selection and no flattening of \(1/N_g\) is needed.

---

## 1. Push the exact-\(t\) record mass to first chords

Fix a good first prime \(p\) and one nonzero exact level \(t\).

For row \(g\), let
\[
\mathcal E_g(t)
=
\{(c,c')\in\mathcal R_g^2:
\omega(c)-\omega(c')=t\},
\]
where
\[
\omega(c)=P(x)-P(y)
\]
for \(c=(x,y)\).

Define the chord weight
\[
\boxed{
m(c)
=
\frac1{N_{g(c)}}
\#\{c':(c,c')\in\mathcal E_{g(c)}(t)\}.
}
\tag{1}
\]

Then
\[
\sum_c m(c)
=
\sum_g\frac{C_g(t)}{N_g}
=
\boxed{A_t}.
\tag{2}
\]

This is the original reciprocal-row mass, merely pushed from ordered
records onto their first chord.

Any endpoint-disjoint/generic/A02/B03 restriction only deletes record mass,
so every upper bound below remains valid on the retained scalar carrier.

---

## 2. One chord has only subpower mass

Fix a first chord \(c\).

The exact target score is forced:
\[
\omega(c')=\omega(c)-t.
\]

For a cubic polynomial, one fixed nonzero exact binary score has
\[
D=M^{o(1)}
\]
physical chord lifts.  The zero target score is absent on the retained
distinct/injective chart.

Thus
\[
\#\{c':(c,c')\in\mathcal E_{g(c)}(t)\}
\le D.
\]

Since \(N_g\ge1\),
\[
\boxed{
m(c)\le D=M^{o(1)}.
}
\tag{3}
\]

Put
\[
m_{\max}:=\max_c m(c)\le D.
\tag{4}
\]

---

## 3. Weighted mass of one geometric line is at most \(nM^{o(1)}\)

C04 checkpoint 16 proves:

- one affine line in the \((X,J)\)-plane contains at most \(n\) physical
  chords;
- one affine line in the \((J,W)\)-plane contains at most \(3n\) physical
  cubic chords;
- one exact gap \(J\) contains at most \(n\) physical chords;
- one exact score \(W\) has only \(D=M^{o(1)}\) physical chord lifts.

Using (3), the corresponding weighted masses are bounded by
\[
\boxed{
\sup_{\ell\subset(X,J)}
\sum_{c\in\ell}m(c)
\le Dn,
}
\tag{5}
\]
\[
\boxed{
\sup_{\ell\subset(J,W)}
\sum_{c\in\ell}m(c)
\le3Dn,
}
\tag{6}
\]
\[
\boxed{
\sup_J\sum_{c:J(c)=J}m(c)
\le Dn,
}
\tag{7}
\]
and
\[
\boxed{
\sup_W\sum_{c:W(c)=W}m(c)
\le D^2.
}
\tag{8}
\]

Likewise, for one fixed physical endpoint \(x\), at most \(2n\) oriented
chords contain \(x\), so
\[
\boxed{
\sum_{c:x\in V(c)}m(c)
\le2Dn.
}
\tag{9}
\]

These are positive weighted estimates; no cancellation is used.

---

## 4. Zero-voltage and clean-chart exceptions have only \(O(DnA_t^2)\) mass

Let
\[
\mu:=A_t=\sum_cm(c).
\]

C04's exact triangle identity is
\[
\mathcal H(c_1,c_2,c_3)
=
\frac{
\Delta_{XJ}\Delta_{JW}
}{
(J_1-J_2)(J_2-J_3)(J_3-J_1)
}.
\]

### \((X,J)\)-collinearity

Fix \(c_1,c_2\).  All \(c_3\) on their \((X,J)\)-line have total weight at
most \(Dn\) by (5).  Therefore
\[
\sum_{\Delta_{XJ}=0}
m(c_1)m(c_2)m(c_3)
\le
Dn\,\mu^2.
\tag{10}
\]

### \((J,W)\)-collinearity

By (6),
\[
\sum_{\Delta_{JW}=0}
m(c_1)m(c_2)m(c_3)
\le
3Dn\,\mu^2.
\tag{11}
\]

### Equal-gap degeneracy

For each fixed first chord, the equal-gap second-chord bucket has mass at
most \(Dn\) by (7).  After the free third chord:
\[
\text{equal-gap triple mass}
\ll
Dn\,\mu^2.
\tag{12}
\]

### Equal exact-score degeneracy

Using (8),
\[
\text{equal-score triple mass}
\ll
D^2\mu^2.
\tag{13}
\]

### Shared physical endpoints

For one first chord \(c_1\), the union of chords sharing either of its two
endpoints has weighted mass at most \(4Dn\) by (9).  Thus
\[
\text{shared-endpoint triple mass}
\ll
Dn\,\mu^2.
\tag{14}
\]

Combining:
\[
\boxed{
\text{all bad/zero-holonomy weighted triple mass}
\ll
Dn\,\mu^2.
}
\tag{15}
\]

---

## 5. A superlinear reciprocal-row level has almost all weighted mass on clean nonzero voltage

Assume
\[
\boxed{
A_t=\mu\ge n^{1+\delta-o(1)}
}
\tag{16}
\]
for fixed \(\delta>0\).

Because
\[
D=M^{o(1)}=n^{o(1)},
\]
\[
\frac{Dn\,\mu^2}{\mu^3}
=
\frac{Dn}{\mu}
\le
n^{-\delta+o(1)}
=o(1).
\]

Hence
\[
\boxed{
\sum_{\substack{c_1,c_2,c_3\\
\text{clean},\ \mathcal H\ne0}}
m(c_1)m(c_2)m(c_3)
=
\mu^3(1-o(1)).
}
\tag{17}
\]

This is the reciprocal-row weighted version of C04's unweighted
non-coboundary abundance.

---

## 6. One prescribed voltage value has only \(O(Dn\mu^2)\) weighted mass

The previous C02 checkpoint proves:

for every fixed clean ordered pair \(c_1,c_2\) and every prescribed voltage
\(H_0\),
\[
\#\{c_3:\mathcal H(c_1,c_2,c_3)=H_0\}\le4n.
\]

Using the atom cap (3),
\[
\sum_{\substack{c_3\\
\mathcal H(c_1,c_2,c_3)=H_0}}
m(c_3)
\le
4Dn.
\tag{18}
\]

Summing the first two chords:
\[
\boxed{
\sum_{\substack{c_1,c_2,c_3\\
\text{clean},\ \mathcal H=H_0}}
m(c_1)m(c_2)m(c_3)
\le
4Dn\,\mu^2.
}
\tag{19}
\]

This is uniform in \(H_0\).

---

## 7. Reciprocal-row weighted voltage support is polynomial

Let
\[
\mathcal V_t
=
\{H_0\ne0:
\text{clean weighted triangle mass at }H_0\text{ is positive}\}.
\]

By (17) and (19),
\[
\mu^3(1-o(1))
\le
4Dn\,\mu^2\,|\mathcal V_t|.
\]

Therefore
\[
\boxed{
|\mathcal V_t|
\ge
\frac{\mu}{4Dn}(1-o(1)).
}
\tag{20}
\]

If (16) holds,
\[
\boxed{
|\mathcal V_t|
\ge
n^{\delta-o(1)}.
}
\tag{21}
\]

Thus the polynomial voltage diversity is visible **without discarding the
original reciprocal row normalization**.

---

## 8. Apply to the C08 hard level \(t_*\)

C08 checkpoint 13 gives on one exact level \(t_*\)
\[
A_{t_*}
\ge
n^{1+\delta-o(1)}.
\]

C03 checkpoint 44 shows that this same level is the canonical A05/B03
cycle carrier after only subpower refinements.

Applying (21),
\[
\boxed{
|\mathcal V_{t_*}|
\ge
n^{\delta-o(1)}.
}
\tag{22}
\]

Moreover (17) says that essentially the entire reciprocal-row cubic mass
lies on clean nonzero-voltage chord triangles.

So the last harmonic-row obstruction cannot be voltage-flat even at the
weighted level from which it arose.

---

## 9. Interpretation for the harmonic-row frontier

C03 checkpoint 43 reduces the positive two-port carrier to
\[
B_t^2H_p(t)^2,
\]
and C03 checkpoint 44 moves the hard level into A05/B03 geometry.

Equation (22) adds a new structural fact about exactly that level:

\[
\boxed{
\text{the original row-normalized hard mass has polynomial support in a
genuine non-coboundary B04 invariant.}
}
\]

Therefore the final obstruction is no longer:

- lack of a non-coboundary invariant;
- lack of value diversity;
- or loss of reciprocal-row provenance.

It is specifically whether the A05 common-boundary / B03 path selector can
preserve a power-sized portion of this already-existing voltage diversity.

---

## 10. Exact successor

Use the hard-level weighted measure \(m(c)\) above inside the A05 theta
extraction.

The next quantitative target is:

> either a common-boundary short-theta family retains
> \(n^{\delta'-o(1)}\) distinct nonzero multi-level voltage values for some
> \(\delta'>0\), or the theta selection concentrates a power fraction of
> the reciprocal-row mass on one of the explicit
> \((X,J)\)- or \((J,W)\)-line geometries.

The second branch is now testable against the line-mass bounds
\[
Dn,\qquad3Dn
\]
and the hard-level lower
\[
A_{t_*}\ge n^{1+\delta-o(1)}.
\]

So the remaining selector-concentration problem has a concrete weighted
escape alternative rather than an unspecified return-germ obstruction.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
