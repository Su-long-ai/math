# B04 checkpoint 12 — exact closing-shape curves reduce to rooted gap trackers

**Status: PROVED exact irreducible-rooted dichotomy and uniform degree bound.**
Checkpoint 11 reduced every nontrivial closing-edge multiplier resonance, after a fixed three-edge prefix, to one of six exact shape equations of degree at most 24. This checkpoint pulls any such equation into the actual two-gap coordinates used by the rooted integer tracker.

## 1. Rooted physical coordinates

Let
\[ P(X)=aX^3+bX^2+cX+d,\qquad a\ne0, \]
and fix an exact nonzero native level t. For a closing edge
\[ e=(D,C,A,B), \]
root at x=A and write
\[ J=A-B,\qquad R=C-D,\qquad y=D. \]
Then B=x-J and C=y+R. Put
\[ G_x(J)=P(x)-P(x-J)-t. \]
The exact edge equation is equivalent to
\[ P(y+R)-P(y)=G_x(J). \]
Hence y lies on the quadratic
\[
E_x(J,R,y)
=3aR y^2+R(3aR+2b)y+R(aR^2+bR+c)-G_x(J)=0.
\tag{1}
\]

Note that G_x(0)=-t is nonzero.

## 2. The rooted quadratic is irreducible over Q(J,R)

The discriminant of (1) in y is
\[
\boxed{
\Delta_y
=R\left(12aG_x(J)+R(4b^2-12ac-3a^2R^2)\right).
}
\tag{2}
\]

The factor in parentheses specializes at R=0 to 12aG_x(J), a nonzero polynomial because t is nonzero. Therefore the R-adic valuation of the discriminant is exactly one:
\[ v_R(\Delta_y)=1. \]
A square in Q(J,R) has even valuation at every irreducible divisor. Thus the discriminant is not a square and
\[
\boxed{E_x(J,R,y)\text{ is irreducible in }\mathbf Q(J,R)[y].}
\tag{3}
\]

This is the key point: a closing-shape condition either contains the whole rooted physical quadratic, or its elimination is genuinely nonzero.

## 3. Pull back one exact resonance curve

Let F(alpha,L) be any one of checkpoint 11's six denominator-cleared closing-shape factors, with total degree d<=24. On the physical edge
\[
\alpha=J/R,\qquad
L=(B-D)/R=(x-J-y)/R.
\]
Define
\[
K_x(J,R,y)
=R^d F\!\left(J/R,(x-J-y)/R\right).
\tag{4}
\]
After clearing the fixed rational coefficients from the three-edge prefix, K_x is an exact integer polynomial in J,R,y of total degree at most d.

Now eliminate y:
\[
H_x(J,R)=\operatorname{Res}_y(E_x,K_x).
\tag{5}
\]

Because E_x is irreducible quadratic, exactly one of the following holds:

1. **Resonant rooted component:** E_x divides K_x in Q(J,R)[y]. Then H_x is identically zero and the entire rooted physical family lies on this resonance component.
2. **Nonresonant tracker:** E_x does not divide K_x. Then H_x is a nonzero exact polynomial, and every physical resonant closing edge satisfies H_x(J,R)=0.

This is an exact equality statement over characteristic zero; no mod-p lift is being inferred.

## 4. Uniform degree bound

E_x has y-degree 2 and coefficient degrees at most 3 in (J,R). K_x has y-degree at most d and coefficient degrees at most d. The Sylvester resultant is homogeneous of degree at most d in the coefficients of E_x and degree 2 in the coefficients of K_x. Therefore
\[
\deg_{J,R} H_x\le 3d+2d=5d\le120.
\tag{6}
\]

So every one of checkpoint 11's six closing-shape curves becomes either a resonant physical component or a supplied rooted two-gap tracker of absolute degree at most 120.

## 5. What is still required before using the divisor tracker

Equation (5) may contain powers of R coming from the degeneration of the quadratic at R=0. Remove such content and take the primitive part. The existing rooted tracker can then be invoked only after checking, factor by factor, that:
- the primitive tracker depends on J and is not vertical;
- its R=0 specialization is nonzero;
- that specialization is not divisible by G_x(J).

These are now finite checks on at most six degree-120 polynomials per fixed three-edge prefix. The only genuinely exceptional alternative is the explicit divisibility E_x | K_x.

## 6. Consequence for the current B04 program

Combining checkpoints 10-12 gives the exact hierarchy:
1. all-unity branch -> additive path voltage, with bounded closing multiplicity;
2. nontrivial early resonance -> one of three fixed-prefix resultants;
3. nontrivial closing resonance -> at most six rooted components;
4. every nonresonant closing component -> a genuine exact two-gap tracker of degree at most 120.

The next task is now sharply finite: compute the six remainders of K_x modulo E_x, classify when a remainder vanishes identically, and verify the primitive R=0 tracker tests in the nonresonant cases. B03's four-coordinate hypersurface avoidance can then be applied only after the prefix-dependence/menu size is accounted for.

No global cycle count or scalar-eighth closure is claimed.