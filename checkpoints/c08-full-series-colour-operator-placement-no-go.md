# C08 checkpoint — full-series rainbow does not by itself improve the scalar operator norm

**Status: PROVED sharp operator-placement no-go. Scalar eighth remains OPEN.**

Critical matching-cover saturation is now bridged to a \(J\)-rich rooted
synchronized book with \(K\) physical leaves, and C03 proves two very strong
full-series facts on the generic unit chart:

1. ordered distinct leaf pairs occupy
   \[
   K^{2-o(1)}
   \]
   exact two-edge B04 correspondence colours;
2. for one prescribed canonical unit composite germ \(F\), the relation
   \[
   F_{ij}=F
   \]
   has \(M^{o(1)}\) forward and reverse degree on the leaf set.

These statements are exactly the right deterministic conflict information.

They are **not**, by themselves, an operator norm saving for the scalar
positive leaf-pair matrix.

A sharp abstract model already saturates both full-series conclusions while
the uncoloured operator has norm \(\asymp K\).

Therefore the current full-series dispersion must be retained until an
already-existing physical spectral coordinate (the B04 voltage / B09
character pair) is applied, or used only as a conflict colour in a
Janzer/theta extraction.  It cannot be direct-summed as a new Hilbert
coordinate for free.

---

## 1. Abstract colour model

Let the leaf set be
\[
I=\{1,\dots,K\}.
\]

For every ordered pair
\[
(i,j),\qquad i\ne j,
\]
assign a distinct colour
\[
\mathscr C_{ij}.
\]

Thus the number of colours is
\[
\boxed{
K(K-1).
}
\tag{1}
\]

For one fixed colour \(C\), define
\[
A_C(i,j)=1_{\{\mathscr C_{ij}=C\}}.
\]

Because every colour occurs on exactly one ordered pair,
\[
\boxed{
\sup_i\sum_j A_C(i,j)\le1,
\qquad
\sup_j\sum_i A_C(i,j)\le1.
}
\tag{2}
\]

Hence
\[
\boxed{
\|A_C\|_{2\to2}\le1.
}
\tag{3}
\]

This is stronger than C03's \(M^{o(1)}\) fixed-germ degree theorem.

The colour collision energy is also exactly diagonal:
\[
\sum_C
\left(
\sum_{(i,j):\mathscr C_{ij}=C}w_iw_j
\right)^2
=
\sum_{i\ne j}w_i^2w_j^2.
\tag{4}
\]

So the abstract model satisfies the strongest possible analogue of the
full-series dispersion theorem.

---

## 2. Forgetting the colour restores the complete graph

Now sum the colour matrices:
\[
A=\sum_C A_C.
\]

Then
\[
A(i,j)=1_{i\ne j}.
\]

Thus
\[
A=J-I,
\]
where \(J\) is the all-ones matrix.

The constant vector is an eigenvector with eigenvalue
\[
K-1.
\]

Therefore
\[
\boxed{
\|A\|_{2\to2}=K-1.
}
\tag{5}
\]

For equal positive leaf coefficients \(w_i=1\),
\[
\sum_{i\ne j}w_iw_j
=
K(K-1),
\tag{6}
\]
again the full positive complete-graph mass.

Hence
\[
\boxed{
\text{quadratically many distinct exact colours}
+
\text{fixed-colour Schur degree }1
\not\Rightarrow
\text{any saving for the colour-forgotten scalar operator}.
}
\tag{7}
\]

This is the same replication mechanism that has appeared repeatedly in the
C01/C08 audits: an input leaf participates in one edge of many different
colour classes.

---

## 3. Why a direct sum over exact germs is not free

One may define an analysis map
\[
\mathcal I:
\ell^2(I)
\to
\bigoplus_C\ell^2(I)
\]
by copying a leaf coefficient into every colour incident to that leaf.

In the model above, every leaf is incident to
\[
2(K-1)
\]
ordered colours.

Therefore
\[
\boxed{
\|\mathcal I\|^2
\asymp K.
}
\tag{8}
\]

The fixed-colour Schur norm (3) is exactly cancelled by this colour-copy
load when the colours are synthesized back to the original leaf space.

So the exact full germ may be retained as a deterministic refinement of a
physical pair, but it is not an orthogonal Hilbert index supplied by the
scalar problem.

No new Fourier/projector normalization is attached to it.

---

## 4. Correct uses of the full-series colour

The C03 full-series theorem remains highly valuable in two safe roles.

### A. Conflict colour

During theta/Janzer extraction, declare equal full germs incompatible.

The local fixed-germ degree is \(M^{o(1)}\), so this conflict relation has
small local parameter and can be inserted into the trace/packing argument.

This is purely combinatorial and requires no spectral normalization.

### B. Refinement inside an existing physical frequency cell

The scalar/B09 operator already has the genuine physical spectral labels
\[
(\zeta,\theta)
\in
\mathbf F_p\times\mathbf F_p^\times
\]
(or the corresponding relative walk label \((H,\nu)\)).

It is legal to refine a physical \((H,\nu)\)-cell by the exact germ and use
the germ to control multiplicity **inside that already-existing cell**.

What is not legal is to sum a gain over germ colours and treat those colours
as additional orthogonal frequencies.

---

## 5. The exact next quantitative target

Let
\[
\pi:
\mathscr C_{ij}
\longmapsto
(H_{ij},\nu_{ij})
\]
be the projection from the exact two-edge/full-return state to the
already-retained physical additive/multiplicative walk label.

The full-series theorem controls fibres of
\[
(i,j)\mapsto\mathscr C_{ij}.
\]

The scalar operator needs control after the projection \(\pi\).

Thus the next useful theorem is not another full-germ fibre statement.  It
must quantify one of:

1. **spectral-fibre control**
   \[
   \#\{(i,j):(H_{ij},\nu_{ij})=(H,\nu)\}
   \]
   with a fixed-power improvement over the critical rooted-book scale;

2. **centered spectral energy**
   \[
   \sum_{H,\nu}
   \left|
   \sum_{(i,j):\pi(\mathscr C_{ij})=(H,\nu)}
   a_i\overline{a_j}
   \right|^2
   \]
   below the positive critical value;

3. **return-colour conflict extraction** producing a clean physical cycle on
   which the exact full germ is forced to be identity / prescribed by the
   physical closure, so the deterministic colour becomes an actual
   constraint rather than an auxiliary label.

For first return order \(m=2\), C08/C01 already identify the active colour
with the existing multilevel-voltage frequency.  That branch is spectrally
typed.

For \(m>2\), the higher full-series colour remains deterministic unless an
exact transfer to an already-retained physical frequency is separately
proved.

---

## 6. Verifier consequence for the new critical bridge

The integrator chain
\[
\text{critical saturation}
\Rightarrow
J\text{-rich rooted book}
\Rightarrow
K^{2-o(1)}\text{ full-series colours}
\]
is correct and strong.

This checkpoint adds the exact scope statement:

\[
\boxed{
\text{full-series dispersion alone closes local replication, not global
scalar coherence.}
}
\]

The live blocker is precisely the projection from the full exact return
state to the genuine scalar spectral state.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
