# C04 checkpoint 71 — synchronized strips have a one-sequence integer-lift normal form

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED exact integer-lift reduction and popular-shift dichotomy for the residual fixed-\(\tau\) matching. Scalar eighth remains OPEN.

C02 and checkpoint 70 reduce the final spectral obstruction to a popular native
column shift
\[
\tau
\]
inside one synchronized two-row CRT strip, together with a possible pair of large physical port correspondences.

To use information absent from the finite-field sharpness models, one must now restore the **exact integer lifts**.

On a synchronized strip this restoration is especially simple.

Fix the two physical \(p\)-rows
\[
i,\ i'
\]
and a set of \(q\)-columns \(J\).  Let the selected binary-pair scores be
\[
S_j:=s_{ij},
\qquad
S'_j:=s_{i'j}.
\]

By definition of the synchronized strip,
\[
\boxed{
S_j-S'_j=h
}
\tag{1}
\]
for the same fixed nonzero integer \(h\) and every \(j\in J\).

Write the single-pair CRT representation
\[
s_{ij}=a_i+b_j+pqL_{ij},
\qquad
s_{i'j}=a_{i'}+b_j+pqL_{i'j}.
\tag{2}
\]

Then (1) forces
\[
\boxed{
L_{ij}-L_{i'j}=\lambda
}
\tag{3}
\]
with one integer \(\lambda\) independent of \(j\).

Thus there is only **one** free integer lift sequence
\[
\ell_j:=L_{i'j},
\tag{4}
\]
and
\[
\boxed{
S_j=a_i+b_j+pq(\ell_j+\lambda),
\qquad
S'_j=a_{i'}+b_j+pq\ell_j.
}
\tag{5}
\]

This exact normal form turns the popular-\(\tau\) center matching into a clean lift-jump problem.

For a fixed residue shift \(\tau\), the canonical CRT representative difference
\[
b_{j'}-b_j
\]
takes only \(O(1)\) integer values (at most two after choosing representatives in one interval of length \(pq\)).  Therefore the exact score shift
\[
S_{j'}-S_j
\]
is determined by that finite wrap choice and the single integer
\[
\ell_{j'}-\ell_j.
\]

Consequently every large fixed-\(\tau\) matching satisfies a sharp dichotomy:

1. **lift-rich:** the lift jumps \(\ell_{j'}-\ell_j\) take polynomially many values;
2. **exact-translation-rich:** one actual integer score translation
   \[
   T=S_{j'}-S_j
   \]
   occurs on a polynomial fraction of the matching.

This is the exact arithmetic datum missing from the purely modular Cauchy-sharp models.

---

## 1. Constant row-lift difference

Subtract the two equations in (2):
\[
S_j-S'_j
=
(a_i-a_{i'})
+
pq(L_{ij}-L_{i'j}).
\tag{6}
\]

The left side is the fixed integer \(h\).  Hence
\[
L_{ij}-L_{i'j}
=
\frac{h-(a_i-a_{i'})}{pq},
\tag{7}
\]
which is independent of \(j\).

Because each \(L\) is an integer, the right side is automatically an integer on every occupied synchronized strip.

Call it
\[
\lambda.
\]

This proves (3)--(5).

The zero-curl rectangle identity is automatic on these two rows:
\[
L_{ij}-L_{ij'}-L_{i'j}+L_{i'j'}
=
(\ell_j+\lambda)-(\ell_{j'}+\lambda)-\ell_j+\ell_{j'}
=0.
\tag{8}
\]

So the synchronized-strip zero curl contains no hidden second lift sequence.

---

## 2. Canonical column representatives

Choose the additive CRT lift \(b_j\) in one fixed interval of length \(pq\), with
\[
b_j\equiv0\pmod p,
\qquad
b_j\equiv j\pmod q.
\tag{9}
\]

Fix a nonzero native column shift
\[
\tau\in\mathbf F_q.
\]

For a directed center pair
\[
j\to j',
\qquad
j'-j=\tau\pmod q,
\tag{10}
\]
the difference
\[
b_{j'}-b_j
\]
satisfies
\[
b_{j'}-b_j\equiv0\pmod p,
\qquad
b_{j'}-b_j\equiv\tau\pmod q.
\tag{11}
\]

Inside the difference interval of length \(<2pq\), one residue class modulo \(pq\) has at most two representatives.

Therefore there is a set
\[
\mathcal B_\tau
\]
with
\[
\boxed{
|\mathcal B_\tau|\le2
}
\tag{12}
\]
such that every edge of the fixed-\(\tau\) matching obeys
\[
b_{j'}-b_j\in\mathcal B_\tau.
\tag{13}
\]

Changing the half-open convention for the canonical interval only changes the harmless absolute constant.

---

## 3. Exact score shifts are lift jumps plus a finite wrap

From (5),
\[
\begin{aligned}
S_{j'}-S_j
&=
(b_{j'}-b_j)
+
pq(\ell_{j'}-\ell_j).
\end{aligned}
\tag{14}
\]

The same identity holds on the lower row:
\[
S'_{j'}-S'_j
=
(b_{j'}-b_j)
+
pq(\ell_{j'}-\ell_j).
\tag{15}
\]

Thus the two physical rows have **exactly the same inter-column integer score shift**.

Define the lift jump
\[
d(j,j')=\ell_{j'}-\ell_j.
\tag{16}
\]

For fixed \(\tau\),
\[
\boxed{
T(j,j')
:=
S_{j'}-S_j
=
\beta+pqd,
\qquad
\beta\in\mathcal B_\tau.
}
\tag{17}
\]

Hence
\[
\boxed{
\#\{T(j,j'):(j,j')\in\mathcal M_\tau\}
\le
2\,
\#\{d(j,j'):(j,j')\in\mathcal M_\tau\}.
}
\tag{18}
\]

Conversely, once \(\beta\) is fixed, \(T\) determines \(d\) exactly.

---

## 4. Popular-shift lift/translation dichotomy

Let
\[
m_\tau=|\mathcal M_\tau|.
\]

Fix
\[
0<\eta<1.
\]

Let
\[
D_\tau
=
\#\{d(j,j'):(j,j')\in\mathcal M_\tau\}
\tag{19}
\]
be the lift-jump support.

### Lift-rich branch

If
\[
D_\tau\ge K^\eta,
\tag{20}
\]
then the fixed native shift already carries
\[
\boxed{K^\eta}
\]
distinct exact integer lift jumps.

This is a genuine integer-carry spread, invisible to the modular \((H,\nu)\) sharpness examples.

### Exact-translation-rich branch

If instead
\[
D_\tau<K^\eta,
\tag{21}
\]
then by (12),(17) the exact score shift \(T\) takes fewer than
\[
2K^\eta
\]
values.

Pigeonhole gives one actual integer
\[
T_*
\]
such that
\[
\boxed{
\#\{(j,j')\in\mathcal M_\tau:
S_{j'}-S_j=T_*\}
\ge
\frac{m_\tau}{2K^\eta}.
}
\tag{22}
\]

The same center pairs also satisfy
\[
\boxed{
S'_{j'}-S'_j=T_*.
}
\tag{23}
\]

So one exact translation occurs **simultaneously on both physical p-rows**.

For a popular shift with
\[
m_\tau\ge K^{1-o(1)},
\]
choosing arbitrarily small fixed \(\eta>0\) gives
\[
\boxed{
K^{1-\eta-o(1)}
}
\tag{24}
\]
root-private center pairs sharing the same true integer translation \(T_*\) on both rows.

This is stronger than a modular repeated shift.

---

## 5. Combination with C02's column-energy stability

C02 checkpoint
\[
\texttt{c02-word-matching-column-additive-energy-stability.md}
\]
proves that if the word-level route has no fixed-power saving, the column set
\[
J=\{C(R_r)\}
\]
has
\[
E_+(J)\ge K^{3-o(1)}.
\tag{25}
\]

After BSG there is a core
\[
J'\subset J,
\qquad
|J'|=K^{1-o(1)},
\qquad
|J'-J'|\le K^{1+o(1)}.
\tag{26}
\]

On this core the ordered-pair mass
\[
|J'|^2
\]
is spread over only
\[
K^{1+o(1)}
\]
native shifts.

Therefore a power-dominant part of the core lies on shifts with
\[
\boxed{
m_\tau=K^{1-o(1)}.
}
\tag{27}
\]

Apply Section 4 to any such popular shift.

Hence a near-critical strip has the following **fully arithmetic** continuation:

\[
\boxed{
\text{either a popular }\tau\text{ is lift-rich,}
\quad
\text{or it contains a near-linear exact translation matching.}
}
\tag{28}
\]

---

## 6. Combination with checkpoint 70

Checkpoint 70 shows that failure of better-than-Cauchy on one fixed popular \(\tau\) forces, for two distinct center pairs \(e,f\in\mathcal M_\tau\), two simultaneous large shifted port correspondences.

Checkpoint 71 adds an independent exact-integer refinement on that **same matching**.

Thus the true terminal inverse is now one of:

### A. Lift-rich double correspondence

The same popular matching carries

- the CP70 left/right \(K^{1-o(1)}\) physical label correspondences;
- at least \(K^\eta\) distinct integer lift jumps.

This is the correct interface for B01's phase-or-lift / integer-carry machinery.

### B. Exact-translation double correspondence

There is a submatching of size
\[
K^{1-\eta-o(1)}
\]
on which

- both p-rows undergo the same fixed integer pair-score translation \(T_*\);
- the CP70 two-port correspondence structure remains available after one further dyadic/pigeonhole refinement.

This is a genuine repeated physical translation, not a modular score slice.

A08 shows that a **single** linear exact-translation matching can be real, so the translation alone is not a contradiction.  The new content is its coexistence with the synchronized two-port double correspondence and the low-doubling column core.

---

## 7. What this does not claim

Checkpoint 71 does not claim:

- that low doubling modulo \(q\) lifts to low doubling of the exact integer scores;
- that the lift-rich branch is already paid;
- that one exact translation matching is impossible;
- or that the scalar eighth is closed.

It removes one ambiguity:

\[
\boxed{
\text{the only exact-lift freedom in a synchronized two-row strip is one scalar sequence }\ell_j.
}
\]

Therefore future arithmetic work need not manipulate a two-dimensional lift matrix on this branch.

---

## 8. Successor

Use the two terminal branches separately.

1. **Lift-rich:** compare the \(K^\eta\) lift-jump support on a popular fixed-\(\tau\) matching with the existing B01 phase-or-lift spread and C01 exact-shift/row Fourier ledger.  The goal is an aggregate signed square function, not a new modular fibre.
2. **Exact translation:** retain the same integer \(T_*\) on both p-rows and test the CP70 double correspondence against the fixed-translation binary-cubic norm/resultant machinery.  A08 is the matching-only control; any additional two-port reuse must be quantified rather than assumed contradictory.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
