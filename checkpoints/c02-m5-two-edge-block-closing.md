# C02 checkpoint — m=5 joint trace admits a two-edge closing block with subpower fibre

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED generic two-edge block closing theorem. This is an inside-the-existing-selector support theorem; it creates no new Fourier saving. Scalar eighth remains OPEN at global block synthesis.

C01 proves that on the \(m=5\) branch, if an entire physical prefix and the
closing graph edge are fixed, prescribed total first/second additive
coordinates
\[
(V_1^{\rm word},V_2^{\rm word})
\]
determine the final edge uniquely.

C02 now has a stronger shortest-path state theorem:
on the fixed rank-generic locus
\[
\Delta_{\rm joint}\ne0,
\]
a clean length-two path with fixed graph boundary and signed levels has
\[
\boxed{
(V_1,\Theta_{\rm B09},V_2)
\Longrightarrow
O_P(1)
}
\]
residue fibre and \(M^{o(1)}\) physical fibre.

Combining the two proof orders gives a useful block-closing statement.

Consider any clean physical word
\[
\mathcal W
=
\mathcal P\cdot\mathcal S
\]
where:

- \(\mathcal P\) is an arbitrary fixed decorated prefix;
- \(\mathcal S=e_{k-1}e_k\) is the final **two-edge** path block;
- the two graph endpoints of \(\mathcal S\) are fixed by the end of
  \(\mathcal P\) and the prescribed terminal graph boundary;
- the two signed exact levels in \(\mathcal S\) are fixed by the global path
  pattern;
- \(\mathcal S\) lies on
  \[
  \Delta_{\rm joint}\ne0;
  \]
- the physical B09 quotient phases are live/nonzero.

Suppose the complete word is prescribed to have

\[
V_1(\mathcal W)=C_*,
\qquad
V_2(\mathcal W)=E_*,
\qquad
\Theta_{\rm B09}(\mathcal W)=Q_*.
\]

Then
\[
\boxed{
\#\{\text{residue two-edge suffixes }\mathcal S\}
=O_P(1),
}
\tag{1}
\]
and after restoring the standard physical provenance,
\[
\boxed{
\#\{\text{physical two-edge suffixes }\mathcal S\}
\le M^{o(1)}.
}
\tag{2}
\]

Thus, **inside the genuine existing B09 character selector**, the \(m=5\)
return word can be closed two physical edges at a time rather than one.

No new additive frequency in \(V_2\) is inserted.  The theorem may only be
used in a trace/book where the total \(V_2\) return colour is already being
retained structurally.

---

## 1. Exact path-coordinate laws

For a concatenated clean word
\[
\mathcal W=\mathcal P\mathcal S,
\]
the first two all-unity coordinates are exact additive path coordinates:
\[
V_1(\mathcal W)
=
V_1(\mathcal P)+V_1(\mathcal S),
\tag{3}
\]
\[
V_2(\mathcal W)
=
V_2(\mathcal P)+V_2(\mathcal S).
\tag{4}
\]

For the actual physical B09 one-character state, path composition is
multiplicative:
\[
\Theta_{\rm B09}(\mathcal W)
=
\Theta_{\rm B09}(\mathcal P)
\Theta_{\rm B09}(\mathcal S),
\tag{5}
\]
with the standard inverse/conjugate convention on reversed traversals.

On the live chart every phase factor is nonzero.

Therefore, after \(\mathcal P\) and the desired total state are fixed, the
suffix state is forced:
\[
\boxed{
V_1(\mathcal S)
=
C_*-V_1(\mathcal P),
}
\tag{6}
\]
\[
\boxed{
V_2(\mathcal S)
=
E_*-V_2(\mathcal P),
}
\tag{7}
\]
\[
\boxed{
\Theta_{\rm B09}(\mathcal S)
=
Q_*/\Theta_{\rm B09}(\mathcal P).
}
\tag{8}
\]

No averaging or pigeonhole is used in (6)--(8).

---

## 2. Fixed prefix also fixes the suffix boundary

Write the final two-edge block as
\[
\mathcal S:
X_{k-2}\to X_{k-1}\to X_k.
\]

The prefix \(\mathcal P\) fixes
\[
X_{k-2}.
\]

The word's prescribed terminal graph boundary fixes
\[
X_k.
\]

Hence \(\mathcal S\) is exactly in the fixed-boundary situation of
\`c02-length2-v1-theta-v2-generic-finite.md\`.

The two oriented exact levels are part of the already-fixed path pattern.
So the only remaining physical variables are the middle graph root and the
two companion pairs of the final block.

---

## 3. Invoke the generic shortest-path finite-map theorem

C02 proves that there is one fixed nonzero bounded-degree code polynomial
\[
\Delta_{\rm joint}(X_{k-1},D,Q)
\]
such that on
\[
\Delta_{\rm joint}\ne0
\]
the map
\[
\mathcal S
\longmapsto
\bigl(
V_1(\mathcal S),
\Theta_{\rm B09}(\mathcal S),
V_2(\mathcal S)
\bigr)
\tag{9}
\]
is finite of absolute bounded degree.

Substitute the forced values (6)--(8).  Therefore the number of residue
suffixes is
\[
O_P(1),
\]
proving (1).

The fixed-length physical lift/provenance theorem then gives (2).

---

## 4. Reverse and interior block versions

The shortest-path theorem is two-sided: reversing a two-edge path replaces
the joint state by the corresponding inverse/sign transforms and preserves
the finite fibre.

Therefore the same result applies when:

- the two-edge closing block is placed at the beginning of a word;
- the word is cyclically cut so that any chosen pair of consecutive clean
  edges becomes the closing block;
- traversal signs are reversed.

Thus a return/cycle word may choose the most convenient consecutive
two-edge block for synthesis.

---

## 5. Proof-order safety

The theorem uses three coordinates in different ways:

1. \(V_1\): already an exact physical additive B04 coordinate;
2. \(\Theta_{\rm B09}\): already the actual one-character multiplicative
   path state;
3. \(V_2\): the \(m=5\) deterministic return colour currently retained in
   the structural branch.

It does **not** assert that \(V_2\) has an existing Fourier delta.

In particular, one may not attach an additional factor
\[
p^{-1}
\]
to (1)--(2).

The correct use is purely as a closing/copy multiplicity theorem **after**
the full word state is fixed by the surrounding structural/trace argument.

---

## 6. Prefix-synthesis consequence

C01's one-edge closing theorem says:

\[
\text{fixed }(k-1)\text{-edge prefix}
+
(V_1,V_2)
\Longrightarrow
\text{subpower final-edge fibre}.
\]

The present theorem upgrades this on the generic joint-character branch to

\[
\boxed{
\text{fixed }(k-2)\text{-edge prefix}
+
(V_1,V_2,\Theta_{\rm B09})
\Longrightarrow
\text{subpower final-two-edge fibre}.
}
\tag{10}
\]

Therefore the natural replication object is no longer necessarily

\[
\text{one closing physical edge}.
\]

It may be chosen as the complete two-edge block
\[
\mathcal S.
\]

If a global \(m=5\) book remains power-large after (10), its replication
must come from many prefixes sharing the same **entire generic two-edge
physical block**, or from concentration on the fixed rank-drop hypersurface
\[
\Delta_{\rm joint}=0.
\]

This is a strictly stronger structural inverse than a fixed-edge book.

---

## 7. Successor

The next weighted dichotomy should therefore be formulated with a selected
two-edge closing block:

1. low block load:
   extract many block-disjoint return words and keep the \(m=5\) colour as
   an external deterministic decoration;
2. high block load:
   obtain a fixed-two-edge return book, whose two original center/neighbor
   provenances are already subpower and whose remaining prefix is shorter
   by two edges;
3. rank-drop branch:
   use the fixed bounded-degree condition
   \[
   \Delta_{\rm joint}=0
   \]
   as a pre-supplied B03/C06 conflict hypersurface rather than an adaptive
   return value.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
