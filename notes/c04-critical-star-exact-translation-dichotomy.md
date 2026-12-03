# C04 checkpoint 74 — the critical double-correspondence star has an exact-translation dichotomy on the same mass-heavy edges

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED mass-aligned exact-lift refinement of checkpoint 73. Scalar eighth remains OPEN.

Checkpoint 73 gives the correct near-equality object for the last fixed-\(\tau\)
Cauchy loss:

- one popular native q-column shift \(\tau\);
- one anchor center-pair \(e_0\in\mathcal M_\tau\);
- a partner set
  \[
  \mathcal F(e_0),\qquad |\mathcal F(e_0)|=K^{1-o(1)};
  \]
- for every \(f\in\mathcal F(e_0)\), one group shift \(a_f\) supporting
  simultaneous left/right \(K^{1-o(1)}\) physical port correspondences.

Checkpoint 71 shows that every center edge \(f=(j,j')\in\mathcal M_\tau\)
also carries one **true integer horizontal score translation**
\[
T(f)=S_{j'}-S_j=S'_{j'}-S'_j.
\tag{1}
\]

This checkpoint refines the *same star* by \(T(f)\).  Thus the exact-lift
structure is now automatically aligned with the word mass which is actually
responsible for near-sharp synthesis.

For every fixed \(\eta>0\), one of the following holds.

### A. Exact-translation-rich star
The bad partner star uses at least
\[
\boxed{K^{\eta-o(1)}}
\]
distinct true integer translations \(T(f)\).

### B. Repeated exact-translation substar
There is one integer \(T_*\) and a substar
\[
\mathcal F_{T_*}(e_0)\subset\mathcal F(e_0)
\]
with
\[
\boxed{
|\mathcal F_{T_*}(e_0)|
\ge
K^{1-\eta-o(1)}
}
\tag{2}
\]
such that every \(f=(j,j')\in\mathcal F_{T_*}(e_0)\) satisfies
\[
\boxed{
S_{j'}-S_j
=
S'_{j'}-S'_j
=
T_*.
}
\tag{3}
\]

After only an absolute further split, the canonical CRT wrap and therefore
the lift jump
\[
\ell_{j'}-\ell_j
\]
are also identical throughout the substar.

Moreover, because a fixed q-shift graph has undirected degree at most two,
one may retain
\[
K^{1-\eta-o(1)}
\]
center edges which are pairwise vertex-disjoint up to an absolute factor.
Hence branch B contains a genuine large **root-private exact-translation
matching** on both physical p-rows, while retaining the CP73 simultaneous
two-port correspondence structure for every edge.

This is the correct exact-integer terminal inverse.  It is stronger than the
global CP72 energy dichotomy because it lives on the very center edges which
saturate the word-level Cauchy step.

---

## 1. Exact translation attached to every fixed-\(\tau\) center edge

Use checkpoint 71's synchronized-strip normal form:
\[
S_j=a_i+b_j+pq(\ell_j+\lambda),
\]
\[
S'_j=a_{i'}+b_j+pq\ell_j.
\tag{4}
\]

For
\[
f=(j,j')\in\mathcal M_\tau,
\qquad
j'-j=\tau\pmod q,
\]
put
\[
T(f)=S_{j'}-S_j.
\]

Then
\[
\begin{aligned}
T(f)
&=
(b_{j'}-b_j)
+
pq(\ell_{j'}-\ell_j),
\end{aligned}
\tag{5}
\]
and the lower row obeys the identical formula:
\[
S'_{j'}-S'_j=T(f).
\tag{6}
\]

So \(T(f)\) is intrinsic to the center edge, not an auxiliary label.

---

## 2. Partition the critical star by true integer translation

Write
\[
\mathcal T_{\rm star}
=
\{T(f):f\in\mathcal F(e_0)\}.
\tag{7}
\]

If
\[
|\mathcal T_{\rm star}|
\ge K^\eta,
\]
we are in branch A.

Otherwise
\[
|\mathcal T_{\rm star}|<K^\eta.
\]

Since
\[
|\mathcal F(e_0)|=K^{1-o(1)},
\]
pigeonhole gives one \(T_*\) with
\[
\begin{aligned}
|\mathcal F_{T_*}(e_0)|
&:=
\#\{f\in\mathcal F(e_0):T(f)=T_*\}\\
&\ge
\frac{K^{1-o(1)}}{K^\eta}\\
&=
\boxed{
K^{1-\eta-o(1)}.
}
\end{aligned}
\tag{8}
\]

This proves (2)--(3).

No unweighted global q-column energy is used.

---

## 3. Fix the CRT wrap and lift jump

For the fixed native q-shift \(\tau\), checkpoint 71 proves that
\[
b_{j'}-b_j
\]
takes at most two integer values.

Thus inside \(\mathcal F_{T_*}(e_0)\), an absolute two-way pigeonhole gives a
substar of the same exponent on which
\[
b_{j'}-b_j=\beta_*
\tag{9}
\]
is fixed.

Equation (5) then gives
\[
\boxed{
\ell_{j'}-\ell_j
=
\frac{T_*-\beta_*}{pq}
=:d_*,
}
\tag{10}
\]
also fixed.

So branch B is not merely a repeated exact score difference: it is one
fixed q-shift, one fixed CRT wrap and one fixed integer lift jump.

---

## 4. Extract pairwise-disjoint center edges

The directed fixed-shift graph on q-columns has edges
\[
j\longrightarrow j+\tau.
\]

Every vertex has at most one outgoing and at most one incoming edge.
Therefore the underlying undirected graph has maximum degree at most two.

Any graph of maximum degree two has an edge matching containing at least a
fixed positive fraction of its edges (for example by a 3-edge-colouring of
paths/cycles).

Hence from the branch-B substar we can retain
\[
\boxed{
K^{1-\eta-o(1)}
}
\tag{11}
\]
center edges
\[
(j,j')
\]
which are pairwise vertex-disjoint, after absorbing an absolute constant.

Because the canonical heavy book is globally root-private, these disjoint
center edges use disjoint physical four-root records.

Thus (3) occurs on a genuine root-private exact-translation matching.

---

## 5. The two-port correspondence star survives

Checkpoint 73 attaches to every partner edge
\[
f\in\mathcal F(e_0)
\]
one group shift \(a_f\) and simultaneous physical correspondences
\[
A_{e_0,f}(a_f)\ge K^{1-o(1)},
\qquad
B_{e_0,f}(a_f)\ge K^{1-o(1)}.
\tag{12}
\]

Passing to \(\mathcal F_{T_*}(e_0)\) does not change these individual
statements.

Therefore branch B contains
\[
K^{1-\eta-o(1)}
\]
distinct center pairs, all with the same exact horizontal translation
\(T_*\), and **each one** still carries the CP73 two-port
\(K^{1-o(1)}\)-by-\(K^{1-o(1)}\) shifted-label structure relative to the
same anchor \(e_0\).

The group shift \(a_f\) is allowed to vary with \(f\); no false pigeonhole in
the \(q(q-1)\)-sized physical label group is made.

---

## 6. Why this refinement matters

A repeated exact translation alone is not contradictory: A08-type matching
controls show that one exact-\(T\) matching can exist.

A large port correspondence alone is also not contradictory: the modular
q-geometry has sharp finite-field controls.

Branch B combines them on the same edges:
\[
\boxed{
\text{one exact }T_*
+
\text{one exact lift jump }d_*
+
\text{a root-private center matching}
+
\text{a simultaneous two-port correspondence star}.
}
\tag{13}
\]

This is a much narrower object than either control separately.

Branch A is equally concrete:
\[
\boxed{
\text{the center edges which actually saturate word synthesis
carry polynomially many true integer translations.}
}
\tag{14}
\]

So exact-lift dispersion is now attached to the bad word mass, not merely to
the ambient q-column set.

---

## 7. Interface with the elliptic p-row cleanup

C02 now pays all singular p-score rows at baseline.  Hence every
power-dominant canonical strip may assume that its two fixed p-score rows
reduce to smooth genus-one curves.

Checkpoint 74 does **not** claim that the exact-\(T_*\) matching is already
the graph of an elliptic isogeny.  Main's scope correction explicitly warns
that a bounded-degree correspondence between two elliptic curves need not
imply isogeny unless it is graph-type / genus-one / otherwise rigid.

The legal next target in branch B is therefore stronger:

> use the same exact \(T_*\) and the simultaneous left/right CP73
> correspondences to force a generically single-valued (graph-type) row
> relation, or exhibit a genuine higher-genus synchronized countermodel.

Only after graph-type is proved may the non-pure \(\kappa\ne0\) j-invariant
isogeny sparsity theorem be invoked.

---

## 8. Successor

### Branch A: translation-rich critical star

Retain the anchor \(e_0\) and exploit that its \(K^{1-o(1)}\) bad partners
span polynomially many true integer \(T(f)\).  The useful theorem must use
physical cubic realizability; zero curl alone allows arbitrary lift profiles.

A promising target is a two-variable incidence bound between
\[
T(f)
\]
and the common port shift \(a_f\), since each \(f\) also carries two large
physical correspondences.

### Branch B: repeated-\(T_*\) critical star

Fix the exact translation \(T_*\), fixed lift jump \(d_*\), and the
root-private center matching (11).

Prove that the two simultaneous port correspondences determine the partner
center state generically single-valuedly from one anchor-row state.  If so,
the induced p-row relation is graph-type and the non-pure elliptic isogeny
sector is already baseline.

For the pure cubic \(\kappa=0\), keep this same object but use the Fermat
homogeneity/\(\mu_3\) structure rather than isogeny sparsity.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
