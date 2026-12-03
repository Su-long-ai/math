# C04 checkpoint 79 — fixed physical anchor and exact-translation dichotomy coexist on the same terminal star

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED terminal normal form aligning checkpoints 74 and 77. Scalar eighth remains OPEN.

Checkpoint 77 gives one fixed genuine anchor word
\[
W_0=(e_0;s_0,u_0)
\]
and a partner family
\[
\mathcal F_0,\qquad |\mathcal F_0|=K^{1-o(1)},
\]
such that every partner center edge
\[
f\in\mathcal F_0
\]
admits one genuine closing word
\[
W_f=(f;s_f',u_f')
\]
with the same physical joint word label
\[
\boxed{
\Lambda(W_f)=\Lambda(W_0)=g_*=(H_*,\nu_*).
}
\tag{1}
\]

Every partner center edge lies in the same native fixed-\(\tau\) matching.
Checkpoint 71 therefore attaches to it one true integer horizontal pair-score
translation
\[
T(f)=S_{j'}-S_j=S'_{j'}-S'_j.
\tag{2}
\]

This checkpoint simply performs the exact-translation split **inside the
already fixed-anchor family**.  No new Cauchy or change of physical words is
needed.

For every fixed \(\eta>0\), one of the following holds.

### A. Anchored multitranslation branch
The fixed-anchor constant-word family spans at least
\[
\boxed{K^{\eta-o(1)}}
\]
distinct true integer translations \(T(f)\).

Thus there is one fixed physical word \(W_0\), one fixed genuine
\((H_*,\nu_*)\), one fixed native \(\tau\), and polynomially many literal
integer horizontal carries represented by partner words in that same cell.

### B. Anchored repeated-translation branch
There is one nonzero integer \(T_*\) and a subfamily
\[
\mathcal F_{0,T_*}\subset\mathcal F_0
\]
with
\[
\boxed{
|\mathcal F_{0,T_*}|
\ge K^{1-\eta-o(1)}
}
\tag{3}
\]
such that every partner word simultaneously satisfies

\[
\boxed{
\Lambda(W_f)=g_*,
}
\tag{4}
\]
\[
\boxed{
S_{j'}-S_j=S'_{j'}-S'_j=T_*.
}
\tag{5}
\]

After one absolute refinement, the canonical CRT wrap and lift jump are also
the same for every edge.

So the repeated-\(T\) branch can be studied with **all outer anchor data
already frozen**.

---

## 1. Restrict checkpoint 74 to the fixed-anchor family

Checkpoint 77 already gives
\[
|\mathcal F_0|=K^{1-o(1)}.
\]

Partition
\[
\mathcal F_0
=
\bigsqcup_T
\mathcal F_0(T),
\qquad
\mathcal F_0(T)
=
\{f\in\mathcal F_0:T(f)=T\}.
\tag{6}
\]

If the support contains at least
\[
K^\eta
\]
values, branch A holds.

Otherwise it contains fewer than \(K^\eta\) values, so one value \(T_*\)
has
\[
|\mathcal F_0(T_*)|
\ge
K^{1-\eta-o(1)}.
\]

This proves (3).

Because the fixed native shift is nonzero modulo \(q\),
\[
T_*\equiv\tau\pmod q,
\]
hence
\[
T_*\ne0.
\]

---

## 2. Fix the same CRT wrap and lift jump

For one fixed \(\tau\), checkpoint 71 gives at most two canonical integer
values
\[
\beta=b_{j'}-b_j.
\]

Refine \(\mathcal F_0(T_*)\) by \(\beta\).  One class retains the same
exponent and satisfies
\[
\beta=\beta_*.
\]

Then
\[
T_*=\beta_*+pq(\ell_{j'}-\ell_j)
\]
forces
\[
\boxed{
\ell_{j'}-\ell_j=d_*
}
\tag{7}
\]
for one fixed integer \(d_*\).

Thus branch B has simultaneously fixed

- native q-shift \(\tau\);
- true integer translation \(T_*\);
- canonical CRT wrap \(\beta_*\);
- integer lift jump \(d_*\);
- anchor word \(W_0\);
- physical word label \(g_*=(H_*,\nu_*)\).

Only the partner center state and its two closing outer records move.

---

## 3. Preserve root privacy and a center matching

The fixed-\(\tau\) graph has undirected degree at most two.

As in checkpoint 74, a constant-fraction edge matching may be extracted from
\(\mathcal F_{0,T_*}\).

Hence branch B still contains
\[
K^{1-\eta-o(1)}
\]
pairwise vertex-disjoint partner center edges.

The canonical CRT book is globally root-private, so these partner center
records are physically disjoint from one another and from the fixed anchor
word after deleting the finite conflict menu already handled in checkpoint
77.

No exponent is lost.

---

## 4. Strength over the separate C01 broad-carry fan

C01 independently proves that the broad-carry branch contains one fixed
physical label
\[
(\tau_*,H_*,\nu_*)
\]
across polynomially many literal carries.

Checkpoint 79 is different in one useful respect:

\[
\boxed{
\text{the SAME physical outer anchor word }W_0
\text{ is retained across the entire terminal family.}
}
\]

This matters for arithmetic lifting.  Any future private-prime, determinant,
resultant or characteristic-zero argument may now attach its data to actual
fixed physical corners rather than to a label-only Hilbert profile.

Checkpoint 79 does **not** claim that C05's many-prime fixed-anchor forest
already applies: that forest varies the prime pair \((p,q)\), while the
present anchor is frozen inside one selected strip.

---

## 5. Exact terminal forms

A no-saving C04 strip may now be routed into one of two explicit fixed-anchor
objects.

### Terminal A — fixed-anchor multitranslation fan

\[
\boxed{
W_0,\ \tau,\ (H_*,\nu_*),
\quad
K^{\eta-o(1)}\text{ distinct }T,
}
\tag{8}
\]
with one or more partner center words for each selected \(T\).

This is the right object for a literal-carry classification.  A08 affine
controls live on a broad-carry side but checkpoint 78 shows they do not
supply the exact-score structured branch or the current correspondence star.

### Terminal B — fixed-anchor repeated-\(T\) star

\[
\boxed{
W_0,\ \tau,\ (H_*,\nu_*),\ T_*,\beta_*,d_*,
\quad
K^{1-\eta-o(1)}
\text{ root-private partner center edges}.
}
\tag{9}
\]

For \(\kappa\ne0\), checkpoint 76 pays every bounded-degree horizontal
graph/isogeny sublane of (9) once graph-type/genus-one structure is proved.
Main/C02 now pays the analogous pure-cubic rational genus-one lane as well.

Thus every characteristic-zero bounded-degree component surviving terminal B
may be assumed to have normalization genus at least two unless it has not yet
been lifted from the finite-field word relation at all.

---

## 6. Successor

The terminal problem no longer has an anchor-alignment ambiguity.

### For A

Fix the literal anchor word \(W_0\) and the exact physical word label.
Classify the possible exact translations \(T\) of partner center edges.
A useful theorem must exploit the fixed p-row / exact-\(h\) / cubic
realizability; zero curl alone allows arbitrary lift profiles.

### For B

Fix all data in (9).  Prove one of:

1. the partner center state is \(M^{o(1)}\)-determined;
2. the partner family lies on a characteristic-zero bounded-degree component
   of genus one / graph type, already paid;
3. it lies on a genus-\(\ge2\) carrier, which is then the exact remaining
   arithmetic object;
4. construct a genuine growing synchronized integer countermodel.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
