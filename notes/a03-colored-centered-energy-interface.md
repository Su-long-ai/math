# A03 — colored centered-energy extraction and the exact modular barrier

This note integrates the A03 centered mixed-resultant energy with the current
first-prime heavy branch and with A09's popular colored two-path families.

There are two different objects below.  They must not be conflated:

1. same-exact-level record pairs carrying one common genuine first prime;
2. rich root-pair fans with a generally nonzero outer label shift.

The first is the direct A02 first-prime switching input.  The second is the
A04/A09 broad colored graph input.

Throughout, subpower factors are absorbed into M^eta and M~n^2.

## 1. Heavy prime-marked levels force a same-level same-prime pair surplus

The heavy-level dispersion theorem applies to the actual prime-marked
four-distinct family.  After its standard trimming there remains marked mass

H_mark = n^(4-o(1))

on exact scalar levels satisfying

m_t >= L_mark = n^(1+delta/2-o(1)).                         (1)

Crucially, m_t here is the marked multiplicity itself, not the full unmarked
c_t.  The marking may retain the strengthened first-prime conditions:
p is in the genuine first range p=n^(2-o(1)), p|t, the six original score
contrasts are units mod p, h,q,R and the secant determinant are units, and
the score cubic is smooth.

A nonzero scalar t has polynomial height O(M^3).  Since every first prime is
M^(1-o(1)), t has only O_P(1) prime divisors in the first range.

Partition the marked records on one t by an attached first prime.  Choose
p_t carrying the largest part and call that multiplicity m_{t,p_t}.  Then

m_{t,p_t} >= c_P m_t.                                       (2)

Therefore the number S of ordered pairs of marked records on the same exact
level and carrying the same chosen first prime obeys

S
= sum_t m_{t,p_t}^2
>> sum_t m_t^2
>= L_mark sum_t m_t
= n^(5+delta/2-o(1)).                                       (3)

Thus the current heavy branch forces a genuine same-level same-first-prime
pair surplus above the fifth scale.

A02's natural-coordinate first-prime cut shows that the branch

p_t | DeltaSigma                                             (4)

costs only M^eta n^5.  It is negligible relative to (3).  Hence almost all
of the surplus may also be required to satisfy

p_t does not divide DeltaSigma.                              (5)

## 2. The surplus necessarily uses polynomially many real first primes

For a fixed retained first prime p, the p-core has injective P-values.
Every marked record with p|t is therefore an additive quadruple in the
n-element set P(A'_p) subset F_p.  Trivially,

# {p-clean four-root records with p|t} <= n^3.                (6)

The repository's pointwise scalar bound gives

max_t c_t <= M^eta n^2.                                     (7)

Consequently the same-level pair mass carried by one first prime is at most

S_p
= sum_t m_{t,p}^2
<= (max_t c_t) sum_t m_{t,p}
<= M^eta n^5.                                                (8)

Combining (3) and (8),

boxed:
the selected same-level pair surplus occupies at least
n^(delta/2-o(1)) distinct genuine first primes.               (9)

This is a real many-prime conclusion.  It is weaker than uniform mass on all
n^(2-o(1)) primes in the dyadic interval, but it rules out concentration on
a subpower prime menu.

## 3. Exact centered W support on the same-level colored surplus

A03 checkpoint 4 proves that for same-level cross-switches every exact
centered mixed value W has fibre

N_same(W) <= M^eta n^4,                                     (10)

including W=0.

Restricting to the colored surplus only decreases every fibre.  Thus (3)
and (10) give

boxed:
# {exact centered W on the same-level same-prime surplus}
>= n^(1+delta/2-o(1)).                                       (11)

If N_{p,W} denotes the selected colored multiplicity, then also

sum_{p,W} N_{p,W}^2
<= sum_W (sum_p N_{p,W})^2
<< M^eta n^4 S.                                              (12)

Hence the joint exact code (p,W) satisfies the same support lower

# {(p,W)} >> M^(-eta) S/n^4
= n^(1+delta/2-o(1)).                                       (13)

The two independent conclusions are therefore:

- prime support at least n^(delta/2-o(1));
- centered exact support at least n^(1+delta/2-o(1)).

What is not yet forced is a product lower for the joint support; the mass may
correlate the prime and centered coordinates.

## 4. Why generic first-prime secants do not already collapse W mod p

The strengthened first-prime theorem gives each individual record a generic
secant on a smooth score cubic.  Its slope is local to that record.  It is
not a common ratio shared by two records on one exact scalar level.

Therefore the first-prime mark does not imply

W == 0 mod p

or membership of W mod p in any bounded residue menu.

This is consistent with A08's generic first-prime obstruction: all current
local secant conditions can coexist with cleaned separated resultants.
Thus exact W dispersion alone cannot be converted into a contradiction by
pretending that p is the denominator/resultant label.

The missing statement is genuinely cross-prime or signed:
one must control the correlation between the real first prime p and the broad
centered label W.

## 5. Rich-fan centered energy is near-minimal

Now switch to A04/A09's popular outer-pair fans.

Let (U_0,U_1) be a popular nonresonant outer pair-pair, and put

P_U = N(U_0) intersect N(U_1),
k_U = |P_U| = n^(2-o(1)).                                   (14)

For an inner pair V=(y,z), define

Theta(V)=3a(y^2+z^2)+2b(y+z).                                (15)

On the rectangle determined by V_0,V_1 in P_U, A03's centered label is

W_square
= xi_U zeta
= -xi_U [Theta(V_1)-Theta(V_0)],                             (16)

where

xi_U
= 3a Delta q_U + 2b Delta h_U
!= 0                                                         (17)

on the nonresonant A09 family.

Checkpoint 4 already proves the uniform pair-potential difference bound

# {(V_0,V_1) in A^2 x A^2:
   Theta(V_1)-Theta(V_0)=lambda}
<< M^eta n^2                                                (18)

for every exact integer lambda.

Since xi_U is fixed and nonzero, every exact W fibre inside one fan obeys

boxed:
r_U(W) << M^eta n^2.                                        (19)

The fan has k_U^2=n^(4-o(1)) ordered rectangles.  Hence

boxed:
# {W attained inside one popular nonresonant fan}
>= n^(2-o(1)),                                               (20)

and

boxed:
sum_W r_U(W)^2 << M^eta n^2 k_U^2
= n^(6+o(1)).                                                (21)

This is the near-minimal fan energy scale.

In particular W=0 contributes only n^(2+o(1)) rectangles in one fan and is
negligible relative to n^(4-o(1)).

## 6. Jing--Wu shift dispersion plus A03 fan energy gives an n^5 joint code

A09's Jing--Wu checkpoint lets us trim the n^(4-o(1)) popular nonresonant
outer pair-pairs so that, for every fixed rho>0,

- every retained outer shift
  sigma=(Delta t,Delta h,Delta q)
  is represented by at most n^(1+rho) popular outer pair-pairs;
- n^(4-o(1)) popular outer pair-pairs remain;
- each still has n^(2-o(1)) common neighbors.

Therefore the retained family contains

n^(8-o(1))                                                   (22)

ordered genuine marked rectangles.

Let C(sigma,W) count these rectangles by outer shift and exact centered
mixed label.  By (19),

C(sigma,W)
<= n^(1+rho) * M^eta n^2
= n^(3+rho+o(1)).                                            (23)

Combining (22) and (23),

# {(sigma,W)}
>= n^(5-rho-o(1)).                                           (24)

Letting the harmless rho tend to zero in the standard exponent-ledger sense,

boxed:
the popular nonresonant rectangle family occupies
n^(5-o(1))
distinct exact codes
(Delta t,Delta h,Delta q,W_square).                          (25)

Moreover

sum_{sigma,W} C(sigma,W)^2
<= (max C) sum C
<= n^(11+o(1)),                                              (26)

which is again the natural near-minimal energy scale for n^8 mass spread
over n^5 code points.

This is stronger than either ingredient separately:

- A09 shift support alone: n^(3-o(1));
- A03 centered support inside one fan: n^(2-o(1));
- combined joint code: n^(5-o(1)).

## 7. What remains after the joint-code theorem

The resultant-energy workstream has now forced two different many-coordinate
dispersions:

### Same-level first-prime object
pair mass n^(5+delta/2-o(1)) with
- at least n^(delta/2-o(1)) real first primes;
- at least n^(1+delta/2-o(1)) exact centered W values;
- p does not divide DeltaSigma after a fifth-scale deletion.

### Broad rich-fan object
rectangle mass n^(8-o(1)) with
- n^(3-o(1)) nonresonant outer shifts;
- n^(2-o(1)) centered values per fan;
- n^(5-o(1)) joint (shift,W) codes.

Neither theorem supplies a divisibility relation p|W or p|Delta_square R.
That is exactly the denominator/modulus-transfer obstruction already
identified independently by A04 and A09.

Thus the strongest surviving A03 successor is no longer another raw energy
estimate.  It is a weighted cross-prime incidence theorem coupling the real
first-prime coordinate to one of these near-minimal exact codes.

A theorem that only controls one fixed shift, one fixed resultant, one fixed
W, or a subpower menu cannot close the residual.
