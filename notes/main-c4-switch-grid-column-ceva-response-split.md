# C4 switch-grid criticality: column-Ceva plus a \(3\times3\) response collision

**Branch:** \`research/c4-switch-grid-block-response-20261204\`  
**Date:** 2026-12-04  
**Status:** PROVED exact block factorization of the derivative-regular
switch-grid critical matrix. The private \(C_4\) count remains OPEN, but the
remaining \(6\times6\) Cayley-grid determinant is reduced to one explicit
three-factor column-Ceva carrier and, off that carrier, one \(3\times3\)
response determinant.

This continues the exact common-coordinate reduction in

- \`integrator-k4-switch-incidence-grid-determinant.md\`;
- \`integrator-k4-unified-cayley-grid-critical.md\`.

For \(\kappa\ne0\), the latter writes the derivative-regular switch matrix,
up to one fixed nonzero scalar, as

\[
\boxed{
\mathcal M_{\rm sw}
=
\begin{pmatrix}
\mathscr L(\zeta)\\
\mathscr L(\zeta^{-1})
\end{pmatrix},
}
\tag{1}
\]

where \(\zeta_{i,m}\) is the genuine one-root Cayley coordinate on the
\(4\times3\) incidence grid.

The new point is that the six columns of \(\mathscr L(f)\) have a natural
\(3+3\) split:

\[
(\text{physical score-vertex motions }c_1,c_2,c_3)
\quad\oplus\quad
(\text{matching-block motions }\beta_0,\beta_1,\beta_2).
\]

Write

\[
\boxed{
\mathscr L(f)
=
\bigl(C(f)\ \ B(f)\bigr),
}
\tag{2}
\]

with \(C(f),B(f)\in M_{3\times3}\).

Then:

1. \(\det B(f)\) is an explicit **two-term three-factor Ceva polynomial**;
2. on the chart \(\det B(\zeta)\ne0\), switch-criticality is equivalent to
   one \(3\times3\) Schur-response determinant;
3. when both \(B(\zeta)\) and \(B(\zeta^{-1})\) are invertible, the response
   has the especially transparent form
   \[
   \det\bigl(R(\zeta^{-1})-R(\zeta)\bigr)=0,
   \qquad
   R(f):=B(f)^{-1}C(f).
   \]

Thus the switch-critical branch is no longer an opaque \(6\times6\)
condition even on the unified Cayley grid.

---

## 1. Recall the curl row operator

Use the three Hamiltonian sign vectors

\[
s_0=(-1,-1,+1,+1),
\]
\[
s_1=(-1,+1,-1,+1),
\]
\[
s_2=(-1,+1,+1,-1),
\tag{3}
\]

and the comparison-column pairs

\[
(u_0,v_0)=(1,2),\qquad
(u_1,v_1)=(0,2),\qquad
(u_2,v_2)=(0,1).
\tag{4}
\]

For one scalar \(4\times3\) array \(f=(f_{i,k})\), the \(m\)-th row of
\(\mathscr L(f)\) is, in column order

\[
(c_1,c_2,c_3,\beta_0,\beta_1,\beta_2),
\]

given by

\[
\mathscr L_m(f)_{c_i}
=
s_m(i)\bigl(f_{i,u_m}-f_{i,v_m}\bigr),
\qquad i=1,2,3,
\tag{5}
\]

and

\[
\mathscr L_m(f)_{\beta_{u_m}}
=
-\sum_{i=0}^3s_m(i)f_{i,u_m},
\tag{6}
\]

\[
\mathscr L_m(f)_{\beta_{v_m}}
=
+\sum_{i=0}^3s_m(i)f_{i,v_m},
\tag{7}
\]

with the unused \(\beta\)-column equal to zero.

Define the signed column modes

\[
\boxed{
S_m(k;f)
:=
\sum_{i=0}^3 s_m(i)f_{i,k}.
}
\tag{8}
\]

---

## 2. The matching-motion block is a sparse \(3\times3\) Ceva matrix

From (4), (6), and (7),

\[
\boxed{
B(f)
=
\begin{pmatrix}
0 & -S_0(1;f) & S_0(2;f)\\
-S_1(0;f) & 0 & S_1(2;f)\\
-S_2(0;f) & S_2(1;f) & 0
\end{pmatrix}.
}
\tag{9}
\]

Therefore

\[
\boxed{
\det B(f)
=
S_0(1;f)S_1(2;f)S_2(0;f)
-
S_0(2;f)S_1(0;f)S_2(1;f).
}
\tag{10}
\]

This is exact.

Hence the failure of the \(f\)-mode curl equations to determine the three
matching-block motions \((\beta_0,\beta_1,\beta_2)\), after the score-vertex
motions are held fixed, is itself the projective three-factor relation

\[
\boxed{
S_0(1;f)S_1(2;f)S_2(0;f)
=
S_0(2;f)S_1(0;f)S_2(1;f).
}
\tag{11}
\]

For the actual nonzero-\(\kappa\) switch problem, the first such carrier is

\[
\boxed{
\det B(\zeta)=0.
}
\tag{12}
\]

It involves only the six off-diagonal signed column modes of the literal
\(4\times3\) Cayley root grid.

This is distinct from the tangent-Ceva relation, which acts on the six
**edge products**
\[
\zeta_{i,m}\zeta_{j,m}.
\]
Equation (11) acts instead on six **signed four-root column sums**.

---

## 3. Exact block determinant on the column-Ceva complement

Write

\[
C_+=C(\zeta),\qquad B_+=B(\zeta),
\]
\[
C_-=C(\zeta^{-1}),\qquad B_-=B(\zeta^{-1}).
\tag{13}
\]

Then, up to the fixed scalar already removed in the unified Cayley theorem,

\[
\mathcal M_{\rm sw}
=
\begin{pmatrix}
C_+&B_+\\
C_-&B_-
\end{pmatrix}.
\tag{14}
\]

Assume

\[
\det B_+\ne0.
\tag{15}
\]

Swap the two three-column blocks.  This changes determinant by
\((-1)^{3\cdot3}=-1\).  The ordinary block determinant formula then gives

\[
\begin{aligned}
\det\mathcal M_{\rm sw}
&=
-\det
\begin{pmatrix}
B_+&C_+\\
B_-&C_-
\end{pmatrix}\\
&=
-\det(B_+)
\det\bigl(C_- - B_-B_+^{-1}C_+\bigr).
\end{aligned}
\tag{16}
\]

Therefore, on (15),

\[
\boxed{
\det\mathcal M_{\rm sw}=0
\iff
\det\bigl(C_- - B_-B_+^{-1}C_+\bigr)=0.
}
\tag{17}
\]

This is already a reduction from a \(6\times6\) determinant to one
\(3\times3\) determinant.

It has a direct infinitesimal meaning.

Given a score-vertex motion vector \(c\), the upper three equations

\[
C_+c+B_+\beta=0
\]

uniquely prescribe

\[
\beta=-B_+^{-1}C_+c.
\tag{18}
\]

Equation (17) says that a nonzero \(c\) exists for which this same
\(\beta\) also satisfies the reciprocal-Cayley curl equations.

So the residual is not arbitrary rank loss.  It is failure of the two
physical Cayley modes to disagree on the induced matching-block response.

---

## 4. Symmetric response form when both matching blocks are invertible

If also

\[
\det B_-\ne0,
\tag{19}
\]

define the two response matrices

\[
\boxed{
R_+:=B_+^{-1}C_+,
\qquad
R_-:=B_-^{-1}C_-.
}
\tag{20}
\]

Since

\[
C_- - B_-B_+^{-1}C_+
=
B_-(R_- - R_+),
\]

equation (16) becomes

\[
\boxed{
\det\mathcal M_{\rm sw}
=
-\det(B_+)\det(B_-)\det(R_- - R_+).
}
\tag{21}
\]

Hence on the doubly non-Ceva chart,

\[
\boxed{
\text{switch critical}
\iff
\det(R_- - R_+)=0.
}
\tag{22}
\]

Equivalently there is a nonzero physical score-vertex motion \(c\) such
that

\[
\boxed{
R_+c=R_-c.
}
\tag{23}
\]

This is the exact **Cayley-response collision**.

The two one-root modes \(\zeta\) and \(\zeta^{-1}\) induce the same
matching-block compensation along one nonzero physical score direction.

---

## 5. Correct global split of the switch-critical carrier

One must not infer that

\[
\det B_+=0
\]

alone implies the full \(6\times6\) switch determinant vanishes.  It need
not.

The lawful implication is the covering

\[
\boxed{
\{\det\mathcal M_{\rm sw}=0\}
\subset
\{\det B_+=0\}
\cup
\left\{
\det\bigl(C_- - B_-B_+^{-1}C_+\bigr)=0
\right\},
}
\tag{24}
\]

where the second set is understood on the chart \(\det B_+\ne0\).

Likewise one may reverse \(+\) and \(-\).

On the chart where both \(B_\pm\) are invertible, (24) sharpens to the
disjointly typed alternatives

\[
\boxed{
\text{column-Ceva excluded}
\quad+\quad
\text{response collision }(22).
}
\tag{25}
\]

This is the useful proof-order split.

---

## 6. Both new carriers are proper on the physical cubic family

The column-Ceva factor is not an identity forced by the physical score
rows.

Use the existing \(\kappa=1\) twelve-distinct-root switch witness with
incidence grid

\[
\begin{pmatrix}
2&-11&-27\\
-8&-3&-31\\
-24&-20&-33\\
7&20&-23
\end{pmatrix}.
\tag{26}
\]

Let \(c^2=-3\) and

\[
\zeta(r)=\frac{1+cr}{1-cr}.
\tag{27}
\]

Exact reduction in the quadratic field \(\mathbf Q(c)/(c^2+3)\) gives,
after clearing a nonzero denominator,

\[
\boxed{
\operatorname{num}\det B(\zeta)
\propto
22770778698\,c+1912273081,
}
\tag{28}
\]

which is nonzero in that field.

Hence

\[
\det B(\zeta)\ne0
\tag{29}
\]

at this genuine physical witness.

The existing switch-grid regression also gives

\[
\det\mathcal M_{\rm sw}\ne0
\]

at the same witness.  By (16), the \(3\times3\) Schur-response determinant
is nonzero there as well.

Thus neither

\[
\det B(\zeta)=0
\]

nor the response collision is identically forced by the cubic hollow
geometry.

They are proper bounded-degree/Laurent critical carriers after the usual
derivative and Cayley denominator clearing.

---

## 7. Why the column-Ceva lane is physically simpler

Each factor

\[
S_m(k;\zeta)
=
\sum_{i=0}^3s_m(i)\zeta(r_{i,k})
\tag{30}
\]

uses four actual roots in **one matching column** \(k\), with the sign
pattern of one of the other perfect matchings.

So (11) couples six explicit four-root observables, three on each side.

This is substantially more local than the original \(6\times6\) determinant:

- no infinitesimal variables remain;
- no inverse matrix appears;
- every factor is attached to one actual matching column;
- zero factors are fixed four-root Cayley-sum carriers;
- the nonzero branch is one multiplicative three-factor equality.

It can therefore be attacked with the same classes of tools already legal
elsewhere in the repository:

1. rooted four-root fibre bounds for one prescribed column mode;
2. multiplicative character expansion of the three-factor equality;
3. the three high switch levels and six high-compatible rooted books;
4. hollow missing-cell constraints before summing the matching columns.

No artificial extra character is asserted here; (11) is only the exact
physical algebraic target.

---

## 8. Why the response lane is the true residual

After \(\det B(\zeta)\ne0\), the \(\zeta\)-mode already determines all
matching-block motions from the physical score-vertex motion.

The only way to remain switch-critical is that the reciprocal mode
\(\zeta^{-1}\) accepts the **same** compensation.

Thus the remaining lane has the much sharper form

\[
\boxed{
\exists\,c\ne0:
R(\zeta)c=R(\zeta^{-1})c.
}
\tag{31}
\]

A future inverse theorem can now split according to the projective direction

\[
[c_1:c_2:c_3]\in\mathbf P^2
\]

of this common response eigenvector.

Fixing that direction converts (31) into three scalar equations on the
actual grid, two independent after projectivization.

That is the natural next place to seek a rooted bounded-fibre or
characteristic-zero carrier theorem.

It is strictly smaller than reclassifying the whole switch determinant from
scratch.

---

## 9. Pure-cube analogue

For \(\kappa=0\), the unified theorem uses

\[
w(r)=1/r
\]

and

\[
\mathcal M_{\rm sw}
\propto
\begin{pmatrix}
\mathscr L(w^2)\\
\mathscr L(w)
\end{pmatrix}.
\]

Exactly the same block argument applies with

\[
f_+=w^2,\qquad f_-=w.
\]

Hence the pure-cube switch-critical branch is covered by

\[
\det B(w^2)=0
\]

or, on its complement,

\[
\det\bigl(
C(w)-B(w)B(w^2)^{-1}C(w^2)
\bigr)=0.
\tag{32}
\]

When both matching blocks are invertible, this is again equality of two
\(3\times3\) response operators on one nonzero score-motion direction.

Thus the reduction is uniform across the two fixed-cubic regimes even
though the one-root coordinates differ.

---

## 10. Updated critical frontier

The current short-\(C_4\) critical tree may now be written as

\[
\boxed{
\begin{array}{ll}
\textbf{A.}&\text{tangent-Ceva on edge products},\\
\textbf{B.}&\text{column-Ceva on signed matching-column modes},\\
\textbf{C.}&\text{Cayley response collision }R_+c=R_-c.
\end{array}
}
\tag{33}
\]

The already-paid derivative-zero and zero tangent-bracket lanes remain
outside this tree.

Branches A and B are explicit multiplicative Ceva-type equations on the
same literal \(4\times3\) root grid.

Branch C is a \(3\)-dimensional response/eigenvector problem.

This is a sharper target for the next physical counting theorem than the
undifferentiated condition

\[
\det
\begin{pmatrix}
\mathscr L(\zeta)\\
\mathscr L(\zeta^{-1})
\end{pmatrix}=0.
\]

**Main scalar eighth remains OPEN.**
