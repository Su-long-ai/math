# Adversarial verifier — Klein mode alignment is a genuine new lane, not the paid tangent-collision lane

**Audited branch:** the new Klein-Fourier switch-critical split on
\`research/c4-l2-positive-closure-20261204\`.

**Status:** exact physical guardrail.  A mode-alignment minor
\[
\Delta_m=[V_{u_m,m},V_{v_m,m}]
\]
can vanish on a fully private/hollow pure-cube incidence grid while all six
ordinary pure-cube tangent/Cayley edge labels are nonzero and pairwise
distinct.  Therefore the alignment branch cannot be deleted merely by citing
the existing tangent-slope collision theorem.

This does **not** claim that \(\Delta_m=0\) alone implies switch criticality;
the fixture below has nonzero full switch determinant.  Its purpose is to
separate the new two-column carrier from an already-paid local collision.

---

## 1. Start from an existing exact hollow/private fixture

Use the first exact pure-cube tetrahedron from
\[
\texttt{check\_support\_private\_rectangle\_translation\_tetrahedron.js}
\]
with original scalar
\[
t=15255.
\]

Its three matching columns of actual incidence roots are
\[
\begin{array}{c|cccc}
(01)|(23)&39&32&27&26\\
(02)|(13)&29&1&2&4\\
(03)|(12)&30&3&13&8.
\end{array}
\tag{1}
\]

The source regression already verifies over the integers that

- all twelve incidence roots are distinct;
- the positive and reflected block pools are hollow;
- all six physical edge differences are genuine.

Now reduce the same actual roots modulo
\[
\boxed{q=127.}
\tag{2}
\]

All twelve residues remain nonzero and pairwise distinct.

---

## 2. Pure-cube Klein vectors

On the pure-cube live chart put
\[
w(r)=r^{-1}\pmod q.
\]

For matching column \(j\) and nontrivial Klein character \(\chi_m\), define
\[
V_{j,m}
=
\left(
\widehat{w^2}_j(m),
\widehat w_j(m)
\right).
\]

Use the branch convention
\[
(u_1,v_1)=(1,2),\qquad
(u_2,v_2)=(0,2),\qquad
(u_3,v_3)=(0,1).
\]

Exact modular evaluation gives
\[
\boxed{
(\Delta_1,\Delta_2,\Delta_3)
=
(12,0,5)
\quad\text{in }\mathbf F_{127}.
}
\tag{3}
\]

Thus the second two-column mode-alignment equation is genuinely satisfied.

---

## 3. No ordinary tangent-label collision is present

For the pure cube the edge tangent/Cayley label on a physical chord with
incidence roots \(r_i,r_j\) is, up to the fixed scalar already removed,
\[
W_{ij}=w(r_i)+w(r_j).
\]

For the six physical edges in the three matching columns, the exact residues
are
\[
\boxed{
(118,124,29,33,88,46).
}
\tag{4}
\]

They are all nonzero and pairwise distinct.

Therefore (3) does **not** arise from

- a repeated tangent/Cayley edge label;
- a zero tangent label;
- a repeated root;
- or a derivative-singular root.

The already-paid tangent-collision theorem does not remove this example.

---

## 4. Scope: alignment is necessary bookkeeping, not sufficient criticality

For this same fixture the full pure-cube switch-grid determinant is nonzero
modulo \(127\).

So
\[
\Delta_2=0
\]
does not by itself force the six-by-six switch matrix to lose rank.

This is consistent with the new branch note: on a switch-critical object,
either some \(\Delta_m=0\), or all \(\Delta_m\ne0\) and the reduced
three-by-three holonomy determinant vanishes.  The alignment lane is a
necessary subcase for further analysis, not an identity component of the
critical variety.

The verifier conclusion is therefore precise:

> any proof which declares the \(\Delta_m=0\) lanes paid must establish a
> new two-column arithmetic count.  It cannot relabel them as ordinary
> tangent-slope collisions.

---

## 5. Regression

\[
\texttt{experiments/adversarial\_verifier\_klein\_alignment\_clean.py}
\]
replays (1)--(4) exactly.

**LIVE C4 switch P0:** count the physical pullback of the three
mode-alignment minors, and separately the nonaligned three-by-three holonomy
determinant, retaining the three switched levels, rooted books and hollow
constraints.

The scalar theorem remains OPEN.
