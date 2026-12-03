# C02 checkpoint 08 — one canonical B03 label is the correct coarse projected state

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED first-prime interface / same-label cut. Scalar eighth remains open.

This checkpoint imports the corrected C04 lesson into C02.

Two canonical B03 full labels determine all chord invariants and therefore
determine the projected defect \(h\); using the two-label code as the shared
C02 state over-refines the problem and deletes the off-diagonal.

A **single** canonical full label is different.  It keeps \(h\) free, obeys
an exact affine carry equation, and has only linear global multiplicity at
one exact scalar level.  Consequently the whole same-single-label sector is
already at the raw scalar fifth scale whenever the existing first-prime
selection assigns only subpower-many labels to one physical record.

No new first-prime selection theorem is claimed here.  The statement applies
on any cleaned first-prime-colored subfamily already produced by A01/B09 or
another legitimate inverse.

## 1. Signed record coordinates

For a physical four-root transition
\[
r=(x,y,z,w)
\]
write
\[
j=x-y,\qquad j'=z-w,
\]
\[
q=P[x,y],\qquad q'=P[z,w].
\]
Then its exact signed cubic level is
\[
t=P(x)-P(y)-P(z)+P(w)
=jq-j'q',
\tag{1}
\]
and its ordinary projected defect is
\[
h=x-y-z+w=j-j'.
\tag{2}
\]

Work in one cleaned first-prime cell with
\[
p\mid t,\qquad t\ne0,\qquad p\nmid j',
\tag{3}
\]
and the usual p-unit genericity.

Let
\[
a\in\{1,\dots,p-1\}
\]
be the canonical residue
\[
j\equiv a j'\pmod p.
\tag{4}
\]
Since \(p\mid t\), also
\[
q'\equiv a q\pmod p.
\tag{5}
\]

Define the **single** canonical B03 full label
\[
\boxed{
\lambda=(p,a,U,V),
}
\tag{6}
\]
where
\[
U=\frac{j-a j'}p,
\qquad
V=\frac{q'-a q}p.
\tag{7}
\]

Only the first canonical direction \((1,a)\) is retained.  The second
direction \((1,a-p)\) from C04 is deliberately not added to the shared
state.

## 2. Exact carry line and projected-defect variation

Equations (7) give
\[
j=a j'+pU,
\qquad
q'=a q+pV.
\tag{8}
\]
Substitute into (1):
\[
\begin{aligned}
t
&=(a j'+pU)q-j'(a q+pV)\\
&=p(Uq-j'V).
\end{aligned}
\]
Hence
\[
\boxed{
\frac tp=Uq-j'V.
}
\tag{9}
\]

At the same time,
\[
\boxed{
h=(a-1)j'+pU.
}
\tag{10}
\]

Thus for fixed
\[
(p,t,a,U,V)
\]
the remaining chord variables \((j',q)\) lie on one exact affine line
\[
Uq-Vj'=\frac tp,
\tag{11}
\]
while the projected defect varies affinely with \(j'\).

This is exactly the qualitative property a valid C02 shared state needs:
\[
\boxed{
\lambda\text{ does not determine }h.
}
\tag{12}
\]

By contrast, adjoining the second canonical full label recovers
\((j,j',q,q')\), hence \(h=j-j'\), and is therefore invalid as a common
different-\(h\) codegree state.

## 3. Global fixed-level fibre of one single label is only linear

B03's exact-lift theorem gives, for one fixed physical anchor in a prescribed
slot and fixed
\[
(p,t,a,U,V),
\]
at most four physical records.

Summing over the at most \(n\) possible physical anchors gives
\[
\boxed{
m(p,t,\lambda)
:=
\#\{r:\text{record }r\text{ realizes }(p,t,\lambda)\}
\le4n.
}
\tag{13}
\]

The rooted version is stronger:
for one fixed physical root in one prescribed slot,
\[
m_{\rm root}(p,t,\lambda)\le4.
\tag{14}
\]

Linear global multiplicity is sharp in scale and is compatible with the
known B08/A08 matching controls.  No sublinear single-label theorem is used.

## 4. The same-single-label projected sector is fifth-scale

Suppose a cleaned first-prime assignment associates each physical signed
record with at most \(M^{o(1)}\) admissible prime/color labels; in particular
this covers a deterministic first-prime choice.

Partition the record family by
\[
(p,t,\lambda).
\]
The number of ordered pairs of records lying in the same cell is
\[
\sum_{p,t,\lambda}m(p,t,\lambda)^2.
\]
Using (13),
\[
\sum_{p,t,\lambda}m(p,t,\lambda)^2
\le
4n
\sum_{p,t,\lambda}m(p,t,\lambda).
\tag{15}
\]

There are at most \(n^4\) ordered four-root records before generic
restrictions, and the admissible prime-label overlap is \(M^{o(1)}\).
Therefore
\[
\boxed{
\sum_{p,t,\lambda}m(p,t,\lambda)^2
\ll M^{o(1)}n^5.
}
\tag{16}
\]

Endpoint-disjointness, distinct projected defects \(h\ne h'\), A02 code
conditions, and every other positive restriction only decrease this count.

Hence:

> **Same-single-label cut.**  
> On any legitimate bounded-overlap first-prime-colored transfer of C02,
> the entire endpoint-disjoint same-level sector in which the two physical
> records share the same canonical single B03 label \((p,a,U,V)\) is already
> at the raw scalar fifth scale.

The statement is deliberately about the raw C02 count.  It does not replace
the finer \(n^3\) row-normalized A01 covariance target.

## 5. A fixed-power survivor is label-off-diagonal

After removing (16), any fixed-power raw C02 excess that has been
legitimately transported to the first-prime branch may be assumed to satisfy
\[
\boxed{
\lambda(r)\ne\lambda(r')
}
\tag{17}
\]
on its surviving record pairs.

This is precisely the regime where C04's two-distinct-label rigidity becomes
relevant:
two nonparallel full labels have at most four common physical records, while
parallel distinct normalized labels have no common record.

The important logical order is:

1. use **one** canonical label as the coarse shared C02 state;
2. pay the same-label sector by the linear fibre (13);
3. only after two distinct coarse states are present may the
   \(K_{2,5}\)-free / refined-\(C_4\) machinery compare them;
4. never replace the original off-diagonal state by the two-label
   fine code itself.

## 6. Scalar endpoint level w fixes C04's missing anti-diagonal score

In the all-plus scalar endpoint representation, split a four-root endpoint
into two pair vertices
\[
\mathbf U=(U_0,U_1),
\qquad
C=T(U_0)+T(U_1).
\]
For C02 this endpoint label is exactly
\[
\boxed{C=w.}
\tag{18}
\]

Checkpoint 06 proved that \(w\) is a legitimate endpoint direct-sum
coordinate: every physical four-root endpoint belongs to exactly one such
level, so retaining \(w\) creates no exact-\(t\) replication loss.

Therefore, in C04's canonical fan-load formula, the conditional hypothesis
“the residual label \(\xi\) fixes the outer anti-diagonal score \(C\)” is
automatically satisfied once the C02 scalar level \(w\) is retained.

For fixed compressed inner endpoint and fixed \(w\), one canonical
two-representative physical code determines the first alternate outer pair
up to \(O(1)\) choices, and the complementary pair-score equation
\[
T(U_1)=w-T(U_0)
\]
has only \(M^{o(1)}\) physical lifts.  Thus the C04 fan completion carries no
additional free scalar-level factor.

This does not close the fan load: a large fan can still spread over many
different canonical codes.  It removes only the separate uncertainty in
the outer score \(C\).

## 7. Live successor

After checkpoints 06--08, a viable colored C02 counterexample must be
simultaneously:

- broad in exact scalar endpoint levels \(w\);
- broad in exact opposite levels \(t\) and A02 transition codes;
- off-diagonal in the **single** canonical B03 labels;
- and, inside a fixed \(w\), broad in canonical physical codes rather than
  hiding in outer-score multiplicity.

The next arithmetic object is therefore the distinct-single-label
rectangle mass, with \(w\) retained as a free endpoint direct-sum coordinate
and the original first-prime / row weights untouched.

That is exactly the C04 high-\(Q\) branch; the useful C02 contribution is
that its outer anti-diagonal score is already fixed by the scalar endpoint
level, so no extra \(C\)-summation has to be paid.

No scalar-eighth closure is claimed.
