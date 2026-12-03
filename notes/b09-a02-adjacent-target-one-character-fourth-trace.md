# B09/A02 — adjacent-target one-character holonomy saves the missing source-pair power

**Branch:** `research/b09-a02-moving-denominator-scalar-source-20261204-v2`  
**Status:** PROVED arithmetic/support theorem.  On the actual one-character B09 quotient kernel, restricting the two target chords in a fourth-trace rectangle to share one physical root improves the general (O(n^7)) holonomy count to (O(n^6)).  At the native atom cap this is exactly the (n^{-2+o(1)}) fourth-trace scale.

This is the first direct use of the genuine A05 closed-cycle adjacency that
beats the one-character source-pair aggregation loss.

It uses no extra character, no B04 voltage projector, no denominator
freezing, and no row replacement.

---

## 1. Input: the actual one-character holonomy theorem

Let
[
	heta(c,d)=lambda(c,d)/mu(c,d)
]
be the physical B09 quotient phase on the clean nonzero chart.

C04 proves the following rooted theorem.

For two distinct clean source chords
[
c_1
e c_2
]
and one prescribed target value
[
C
e0,
]
the equation
[
rac{	heta(c_2,d)}{	heta(c_1,d)}=C
]
has at most
[
8n
]
physical target chords (din A^2), after the already-paid exceptional
loci are removed.

The same theorem holds after interchanging source and target roles.
Therefore for two distinct clean target chords
[
d_1
e d_2
]
and one prescribed source value, the corresponding reverse level set has
at most
[
8n
]
physical source chords.

This reverse statement is exactly what is needed below.

---

## 2. Target pairs sharing a physical root have only (O(n^3)) support

Let
[
mathcal Csubseteq A^2
]
be any set of oriented physical chords.

Define
[
mathcal A_{m sh}
=
{(d_1,d_2)inmathcal C^2:
d_1,d_2	ext{ share at least one physical root}}.
]

Then
[
oxed{
|mathcal A_{m sh}|ll n^3.
}
	ag{1}
]

Indeed, choose:

1. the common physical root: at most (n) choices;
2. the other endpoint of (d_1): at most (n);
3. the other endpoint of (d_2): at most (n);
4. which endpoint position carries the common root in each oriented chord:
   only four choices.

Repeated/equal chords only reduce the count up to the same absolute
constant.

No modular or ambient-field count is used.

---

## 3. One-character holonomy rectangles with adjacent targets

Consider clean physical rectangles
[
(c_1,c_2;d_1,d_2)
]
surviving the actual multiplicative-character average:
[
oxed{
rac{	heta(c_1,d_1)	heta(c_2,d_2)}
{	heta(c_1,d_2)	heta(c_2,d_1)}
=1.
}
	ag{2}
]

Equivalently,
[
rac{	heta(c_2,d_2)}{	heta(c_1,d_2)}
=
rac{	heta(c_2,d_1)}{	heta(c_1,d_1)}.
]

Assume additionally
[
(d_1,d_2)inmathcal A_{m sh}.
]

We count the surviving rectangles.

### 3.1 Distinct target chords

Fix an ordered pair
[
d_1
e d_2
]
sharing one physical root.

Choose (c_1): at most
[
n^2
]
physical chords.

Now regard (2) in the reverse orientation, with (d_1,d_2) as the two
fixed source objects and (c_2) as the moving target object.

The reverse rooted one-character theorem leaves at most
[
8n
]
choices for (c_2).

Using (1),
[
oxed{
#{
(c_1,c_2;d_1,d_2):
d_1
e d_2, d_1cap d_2
earnothing, H_	heta=1
}
ll
n^3cdot n^2cdot n
=
n^6.
}
	ag{3}
]

### 3.2 Equal target chords

If
[
d_1=d_2,
]
the multiplicative holonomy is automatically one.

There are at most
[
n^2
]
choices for the common target chord and at most
[
n^4
]
ordered source pairs.

Hence
[
oxed{
#{d_1=d_2, H_	heta=1}
ll n^6.
}
	ag{4}
]

Combining (3)--(4),
[
oxed{
#{
(c_1,c_2;d_1,d_2):
d_1cap d_2
earnothing, H_	heta=1
}
ll
n^6.
}
	ag{5}
]

This gains exactly one full power relative to the unrestricted
one-character (O(n^7)) rectangle count.

---

## 4. Weighted fourth-trace consequence

Let
[
M_chi(c,d)
=
A_{cd}chi(	heta(c,d))
]
on an arbitrary clean physical mask, with
[
|A_{cd}|lealpha.
]

Restrict the fourth trace to the target-adjacent sector:
[
mathcal T_{m adj}(chi)
=
sum_{substack{
c_1,c_2,d_1,d_2\
d_1cap d_2
earnothing
}}
A_{c_1d_1}overline{A_{c_2d_1}}
A_{c_2d_2}overline{A_{c_1d_2}}
,
chi(H_	heta).
]

Average over the one actual multiplicative character family.

Orthogonality retains only (2), so by (5)
[
oxed{
rac1{p-1}
sum_chi
|mathcal T_{m adj}(chi)|
ll
alpha^4n^6.
}
	ag{6}
]

Equivalently, for the positive adjacent-target contribution to the
character-averaged fourth Schatten trace,
[
oxed{
rac1{p-1}
sum_chi
|M_chi|_{S_4,m adj}^4
ll
alpha^4n^6.
}
	ag{7}
]

At the genuine conditional atom scale
[
alphale n^{-2+o(1)},
]
this becomes
[
oxed{
rac1{p-1}
sum_chi
|M_chi|_{S_4,m adj}^4
ll
n^{-2+o(1)}.
}
	ag{8}
]

This is the same fourth-trace scale previously available only after a
second independent character or a genuine extra voltage selector.

Here the missing power comes solely from **physical target adjacency**.

---

## 5. Why A05 cycles supply exactly this adjacency

C05 writes one native B09 edge as
[
e_i=(D_i,C_i,A_i,B_i)
]
with graph/target chord
[
d_i=(C_i,D_i)
]
and target graph gap
[
r_i=C_i-D_i.
]

A genuine A05 closed graph word is a sequence of such graph edges.  Two
consecutive edges share the graph vertex
[
X_{i+1}.
]

In the traversal notation of
`notes/integrator-two-transition-cycle-code.md`,
the distinguished target chord is exactly the selected graph edge
[
d_i=(X_{i+1},X_i)
]
up to the fixed traversal orientation.

Therefore consecutive distinguished B09 target chords on every A05 cycle
satisfy
[
oxed{
d_icap d_{i+1}
earnothing.
}
	ag{9}
]

This is not a surrogate shared-root relation: it is the literal graph
closure used by the graph-gap Fourier identity.

Hence the signed cycles extracted in
`b09-a02-signed-amplitude-cycle-extraction.md`
live on the target-adjacent support of (5)--(8).

---

## 6. Extra exact midpoint information only helps

For adjacent A05 edges, the repository also proves
[
D_i
=
P(d_i^{m comp})-P(c_{i+1}^{m comp})
=
rac{Sigma_{i+1}-Sigma_i}{2}.
]

Fixing both exact midpoint labels
[
(Sigma_i,Sigma_{i+1})
]
reduces the two-edge physical path fibre to
[
M^{o(1)}.
]

None of this was used in the (n^6) count.

Thus any later refinement by:

- exact midpoint (Sigma);
- cross-transition row (ho);
- exact lift;
- B03 path code;
- A02 code;
- original row dyad;
- endpoint-disjointness/root privacy

can only thin the adjacent-target fourth trace.

The bound (8) is therefore stable under all current physical decorations.

---

## 7. Relation to the shared-projector barrier

The gain in (8) is **not** the graph-gap Fourier (p^{-1}).

The shared-projector barrier remains valid: one common gap projector alone
is normalization-neutral after scalar synthesis.

The present saving is different:

[
oxed{
	ext{closed physical graph}
Longrightarrow
	ext{adjacent target chords share a true root}
Longrightarrow
n^4	ext{ target-pair support becomes }n^3
Longrightarrow
	ext{one-character trace gains one }n.
}
]

This is a genuine geometry/codegree gain between physical ports.

Therefore it survives the objection that killed a second use of the same
Fourier projector.

---

## 8. Exact remaining interface

What is now proved is the arithmetic fourth-trace theorem required on any
stage whose two target states are consecutive edges of one genuine A05
closed word.

The remaining proof-order task is smaller:

> rewrite one adjacent two-edge slice of the signed closed-cycle moment from
> `b09-a02-signed-amplitude-cycle-extraction.md` as the actual
> one-character fourth-trace / (TT^ast) contraction to which (8)
> applies, while keeping the other cycle edges as Hilbert diagonal
> coordinates.

Closed-word Hilbert placement already proves that all nondistinguished
edges may be retained as Hilbert coordinates without copy loss.

Thus no new arithmetic fibre theorem is needed for this interface.

---

## 9. Verdict

**PROVED**
[
oxed{
#{H_	heta=1, d_1cap d_2
earnothing}
ll n^6.
}
]

**PROVED at native atom scale**
[
oxed{
mathbb E_chi
|M_chi|_{S_4,m adj}^4
ll n^{-2+o(1)}.
}
]

**KEY POINT**
The missing one-character power is recovered by literal A05 target
adjacency, not by a second character, denominator freezing, or a reused
projector.
