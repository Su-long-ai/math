# A03 — Transfer from resultant gcd to true cross-gap gcd

This note closes the fixed-positive-power common-gcd branch of A03 by
combining the four-factor resultant with an existing true-chord divisor
orthogonality theorem.

Keep the same marked eight-distinct scalar collision, split into two
four-root blocks with nonzero resultants

R = a_1 a_2 a_3 a_4,
R' = b_1 b_2 b_3 b_4,

where the a_i and b_j are the four genuine cross-side gaps of their
respective +--+ blocks.  Every such gap joins opposite-sign actual root
slots and is nonzero on the distinct-root branch.

## 1. A valuation allocation lemma

For any nonzero integers a_1,...,a_r and b_1,...,b_s,

gcd(|product_i a_i|, |product_j b_j|)
<= product_{i,j} gcd(|a_i|,|b_j|).                            (1)

It is enough to check one prime p.  Put alpha_i=v_p(a_i),
beta_j=v_p(b_j), A=sum_i alpha_i and B=sum_j beta_j.
The p-adic exponent on the left is min(A,B).

Assume A<=B.  Split B units of beta-valuation among the j boxes.
For each i, since alpha_i<=A<=B,

sum_j min(alpha_i,beta_j) >= alpha_i.

Summing i gives

sum_{i,j} min(alpha_i,beta_j) >= A=min(A,B).

The case B<=A is symmetric.  This proves (1).

For r=s=4, if

gcd(|R|,|R'|) >= G,                                          (2)

then some one of the sixteen actual cross-gap pairs satisfies

gcd(|a_i|,|b_j|) >= G^(1/16).                                (3)

No factorization choices are introduced: these are the four true gaps
already present in each actual block.

## 2. Existing actual mixed-gcd transfer

Section 1 of notes/true-center-quotient-primitive-denominator.md proves the
following on the extremal scalar record inputs.

Let e and e' be two designated opposite-sign actual chords using disjoint slot
positions.  Let u_0 be the genuine nonzero gap on e, and let L(e') be any
nonzero polynomial-height integer depending only on the actual ordered pair
e'.  Then for every fixed rho>0 the scalar-collision mass with

gcd(|u_0|, |L(e')|) >= M^rho                                (4)

is power-small.

The theorem is deliberately stronger than a score-gcd statement: L(e') need
not itself be a score and need not divide a score.

For A03 take L(e') to be the actual gap of e' itself.  A cross-gap from the
first four-root block and one from the second use disjoint endpoint slots.
On the eight-distinct monotone/injective record branch both are nonzero-score
gaps, so the theorem applies to every one of the sixteen choices.

Quantitatively, if T is the scalar eighth mass and the record excess is
T >= M^epsilon n^5, the cited mixed-gcd argument gives for one designated
gap pair and threshold H=M^rho

O(M^eta [ T H^(-epsilon/12) + n T^(3/4) ]).                 (5)

Both terms are power-smaller than T for fixed rho>0 after choosing eta
small enough.

## 3. Consequence for the raw resultant gcd

Fix gamma>0 and suppose

gcd(|R|,|R'|) >= M^gamma.                                   (6)

By (3), one of the sixteen actual gap pairs has common gcd at least

M^(gamma/16).                                                (7)

Apply (5) with rho=gamma/16 and sum over the sixteen slot pairs.  Therefore

boxed:
for every fixed gamma>0, the mass with
gcd(|R|,|R'|) >= M^gamma
is power-small relative to T.                                (8)

At critical density M~n^2 and T>=n^(5+delta), one may take
epsilon=delta/2 up to harmless slack.  The first term in (5) then gains a
fixed power M^(-gamma*delta/384) before epsilon/eta rescaling, and the second
has ratio at most n^(-(1+delta)/4) to T.

The exact numerical saving is not the point; what matters is that every fixed
positive gamma is available.

## 4. Relation to the elementary gcd tail

The first A03 checkpoint proved the unconditional label-only bound

C_t(G) << M^eta m_t min(m_t,M^4/G),

and globally

sum_t C_t(G) << M^eta M^4 n^4/G.

That estimate is useful near the absolute top of the gcd range but weak in the
middle.  The true-gap transfer above fills the qualitative gap: once the
actual-root provenance and scalar orthogonality are retained, every
fixed-positive-power resultant gcd is negligible.

Thus a surviving high branch may be required to satisfy, for any preassigned
small fixed gamma>0,

gcd(|R|,|R'|) < M^gamma,                                    (9)

after deleting power-small mass.

Equivalently the surviving resultant gcd is M^o(1) at the exponent-ledger
level.  This is much stronger than the earlier absolute ceiling.

## 5. Strategic consequence for A03

Three proposed arithmetic carriers are now gone:

1. high multiplicative energy / repeated quotients;
2. a low-dimensional multiplicative carrier;
3. a fixed-positive-power common gcd of two raw resultants.

Together with the already-paid reduced-cofactor branch, a genuine residual is
forced into a simultaneously:

- multiplicatively expanding,
- quotient-expanding,
- power-scale almost-coprime,
- widely separated

resultant family.

So gcd energy is no longer a plausible positive-power inverse mechanism.
The remaining A03 work is the nonzero additive diagonal problem from
a03-nondegenerate-pair-code.md, plus at most subpower gcd bookkeeping.

## 6. Next

Return to the nonzero pair code

u=C_t(h)-C_t(h'), v=X^2-X'^2, uv!=0, 36a^2 Delta=u+v.

The new almost-coprimality can be imposed simultaneously.  Test whether a
high diagonal fibre u+v=d forces a large common divisor in one of the true
four-factor expansions; if it does, (8) pays it.  Otherwise the surviving
case is an explicitly transverse additive-incidence problem and should be
passed to the A02/A04 quartic-bilinear interface rather than another gcd
iteration.
