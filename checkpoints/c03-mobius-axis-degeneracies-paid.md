# C03 checkpoint 29 — the two Möbius axis degeneracies are paid except for full potential-point coincidence

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED weighted fourth-trace reduction. Scalar eighth remains OPEN.

Checkpoint 28 shows that the complete many-colour Mellin rectangle is a nondegenerate Möbius curve unless the two source potential points share their \(A\)-coordinate or their \(B\)-coordinate, where
\[
A=k+\Tau,\qquad B=k-\Tau.
\]

This checkpoint resolves those two axis degeneracies almost completely.

On the live nonzero-\(W_\square\) chart:

- if the two sources have the same \(A\) but different \(B\), character holonomy forces the two targets to have the same \(B\);
- if the two sources have the same \(B\) but different \(A\), character holonomy forces the two targets to have the same \(A\).

A fixed \(A\)-residue or fixed \(B\)-residue contains only
\[
nM^{o(1)}
\]
physical records at one exact scalar level. With the genuine conditional atom cap \(n^{-2}\), each such one-coordinate cluster has mass at most
\[
n^{-1+o(1)}.
\]

Therefore the total positive fourth-trace mass of either **single-axis, non-full-point** degeneracy is
\[
\boxed{n^{-2+o(1)}}
\]
(up to the total-mass factors), exactly the natural fourth-trace scale.

The only Möbius-rank failure not paid by this argument is
\[
\boxed{
A(q_0)=A(q_1)
\quad\text{and}\quad
B(q_0)=B(q_1),
}
\]
i.e. the two source records lie over the same full natural potential point. This is precisely the potential-cluster barrier for which C01 already introduced the original-row/cofactor second coordinate.

## 1. Axis specialization of the global holonomy equation

Use the translated notation from checkpoint 28:
\[
P(q_0)=(0,0),
\qquad
P(q_1)=(a,b),
\]
\[
P(r)=(x,y),
\qquad
P(s)=(u,v).
\]

The character-survival equation is
\[
\boxed{
(ay+bx-ab)uv
-a x y\,v
-b x y\,u
+abxy
=0.
}
\tag{1}
\]

The live four-edge chart has
\[
xyuv(x-a)(y-b)(u-a)(v-b)\ne0.
\tag{2}
\]

### Same source \(A\), different source \(B\)

Put
\[
a=0,\qquad b\ne0.
\]

Equation (1) becomes
\[
b x u(v-y)=0.
\]

By (2),
\[
b x u\ne0.
\]

Hence
\[
\boxed{
v=y.
}
\tag{3}
\]

In invariant coordinates,
\[
v=B(s)-B(q_0),
\qquad
y=B(r)-B(q_0),
\]
so
\[
\boxed{
B(s)=B(r).
}
\tag{4}
\]

Thus source-\(A\) coincidence is paired with target-\(B\) coincidence.

### Same source \(B\), different source \(A\)

Put
\[
b=0,\qquad a\ne0.
\]

Equation (1) becomes
\[
a v y(u-x)=0.
\]

Again the live chart gives
\[
avy\ne0,
\]
so
\[
\boxed{
u=x,
}
\tag{5}
\]
equivalently
\[
\boxed{
A(s)=A(r).
}
\tag{6}
\]

Thus source-\(B\) coincidence is paired with target-\(A\) coincidence.

### Full source potential-point coincidence

If
\[
a=b=0,
\]
then (1) vanishes identically.

There is no target-potential restriction.

This is the unique complete axis degeneracy.

## 2. One fixed \(A\)-residue has only \(nM^{o(1)}\) records

Work on one exact scalar level
\[
D\ne0
\]
and one good first-prime root core.

For a physical record
\[
q=(x,y,z,w),
\]
\[
A(q)=k(q)+\Tau(q)
=
2(x^2+w^2)
\]
up to the harmless fixed scaling convention used in C01.

Fix one residue
\[
A(q)\equiv A_0\pmod p.
\]

Choose
\[
x\in A_{\rm phys}.
\]
There are \(n\) choices.

Then
\[
w^2
\equiv
A_0/2-x^2
\pmod p
\]
has at most two residue solutions. On the selected first-prime core each residue has only
\[
M/p=M^{o(1)}
\]
physical lifts.

Therefore the outer same-sign pair
\[
U=(x,w)
\]
has only
\[
nM^{o(1)}
\]
possibilities.

For each exact physical \(U\), the scalar-level equation
\[
T(U)-T(V)=D
\]
prescribes the exact binary cubic pair score
\[
T(V)=T(U)-D.
\]

The uniform positive cubic two-sum fibre theorem gives only
\[
M^{o(1)}
\]
physical \(V\)'s.

Hence
\[
\boxed{
\#\{q:\ D(q)=D,\ A(q)\equiv A_0\pmod p\}
\le
nM^{o(1)}.
}
\tag{7}
\]

All generic, row, endpoint-disjoint and A02/B09 restrictions only thin the fibre.

## 3. The same bound for one fixed \(B\)-residue

Likewise
\[
B(q)=k(q)-\Tau(q)
=
-2(y^2+z^2)
\]
up to sign/scaling.

Fixing one \(B\)-residue first gives at most
\[
nM^{o(1)}
\]
inner same-sign pairs \(V=(y,z)\).

The exact scalar level then prescribes \(T(U)\), and the binary cubic two-sum theorem gives only \(M^{o(1)}\) outer pairs.

Thus
\[
\boxed{
\#\{q:\ D(q)=D,\ B(q)\equiv B_0\pmod p\}
\le
nM^{o(1)}.
}
\tag{8}
\]

## 4. Weighted one-coordinate cluster caps

Let the physical record majorants satisfy the genuine conditional bound
\[
0\le b_q\le\beta=n^{-2},
\qquad
\mu=\sum_q b_q\le1.
\tag{9}
\]

Define the one-coordinate cluster masses
\[
X_A
=
\sum_{q:A(q)=A}b_q,
\]
\[
Y_B
=
\sum_{q:B(q)=B}b_q.
\]

Equations (7)--(8) give
\[
\boxed{
\|X\|_\infty,\ \|Y\|_\infty
\le
n^{-1+o(1)}.
}
\tag{10}
\]

Therefore
\[
\boxed{
\sum_A X_A^2
\le
n^{-1+o(1)}\mu,
}
\tag{11}
\]
and
\[
\boxed{
\sum_B Y_B^2
\le
n^{-1+o(1)}\mu.
}
\tag{12}
\]

The original reciprocal row factors, when present, only decrease these positive majorants.

## 5. Pay the source-\(A\) / target-\(B\) axis rectangles

Consider the character-surviving rectangles with
\[
A(q_0)=A(q_1),
\qquad
B(q_0)\ne B(q_1).
\tag{13}
\]

By (4), they must satisfy
\[
B(r)=B(s).
\tag{14}
\]

The positive four-record majorant of all such rectangles is therefore at most
\[
\left(
\sum_A X_A^2
\right)
\left(
\sum_B Y_B^2
\right).
\]

Using (11)--(12),
\[
\boxed{
\mathcal T_{A\to B}
\le
n^{-2+o(1)}\mu^2.
}
\tag{15}
\]

This estimate uses no cancellation.

## 6. Pay the source-\(B\) / target-\(A\) axis rectangles

The symmetric branch
\[
B(q_0)=B(q_1),
\qquad
A(q_0)\ne A(q_1)
\]
forces
\[
A(r)=A(s).
\]

Hence
\[
\boxed{
\mathcal T_{B\to A}
\le
n^{-2+o(1)}\mu^2.
}
\tag{16}
\]

Again the bound is purely positive.

## 7. What remains on the axes

The only uncharged source-axis branch is
\[
\boxed{
P(q_0)=P(q_1)
:=
(A(q_0),B(q_0))
=
(A(q_1),B(q_1)).
}
\tag{17}
\]

For this branch the \(W_\square\)-character holonomy imposes no restriction on the target pair.

C01 already proves:

- one fixed potential point contains at most \(nM^{o(1)}\) records;
- adding the genuine cofactor phase gives constant generic physical fibre, with one bounded target-scale exceptional cell;
- fixed potential point + original row also has absolute fibre;
- row-to-cofactor incidence inside one potential point is two-sided bounded degree.

Thus (17) is not an unknown algebraic geometry problem. It is exactly the known **potential-point cluster / second-phase operator** problem.

Checkpoint 29 therefore removes every partial-axis degeneracy from the many-colour Möbius trace and leaves only the full potential-cluster diagonal for the paired B09/cofactor machinery.

## 8. Global mixed-colour branch after the reduction

The complete character-surviving fourth trace now splits into:

1. **nondegenerate Möbius branch**
   \[
   A(q_0)\ne A(q_1),
   \qquad
   B(q_0)\ne B(q_1);
   \]
2. **single-axis branches**, paid by (15)--(16);
3. **full potential-point source coincidence** (17), delegated to C01's row/cofactor second-coordinate theorem.

By reversing source and target, the analogous full target-potential coincidence is the same residual.

Thus any new C03 work on the many-colour branch may assume the genuine Möbius determinant
\[
\Delta_{\rm Mob}\ne0
\]
and no partial potential-axis collisions.

## 9. Successor

The highest-value successor is now narrower:

> on the nondegenerate Möbius branch, combine the one-dimensional projective correspondence with C01's cofactor phase / paired B09 ratio code before physical potential clusters are collapsed.

The only separate diagonal to retain is the full potential-point coincidence (17), for which C01 already has a dedicated constant-fibre second-coordinate decomposition.

Do not spend further effort on source-\(A\)-only or source-\(B\)-only degeneracies.

## 10. Verdict

**PROVED:** each one-coordinate potential cluster has mass at most \(n^{-1+o(1)}\).

**PROVED:** the two single-axis Mellin degeneracies pair source equality in one potential coordinate with target equality in the other and contribute only \(n^{-2+o(1)}\) positive fourth-trace mass.

**ONLY AXIS RESIDUAL:** full potential-point coincidence.
