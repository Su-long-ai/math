# C03 checkpoint 82 — fixed row difference collapses the broad-plane product fibre to linear size

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED row-difference-resolved replacement for the fixed-plane point--curve majorant. Scalar eighth remains OPEN only at coherent aggregation across different row differences.

Use the fixed-level state-plane notation of C02.

Fix

- one exact nonzero level \(t\);
- two original row dyadics
  \[
  N_g\asymp G,\qquad N_h\asymp G';
  \]
- one source alternate score plane \(C\);
- one target alternate score plane \(D\);
- one crossed original-row difference
  \[
  \delta=g-h;
  \]
- one nonzero translated product label
  \[
  c=(A'-A)(B'-B)\ne0.
  \]

Let
\[
U_C=U_C(t;G),
\qquad
V_D=V_D(t;G')
\]
be the actual physical state populations in the two score planes.

Then the number of physical state pairs in this fully resolved cell obeys
\[
\boxed{
I_{C,D,\delta}(c)
\ll
M^{o(1)}
\min(U_C,V_D).
}
\tag{1}
\]

Moreover the full pair mass at fixed \((C,D,\delta)\), summed over all product
labels, is
\[
\boxed{
\sum_c I_{C,D,\delta}(c)
\ll
M^{o(1)}
\min(G' U_C,\;G V_D).
}
\tag{2}
\]

Consequently the nonzero product-label collision energy at fixed row
difference satisfies
\[
\boxed{
\sum_{c\ne0}
I_{C,D,\delta}(c)^2
\ll
M^{o(1)}
\min(U_C,V_D)\,
\min(G'U_C,\;GV_D).
}
\tag{3}
\]

In the extremal thin-row regime
\[
G,G'=n^{o(1)},\qquad U_C,V_D\asymp U,
\]
this becomes
\[
\boxed{
\sum_{c\ne0}
I_{C,D,\delta}(c)^2
\ll
M^{o(1)}U^2,
}
\tag{4}
\]
where the current Cartesian point--curve envelope costs order \(U^3\).

Thus retaining the genuine row difference removes one full broad-plane
factor.

The only obstruction to inserting (3) into the scalar four-state energy is
the coherent zero-frequency sum over different \(\delta\)'s.

## 1. Row-resolved state cells

For one source row \(g\), let
\[
U_{g,C}
=
\#\{
\text{actual fixed-}t\text{ states in row }g
\text{ and score plane }C
\}.
\tag{5}
\]

Likewise
\[
V_{h,D}.
\]

Then
\[
\sum_g U_{g,C}=U_C,
\qquad
\sum_h V_{h,D}=V_D.
\tag{6}
\]

C01's fixed-row / fixed-score theorem gives
\[
\boxed{
U_{g,C}\ll M^{o(1)}G,
\qquad
V_{h,D}\ll M^{o(1)}G'.
}
\tag{7}
\]

The absolute constants are at most \(9\) at residue level; the subpower
notation also absorbs exact integer lifting.

## 2. CP81 inside one ordered row pair

Fix a source physical state
\[
q\in(g,C).
\]

Once the target row \(h\), target score plane \(D\), and nonzero product
label \(c\) are fixed, CP81 applies with the source potential point
\[
(A(q),B(q))
\]
as translation center.

It leaves only \(O(1)\) target residue states in the fixed \((h,D)\)-cell,
hence
\[
\boxed{
I_{g,h;C,D}(c)
\ll
M^{o(1)}U_{g,C}.
}
\tag{8}
\]

By reversing source and target,
\[
\boxed{
I_{g,h;C,D}(c)
\ll
M^{o(1)}V_{h,D}.
}
\tag{9}
\]

Therefore
\[
\boxed{
I_{g,h;C,D}(c)
\ll
M^{o(1)}
\min(U_{g,C},V_{h,D}).
}
\tag{10}
\]

## 3. Fixing \(\delta\) removes one full row summation

Impose
\[
h=g-\delta.
\]

Then every source row \(g\) has at most one compatible target row.

Hence
\[
\begin{aligned}
I_{C,D,\delta}(c)
&=
\sum_g
I_{g,g-\delta;C,D}(c)\\
&\ll
M^{o(1)}
\sum_g U_{g,C}\\
&=
M^{o(1)}U_C.
\end{aligned}
\tag{11}
\]

The reverse bound gives
\[
I_{C,D,\delta}(c)
\ll
M^{o(1)}V_D.
\tag{12}
\]

Combining:
\[
I_{C,D,\delta}(c)
\ll
M^{o(1)}
\min(U_C,V_D),
\]
which proves (1).

## 4. Total fixed-\(\delta\) pair count

At fixed \((C,D,\delta)\), forget the product label.

The total number of state pairs is
\[
M_{C,D,\delta}
=
\sum_g
U_{g,C}V_{g-\delta,D}.
\tag{13}
\]

Using the target-cell cap in (7),
\[
M_{C,D,\delta}
\le
(\max_hV_{h,D})
\sum_gU_{g,C}
\ll
M^{o(1)}G'U_C.
\tag{14}
\]

Symmetrically,
\[
M_{C,D,\delta}
\ll
M^{o(1)}GV_D.
\tag{15}
\]

Thus
\[
\boxed{
M_{C,D,\delta}
\ll
M^{o(1)}
\min(G'U_C,\;GV_D).
}
\tag{16}
\]

Since the product-label cells partition the physical pairs,
\[
\sum_c I_{C,D,\delta}(c)
=
M_{C,D,\delta}.
\tag{17}
\]

## 5. Collision energy at one row difference

Use
\[
\sum_c I(c)^2
\le
(\max_c I(c))
\sum_cI(c).
\]

Insert (1) and (16):
\[
\boxed{
\sum_{c\ne0}
I_{C,D,\delta}(c)^2
\ll
M^{o(1)}
\min(U_C,V_D)
\min(G'U_C,\;GV_D).
}
\tag{18}
\]

This is (3).

If
\[
U_C\asymp V_D\asymp U,
\qquad
G,G'=n^{o(1)},
\]
then
\[
\sum_c I_{C,D,\delta}(c)^2
\ll
M^{o(1)}U^2.
\]

Compare C02's current fixed-plane point--curve bound
\[
\sum_c I_{C,D}(c)^2
\ll
M^{o(1)}
UV(U+\sqrt U\,V).
\]

At \(U=V\), that is \(U^3\), so the row-difference-resolved physical graph
saves one entire factor \(U\).

## 6. Why the full scalar plane energy does not follow yet

The scalar fixed-plane count is
\[
I_{C,D}(c)
=
\sum_\delta I_{C,D,\delta}(c).
\tag{19}
\]

Therefore
\[
I_{C,D}(c)^2
\]
contains cross terms
\[
I_{\delta_1}(c)I_{\delta_2}(c)
\qquad
(\delta_1\ne\delta_2).
\]

Simply applying Cauchy in \(\delta\) costs the number of active row
differences, which can be as large as
\[
p=n^{2+o(1)}.
\]

That would erase exactly the first-prime-scale saving that the current global
proof is missing.

So CP82 does **not** sum \(\delta\) by triangle inequality.

Instead it identifies the remaining obstruction precisely:
\[
\boxed{
\text{zero row-frequency coherence across distinct }\delta.
}
\tag{20}
\]

## 7. Weighted normalization

Four state coefficients in the C02 energy carry
\[
n^{-8+o(1)}(GG')^{-2}.
\]

Thus the fixed-\(\delta\), fixed-plane contribution satisfies
\[
\boxed{
\mathcal E_{C,D,\delta}
\ll
n^{-8+o(1)}
\frac{
\min(U_C,V_D)\min(G'U_C,GV_D)
}{
(GG')^2
}.
}
\tag{21}
\]

In the thin-row extremal regime
\[
G,G'=n^{o(1)},
\qquad
U_C,V_D=n^{24/13+o(1)},
\]
this is
\[
n^{-8+48/13+o(1)}
=
\boxed{
n^{-56/13+o(1)}
}
\tag{22}
\]
per row-difference / plane pair, far below the target scale.

Only coherent aggregation over many \(\delta\)'s can recover a hard
contribution.

## 8. Relation to existing full-frequency row theorems

C01 closes the all-\(\delta\) union when the genuine switching frequency
\(\gamma\) is retained.

CP74 explains why that theorem cannot simply be inserted after the scalar
\(\gamma=0\) projection.

CP82 shows the same missing scale in a different coordinate:

- each fixed \(\delta\) is extremely thin;
- the only possible loss is their coherent sum at zero row frequency.

Thus the broad-plane extremal branch and the earlier small-row
cross-\(\delta\) branch are the **same first-prime-scale obstruction** after
the true row-score geometry is restored.

## 9. Exact successor

Do not refine the fixed-\(\delta\) fibre further.

The next theorem must control the sum
\[
\sum_\delta I_{C,D,\delta}(c)
\]
without paying \(p\).

Two legitimate routes remain:

1. **signed row-phase route:** keep the bounded-degree row-score potential
   graph as a Hilbert coordinate and apply the existing cofactor/row-phase
   transform before \(\delta\) is collapsed;
2. **structural inverse:** prove that near-maximal zero-frequency coherence
   across \(\delta\) forces one of the already-extracted critical rooted
   books / full-series return structures.

Another positive pointwise fibre theorem cannot supply the missing
\(p^{-1}\).
