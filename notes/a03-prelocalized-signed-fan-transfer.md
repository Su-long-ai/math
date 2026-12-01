# A03 — exact-level fan obstruction and the correct pre-localization signed transfer

Status: PROVED obstruction / replacement target.

A01's latest rich-fan signed large-sieve theorem isolates the remaining bridge
as a transfer from the global signed collision mass to rich shared-root fan
vectors.

There is an important quantifier correction:

> a rich fan cannot live inside one fixed exact scalar translation t.

Thus the transfer cannot be performed after the same-(p,t) localization.
It must happen before the exact t decomposition.

Fortunately the original scalar phase factorizes naturally at that level.

## 1. Fixed exact t has only subpower triple codegree

Let pair vertices be

U=(x,w),
V=(y,z),

with

T(U)=P(x)+P(w).

An exact scalar edge at translation t satisfies

T(U)-T(V)=t.                                      (1)

Fix three outer pair vertices U_0,U_1,U_2 and one exact t.

If V is a common inner neighbor of all three in the exact-t graph, then

T(V)=T(U_i)-t, i=0,1,2.

Therefore

boxed:
T(U_0)=T(U_1)=T(U_2).                             (2)

If the three outer exact pair scores are not all equal, the exact-t common
neighborhood is empty.

If they are all equal to C, every common inner neighbor satisfies

T(V)=C-t.                                         (3)

The positive cubic two-sum theorem gives

# {V in A^2:T(V)=C-t} << M^eta.                   (4)

Hence for EVERY exact t,

boxed:
max_{U_0,U_1,U_2}
|N_t(U_0) cap N_t(U_1) cap N_t(U_2)|
<< M^eta.                                         (5)

The same statement holds a fortiori inside one fixed (p,t) subgraph.

So the n^(2-o(1))-codegree rich fans from A04/A01 necessarily mix many exact
scalar translations.

## 2. Why a literal same-(p,t) -> one rich fan transfer is impossible

A01's global root-pair graph has rich outer triples with

n^(2-o(1))

common inner neighbors.

Equation (5) says one exact t slice contributes only M^o(1) of those
neighbors.

Thus no theorem of the form

"one heavy exact (p,t) cell is represented by one rich fan"

can be true at the required scale.

Any transfer proof that first freezes t and then invokes the global rich-fan
large sieve has changed quantifiers and cannot close the signed problem.

## 3. The scalar Fourier phase factorizes BEFORE t localization

This obstruction does not kill the fan route.

At a Fourier frequency alpha, the scalar edge phase is

e(alpha[T(U)-T(V)])
=
e(alpha T(U)) overline{e(alpha T(V))}.             (6)

More generally the physical complex edge coefficient has the vertex-factor
shape

A_alpha(U,V)
=
B_alpha(U) overline{B_alpha(V)}
times positive/local marking factors.              (7)

Thus, before exact t is extracted, the same inner vertex V genuinely carries
a common complex factor across all outer rows of a fan.

This is precisely the level at which signed fan extraction should be done.

After the fan estimate is applied, exact t information may be recovered by
Fourier/orthogonality or by the pair-score coordinate, rather than fixed
before extraction.

## 4. Abstract signed fan moment that preserves the phase

Let A=(a_{UV}) be any complex edge matrix on at most N outer and N inner
pair vertices, and write

f(V)=sum_U a_{UV}.

If

S=|sum_{U,V}a_{UV}|,

then

sum_V |f(V)|^2 >= S^2/N                         (8)

and more generally

sum_V |f(V)|^6 >= S^6/N^5.                      (9)

Equation (9) expands exactly as

sum_{U_0,U_1,U_2}
sum_{U'_0,U'_1,U'_2}
<
 b_{U_0,U_1,U_2},
 b_{U'_0,U'_1,U'_2}
>,                                                (10)

where the shared-inner fan vector is

b_{U_0,U_1,U_2}(V)
=
a_{U_0V}a_{U_1V}a_{U_2V}.                        (11)

No absolute value is taken on the individual edges in (10).
The common inner complex factor is retained through the Gram expansion.

Thus (9)-(11) are the correct signed amplification object for the rich-fan
large-sieve inequalities.

## 5. Relation to the A01 fan large sieve

A01 proves, for arbitrary complex coefficients b_V on one generic rich fan,

sum_p |sum_{V:p_i(V)=p} b_V|^2
<= n^(1+o(1)) sum_V |b_V|^2,                     (12)

and stronger near-isometries for the prime-triple and two-resultant codes.

The fan vector (11) is of exactly the allowed arbitrary-complex form.

Therefore the remaining bridge is now sharply stated:

1. start from the PRE-localized signed edge matrix A_alpha;
2. use the sixth fan Gram moment (9)-(11);
3. apply A01's fan color inequality to b_{U_0,U_1,U_2};
4. only then recover/average the exact scalar translation coordinate.

This avoids the impossible fixed-t fan transfer.

## 6. Exact remaining quantitative question

The sixth fan moment alone does not yet prove that the large global signed
mass is concentrated on GENERIC rich triples for which the prime/resultant
codes are available.

One must show that the contribution of:

- low-codegree outer triples;
- equal-pair-score triples;
- checkpoint-15 collinear/vertical-bad triples;
- repeated-prime neighbors;

is power-smaller in the signed Gram moment, not merely in the positive
unweighted graph count.

That is now the correct transfer theorem.

## 7. Impact

This removes an ambiguity in the current A01 successor.

Dead formulation:
- freeze exact (p,t), then search for one rich fan.

Correct formulation:
- retain the original alpha-phase and pair-vertex factorization,
- amplify to signed rich fan moments first,
- use prime/resultant fan codes,
- localize exact t only afterwards.

This is compatible with both A01's complex edge weights and A03's
constant-fibre resultant coordinates.

## 8. Next

Bound the signed sixth fan moment on the union of the non-generic outer
triples.

If the bad outer triples contribute only a power-small amount, the A01 fan
large sieve supplies the missing n factor on the remaining generic fan
vectors.
