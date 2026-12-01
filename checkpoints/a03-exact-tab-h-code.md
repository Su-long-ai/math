# A03 checkpoint 11 — exact (t,A,B,h) code has absolute fibre <= 8

## CLAIM

PROVED.

For

P(X)=aX^3+bX^2+cX+d, a!=0,
phi(u)=3a u^2+2b u,

define on a +--+ record

A=phi(x)+phi(w),
B=phi(y)+phi(z),
h=x-y-z+w,
t=P(x)-P(y)-P(z)+P(w).

Then every fixed nonzero exact code

(t,A,B,h)

has at most eight ordered actual record lifts.

For h=0 and t!=0 the fibre is at most four.

## PROOF

Let s=x+w, r=y+z=s-h and u=xw, v=yz.

Fixed pair potential gives

6a u=3a s^2+2bs-A,
6a v=3a r^2+2br-B.

Also

6a[P(x)+P(w)]
=
-3a^2s^3-6abs^2+(3aA+6ac-4b^2)s+2bA+12ad.

Subtract the analogous formula at r=s-h.

If h!=0, the resulting equation for s is quadratic with leading coefficient

-9a^2h.

So there are at most two s-values, and each of the two pair quadratics has
at most two ordered lifts: 2*2*2=8.

If h=0, the equation is

6at=(A-B)(3as+2b).

At t!=0 this determines s uniquely.

## IMPACT

The critical harmonic-row obstruction lives on one fixed h.  Once h is
retained, the exact physical code has no large algebraic fibre at all.

This identifies the correct successor: carry broad h through the
assigned-prime signed transform instead of projecting it away and then
trying to prove a false pointwise harmonic-row bound.

## FILES

- notes/a03-exact-tab-h-code.md
- experiments/a03_exact_tab_h_code.py
- this checkpoint

## NEXT

1. delete the p | (h-h') pair branch using the joint scalar/ordinary
   collision budget and the fact that only O(M/p)=n^o(1) exact h-shifts
   are multiples of p;
2. formulate the four-coordinate signed transform retaining a nonzero
   h-frequency;
3. combine it with A01's row-normalized dual-hyperbola estimate.
