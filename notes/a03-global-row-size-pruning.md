# A03 — global dyadic row-size pruning from the scalar eighth bound

Status: **PROVED.**

This note sharpens the final row-coupled obstruction after A01's
orthogonal-projection normal form and A03 checkpoint 25.

Fix one good first prime p.  For the physical chord set put

omega(c)=P(x)-P(y),

R_g={c: omega(c)=g mod p},

N_g=|R_g|,

and for nonzero exact carry t define

C_g(t)
=
#{(c,c') in R_g^2: omega(c)-omega(c')=t}.

The normalized conditional mass is

W_p(t)
=
n^(-2) sum_g C_g(t)/N_g.

A01 already proved that rows with N_g near n are harmless.  The point here
is stronger: once all first primes are summed together, the entire sector
N_g>=H has a global H^(-2) gain coming directly from the original scalar
eighth moment.

## 1. A pointwise domination by the full scalar level

Let

C(t)
=
#{(c,c'): omega(c)-omega(c')=t}

be the unrestricted four-root +--+ multiplicity at exact level t.

For H>=1 define

W_{p,>=H}(t)
=
n^(-2)
sum_{g:N_g>=H}
C_g(t)/N_g.

Since 1/N_g<=1/H,

W_{p,>=H}(t)
<=
C(t)/(n^2 H).                                      (1)

Also C_g(t) can be nonzero only when the two exact chord scores are congruent
modulo p, hence

p | t.                                             (2)

Therefore

W_{p,>=H}(t)=0 unless p|t.                         (3)

## 2. Sum over the whole first-prime band

Square (1), sum over all good first primes and all nonzero exact t:

sum_p sum_{t!=0} W_{p,>=H}(t)^2
<=
1/(n^4 H^2)
sum_{t!=0} C(t)^2
#{p in first-prime band: p|t}.                    (4)

Every attained t has polynomial height in M.  Hence the number of
first-range prime divisors of one nonzero t is M^o(1).  In the critical
p~M band it is in fact O(1), but the divisor bound is enough.

Thus

sum_p sum_{t!=0} W_{p,>=H}(t)^2
<<
M^eta/(n^4 H^2)
sum_t C(t)^2.                                     (5)

The final sum is exactly the scalar eighth collision count, up to the
harmless role/distinct-root restrictions.  The existing general cubic
eighth estimate gives

sum_t C(t)^2
<<
M^(1+eta) n^4.                                    (6)

Consequently

boxed:
sum_p sum_{t!=0} W_{p,>=H}(t)^2
<<
M^(1+eta)/H^2.                                    (7)

At critical height M=n^(2+o(1)),

boxed:
sum_p sum_{t!=0} W_{p,>=H}(t)^2
<<
n^(2+o(1))/H^2.                                   (8)

This is a global all-prime estimate.  It uses no row-sheaf monodromy,
no large sieve, and no positivity loss beyond the initial restriction to
large rows.

## 3. Consequence for the current counterexample lower bound

The integrated A01/A02 lower bound at fixed ratio is

sum_{p,t} W_p(t)^2
>=
n^(1+delta/2-o(1)).                               (9)

Choose any fixed epsilon>0 and set

H
=
n^(1/2-delta/4+epsilon).                          (10)

Then (8) gives

sum_{p,t} W_{p,>=H}(t)^2
<=
n^(1+delta/2-2epsilon+o(1)),                       (11)

which is power-smaller than (9).

Therefore after deleting a power-small portion of the normalized colored
energy, every remaining active score row may be required to satisfy

boxed:
2 <= N_g
<=
n^(1/2-delta/4+o(1)).                              (12)

The lower bound N_g>=2 is automatic for a nonzero carry.

Equivalently, since p=n^(2-o(1)), the surviving physical row support is only

N_g
<=
p^(1/4-delta/8+o(1)).                              (13)

This is much stronger than the previous pruning
N_g<n^(1-o(1)).

## 4. Why this matters for checkpoint 25

Checkpoint 25 showed that the natural complete row sheaf is induced/monomial,
so generic bountiful/gallant bilinear trace theorems do not attach.

The remaining family-large-sieve problem is now substantially sparser:

- the cover is still degree three;
- branch divisors are pairwise distinct;
- but every physical row coefficient support is at most
  p^(1/4-delta/8+o(1)), not p^(1/2).

Thus any future induced-family theorem only needs to treat very sparse
physical row restrictions.

Internally, a bad exact (p,t) cell supported only on rows (12) must use many
distinct row colors.  Combined with A01's row-distinct cycle extraction,
this turns the remaining obstruction into a genuinely many-row phenomenon;
it cannot hide in a few moderately large rows.

## 5. Stronger parameterized form

Without invoking the general upper (6), (5) gives the exact conditional
inequality

boxed:
sum_p sum_{t!=0} W_{p,>=H}(t)^2
<<
M^eta T(P,A)/(n^4 H^2),                            (14)

where T(P,A)=sum_t C(t)^2 is the actual scalar eighth mass.

This form should be used if a later argument localizes to an excess band with
a sharper upper than M^(1+eta)n^4.

## 6. Next

Do not spend more effort on large or medium score rows.

Continue only on the sparse-row regime (12).  The two highest-value
successors are:

1. combine N_g<=p^(1/4-delta/8+o(1)) with the mutual-Sidon derivative-
   potential theorem to prove a direct large sieve for the induced/monomial
   row family with arbitrary common physical coefficients; or

2. combine the same sparse-row cap with A01's row-distinct long cycles and
   derive a nonredundant cycle eliminant from the smooth-secant / centered
   resultant identities.

Any route that again loses a factor comparable to N_g before using (12) is
too weak.
