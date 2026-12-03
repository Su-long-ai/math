# Integrator checkpoint — the exceptional reflection branch in the all-level carry inverse is empty at critical scale

**Status: PROVED by combining the existing C08 all-level BSG dichotomy with the new uniform exact pair-score fibre theorem. Scalar eighth remains OPEN.**

The older checkpoint
\[
\texttt{checkpoints/c08-cross-level-carry-bsg-dichotomy.md}
\]
allowed two near-extremal branches inside one pair-score residue plane:

1. an exceptional reflection-star supported by the unique exact score \(S_0\) with transformed pair-sum constant \(\Lambda(S_0)=0\);
2. a regular high-additive-energy branch giving a large small-doubling exact carry set.

The new theorem
\[
\texttt{checkpoints/c08-uniform-exact-pair-score-fibre.md}
\]
proves uniformly for **every** exact integer pair score \(S\),
\[
r(S)
=
\#\{(u,v)\in A^2:P(u)+P(v)=S\}
\le M^{o(1)},
\]
including \(S=S_0\).

Therefore the exceptional reflection-star branch is impossible on every critical plane carrying polynomial physical mass.

## 1. Recall the old exceptional alternative

Write on one fixed residue plane
\[
a=E\delta_0+b,
\qquad
E=r(S_0),
\qquad
d=E+\|b\|_1=d_C.
\]

The old dichotomy showed that if the all-level nonzero-shift energy satisfies
\[
\sum_{K\ne0}
\left(
\sum_k a(k)a(k-K)
\right)^2
\ge
\eta M^{-o(1)}d^3,
\]
then either the regular branch holds or
\[
E
\ge
\eta^{1/2}d\,M^{-o(1)}
\tag{1}
\]
and simultaneously
\[
\|b\|_1
\ge
\eta d\,M^{-o(1)}.
\]

## 2. Uniform pair-score fibre kills (1)

The new exact fibre theorem gives
\[
E=r(S_0)\le M^{o(1)}.
\tag{2}
\]

Combining (1) and (2),
\[
d
\le
\eta^{-1/2}M^{o(1)}.
\tag{3}
\]

Hence whenever the plane mass is polynomially above subpower scale, the exceptional alternative is absent.

In particular on the exponent-relevant regime
\[
\eta=n^{-o(1)},
\qquad
d_C=n^{1-o(1)},
\]
equation (3) is impossible.

Therefore:
\[
\boxed{
\text{critical all-level carry energy}
\Longrightarrow
\text{regular BSG branch only}.
}
\]

## 3. Strengthened all-level inverse

At critical scale there exists
\[
S'\subset\mathbf Z
\]
of exact carry indices with
\[
\boxed{
|S'|=n^{1-o(1)},
\qquad
|S'-S'|=n^{1+o(1)}.
}
\tag{4}
\]

Every \(k\in S'\) corresponds to a literal exact pair score
\[
S=C+pk
\]
actually realized by the physical cubic root set.

Thus no exceptional exact score, reflection line, or quadratic norm component has to be routed separately.

The all-level near-maximal obstruction is now a single arithmetic object:
\[
\boxed{
\text{a near-linear exact-score/carry set with subpower additive doubling.}
}
\]

## 4. Relation to the synchronized-strip P0

This strengthens the current strip-incidence frontier.

The terminal synchronized strip already has:
- fixed exact nonzero level \(h\);
- fixed original p-row pair;
- physical score/lift sequence;
- broad critical absolute-shift incidence;
- simultaneous low-doubling one-port label carriers.

Whenever the proof order reaches a near-maximal all-level carry square, the exact-score side can now be assumed low-doubling with no exceptional branch.

Hence the remaining strip inverse may legitimately target a **joint approximate-group incompatibility**:

> physical exact-score/carry set has subpower additive doubling, while the genuine one-port label image in
> \[
> G_q=\mathbf F_q\times\mathbf F_q^\times
> \]
> also has subpower quotient doubling.

A successful theorem may show that simultaneous nonexpansion of these two physically coupled maps forces a bounded-degree characteristic-zero carrier. Such a carrier is already paid by the terminal-curve and Bombieri--Pila checkpoints.

This does **not** assert that generic low-doubling sets in the two groups are incompatible. The synchronized cubic pullback is essential.

## 5. Supersession

For critical-scale use, the reflection-star branch in
\[
\texttt{c08-cross-level-carry-bsg-dichotomy.md}
\]
is superseded by the present checkpoint.

Do not spend further work on the nominal exceptional score \(S_0\); its physical fibre is uniformly subpower.
