# C01 checkpoint — modular column energy splits into exact integer additive structure or broad horizontal CRT carry

**Status: PROVED exact lift-energy dichotomy on a canonical heavy strip. Scalar eighth remains OPEN.**

C02 checkpoint \`15f6bb6...\` reduces the surviving word-level matching
synthesis to q-column sets
\[
J=\{C_r:r\in\mathcal B\}\subset\mathbf F_q
\]
with near-maximal modular additive energy
\[
E_q(J)
=
\sum_{\tau\in\mathbf F_q}m_\tau^2
\ge
K^{3-o(1)},
\qquad
K=|\mathcal B|.
\]

Its remaining caveat is exact:

> small doubling modulo q does not imply additive structure for the true
> integer pair scores because the CRT lift/carry may vary.

This checkpoint resolves that caveat into a sharp dichotomy rather than
ignoring it.

Let
\[
S=\{s_r:r\in\mathcal B\}\subset\mathbf Z
\]
be the actual exact pair score on one fixed p-row of the strip.

Then either

1. \(S\) itself has near-maximal **integer** additive energy and hence a
   \(K^{1-o(1)}\) exact low-doubling core by integer BSG; or
2. one popular modular shift \(\tau\) is supported on a power-large number
   of distinct **exact horizontal CRT carry increments**.

No new Fourier coordinate is introduced.

---

## 1. Exact score set and injectivity

The canonical strip has one leaf for each q-column score
\[
C_r.
\]

On the selected p-row every leaf has one actual integer pair score
\[
s_r.
\]

Because
\[
s_r\bmod q=C_r
\]
and the q-column scores are distinct,
\[
\boxed{
r\mapsto s_r
\text{ is injective.}
}
\tag{1}
\]

Hence
\[
|S|=K.
\]

All \(s_r\) lie in one fixed residue class modulo the first prime \(p\).

---

## 2. Modular shift multiplicities

For
\[
\tau\in\mathbf F_q
\]
put
\[
m_\tau
=
\#\{(r,r'):
r\ne r',
C_{r'}-C_r=\tau\}.
\tag{2}
\]

As in C02,
\[
E_q(J)=\sum_\tau m_\tau^2.
\tag{3}
\]

---

## 3. Refine one modular matching by the exact score difference

For an exact integer difference
\[
D\in\mathbf Z
\]
define
\[
r_D
=
\#\{(r,r'):
r\ne r',
s_{r'}-s_r=D\}.
\tag{4}
\]

Because all \(s_r\) have the same residue modulo \(p\),
every live \(D\) satisfies
\[
p\mid D.
\]

Its reduction modulo \(q\) determines the unique modular shift
\[
\tau=D\bmod q.
\]

For fixed \(\tau\), let
\[
\mathcal D_\tau
=
\{D:r_D>0,\ D\bmod q=\tau\}.
\tag{5}
\]

Then exactly
\[
\boxed{
m_\tau
=
\sum_{D\in\mathcal D_\tau}r_D.
}
\tag{6}
\]

Define the exact lifted energy on that modular matching:
\[
e_\tau
=
\sum_{D\in\mathcal D_\tau}r_D^2.
\tag{7}
\]

Summing \(\tau\),
\[
\boxed{
\sum_\tau e_\tau
=
E_{\mathbf Z}(S)
:=
\sum_Dr_D^2.
}
\tag{8}
\]

This is the ordinary integer additive/difference energy of the true score
set \(S\).

---

## 4. Effective number of horizontal carry values

For every nonempty modular matching define
\[
R_\tau
=
\frac{m_\tau^2}{e_\tau}.
\tag{9}
\]

By Cauchy,
\[
1\le R_\tau\le|\mathcal D_\tau|.
\tag{10}
\]

So \(R_\tau\) is the effective number of distinct exact score-difference
lifts above the same modular shift.

Equations (3),(8),(9) give the exact comparison
\[
\begin{aligned}
E_q(J)
&=
\sum_\tau R_\tau e_\tau\\
&\le
\left(\max_\tau R_\tau\right)
E_{\mathbf Z}(S).
\end{aligned}
\]

Therefore
\[
\boxed{
E_q(J)
\le
R_{\max}E_{\mathbf Z}(S),
\qquad
R_{\max}:=\max_\tau R_\tau.
}
\tag{11}
\]

This is the lift-energy identity needed to separate modular structure from
integer carry variation.

---

## 5. Exact CRT interpretation of \(D\)

Fix canonical CRT representatives.

Since every score lies in the same p-row, for each modular shift \(\tau\)
choose the unique base lift
\[
d_\tau
\]
with
\[
d_\tau\equiv0\pmod p,
\qquad
d_\tau\equiv\tau\pmod q,
\qquad
0\le d_\tau<pq.
\]

Then every exact difference above \(\tau\) is uniquely
\[
\boxed{
D=d_\tau+pq\,\kappa,
\qquad
\kappa\in\mathbf Z.
}
\tag{12}
\]

Thus
\[
|\mathcal D_\tau|
\]
is exactly the number of distinct **horizontal integer CRT carry
increments** \(\kappa\) used by that q-shift matching.

Consequently
\[
\boxed{
R_\tau
\le
\#\{\kappa\text{ used on the }\tau\text{ matching}\}.
}
\tag{13}
\]

No modular-to-integer inference is hidden here.

---

## 6. Fixed-power dichotomy

Assume the C02 hard branch
\[
E_q(J)
\ge
K^{3-\varepsilon}
\tag{14}
\]
for some \(\varepsilon\ge0\).

Fix any \(\eta>0\).

### Branch A — no broad exact carry

If
\[
R_{\max}\le K^\eta,
\tag{15}
\]
then by (11)
\[
\boxed{
E_{\mathbf Z}(S)
\ge
K^{3-\varepsilon-\eta}.
}
\tag{16}
\]

Thus the *true integer score set* itself has high additive energy.

### Branch B — broad exact carry

If (15) fails, there is one genuine q-shift
\[
\tau_*
\]
for which
\[
\boxed{
R_{\tau_*}>K^\eta.
}
\tag{17}
\]

By (10),(13), the corresponding directed q-matching uses at least
\[
\boxed{
K^\eta
}
\tag{18}
\]
distinct exact integer differences
\[
D=d_{\tau_*}+pq\kappa,
\]
hence at least \(K^\eta\) distinct horizontal CRT carry increments
\(\kappa\).

This is a physical exact-lift spread statement, not a support statement
modulo q.

---

## 7. No-fixed-power-saving regime

In the actual surviving C02 branch,
\[
E_q(J)=K^{3-o(1)}.
\tag{19}
\]

There are now only two possibilities.

### A. Subpower effective carry spread

If
\[
R_{\max}=K^{o(1)},
\]
then
\[
\boxed{
E_{\mathbf Z}(S)=K^{3-o(1)}.
}
\tag{20}
\]

Apply Balog--Szemerédi--Gowers **over the integers**.

There exists
\[
S'\subset S,
\qquad
|S'|=K^{1-o(1)},
\]
such that
\[
\boxed{
|S'-S'|
\le
K^{o(1)}|S'|.
}
\tag{21}
\]

This is genuine exact-score low doubling.

The previous “uncontrolled CRT carry” caveat has disappeared completely on
this branch.

### B. Power carry spread

Otherwise, for some fixed \(\eta>0\) along a subsequence, one genuine
modular shift matching has
\[
\boxed{
K^\eta
}
\]
or more distinct exact horizontal CRT carry increments.

This is a new exact inverse carrier.

---

## 8. Relation between the two shores

Let the bottom exact score be
\[
s_r
\]
and the top exact score
\[
s_r+h
\]
on the fixed strip.

For a center pair \((r,r')\),
\[
(s_{r'}+h)-(s_r+h)
=
s_{r'}-s_r.
\]

Hence the exact horizontal difference \(D\), and therefore the normalized
CRT carry \(\kappa\) in (12), is **identical on both p-rows**.

Thus the broad-carry alternative is synchronized across the two physical
shores:
\[
\boxed{
\kappa_{\rm top}(r,r')
=
\kappa_{\rm bottom}(r,r').
}
\tag{22}
\]

This makes it a legitimate companion-aware state for the synchronized
two-port problem.

---

## 9. What is and is not closed

This checkpoint proves a real exact upgrade of C02's modular BSG residual.

### Closed as a logical gap

One may no longer say simply
\[
\text{“low doubling mod q, but the integer carry is arbitrary.”}
\]

If the carry is not power-broad, then the exact integer score set has the
same near-maximal additive energy and admits a genuine exact low-doubling
core.

### Still open

Neither branch is yet a contradiction.

- Exact low doubling in \(S'\) is stronger than modular low doubling, but
  existing B06 requires an additional common physical root-gap divisor.
- Broad horizontal carry variation is exact physical structure, but a
  legitimate signed/operator mechanism exploiting it still has to be
  identified.

So the updated P0 is a genuine two-branch arithmetic problem, not a
modular-lift ambiguity.

---

## 10. Successors

### Exact-low-doubling branch

Use
\[
|S'-S'|\le K^{o(1)}|S'|
\]
together with the fact that every
\[
s\in S'
\quad\text{and}\quad
s+h
\]
has a root-private cubic pair representation on the two fixed p-rows.

The next target is an exact translated-pair-score inverse, not another
modular BSG step.

### Broad-carry branch

Fix the popular
\[
\tau_*
\]
from (17).

The center matching is already directed and root-private, while its exact
horizontal score differences run through \(K^\eta\) distinct values
\[
d_{\tau_*}+pq\kappa.
\]

The next target is to couple this real carry spread to either

- the physical two-port relative label \((H,\nu)\);
- the exact C02 synchronized code shift; or
- an already-present integer Fourier/curl coordinate.

No new abstract carry Fourier variable should be inserted without an
operator-placement proof.
