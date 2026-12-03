# C08 checkpoint 13 — joint exact-level localization against the paid shared-root budget

**Status: PROVED joint scalar inverse.**

C08 checkpoint 11 localized an endpoint-disjoint scalar power failure to one
exact nonzero level whose endpoint-disjoint mass is genuinely supercritical.

This checkpoint strengthens that selection by using A05/C06's already-paid
shared-root energy **in the same denominator**.  The selected level is then
simultaneously

- endpoint-disjoint heavy;
- superlinear in row-normalized record mass;
- light relative to the global shared-root budget;
- forced to contain a polynomial endpoint-disjoint matching.

No second exact-level pigeonhole is needed.

## 1. Three fixed-level quantities

Fix one good first prime.  For each exact nonzero translation \(t\), write

\[
A_t=\sum_g \frac{C_g(t)}{N_g}.
\]

As before,
\[
\boxed{\sum_t A_t\le n^2.}
\tag{1}
\]

Let \(D_t\) be the positive mass of the **endpoint-disjoint,
different-row** covariance pairs at exact level \(t\), with the original
\(1/(N_gN_h)\) weights.  Then

\[
\boxed{D_t\le A_t^2.}
\tag{2}
\]

For the same fixed-\(t\) record family, give every record \(R\) the true
weight
\[
w_R=\frac1{N_{g(R)}}.
\]
Put
\[
A_x(t)=\sum_{R:\,x\in V(R)}w_R
\]
and
\[
\boxed{
B_t=\sum_x A_x(t)^2.
}
\tag{3}
\]

A05's row-normalized shared-root theorem, in the form recorded by C06,
gives
\[
\boxed{
\sum_t B_t\ll M^{o(1)}n^3.
}
\tag{4}
\]

The units of \(B_t\) and \(D_t\) are the same: both are weighted masses of
ordered pairs of fixed-\(t\) records.

## 2. One denominator selects all desired properties at once

Assume the live endpoint-disjoint scalar residual exceeds the target by a
fixed power:
\[
\boxed{
\sum_{t\ne0}D_t
\ge
n^{3+\delta-o(1)}
}
\tag{5}
\]
for fixed \(\delta>0\).

Define
\[
\mathcal D_t=nA_t+B_t.
\]

By (1) and (4),
\[
\sum_t\mathcal D_t
\ll
M^{o(1)}n^3.
\tag{6}
\]

Therefore some exact nonzero level \(t_*\) satisfies
\[
\boxed{
\frac{D_{t_*}}{nA_{t_*}+B_{t_*}}
\ge
n^{\delta-o(1)}.
}
\tag{7}
\]

In particular, separately,
\[
\boxed{
D_{t_*}
\ge
n^{1+\delta-o(1)}A_{t_*},
}
\tag{8}
\]
and
\[
\boxed{
D_{t_*}
\ge
n^{\delta-o(1)}B_{t_*}.
}
\tag{9}
\]

Thus the same physical exact level is both endpoint-disjoint-heavy and
shared-root-light relative to that endpoint-disjoint mass.

## 3. Superlinear row-normalized mass and supercritical endpoint mass

From (2) and (8),
\[
A_{t_*}^2
\ge
D_{t_*}
\ge
n^{1+\delta-o(1)}A_{t_*}.
\]
Hence
\[
\boxed{
A_{t_*}\ge n^{1+\delta-o(1)}.
}
\tag{10}
\]

Insert this back into (8):
\[
\boxed{
D_{t_*}
\ge
n^{2+2\delta-o(1)}.
}
\tag{11}
\]

So checkpoint 11's quantitative fixed-level conclusion is recovered, now
with the additional ratio (9).

Equation (9) also gives
\[
\boxed{
B_{t_*}
\le
n^{-\delta+o(1)}D_{t_*}.
}
\tag{12}
\]

## 4. The same level contains a polynomial endpoint-disjoint matching

Let
\[
\nu_t
\]
be the maximum number of pairwise endpoint-disjoint four-distinct-root
records at level \(t\).

C06 proves the deterministic weighted covering inequality
\[
\boxed{
A_t^2\le 4\nu_t B_t
}
\tag{13}
\]
(up to the fixed finite role/orientation constants, absorbed into
\(M^{o(1)}\)).

At \(t=t_*\), combine (2), (9), and (13).  Since
\[
A_{t_*}^2\ge D_{t_*}\ge n^{\delta-o(1)}B_{t_*},
\]
we obtain
\[
\boxed{
\nu_{t_*}\ge \frac14 n^{\delta-o(1)}.
}
\tag{14}
\]

Hence one scalar power failure already forces a polynomial family of
pairwise endpoint-disjoint exact-\(t_*\) records on the **same** level used
by the C04/C02 common-boundary inverse.

This is not a second matching pigeonhole and does not move to another
frequency.

## 5. Compatibility with the common-boundary chain

The selected level still has
\[
S:=D_{t_*}\ge n^{2+2\delta-o(1)}.
\]

Therefore the already-proved chain from C08 checkpoint 12 remains valid:

\[
\mathcal P_{\rm cross}
\ge
\frac{S^2}{M^{o(1)}n^2}
\ge
n^{2+4\delta-o(1)},
\]
then
\[
\Theta
\ge
n^{2+8\delta-o(1)},
\]
then some genuine physical voltage fibre satisfies
\[
\Theta_H
\ge
n^{8\delta-o(1)}.
\]

The new information is that the carrier producing these objects lives on a
fixed level which already has

\[
B_{t_*}\le n^{-\delta+o(1)}D_{t_*}
\]
and
\[
\nu_{t_*}\ge n^{\delta-o(1)}.
\]

Thus any later rooted/repeated-endpoint concentration must be reconciled
with an explicit shared-root budget on the same level, while a polynomial
root-private seed family is already available.

## 6. Why this selection is stronger than two separate pigeonholes

Selecting a level from
\[
\max_t D_t/A_t
\]
and then separately selecting a level with small \(B_t\) is invalid: the
two levels need not coincide.

Equation (7) avoids that problem by putting both global budgets into the
same denominator.

The general principle is
\[
\sum_t D_t
\le
\left(
\max_t\frac{D_t}{nA_t+B_t}
\right)
\sum_t(nA_t+B_t).
\]

Every conclusion above therefore belongs to one actual exact frequency.

## 7. Updated frontier

A scalar power failure now gives, at one and the same \(t_*\),

\[
\boxed{
\begin{aligned}
A_{t_*}&\ge n^{1+\delta-o(1)},\\
D_{t_*}&\ge n^{2+2\delta-o(1)},\\
B_{t_*}&\le n^{-\delta+o(1)}D_{t_*},\\
\nu_{t_*}&\ge n^{\delta-o(1)}.
\end{aligned}
}
\]

This is the strongest currently type-safe fixed-level inverse.

The next operator/combinatorial step should preserve this one level and use
the polynomial matching together with either

1. the two-port Hilbert--Schmidt normal form on the common-boundary carrier,
   or
2. the fixed-voltage fixed-edge/edge-disjoint dichotomy,

while charging any large rooted concentration directly to \(B_{t_*}\).

No row-pair direct sum and no auxiliary voltage projector is introduced in
this reduction.
