# C08 checkpoint — current literal-h search corpus is exact-score Sidon, so observed hard books live on the broad-carry branch

**Status: finite-search evidence, not an asymptotic theorem. Scalar eighth remains OPEN.**

C01's exact-lift refinement now splits the near-maximal q-column energy into:

1. a zero/small-cocycle branch where the joint graph
   \[
   \mathcal G=\{(C,S_C)\}\subset\mathbf F_q\times\mathbf Z
   \]
   has near-maximal additive energy and therefore a large low-doubling
   residue/exact-score subset;
2. a broad exact-carry branch where one genuine q-shift matching uses many
   distinct exact horizontal CRT carry increments.

The current C08 physical search corpus strongly favors the second branch.

In the p=251, root-height N=433 translated-score search used for the
literal-integer-h two-port regressions, there are 3330 candidate common-h
books.  After retaining the canonical books whose q-native score columns are
all distinct, 3245 books remain.

For **every one** of those 3245 canonical books, the exact upper pair-score
set

\[
S_B=\{x_j^3+w_j^3\}
\]

is Sidon in the strongest elementary sense:

\[
\boxed{
S_k-S_j=S_{k'}-S_{j'}\ne0
\Longrightarrow
(j,k)=(j',k').
}
\]

Thus every nonzero exact score difference has multiplicity one.

For the observed sizes K=4,5,6,7,8, the exact additive energy is therefore
exactly

\[
\boxed{
E_+(S_B)
=
K^2+K(K-1)
=
2K^2-K,
}
\]

namely 28,45,66,91,120.

So none of the current genuine common-h physical books is even remotely in
the near-maximal \(K^{3-o(1)}\) exact-score-energy regime required by the
zero-cocycle joint-BSG branch.

This does not rule out that branch asymptotically.  It does give a useful
routing signal: every explicit physical book currently supporting the
synchronized-strip analysis lies in the broad-exact-carry side of the
C01 dichotomy.

---

## 1. Corpus and canonical filter

The finite search uses:

- \(P(X)=X^3\);
- root height \(1\le x\le433\);
- original prime \(p=251\);
- fixed upper/lower p-score planes;
- a common nonzero literal level
  \[
  h=x^3+w^3-y^3-z^3;
  \]
- a second native prime \(q\) dividing h;
- signed root and signed cubic-score privacy at both native primes.

The raw search produced 3330 candidate books.

A canonical synchronized strip also requires distinct q-columns.  Filtering
by distinct residues

\[
C_j\equiv x_j^3+w_j^3\pmod q
\]

leaves

\[
\boxed{3245}
\]

books.

Their size distribution is:

\[
\boxed{
K=4:2977,\quad
K=5:253,\quad
K=6:13,\quad
K=7:1,\quad
K=8:1.
}
\]

---

## 2. Exact-score energy computation

For one book set

\[
S_j=x_j^3+w_j^3\in\mathbf Z.
\]

Let

\[
r(D)=
\#\{(j,k):S_k-S_j=D\}.
\]

The exhaustive finite check found

\[
\boxed{
\max_{D\ne0}r(D)=1
}
\]

for all 3245 canonical books.

Therefore

\[
r(0)=K
\]

and every one of the \(K(K-1)\) nonzero ordered differences occurs exactly
once.  Hence

\[
E_+(S)
=
\sum_D r(D)^2
=
K^2+K(K-1).
\]

This is the opposite of the BSG threshold
\[
K^{3-o(1)}.
\]

---

## 3. Relation to q-column additive structure

This phenomenon is compatible with strong modular structure.

A q-column set can have repeated q-differences even when every exact integer
difference is distinct, because

\[
S_k-S_j
=
d_\tau+pq\,\kappa_{jk}
\]

for a fixed modular shift \(\tau=C_k-C_j\).

Thus q-additive energy can be large while the exact score set is Sidon only
if the repeated modular shift is spread across many distinct exact carry
increments \(\kappa_{jk}\).

That is exactly C01's broad-carry alternative.

So the finite corpus is a concrete model of the distinction:

\[
\boxed{
\text{modular repeated shift}
\quad+\quad
\text{exact Sidon scores}
\quad\Longrightarrow\quad
\text{many exact CRT carries}.
}
\]

---

## 4. Representative durable regression

The companion regression

experiments/c08_literal_integer_h_exact_score_sidon.py

hard-codes independent K=8,7,6,6,6 genuine books from the same corpus and
verifies:

- maximum nonzero exact-score difference multiplicity = 1;
- exact additive energy equals \(2K^2-K\).

It ends with

literal_integer_h_exact_score_sidon_representatives=PASS

The broader 3245-book statistic is a finite-search result from the same C08
search session; the hard-coded regression is the durable representative
certificate.

---

## 5. Scope

This checkpoint is **not** a theorem that common literal h forces Sidon
exact scores.

In particular:

- a different height range may contain low-doubling exact-score books;
- the current corpus is pure cubic and one original prime;
- BSG Branch A remains mathematically possible.

The correct conclusion is only methodological:

> current explicit physical examples do not support spending more C08 effort
> on exact-score low-doubling as the default extremizer.

The higher-value verifier target is the broad exact-carry branch: determine
whether many distinct integer lifts of one modular q-shift are compatible
with repeated complete two-port word labels, or whether such a collision
forces a paid exact arithmetic carrier.

---

## 6. Verifier ledger

- joint residue/exact-score BSG zero-cocycle branch: **PROVED by main**;
- observed canonical literal-h books in current corpus lying on that branch:
  **NONE among 3245**;
- observed exact upper score sets: **ALL SIDON**;
- empirically dominant branch: **broad exact horizontal CRT carries**;
- next target: **cross-center word collisions versus distinct exact carry
  increments**.

No global STATUS / HANDOFF edit is made.
