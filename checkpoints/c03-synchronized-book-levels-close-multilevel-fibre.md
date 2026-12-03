# C03 checkpoint 25 — the multi-level closing exact level is already retained by the synchronized-book wedge

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED integration interface / local \(4n\to M^{o(1)}\) fibre collapse. Scalar eighth remains OPEN.

Checkpoint 24 reduces the live cancellation coordinate to the non-coboundary branch and asks whether C04 checkpoint 17's extra “closing exact switched level” is already present in the mixed-colour synchronized-book carrier.

It is.

For every row-normalized Cartesian wedge
\[
(s,r,u)
\]
from C04 checkpoint 13, the A04 switch gives two synchronized rooted books. On either book, if the center chord is \(c\) and the two leaf chords are \(d,e\), the exact crossed levels
\[
m_s=\omega(c)-\omega(d),
\qquad
m_u=\omega(c)-\omega(e)
\]
are already deterministic labels of the two original covariance atoms.

When the three physical chords \(c,d,e\) are role-switched into C04's multi-level B04 triangle, its three exact B04 edge levels are
\[
\boxed{
-m_s,\qquad m_s-m_u,\qquad m_u.
}
\]

Hence the closing exact level in checkpoint 17 is not a new coordinate and costs no multiplicity to retain.

Combining this identity with C04 checkpoint 17 and the binary cubic chord-score fibre gives:

\[
\boxed{
\text{fixed two-chord prefix}
+\text{fixed nonzero voltage}
+\text{the already-retained closing book level}
\Longrightarrow
M^{o(1)}
\text{ physical closings}.
}
\]

The same statement holds simultaneously on the synchronized minus book, with the original reciprocal row weights unchanged.

## 1. Synchronized-book notation

Fix one original same-\(t\) center record
\[
r=(c,c')
\]
and two endpoint-disjoint outer records
\[
s=(d,d'),
\qquad
u=(e,e').
\]

Write the physical chord score as
\[
\omega(a,b)=P(a)-P(b).
\]

C04 checkpoint 13 gives the two synchronized books
\[
(c,d),\ (c,e)
\]
and
\[
(c',d'),\ (c',e').
\]

Define the exact crossed book levels
\[
\boxed{
m_s=\omega(c)-\omega(d),
\qquad
m_u=\omega(c)-\omega(e).
}
\tag{1}
\]

Because the original records all lie at the same exact native level \(t\),
\[
\omega(c)-\omega(c')
=
\omega(d)-\omega(d')
=
\omega(e)-\omega(e')
=
t.
\]
Therefore
\[
\boxed{
\omega(c')-\omega(d')=m_s,
\qquad
\omega(c')-\omega(e')=m_u.
}
\tag{2}
\]

Thus the plus and minus books carry the same exact pair
\[
(m_s,m_u).
\]

## 2. Role-switched B04 triangle levels

Use C04 checkpoint 16's convention for three physical chords
\[
c_1=c,\qquad c_2=d,\qquad c_3=e,
\]
with chord scores
\[
W_i=\omega(c_i).
\]

The role-switched B04 exact level on the oriented edge \(i\to j\) is
\[
t_{ij}=-(W_i-W_j).
\tag{3}
\]

From (1),
\[
W_d=W_c-m_s,
\qquad
W_e=W_c-m_u.
\tag{4}
\]

Hence
\[
\boxed{
t_{12}
=
-(W_c-W_d)
=
-m_s,
}
\tag{5}
\]
\[
\boxed{
t_{23}
=
-(W_d-W_e)
=
m_s-m_u,
}
\tag{6}
\]
and
\[
\boxed{
t_{31}
=
-(W_e-W_c)
=
m_u.
}
\tag{7}
\]

Therefore the entire switched-level vector of the B04 triangle is determined by the two synchronized-book levels:
\[
\boxed{
(t_{12},t_{23},t_{31})
=
(-m_s,\ m_s-m_u,\ m_u).
}
\tag{8}
\]

The sum is automatically zero:
\[
t_{12}+t_{23}+t_{31}=0.
\tag{9}
\]

This is the exact multi-level consistency relation.

## 3. The closing level in checkpoint 17 is already present

Fix the ordered prefix
\[
(c_1,c_2)=(c,d)
\]
and regard \(e=c_3\) as the closing chord.

C04 checkpoint 17 calls
\[
t_{31}=-(W_3-W_1)
\]
the closing switched exact level.

Equation (7) gives
\[
\boxed{
t_{31}=m_u.
}
\tag{10}
\]

But \(m_u\) is already the exact crossed level attached to the original wedge arm \((r,u)\).

So retaining the closing level introduces:

- no new physical choice;
- no new phase-slice multiplicity;
- no new row population;
- no new normalization factor.

It is a deterministic function of the existing physical atom.

Likewise, choosing the other leaf as the closer makes the closing level \(m_s\), also already retained.

## 4. Local closing fibre becomes subpower

C04 checkpoint 17 proves
\[
\text{fixed prefix }(c,d)
+\text{fixed voltage }H
\Longrightarrow
\le4n
\text{ closing chords }e.
\]

It then observes that fixing the closing exact level
\[
t_{31}
\]
reduces this to \(M^{o(1)}\), because
\[
t_{31}=-(\omega(e)-\omega(c))
\]
prescribes the exact binary cubic chord score
\[
\boxed{
\omega(e)=\omega(c)-t_{31}.
}
\tag{11}
\]

The uniform binary cubic difference theorem gives
\[
\boxed{
\#\{e\in A^2:\omega(e)=\omega(c)-t_{31}\}
\le M^{o(1)}.
}
\tag{12}
\]

Using (10), the already-retained label \(m_u\) supplies exactly this datum.

Therefore
\[
\boxed{
(c,d),\ H,\ m_u
\text{ fixed}
\Longrightarrow
M^{o(1)}
\text{ physical }e.
}
\tag{13}
\]

No use of the coarser \(4n\) bound is needed after the synchronized-book labels are retained.

## 5. The minus book gives the same constraint

On the synchronized minus book use the triangle
\[
c_1'=c',\qquad c_2'=d',\qquad c_3'=e'.
\]

By (2), its score differences are again
\[
m_s,\qquad m_u.
\]

Hence its switched levels are also
\[
\boxed{
(-m_s,\ m_s-m_u,\ m_u).
}
\tag{14}
\]

Thus one wedge produces two synchronized B04 triangles with the **same full switched-level vector**.

This is stronger than retaining one closing level on one side: any later paired B09/A04 argument may keep the same exact level coordinate simultaneously in both books.

## 6. Original row normalization is unchanged

C04 checkpoint 13 proves that, after the center record \(r\) is fixed, the switch
\[
s\leftrightarrow((c,d),(c',d'))
\]
and similarly for \(u\) is physically bijective.

Therefore the original wedge weight
\[
\boxed{
\frac1{N_g^2N_{h(s)}N_{h(u)}}
}
\tag{15}
\]
is transported exactly.

Refining by
\[
(m_s,m_u)
\]
only partitions the already-existing wedge atoms. It does not duplicate them.

Consequently the local fibre collapse (13) is fully compatible with the genuine row weights.

## 7. Interaction with the affine-centre colours

Each wedge arm also carries its exact affine-centre colour
\[
(\tau,z,\Theta).
\]

Checkpoint 23–24 show that:

- \(z=\Delta\Tau\) is a support coordinate / coboundary, not a cancellation variable;
- cross-\(\eta\) interaction is the live Mellin obstruction.

Checkpoint 25 adds that the non-coboundary B04 triangle built from the same wedge already retains the exact switched-level vector (8).

So the live mixed-colour triangle may be refined simultaneously by
\[
\boxed{
(z_s,\eta_s,m_s;\ z_u,\eta_u,m_u)
}
\tag{16}
\]
with no representation loss.

Any local nonzero-voltage completion after fixing the two-edge prefix and one of the book levels is subpower.

## 8. What remains global

Checkpoint 25 removes the local \(n\)-factor from C04 checkpoint 17.

It does **not** bound the number of different exact level pairs
\[
(m_s,m_u)
\]
that can occur globally.

Indeed C04 checkpoint 13 already proves that a heavy rooted book is broad in exact crossed level.

Therefore the remaining problem is now purely an aggregation problem across many deterministic level pairs, not a closing-fibre problem.

The next target should preserve the exact pair
\[
(m_s,m_u)
\]
as a Hilbert/direct-sum label as long as possible, rather than summing it before the non-coboundary voltage is used.

## 9. Exact successor

The sharp next audit is:

> determine whether the current paired B09 / A02 operator already treats \((m_s,m_u)\) as orthogonal/direct-sum coordinates through the multi-level voltage step.

If yes, the non-coboundary branch inherits the subpower local closing fibre (13) at no summation loss.

If not, identify the first coalescence map in
\[
(m_s,m_u)
\]
and attack that map directly.

Do not reopen:

- the \(4n\) closing fibre;
- fixed affine-centre colour multiplicity;
- \(z\)-Fourier orthogonality;
- phase-slice counting.

## 10. Verdict

**PROVED:** the synchronized-book levels determine the full B04 triangle level vector by (8).

**PROVED:** the closing exact level is already an original deterministic book label.

**PROVED:** fixed prefix + fixed voltage + retained closing book level has \(M^{o(1)}\) physical closing fibre with exact row weights preserved.

**NEXT:** audit aggregation across \((m_s,m_u)\), not local completion.
