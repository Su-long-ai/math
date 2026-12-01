# A03 — heavy exact levels force cross-row shared roots and transfer row color to a true score difference

Status: PROVED.

This note supplies the quantitative shared-root input that survives the
critical harmonic-row obstruction.

Work on one cleaned first-prime core.  Let p be the assigned prime and let

R_g = {(x,y) in A^2 : P(x)-P(y)=g mod p}

be the genuine oriented score row.  Root P-values are injective modulo p.

For one exact nonzero scalar translation t in p Z, let C_g(t) be the number
of four-root records formed from two row-g chords whose exact score
difference is t, and put

m_{p,t}=sum_g C_g(t).

Let D=M^eta denote the standard uniform binary exact-score fibre bound:
for every nonzero integer s, the number of ordered pairs (x,y) in A^2 with

P(x)-P(y)=s

is at most D after epsilon reassignment.

## 1. A root has bounded degree inside one score row

Because P(A) is injective modulo p, for fixed g and a fixed root x there is
at most one y with

P(x)-P(y)=g mod p,

and at most one z with

P(z)-P(x)=g mod p.

Thus every physical root is incident to at most two oriented chords in R_g.

Now fix one exact chord e in row g, of integer score s_e.

If e is the first chord of a t-record, its partner has exact score s_e-t.
There are at most D such partner chords.

If e is the second chord, its partner has exact score s_e+t, again with at
most D lifts.

Therefore one row-g chord belongs to at most 2D exact t-records, and one root
belongs to at most

boxed:
d_{x,g} <= 4D                                      (1)

records in row g.

## 2. A superlinear level forces many cross-row shared-root pairs

Let d_x be the number of all selected (p,t)-records containing root x.
Every retained record is four-distinct, so

sum_x d_x = 4 m_{p,t}.                             (2)

The number of shared-root incidences between unordered record pairs is

sum_x binom(d_x,2).

By Cauchy,

sum_x binom(d_x,2)
>= 8 m_{p,t}^2/n - 2m_{p,t}.                       (3)

The same-row shared-root incidences are, using (1),

sum_g sum_x binom(d_{x,g},2)
<= 8D m_{p,t}.                                     (4)

Subtracting gives at least

8m_{p,t}^2/n - O(Dm_{p,t})                         (5)

cross-row shared-root incidences.

Two four-root records share at most four roots, so the number of distinct
cross-row record pairs sharing at least one root is

boxed:
>= 2m_{p,t}^2/n - O(Dm_{p,t}).                     (6)

Hence whenever

m_{p,t} >> Dn,

a positive proportion on the m^2/n scale is forced to share a root across
two different score rows.

## 3. Apply to the selected-prime heavy-level reservoir

A03 checkpoint 5 assigns one genuine first prime p_t to every retained heavy
scalar level and gives

sum_t m_{t,p_t}^2
>= n^(5+delta/2-o(1)),                              (7)

while

sum_t m_{t,p_t} <= n^(4+o(1)).                      (8)

Summing (6) over the retained levels and using D=n^o(1),

boxed:
# cross-row shared-root pairs
>= n^(4+delta/2-o(1)).                              (9)

Thus the same-level same-prime surplus cannot be realized by essentially
private row records.  Quantitative root reuse is forced.

There are only sixteen ordered choices for the slot occupied by the shared
root in the two records, so one fixed slot-orientation pattern still carries
the same scale up to an absolute constant.

## 4. Shared root converts signed row-color difference to a true chord score

Take two records in different rows g and h sharing a root r.

Look at the unique row chord in each record containing r.  Let a and b be
the other endpoints.

Define epsilon=+1 if r is the first endpoint of the oriented row-g chord and
epsilon=-1 if r is the second endpoint.  Define eta analogously for the
row-h chord.

Then, exactly over the integers,

epsilon S_g = P(r)-P(a),
eta S_h     = P(r)-P(b),

where S_g,S_h are the exact integer scores of those two physical chords.

Subtracting,

boxed:
epsilon S_g - eta S_h = P(b)-P(a).                 (10)

Reducing modulo p gives

boxed:
epsilon g - eta h = P(b)-P(a) mod p.               (11)

Thus every cross-row shared-root pair transfers a signed row-color
difference to the score of one genuine chord between the two nonshared
endpoints.

If the shared root has opposite orientation in the two records, one row is
reversed.  This is compatible with A01's exact symmetry

L_{-g}(gamma,r,s)=e_p(gamma g)L_g(gamma,s,r),

so both orientation cases can be represented as a difference-type phase
after the standard row reversal.

## 5. Exact lift multiplicity of the transferred color difference

Fix one slot-orientation pattern, one exact scalar level t, and one nonzero
integer

D0=P(b)-P(a).

The binary score theorem gives only M^eta possibilities for the ordered
endpoint pair (a,b).

Choose the shared root r in n ways.

Once the chord (r,a) in the first record is known, the exact level t fixes
the exact score of its partner chord, which has only M^eta lifts.
The second record is completed in the same way.

Therefore a fixed exact pair

(t,D0)

has at most

boxed:
M^eta n                                           (12)

cross-row shared-root record-pair lifts, after absorbing the bounded slot
patterns and the three binary-score losses into eta.

Combining (9) and (12), the selected-prime shared-root reservoir realizes at
least

boxed:
n^(3+delta/2-o(1))                                (13)

distinct exact lifted color-difference codes

(t,D0).

Moreover p_t divides t and

epsilon g-eta h = D0 mod p_t,

so (13) is an explicit coupling between:

- the genuine assigned prime;
- the exact scalar level;
- the cross-row color difference;
- a true physical root-score difference.

## 6. Impact

This is the missing quantitative distinction between the critical high
branch and the private-row countermodels.

The critical harmonic obstruction has only sublinear many special records
and can keep them essentially private.

A genuine superlinear heavy level cannot: it forces m^2/n cross-row
shared-root pairs, and on those pairs the abstract row phase is literally a
physical chord phase.

Therefore the next signed A01/A03 step should not sum arbitrary row pairs.
It should first extract this shared-root reservoir and replace the
cross-row character

e_p(gamma(g-h))

by the corresponding true endpoint phase

e_p(gamma(P(b)-P(a)))

after the orientation split.

That phase is eligible for the existing true-root additive-large-sieve /
score-difference machinery.

## 7. Next target

Apply one-prime additive large-sieve control to the transferred exact
difference D0 on the n^(4+delta/2-o(1)) shared-root reservoir.

The first concrete question is whether the row-normalized weights survive
the shared-root extraction with only n^o(1) loss.  If yes, this converts the
remaining coherent cross-row term into an already physical two-root
operator instead of an abstract color operator.
