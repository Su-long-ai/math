# A03 — pairwise separated pinned-resultant core inside the fixed-chord fan

Status: **PROVED.**

Continue from A03 checkpoint 34.

Fix one central chord c_* and a pinned multi-carry fan with L distinct exact
carries.  For one chosen central partner chord c_i on each carry define the
normalized pinned resultant

rho_i
=
R(c_*,c_i)/(x_*-y_*).

Checkpoint 34 proves

- every fixed rho has M^{o(1)} partner-chord / carry lifts;
- the rho-support has size L M^{-o(1)}.

The elementary off-diagonal resultant cleanups can therefore be rerun at the
scale of this fan itself.

For any threshold K, the graph of pairs with either

|rho_i-rho_j| <= K

or

min(|rho_i|,|rho_j|)/gcd(|rho_i|,|rho_j|) <= K

has degree at most K M^{o(1)} after passing to one representative per exact
rho.  Consequently the fan contains a subset of size

L/(K M^{o(1)})

on which BOTH bad relations are absent pairwise.

Taking K=L^{1/2} gives a pairwise strongly separated core of size
L^{1/2-o(1)}.

## 1. First make the pinned resultants exact-distinct

By checkpoint 34, one exact rho value occurs on at most M^{o(1)} carries.

Choose one carry for each attained rho.  This leaves a set I with

|I| >= L M^{-o(1)}                                  (1)

and all rho_i, i in I, distinct.

## 2. Small exact differences have only K local neighbors

Fix i in I.

The condition

|rho_i-rho_j| <= K

places rho_j in the prescribed integer set

{rho_i-K,...,rho_i+K},

which contains at most 2K+1 exact values.

Since the rho_j are distinct,

# {j: |rho_i-rho_j|<=K}
<= 2K+1.                                             (2)

More generally any prescribed set of K exact difference values gives only
K neighbors.

## 3. Small reduced ratio also has only divisor-many times K neighbors

Suppose

min(|rho_i|,|rho_j|)/gcd(|rho_i|,|rho_j|) <= K.

Orient the pair at cost at most two so that

|rho_j|/gcd(|rho_i|,|rho_j|) <= K.

Write

g=gcd(|rho_i|,|rho_j|),
|rho_j|=g d,

with

g | |rho_i|,
1<=d<=K.

For fixed rho_i there are at most

2 K tau(|rho_i|)

signed possibilities for rho_j.  Since rho_i has polynomial height,

tau(|rho_i|)=M^{o(1)}.

Hence

# {j:
 min(|rho_i|,|rho_j|)/gcd(|rho_i|,|rho_j|)<=K}
<=
K M^{o(1)}.                                         (3)

## 4. Greedy pairwise separation

Put an edge between i,j whenever either (2) or (3) fails the desired
separation.

The maximum degree is

K M^{o(1)}.

A greedy independent set J therefore has

|J|
>=
|I|/(K M^{o(1)})
>=
L/(K M^{o(1)}).                                    (4)

For every distinct i,j in J,

|rho_i-rho_j| > K,                                 (5)

and

min(|rho_i|,|rho_j|)
/gcd(|rho_i|,|rho_j|)
> K.                                                (6)

Because the raw central resultants are

R_i=(x_*-y_*) rho_i,

the reduced-ratio condition (6) is unchanged for the raw R_i.

## 5. Square-root choice

Take

K=L^{1/2}.

Then

\[
\boxed{
|J|
\ge
L^{1/2-o(1)}.
}
\tag{7}
\]

Every two central records in J satisfy simultaneously

\[
\boxed{
|\rho_i-\rho_j|
>
L^{1/2-o(1)}
}
\tag{8}
\]

and

\[
\boxed{
\frac{\min(|\rho_i|,|\rho_j|)}
{\gcd(|\rho_i|,|\rho_j|)}
>
L^{1/2-o(1)}.
}
\tag{9}
\]

For A05's pinned fan

L >= n^{delta/2-o(1)},

this gives

\[
\boxed{
|J|
\ge
n^{delta/4-o(1)},
}
\tag{10}
\]

with pairwise resultant difference and reduced-ratio thresholds

\[
n^{delta/4-o(1)}.
\]

## 6. Interface with A05's two-dimensional fan

A05's stronger pinned carry-by-row theorem provides

- at least n^{delta/2-o(1)} high-degree carries;
- at least n^{delta/4-o(1)} partner score rows for every retained carry.

After the present square-root thinning of the central carry set, one may
retain

\[
n^{delta/4-o(1)}
\times
n^{delta/4-o(1)}
\]

carry-by-partner-row positions, while the CENTRAL records on different
horizontal fibres have pairwise strongly separated and arithmetically
incommensurate pinned resultants.

Thus any future cross-carry collapse of a comparison resultant label must be
created on the RIGHT witness side; it cannot come from two central
resultants being close, equal, or sharing a large relative gcd.

## 7. Next

Use this square pinned array as the input to A05's cross-carry reuse
dichotomy.

For a comparison label such as

Delta_{t,h}=R(s_{t,h})-R(r_t)

or a reduced resultant quotient, extensive repetition across two different
carries now forces the right-side resultants to track a pairwise separated
central set.

The next A03 task is to count that tracking relation under actual-root
provenance; if it has subpower cross-carry codegree, the pinned array becomes
globally rainbow in one resultant comparison coordinate.
