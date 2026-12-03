# C04 checkpoint 72 — q-column energy splits exactly into integer score energy versus lift dispersion

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED aggregate exact-integer inverse for the synchronized CRT strip. Scalar eighth remains OPEN.

Checkpoint 71 shows that a synchronized two-row CRT strip has only one free lift sequence.  This permits an exact global comparison between

- the additive energy of the q-column/native-score set \(J\subset\mathbf F_q\), which C02 has shown must be near-maximal on any surviving critical strip; and
- the additive energy of the **actual integer binary-pair scores**
  \[
  \mathcal S=\{S_j:j\in J\}\subset\mathbf Z.
  \]

No projection or new Fourier variable is used.

For a directed q-shift \(\tau\), let
\[
m_\tau
=
\#\{(j,j')\in J^2:j'-j=\tau\pmod q\}.
\]
Partition those pairs by their true integer score difference
\[
T=S_{j'}-S_j.
\]
Write
\[
m_{\tau,T}
=
\#\{(j,j')\in J^2:
j'-j=\tau\pmod q,\,
S_{j'}-S_j=T\}.
\]

Because
\[
T\equiv \tau\pmod q,
\]
one exact integer \(T\) belongs to exactly one residue shift \(\tau\). Hence

\[
\boxed{
E_+(\mathcal S)
=
\sum_{\tau}\sum_T m_{\tau,T}^2.
}
\tag{1}
\]

Meanwhile
\[
\boxed{
E_+(J)
=
\sum_\tau m_\tau^2,
\qquad
m_\tau=\sum_Tm_{\tau,T}.
}
\tag{2}
\]

Thus the entire gap between modular q-column energy and true integer score energy is exactly the splitting of one modular shift among several integer lift jumps.

Define the effective number of exact translations on one shift by
\[
R_\tau^{\rm eff}
=
\frac{m_\tau^2}
{\sum_Tm_{\tau,T}^2}
\qquad (m_\tau>0).
\tag{3}
\]

Then
\[
\boxed{
E_+(\mathcal S)
=
\sum_\tau\frac{m_\tau^2}{R_\tau^{\rm eff}}.
}
\tag{4}
\]

This gives a sharp aggregate dichotomy on every critical strip.

If C02's surviving branch has
\[
E_+(J)\ge K^{3-o(1)},
\tag{5}
\]
then for every fixed \(\eta>0\), either

1. **exact-score structured branch**
   \[
   E_+(\mathcal S)\ge K^{3-\eta-o(1)},
   \tag{6}
   \]
   so Balog--Szemerédi--Gowers over \(\mathbf Z\) gives a
   \(K^{1-O(\eta)-o(1)}\)-sized subset of **actual integer pair scores**
   with \(K^{O(\eta)+o(1)}\) doubling; or

2. **lift-dispersed branch** a fixed-power fraction of the modular energy lies on shifts with
   \[
   R_\tau^{\rm eff}\ge K^{\eta-o(1)}.
   \tag{7}
   \]
   Equivalently, the q-column coherence is being split among polynomially many effective exact translations/lift jumps.

This is stronger and cleaner than selecting one popular \(\tau\): it identifies the exact arithmetic equality mechanism of the q-column energy itself.

---

## 1. Synchronized integer score normal form

Use checkpoint 71:
\[
S_j=a_i+b_j+pq(\ell_j+\lambda),
\]
\[
S'_j=a_{i'}+b_j+pq\ell_j,
\]
with
\[
S_j-S'_j=h
\]
for one fixed nonzero integer \(h\).

Distinct q-columns give distinct residues \(S_j\bmod q\), so the integer scores \(S_j\) are pairwise distinct.

For any pair \(j,j'\),
\[
T(j,j')=S_{j'}-S_j
\]
satisfies
\[
T(j,j')\equiv j'-j\pmod q.
\tag{8}
\]

Therefore the reduction map
\[
T\mapsto \tau=T\bmod q
\]
is single-valued and separates the exact-difference classes.

---

## 2. Exact energy decomposition

The integer additive energy is
\[
E_+(\mathcal S)
=
\#\{
S_{j_2}-S_{j_1}
=
S_{j_4}-S_{j_3}
\}.
\]

Group by the common exact difference \(T\):
\[
E_+(\mathcal S)
=
\sum_T
r_{\mathcal S-\mathcal S}(T)^2.
\tag{9}
\]

But
\[
r_{\mathcal S-\mathcal S}(T)
=
m_{\tau,T},
\qquad
\tau=T\bmod q.
\]

Since one \(T\) has only one \(\tau\), (9) is exactly (1).

Likewise the modular energy of the column set is
\[
E_+(J)
=
\sum_\tau m_\tau^2,
\tag{10}
\]
which is (2).

No inequality has occurred yet.

---

## 3. Effective lift multiplicity

For one nonempty shift, define
\[
R_\tau^{\rm eff}
=
\frac{(\sum_Tm_{\tau,T})^2}
{\sum_Tm_{\tau,T}^2}.
\]

By Cauchy,
\[
1\le R_\tau^{\rm eff}
\le
\#\{T:m_{\tau,T}>0\}.
\tag{11}
\]

Checkpoint 71 identifies the support on the right with the exact lift-jump support, up to the two canonical CRT wrap values. Hence
\[
R_\tau^{\rm eff}
\]
is a genuine quantitative measure of lift dispersion, not an abstract entropy.

Rearranging its definition gives
\[
\sum_Tm_{\tau,T}^2
=
\frac{m_\tau^2}{R_\tau^{\rm eff}}.
\]
Summing \(\tau\) proves (4).

---

## 4. Aggregate dichotomy

Assume the C02 critical branch (5).

Fix \(\eta>0\) and split shifts into
\[
\mathcal T_{\rm low}
=
\{\tau:R_\tau^{\rm eff}<K^\eta\},
\]
\[
\mathcal T_{\rm high}
=
\{\tau:R_\tau^{\rm eff}\ge K^\eta\}.
\]

From (4),
\[
E_+(\mathcal S)
\ge
K^{-\eta}
\sum_{\tau\in\mathcal T_{\rm low}}m_\tau^2.
\tag{12}
\]

If
\[
\sum_{\tau\in\mathcal T_{\rm low}}m_\tau^2
\ge
\frac12E_+(J),
\]
then (5),(12) give
\[
\boxed{
E_+(\mathcal S)
\ge
K^{3-\eta-o(1)}.
}
\tag{13}
\]

Otherwise
\[
\boxed{
\sum_{\tau\in\mathcal T_{\rm high}}m_\tau^2
\ge
\frac12E_+(J)
\ge
K^{3-o(1)}.
}
\tag{14}
\]

Thus a fixed-power fraction of the q-column energy lies on shifts with effective lift multiplicity at least \(K^\eta\).

This proves the stated dichotomy.

---

## 5. Exact-score structured branch gives a genuine integer BSG core

Assume (13).

Since
\[
|\mathcal S|=K,
\]
the maximum possible additive energy is \(K^3\). Therefore (13) is polynomially close to maximal.

The classical Balog--Szemerédi--Gowers theorem over the torsion-free abelian group \(\mathbf Z\) gives a subset
\[
\mathcal S_0\subset\mathcal S
\]
with
\[
\boxed{
|\mathcal S_0|
\ge
K^{1-O(\eta)-o(1)}
}
\tag{15}
\]
and
\[
\boxed{
|\mathcal S_0-\mathcal S_0|
\le
K^{O(\eta)+o(1)}
|\mathcal S_0|.
}
\tag{16}
\]

These are **actual integer binary-pair scores**, not residues modulo q.

Moreover the lower-row scores are exactly
\[
\mathcal S_0-h,
\]
so the same small-doubling set occurs simultaneously on both physical p-rows.

Thus the structured branch produces a large true two-row carrier
\[
\boxed{
\mathcal S_0
\quad\text{and}\quad
\mathcal S_0-h
}
\tag{17}
\]
with one fixed nonzero exact translation \(h\) between the rows.

This is strictly stronger than C02's modular BSG core.

---

## 6. Lift-dispersed branch

Assume (14).

For every \(\tau\in\mathcal T_{\rm high}\),
\[
R_\tau^{\rm eff}\ge K^\eta.
\]

Because checkpoint 71 shows at most two CRT wrap values for a fixed \(\tau\), the same lower bound, up to a factor two, applies to the effective distribution of
\[
\ell_{j'}-\ell_j.
\]

Hence the critical modular q-column energy is genuinely spread over polynomially many integer lift jumps.

This is the exact branch where C01's phase/lift machinery can potentially act.  It is not enough merely to say that many lift values exist; future use must retain an already-legal signed coordinate before positivity.

---

## 7. Combination with checkpoint 70

Checkpoint 70 says failure of fixed-\(\tau\) spectral strictness forces two simultaneous large port correspondences for one common group shift.

Checkpoint 72 says the same near-critical strip additionally satisfies one of:

- a large **exact integer small-doubling pair-score core** \(\mathcal S_0\), simultaneously translated by \(h\) on the lower row;
- or a fixed-power **effective lift-dispersion** of the popular q-shift energy.

Therefore a surviving counterexample no longer has a purely modular description.

Its terminal structure is:

\[
\boxed{
\text{CP70 double port correspondence}
+
\begin{cases}
\text{exact integer small-doubling two-row score core},\\
\text{or}\\
\text{polynomial effective lift-jump dispersion}.
\end{cases}
}
\tag{18}
\]

This is the correct interface for the next arithmetic step.

---

## 8. Controls and limitations

This checkpoint does **not** claim that an exact small-doubling score set is impossible.

A08-type matching families warn that linear exact-translation structure may be real.

Likewise the lift-dispersed branch is not automatically a signed saving because the scalar fixed-level phase can gauge away an absolute exact score.

What is new is the aggregate exact-integer dichotomy, which rules out a third possibility in which

- q-column energy is near maximal,
- exact score energy is low,
- and lift jumps are effectively concentrated.

No such branch exists.

---

## 9. Successor

### Exact-score structured branch

Use the true carrier (17), not the modular q-column set.  Test whether a
\(K^{1-O(\eta)}\) low-doubling set of exact cubic binary-pair scores can coexist with the CP70 two-port double correspondence without forcing:

- one fixed bounded-degree characteristic-zero carrier;
- a large resultant/ordinary-defect class already paid by the existing cross-prime incidence machinery;
- or an A08-type matching-only model, which would show the remaining word spectral route is sharp.

### Lift-dispersed branch

Retain the lift jump together with the CP70 common group shift and look for an existing legal phase/lift square function.  Do not introduce a new exact-score Fourier projector after the two-port positive amplification.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
