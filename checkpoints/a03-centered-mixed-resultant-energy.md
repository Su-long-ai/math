# A03 checkpoint 4 — centered mixed-resultant energy on true rectangles

## CLAIM

PROVED.

For every genuine root-pair rectangle, write base/increment labels

h_10=h+rho, h_01=h+kappa,
t_10=t+tau, t_01=t+sigma,
X_10=X+xi, X_01=X+zeta,

with X=3aq+2bh and B=12ac-4b^2.

Define

K=6h^2+6h(rho+kappa)+2rho^2+3rho*kappa+2kappa^2,

and

W_square
=
18a^2 Delta_square R
-3a^2 rho*kappa*K
-B rho*kappa
+6a(kappa*tau+rho*sigma).

Then exactly

W_square=xi*zeta.

Let N(W) be its multiplicity on marked rectangles.

1. For W!=0, N(W)<<M^eta n^4.
2. For W=0, N(0)<<M^eta n^6 on arbitrary rectangles.
3. Hence the full rectangle weighted energy satisfies
   sum_W N(W)^2 << M^eta n^12.
4. A04's n^(8-o(1)) genuine rectangle reservoir therefore attains at least
   n^(4-o(1)) distinct nonzero centered values.
5. On the A02 same-level diagonal cross-switch subfamily, the zero branch
   also improves to N_same(0)<<M^eta n^4. Thus every exact centered value
   has fourth-scale fibre there.
6. If the scalar eighth mass is T>=n^(5+delta), its same-level cross-switches
   attain at least
   n^(1+delta-o(1))
   distinct exact centered values and satisfy
   sum_W N_same(W)^2 << M^eta n^4 T.

## MECHANISM

The normal form

36a^2R=X^2+C_t(h)

has a particularly clean mixed second difference.  Since X is itself a
row-potential minus column-potential,

Delta_square X^2=2 xi zeta.

The quartic, quadratic and scalar correction terms are explicit and are
subtracted in W_square, leaving the pure product xi*zeta.

For the root quadratic

phi(z)=3az^2+2bz,

fixed nonzero differences factor as

phi(x)-phi(y)=(x-y)(3a(x+y)+2b),

so phi(A) has divisor-Sidon energy O(M^eta n^2).  A Cauchy convolution then
bounds every pair-potential increment fibre xi or zeta by O(M^eta n^2).
Factorizing nonzero W gives the n^4 rectangle fibre.

For same-level cross-switches, xi=0 or zeta=0 is also fourth scale because
the remaining side has a prescribed difference of the cubic pair potential
P(x)+P(w), whose fixed-difference profile is bounded by the same
divisor/Cauchy argument.

## IMPACT

This is the weighted-energy upper requested by A09, but for the correctly
centered mixed resultant rather than the raw Delta_square R.

It is substantially stronger in support:

- A09 raw mixed-resultant support: n^(8/5-o(1));
- A03 centered mixed support on the full rectangle reservoir: n^(4-o(1));
- A03 centered support already forced by scalar excess T>=n^(5+delta):
  n^(1+delta-o(1)).

For the pure cube same-level switching formula,

W_square=9 c d,

where c,d are exactly A02's row/column square-defect increments.  Thus this
label is already inside the first-prime bridge, not an unrelated
reparameterization.

The remaining bottleneck is now colored transfer: retain enough same-level /
first-prime marked cross-switch mass to exploit this exact centered
dispersion modulo the actual prime.

## PRIME-BAND COROLLARY

For full marked rectangle counts N_p(r) modulo p,

sum_{p~P} sum_r N_p(r)^2
<< M^eta [pi(P)n^12+n^16].

At the first-prime scale P~n^(2-o(1)), the average is the random baseline
O(M^eta n^14). Any p-specific subfamily inherits this upper.

This does not itself supply a lower on one prime color; A04's single-prime
baseline obstruction remains.

## FILES

- notes/a03-centered-mixed-resultant-energy.md
- experiments/a03_centered_mixed_resultant_checks.py
- this checkpoint

Exact finite regression passed on three cubic coefficient fixtures.

## NEXT

Use the same-level version, not the full uncolored reservoir, against A02's
first-prime bridge.

The precise next question is whether the existing first-prime marking gives
enough cross-prime aggregate mass in the centered values W_square to combine
with the fourth-scale exact fibre / modular dispersion bounds.  If the answer
is negative, record the exact exponent barrier; if positive, derive the
signed/incidence gain directly.
