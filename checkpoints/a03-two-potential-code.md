# A03 checkpoint 6 — near-injective quadratic two-potential code

## CLAIM

PROVED.

For

phi(u)=3a u^2+2b u,

define on one four-root record

A=phi(x)+phi(w),
B=phi(y)+phi(z).

Then

X=3aq+2bh=A-B,

Y=3aTau+2bSigma=A+B.

A fixed pair-potential value has only M^eta actual ordered root-pair lifts,
because

3a phi(u)=(3au+b)^2-b^2

reduces a fixed pair sum to a two-square representation problem.
Consequently every fixed (A,B), equivalently (X,Y), has only M^eta
four-root lifts, without fixing the scalar level.

Thus for any marked record family of mass H,

sum_{A,B}m_{A,B}^2<<M^eta H,

and the family occupies at least M^(-eta)H distinct two-potential codes.

For two records and their cross-switched rectangle,

boxed:
W_square=-DeltaA DeltaB,

or equivalently

boxed:
4W_square=(DeltaX)^2-(DeltaY)^2.

In A02 natural coordinates
u=DeltaSigma, v=Delta h, z=DeltaTau, y=Delta q,

boxed:
4W_square
=
(3ay+2bv)^2-(3az+2bu)^2.

For W!=0, the factorization DeltaA DeltaB=-W has divisor-many choices.
The near-injective code then gives a fixed-W rectangle fibre
M^eta n^4 even without a same-level condition.

The ambient W=0 branch is larger because one code coordinate may remain
free; the same-level scalar condition from checkpoint 4 is what cuts that
branch back to fourth scale.

## IMPACT

The prime-marked high branch of mass n^(4-o(1)) occupies n^(4-o(1))
distinct physical (A,B) codes.

Thus the surviving A03 problem is naturally a colored dense bipartite graph:

- outer vertices carry near-injective integer labels A;
- inner vertices carry near-injective integer labels B;
- a rectangle carries centered label -DeltaA*DeltaB;
- the genuine first-prime edge color divides a cubic pair-potential
  difference, not A, B or W in general.

This explains structurally why all local multiplicative/quotient/gcd
attempts close but modulus transfer does not.

## FILES

- notes/a03-two-potential-code.md
- experiments/a03_two_potential_code_checks.py
- this checkpoint

The finite exact regression passed on the three standard coefficient
fixtures.

## NEXT

Treat the live residual as a colored graph problem coupling:

1. cubic edge colors p | (T_P(U)-T_P(V));
2. quadratic near-Sidon vertex labels A(U),B(V);
3. rectangle product W=-DeltaA*DeltaB.

Search the repository first for reusable colored-cycle / CRT tools.  Any new
theorem must preserve the real first-prime normalization; older small-prime
CRT cycle inverses cannot be substituted without an exponent audit.
