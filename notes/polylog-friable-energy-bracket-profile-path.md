# Nested prime layers from a single balanced bracket jet

16 December 2026 UTC. **Local theorem on literal inputs, not a bound on
the row size.** All gaps in one ordered valuation profile contribute
additively. This includes opposite shores of a sum and all of their
higher prime powers, with no squarefree or palette assumption.

## 1. Statements

Write \(k=2m\). As in the [balanced bracket lemma](polylog-friable-energy-balanced-bracket-jets.md),
let
\[
 P_c=\sum_{|S|=m} c_S\prod_{i\in S}X_i\prod_{i\notin S}Y_i
\]
be a nonzero integer linear combination of products of \(m\) brackets
on disjoint pairs of slots. Let \(0\le D\le m\) be integral. Suppose
\(P_c\) vanishes at a nonzero-vector tuple \(Z=(Z_i)\) even after
arbitrary substitutions in **fewer than** \(m-D\) slots. A common
invertible linear change of the two coordinates and independent nonzero
rescalings of the slots preserve this condition, since each product
transforms by the same determinant power and slot scalars.

Fix a prime \(p\). In any common rational chart let
\(z_i=Y_i/X_i\) at the transformed tuple, assumed finite and nonzero.
Order the slots by decreasing \(w_i=v_p(z_i)\). For \(1\le r<k\) put
\[
 A_r=\{1,\ldots,r\},\quad g_r=w_r-w_{r+1},\quad
 d_r(S)=2|S\cap A_r|-r,\qquad
 \chi_r(S)=(|d_r(S)|-D)_+ .
\]
Then
\[
 \boxed{\displaystyle
 v_p(c_S)\ \ge\ \min_T v_p(c_T)
                 +\tfrac12\sum_{r=1}^{k-1}g_r\chi_r(S) .}       \tag{1}
\]
Here and below the coefficient masks are all \(m\)-subsets, with
\(v_p(0)=+\infty\). In particular a nonintegral right side rounds up
**after** summation.

There is a real version. Use a common real chart,
\(w_i=-\log|z_i|\), and order again in decreasing order. Put
\(\widetilde g_r=(g_r-2\log(2k))_+\). Then
\[
 \boxed{\displaystyle
 |c_S|\ \le\ \|c\|_\infty
      \exp\left(-\tfrac12\sum_{r=1}^{k-1}\widetilde g_r\chi_r(S)\right).}
                                                               \tag{2}
\]
Thus many well separated real scales may be used in the same estimate.
No separation is needed for (1).

## 2. Exchange recurrence

Take an \(r\) with \(d_r(S)>D\). The mask \(A_r\) differs from \(S\)
in \(m-d_r(S)<m-D\) positions. Pin these positions to their desired
coordinate vectors, \(e_1\) on \(S\), \(e_2\) on its complement. In
the other slots use the actual input, normalized to \((1,z_i)\) on
\(S\cap A_r\) and \((1/z_i,1)\) on \(S^c\cap A_r^c\).
Expanding the vanishing gives
\[
 0=c_S+\sum_{\substack{I\subseteq S\cap A_r,\quad
                       J\subseteq S^c\cap A_r^c\\ |I|=|J|=j\ge1}}
             c_{(S\setminus I)\cup J}
             \frac{\prod_{i\in I}z_i}{\prod_{l\in J}z_l}.       \tag{3}
\]
If \(d_r(S)<-D\), use \(A_r^c\) instead. The terms are then exchanges
from the low-weight side to the high-weight side, with the same
formula for the coefficient ratio; its valuation in that orientation
has the **opposite sign**. In this second case interchange the two
coordinates of the **actual tuple** as well, so \(z_i\) is replaced
by \(1/z_i\) in (3). This is permitted independently at each use of
the recurrence. Now both orientations have positive cost at a
strict gap.

For any exchanged \(T=(S\setminus I)\cup J\), put
\(b_a=\big||S\cap A_a|-|T\cap A_a|\big|\).
Across all prefixes the signed count differences have one sign,
because every exchange goes across the selected cut in the same
direction. In particular \(b_r=j\), and summation by parts gives
the exact cost of the ratio in (3), with the indicated inversion:
\[
 C(S,T)=\left|\sum_{i\in I}w_i-\sum_{l\in J}w_l\right|
       =\sum_{a=1}^{k-1} g_a b_a .
                                                               \tag{4}
\]
This is its valuation in (1), or minus the logarithm of its
absolute value in (2). At every prefix,
\(\chi_a(S)-\chi_a(T)\le2b_a\). Counting only the selected cut
would waste the other contributions in (4).

## 3. Maximum principle

For (1) put \(\Phi(S)=\tfrac12\sum_a g_a\chi_a(S)\).
Take a minimizer of \(v_p(c_S)-\Phi(S)\), breaking ties by the
smallest \(\Phi(S)\). If \(\Phi(S)>0\), choose a contributing
cut \(r\). By (3) a nonzero exchanged term has
\(v_p(c_T)+C(S,T)\le v_p(c_S)\). But
\(\Phi(S)-\Phi(T)\le C(S,T)\), so the new mask also minimizes,
with \(\Phi(T)=\Phi(S)-C(S,T)<\Phi(S)\). This contradiction
forces \(\Phi(S)=0\), proving (1).

For (2) take \(\Phi\) with \(\widetilde g\) in place of \(g\)
and maximize \(|c_S|e^{\Phi(S)}\). If a cut contributes then
\[
     C(S,T)-\Phi(S)+\Phi(T)\ \ge\ 2j\log(2k).
\]
Summing (3) after weighting would bound the positive maximum by
itself times \(\sum_{j\ge1}k^{2j}(2k)^{-2j}=1/3\), impossible.
This proves (2).

## 4. Literal row and the limit of the result

For \(Z_i=(x_i,y_i)\), \(x_i+y_i=h\) and \((x_i,y_i)=1\), use the
swapped chart \(z_i=x_i/y_i\). For \(a\ge1\) set
\(B_{p,a}=\{i:p^a\mid x_i\}\), \(C_{p,a}=\{i:p^a\mid y_i\}\)
and \(\chi(S,B)=(|2|S\cap B|-|B||-D)_+\). Then (1) yields
\[
 v_p(c_S)\ \ge\ \tfrac12\sum_{a\ge1}
          \big(\chi(S,B_{p,a})+\chi(S,C_{p,a})\big).            \tag{5}
\]
Indeed the positive thresholds of \(w\) are precisely the first
sets; the nonpositive thresholds have complements equal to the
second sets. Complementing a scope negates the discrepancy.
The formula includes \(p=2\). In particular if
\(M_S=\prod_{i\in S}x_i\prod_{i\notin S}y_i\), then
\[
    v_p(c_SM_S)\ \ge\ \tfrac12\sum_{a\ge1}
       \big((|B_{p,a}|-D)_++(|C_{p,a}|-D)_+\big).              \tag{6}
\]
To see this per scope of size \(n\), write \(b\) for the number
of preferred bits. Then \(b+(|2b-n|-D)_+/2\ge(n-D)_+/2\).

The two bounds combine for every **nonzero** \(c_S\): its real
upper in (2) must pay the product of the prime powers forced by
(1), with independently chosen charts at the different primes.
Only one ordered path per place is invoked. No summation over
arbitrary intersecting scopes or over multiple charts at one
prime is justified. For the original deletion construction of the
[balanced bracket lemma](polylog-friable-energy-balanced-bracket-jets.md),
a defect \(D\) larger than the individual scope discrepancies is
possible, making (5) vacuous there. Nor does the construction ensure a
nonzero coefficient at the real cut of the
[height obstruction](polylog-friable-energy-adelic-bracket-height.md).
An inequality for that specified coordinate alone does not exclude
a large true row.

[Exact replay](../experiments/polylog_friable_bracket_profile_path.py)
uses cancelling bracket combinations at distinct literal inputs,
checks the substitution jets, both directions of (3), (4), the
integer valuations and real bounds. These finite examples test the
identities, not the global energy estimate.
