# A03 — affine rigidity of simultaneous carry and pinned-resultant tracking

Status: **PROVED negative-control theorem.**

This tests the natural obstruction after checkpoints 34--35.

Suppose cross-carry reuse in A05's pinned array creates a second physical
star, so that both the central side and the reused right side can be modeled
by fixed-anchor affine partner-chord families.

There is a simple but strong rigidity:

> two nondegenerate affine pinned stars cannot have both their exact carry
> polynomials and their normalized pinned-resultant polynomials agree up to
> constants unless their moving chord directions are the same, or are the
> obvious swapped parameter-reversal symmetry.

Only the cubic leading terms are needed.

## 1. One affine pinned star

Let

P(X)=alpha X^3+beta X^2+gamma X+delta,
alpha!=0.

Fix an anchor chord

C=(x_0,y_0)

and a moving partner chord

c(r)=(z_0+a r, w_0+b r).

Write the oriented chord score

omega(z,w)=P(z)-P(w).

The exact carry from the anchor is

t_C(r)=omega(C)-omega(c(r)).                       (1)

Its cubic coefficient is

[r^3] t_C(r)
=
-alpha(a^3-b^3).                                  (2)

Define the normalized pinned resultant

rho_C(r)
=
R(C,c(r))/(x_0-y_0)
=
(x_0-z(r))(w(r)-y_0)(w(r)-z(r)).                  (3)

Its cubic coefficient is

[r^3] rho_C(r)
=
-a b (b-a).                                       (4)

The anchor affects only lower coefficients in rho_C.

## 2. Two synchronously tracking stars

Take a second fixed anchor C' and moving partner

c'(r)=(z'_0+c r,w'_0+d r).

Assume both tracking differences are constant in r:

t_C(r)-t_{C'}(r)=constant,                        (5)

rho_C(r)-rho_{C'}(r)=constant.                    (6)

Comparing cubic coefficients in (2) and (4) gives

\[
\boxed{
a^3-b^3=c^3-d^3,
}
\tag{7}
\]

and

\[
\boxed{
ab(b-a)=cd(d-c).
}
\tag{8}
\]

Assume the nondegenerate cubic-motion sector

ab(a-b)cd(c-d) != 0.                               (9)

Then both invariants in (7)--(8) are nonzero.

## 3. The two cubic invariants determine the direction up to one symmetry

Put

r=a/b,
s=c/d.

From (7)--(8),

\[
-\frac{a^3-b^3}{ab(b-a)}
=
\frac{a^2+ab+b^2}{ab}
=
r+1+r^{-1}.
\tag{10}
\]

The same quantity for c,d is

s+1+s^{-1}.

Hence

r+r^{-1}=s+s^{-1}.                                (11)

Therefore

(r-s)(rs-1)=0.                                    (12)

There are two cases.

### Case 1: s=r

Then

(c,d)=lambda(a,b)

for some rational lambda.  Equation (7) gives

lambda^3=1.

For real/rational/integer affine slopes,

lambda=1.

Thus

\[
\boxed{(c,d)=(a,b).}
\tag{13}
\]

### Case 2: s=r^{-1}

Then

(c,d)=lambda(b,a).

Equation (7) gives

-lambda^3(a^3-b^3)=a^3-b^3,

so

lambda^3=-1,

hence lambda=-1 over the rationals.

Thus

\[
\boxed{
(c,d)=(-b,-a).
}
\tag{14}
\]

This is exactly partner-slot swap combined with parameter reversal
r -> -r.

## 4. Conclusion

In the nondegenerate affine-motion sector, simultaneous constant tracking of

- the exact carry, and
- the normalized pinned resultant

forces only

\[
\boxed{
(c,d)=(a,b)
\quad\text{or}\quad
(c,d)=(-b,-a).
}
\tag{15}
\]

No genuinely different affine direction can shadow both A03 coordinates.

## 5. Degenerate motion sectors

If one of

a,b,a-b,c,d,c-d

vanishes, the pinned normalized resultant has degree at most two in the
parameter.  These are lower-degree motion sectors and should be handled
separately; the theorem above deliberately isolates the genuine cubic
tracking obstruction.

They are not counterexamples to (15), because the invariant ratio used in
(10) is undefined exactly there.

## 6. Relation to A08's affine obstruction

A08 proves that one critical-height affine taxicab architecture can support a
single sharp linear fixed level.

The present theorem addresses a DIFFERENT question: can two fixed-anchor
affine stars synchronize many varying carries while one star's normalized
resultant differs from the other's by one fixed comparison value?

In the genuine cubic-motion sector the answer is no unless the two moving
directions are the same up to the trivial swap/reversal symmetry.

Thus the most natural affine model of cross-carry comparison-label reuse is
ruled out.

## 7. Interface with the A05 reuse dichotomy

Checkpoint 35 supplies a square pinned array whose central normalized
resultants are pairwise strongly separated.

If high right-side physical reuse across different carries produces a
second fixed chord/star and the reused partner motions organize on affine
lanes, then a repeated comparison value

rho_right(r)-rho_central(r)=constant

together with the shared exact carries falls under (15).

Therefore any nontrivial high-reuse obstruction must be genuinely

- nonlinear in the carry parameter,
- asynchronous/multi-parameter, or
- in a lower-degree degenerate motion sector.

That is a substantially narrower successor for the A05 cross-carry reuse
branch.
