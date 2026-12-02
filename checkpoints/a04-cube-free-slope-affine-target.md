# A04 checkpoint: cube-free slope signature blocks generic affine prime-cube attacks

**PROVED.**

Actual A04 prime-cube lifts satisfy
[
T_i-S=d_i p_i r_i^3,qquad d_i=arepsilon_i c_i,
]
with (c_i) cube-free.  Hence the affine slopes are (d_0/d_i).  A ratio
of two signed cube-free integers is a rational cube only when it is (+1)
or (-1) (the unsigned cube-free parts must be equal).

The unrestricted affine prime-cube problem is too broad.  For coprime
(C,D), the family
[
q_0=pR^3,quad
q_1=(p+2)(CR)^3,quad
q_2=(p+8)(DR)^3
]
satisfies
[
q_1=C^3q_0+2C^3R^3,qquad
q_2=D^3q_0+8D^3R^3,
]
and has relative cube-core LCM ((CD)^3).  With ((CD)^3ge n^{1/9}),
the Bateman--Horn conjecture predicts (n^{2-o(1)}) examples.  This shows
that arbitrary affine slopes plus LCM dispersion do not imply a power
saving.

The model is excluded from the actual A04 coefficient class because
(C^3,D^3) are nontrivial cube slopes.  The correct successor must retain
both:
1. the signed cube-free slope (d_0/d_i);
2. the fact that the affine shifts are actual pair-score differences
   (T_0-T_i).

New target split:
- equal cube-free parts: shifted/reflected prime-cube equations, with
  (gcd(r_i,r_j)^3mid T_i-T_j);
- unequal cube-free parts: a fixed prime valuation with nonzero residue
  modulo 3, to be used as an extra local constraint.

Proof and conditional obstruction:
[notes/a04-cube-free-slope-affine-target.md](../notes/a04-cube-free-slope-affine-target.md).
Finite regression:
[experiments/a04_prime_cube_affine_obstruction.py](../experiments/a04_prime_cube_affine_obstruction.py).
