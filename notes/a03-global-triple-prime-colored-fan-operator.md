# A03 — global triple-prime colored fan operator

Status: PROVED.

Checkpoint 20 shows that the uncolored fan Gram is intrinsically coherent.
This note proves the correct colored replacement.

Fix one ordered triple of pairwise-distinct genuine first primes

pi=(p_0,p_1,p_2)

from the retained first-prime range.

Consider the bipartite incidence matrix between:

- ordered outer pair triples bold U=(U_0,U_1,U_2);
- physical inner pair vertices V;

where an incidence is allowed exactly when every edge (U_i,V) carries the
prescribed prime p_i.

Then:

- every outer-triple column has only M^o(1) inner vertices;
- every inner-vertex row has only n^(3+o(1)) outer triples.

Therefore the incidence operator has l2 norm at most

n^(3/2+o(1)),

and its outer-triple Gram has norm at most

n^(3+o(1)).

The same bound holds for arbitrary complex edge-product coefficients of
modulus at most one, and tensorizes freely with the achieved-resultant
coordinate.

This is the global cross-fan large sieve missing from the uncolored Gram
route.

## 1. Define the fixed-prime-triple incidence

Write pair score

T(U)=P(x)+P(w)

for U=(x,w).

For fixed pi=(p_0,p_1,p_2), let

I_pi(bold U,V)=1

when all three retained marked edges satisfy

p_i | T(U_i)-T(V),  i=0,1,2,                     (1)

together with the standard first-prime root-injectivity cleanup.

We may restrict to the generic rich-fan outer triples, but the degree
bounds below do not require richness.

## 2. Column degree: CRT leaves only subpower many inner pairs

Fix bold U.

The three congruences (1) give

T(V)=T(U_i) mod p_i,  i=0,1,2.                   (2)

Because the p_i are pairwise distinct, CRT determines T(V) modulo

q=p_0p_1p_2.

In the fixed-ratio first-prime range,

q=M^(3-o(1)).                                      (3)

The exact pair score T(V) has height O_P(M^3). Hence one CRT class contains
only

M^o(1)

possible exact integer values of T(V).

For every fixed nonzero/positive pair-score value C, the exact cubic
two-sum fibre

# {V in A^2:T(V)=C}

is M^o(1).

Therefore

boxed:
sup_boldU
sum_V I_pi(boldU,V)
<=
M^o(1).                                           (4)

This is the A01 prime-triple fibre theorem viewed as a column-degree bound.

## 3. Row degree: one prescribed prime leaves at most n outer pairs

Fix V and one coordinate prime p_i.

The condition

T(U_i)=T(V) mod p_i                              (5)

is

P(x)+P(w)=C mod p_i.

On the first-prime injective root core, choose x in A.  Then P(w) modulo
p_i is fixed, and there is at most one physical root w in the cleaned set
with that residue value.

Thus

# {U_i:(5)} <= n.                                 (6)

Before the final injective cleanup the same exponent is n^(1+o(1)).

The three outer coordinates are independent choices once V and pi are
fixed, so

boxed:
sup_V
sum_boldU I_pi(boldU,V)
<=
n^(3+o(1)).                                       (7)

## 4. Schur bound

Let T_pi be ANY complex matrix supported on I_pi and satisfying

|T_pi(V,boldU)| <= 1.                             (8)

By the rectangular Schur test,

||T_pi||_op
<=
sqrt(
  max_boldU sum_V |T_pi(V,boldU)|
  *
  max_V sum_boldU |T_pi(V,boldU)|
).

Using (4) and (7),

boxed:
||T_pi||_op
<=
n^(3/2+o(1)).                                     (9)

Consequently the colored outer-fan Gram satisfies

boxed:
||T_pi^* T_pi||_op
<=
n^(3+o(1)).                                       (10)

This includes the actual fan component

T_pi(V,boldU)
=
product_{i=0}^2
[n^2 c_{p_i,U_iV}(alpha)],                        (11)

since every scaled first-prime edge atom has modulus at most one.

## 5. Direct sum over all prime triples

The prime triple is an orthogonal color coordinate.  Put

T = direct_sum_pi T_pi.

Then

boxed:
||T||_op
=
sup_pi ||T_pi||_op
<=
n^(3/2+o(1)).                                     (12)

and

boxed:
||T^*T||_op
<=
n^(3+o(1)).                                       (13)

There is NO factor equal to the number n^(6-o(1)) of possible prime triples.

This is precisely why the prime color has to be retained before Gram
formation.

## 6. Resultant coordinate may be retained for free

On a generic rich fan, A03 checkpoint 15 gives the absolute-six exact code

V -> (D_01(V),D_02(V)).

More generally, by checkpoint 17 any scalar l2 operator tensorizes to a
Hilbert-valued coefficient space with the same norm.

Therefore (9)-(13) remain valid when each matrix entry carries an
l2-valued achieved-resultant coordinate.

No new vector-valued large sieve is required.

## 7. Comparison with the uncolored Gram

If the prime coordinate is forgotten, a fixed inner V can be adjacent to
all n^(6) outer triples in a dense model, and checkpoint 20 shows the fan
Gram can be rank one.

After fixing pi, the row degree drops to n^(3+o(1)) while the column degree
is subpower.

Thus the triple first-prime color removes three full powers of n from the
coherent outer-fan multiplicity.

This is a genuine global cross-fan statement, stronger than the
single-fan near-isometry.

## 8. Exact remaining bridge

The current same-prime collision inverse is naturally an l2 statement in
ONE prime color:

sum_p |F_p|^2

or its exact-t refinement.

To use (12), one must amplify that l2 quantity to a shared-inner third
moment in which the same ordered prime triple

(p_0,p_1,p_2)

appears on the two sides of the Gram.

That is the correct colored analogue of checkpoint 18's sixth fan
amplification.

Once that amplification is written with the genuine conditional weights,
(12) supplies the global cross-fan control.

## 9. Next

Start from the one-prime l2 mass

Q(alpha)=sum_p |F_p(alpha)|^2

on the common high set.

Use Cauchy over the inner-pair vertex followed by the cubic power to obtain

sum_V
(
 sum_p |f_p(V,alpha)|^2
)^3,

whose expansion has exactly the coordinatewise same prime triple on the two
sides.

Track the n,p normalization and compare the resulting lower bound with the
operator bound (12).
