# Adversarial verifier v3 — the natural three-record secant determinant is primitive, but current pair-specific primes do not divide it

**Status:** exact algebraic interface theorem / no-go for the most obvious primitive-three-record successor.

The current incidence frontier asks for a genuine three-record determinant/resultant which

1. survives saturation by native row factors; and
2. is divisible by recurrent moduli supplied by the original positive source.

There is a canonical candidate: the cleared collinearity determinant of three true moment points.

Its characteristic-zero geometry is exactly right.

However the current synchronized secant supplier does **not** attach its pair-specific primes to this determinant unless the **same prime is reused on two edges through the base row**.

That is precisely the repeated-prime event which the sampled-neighbor/high-entropy proofs make sparse.

Thus the natural determinant does not yet compose with the current edgewise prime supply.

---

## 1. Pair notation

For one true fixed-level row (E), write
[
z_E=(d_E,ho_E),
qquad
ho_E=Q_E/d_E,
qquad
d_E
e0.
]

For two rows define
[
D_{EF}=Q_Ed_F-Q_Fd_E,
]
[
C_{EF}=d_Ed_F(d_E-d_F).
]

Then the exact projective secant is
[
s_{EF}=D_{EF}/C_{EF}
]
on the live chart
[
C_{EF}
e0.
]

For a global projector label (lambda),
[
oxed{
N_lambda(E,F)
=
D_{EF}+lambda C_{EF}.
}
	ag{1}
]

The synchronized supplier attaches a genuine prime (q) by
[
qmid N_lambda(E,F),
qquad
q
mid C_{EF}.
	ag{2}
]

---

## 2. Natural three-record determinant

Take three rows (E,F,G) and define
[
J_0
=
D_{EF}C_{EG}
-
D_{EG}C_{EF}.
	ag{3}
]

Direct expansion gives
[
J_0
=
d_E,mathfrak J(E,F,G),
]
where
[
oxed{
egin{aligned}
mathfrak J
={}&
Q_Ed_F^2d_G-Q_Ed_Fd_G^2\
&-Q_Fd_E^2d_G+Q_Fd_Ed_G^2\
&+Q_Gd_E^2d_F-Q_Gd_Ed_F^2.
end{aligned}
}
	ag{4}
]

No further polynomial factor is present generically.

In rational moment coordinates,
[
oxed{
mathfrak J
=
-d_Ed_Fd_G
det
egin{pmatrix}
1&d_E&ho_E\
1&d_F&ho_F\
1&d_G&ho_G
end{pmatrix}.
}
	ag{5}
]

Thus, on (d_Ed_Fd_G
e0),
[
mathfrak J=0
]
is exactly the characteristic-zero collinearity relation for the three moment points
[
(d_E,ho_E),quad(d_F,ho_F),quad(d_G,ho_G).
]

This is a genuine shared carrier, not a pairwise decoder.

---

## 3. The projector label cancels exactly

For the **same** global projector label (lambda),
[
egin{aligned}
N_lambda(E,F)C_{EG}
-
N_lambda(E,G)C_{EF}
&=
(D_{EF}+lambda C_{EF})C_{EG}\
&quad
-(D_{EG}+lambda C_{EG})C_{EF}\
&=
oxed{J_0}.
end{aligned}
	ag{6}
]

So (3) is the unique first cross-product one naturally writes to eliminate (lambda).

This looks ideal for the three-record program.

---

## 4. But one edge prime does not attach to the determinant

Suppose (q) is a clean actual supplier prime for the edge (E!-!F):
[
qmid N_lambda(E,F),
qquad
q
mid C_{EF}.
]

Reduce (6) modulo (q):
[
J_0
equiv
-
N_lambda(E,G)C_{EF}
pmod q.
	ag{7}
]

Therefore
[
oxed{
qmid J_0
iff
qmid N_lambda(E,G)
}
	ag{8}
]
on the clean lane.

Equivalently, after also excluding (qmid d_E),
[
oxed{
qmidmathfrak J
iff
q	ext{ is simultaneously a projector prime on both }
(E,F)	ext{ and }(E,G).
}
	ag{9}
]

So a prime attached to only one base edge gives **no divisibility at all** of the primitive three-record determinant.

---

## 5. This conflicts with the current high-entropy supplier geometry

The synchronized secant proof deliberately works in a regime where, for one target/basepoint, one fixed prime has only bounded/small rival degree after the rowwise pre-mask.

The sampled-neighbor argument then extracts many **distinct actual primes** among different incident marked edges.

That is exactly what makes pairwise CRT decoding powerful.

But (9) says the collinearity determinant wants the opposite phenomenon:

> the same prime must recur on at least two companion edges through one base row.

Thus the prime resource used for pairwise secant exactification is not automatically a prime resource for the three-record determinant.

Distinct edge names cannot simply be multiplied into a modulus for (mathfrak J).

---

## 6. Fixed different labels do not repair this automatically

Suppose the two edges are marked at labels
[
lambda,mu.
]

Then
[
N_lambda(E,F)C_{EG}
-
N_mu(E,G)C_{EF}
=
J_0
+
(lambda-mu)C_{EF}C_{EG}.
	ag{10}
]

The extra term is a full product of the already-known secant denominators.

So mixing projector slots does not give the primitive collinearity determinant; it reintroduces a large forced factor term.

One must either use a same-label repeated prime or construct a genuinely different multi-record invariant.

---

## 7. Exact consequence for the proposed P0

The three-record program should split into two possible directions.

### A. Recurrent-prime branch

Prove that a power-relevant part of the positive source contains many triples
[
(E,F,G)
]
for which one clean prime (q) marks both
[
(E,F)quad	ext{and}quad(E,G)
]
in the same projector slot.

Then (9) attaches (q) to the primitive collinearity determinant.

If enough independent recurrent primes act on the **same triple**, product forcing can exactify
[
mathfrak J=0.
]

But the current pairwise high-entropy theorem does not provide this.

### B. Different invariant

Use extra physical information — fresh denominator contact, transverse native mark, hollow/grid completion, outer record — to build a determinant whose modulus is attached **edgewise with distinct primes** and whose product still divides one common low-height integer.

That invariant cannot be the bare moment-point collinearity determinant.

---

## 8. A useful positive interpretation of the no-go

Equation (9) identifies exactly what repeated-prime codegree means geometrically.

If one prime (q) marks many companions (F) of one base (E) at one (lambda), then all their moment points satisfy
[
ho_F+lambda d_F
equiv
ho_E+lambda d_E
pmod q.
]

Any two such companions (F,G) give
[
qmidmathfrak J(E,F,G).
]

Thus a **rich same-prime star** is already a modular collinearity carrier.

This is precisely the branch suppressed by the high-rival-prime pre-mask in the pairwise secant proof.

So the two branches are complementary:

- low prime codegree (Rightarrow) many distinct primes and pairwise secant CRT;
- high prime codegree (Rightarrow) three-record modular collinearity.

A future proof may profitably keep this dichotomy instead of deleting the high-codegree branch outright.

---

## 9. Verifier verdict

**PROVED**

The primitive three-record moment determinant is
[
mathfrak J
=
-d_Ed_Fd_G
det(1,d,ho).
]

It is a genuine characteristic-zero shared-carrier equation.

**NO-GO**

A clean pair-specific projector prime on one edge does not divide (mathfrak J).

It divides (mathfrak J) exactly when the same prime recurs on the second edge through the base.

Therefore:
[
oxed{
	ext{many distinct edge primes}

otRightarrow
	ext{a large modulus on the natural three-record determinant}.
}
]

**NEW SUCCESSOR**

Revisit the high-rival-prime branch as a positive three-record modular-collinearity carrier rather than deleting it, and combine it with the low-codegree pairwise-CRT branch.
