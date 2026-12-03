
# C08 checkpoint 22 — fixed-center two-port pair graph has degree n M^{o(1)}

**Status: PROVED two-coordinate codegree / Schur upgrade. Scalar eighth remains OPEN.**

C04 checkpoint 37 gives
\[
\mathbb E_\chi\|M_\chi\|_{HS}^2
\ll M^{o(1)}A_t^2J_t^3
\]
from bounded three-coordinate completion. This note proves a genuinely
two-coordinate estimate.

Fix the two full center records r and rbar of a genuine two-port
common-boundary word at one original exact nonzero level t. Regard each
two-port walk as one outer-pair state:
\[
P=(s_1,s_2),\qquad Q=(s_3,s_4).
\]
Let partial P be its ordered graph-boundary pair and let q(P) be the product
of its two physical B09 quotient phases with the fixed port orientation
signs. After character orthogonality, a surviving pair of walks satisfies
\[
\partial P=\partial Q,\qquad q(P)=q(Q).
\tag{1}
\]

## 1. Pair-state degree

Fix P. Then its ordered boundary (a,b) and required phase q0 are fixed.
The two source port chords of rbar are fixed by the center record.

For the first transition of Q the target chord has the form
\[
d_3=(a,w_3).
\]
There are at most n physical choices for w3. For each selected target chord,
the original exact record level t fixes the score of the complementary chord
in s3, so the binary cubic-difference theorem leaves only M^{o(1)} decorated
records s3.

Thus
\[
\#\{s_3\}\le nM^{o(1)}.
\tag{2}
\]

Once s3 is fixed, (1) uniquely prescribes the physical quotient phase of the
fourth transition, and its graph boundary is already b. C04 checkpoint 33
(main 0d8c5039a6d054ae64b7f8e19e234fe15d1b1f5f), together with fixed-t
record provenance, leaves only M^{o(1)} choices for s4.

Hence
\[
\deg(P)\le nM^{o(1)}.
\tag{3}
\]
By cyclic/reversal symmetry the reverse degree obeys the same bound:
\[
\sup_P\deg(P),\quad\sup_Q\deg(Q)\le nM^{o(1)}.
\tag{4}
\]

## 2. Weighted Schur bound

Use the exact record masses
\[
m_s=1/N_{g(s)},\qquad J_t=\sum_sm_s^2.
\]
Give a pair state weight
\[
f(P)=m_{s_1}m_{s_2}.
\]
Let A_{r,rbar} be the 0-1 adjacency matrix of relation (1), with all
cross-code, endpoint-disjoint, A02/B03 and exact-lift restrictions retained.
Schur and (4) give
\[
\|A_{r,rbar}\|_{2\to2}\le nM^{o(1)}.
\]
Also
\[
\sum_Pf(P)^2
\le
\left(\sum_sm_s^2\right)^2
=J_t^2,
\]
and the same holds on the Q side. Therefore, for fixed centers,
\[
\boxed{
\sum_{P\sim Q}
m_{s_1}m_{s_2}m_{s_3}m_{s_4}
\ll M^{o(1)}nJ_t^2.
}
\tag{5}
\]

The full word weight contains the center factor m_r^2 m_rbar^2. Summing both
centers gives
\[
\boxed{
\mathbb E_\chi\|M_\chi\|_{HS}^2
\ll M^{o(1)}nJ_t^4.
}
\tag{6}
\]

With C05 scalar record masses b_q=n^{-2}m_q, the degree-eight word acquires
the common factor n^{-16}, so
\[
\boxed{
\mathbb E_\chi\|M_{\chi,sc}\|_{HS}^2
\ll M^{o(1)}n^{-15}J_t^4.
}
\tag{7}
\]

## 3. Combined current upper bound

C04 checkpoint 37 and (6) hold simultaneously:
\[
\boxed{
\mathbb E_\chi\|M_\chi\|_{HS}^2
\ll M^{o(1)}
\min\left(A_t^2J_t^3,\ nJ_t^4\right).
}
\tag{8}
\]

The new branch is stronger exactly when
\[
nJ_t\ll A_t^2.
\]

## 4. Exact remaining obstruction

The factor n in (3) is the free physical companion root w3 at one fixed
center and one fixed graph boundary before the character relation is used to
determine the other port.

Thus another single-edge closing theorem cannot remove it. The next
falsifiable question is:

> for fixed centers and fixed first outer pair P, does the requirement that
> the second walk itself is an original exact-t cross-code walk force w3 into
> a subpower set, or can an actual growing family realize a power-sized menu
> of such companions?

A growing example would certify the n-scale pair degree as a genuine
obstruction; a new divisor/resultant relation would remove the last pair
load.
