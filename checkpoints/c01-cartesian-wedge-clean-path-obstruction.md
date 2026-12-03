# C01 checkpoint 19 — a Cartesian wedge cannot directly become a clean two-edge B03 path by one B09 role switch

**Status: PROVED geometric obstruction.**

Checkpoint 18 repairs the exact-level problem by introducing the
multi-level B04 voltage.  There is nevertheless a second, independent
obstruction to the direct C04 checkpoint-12 successor.

Consider a Cartesian wedge of same-\(t\) four-root records
\[
s-r-u
\]
with the middle record \(r\) shared by the two atom edges.  Assume the
three records are pairwise physical-root-disjoint outside this intended
record-level incidence, i.e. their twelve roots are distinct.  This is the
generic sector after the already-paid shared-root deletions.

Then:

\[
\boxed{
\text{choosing one B09 switched four-root transition from each atom edge
cannot produce a clean B03/A05 length-two physical path.}
}
\]

The obstruction is purely combinatorial and survives even if the two
switched exact levels are allowed to differ.

---

## 1. B09 decomposition of one atom edge

Write the middle same-\(t\) record as two directed physical chords
\[
r=(c,c'),
\qquad
c=(x,y),\quad c'=(x',y'),
\]
with
\[
\omega(c)-\omega(c')=t,
\qquad
\omega(a,b)=P(a)-P(b).
\]

Write an outer record
\[
s=(d,d'),
\qquad
d=(u,v),\quad d'=(u',v').
\]

The B09/A04 switch dictionary decomposes the eight-root atom into
\[
R_+(r,s)=(c,d)=(x,y,u,v)
\tag{1}
\]
and
\[
R_-(r,s)=(d',c')=(u',v',x',y').
\tag{2}
\]

Thus:

- \(R_+\) uses exactly the two roots of the middle chord \(c\);
- \(R_-\) uses exactly the two roots of the other middle chord \(c'\);
- the two middle chords are disjoint on the cleaned four-root sector.

For the second atom \((r,u)\), the analogous two transitions share the
same \(c\) or the same \(c'\), respectively.

A mixed choice \(R_+\) from one atom and \(R_-\) from the other shares no
middle physical root at all.

---

## 2. All B04 graph-edge choices inside one four-root transition

Take one four-root transition
\[
(c,d)=(x,y,u,v)
\]
with scalar
\[
P(x)-P(y)-P(u)+P(v).
\]

Its positive-sign roots are
\[
\{x,v\},
\]
and its negative-sign roots are
\[
\{y,u\}.
\]

A B04 graph edge is one positive-negative pair; the unused positive and
negative roots are the companion pair.

Therefore the four possible unordered graph-edge supports are exactly
\[
\{x,y\},\quad
\{u,v\},\quad
\{x,u\},\quad
\{y,v\}.
\tag{3}
\]

They are:

1. the middle chord \(c=\{x,y\}\);
2. the outer chord \(d=\{u,v\}\);
3. one crossed edge \(\{x,u\}\), whose companion pair is \(\{y,v\}\);
4. the other crossed edge \(\{y,v\}\), whose companion pair is
   \(\{x,u\}\).

Orientation reversal does not change these root supports.

---

## 3. Two transitions sharing one middle chord

Now take
\[
R_+(r,s)=(x,y,u_1,v_1),
\qquad
R_+(r,u)=(x,y,u_2,v_2),
\tag{4}
\]
where all six roots
\[
x,y,u_1,v_1,u_2,v_2
\]
are distinct except for the intended shared middle chord \(x,y\).

We exhaust the possibilities for obtaining two adjacent clean graph
edges.

### A. Both graph edges are the middle chord

Then both graph edges are
\[
\{x,y\}.
\]
They are the same edge, not a simple two-edge path.

### B. Both graph edges are outer chords

They are
\[
\{u_1,v_1\},
\qquad
\{u_2,v_2\}.
\]
On the outer-root-disjoint sector they have no common graph vertex.

### C. Both graph edges are crossed

For the graph edges to share a middle graph root, they must use the same
one of \(x,y\).

If both use \(x\), they are
\[
\{x,u_1\},
\qquad
\{x,u_2\}.
\]
But their companion pairs are
\[
\{y,v_1\},
\qquad
\{y,v_2\},
\]
so the physical root \(y\) is repeated as a companion on both edges.

If both use \(y\), the same argument repeats \(x\) in both companion
pairs.

Thus the only crossed-edge graph wedge has an unavoidable repeated
companion root.

### D. One graph edge is the middle chord, the other is crossed

Suppose the first graph edge is
\[
\{x,y\}
\]
and the second is
\[
\{x,u_2\}.
\]
The second companion pair contains
\[
y.
\]
Hence one root is simultaneously a graph vertex of the first edge and a
companion root of the second.

The other choices are symmetric.

This violates the B03/A05 clean-path requirement that companion roots be
private and avoid the graph vertices except for the intended adjacent
graph endpoint.

### E. One graph edge is outer and the other crossed

On the outer-root-disjoint sector, the outer edge
\[
\{u_1,v_1\}
\]
has no root in common with the crossed edge
\[
\{x,u_2\}
\quad\text{or}\quad
\{y,v_2\}.
\]
So there is no adjacency.

These cases exhaust (3).

Therefore no clean length-two path is obtained.

---

## 4. The \(R_-\) half is identical; mixed signs do not help

If both atom edges use their \(R_-\) transitions, the shared middle chord
is
\[
c'=(x',y')
\]
rather than \(c\), and the same proof applies verbatim.

If one atom uses \(R_+\) and the other uses \(R_-\), their middle-root
supports are \(c\) and \(c'\), which are disjoint in the four-distinct
middle record.  With outer records root-disjoint, the two selected
four-root transitions have no common physical root and therefore cannot
form adjacent graph edges.

Thus all sign choices are covered.

---

## 5. Relation to the already-paid shared-root sector

C04 checkpoint 12 notes that its two outer records need not themselves be
endpoint-disjoint.

If the outer records share a physical root, two role-switched graph edges
can sometimes meet through that outer overlap.

But this is not the generic interface sought by the successor:

- the large scalar program has already paid shared-root covariance sectors;
- C04's target explicitly asks either for a bounded-multiplicity clean
  role path or for the failure to be charged to repeated physical-root /
  repeated-role concentration.

Checkpoint 19 proves that after removing precisely those repeated-root
exceptions, the **direct two-edge path alternative is impossible**.

So the failure is not a rare exceptional colour.  It is the generic
geometry of a shared-record Cartesian wedge.

---

## 6. Combined conclusion with checkpoint 17

Two independent claims in the naive direct-gluing picture fail:

1. **exact level:** the two role-switched edges need not share one exact
   level (checkpoint 17);
2. **root privacy:** even allowing different levels, two single switched
   transitions cannot form a clean length-two path on the generic
   root-disjoint sector (this checkpoint).

Therefore a correct transport needs more than a finite pairing choice.

\[
\boxed{
\text{At least one additional bridge / role layer is necessary.}
}
\]

---

## 7. Correct successor: shortest clean bridge

The next concrete problem is now finite and local.

Use the full middle record
\[
r=(c,c')
\]
rather than only one of its two chords.  Search for the shortest sequence
of B09/B04 transitions which

1. starts in an outer record \(s\);
2. enters through one middle chord \(c\);
3. uses one genuine transition involving both halves of \(r\) or an
   allowed one-record role square;
4. exits through \(c'\) to the other outer record \(u\);
5. has no repeated companion root and only intended adjacent graph-root
   overlaps.

B04 checkpoint 02 warns that a one-record square/detour is a universal
group-like component and supplies no new holonomy by itself.  Therefore
such a bridge may be used only for **geometric routing**; the arithmetic
invariant must still come from the two independent atom edges.

The minimum plausible carrier is a length-three or length-four
multi-level clean path.

If no such clean bridge exists, the Cartesian-wedge route should be
abandoned in favour of transporting the broad C02 code into the
independently extracted A05 fixed-level theta.

No global STATUS.md or HANDOFF.md edit is made.
