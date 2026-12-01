# A09 — full-cell collision budget forces \(n^{2-o(1)}\) colored shift directions

Status: **PROVED integration corollary**.

This note combines checkpoint 4's popular marked common neighborhoods with
the repository's global full-moment collision budget.  It proves that the
colored two-path expansion cannot be concentrated on a short menu of
\((\Delta t,\Delta h,\Delta q)\) shifts.

## 1. Marked full-cell collision budget

For the retained marked four-root family, write
\[
m_{t,h,q}
=
\#\{r:\text{record }r\text{ has labels }(t,h,q)\}.
\]
The heavy-level dispersion theorem gives
\[
\sum_{t,h,q}m_{t,h,q}^2
\ll M^\eta n^4.
\tag{1}
\]

For any fixed integer shift triple
\[
\sigma=(\tau,\alpha,\beta),
\]
the number \(N_\sigma\) of ordered marked record pairs
\[
(r,r')
\]
with
\[
(t',h',q')-(t,h,q)=\sigma
\]
is
\[
N_\sigma
=
\sum_{t,h,q}
m_{t,h,q}\,
m_{t+\tau,h+\alpha,q+\beta}.
\]
By Cauchy and (1),
\[
\boxed{
N_\sigma\ll M^\eta n^4.
}
\tag{2}
\]

This is uniform in the shift; no size restriction on
\(\tau,\alpha,\beta\) is used.

## 2. Every popular outer pair contributes \(n^{2-o(1)}\) pairs to one shift

Checkpoint 4 proves that there are
\[
n^{4-o(1)}
\tag{3}
\]
ordered outer pair-pairs
\[
(U_0,U_1)
\]
with
\[
|N(U_0)\cap N(U_1)|=n^{2-o(1)}.
\tag{4}
\]

For a common neighbor \(V\), the two actual marked edges
\[
(U_0,V),\qquad(U_1,V)
\]
have the fixed shift
\[
\sigma(U_0,U_1)
=
\bigl(
S_P(U_0)-S_P(U_1),\,
S_1(U_0)-S_1(U_1),\,
S_2(U_0)-S_2(U_1)
\bigr).
\tag{5}
\]
Distinct \(V\)'s give distinct ordered pairs of marked records.
Therefore one popular outer pair-pair contributes
\[
n^{2-o(1)}
\tag{6}
\]
record pairs to exactly one shift triple.

## 3. At most \(n^{2+o(1)}\) popular outer pairs can share one shift

Let \(c_\sigma\) be the number of popular ordered outer pair-pairs with
shift \(\sigma\).

By (4)--(6),
\[
c_\sigma n^{2-o(1)}
\le N_\sigma.
\]
Using (2),
\[
\boxed{
c_\sigma\le n^{2+o(1)}.
}
\tag{7}
\]

Since the total number of popular outer pair-pairs is \(n^{4-o(1)}\),
the number of occupied shift triples is at least
\[
\boxed{
n^{2-o(1)}.
}
\tag{8}
\]

## 4. Almost all of these shifts are nonresonant

Checkpoint 5 shows that the shifted-A03 resonance
\[
\xi=3a\beta+2b\alpha=0
\]
contains only
\[
M^{o(1)}n^2=n^{2+o(1)}
\]
ordered outer pair-pairs in total.

This is negligible relative to (3).  Removing those pairs and repeating
the argument above gives
\[
\boxed{
\#\{\sigma:
\sigma\text{ is occupied by a popular pair and }
3a\beta+2b\alpha\ne0\}
\ge n^{2-o(1)}.
}
\tag{9}
\]

Thus the colored residual is simultaneously dispersed in:
- outer pair-pairs: \(n^{4-o(1)}\);
- shift triples: \(n^{2-o(1)}\);
- common-neighbor mass per popular pair: \(n^{2-o(1)}\);
- resultant-difference values per popular pair:
  \(n^{3/2-o(1)}\).

## 5. Consequence for the next external search

A theorem that only controls one or \(n^{o(1)}\) prescribed shifts cannot
close the residual.

The external input must either:
1. sum uniformly over a polynomial family of shifts; or
2. exploit the algebraic dependence
   \[
   \tau=\Delta S_P(U),\quad
   \alpha=\Delta S_1(U),\quad
   \beta=\Delta S_2(U)
   \]
   coming from the same two physical outer pairs.

This sharply rules out another class of local one-shift estimates as a
complete successor.
