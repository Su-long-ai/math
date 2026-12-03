# C06 checkpoint — power-large harmonic obstruction forces a superlinear fixed-level record family

**Issue:** #27  
**Branch:** \`research/c06-counterexample-stress\`  
**Status:** PROVED deterministic weighted inverse. Scalar eighth remains open.

Let one good first prime \(p\) and one exact nonzero translation \(t\) be
fixed.  Use the original A01 row populations
\[
N_g=|\mathcal R_g|
\]
and translation counts
\[
C_g(t)
=
\#\{(c,c')\in\mathcal R_g^2:
\omega(c)-\omega(c')=t\}.
\]

Define
\[
S_p(t)
=
\sum_g\frac{C_g(t)}{N_g},
\qquad
W_p(t)=\frac{S_p(t)}{n^2},
\]
and
\[
H_p(t)
=
\sum_{g:C_g(t)>0}\frac1{N_g}.
\]

A03 reduces the fixed-\((p,t)\) nonprincipal row error to the weighted product
\[
W_p(t)H_p(t).
\]

The preceding C06 checkpoint proved that endpoint-disjoint matching families
have this product \(O(1)\).  The present note gives the converse scale
statement: a power-large product automatically forces a superlinear number
of actual fixed-\(t\) records.

---

## 1. Harmonic count is dominated by row-normalized record mass

Every active row has
\[
C_g(t)\ge1.
\]
Therefore
\[
\boxed{
H_p(t)
\le
S_p(t).
}
\tag{1}
\]

Consequently
\[
\boxed{
W_p(t)H_p(t)
=
\frac{S_p(t)H_p(t)}{n^2}
\le
\frac{S_p(t)^2}{n^2}.
}
\tag{2}
\]

---

## 2. Power-large \(WH\) forces large normalized mass

Suppose, for some fixed \(\delta>0\),
\[
\boxed{
W_p(t)H_p(t)\ge n^\delta.
}
\tag{3}
\]

Then (2) gives
\[
S_p(t)^2\ge n^{2+\delta},
\]
hence
\[
\boxed{
S_p(t)\ge n^{1+\delta/2}.
}
\tag{4}
\]

This conclusion uses the true reciprocal row weights; no equal-row-size
assumption is made.

---

## 3. Large normalized mass forces superlinear many records

Since \(t\ne0\), a row containing a \(t\)-record has at least two chords:
\[
N_g\ge2.
\]
Thus
\[
\frac{C_g(t)}{N_g}
\le
\frac{C_g(t)}2.
\]
Summing,
\[
S_p(t)
\le
\frac12
\sum_g C_g(t).
\tag{5}
\]

Put
\[
M_p(t):=\sum_g C_g(t),
\]
the total number of ordered physical four-root records at the exact
translation \(t\).

Combining (4) and (5),
\[
\boxed{
M_p(t)
\ge
2n^{1+\delta/2}.
}
\tag{6}
\]

Therefore:

\[
\boxed{
W_p(t)H_p(t)\ge n^\delta
\quad\Longrightarrow\quad
\text{the exact \(t\)-record family is superlinear.}
}
\tag{7}
\]

---

## 4. Matching controls are automatically excluded from the bad branch

A family of pairwise endpoint-disjoint four-distinct-root records contains at
most \(n/4\) records.

More generally, any \(n^{o(1)}\)-matching-cover family contains only
\(n^{1+o(1)}\) records.

Equation (6) therefore implies that a power-large \(WH\) branch cannot be an
A08-type matching or any subpower union of such matchings.

This proves the intended scale separation:

- A08 linear matching: allowed, but \(WH=O(1)\);
- power-large harmonic obstruction: necessarily superlinear reuse.

No pointwise subpower bound on \(H_p(t)\) is needed.

---

## 5. Add the paid shared-root energy: a quantitative dichotomy

For the generic four-distinct-root records at level \(t\), give each record
\(R\) the true weight
\[
w_R=\frac1{N_{g(R)}}.
\]

Let
\[
A_x(t)
=
\sum_{R:x\in V(R)}w_R
\]
and
\[
B_p(t)
=
\sum_x A_x(t)^2.
\tag{8}
\]

A05's row-normalized shared-root theorem proves globally
\[
\boxed{
\sum_t B_p(t)\ll n^3
}
\tag{9}
\]
(up to the fixed finite role/orientation constants).

Let \(\nu_p(t)\) be the maximum number of pairwise endpoint-disjoint
\(t\)-records.

Take a maximal matching of size \(\nu=\nu_p(t)\).  The union of its roots is
a vertex cover of the record hypergraph and has at most \(4\nu\) roots.
Therefore every record meets this cover, so
\[
S_p(t)
=
\sum_R w_R
\le
\sum_{x\in U}A_x(t).
\]
Cauchy gives
\[
\boxed{
S_p(t)^2
\le
4\nu_p(t)\,B_p(t).
}
\tag{10}
\]

Together with (2),
\[
\boxed{
W_p(t)H_p(t)
\le
\frac{4\nu_p(t)B_p(t)}{n^2}.
}
\tag{11}
\]

Equivalently, whenever \(W_p(t)H_p(t)>0\),
\[
\boxed{
\nu_p(t)
\ge
\frac{n^2W_p(t)H_p(t)}{4B_p(t)}.
}
\tag{12}
\]

Thus a large harmonic-row obstruction has only two possibilities:

1. it spends a large amount of the already-controlled shared-root energy
   \(B_p(t)\); or
2. it forces a large endpoint-disjoint matching.

This is the precise weighted bridge between the paid A05 shared-root sector
and the remaining endpoint-disjoint sector.

---

## 6. Why this is the right successor scale for A05/C04

The A05 maximal-band inverse already works after selecting one exact nonzero
\((p,t)\) cell and produces a superlinear family of physical records, from
which it extracts edge-disjoint cycles after additional selector thinning.

Equation (7) shows that this is not an unrelated auxiliary phenomenon:
**any fixed-level harmonic-row obstruction that is polynomially larger than
the target must already live at the same superlinear record-count scale.**

So the remaining compatibility question is narrower than “can rows align?”:

> does the superlinear family forced by \(W_p(t)H_p(t)\) retain enough of the
> A05/B03/C04 selectors for the existing cycle/voltage machinery to act
> before the row contraction?

A08 is no longer a counterexample to this formulation; it is exactly the
linear boundary.

---

## 7. Successor

The next C06 task is to stress the selector-retention step:

1. start from a hypothetical fixed-\((p,t)\) family with
   \(W_p(t)H_p(t)\ge n^\delta\);
2. dyadically fix \(N_g\) and the A05 primitive selectors;
3. quantify how much of the superlinear lower bound (6) survives;
4. test whether the surviving record hypergraph must have the cycle-rich
   structure required by the voltage/shared-character theorem, or whether a
   new superlinear matching-like counterfamily exists.

Any loss larger than \(n^{\delta/2}\) in that selection is fatal and must be
made explicit.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
