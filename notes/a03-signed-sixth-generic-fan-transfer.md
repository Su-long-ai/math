# A03 — geometric bad fans are negligible in the true pre-localized signed sixth moment

Status: PROVED.

This closes the geometric part of the pre-localized signed fan transfer from
checkpoint 18.

The key point is that the one-prime heavy-mass inverse supplies the exact
normalization needed there:

- on one common high-frequency set E', n^(2-o(1)) good first primes have
  a real conditional test V_p(alpha) >= n^(-o(1));
- every conditional Fourier atom has positive base weight <= n^-2;
- one nonzero exact scalar edge has only O(1) first-prime labels in the
  fixed-ratio interval.

After scaling by n^2 and summing the good primes, the actual complex
pre-localized edge matrix has subpower atoms but total signed mass n^(4-o(1)).

Its sixth shared-inner amplification is therefore n^(14-o(1)), whereas all
outer-triple geometric degeneracies contribute at most n^(12+o(1)).
Thus a power-scale signed sixth moment remains on the generic outer triples
where the prime-triple and two-resultant fan codes are available.

The remaining obstruction is no longer extraction away from bad geometry.
It is cross-fan Gram coherence among the generic fan vectors.

## 1. The actual pre-localized complex edge matrix

Fix alpha in the common high set E' from the one-prime squared-norm heavy
inverse and work in one fixed-ratio band.

For every good first prime p, the retained real test has a Fourier expansion

V_p(alpha)
=
sum_e c_{p,e} exp(2 pi i alpha t(e)),              (1)

over genuine four-distinct pair-vertex edges e=(U,V).

The heavy inverse gives

V_p(alpha) >= n^(-o(1))                            (2)

simultaneously on E' for

#P_good = n^(2-o(1))                               (3)

primes, and

|c_{p,e}| <= lambda_{p,e} <= n^-2.                 (4)

Every p contributing to one nonzero exact edge divides the nonzero integer
t(e), of polynomial height M^3.  In the fixed-ratio first-prime interval
there are only O(1) such p.

Define the scaled pre-localized edge coefficient

c_e(alpha)
=
n^2
sum_{p in P_good}
c_{p,e} exp(2 pi i alpha t(e)).                    (5)

Then

boxed:
|c_e(alpha)| <= n^o(1).                            (6)

Also, summing (2) over the good primes,

S(alpha)
:=
sum_e c_e(alpha)
=
n^2 sum_p V_p(alpha),

so

boxed:
|S(alpha)| >= n^(4-o(1)).                          (7)

No positive replacement of the complex coefficients has been made.

## 2. Sixth shared-inner amplification

There are at most

N=n^2

inner pair vertices.

Put

f(V)=sum_U c_{UV}.

Then

S=sum_V f(V).

By Holder,

|S|^6
<=
N^5 sum_V |f(V)|^6.

Using (7),

boxed:
M_6
:=
sum_V |f(V)|^6
>=
n^(14-o(1)).                                       (8)

For an ordered outer triple bold U=(U_0,U_1,U_2), define the actual complex
fan vector

b_boldU(V)
=
c_{U_0V} c_{U_1V} c_{U_2V}.                       (9)

Then exactly

f(V)^3
=
sum_boldU b_boldU(V),

hence

boxed:
M_6
=
||
 sum_boldU b_boldU
||_2^2.                                            (10)

This is the signed fan Gram moment from checkpoint 18 with the genuine
conditional coefficients.

## 3. Any B outer triples contribute at most B^2 n^(2+o(1))

By (6), for every outer triple

||b_boldU||_2^2
=
sum_V
|c_{U_0V}c_{U_1V}c_{U_2V}|^2
<=
N n^o(1)
=
n^(2+o(1)).                                        (11)

Therefore for ANY family B of outer triples,

||
 sum_{boldU in B} b_boldU
||_2
<=
|B| n^(1+o(1)),

and hence

boxed:
||
 sum_{boldU in B} b_boldU
||_2^2
<=
|B|^2 n^(2+o(1)).                                 (12)

This crude triangle estimate is already strong enough for every known
geometric bad family.

## 4. Shared outer roots are negligible in the signed sixth moment

An ordered triple of outer pair vertices using a repeated physical root has
only

O(n^5)

choices in its six root slots.

Taking B_root to be all such triples, (12) gives

||
 sum_{B_root} b_boldU
||_2^2
<=
n^(12+o(1)).                                       (13)

This is two full powers below (8).

Repeated outer pair vertices themselves number only O(n^4), giving the
stronger n^(10+o(1)) bound.

## 5. Equal exact outer pair scores are negligible

The exact positive cubic pair-sum fibre is M^o(1).

Thus the number of ordered outer-pair pairs with equal T(U) is

n^(2+o(1)).

After choosing the third outer pair arbitrarily, triples with any repeated
exact outer pair score number

n^(4+o(1)).

By (12), their signed sixth contribution is

boxed:
n^(10+o(1)).                                       (14)

## 6. Two-resultant positive-dimensional degeneracies are negligible

A01's strengthened classification of the direct two-resultant map shows
that all outer triples on which

V -> (D_01(V),D_02(V))

can have a positive-dimensional fibre are contained in the union of:

- (s,p)-collinear outer pair-coordinate triples;
- (s,Q)-collinear outer pair-coordinate triples;
- repeated outer moment points.

The total number of such ordered outer triples is

n^(4+o(1)).

Therefore their whole signed sixth contribution is again

boxed:
n^(10+o(1)).                                       (15)

This improves the earlier A03 checkpoint-15 O(n^5) bad-triple count and
shows that resultant-fibre degeneracy is very far below the signed sixth
scale.

## 7. Generic outer triples carry the full signed sixth exponent

Let B_bad be the union of:

- shared-outer-root triples;
- repeated pair vertices;
- repeated exact outer pair scores;
- the two-resultant degeneracy families.

By (13)-(15),

||
 sum_{B_bad} b_boldU
||_2
<=
n^(6+o(1)).                                        (16)

On the other hand, by (8)-(10),

||
 sum_all b_boldU
||_2
>=
n^(7-o(1)).                                        (17)

Hence, by the reverse triangle inequality,

boxed:
||
 sum_{generic boldU} b_boldU
||_2
>=
n^(7-o(1)),                                        (18)

and therefore

boxed:
||
 sum_{generic boldU} b_boldU
||_2^2
>=
n^(14-o(1)).                                       (19)

Thus the actual pre-localized SIGNED sixth fan Gram moment survives intact
on outer triples with:

- six distinct physical outer roots;
- distinct exact outer pair scores;
- generic direct two-resultant fibre <=6.

This is a signed statement; it is stronger than the positive weighted
rich-fan extraction for eliminating the geometric bad sectors.

## 8. What remains

Equation (19) does NOT yet imply that one individual generic fan has a large
signed fan SUM.

The norm in (19) contains cross terms

< b_boldU, b_boldU' >

between different generic outer triples.

A01's fan large-sieve inequalities act on one fan vector at a time.  Hence
the live obstruction is now exactly:

boxed:
cross-fan Gram coherence among generic fan vectors.             (20)

All previously known geometric degeneracies are already too small by at
least n^2 in the true signed sixth moment.

This is the correct next object to analyze.

## 9. Next target

Bound the Gram operator

G(boldU,boldU')
=
sum_V
b_boldU(V) conjugate(b_boldU'(V))

on the generic outer-triple family using the actual prime-triple and
two-resultant codes.

If off-diagonal Gram mass is n^(13+o(1)) or smaller, (19) forces a large
diagonal fan contribution and A01's rich-fan color large sieve applies
directly.

If not, high cross-fan coherence itself gives a six-outer-row common-neighbor
inverse statement to attack with the triple first-prime CRT code.
