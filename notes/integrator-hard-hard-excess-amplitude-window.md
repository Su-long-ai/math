# Hard-hard C4 residual: exact excess-amplitude window

**Status: PROVED exponent reduction from the scalar dyad ledger and the two-margin hard-hard rectangle bound.**
No new incidence or cubic estimate is used.

Normalize a counterexample subsequence by its actual excess exponent
\[
\sum_{t\ne0}R_t^2
=
n^{5+\Delta+o(1)},
\qquad
\Delta>0.
\]
Then every dyadic original level \(U\) which carries an exponent-full portion
of that excess, and every companion dyadic level \(W\ge U\) whose private
hard-hard rectangle bin is not already at the target
\(M^{o(1)}nU^2\), lies in one explicit amplitude window.

The unrestricted scalar eighth remains OPEN.

---

## 1. Excess-carrying original dyad

Let
\[
\mathcal D_U=\{D:U\le R_D<2U\},
\qquad
H_U=|\mathcal D_U|.
\]

After dyadic decomposition, an exponent-full original hard dyad satisfies
\[
\boxed{
H_UU^2=n^{5+\Delta+o(1)}.
}
\tag{1}
\]

The first scalar moment is
\[
\sum_tR_t
=
\left(\sum_qr(q)\right)^2
=
n^{4+o(1)}
\tag{2}
\]
under the fixed orientation/bounded score-multiplicity convention. Hence
\[
H_UU\le n^{4+o(1)}.
\tag{3}
\]

Combining (1) and (3):
\[
\boxed{
U\ge n^{1+\Delta-o(1)}.
}
\tag{4}
\]

Also, since \(r(q)\le M^{o(1)}\) for every nonzero cubic chord value and
\(\sum_qr(q)=n^{2+o(1)}\),
\[
R_D
=
\sum_qr(q)r(q-D)
\le
M^{o(1)}n^2.
\]
Thus
\[
\boxed{
U\le n^{2+o(1)}.
}
\tag{5}
\]

Insert (5) into (1):
\[
\boxed{
H_U\ge n^{1+\Delta-o(1)}.
}
\tag{6}
\]

So on an actual fixed-power excess dyad both the level height and the number
of occupied levels are already superlinear.  In particular the weak
condition \(H_U>n\) from the two-margin support theorem is automatic here.

---

## 2. Companion dyad and the hard-hard support balance

Let
\[
\mathcal T_W=\{t:W\le R_t<2W\},
\qquad
H_W=|\mathcal T_W|,
\qquad
W\ge U.
\]

The exact hard-hard rectangle theorem gives
\[
\mathcal I_{U,W}
\le
M^{o(1)}
\min
\left(
H_UU^2,\;
H_WW^2,\;
H_UH_WU
\right).
\tag{7}
\]

If this bin is not already bounded by the private-\(C_4\) target
\[
M^{o(1)}nU^2,
\]
then necessarily
\[
\boxed{
H_UH_W>nU\,M^{-o(1)}.
}
\tag{8}
\]

The companion dyad is part of the same full scalar energy, so
\[
\boxed{
H_WW^2
\le
n^{5+\Delta+o(1)}.
}
\tag{9}
\]

Combine (8) and (9):
\[
H_U\frac{n^{5+\Delta+o(1)}}{W^2}
>
nU\,M^{-o(1)}.
\]
Therefore
\[
\boxed{
W^2
<
n^{4+\Delta+o(1)}
\frac{H_U}{U}.
}
\tag{10}
\]

Substitute (1),
\[
H_U
=
n^{5+\Delta+o(1)}U^{-2},
\]
to obtain
\[
\boxed{
W^2U^3
<
n^{9+2\Delta+o(1)}.
}
\tag{11}
\]

This is the exact amplitude relation for every unclosed hard-hard dyadic
bin.

---

## 3. The original level cannot reach the top range

Since \(W\ge U\), equation (11) implies
\[
U^5
<
n^{9+2\Delta+o(1)}.
\]
Hence
\[
\boxed{
U
<
n^{\,9/5+2\Delta/5+o(1)}.
}
\tag{12}
\]

Together with (4),
\[
\boxed{
n^{1+\Delta-o(1)}
\le
U
<
n^{\,9/5+2\Delta/5+o(1)}.
}
\tag{13}
\]

For small excess \(\Delta\), every genuinely unclosed short branch is
therefore confined to the interval
\[
n^{1+\Delta}
\lesssim U
\lesssim n^{1.8+0.4\Delta}.
\]

In particular the very top \(U\asymp n^2\) dyads are already paid by the
two-margin rectangle ledger and cannot be the remaining private-\(C_4\)
obstruction.

---

## 4. Companion-scale upper

Equation (11) also gives the explicit companion bound
\[
\boxed{
W
<
n^{\,9/2+\Delta+o(1)}
U^{-3/2}.
}
\tag{14}
\]

Writing
\[
U=n^{u+o(1)},
\qquad
W=n^{w+o(1)},
\]
the residual exponent region is
\[
\boxed{
1+\Delta\le u\le w,
\qquad
3u+2w<9+2\Delta.
}
\tag{15}
\]

As \(u\) approaches the upper edge
\[
u=(9+2\Delta)/5,
\]
the allowed companion scale is forced toward \(w=u\).  Thus the highest
unclosed original levels are automatically nearly same-dyad.

---

## 5. Remaining support constraints

The two-margin theorem also gives, on every unclosed bin,
\[
H_W>n(U/W)^2M^{-o(1)},
\tag{16}
\]
and
\[
H_UH_W>nU\,M^{-o(1)}.
\tag{17}
\]

The scalar first moment supplies
\[
H_WW\le n^{4+o(1)}.
\tag{18}
\]

Thus a future labeled theorem may assume simultaneously:

- the amplitude window (13)--(15);
- the original support identity (1);
- both support lower bounds (16)--(17);
- the first-moment caps (3), (18);
- the block-offset representation
  \(\beta,\beta-D\) by two genuine cubic chords;
- bank-first native root/score injectivity;
- all hollow connector / B09 / curved-gap decorations.

No unlabeled rectangle estimate needs to be proved outside this feasible
region.

---

## 6. Relation to the centered/superwide split

The earlier localized centered decomposition pays the principal score mode
whenever
\[
H_U\le n^{3/2-o(1)}.
\]

Using (1), the complementary support-superwide branch
\[
H_U>n^{3/2-o(1)}
\]
is equivalent to
\[
U
<
n^{\,7/4+\Delta/2+o(1)}.
\tag{19}
\]

So the actual excess-carrying C4 residual admits a useful internal split:

### Moderate-support centered branch
\[
n^{\,7/4+\Delta/2-o(1)}
\lesssim U
<
n^{\,9/5+2\Delta/5+o(1)}.
\]
Here the forced principal hard-level mode is already target-scale, and only
the centered physical labels can obstruct.

### Truly superwide branch
\[
n^{1+\Delta-o(1)}
\le U
<
n^{\,7/4+\Delta/2+o(1)}.
\]
Here the hard-level support itself is above \(n^{3/2}\), and the
block-offset / curved-label / connector structure must be used before
positive collapse.

This is an exponent localization, not a closure claim.

**Main scalar theorem remains OPEN.**
