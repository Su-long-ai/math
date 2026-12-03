# C03 checkpoint 52 — the direct chord-state short theta is not a submatrix of the scalar two-port operator

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED coefficient-placement/type obstruction. Scalar eighth remains OPEN.

C02's weighted short-theta theorem is an excellent structural statement:

- fixed full boundary chords;
- polynomial reciprocal-row mass;
- pairwise private internal chords;
- voltage residues pairwise distinct modulo the actual first prime.

Its additive Parseval identity is therefore exact **for arbitrary coefficients placed on those chord-state arms**.

However, the remaining scalar operator in C08 is not an arbitrary chord-state path operator. It is the very specific record-centered two-port operator
\[
K_{\xi,\chi}=X_{\xi,\chi}DY_{\xi,\chi}.
\]

This checkpoint proves that the current direct chord-state theta is not, on the live root-private branch, a literal submatrix of \(K_{\xi,\chi}\).

Therefore C02's voltage-rainbow Parseval cannot be inserted into the scalar proof merely by carrying the old reciprocal-row chord weight \(m(c)\) as an external decoration.

The obstruction is a **state-space / coefficient-placement mismatch**, not a missing spectral estimate.

## 1. The C08 two-port state

Fix one full center record
\[
r=(x_1,x_2;\,y_1,y_2).
\]

After one finite role choice, C02 checkpoint 23 takes the common graph root
\[
x=x_1
\]
and the two distinct center ports
\[
\boxed{
\pi_1=(x,y_1),
\qquad
\pi_2=(x,y_2).
}
\tag{1}
\]

Since the center record has four distinct roots,
\[
y_1\ne y_2.
\]

For neighbor records \(s,u\), the selected crossed B04 transitions are
\[
e_1(r,s)=(x,u_1,v_1,y_1),
\tag{2}
\]
\[
e_2(r,u)=(x,u_2,v_2,y_2).
\tag{3}
\]

In chord-state notation, these are transitions between

- center port \((x,y_1)\) and target chord \((u_1,v_1)\);
- center port \((x,y_2)\) and target chord \((u_2,v_2)\).

The two center-port chords share exactly the graph root \(x\):
\[
\boxed{
V(\pi_1)\cap V(\pi_2)=\{x\}.
}
\tag{4}
\]

The corresponding graph-root walk is
\[
u_1\longrightarrow x\longrightarrow u_2.
\]

The two B04 edges are tied together because their source ports come from the **same original four-root center record**.

This is the state represented by one summand of
\[
K_{\xi,\chi}.
\]

## 2. The direct chord-state theta state

C02's direct theta fixes two full physical boundary chords
\[
c_2=(X_2,Y_2),
\qquad
c_1=(X_1,Y_1),
\]
and for an internal chord
\[
c=(X,Y)
\]
uses the chord-state arm
\[
\boxed{
c_2\longrightarrow c\longrightarrow c_1.
}
\tag{5}
\]

On the clean retained theta,
\[
V(c_1),\quad V(c_2),\quad V(c)
\]
are pairwise disjoint.

The two role-switched B04 records are, with the native C04 orientation,
\[
e_{c,c_2}
=
(X_2,X,Y,Y_2),
\tag{6}
\]
and
\[
e_{c_1,c}
=
(X,X_1,Y_1,Y).
\tag{7}
\]

They share the **entire internal chord**
\[
\boxed{
\{X,Y\}.
}
\tag{8}
\]

This is exactly why (5) is a path in chord-state space: the target chord of the first transition is the source chord of the second.

That gluing rule is different from (4).

## 3. Orientation-independent impossibility of identifying one theta arm with one two-port walk

For each role-switched edge, reversing the graph orientation only swaps which of its two chord states is regarded as incoming/outgoing. It does not change the unordered pair of chord states carried by the edge.

Thus the first theta edge always carries the chord-state pair
\[
\{c_2,c\},
\]
and the second always carries
\[
\{c,c_1\}.
\]

To realize both edges as the two ports of one C08 center record, one must choose one chord state from each pair to be the two center ports.

There are four possibilities:
\[
(c_2,c),\quad
(c_2,c_1),\quad
(c,c),\quad
(c,c_1).
\tag{9}
\]

A valid C08 center-port pair must consist of two **distinct** chords sharing exactly one root, as in (4).

But on the root-private theta:

- \(c_2\) and \(c\) are endpoint-disjoint;
- \(c_2\) and \(c_1\) are endpoint-disjoint;
- \(c\) and \(c_1\) are endpoint-disjoint;
- \((c,c)\) uses the same chord twice and cannot be the two distinct ports of a four-distinct center record.

Therefore
\[
\boxed{
\text{no clean direct-theta arm is one C08 two-port walk.}
}
\tag{10}
\]

This is independent of the chosen edge orientations.

## 4. The weight types are also different

The short-theta chord measure is
\[
\boxed{
m(c)
=
\frac1{N_{g(c)}}
\#\{c':(c,c')\text{ is an exact-}t\text{ record}\}.
}
\tag{11}
\]

It is obtained by **pushing forward** exact-\(t\) record mass to the first chord.

Thus \(m(c)\) is a marginal weight. It has forgotten which exact partner \(c'\) produced the mass.

Even after refining to one actual record
\[
R=(c,c'),
\]
the elementary pushed weight is of one-record type
\[
\frac1{N_{g(R)}}.
\tag{12}
\]

By contrast, a genuine C08 two-port walk
\[
W=(r;s,u)
\]
has coefficient
\[
\boxed{
\omega(W)
=
\frac1{N_{g(r)}^2N_{g(s)}N_{g(u)}}.
}
\tag{13}
\]

This is a product of one center-record weight twice and two neighbor-record weights.

There is no identity converting the marginal (11) into (13) on the direct chord-state theta.

In particular, selecting a large \(m(c)\)-mass class does not select a comparably large \(K_{\xi,\chi}\)-matrix subfamily.

## 5. The direct role-switched edge need not be an original scalar atom edge

There is a second coefficient issue.

The chord-state edge between two arbitrary live chords
\[
c_i,\ c_j
\]
is a perfectly valid physical B04 role-switched transition, and its voltage
\[
\Phi(c_i,c_j)
\]
is genuine.

But the scalar covariance operator does not sum all such pairs of chords.

Its edges arise from specific pairs of **original exact-level records** linked through the A01/A04 Cartesian atom and deterministic two-port role map.

The short-theta construction chooses boundary/internal chords from the pushed chord measure and then forms the role-switched transition geometrically.

The record partners that certify positive \(m(c_i)\) and \(m(c_j)\) need not form the original scalar atom whose role switch equals that geometric edge.

Hence:
\[
\boxed{
\text{physical B04 transition}
\not\Rightarrow
\text{term of the scalar two-port operator}.
}
\tag{14}
\]

The retained row/line/lift labels in the theta are valid external provenance, but external provenance is not coefficient identity.

## 6. Why the voltage Parseval theorem itself remains valid

Nothing here weakens C02's modular-voltage result.

For any coefficients \(a_c\) genuinely attached to the selected chord-state arms,
\[
\frac1p\sum_\xi
\left|
\sum_c
a_c\,e_p(\xi\mathcal V_{\rm arm}(c))
\right|^2
=
\sum_c|a_c|^2
\tag{15}
\]
because the voltage residues are pairwise distinct.

The no-go is only the scalar insertion:
the coefficients naturally available from the scalar eighth are the record-centered two-port coefficients (13), not arbitrary arm coefficients indexed by (5).

Thus (15) cannot presently replace the positive Cartesian square in the scalar proof.

## 7. Correct replacement target

The selector must be built **inside the actual two-port record graph**.

A useful theorem must start from the hard-level walk measure
\[
\omega(r;s,u)
=
\frac1{N_{g(r)}^2N_{g(s)}N_{g(u)}}
\tag{16}
\]
on genuine C08 two-port walks and extract a family satisfying simultaneously:

1. one fixed ordered graph boundary \((a,b)\), or a controlled boundary square-function;
2. inherited coefficient exactly equal to (16);
3. pairwise distinct physical walk-voltage residues
   \[
   Z(W)\bmod p;
   \]
4. the same physical quotient-character label \(Q(W)\) retained;
5. no replacement of the center record by a chord marginal.

On such a family the already-existing C08 frequency
\[
e_p(\xi Z(W))
\]
gives legitimate additive Parseval directly inside
\[
K_{\xi,\chi}(a,b).
\]

This is the coefficient-correct analogue of C02's short-theta selector.

## 8. A weaker possible bridge

Alternatively, one could prove a bounded-norm lift
\[
\mathcal L:
\ell^2(\text{direct chord arms},m)
\longrightarrow
\ell^2(\text{C08 two-port walks},\omega)
\tag{17}
\]
which intertwines the physical voltage and character:
\[
Z(\mathcal L\mathcal P_c)=\mathcal V_{\rm arm}(c),
\qquad
Q(\mathcal L\mathcal P_c)=Q_{\rm arm}(c).
\]

Checkpoint 52 shows that \(\mathcal L\) cannot be the identity/inclusion map.

Any such bridge must add an actual center record and its second port and must account for the corresponding reciprocal-row factors.

Absent such a bounded lift, the direct theta remains a structural inverse object rather than a scalar operator submatrix.

## 9. Verdict

**PROVED:** the clean direct chord-state theta and the C08 record-centered two-port walk are different state types.

**PROVED:** their natural weights are different:
\[
m(c)
\quad\text{versus}\quad
N_r^{-2}N_s^{-1}N_u^{-1}.
\]

**REFUTED:** “the weighted short theta is already a literal submatrix of \(K_{\xi,\chi}\) with the same coefficients.”

**NEXT:** construct the voltage-rainbow selector directly in the genuine two-port walk measure, or prove a bounded coefficient-correct lift from chord-state arms to two-port walks.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
