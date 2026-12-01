# A03 — constant modular (A,B,h) fibres and the p-divisible h-shift cleanup

Status: PROVED.

This note pushes the exact (t,A,B,h) code into the genuine first-prime
setting.

Let

P(X)=aX^3+bX^2+cX+d, a != 0,
phi(u)=3a u^2+2b u.

For a +--+ record define

A=phi(x)+phi(w),
B=phi(y)+phi(z),
h=x-y-z+w,
t=P(x)-P(y)-P(z)+P(w).

## 1. Constant modular fibre on a nonzero first-prime h row

Let p be a prime with

p not dividing 6a,
t=0 mod p,
h != 0 mod p.

Fix residues

Abar, Bbar, hbar in F_p.

Put s=x+w and r=y+z=s-h.  The exact identities from
a03-exact-tab-h-code.md remain valid modulo p:

6a xw = 3a s^2+2bs-A,                           (1)

6a yz = 3a r^2+2br-B.                           (2)

Also

6a [P(x)+P(w)]
=
-3a^2s^3
-6abs^2
+(3aA+6ac-4b^2)s
+2bA+12ad.                                      (3)

Since t=0 mod p, subtracting the inner analogue at r=s-h gives a quadratic
equation in s. Its leading coefficient is

-9a^2 h,

which is nonzero modulo p.

Hence there are at most two possible residues s.

For each s, (1) fixes the outer product xw, so the ordered pair (x,w) has at
most two possibilities. Equation (2) gives at most two ordered inner pairs.

Therefore

boxed:
# {(x,y,z,w) in F_p^4 with fixed (A,B,h), t=0}
<= 8                                             (4)

whenever h !=0 mod p.

No score-row label g is needed.

## 2. Consequence on an injective first-prime root core

On the cleaned first-prime core, the root P-values are injective modulo p.
In particular two physical roots cannot have the same residue modulo p:
equal root residues would give equal P-values.

Thus every residue quadruple in (4) has at most one physical lift per slot.

Consequently a p-marked record family of mass H with p not dividing h on
every retained record occupies at least

boxed:
# {(A mod p,B mod p,h mod p)} >= H/8.            (5)

This is a genuinely modular support theorem.  It is stronger than the exact
(A,B) support statement when many exact quadratic potentials alias modulo p.

For a heavy-rich prime with H_p=n^(2-o(1)), the occupied modular
three-code support is therefore also n^(2-o(1)).

## 3. The selected-prime p | Delta h branch is fifth scale

Now use the same-level selected-prime reservoir from A03 checkpoint 5:
each retained scalar level t is assigned one genuine first prime p_t in the
first range, with

p_t=n^(2-o(1)),

and the pair reservoir uses two records on that exact level carrying the
same assigned p_t.

Write m_{t,h} for the full marked multiplicity at exact ordinary defect h,
and

E_t=sum_h m_{t,h}^2.

The existing joint scalar/ordinary collision theorem gives

sum_t E_t << M^eta n^5.                          (6)

For a fixed exact shift d,

sum_h m_{t,h} m_{t,h+d} <= E_t                  (7)

by Cauchy.

At one level t, the condition

p_t | h-h'

allows only

O(1+M/p_t)=n^o(1)

exact shifts d because |h-h'|=O(M) and p_t=n^(2-o(1)) while M~n^2.

Therefore the total selected-prime same-level pair mass with

p_t | h-h'

is at most

sum_t n^o(1) E_t
<< M^eta n^(5+o(1)).                              (8)

After epsilon reassignment this is fifth scale and is power-smaller than the
super-fifth same-level same-prime reservoir from checkpoint 5.

Thus the retained selected-prime reservoir may impose

boxed:
h-h' != 0 mod p_t.                               (9)

This includes the exact h=h' diagonal automatically.

## 4. Impact

After the previous A02/A03 cleanups, the selected-prime same-level survivor
can now be required to have simultaneously

Delta A != 0 mod p,
Delta B != 0 mod p,
Delta h != 0 mod p,

while every individual record lies in a constant-fibre modular code

(A,B,h) in F_p^3.

This is the first formulation that keeps the broad ordinary-defect
coordinate all the way to the first-prime residue space.

The critical harmonic-row obstruction explains why h cannot be projected
away first.

## 5. Next target

The remaining problem is a genuinely signed three-coordinate modular
correlation.

For the centered label

W=-Delta A Delta B,

one must exploit the nonzero Delta h coordinate together with the
row-normalized first-prime weights.  A plain unweighted Cayley spectral
bound still has a zero h-frequency and is not enough.

The next useful statement must therefore either:

1. prove cancellation in the nonzero h-frequencies of the actual signed
   transform; or
2. show that the zero h-frequency is power-small from the main broad-h
   collision budget.

The second option is now sharply isolated and testable.
