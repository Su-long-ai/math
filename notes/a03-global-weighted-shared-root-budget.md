# A03 — global weighted shared-root budget and the exact one-factor deficit

Status: PROVED.

The normalized A01 target is

sum_{p,t} W_p(t)^2 << n^(1+o(1)).

Checkpoint 14 shows that a large exact cell forces weighted cross-row
shared-root mass of size W_p(t)^2/n.

This note computes the GLOBAL available shared-root budget exactly:

- for one first prime p, the total same-t shared-root energy is O(1/n);
- over all n^(2-o(1)) first primes it is O(n^(1+o(1))).

Combining this upper bound with the checkpoint-14 lower bound gives only

sum_{p,t}W_p(t)^2 << n^(2+o(1)).

Thus plain shared-root counting is EXACTLY one factor n too weak for the
normalized target.  There is no hidden larger exponent loss.

That missing factor is precisely the one supplied by A01's rich-fan
prime-color large sieve if the weighted cell energy can be transferred to
the fan before absolute values.

## 1. True row-normalized atom upper

Fix a good first prime p.

In score row g, let N_g be the number of actual oriented row chords.

Every retained conditional four-root record built from two row-g chords has
positive atom weight at most

1/(n^2 N_g).                                      (1)

Heavy deletion and admissibility restrictions only decrease this weight.

## 2. One root carries O(1/n) total mass for one prime

Fix one physical root r.

Inside one score row g, root-score injectivity implies that r is incident to
at most two oriented row chords:

- at most one chord (r,y) with score residue g;
- at most one chord (x,r) with score residue g.

Fix one such incident chord e.

As the partner chord ranges over the row, there are at most N_g ordered
partners.  Therefore the TOTAL conditional mass of all records in row g
containing e is at most

N_g * 1/(n^2 N_g)
=
1/n^2.                                           (2)

The two possible incident orientations give at most 2/n^2 in row g.

As the other root varies, r can be incident to at most O(n) nonempty score
rows.

Consequently

boxed:
sum_t d_{p,t}(r)
<=
C/n,                                              (3)

where d_{p,t}(r) is the total positive p-marked weight of exact-t records
containing r.

No binary-score estimate is needed for (3).

## 3. Same-t shared-root energy for one prime

By positivity,

sum_t d_{p,t}(r)^2
<=
(
 sum_t d_{p,t}(r)
)^2
<=
C^2/n^2.                                         (4)

Sum over the n physical roots:

boxed:
S_p
:=
sum_t sum_r d_{p,t}(r)^2
<=
C/n.                                              (5)

The quantity S_p counts ordered weighted pairs of exact-t records sharing a
root, with bounded multiplicity if a pair shares more than one root.

Restricting to cross-row pairs only decreases it.

## 4. Global shared-root budget over first primes

The usable first-prime family has at most n^(2+o(1)) members.

Therefore

boxed:
S_shared
:=
sum_p S_p
<=
n^(1+o(1)).                                       (6)

This is the exact global weighted budget available to any argument using
only same-t shared-root incidence.

## 5. Compare with the forced shared-root lower bound

Checkpoint 14 gives, for one cell,

M_shared(p,t)
>=
2W_p(t)^2/n
-
O(D W_p(t)/n^2),                                  (7)

where D=n^o(1) is the binary exact-score multiplicity.

Rearrange:

W_p(t)^2
<=
(n/2) M_shared(p,t)
+
O(D W_p(t)/n).                                    (8)

Summing p,t and using (6),

sum_{p,t}W_p(t)^2
<=
n/2 * n^(1+o(1))
+
O(
 D/n * sum_p d_p
).

Since d_p<=1 and there are at most n^(2+o(1)) primes,

boxed:
sum_{p,t}W_p(t)^2
<=
n^(2+o(1)).                                       (9)

The correction term is only n^(1+o(1)).

## 6. Exact deficit relative to the A01 target

A01's normalized lower/target pair is

lower:
sum W_p(t)^2 >= n^(1+delta/2-o(1)),

desired upper:
sum W_p(t)^2 <= n^(1+o(1)).

Plain shared-root incidence gives only n^(2+o(1)).

Thus it misses by

boxed:
one factor n.                                     (10)

This is much sharper than the earlier unnormalized m^2/n counting picture.

## 7. Why the rich-fan theorem is correctly scaled

A01's one-anchor rich-fan color inequality is

sum_p
|
 sum_{V:p_i(V)=p} b_V
|^2
<=
n^(1+o(1))
sum_V |b_V|^2.

The coherent fan bound would cost n^(2-o(1)).

Therefore the fan theorem gains exactly ONE factor n in squared norm.

This matches (10) perfectly.

So the shared-root route is now quantitatively complete except for one
transfer:

> convert the weighted same-(p,t) cell energy into a rich-fan colored l2
> quantity before absolute values.

No stronger shared-root count is required, and no weaker fan gain can close
the endpoint.

## 8. Next

Use the pre-localized/colored fan machinery of checkpoints 18--22 to make
the single missing n gain act on the global budget (6), rather than trying
to improve the incidence bound itself.

Equivalently, prove a normalized fan-transfer inequality

sum_{p,t} W_p(t)^2
<=
n^(1+o(1))
times the correctly normalized rich-fan colored l2 energy.

The latter is already controlled by A01.
