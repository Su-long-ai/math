# C03 checkpoint 35 — common-boundary graph theta is not the C02 chord-transition \(S_4\) rectangle

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED integration/type audit. Scalar eighth remains OPEN.

C02 now proves a target-scale weighted joint shared-character / voltage fourth trace for a matrix indexed by **oriented physical chords**
\[
A(c,d).
\]
C01 independently amplifies a supercritical row-normalized cell to a large family of common-boundary four-edge B04 words
\[
a\to x\to b\to y\to a.
\]

These are not automatically the same rectangle.

The common-boundary object is a rectangle in the **B04 graph-root** coordinates. The C02 \(S_4\) theorem is a rectangle in the **source-chord / target-chord transition** coordinates.

Under the actual two-port map, one internal graph root \(x\) uses two different source ports
\[
(x,y_1),\qquad (x,y_2).
\]
Likewise, fixing one graph boundary root \(a\) does not fix the full target chord because its companion root may vary.

Therefore a graph-root theta does not, without an additional arithmetic realignment theorem, give four entries
\[
A(c_1,d_1),\ A(c_1,d_2),\ A(c_2,d_1),\ A(c_2,d_2)
\]
of one chord-transition matrix.

Consequently C02's target-scale joint \(S_4\) theorem cannot yet be inserted directly into C01's amplified common-boundary mass.

This is a **coordinate-type obstruction**, not a normalization loss.

## 1. Exact two-port coordinates

Use C02 checkpoint 23.

A center record is
\[
r=(x_1,x_2;\,y_1,y_2).
\]
After one fixed role choice let
\[
x=x_1
\]
and define the two source ports
\[
\boxed{
\pi_1(r)=(x,y_1),
\qquad
\pi_2(r)=(x,y_2).
}
\tag{1}
\]

For two Cartesian neighbours \(s,u\), the deterministic outer chords are
\[
d_1(r,s)=(a,v_1),
\qquad
d_2(r,u)=(b,v_2),
\]
where \(a,b\) are the two graph endpoints of the resulting length-two walk.

The two crossed B04 transitions are therefore
\[
\boxed{
(\pi_1(r),d_1(r,s)),
\qquad
(\pi_2(r),d_2(r,u)).
}
\tag{2}
\]

They form the graph walk
\[
a\to x\to b.
\]

Already in one walk, the two transition-matrix source vertices are
\[
\pi_1(r)\ne\pi_2(r)
\]
because \(y_1\ne y_2\).

So a graph-center star is not a one-source row of the C02 chord matrix.

## 2. Two common-boundary walks

Take a second physical walk with the same ordered graph boundary:
\[
W'=(a\to y\to b).
\]

Write its center record as \(\bar r\), with ports
\[
\bar\pi_1=(y,\bar y_1),
\qquad
\bar\pi_2=(y,\bar y_2),
\]
and target chords
\[
\bar d_1=(a,\bar v_1),
\qquad
\bar d_2=(b,\bar v_2).
\]

The four B04 transition-matrix entries carried by the common-boundary word are
\[
\boxed{
(\pi_1,d_1),\quad
(\pi_2,d_2),\quad
(\bar\pi_1,\bar d_1),\quad
(\bar\pi_2,\bar d_2).
}
\tag{3}
\]

A C02 \(S_4\) rectangle would instead require the pattern
\[
\boxed{
(c_1,d_1),\quad
(c_1,d_2),\quad
(c_2,d_1),\quad
(c_2,d_2).
}
\tag{4}
\]

There is no general identification of (3) with (4).

In particular:

- common graph source \(x\) does not imply common source chord;
- common graph target \(a\) does not imply common target chord;
- the two companion roots on each side are independent physical data.

## 3. The mismatch survives exact level retention

One might hope that fixing the crossed exact levels forces the companion roots and turns (3) into a rectangle.

It does not automatically.

For a fixed graph pair \((x,a)\) and fixed exact B04 level, the binary cubic difference theorem gives only
\[
M^{o(1)}
\]
possible companion pairs. This is a useful bounded fibre.

But a common-boundary family is broad in exact crossed level. Different walks may use different exact levels on all four edges.

Thus exact-level fibres can reduce a **fixed labelled cell** to subpower multiplicity, but they do not identify all common-boundary words with one chord-matrix rectangle before the level sum is handled.

The coordinate mismatch is therefore real.

## 4. What remains valid: the Hilbert-valued one-edge transform

Checkpoint 35 does **not** invalidate the physical shared-character voltage theorem.

For any one closed B04 word, choose one of its four transitions as the active edge
\[
(c,d).
\]

Keep the other three transitions, all common-boundary graph data, exact levels, repeated-root labels and original row factors as a Hilbert-valued prefix.

The theorem
\[
\sum_{c,\chi,\xi}
\|\widetilde B_{\chi,\xi}(c)\|^2
\le
\frac{12}{p}
\sum_{c,d}\|a_{c,d}\|^2
\tag{5}
\]
still applies to that selected physical edge.

This requires no global chord-matrix rectangle.

Hence:

- the **linear/Hilbert spectral kernel** is compatible with common-boundary words;
- the **joint \(S_4\) rectangle theorem** is not automatically the fourth trace of the common-boundary graph matrix.

## 5. Exact missing realignment statement

To use C02 checkpoint 41 directly on the amplified theta mass, one needs an additional theorem of one of the following forms.

### A. Bounded-charge chord realignment

Map every common-boundary graph word (3) to a chord-transition rectangle (4) such that

- the four physical transitions are preserved or replaced by a bounded-fibre exact equivalent;
- original row weights are preserved;
- every chord rectangle receives at most \(M^{o(1)}\) graph words.

No such theorem is currently proved.

### B. Vector-valued \(S_4\) theorem for the two-port tensor

Prove the joint character/voltage fourth-trace estimate directly for the four-index two-port tensor
\[
T_{\pi_1,\pi_2;d_1,d_2}
\]
without first realigning it to one ordinary matrix.

This would avoid the false rectangle identification.

### C. Reconstruct a true chord rectangle from synchronized books

Use the original A04/B09 synchronized \(+\)/\(-\) books before the two-port reduction and find a physical pairing whose four entries genuinely share two full source chords and two full target chords.

This needs an exact role dictionary; graph-root boundary alone is insufficient.

## 6. Why this is analogous to the earlier B09/A01 realignment obstruction

C01 already proved that a monomial-unitary tensor in one pairing can become a coherent large block after tensor realignment.

The present issue is the same kind of warning at a later stage:

\[
\boxed{
\text{graph-root rectangle}
\ne
\text{chord-transition matrix rectangle}.
}
\]

A target-scale theorem in one flattening cannot be transferred to the other merely because both objects use the same four B04 edges.

Any successful transfer must use arithmetic fibre bounds.

## 7. Current integration frontier

The chain is now:

1. endpoint-disjoint covariance excess;
2. row-normalized Cartesian wedge amplification;
3. deterministic two-port B04 walk carrier;
4. weighted common-boundary graph theta amplification;
5. genuine multi-level voltage on every theta word;
6. physical one-character / voltage **edge transform** available;
7. **open:** convert the graph-theta square function into the chord-transition spectral object at bounded charge.

The clean/root-conflict issue is secondary for the zero-voltage spectral branch; checkpoint 34 already moved it after the voltage split.

## 8. Highest-value successor

Attack the realignment with exact labels.

For one common-boundary word, retain:

- all four crossed exact levels;
- the four graph endpoints;
- the two source ports;
- the four companion roots;
- C02 code values.

Then ask whether fixing the two graph boundary roots plus the two crossed level pairs forces the missing companion data with \(M^{o(1)}\) multiplicity.

If yes, decompose the graph theta into subpower many exact chord-rectangle states and apply C02's target-scale trace.

If not, the first free companion coordinate is the exact obstruction and should be attacked with the B09 paired phase / A02 transition code rather than with unweighted counting.

## 9. Verdict

**REFUTED:** direct identification of C01 common-boundary theta with the C02 chord-transition \(S_4\) rectangle.

**STILL VALID:** Hilbert-valued shared-character voltage transform on any selected edge of the theta word.

**ONLY NEW INTERFACE:** arithmetic tensor realignment between graph-root and full-chord coordinates.
