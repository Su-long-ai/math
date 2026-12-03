# C02 checkpoint — fixed-label multicarry fan contains a fixed physical target-chord star

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED strengthening of the short-cycle reduction. Scalar eighth remains OPEN at source-side elimination on the fixed-target star.

C01's fixed-word-label multicarry fan and C02's all-boundary finite-fibre theorem imply more than a bounded support cycle.

After choosing one center edge for each of
\[
R\ge K^{\eta/2-o(1)}
\]
distinct exact horizontal differences, every chosen center edge has a genuine outer matching of size
\[
K^{1-o(1)}
\]
inside the same literal word cell
\[
(\tau_*,H_*,\nu_*).
\]

Each matching edge has a literal left graph-boundary root which is one of the four roots of its left outer record.  There are only \(4K\) such roots in the globally root-private book.

Therefore one fixed physical boundary root
\[
a_*
\]
is used by
\[
\boxed{R K^{-o(1)}\ge K^{\eta/2-o(1)}}
\]
pairwise distinct exact carries.

Root privacy makes \(a_*\) belong to one unique outer record
\[
s_*.
\]

The deterministic B04 selector has only a fixed finite role menu.  Refining once more by that role, one may assume that the selected outer positive-negative target chord is the **same literal chord**
\[
\boxed{d_*=(a_*,v_*)}
\]
for every retained exact carry.

Thus Branch II contains a star of
\[
K^{\eta/2-o(1)}
\]
different exact center differences with

- the same native shift \(\tau_*\);
- the same full word label \((H_*,\nu_*)\);
- the same left outer record \(s_*\);
- the same left physical graph boundary \(a_*\);
- and, after finite role refinement, the same left target chord \(d_*\).

Only the source center pair and the right outer word are allowed to move.

This is exactly the proof order needed for the existing fixed-boundary/fixed-target B04-B09 rational formulas.

---

## 1. One matching per distinct exact carry

Use the matching extraction from
\[
\texttt{c02-fixed-label-multicarry-short-boundary-cycle.md}.
\]

For each distinct exact difference
\[
D=d_{\tau_*}+pq\kappa
\]
choose one heavy center edge \(e_D\) and a matching
\[
\mathcal M_D
\]
of actual outer words satisfying
\[
|\mathcal M_D|=K^{1-o(1)}.
\]

There are
\[
R\ge K^{\eta/2-o(1)}
\]
such distinct colors.

Hence the total number of colored word incidences is
\[
\sum_D|\mathcal M_D|
=
RK^{1-o(1)}.
\tag{1}
\]

---

## 2. Pigeonhole a fixed left physical root

For every matching edge
\[
(s,u)\in\mathcal M_D
\]
the deterministic port-1 selector chooses a literal graph-boundary root
\[
a=u_1(e_D,s)
\]
which is one of the four roots of \(s\).

Across the whole root-private book there are at most
\[
4K
\]
possible left boundary roots.

So some root \(a_*\) supports at least
\[
\frac{RK^{1-o(1)}}{4K}
=
RK^{-o(1)}
\tag{2}
\]
colored matching edges.

For one fixed color \(D\), \(\mathcal M_D\) is a matching on outer records.  Therefore a fixed left outer record contributes at most one matching edge of color \(D\).  Since root privacy makes \(a_*\) belong to a unique outer record, the incidences in (2) come from pairwise distinct carry colors up to the harmless finite selector multiplicity.

Thus after discarding a constant factor,
\[
\boxed{
\#\{D:\text{some selected word of color }D
\text{ has left boundary }a_*\}
\ge
RK^{-o(1)}.
}
\tag{3}
\]

Let
\[
s_*
\]
be the unique outer record containing \(a_*\).

Then the same \(s_*\) appears in all retained words.

---

## 3. Fix the entire left target chord

For a center record \(r\) and outer record \(s\), the deterministic role-switch selector chooses a positive-negative chord
\[
d_1(r,s)=(u,v)
\]
from the physical roots of \(s\).

The outer record has only four such positive-negative chord choices.

The selector also has only the already-fixed finite orientation/role menu.

Therefore among the carry colors in (3), one literal chord
\[
d_*=(a_*,v_*)
\subset s_*
\]
and one selector role occur for at least a fixed positive fraction.

Hence there is a carry set
\[
\mathcal D_*
\]
with
\[
\boxed{
|\mathcal D_*|
\ge
K^{\eta/2-o(1)}
}
\tag{4}
\]
such that every \(D\in\mathcal D_*\) has a word
\[
W_D
\]
whose port-1 target chord is exactly \(d_*\).

No residue-only identification is used: \(d_*\) is a literal physical chord in the root set.

---

## 4. What moves on the star

For each
\[
D\in\mathcal D_*
\]
write the selected center edge as
\[
e_D=(r_D,r'_D).
\]

All of these satisfy
\[
C(r'_D)-C(r_D)=\tau_*,
\tag{5}
\]
but their exact upper-row differences
\[
s(r'_D)-s(r_D)=D
\tag{6}
\]
are pairwise distinct.

The left port now compares two source center chords
\[
c_1(r_D),\qquad c_1(r'_D)
\]
against the same target chord
\[
d_*.
\]

The right port uses some outer record
\[
u_D
\]
and target chord \(d_2(r_D,u_D)\), which may vary with \(D\).

Nevertheless the full relative word label is fixed:
\[
\boxed{
(H_{\rm word},\nu_{\rm word})(W_D)
=
(H_*,\nu_*)
}
\tag{7}
\]
for all
\[
D\in\mathcal D_*.
\]

Thus the residual is a source-variable family on one fixed physical target chord.

---

## 5. Source-chord relation to the full center record

After finite role refinement, one center record has the form
\[
r=(x_1,x_2;y_1,y_2)
\]
with fixed exact record level
\[
P(x_1)+P(x_2)-P(y_1)-P(y_2)=h.
\tag{8}
\]

The two deterministic port source chords are
\[
c_1(r)=(x_1,y_1),
\qquad
c_2(r)=(x_1,y_2)
\tag{9}
\]
up to the fixed finite role permutation.

Write
\[
g_1=P(x_1)-P(y_1),
\qquad
g_2=P(x_1)-P(y_2).
\]

Then
\[
h-(g_1+g_2)
=
P(x_2)-P(x_1).
\tag{10}
\]

On the physical monotone tail, \(P\) is injective.  Therefore the two source chords together with \(h\) determine the omitted root \(x_2\) with bounded algebraic multiplicity.

In particular the full upper-row pair score
\[
S(r)=P(x_1)+P(x_2)
\tag{11}
\]
is a bounded-degree algebraic function of the two port source chords and the fixed level \(h\).

Hence the distinct exact carry condition
\[
D=S(r'_D)-S(r_D)
\tag{12}
\]
is genuinely encoded in the **joint two-port source geometry**, even though it is invisible to either single port alone.

This identifies the correct elimination target.

---

## 6. Exact next theorem

The fixed-label broad-carry branch is now reduced to:

> fixed literal target chord \(d_*\), fixed native center shift \(\tau_*\), fixed full two-port word label \((H_*,\nu_*)\), fixed exact record level \(h\), and \(K^{\eta/2-o(1)}\) source-center pairs with pairwise distinct exact upper-row score differences \(D\).

A successful source-side theorem may prove one of:

1. the above fixed-target joint two-port fibre has only \(M^{o(1)}\) possible exact \(D\);
2. power-many \(D\)'s force a bounded-degree characteristic-zero source correspondence, paid by the existing genus ledger;
3. the varying right targets \(u_D\) form a second rich carrier which can be charged by cross-prime incidence.

What is not sufficient is another fixed-source target fibre: the target \(d_*\) is now fixed and the source pair is exactly the moving variable.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
