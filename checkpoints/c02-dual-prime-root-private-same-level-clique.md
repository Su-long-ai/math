# C02 checkpoint — canonical dual-prime zero-curl excess forces a root-private same-level q-native clique

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED structural inverse on the canonical dual-prime CRT source. Scalar eighth remains OPEN.

The latest canonical main frontier supplies, for almost every eligible
root-scale pair
\[
p,q\asymp n,
\]
a frozen physical CRT score matrix with at most one selected unordered
physical pair in every occupied cell and
\[
\boxed{
R_{p,q}\ge n^{3+\delta-o(1)}
}
\tag{1}
\]
true zero integer mixed-carry rectangles whenever the scalar eighth has a
fixed-power excess \(n^{5+\delta}\).

This checkpoint turns (1) into a concrete physical carrier.

There exist:

- two distinct actual \(p\)-score rows \(i\ne i'\);
- one genuine nonzero exact vertical level
  \[
  h\ne0,\qquad q\mid h;
  \]
- a family \(\mathcal F\) of q-native four-root records

such that
\[
\boxed{
|\mathcal F|\ge n^{\delta-o(1)},
}
\tag{2}
\]
and distinct records of \(\mathcal F\) have disjoint physical root sets.

Every two records in \(\mathcal F\) therefore form a genuine eight-distinct
zero-curl rectangle on the same exact q-native level \(h\).

The loss from the original same-\(h\) list to the pairwise root-disjoint
family is only an absolute constant: in fact at least one fifth of the list
survives.

So the canonical projection-order obstruction is not merely “many native
codes occur.”  It contains a polynomial-size **root-private same-level
clique** in the genuine transposed q-record space.

---

## 1. Vertical records in one fixed p-row pair

Use the matrix from
\`notes/support-native-crt-single-pair-matrix.md\`.

An occupied cell
\[
(i,j)
\]
contains one selected physical unordered binary pair
\[
U_{ij}
\]
with exact integer score
\[
s_{ij}=T_{\mathbb Z}(U_{ij}).
\]

Fix two distinct p-rows
\[
i\ne i'.
\]

For every q-column \(j\) for which both cells are occupied, define the
vertical four-root record
\[
\boxed{
V_j=(U_{ij},U_{i'j})
}
\tag{3}
\]
and its exact level
\[
\boxed{
h_j=s_{ij}-s_{i'j}.
}
\tag{4}
\]

Because both cell scores have the same q-column residue,
\[
q\mid h_j.
\]

The zero-curl identity for two columns \(j,j'\) is exactly
\[
L_{ij}-L_{ij'}-L_{i'j}+L_{i'j'}=0,
\]
which is equivalent to
\[
\boxed{
h_j=h_{j'}.
}
\tag{5}
\]

Thus for a fixed row pair, zero-curl rectangles are precisely pairs of
vertical q-native records at the same exact level.

Let
\[
m_{i,i'}(h)
=
\#\{j:h_j=h\}.
\tag{6}
\]

After the already-paid exact-zero lane is removed, only \(h\ne0\) is
retained.

---

## 2. Rectangle count is a same-level square sum

Up to the harmless ordered/orientation convention and the diagonal
\(j=j'\) baseline, the true rectangle count is
\[
\boxed{
R_{p,q}
\le
O(n^3)
+
O(1)\sum_{i\ne i'}\sum_{h\ne0}
m_{i,i'}(h)^2.
}
\tag{7}
\]

The \(O(n^3)\) term is the total diagonal scale:
there are at most \(O(n^2)\) ordered p-row pairs and at most \(O(n)\)
q-columns.

Since (1) has a fixed power excess, the diagonal term is negligible.
Therefore
\[
\boxed{
\sum_{i\ne i'}\sum_{h\ne0}
m_{i,i'}(h)^2
\ge n^{3+\delta-o(1)}.
}
\tag{8}
\]

There are at most
\[
p^2=n^{2+o(1)}
\]
ordered p-row pairs. Hence one pair \((i_*,i_*')\) satisfies
\[
\boxed{
\sum_{h\ne0}m(h)^2
\ge n^{1+\delta-o(1)},
}
\tag{9}
\]
where
\[
m(h):=m_{i_*,i_*'}(h).
\]

For this fixed row pair, every q-column contributes to at most one exact
level, so
\[
\boxed{
\sum_hm(h)\le q=n^{1+o(1)}.
}
\tag{10}
\]

Consequently
\[
\max_h m(h)
\ge
\frac{\sum_hm(h)^2}{\sum_hm(h)}
\ge
n^{\delta-o(1)}.
\tag{11}
\]

Choose a nonzero exact level \(h_*\) attaining this maximum and put
\[
\mathcal V
=
\{V_j:h_j=h_*\}.
\]
Then
\[
\boxed{
|\mathcal V|
\ge n^{\delta-o(1)}.
}
\tag{12}
\]

This uses no Cauchy over an ambient native-code space.  The level is a
literal exact integer score difference in the frozen physical matrix.

---

## 3. Every vertical record has four distinct roots

Each cell \(U_{ij}\) is an unordered pair of different physical roots.

The CRT matrix has the matching property in every column:
two different occupied cells in one q-column cannot share a physical root.

Since \(i_*\ne i_*'\), the two cells
\[
(i_*,j),\qquad(i_*',j)
\]
are distinct cells in the same q-column. Therefore their two physical pairs
are disjoint.

Hence every
\[
V_j\in\mathcal V
\]
has four distinct physical endpoints.

---

## 4. One physical root occurs in at most two records of the list

The same frozen CRT matrix is a physical-root matching in every p-row.

Fix one physical root \(x\).

In row \(i_*\), the root \(x\) can occur in at most one occupied cell.
Therefore it belongs to at most one vertical record \(V_j\) through its
row-\(i_*\) pair.

Likewise, in row \(i_*'\), it can occur in at most one occupied cell, hence
in at most one vertical record through the second row.

Therefore
\[
\boxed{
\deg_{\mathcal V}(x)\le2
}
\tag{13}
\]
for every physical root \(x\).

This is much stronger than the generic fixed-level root-degree bounds:
it comes for free from the one-pair-per-cell CRT matrix plus the two fixed
p-rows.

---

## 5. Constant-loss root-private extraction

Build the conflict graph on \(\mathcal V\):
two records are adjacent when they share at least one physical root.

A record contains four roots. By (13), each of those roots occurs in at most
one *other* record. Hence every vertex of the conflict graph has degree at
most four:
\[
\boxed{
\Delta_{\rm conflict}\le4.
}
\tag{14}
\]

A greedy independent-set extraction therefore gives
\[
\boxed{
|\mathcal F|
\ge
\frac{|\mathcal V|}{5}
\ge
n^{\delta-o(1)}.
}
\tag{15}
\]

For distinct
\[
V_j,V_{j'}\in\mathcal F
\]
all eight physical roots are distinct.

Both records have the same exact level \(h_*\), so by (5) their two columns
form a true zero-curl rectangle.

This proves (2).



---

## 5A. Weighted and phase-aligned extraction loses only a constant

The degree-four conflict graph gives a stronger statement than (15).

Let
\[
\omega_j\ge0,\qquad V_j\in\mathcal V
\]
be arbitrary nonnegative physical weights.  A graph of maximum degree at
most four is properly colorable with at most five colors.  Write
\[
\mathcal V=\mathcal V_1\sqcup\cdots\sqcup\mathcal V_5
\]
with every \(\mathcal V_a\) root-private.  Then one color satisfies
\[
\boxed{
\sum_{V_j\in\mathcal V_a}\omega_j
\ge
\frac15\sum_{V_j\in\mathcal V}\omega_j.
}
\tag{15a}
\]

Thus the root-private reduction preserves a constant fraction of **positive
physical mass**, not merely cardinality.

There is also a signed version.  Let \(b_j\in\mathbb C\) be arbitrary
coefficients and suppose
\[
Z=\sum_{V_j\in\mathcal V}b_j\ne0.
\]
Rotate by the phase of \(Z\).  Partition the complex plane into a fixed
number \(M_0=O(1)\) of angular sectors of width \(<\pi/3\).  At least one
sector \(\mathcal S\) has projected real mass
\[
\sum_{j\in\mathcal S}\operatorname{Re}(e^{-i\arg Z}b_j)
\gg |Z|.
\]
Color the induced conflict graph on \(\mathcal S\) with five colors.  One
root-private color \(\mathcal F_{\rm ph}\) then satisfies
\[
\boxed{
\left|
\sum_{j\in\mathcal F_{\rm ph}}b_j
\right|
\gg |Z|
}
\tag{15b}
\]
up to an absolute constant depending only on the fixed angular partition.

Equivalently:

> any large coherent same-\(h\) column sum contains, at constant loss, a
> phase-aligned family of pairwise root-disjoint genuine q-native records.

This is the form needed by a later signed/cofactor/B09 argument.  The
root-private extraction itself creates no power loss and does not take
absolute values prematurely.


---

## 6. Native interpretation

Every member of \(\mathcal F\) is a genuine q-native record:

- exact nonzero level
  \[
  h_*;
  \]
- q divides that level;
- four physical roots are distinct;
- records are pairwise root-disjoint across the family;
- the original two p-row labels and the frozen CRT-cell provenance are
  retained.

Thus the complete graph on \(\mathcal F\) is an eight-distinct zero-curl
comparison family of size
\[
\binom{|\mathcal F|}{2}
=
n^{2\delta-o(1)}.
\tag{16}
\]

Each edge carries the true q-native difference code
\[
(\tau,z)
=
(\Delta C,-\Delta A\,\Delta B).
\tag{17}
\]

No claim is made that these edge codes collide.  Indeed the latest
one-port/Sidon audits show that a root-private physical family can be nearly
Sidon in such labels.

The point of this checkpoint is different: the linear \(\ell^1\) scalar
source has now been converted into a **literal root-private same-level
physical carrier**, so all subsequent phase/path/carrier arguments can be
run on actual records rather than on an abstract code-support set.

---

## 7. Interface with the main rich-carrier theorem

Main also proves that the sector in which a positive fraction of one true
same-\(h\) cell lies on bounded-degree characteristic-zero curves is paid by
cross-prime incidence.

Apply that theorem to the cell containing \(\mathcal V\).

Therefore on the still-unpaid branch one may simultaneously assume:

1. the root-private family (15) exists;
2. no bounded-degree exact curve captures a power-dominant fraction of the
   original same-\(h\) cell above the square-root carrier threshold.

This sharpens the canonical residual to a **root-private, curve-poor
same-level q-native clique**.

---

## 8. Exact successor

The next useful theorem should act on \(\mathcal F\) itself.

Because every two vertices give a genuine q-native four-state comparison,
the scalar linear mass is the complete pair mass before grouping by
\[
(\tau,z).
\]

Valid successors are now restricted to:

1. prove a signed/nonprincipal linear upper on this root-private same-\(h\)
   clique using an already-present physical q-native phase;
2. show that a power-size subset of \(\mathcal F\) with excessive coherence
   must lie on one bounded-degree characteristic-zero carrier, which main's
   cross-prime incidence theorem then pays;
3. build from \(\mathcal F\) a deterministic common-boundary/two-port object
   where an existing B04/B09 non-coboundary coordinate is spectrally legal.

A support-only anti-Sidon theorem is not enough.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
