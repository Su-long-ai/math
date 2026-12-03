# C01 checkpoint — rank-one fixed-level energy interpolates through the harmonic product \(W_p(t)H_p(t)\)

**Status: PROVED fixed-level matching-safe dichotomy. Scalar eighth remains OPEN.**

The preceding checkpoint proves
\[
\mathcal E_t
\ll
M^{o(1)}n^{-2}J_t,
\qquad
J_t=\sum_g\frac{C_g(t)}{N_g^2}.
\tag{1}
\]

The quantity \(J_t\) admits an exact interpolation through the two row
statistics already isolated by A03/C06:
\[
S_p(t)
=
\sum_g\frac{C_g(t)}{N_g}
=
n^2W_p(t),
\tag{2}
\]
and
\[
H_p(t)
=
\sum_{g:C_g(t)>0}\frac1{N_g}.
\tag{3}
\]

Using the fixed-translation partner theorem
\[
C_g(t)\le M^{o(1)}N_g,
\]
one obtains
\[
\boxed{
J_t^2
\ll
M^{o(1)}S_p(t)H_p(t).
}
\tag{4}
\]

Consequently
\[
\boxed{
\mathcal E_t
\ll
M^{o(1)}
n^{-1}
\sqrt{W_p(t)H_p(t)}.
}
\tag{5}
\]

Thus the C01 rank-one carrier is automatically at the target fixed-level
scale on every branch with
\[
W_p(t)H_p(t)\le n^{o(1)}.
\tag{6}
\]

C06 already proves that every subpower matching-cover family satisfies
(6), while a fixed-power violation of (6) forces a superlinear exact-level
physical record family.

Therefore the rank-one route has the sharp structural dichotomy
\[
\boxed{
\text{target-safe matching boundary}
\quad\text{or}\quad
\text{superlinear fixed-}t\text{ reuse/cycle branch}.
}
\tag{7}
\]

This accepts the A08 matching controls rather than trying to rule them out.

---

## 1. Interpolate \(J_t\)

Write
\[
a_g=\frac{C_g(t)}{N_g}.
\]
Then
\[
S_p(t)=\sum_ga_g,
\]
and
\[
J_t=\sum_g\frac{a_g}{N_g}.
\]

Cauchy gives
\[
\begin{aligned}
J_t^2
&=
\left(
\sum_g
\sqrt{\frac{C_g(t)}{N_g}}\,
\sqrt{\frac{C_g(t)}{N_g^3}}
\right)^2\\
&\le
\left(
\sum_g\frac{C_g(t)}{N_g}
\right)
\left(
\sum_g\frac{C_g(t)}{N_g^3}
\right).
\end{aligned}
\tag{8}
\]

For every active nonzero-\(t\) row,
\[
N_g\ge2.
\]
The fixed-translation partner theorem gives
\[
C_g(t)\le D N_g,
\qquad
D=M^{o(1)}.
\]
Hence
\[
\frac{C_g(t)}{N_g^3}
\le
\frac{D}{N_g^2}
\le
\frac{D}{2N_g}.
\tag{9}
\]

Summing active rows,
\[
\sum_g\frac{C_g(t)}{N_g^3}
\le
M^{o(1)}H_p(t).
\tag{10}
\]

Substitute into (8):
\[
\boxed{
J_t^2
\le
M^{o(1)}S_p(t)H_p(t).
}
\tag{11}
\]

Since
\[
S_p(t)=n^2W_p(t),
\]
\[
\boxed{
J_t
\le
M^{o(1)}n\sqrt{W_p(t)H_p(t)}.
}
\tag{12}
\]

---

## 2. Insert the rank-one endpoint theorem

Checkpoint
\`c01-fixed-t-rank-one-jt-energy.md\`
gives
\[
\mathcal E_t
\le
M^{o(1)}n^{-2}J_t.
\]
Using (12),
\[
\boxed{
\mathcal E_t
\le
M^{o(1)}
n^{-1}
\sqrt{W_p(t)H_p(t)}.
}
\tag{13}
\]

The fixed-\(V\) anti-diagonal Schur theorem from
\`c01-rank-one-antidiagonal-fan-removal.md\`
adds only another \(M^{o(1)}\) factor to the physical fixed-level covariance
form.

Therefore if
\[
W_p(t)H_p(t)\le n^{o(1)},
\]
the rank-one fixed-level contribution is
\[
\boxed{
n^{-1+o(1)}.
}
\tag{14}
\]

No additional \(n^{-4}\) is inserted: the root coefficients \(w_x\) are
already \(\ell^2\)-normalized.

---

## 3. Matching controls are automatically accepted

C06 proves the deterministic matching-cover theorem:

if the exact-\(t\) physical record family is a union of \(L\)
endpoint-disjoint matchings, then
\[
\boxed{
W_p(t)H_p(t)\ll L^2.
}
\tag{15}
\]

Hence every
\[
L=n^{o(1)}
\]
matching-cover family satisfies
\[
\mathcal E_t\le n^{-1+o(1)}.
\tag{16}
\]

In particular the A08 linear matching boundary, which may have
\[
H_p(t)\asymp n,
\]
is harmless because its \(W_p(t)\) is correspondingly small.

This is the correct extremal behavior: one must not seek a pointwise
subpower theorem for \(H_p(t)\).

---

## 4. Fixed-power failure forces superlinear exact-level reuse

Conversely, suppose the rank-one fixed-level carrier exceeds target by a
fixed power:
\[
\mathcal E_t\ge n^{-1+\eta}
\tag{17}
\]
for some fixed \(\eta>0\).

Equation (13) forces
\[
\sqrt{W_p(t)H_p(t)}
\ge
n^{\eta-o(1)},
\]
hence
\[
\boxed{
W_p(t)H_p(t)
\ge
n^{2\eta-o(1)}.
}
\tag{18}
\]

C06's harmonic inverse theorem then gives
\[
\boxed{
\sum_gC_g(t)
\ge
2n^{1+\eta-o(1)}.
}
\tag{19}
\]

So any fixed-power rank-one obstruction is necessarily supported by a
superlinear family of genuine physical records at one exact nonzero level.

Moreover C06's weighted shared-root/matching inequality gives
\[
S_p(t)^2
\le
4\nu_p(t)B_p(t),
\tag{20}
\]
where \(\nu_p(t)\) is the maximum endpoint-disjoint matching size and
\(B_p(t)\) is the same-level rooted/shared-load energy.

Thus the superlinear branch either spends the already-controlled shared-root
budget or forces large endpoint-disjoint reuse.

---

## 5. Exact interface to A05/C04

A05's maximal-band inverse already converts a superlinear fixed-level family
into:

- superlinearly many active tiny score rows;
- a dense endpoint-disjoint row-pair graph;
- fully physical rainbow cycles;
- exact B03/A02/B04 labels after subpower conflict thinning.

Therefore the C01 rank-one endpoint problem no longer needs an independent
inverse theorem.

Its correct successor is the same A05/C04 cycle-rich branch already created
by a power-large \(W_p(t)H_p(t)\).

This is a genuine consolidation of two proof routes:
\[
\boxed{
\text{C01 rank-one residual}
\longrightarrow
W_p(t)H_p(t)
\longrightarrow
\text{C06 superlinear inverse}
\longrightarrow
\text{A05/C04 cycle-rich carrier}.
}
\tag{21}
\]

---

## 6. What is still not closed

Equation (13) is a **fixed-level** theorem.

It does not permit summing \(n^{-1}\) independently over all exact levels.
A global scalar proof must first use the existing hard-level localization or
a weighted \(t\)-average.

On the current maximal-counterexample route this is legitimate because C08
already localizes the residual to one hard exact level while preserving the
row weights.

Thus this checkpoint closes the matching-scale branch of the fixed-level
rank-one carrier, but the superlinear cycle-rich branch still requires a
signed return/character estimate.

No global STATUS.md or HANDOFF.md edit is made.
