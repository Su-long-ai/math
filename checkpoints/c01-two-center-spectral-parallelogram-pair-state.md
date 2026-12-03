# C01 checkpoint — two-center spectral parallelograms are exactly physical relative-pair-state collisions

**Status: PROVED exact center-pattern reduction. Scalar eighth remains OPEN on the three-/four-center off-diagonal rectangles and weighted aggregation of the two-center cells.**

The second-frequency fourth moment has now been reduced to genuine
off-diagonal parallelograms in
\[
G=\mathbf F_p^+\times\mathbf F_p^\times.
\]

Each physical same-frequency two-port state \(x\) attached to a center
record \(r\) carries one genuine group label
\[
\boxed{
L_r(x)=(Z_r(x),Q_r(x))\in G,
}
\tag{1}
\]
where \(Z\) is the physical additive walk voltage and \(Q\) the physical
quotient-holonomy coordinate.

Consider one off-diagonal label parallelogram
\[
L_{r_1}(x_1)L_{r_2}(x_2)
=
L_{r_3}(x_3)L_{r_4}(x_4).
\tag{2}
\]

Suppose the center pattern is genuinely two-center:
after relabelling,
\[
r_1=r_3=r,
\qquad
r_2=r_4=s,
\qquad
r\ne s.
\tag{3}
\]

Then (2) is exactly
\[
\boxed{
L_r(x_1)L_r(x_3)^{-1}
=
L_s(x_4)L_s(x_2)^{-1}.
}
\tag{4}
\]

In coordinates,
\[
\boxed{
Z_r(x_1)-Z_r(x_3)
=
Z_s(x_4)-Z_s(x_2),
}
\tag{5}
\]
\[
\boxed{
Q_r(x_1)Q_r(x_3)^{-1}
=
Q_s(x_4)Q_s(x_2)^{-1}.
}
\tag{6}
\]

Thus a two-center spectral parallelogram is not a new four-label object.
It is precisely equality of one **relative physical pair-state label**
\[
(H,\nu).
\]

Consequently all local arithmetic of the two-center off-diagonal branch is
already covered by the C01/C07 joint pair-state theorem:

> fixed full centers, one outer state, and one relative \((H,\nu)\)
> determine the opposite outer state with \(M^{o(1)}\) physical
> multiplicity.

Moreover, when the two outer states constraining a moving center are fixed,
C01's aggregate-center theorem makes the center itself generically
\(M^{o(1)}\), outside the explicit bounded-degree Jacobian critical locus.

Therefore any genuinely new second-frequency obstruction must occur in at
least one of:

1. the weighted aggregation of many distinct two-center relative labels;
2. the aggregate-center critical locus;
3. a three-center or four-center parallelogram.

There is no new one-cell geometry in the generic two-center pattern.

---

## 1. Group algebra

For
\[
G=\mathbf F_p^+\times\mathbf F_p^\times
\]
write
\[
(S,P)^{-1}=(-S,P^{-1}).
\]

From (2) and (3),
\[
L_r(x_1)L_s(x_2)
=
L_r(x_3)L_s(x_4).
\]
Multiply on the right by
\[
L_r(x_3)^{-1}L_s(x_2)^{-1}.
\]
Because \(G\) is abelian,
\[
L_r(x_1)L_r(x_3)^{-1}
=
L_s(x_4)L_s(x_2)^{-1},
\]
which is (4).

No Fourier argument is used.

---

## 2. Physical relative label

For one center \(r\), two outer states \(x,y\) define the physical relative
pair-state label
\[
\boxed{
\Delta_r(x,y)
=
L_r(x)L_r(y)^{-1}.
}
\tag{7}
\]

Writing
\[
L_r(x)=(Z_r(x),Q_r(x)),
\]
\[
\Delta_r(x,y)
=
\left(
Z_r(x)-Z_r(y),
Q_r(x)Q_r(y)^{-1}
\right).
\tag{8}
\]

This is exactly the \((H,\nu)\) label used in the current two-port
pair-state graph.

Therefore (4) is
\[
\boxed{
\Delta_r(x_1,x_3)
=
\Delta_s(x_4,x_2).
}
\tag{9}
\]

---

## 3. Fixed-center local fibre

C01/C07 prove:

fix

- the full center record \(r\);
- one outer state \(x\);
- the ordered physical boundary/role data;
- one live relative label
  \[
  \Delta=(H,\nu).
  \]

Then
\[
\boxed{
\#\{y:\Delta_r(x,y)=\Delta\}
\le M^{o(1)}.
}
\tag{10}
\]

The reverse degree obeys the same bound.

Hence for fixed centers \(r,s\), fixed \(x_1,x_2\), and a prescribed common
relative label, the pair
\[
(x_3,x_4)
\]
has only
\[
M^{o(1)}
\]
physical completions.

This statement includes the refined prime progression which removes the
last pole-cancelled resonance.

---

## 4. Moving-center local fibre

C01 additionally proves that two independent physical walk states constrain
one moving center generically finitely:
\[
(X,j_1,j_2)
\mapsto
(Z_1,Q_1,Z_2,Q_2)
\]
has rank three for every fixed cubic.

Thus, once two outer states and their two physical labels are fixed,
\[
\boxed{
\#\{\text{generic compatible centers}\}
\le M^{o(1)}.
}
\tag{11}
\]

Every positive-dimensional center fibre is confined to the bounded-degree
critical locus
\[
\Xi_\kappa^{(2)}=0.
\]

So the generic two-center rectangle contains no hidden free center or free
outer companion parameter.

---

## 5. What is and is not paid

Equations (10)--(11) pay **local multiplicity**.

They do not by themselves prove
\[
\sum_{\Delta}
|C_r(\Delta)|^2
\ll
\|a_r\|_2^4
\]
for arbitrary physical coefficients.
The abstract one-frequency extremizer shows why: many distinct relative
labels may still align coherently in frequency.

Therefore the two-center branch is not declared globally closed.

What is closed is the geometric question:

\[
\boxed{
\text{a two-center off-diagonal group parallelogram has no new local
arithmetic freedom beyond the already-known relative pair-state graph.}
}
\tag{12}
\]

---

## 6. Center-pattern trichotomy for the off-diagonal energy

Every genuine off-diagonal spectral parallelogram now falls into:

### A. Two centers
Paid locally by the pair-state / aggregate-center theorems. Remaining issue
is only label aggregation or critical-locus concentration.

### B. Three centers
Exactly one center is repeated. This is the first pattern where one
relative label on the repeated center must match a cross-center relation
between two singleton centers. It is a natural rooted \(C_4\)/theta
interface.

### C. Four centers
No center is repeated. Local pair-state fibre theorems cannot act directly.
A power-large contribution must be treated by C04 rectangle extraction /
A05 cycle machinery.

The all-one-center pattern belongs to the one-center fourth moment already
controlled at first spectral level; nontrivial residual there is again a
same-center relative-label energy problem, not a new center fibre.

---

## 7. Exact successor

Attack the three-center pattern first.

After relabelling let
\[
r_1=r_3=r,
\qquad
r_2=s,
\qquad
r_4=u,
\qquad
r,s,u\text{ distinct}.
\]
Then the parallelogram relation is
\[
\boxed{
\Delta_r(x_1,x_3)
=
L_u(x_4)L_s(x_2)^{-1}.
}
\tag{13}
\]

The left side is a true same-center relative pair-state label.
The right side is a cross-center label.

The next theorem should determine whether a fixed right-hand cross-center
label and one fixed state on each singleton center force a bounded menu of
the repeated-center relative label, or whether a power-large family creates
a genuine three-center physical theta.

This is the first center pattern not already reduced to an existing local
pair-state theorem.

No global STATUS.md or HANDOFF.md edit is made.
