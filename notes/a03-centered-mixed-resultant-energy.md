# A03 — Centered mixed resultant on true root-pair rectangles

This note integrates the A03 square-plus-quartic normal form with A04's
n^(8-o(1)) genuine root-pair rectangle reservoir and A09's mixed-resultant
program.

Let

P(z)=a z^3+b z^2+c z+d,  a != 0,

and on every four-root edge put

h=x-y-z+w,
q=x^2-y^2-z^2+w^2,
t=P(x)-P(y)-P(z)+P(w),
X=3a q+2b h.

The A03 normal form is

36a^2 R = X^2+C_t(h),

C_t(h)=3a^2h^4+B h^2-12a t h,
B=12ac-4b^2.                                                 (1)

## 1. Rectangle coordinates

Take a genuine root-pair rectangle with edges (i,j) in {0,1}^2.  Use edge
(0,0) as base and write

h_00=h,
h_10=h+rho,
h_01=h+kappa,
h_11=h+rho+kappa,

t_00=t,
t_10=t+tau,
t_01=t+sigma,
t_11=t+tau+sigma,

X_00=X,
X_10=X+xi,
X_01=X+zeta,
X_11=X+xi+zeta.                                               (2)

The last parallelogram identity is automatic because

X=3a q+2b h

and both q and h are row-potential minus column-potential labels.

Write

Delta_square F=F_00-F_01-F_10+F_11.

Two elementary mixed differences are

Delta_square X^2=2 xi zeta,                                  (3)

Delta_square(t h)=kappa tau+rho sigma,                        (4)

and

Delta_square h^4
=
2 rho kappa K(h,rho,kappa),                                  (5)

where

K(h,rho,kappa)
=
6h^2+6h(rho+kappa)+2rho^2+3rho kappa+2kappa^2.               (6)

Applying Delta_square to (1) gives the exact general-cubic identity

18a^2 Delta_square R
=
xi zeta
+3a^2 rho kappa K(h,rho,kappa)
+B rho kappa
-6a(kappa tau+rho sigma).                                    (7)

## 2. The centered mixed resultant is a pure product

Define

W_square
=
18a^2 Delta_square R
-3a^2 rho kappa K(h,rho,kappa)
-B rho kappa
+6a(kappa tau+rho sigma).                                    (8)

Then exactly

boxed: W_square = xi zeta.                                   (9)

This is the A03-normal-form version of A04's rank-four mixed resultant.

For the pure cube a=1,b=c=0, and for a cross-switch of two same-level
diagonal records, tau=Delta and sigma=-Delta.  If c_q,d_q denote the row and
column q-increments, then xi=3c_q, zeta=3d_q, so

W_square=9 c_q d_q.                                          (10)

Multiplying A02's switching identity by three gives exactly the same formula:

18 Delta_square R
=
3 rho kappa K
+6 Delta(rho-kappa)
+9 c_q d_q.

Thus the new centered label is not an artificial correction: it is precisely
the independent quadratic-direction product already present inside A02's
first-prime bridge.

## 3. A quadratic Sidon lemma

Put

phi(z)=3a z^2+2b z.                                           (11)

For d != 0,

phi(x)-phi(y)
=
(x-y)(3a(x+y)+2b)=d.                                         (12)

The signed divisor x-y of d determines x+y, hence determines (x,y) up to at
most one integral solution.  Therefore the difference multiplicity

r(d)=# {(x,y) in A^2: phi(x)-phi(y)=d}

satisfies

r(d) << tau(|d|) << M^eta, d != 0.                           (13)

At d=0, either x=y or 3a(x+y)+2b=0; hence r(0)<=2n.  Consequently

boxed:
sum_d r(d)^2 << M^eta n^2.                                  (14)

So phi(A) is divisor-Sidon even without assuming monotonicity.

## 4. Pair-potential increments have uniformly small fibres

For an outer pair U=(x,w), define

Phi(U)=phi(x)+phi(w).                                         (15)

Let

D(lambda)
=
# {(U_0,U_1): Phi(U_1)-Phi(U_0)=lambda}.                     (16)

Since a pair-potential difference is a sum of two phi-differences,

D(lambda)=sum_d r(d) r(lambda-d)                             (17)

up to the harmless ordering convention.  Cauchy and (14) give uniformly

boxed: D(lambda) << M^eta n^2.                               (18)

The identical estimate applies to inner pair increments.  Restricting to
distinct roots or to the marked rectangle graph can only decrease the count.

## 5. Fixed centered mixed value has fourth-scale rectangle mass

For W != 0, (9) gives xi zeta=W.  There are divisor-many ordered signed
factorizations of W.  For each one, (18) gives at most

O(M^eta n^2) * O(M^eta n^2)

outer/inner pair-pair choices.  After epsilon reassignment,

boxed:
N(W):=# {genuine marked rectangles with W_square=W}
<< M^eta n^4,  W != 0.                                      (19)

For W=0, either xi=0 or zeta=0.  By (18), each zero-increment side has at
most O(M^eta n^2) pair-pairs, while the other side has at most n^4.
Thus

boxed: N(0) << M^eta n^6.                                   (20)

## 6. Near-minimal weighted energy and forced support

There are at most n^8 ordered pair-pair rectangles in total.  Hence

sum_{W != 0} N(W)^2
<= (max_{W != 0} N(W)) sum_W N(W)
<< M^eta n^12.                                               (21)

The zero term also satisfies

N(0)^2 << M^eta n^12.                                        (22)

Therefore

boxed:
sum_W N(W)^2 << M^eta n^12.                                 (23)

This is the natural near-minimal fourth-moment scale for an n^8 rectangle
mass spread across n^4 labels.

A04 supplies n^(8-o(1)) genuine eight-root-distinct marked rectangles.
Equation (20) removes only n^(6+o(1)) centered-zero rectangles.  Combining
the remaining mass with (19) yields

boxed:
# {W_square != 0 attained on the genuine rectangle reservoir}
>= n^(4-o(1)).                                                (24)

This is much larger than the n^(8/5-o(1)) support currently proved by A09
for the uncentered mixed resultant Delta_square R.  There is no contradiction:
the explicit quartic/scalar correction in (8) can collapse many centered
values onto the same raw mixed resultant.

## 7. Prime-band modular dispersion consequence

The exact energy (23) also gives a clean prime-average statement.

Let P be a polynomial-height prime scale and let N_p(r) be the weighted
number of marked rectangles with

W_square == r (mod p).

Summing residue collisions over p in a dyadic prime band, exact-equal W
pairs contribute

pi(P) * sum_W N(W)^2 << M^eta pi(P) n^12.

For unequal exact W,W', the nonzero polynomial-height integer W-W' has only
O(M^eta) prime divisors in a fixed dyadic band.  Since total rectangle mass
is at most n^8,

boxed:
sum_{p~P} sum_{r mod p} N_p(r)^2
<< M^eta [ pi(P)n^12+n^16 ].                                (25)

At the genuine first-prime scale P=M^(1-o(1))~n^(2-o(1)), the average
per prime is

O(M^eta n^14),                                                (26)

which is the random/uniform baseline n^16/p up to subpowers.

Any p-specific colored rectangle subfamily inherits the same aggregate upper
because deleting nonnegative rectangle weights can only decrease each residue
count.

This does not by itself prove that the main branch supplies enough rectangles
inside one prime color.  A04 has already identified the single-prime baseline
barrier.  What (25) supplies is the missing arithmetic side if a cross-prime
colored-switching lower is obtained.

## 8. Impact and next interface

A09 asked whether A03's normal form converts mixed-resultant expansion into a
new weighted energy upper.  Equation (23) answers this for the correctly
centered mixed label: yes, at the near-minimal n^12 scale.

A02's pure-cubic first-prime bridge identifies the same centered quantity as
9 times the product of the row/column q-increments.  Thus the next precise
question is no longer generic energy:

Can the existing first-prime colored-switching construction retain enough
of A04's n^8 rectangle mass across the prime band to combine its lower mass
with the modular energy upper (25)?

If yes, centered mixed-resultant dispersion is already strong enough for a
prime-scale signed/incidence gain.  If not, the obstruction is purely the
colored-rectangle transfer exponent, not resultant energy.


## 9. Stronger same-level cross-switch corollary

A02 starts not from an arbitrary marked rectangle but from two diagonal
four-root records on the same exact scalar level.  On that subfamily the
centered-zero branch improves from n^6 to fourth scale.

Let

Psi(U)=P(x)+P(w)

for U=(x,w).  For the one-root cubic difference profile

r_P(d)=# {(x,y) in A^2: P(x)-P(y)=d},

the same divisor argument as for phi gives

sum_d r_P(d)^2 << M^eta n^2.                                (27)

Indeed, for d!=0, x-y divides d and after fixing it the residual equation is
quadratic in one endpoint; for d=0 a fixed cubic has only boundedly many
preimages per value.

Consequently the pair-potential difference profile

D_P(lambda)
=
# {(U_0,U_1): Psi(U_1)-Psi(U_0)=lambda}

obeys uniformly

D_P(lambda) << M^eta n^2.                                   (28)

Now suppose two diagonal records (U_0,V_0) and (U_1,V_1) satisfy the same
scalar level:

Psi(U_0)-Psi(V_0)=Psi(U_1)-Psi(V_1).                         (29)

If xi=0, there are at most O(M^eta n^2) outer pair-pairs by (18).  Once one
such outer pair-pair is fixed, (29) prescribes the exact inner pair-potential
difference

Psi(V_1)-Psi(V_0)=Psi(U_1)-Psi(U_0),

which has at most O(M^eta n^2) solutions by (28).  Hence

# {same-level cross-switches: xi=0} << M^eta n^4.            (30)

The same argument applies to zeta=0.  Therefore

boxed:
# {same-level cross-switches: W_square=0} << M^eta n^4.      (31)

For W!=0, the ambient bound (19) already gives the same fourth-scale fibre
bound.  Thus for every exact integer W,

boxed:
N_same(W) << M^eta n^4.                                     (32)

If T is the total same-level scalar collision mass after the standard
distinct-root/marked reductions, then

sum_W N_same(W)^2 << M^eta n^4 T,                            (33)

and

# {W_square attained by same-level cross-switches}
>> M^(-eta) T/n^4.                                           (34)

In particular, on a genuine excess branch

T >= n^(5+delta),

the same-level cross-switches force

boxed:
at least n^(1+delta-o(1)) distinct exact centered mixed values. (35)

This is the directly relevant version for A02's first-prime bridge.  It says
that the scalar excess itself already carries a power-large exact
quadratic-direction product support; no appeal to the larger uncolored A04
rectangle reservoir is needed for this corollary.
