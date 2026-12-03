# C01 checkpoint — pre-Bessel row/carry placement is lossless once the physical paired-B09 voltage transform is available

**Status: PROVED placement/direct-sum lemma. Scalar eighth remains OPEN.**

This checkpoint consumes the latest physical shared-character theorem
\[
\sum_{c,\chi,\xi}
\|\widetilde B_{\chi,\xi}(c)\|^2
\le
\frac{12}{p}
\sum_{c,d}\|a_{c,d}\|^2
\tag{1}
\]
for one fixed original source row \(g\) and one fixed crossed modular level
\(\delta\), where
\[
\widetilde B_{\chi,\xi}
=
\frac1{p\sqrt{p-1}}
\sum_d
a_{c,d}\,
\chi(\lambda/\mu)\,
e_p\!\left(\frac{\xi}{\alpha-1}\right).
\]

The theorem below shows that the two coordinates still named as the
"remaining global placement problem" in (1) are not themselves a power
loss:

1. summing **all original row pairs** is an exact physical direct sum;
2. summing **all exact carries/levels** may be performed by the genuine
   row-carry Fourier transform before (1), and is therefore an isometry.

Consequently, once a scalar branch has supplied the genuine normalized
voltage projector used in (1), neither row-pair count nor exact-level count
creates an additional replication norm.

The remaining issue is narrower:

> prove that the live endpoint-disjoint covariance is carried with bounded
> charge into a physical voltage-transform branch of the form (1), or pay
> its complementary nonzero-voltage/return-germ branch.

No claim is made that a voltage projector may be inserted into an arbitrary
covariance atom for free.

---

## 1. Crossed transitions are partitioned by the original row pair

Fix one good first prime \(p\).

Let \(\mathcal E\) be any set of live four-root crossed transitions used by
the B09/A04 operator.  Write one transition as an ordered pair of physical
chords
\[
e=(c,d).
\]

Let
\[
g(e)=g(c),\qquad h(e)=g(d)
\]
be their **original** A01 score rows modulo \(p\).  On the cross-row branch
\[
g(e)\ne h(e).
\]

Put
\[
\delta(e)=g(e)-h(e)\pmod p.
\tag{2}
\]

Then
\[
\boxed{
e\longmapsto (g(e),\delta(e))
}
\tag{3}
\]
is deterministic, and
\[
h(e)=g(e)-\delta(e).
\]

Therefore
\[
\boxed{
\mathcal E
=
\bigsqcup_{g,\delta}
\mathcal E_{g,\delta}.
}
\tag{4}
\]

This is a partition of **physical transitions**, not an incidence-copy
construction.

In particular, if \(a_e\) is any Hilbert-valued coefficient, then
\[
\boxed{
\sum_{g,\delta}\sum_{e\in\mathcal E_{g,\delta}}
\|a_e\|^2
=
\sum_{e\in\mathcal E}\|a_e\|^2.
}
\tag{5}
\]

The original row populations may be inserted directly:
\[
a_e
=
\frac{\widetilde a_e}
{\sqrt{N_{g(e)}N_{h(e)}}}.
\tag{6}
\]
Equation (5) then preserves the exact original
\[
\frac1{N_gN_h}
\]
squared weight.

No crossed-row population is introduced.

---

## 2. Direct-sum the physical shared-character theorem over all rows

For every block \((g,\delta)\), the nonzero-level phase ratio is
\[
q=\frac{\delta}{g},
\]
so the latest nonzero-level Jacobi/voltage theorem applies with the correct
phase
\[
\lambda_q(\alpha)
=
(1-q)\alpha-\alpha^{-1}.
\]

Let
\[
\mathcal B_{g,\delta}
\]
denote the normalized physical transform from (1), with all other data
retained as Hilbert coordinates.

For arbitrary Hilbert-valued coefficients on
\(\mathcal E_{g,\delta}\),
\[
\boxed{
\|\mathcal B_{g,\delta}a\|_2^2
\le
\frac{12M^{o(1)}}p
\sum_{e\in\mathcal E_{g,\delta}}\|a_e\|^2.
}
\tag{7}
\]

Now take the Hilbert direct sum
\[
\mathcal B
=
\bigoplus_{g,\delta}
\mathcal B_{g,\delta}.
\]

Using (5),
\[
\begin{aligned}
\|\mathcal B a\|_2^2
&=
\sum_{g,\delta}
\|\mathcal B_{g,\delta}a\|_2^2\\
&\le
\frac{12M^{o(1)}}p
\sum_{g,\delta}
\sum_{e\in\mathcal E_{g,\delta}}
\|a_e\|^2\\
&=
\boxed{
\frac{12M^{o(1)}}p
\sum_{e\in\mathcal E}\|a_e\|^2.
}
\end{aligned}
\tag{8}
\]

Thus:

\[
\boxed{
\text{all original row pairs cost no factor beyond }12/p.
}
\tag{9}
\]

This is stronger than a triangle sum over rows.  It is a literal
block-diagonal decomposition of transition space.

---

## 3. Exact carry is handled by the genuine row-carry Fourier transform

The dangerous operation identified by the earlier C03 audit was
\[
B(V)\mapsto (B(V))_{K\in\mathcal K(V)},
\]
which copies one endpoint coefficient into every incident exact level.

Do **not** perform that map.

Instead use C02's exact row-carry Fourier transform **inside the original
rows before the covariance is formed**.

For a physical chord \(c\) in row \(g\), write
\[
m(c)=\frac{P(x)-P(y)-\bar g}{p}\in\mathbb Z.
\]

Let
\[
\vartheta\in\mathbb R/\mathbb Z
\]
be the carry-Fourier variable.

Every physical crossed transition \(e=(c,d)\) may be multiplied by any
unit phase generated from the original carries, for example
\[
u_\vartheta(e)
=
e\!\left(
\vartheta\,[m(c)-m(d)]
\right),
\qquad
|u_\vartheta(e)|=1.
\tag{10}
\]

More generally, the opposite B09 transition and the remaining original
chords may be retained in the Hilbert coefficient and carry their own
row-carry Fourier phases.  The only property needed below is
\[
\|u_\vartheta(e)a_e\|=\|a_e\|.
\]

For each fixed \(\vartheta\), apply (8) to
\[
a_e^{(\vartheta)}
=
u_\vartheta(e)a_e.
\]
Since (8) accepts arbitrary Hilbert-valued coefficients,
\[
\|\mathcal B a^{(\vartheta)}\|_2^2
\le
\frac{12M^{o(1)}}p
\sum_e\|a_e\|^2.
\tag{11}
\]

Integrating over the genuine carry-Fourier coordinate gives
\[
\boxed{
\int_0^1
\|\mathcal B a^{(\vartheta)}\|_2^2\,d\vartheta
\le
\frac{12M^{o(1)}}p
\sum_e\|a_e\|^2.
}
\tag{12}
\]

No exact-level support cardinality appears.

Equivalently, exact-level equality may be enforced by ordinary Fourier
orthogonality in the original carry sequences, rather than by copying
endpoint vectors into exact-\(K\) slices.

This is exactly the safe all-\(t\) operation identified by C02 checkpoint
17.

---

## 4. The opposite B09 transition may remain a Hilbert decoration

An endpoint-disjoint covariance atom contains two crossed transitions,
schematically
\[
e_+,\qquad e_-,
\]
together with exact lift, A02 code, orientation, phase-slice, and original
row data.

The physical shared-character theorem is Hilbert-valued.  Therefore when
applying (7) to \(e_+\), put **all data of \(e_-\)** and every exact
auxiliary label into the coefficient Hilbert space:
\[
a_{e_+}
\in
\mathcal H_{\rm opp}.
\]

The estimate (7) is unchanged.

This is a support/placement statement only.  It does not claim that an
arbitrary scalar covariance already contains the voltage Fourier projector
needed to define \(\mathcal B\).

But it proves:

\[
\boxed{
\text{once that projector is genuinely present, the opposite transition,
lifts, codes and exact levels cause no further placement loss.}
}
\tag{13}
\]

---

## 5. Critical-scale exponent

At the first-prime scale
\[
p=n^{2+o(1)},
\]
equation (12) gives
\[
\boxed{
\text{squared-energy cost}
\le
n^{-2+o(1)}
\sum_e\|a_e\|^2.
}
\tag{14}
\]

If the coefficient already contains
\[
\frac1{\sqrt{N_gN_h}},
\]
then (14) preserves the full original reciprocal row normalization.

Thus neither
- the number of row pairs,
- the number of exact carries,
- the number of B09 phase/code slices,

is the missing power **after entry into the physical voltage transform**.

---

## 6. What remains — exact first non-isometric map

The theorem deliberately does not manufacture the voltage delta.

The factor
\[
p^{-1}
\]
inside the normalized transform comes from a genuine modular B04 voltage
projector / Fourier delta.  Such a projector is available on the physical
cycle/path branches where B04 voltage is actually imposed.

It is **not** legal to insert it into an arbitrary endpoint-disjoint
covariance atom merely because the coordinate
\[
v(\alpha)=\frac1{\alpha-1}
\]
can be evaluated there.

Therefore the first remaining map is now:

\[
\boxed{
\text{row-normalized endpoint-disjoint covariance}
\longrightarrow
\text{bounded-charge physical voltage carrier}.
}
\tag{15}
\]

After (15), equations (8)--(14) pay the spectral kernel and its row/carry
placement.

The complementary branch is a genuine nonzero-voltage / return-germ
problem, for which the current B04 tracker/monodromy machinery is the
appropriate successor.

---

## 7. Impact on the current frontier

This sharpens the statement "remaining global obstruction is placement
across rows and exact levels."

The correct statement is now:

- **row-pair placement:** paid by the physical partition (4);
- **exact-level placement:** paid by genuine row-carry Fourier before
  covariance, (12);
- **opposite transition / A02 / lift decoration:** free inside the
  Hilbert-valued theorem;
- **actual remaining interface:** construct/charge the physical B04
  voltage carrier before positive endpoint collapse.

So the next high-value theorem is combinatorial/operator-theoretic, not
another phase or fixed-fibre estimate:

> transfer a target-scale fraction of the maximal endpoint-disjoint
> covariance into the existing weighted B04 path/cycle carrier with bounded
> coefficient replication, or show that failure forces the already
> structured nonzero-voltage return-germ branch.

No global STATUS.md or HANDOFF.md edit is made.
