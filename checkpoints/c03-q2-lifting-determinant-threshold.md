# C03 checkpoint 137 — q^2 derivative lifting is an independent condition; even maximal p-adic anisotropy still needs second order on both native primes

**Branch:** research/c03-normalization-audit  
**Issue:** #24  
**Status:** PROVED Hensel/order audit for the eight-divisor determinant route. Scalar eighth remains OPEN.

C08's determinant barrier and C03 checkpoints 134/136 leave one tempting repair:

- exploit the p-horizontal factor row as strongly as possible;
- seek higher p-adic and q-adic modular orders.

This checkpoint quantifies exactly what would be required.

After the standard q-exception deletion, all divisor/factor coordinates are q-units.  The two actual fixed-derivative equations still give four scalar equations over \(\mathbf F_q\), but they are only **first-order q-adic conditions**.

On the smooth rank-four locus, equality modulo q does **not** automatically imply equality modulo \(q^2\).  Lifting one mod-q solution to mod \(q^2\) introduces nine first-order tangent digits, and the q^2 equations impose four new independent linear conditions.

So only a q^{-4} fraction of arbitrary first-order lifts satisfy the same four equations to second q-adic order.

Hence

\[
\boxed{
\text{the existing physical derivative equations do not supply a free }q^2\text{ determinant gain.}
}
\tag{1}
\]

A genuine q^2 lift would require an additional arithmetic theorem about the specific integer points.

The exponent ledger is even sharper.

Grant the p-side every optimistic advantage:

1. the four p-active factor coordinates are all divisible by \(p^2\);
2. since
   \[
   p^2\asymp B,
   \]
   those four coordinates become \(B^{o(1)}\)-height after division;
3. the remaining five independent directions retain height \(B\).

Then the weighted Archimedean determinant coefficient can fall at best to

\[
\boxed{
\frac5{10}=\frac12.
}
\tag{2}
\]

Now compare modular orders.

For a nine-dimensional variety, a first-order normal direction at a root-scale prime
\[
p,q\asymp B^{1/2}
\]
contributes
\[
\frac1{10}\cdot\frac12
=
\frac1{20}
\]
to the determinant exponent.

The current equations provide

- four q-normal directions;
- one p-support normal direction.

So first order gives
\[
\frac{4+1}{20}
=
\frac14.
\]

Even if the p-normal direction were upgraded to **second order**, while q
remains first order, the modular coefficient is only

\[
\boxed{
\frac{4+2}{20}
=
\frac3{10}
<
\frac12.
}
\tag{3}
\]

If q were second order but p remained first order, the coefficient would be

\[
\boxed{
\frac{8+1}{20}
=
\frac9{20}
<
\frac12.
}
\tag{4}
\]

Only if **both**

- all four q equations lift to second q-adic order; and
- the p normal direction also supplies second p-adic order

does the optimistic modular coefficient reach

\[
\boxed{
\frac{8+2}{20}
=
\frac12,
}
\tag{5}
\]

merely matching the best-case Archimedean coefficient (2).

Therefore the current determinant architecture has an extremely rigid
requirement:

\[
\boxed{
\text{maximal p-height collapse + essentially full second-order information at both p and q.}
}
\tag{6}
\]

Anything weaker is still numerically insufficient.

Since q^2 lifting is not automatic by (1), this rules out “a little more
valuation bookkeeping” as a realistic closure.

A viable determinant proof must establish a genuinely new second-order native
congruence theorem, not merely refine first-order support.

---

## 1. Local q-adic lifting calculation

Let
\[
X
\]
be the cleaned four-record exact-score-parallelogram variety.

Its characteristic-zero dimension is
\[
d=9.
\]

On the live chart, clear all q-unit denominators in the two fixed derivative
equalities.  They give four integer polynomial equations
\[
F_1,\dots,F_4.
\]

Modulo q the C08 smooth branch has Jacobian rank
\[
\boxed{4}.
\tag{7}
\]

Fix one mod-q solution \(x\).

A lift modulo \(q^2\) has the form
\[
x+q\,t,
\qquad
t\in\mathbf F_q^9.
\]

Taylor expansion gives
\[
F_i(x+qt)
\equiv
F_i(x)+q\,dF_i(x)[t]
\pmod{q^2}.
\]

Since
\[
F_i(x)\equiv0\pmod q,
\]
write
\[
F_i(x)=qk_i.
\]

Then
\[
F_i(x+qt)\equiv0\pmod{q^2}
\]
is equivalent to
\[
dF_i(x)[t]\equiv-k_i\pmod q.
\tag{8}
\]

The rank-four Jacobian makes (8) four independent affine linear conditions on
\(t\in\mathbf F_q^9\).

Therefore exactly
\[
q^{9-4}=q^5
\]
of the
\[
q^9
\]
first-order lifts satisfy all four equations modulo \(q^2\).

This proves the q^{-4} fraction statement and (1).

---

## 2. No information-theoretic q^2 recovery from mod-q labels

Equation (8) also gives a sharp no-go.

Two integer points may have identical reduction modulo q and hence identical
physical derivative labels in \(\mathbf F_q\), while their q-adic tangent
digits differ in a direction outside the codimension-four solution affine
space.

One lift satisfies the derivative equations modulo \(q^2\); another does not.

So no theorem using only the existing mod-q labels can infer q^2 divisibility
universally.

Any q^2 gain must use additional integer arithmetic of the synchronized
records.

---

## 3. Maximal p-height collapse

The p-horizontal support affects at most four factor coordinates, one per
score column.

Each has natural height
\[
O(B).
\]

Since
\[
p\asymp B^{1/2},
\]
even the extreme divisibility
\[
p^2\mid D_i
\]
reduces
\[
D_i/p^2
\]
only to \(B^{o(1)}\)-height.

Thus the most optimistic independent parameter weights are

\[
0,0,0,0,1,1,1,1,1.
\]

Their sum is
\[
5,
\]
giving the weighted determinant coefficient
\[
5/10.
\]

No p-adic factor-height argument can go below this without lowering some of
the other five independent directions by a different mechanism.

---

## 4. Modular-order table

At root-scale primes,
each first-order normal direction contributes \(1/20\).

| q-order | p-order | effective normal count | modular coefficient |
|---|---:|---:|---:|
| 1 | 1 | \(4+1\) | \(5/20=1/4\) |
| 1 | 2 | \(4+2\) | \(6/20=3/10\) |
| 2 | 1 | \(8+1\) | \(9/20\) |
| 2 | 2 | \(8+2\) | \(10/20=1/2\) |

So the best-case p-anisotropic Archimedean coefficient \(1/2\) is reached only
in the last row.

Any less favorable height ledger requires still more modular order.

---

## 5. Consequence for successor selection

Do not spend the next pass on:

- proving p^2 divisibility of only one or two factor cells;
- extracting one extra p from a p-active coordinate;
- first-order q-support refinements;
- re-counting the existing four q derivative equations.

Those cannot close the determinant inequality.

Useful next inputs are instead:

1. a theorem that the **actual integer derivative equations lift modulo
   \(q^2\)** on a power-rich subfamily;
2. a second independent root-scale modulus acting on the same four derivative
   normals;
3. a drastic height collapse in at least the remaining five large
   directions;
4. a non-determinant arithmetic mechanism.

---

## 6. Verdict

**PROVED:** q^2 derivative lifting is independent new arithmetic information,
not a consequence of the current mod-q physical labels.

**PROVED:** even maximal p-adic height anisotropy plus second-order p alone is
insufficient.

**THRESHOLD:** the current determinant architecture needs essentially
second-order information at both native primes, even under best-case p-height
collapse.

**NEXT:** seek genuine second-order q-adic arithmetic or abandon this
determinant architecture.
