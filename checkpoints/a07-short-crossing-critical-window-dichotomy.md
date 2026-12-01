# Checkpoint: pointwise short-crossing cut and critical-window dichotomy

**A07 status: PROVED physical reduction; full generic nonzero fixed-level
target remains OPEN.**

For a fixed nonzero four-distinct level on the standard one-sign depressed
tail, let
\[
\mu_A(H)=\max_{|I|\le2H+1}|A\cap I|.
\]
Then the records containing any opposite-sign pair of physical distance at
most (H) satisfy
\[
\boxed{
c_\tau^{\rm short}(H)
\ll M^\eta n\mu_A(H).
}
\]

Proof: choose the short actual cross pair in at most (n\mu_A(H)) ways.
The remaining opposite-sign pair has a prescribed nonzero cubic difference;
if that difference were zero, four-distinctness would fail.  The factorization
\[
f(u)-f(v)
=(u-v)(u^2+uv+v^2+\kappa)
\]
gives only divisor-many completions.

At (M\asymp n^2), if a bad level has
(m\ge n^{1+\delta}), take (H\asymp n).

- If (mu_A(H)\le n^{\delta/2}), the short-cross sector is (o(m)).
  Every surviving record then has all four positive-negative gaps (>n),
  hence
  [
  |A_1|,|B_1|>n^{2-o(1)},\qquad |R|>n^{4-o(1)}.
  ]
- Otherwise an (O(n))-width actual window contains at least
  (n^{\delta/2}) roots.

So every fixed-power counterexample forces either a genuine critical-window
concentration or a long-cross-gap residual.


A sharper bin-energy version is also proved. For any length-\(H\) partition
with occupancies \(m_j\),
\[
\boxed{
c_\tau^{\rm short}(H)\ll M^\eta\sum_jm_j^2.
}
\]
Hence if a positive fraction of a bad \(m\ge n^{1+\delta}\) level is short
at \(H\asymp n\), then
\[
\sum_jm_j^2\ge n^{1+\delta-o(1)}.
\]
For every fixed \(\xi>0\), after deleting \(o(m)\) records, each remaining
short chord touches one of at most
\[
n^{1-\delta+\xi}
\]
critical bins of occupancy at least \(n^{\delta-\xi}\). Thus the
concentrated branch is an actual bad-level window-reuse statement, not merely
the existence of an unrelated dense interval.





The same estimate actually pays **all six** short pairs among the four
record roots.  For the two same-sign pairs, fix the close pair and use the
canonical binary cubic two-sum divisor bound to complete the opposite side.
Therefore the long alternative can require every two record roots to be
farther than \(H\).

Writing
\[
d=x-w,\qquad e=y-z,
\]
the physical cofactor identities
\[
4(a-\kappa)=s^2+3d^2,\qquad
4(b-\kappa)=r^2+3e^2
\]
then give
\[
a-\kappa,\ b-\kappa>\frac34H^2,
\]
while
\[
|R|>H^4,\qquad
\prod_{i<j}|u_i-u_j|>H^6.
\]
So the long branch is separated inside both same-sign quadratic-norm rows
as well as across the four resultant gaps.



There is also an unconditional baseline separation.  Since \(A\) consists
of distinct integers, the number of physical root pairs of distance at most
\(H\) is \(O(nH)\).  Therefore
\[
c_\tau^{\rm any\text{-}short}(H)\ll M^\eta n(1+H).
\]
If a level has \(m\) records, choosing
\[
H_*\asymp m/(M^\eta n)
\]
leaves at least \(m/2\) records whose four roots are pairwise farther than
\(H_*\).

Hence a fixed-power bad level \(m\ge n^{1+\delta}\) at
\(M\asymp n^2\) has a positive-mass subfamily with
\[
\min_{i<j}|u_i-u_j|>n^{\delta-o(1)}.
\]
On the one-sign tail this forces
\[
|s|,|r|>n^{\delta-o(1)},\qquad
|a|,|b|,|A_1|,|B_1|>n^{2\delta-o(1)},
\]
and
\[
|R|>n^{4\delta-o(1)},\qquad
\prod_{i<j}|u_i-u_j|>n^{6\delta-o(1)}.
\]

There is also a self-scaled form.  If the bad level has mass \(m>n\), choose
\[
H_\xi=m n^{-\xi}.
\]
At \(M\asymp n^2\), either:

1. at least half the level is short-crossing, in which case
   \[
   \sum_jm_j(H_\xi)^2\ge M^{-o(1)}m
   =n^{\xi-o(1)}H_\xi,
   \]
   an \(n^{\xi-o(1)}\) excess over the uniform bin-energy baseline; or
2. at least half the level has every cross gap \(>H_\xi\), and hence
   \[
   |A_1|,|B_1|>H_\xi^2,\qquad |R|>H_\xi^4.
   \]

For \(m=n^{1+\delta}\), the two outcomes are respectively a width
\(n^{1+\delta-\xi}\) window containing \(n^{\delta-o(1)}\) roots, or a
positive-mass long-gap family with
\[
|R|>n^{4+4\delta-4\xi}.
\]

This also locates A08's new critical-height affine taxicab construction:
its roots occupy finitely many (O(n))-width dense bands, and in the pure
cube it is already in the paid rational-line / commensurate-template sector.
It demonstrates sharp linear scale, not a superlinear A07 obstruction.

Proof:
`notes/a07-short-crossing-critical-window-dichotomy.md`.

Regression:
`experiments/a07_short_crossing_fixed_level_checks.py`.

**NEXT:** the concentrated side already reuses at most
\(n^{1-\delta+\xi}\) heavy critical windows; compress that menu further or
exploit its occupancy weights directly. On the long-gap side, combine the
absolute \((A_1,B_1,R)\) lower bounds with the primitive determinant normal
form and A03 gcd/quotient dispersion.
