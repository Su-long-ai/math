# C08 checkpoint 28 — CP31 triangle monodromy does not directly intertwine with the two-port common-boundary C4

**Status: PROVED typing obstruction / correction to checkpoint 27 integration plan. Scalar eighth remains OPEN.**

Checkpoint 27 proves a genuine \(n^{-2+o(1)}\) structural delocalization on a near-uniform hard level by applying C04 checkpoints 16 and 31 to a carrier of nearly \(n^2\) distinct selected physical chords.

That saving is real.

However it does **not** directly act on the current C08 two-port common-boundary four-edge word. The reason is geometric, not normalization.

A C02 two-port walk has native graph form
\[
a\longrightarrow x\longrightarrow b,
\]
and a common-boundary pair of walks is the physical \(C_4\)
\[
a-x-b-\bar x-a.
\]

C04 checkpoint 16's clean triangle theorem instead requires three physical chords with six distinct endpoints. Any three native graph edges of the common-boundary \(C_4\) share graph vertices, so they are not a checkpoint-16 clean triangle. The same obstruction persists if one uses the two target-port chords: across the two walks they have first endpoints \(a,a,b,b\), so any three contain a repeated boundary root.

Therefore the checkpoint-31 map
\[
(c_1,c_2;c_3)\mapsto(X_3,\mathcal H(c_1,c_2,c_3))
\]
cannot simply be inserted before the second common-boundary Cauchy without adding a genuinely new independent chord/record coordinate.

Checkpoint 27 remains a valid structural theorem on the same hard exact level, but its \(1/N\) saving is not yet an operator saving for the current C08 \(C_4\) collision.

---

## 1. Exact two-port geometry

For a center record
\[
r=(x_1,x_2;y_1,y_2),
\]
C02 checkpoint 23 fixes
\[
x=x_1
\]
and ports
\[
\pi_1=(x,y_1),\qquad \pi_2=(x,y_2).
\]

For outer records \(s,u\), the deterministic crossed target chords are
\[
d_1=(a,v_1),\qquad d_2=(b,v_2),
\]
and the native graph walk is
\[
a\to x\to b.
\]

A second walk through \(\bar r\) with the same ordered boundary has target chords
\[
d_1'=(a,v_1'),\qquad d_2'=(b,v_2')
\]
and native graph walk
\[
a\to \bar x\to b.
\]

Thus the common-boundary word contains the four native graph chords
\[
(a,x),\ (x,b),\ (a,\bar x),\ (\bar x,b),
\]
and the four target-port chords
\[
(a,v_1),\ (b,v_2),\ (a,v_1'),\ (b,v_2').
\]

---

## 2. Native graph edges cannot form a CP16 clean triangle

Every triple chosen from the four graph edges of
\[
a-x-b-\bar x-a
\]
contains shared graph endpoints. In fact a three-edge subset is a length-three path or a three-edge star-like subgraph of the \(C_4\).

C04 checkpoint 16 removes shared-endpoint triples before asserting
\[
N^3(1-o(1))
\]
nonzero-holonomy clean triangles. Its exact factorization is stated for three chords
\[
c_i=(X_i,Y_i)
\]
with six endpoints distinct on the clean branch.

Therefore no three native graph edges of one common-boundary word lie in that clean CP16 support.

---

## 3. Target-port chords have the same obstruction

The four target chords have graph-side endpoints
\[
a,b,a,b.
\]

By pigeonhole, any three target chords contain two with the same first endpoint. Hence they also fail the six-endpoint clean condition used in CP16.

This is not repaired by endpoint-disjointness of the original eight-root covariance atom: the repeated roots \(a,b\) are intentional common-boundary graph roots created by the two-port amplification.

---

## 4. Source-port chords also fail

The two source ports of one walk are
\[
(x,y_1),\qquad(x,y_2),
\]
and those of the second walk are
\[
(\bar x,\bar y_1),\qquad(\bar x,\bar y_2).
\]

Any triple containing both ports from one center repeats \(x\) or \(\bar x\). Since a three-chord choice from four ports necessarily chooses two from one center, every such triple again has a repeated endpoint.

So none of the three natural chord realizations of the two-port \(C_4\) supplies CP16's clean triangle without adding further independent data.

---

## 5. Consequence for checkpoint 27

Checkpoint 27 used a distinct selected-chord carrier obtained from nearly \(n^2\) original exact-\(t\) records. On that carrier, CP16/31 legitimately give
\[
\sum_{z,H}T_{z,H}^2
\ll
n^{-2+\varepsilon+o(1)}
\left(\sum_{z,H}T_{z,H}\right)^2.
\]

That theorem remains correct.

What fails is the proposed immediate identification of those triangle cells with the existing C08 common-boundary four-word cells.

The two constructions live on the same hard exact level but on different multilinear objects:

- C08 current collision: pair of length-two walks, degree four in walk edges;
- CP16/31 monodromy: triple of clean independent physical chords.

A new third independent record/chord coordinate, or a different invariant native to the \(C_4\), is required to transfer the \(1/N\) gain.

---

## 6. Correct successor

The highest-value compatible invariant is already present in the two-port object itself.

Each walk carries the genuine physical label
\[
(Z,Q)
=
(\text{multi-level walk voltage},\text{B09 quotient phase}),
\]
and the common-boundary word carries the relative label
\[
(H,\nu).
\]

C01/C07 prove that the fixed-center walk-label map is generically bounded-fibre and that one prescribed relative \((H,\nu)\) gives subpower opposite-walk degree.

Therefore the compatible successor is:

> on the near-uniform hard level, prove a **structural delocalization of the walk labels \((Z,Q)\)** inside the actual C02 two-port walk family, retaining center and ordered boundary as Hilbert coordinates.

A \(1/N\)-type walk-label collision saving with \(N\asymp n^2\) would provide exactly the \(p^{-1}\) factor required by checkpoint 25 without changing the multilinear object.

No CP16 triangle should be inserted into the C08 \(C_4\) unless an explicit third-chord intertwiner is first proved.
