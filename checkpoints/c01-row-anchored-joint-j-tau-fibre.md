# C01 checkpoint 26 — fixing one genuine original score row collapses the C02 joint \((J,\tau)\) inner curve

**Status: PROVED row-anchored physical fibre theorem; global row aggregation remains OPEN.**  
Branch: \`research/c01-global-endpoint-sum\`  
Issue: #22

C02 checkpoint 18 proves the global raw bound
\[
\#\{(q_0,q_1):D(q_0)=D(q_1),\ J=J_0\ne0,\ \tau=\tau_0\}
\ll M^{o(1)}n^3.
\]
Its only \(n\)-loss after fixing the outer transition comes from a genuine
cubic curve of possible initial inner pairs.

For an actual first-prime conditional record, one additional label is
available: the **original score-row residue** \(g\).  Fixing that genuine
row collapses the cubic curve to a subpower fibre.

## 1. Exact dictionary

Let
\[
i=(x,y),\qquad k=(z,w)
\]
be two original chords in the same cleaned first-prime row
\[
P(x)-P(y)\equiv P(z)-P(w)\equiv g\pmod p.
\]
The conditional output record is
\[
q=(U,V),\qquad U=(x,w),\quad V=(y,z),
\]
and its exact scalar level is
\[
D(q)=T(U)-T(V)
=[P(x)-P(y)]-[P(z)-P(w)].
\]

On the cleaned first-prime core, \(P(A)\bmod p\) is injective up to the
usual \(M/p=M^{o(1)}\) physical lift factor.

Hence:
\[
\boxed{
(U=(x,w),\,g)\Longrightarrow V=(y,z)
\text{ has }M^{o(1)}\text{ physical possibilities}.
}
\tag{1}
\]
Indeed \(y\) is fixed modulo \(p\) by
\[
P(y)\equiv P(x)-g\pmod p,
\]
and \(z\) is fixed modulo \(p\) by
\[
P(z)\equiv P(w)+g\pmod p.
\]

## 2. Row-anchored joint \((J,\tau)\) fibre

Fix:
- a good first prime \(p\);
- one nonzero exact scalar level \(D\);
- one source original row \(g\);
- one nonzero C02 potential difference \(J_0\);
- one exact same-sign pair-score shift \(\tau_0\).

Count ordered pairs
\[
(q_0,q_1)
\]
of actual first-prime conditional records satisfying
\[
D(q_0)=D(q_1)=D,\qquad
J(q_0,q_1)=J_0,\qquad
\tau(q_0,q_1)=\tau_0,
\]
with \(q_0\) originating in original row \(g\).

There are
\[
C_g(D)\le M^{o(1)}N_g
\tag{2}
\]
possible source records \(q_0\), by the exact cubic-difference
multiplicity theorem in one score row.

Once \(q_0=(U_0,V_0)\) is fixed, the exact shift \(\tau_0\) forces
\[
T(U_1)=T(U_0)+\tau_0,\qquad
T(V_1)=T(V_0)+\tau_0.
\]
Each prescribed positive cubic pair score has \(M^{o(1)}\) ordered
physical representations.  Hence
\[
\boxed{
\#\{q_1:\tau(q_0,q_1)=\tau_0\}\le M^{o(1)}.
}
\tag{3}
\]
The additional condition \(J=J_0\) only deletes targets.

Combining (2)--(3),
\[
\boxed{
\#\{(q_0,q_1):g(q_0)=g,\ D,\ J_0,\tau_0\}
\le M^{o(1)}N_g.
}
\tag{4}
\]

This is stronger than the global \(n^3\) C02 theorem once one genuine row
anchor is retained.

## 3. Two-row anchored version

If the target original row \(h=g(q_1)\) is also fixed, (4) remains true.
By symmetry, exchanging source and target gives
\[
\#\{\cdots:g(q_0)=g,\ g(q_1)=h\}
\le M^{o(1)}\min(N_g,N_h).
\tag{5}
\]

Therefore on a dyadic row block
\[
N_g\asymp G,\qquad N_h\asymp H,
\]
\[
\boxed{
\#\{\text{fixed }(g,h,D,J_0,\tau_0)\}
\le M^{o(1)}\min(G,H).
}
\tag{6}
\]

With the genuine row factor \(1/(N_gN_h)\), one fixed row pair contributes
at most
\[
\boxed{
M^{o(1)}\frac1{\max(G,H)}.
}
\tag{7}
\]

## 4. Why this does not yet close the global block

Summing (7) over all active row pairs by absolute values can lose the
entire gain.  The number of rows at scale \(G\) can be as large as
\[
n^{2+o(1)}/G,
\]
and similarly at scale \(H\).

Thus (6) is a **local anchored improvement**, not a license to replace the
global C02 \(n^3\) theorem by \(n^2\) after row summation.

It is also consistent with A02's hybrid exact-shift theorem: fixed exact
\(\tau\) already has subpower degree per physical source record.  The new
content is the exact compatibility of that degree with the original
first-prime row anchor and the reciprocal \(1/N_g\) normalization.

## 5. Useful operator form

For fixed
\[
(p,D,J_0,\tau_0)
\]
let \(A_{g,h}\) count the retained source-target pairs between original
rows \(g,h\).  Then
\[
\sum_h A_{g,h}\le M^{o(1)}N_g,
\qquad
\sum_g A_{g,h}\le M^{o(1)}N_h.
\tag{8}
\]

Define the row-normalized matrix
\[
K_{g,h}
=
\frac{A_{g,h}}{\sqrt{N_gN_h}}.
\]
Its row and column \(\ell^1\) bounds are not automatically subpower, but
the underlying **record-level** incidence operator, with each record
weighted by \(N_g^{-1/2}\) on the source and \(N_h^{-1/2}\) on the target,
has Schur norm \(M^{o(1)}\) because every physical source and target has
only \(M^{o(1)}\) partners at fixed \(\tau_0\).

Therefore the fixed-\((J,\tau)\) slice is harmless as an operator while
the exact shift is retained.  The only possible power loss is again the
coherent sum over many exact \(\tau\)'s / row pairs.

## 6. Impact

**PROVED.**
The \(O(n)\) Cartesian curve in C02 checkpoint 18 disappears completely
after retaining one genuine original score-row anchor; fixed
\((g,D,J,\tau)\) has only \(M^{o(1)}N_g\) source-target pairs.

**NOT A NEW GLOBAL CLOSURE.**
The result is essentially the row-compatible form of the known exact-shift
partial-permutation structure.  Summing over all rows or all exact shifts
can reintroduce the missing power.

**SUCCESSOR.**
Use (8) before absolute values in the C02/C04 anchored-state-pair capacity
problem.  A successful theorem must square-sum the row-pair matrix or
retain a second non-coboundary label; another pointwise row-pair count is
insufficient.

No global STATUS.md or HANDOFF.md edit is made.
