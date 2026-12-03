# C02 checkpoint — exact carry dichotomy can be localized to the dense word-mass center graph

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED cross-owner synthesis of C02 weighted popular-shift stability with C01 exact-lift energy. Scalar eighth remains OPEN on two sharply typed exact branches.

C01 checkpoint
\[
\texttt{c01-modular-energy-exact-carry-dichotomy.md}
\]
proves that high additive energy of the q-column set either lifts to high **integer** additive energy of the true p-row score set or exposes a q-shift with many exact horizontal CRT carry increments.

C02 checkpoint
\[
\texttt{c02-word-matching-weighted-popular-shift-stability.md}
\]
proves more on the actual no-saving word branch: after exponent-scale regularization there are
\[
K^{2-o(1)}
\]
center edges, each carrying
\[
K^{2-o(1)}
\]
genuine two-port outer pairs, and these edges lie on
\[
K^{1-o(1)}
\]
popular native shifts.

Combining the two results **on this dense word-mass graph itself** removes a remaining weakness in the broad-carry alternative.

A power-broad exact carry cannot hide on an irrelevant center edge.

In the no-fixed-power-saving regime, after a subpower regularization, exactly one of the following holds.

### Branch A — exact-score additive structure

The true integer upper-row score set
\[
S=\{s_r:r\in\mathcal B\}
\]
has
\[
\boxed{
E_{\mathbf Z}(S)=K^{3-o(1)}.
}
\]
Hence integer Balog--Szemerédi--Gowers gives
\[
S'\subset S,
\qquad
|S'|=K^{1-o(1)},
\qquad
|S'-S'|\le K^{o(1)}|S'|.
\]

### Branch B — word-mass broad exact carry

There is one **popular** q-shift \(\tau_*\) for which

\[
m_{\tau_*}=K^{1-o(1)}
\]

inside the regular dense center graph, every retained center edge carries
\[
A_e=|L_e||R_e|=K^{2-o(1)},
\]
and the exact horizontal differences above that same \(\tau_*\) have power-large effective support:
\[
\boxed{
R_{\tau_*}
=
\frac{m_{\tau_*}^2}
{\sum_D r_{\tau_*,D}^2}
\ge
K^\eta
}
\]
for some fixed \(\eta>0\).

Equivalently, the actual two-port outer mass on that one matching is spread over
\[
K^{\eta-o(1)}
\]
effective exact CRT carry increments.

Thus the broad-carry branch is now physically synchronized with the \(\Omega(K^4)\) word reservoir.  It is not an artifact of a modular edge which carries negligible word mass.

No new Fourier coordinate is introduced.

---

## 1. Dense word-mass center graph

For a center edge
\[
e=(r,r')
\]
write
\[
A_e=|L_e||R_e|.
\]

In the critical word-synthesis branch, C02 proves that after discarding only
\[
K^{-o(1)}
\]
of the relevant exponent-scale mass one may retain a directed graph
\[
\mathcal G
\]
on \(K^{1-o(1)}\) center leaves such that

\[
\boxed{
|\mathcal G|=K^{2-o(1)}
}
\tag{1}
\]
and for every retained edge
\[
\boxed{
A_e=K^{2-o(1)}.
}
\tag{2}
\]

Every edge has native shift
\[
\tau(e)=C_{r'}-C_r.
\]

By dyadic regularization in the shift multiplicity, one may further retain a set
\[
T
\]
of shifts satisfying

\[
\boxed{
|T|=K^{1-o(1)},
\qquad
m_\tau^{\mathcal G}
:=
\#\{e\in\mathcal G:\tau(e)=\tau\}
=
K^{1-o(1)}
}
\tag{3}
\]
for every
\[
\tau\in T,
\]
while still keeping
\[
K^{2-o(1)}
\]
center edges.

Indeed the total edge count is \(K^{2-o(1)}\), every shift matching has size at most \(K\), and only subpower-many dyadic ranges occur.

Consequently
\[
\boxed{
\sum_{\tau\in T}
\left(m_\tau^{\mathcal G}\right)^2
=
K^{3-o(1)}.
}
\tag{4}
\]

This is the modular additive-energy lower on the graph which actually carries the word mass.

---

## 2. Refine only the retained center edges by the true exact difference

Let
\[
s_r\in\mathbf Z
\]
be the actual upper p-row pair score of leaf \(r\).

For an exact difference
\[
D\in\mathbf Z
\]
define
\[
r_D^{\mathcal G}
=
\#\{
(r,r')\in\mathcal G:
s_{r'}-s_r=D
\}.
\tag{5}
\]

Since all \(s_r\) lie in one p-row,
\[
p\mid D.
\]

Since
\[
D\bmod q=\tau(e),
\]
each exact \(D\) belongs to exactly one q-shift.

For fixed \(\tau\in T\), write
\[
r_{\tau,D}^{\mathcal G}
=
r_D^{\mathcal G}
\]
on the congruence class
\[
D\bmod q=\tau.
\]

Then
\[
\boxed{
m_\tau^{\mathcal G}
=
\sum_D r_{\tau,D}^{\mathcal G}.
}
\tag{6}
\]

Define
\[
e_\tau^{\mathcal G}
=
\sum_D
\left(r_{\tau,D}^{\mathcal G}\right)^2,
\tag{7}
\]
and
\[
\boxed{
R_\tau^{\mathcal G}
=
\frac{
\left(m_\tau^{\mathcal G}\right)^2
}{
e_\tau^{\mathcal G}
}.
}
\tag{8}
\]

As in C01,
\[
1\le R_\tau^{\mathcal G}
\le
\#\{\text{exact }D\text{ used on the retained }\tau\text{-matching}\}.
\tag{9}
\]

Every such \(D\) has the unique CRT form
\[
D=d_\tau+pq\,\kappa.
\tag{10}
\]

So \(R_\tau^{\mathcal G}\) measures effective horizontal CRT carry diversity on a word-heavy matching.

---

## 3. Graph exact energy is dominated by the full integer score energy

Summing (7) over all shifts,
\[
\sum_\tau e_\tau^{\mathcal G}
=
\sum_D
\left(r_D^{\mathcal G}\right)^2.
\tag{11}
\]

The retained graph uses only a subset of all ordered score pairs.

Therefore
\[
r_D^{\mathcal G}
\le
r_D
:=
\#\{(r,r'):s_{r'}-s_r=D\},
\]
hence
\[
\boxed{
\sum_\tau e_\tau^{\mathcal G}
\le
E_{\mathbf Z}(S).
}
\tag{12}
\]

This lets exact additive structure be deduced from the word-heavy graph without assuming that every score pair survived the selector.

---

## 4. Fixed-power dichotomy on the actual word-heavy shifts

Fix a small constant
\[
\eta>0.
\]

### Case A: every word-heavy shift has subpower-effective exact lift count

Suppose
\[
R_\tau^{\mathcal G}
\le
K^\eta
\qquad
(\tau\in T).
\tag{13}
\]

Then
\[
e_\tau^{\mathcal G}
=
\frac{
(m_\tau^{\mathcal G})^2
}{
R_\tau^{\mathcal G}
}
\ge
K^{-\eta}
(m_\tau^{\mathcal G})^2.
\]

Sum over \(T\) and use (4):
\[
\sum_{\tau\in T}
e_\tau^{\mathcal G}
\ge
K^{3-\eta-o(1)}.
\tag{14}
\]

By (12),
\[
\boxed{
E_{\mathbf Z}(S)
\ge
K^{3-\eta-o(1)}.
}
\tag{15}
\]

In the no-fixed-power-loss regime take
\[
\eta=o(1)
\]
along the usual diagonal sequence.  Then
\[
\boxed{
E_{\mathbf Z}(S)=K^{3-o(1)}.
}
\tag{16}
\]

Integer BSG gives a subset
\[
S'\subset S
\]
with
\[
|S'|=K^{1-o(1)}
\]
and
\[
\boxed{
|S'-S'|
\le
K^{o(1)}|S'|.
}
\tag{17}
\]

This is genuine exact-score structure on the physical p-row.

### Case B: one word-heavy shift has power-broad exact lifts

Otherwise there exists
\[
\tau_*\in T
\]
with
\[
\boxed{
R_{\tau_*}^{\mathcal G}>K^\eta.
}
\tag{18}
\]

By (3),
\[
m_{\tau_*}^{\mathcal G}
=
K^{1-o(1)}.
\tag{19}
\]

By (2), every edge on the retained matching has
\[
A_e=K^{2-o(1)}.
\]

Therefore the genuine two-port outer mass on this one matching is
\[
\boxed{
A_{\tau_*}^{\mathcal G}
=
\sum_{\substack{e\in\mathcal G\\\tau(e)=\tau_*}}
A_e
=
K^{3-o(1)}.
}
\tag{20}
\]

So the broad exact-carry matching is not negligible for the word operator.

---

## 5. Weighted effective carry support is also power-large

For one exact difference bucket define its genuine outer mass
\[
W_D
=
\sum_{\substack{e\in\mathcal G\\
\tau(e)=\tau_*\\
s_{r'}-s_r=D}}
A_e.
\tag{21}
\]

By the edge regularization (2),
\[
A_e=K^{2-o(1)}
\]
uniformly up to subpower factors.

Hence
\[
W_D
=
K^{2-o(1)}
r_{\tau_*,D}^{\mathcal G}
\]
uniformly at exponent scale.

Therefore
\[
\frac{
\left(\sum_DW_D\right)^2
}{
\sum_DW_D^2
}
=
K^{o(1)}
R_{\tau_*}^{\mathcal G}.
\tag{22}
\]

Using (18),
\[
\boxed{
\frac{
(A_{\tau_*}^{\mathcal G})^2
}{
\sum_DW_D^2
}
\ge
K^{\eta-o(1)}.
}
\tag{23}
\]

Thus even after weighting by the actual number of two-port outer pairs, the matching uses a power-large effective menu of exact horizontal carry increments.

This is the physically relevant broad-carry statement.

---

## 6. Synchronization across the two p-rows

The lower score on the strip is
\[
s_r-h
\]
or the upper is
\[
s_r+h
\]
depending on orientation.

For every center edge,
\[
(s_{r'}+h)-(s_r+h)
=
s_{r'}-s_r.
\]

Therefore the exact difference
\[
D=d_\tau+pq\kappa
\]
and its carry increment
\[
\kappa
\]
are identical on the two shores.

So Branch B gives
\[
\boxed{
K^{\eta-o(1)}
\text{ effective synchronized exact carry increments}
}
\]
on a single word-heavy native shift.

---

## 7. Relation to the earlier carry-Fourier no-go

C02 also proves that the old C05 Fourier coordinate only enforces
\[
T_{\rm top}=T_{\rm bottom};
\]
on a fixed-\(h\) strip its phase is identically \(1\).

That no-go remains valid.

The present exact differences are not introduced as a new orthogonal projector.  They are used only for a deterministic inverse dichotomy on the center graph.

So there is no projection-order conflict.

---

## 8. Updated two-branch physical frontier

The no-saving word branch is now reduced to:

### Exact-score low-doubling core
\[
|S'|=K^{1-o(1)},
\qquad
|S'-S'|\le K^{o(1)}|S'|,
\]
and every
\[
s\in S'
\]
has a root-private cubic-pair representation on one smooth p-score row while
\[
s-h
\]
(or \(s+h\)) has the synchronized companion representation on the second smooth row.

The next theorem should exploit translated exact pair-score low doubling.

### Word-heavy broad exact carry
One popular q-shift matching has

\[
m_{\tau_*}=K^{1-o(1)},
\]
\[
A_{\tau_*}=K^{3-o(1)},
\]
and
\[
K^{\eta-o(1)}
\]
effective exact horizontal carry increments, synchronized on both shores.

The next theorem should show that this broad integer-lift spread decorrelates the actual word labels or forces a bounded-degree exact carrier.

This cross-owner synthesis removes the possibility that the broad-carry alternative is supported only on a negligible part of the two-port word reservoir.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
