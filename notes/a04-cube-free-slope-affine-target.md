# A04: the affine prime-cube target must retain the cube-free slope signature

Status: **PROVED obstruction / target refinement; conditional sharpness example.**

The current exact successor asks for a power saving for arbitrary polynomial-height
affine maps
[
qmapsto A_1q+B_1,qquad qmapsto A_2q+B_2
]
inside prime-times-cube sets.  That formulation is too broad: even with
strong relative-LCM dispersion, it has a natural Bateman--Horn-sized
countermodel.  The actual A04 coefficients have an extra cube-free signature
which excludes that model.  The successor must retain this signature.

## 1. Actual coefficient class

On a fixed outer triple, the exact equations are
[
T_i-S=d_i q_i,qquad
d_i=arepsilon_i c_i,quad
q_i=p_i r_i^3,
]
where each (c_i) is positive and cube-free.  Eliminating (S) gives
[
d_0q_0-d_iq_i=T_0-T_i.
]
Thus the affine slope from (q_0) to (q_i) is
[
A_i=rac{d_0}{d_i}
=rac{arepsilon_0c_0}{arepsilon_ic_i}.
	ag{1}
]
The shifts are not arbitrary either: they are the actual pair-score
differences (T_0-T_i), divided by the corresponding fixed coefficient.

### Cube-free slope lemma

If (c,c') are positive cube-free integers and (c/c') is a rational
cube, then (c=c').

Indeed, for every prime (ell),
[
v_ell(c/c')in{-2,-1,0,1,2}.
]
If (c/c'=u^3) with (uinmathbb Q), every valuation is divisible by
three, hence every valuation is zero.

Consequently, for signed coefficients (d=arepsilon c),
[
rac{d}{d'}in(mathbb Q^	imes)^3
quadLongrightarrowquad
c=c',quad rac d{d'}in{1,-1}.
	ag{2}
]
So the actual A04 slope is either a non-cube rational or exactly (+1) or
(-1).  A nontrivial integral cube slope (C^3>1) cannot occur.

## 2. A sharp obstruction to the unrestricted affine formulation

Let (R,C,D) be positive integers with (gcd(C,D)=1).  For a prime (p)
such that (p,p+2,p+8) are all prime, set
[
q_0=pR^3,
]
[
q_1=(p+2)(CR)^3,qquad
q_2=(p+8)(DR)^3.
]
Then the three values are prime times cubes and satisfy the fixed affine
relations
[
oxed{
q_1=C^3q_0+2C^3R^3,qquad
q_2=D^3q_0+8D^3R^3.
}
	ag{3}
]

Their cube-core relative LCM is
[
rac{operatorname{lcm}(R^3,(CR)^3,(DR)^3)}{R^3}
=(CD)^3.
	ag{4}
]
Choose (C,D) coprime with ((CD)^3ge n^{1/9}), for example
(CDasymp n^{1/27}).  The affine coefficients and shifts in (3) still
have polynomial height, and the relative-LCM expansion is at least the
one appearing in the A04 hard sector.

The three linear prime forms (X,X+2,X+8) are admissible: no prime modulus
covers all three residue classes.  The Bateman--Horn conjecture therefore
predicts
[
#{pasymp n^2:p,p+2,p+8	ext{ all prime}}
asymp rac{n^2}{(log n)^3}
=n^{2-o(1)}.
	ag{5}
]
Thus a power-saving theorem for *arbitrary* polynomial-height affine
prime-cube matchings, even with the relative-LCM condition (4), would
contradict this standard prime-tuples prediction.

This is a conditional obstruction, not an unconditional counterexample to
the Goldbach argument.

## 3. Why this model does not attach to the actual A04 fan

The slopes in (3) are (C^3,D^3).  By (2), a nontrivial cube slope cannot
be the ratio of the actual signed cube-free coefficients
(arepsilon_0c_0/(arepsilon_ic_i)).

The construction also chooses its shifts freely, whereas the actual shifts
are constrained to be the pair-score differences of one fixed rich outer
triple.

Therefore the unrestricted affine-matching statement is the wrong theorem
to attack.  It forgets precisely the two pieces of arithmetic provenance
that distinguish the real problem.

## 4. Correct refined successor

After fixing the signs and cube-free coefficients, prove a power saving for
the actual family
[
q_i=p_ir_i^3,qquad
d_0q_0-d_iq_i=T_0-T_i,
qquad d_i=arepsilon_i c_i,
	ag{6}
]
with the (T_i) genuine cubic pair scores.

Split it into two branches.

### Branch A: equal cube-free coefficients

If (c_0=c_i), then the slope is exactly (+1) or (-1).

- Equal signs give a shifted prime-cube relation (q_i=q_0+B_i).
- Opposite signs give a reflected relation (q_i=-q_0+B_i).

For every pair of rows,
[
gcd(r_i,r_j)^3mid T_i-T_j.
	ag{7}
]
The pairwise common cube factors are therefore divisors of fixed physical
pair-score differences.  The next attack is to fix this divisor pattern,
remove the common factors, and study the resulting primitive shifted
prime-cube equations.

### Branch B: unequal cube-free coefficients

If (c_0
e c_i), the slope (d_0/d_i) is not a rational cube.  Choose a
prime (ell) at which
[
v_ell(c_0/c_i)
otequiv0pmod3.
]
The corresponding valuation cannot be absorbed into the cube cores.  This
is a finite-prime signature absent from the unrestricted problem.  The next
attack is to exploit it in the two affine relations simultaneously, after
pigeonholing the finitely many possible (ell)-adic valuation patterns.

## 5. Consequence for A04

The previous exact successor in the affine-prime-cube note was too broad.
It must not be cited as a standalone theorem target.

The live target is now the **cube-free-slope, physical-shift affine matching**
(6).  The conditional construction (3) is retained as a permanent
obstruction to any proof that uses only polynomial coefficient height,
prime-times-cube membership, and relative-LCM dispersion.

This refinement preserves the genuine A04 arithmetic information instead
of imposing an artificial global bound on a much larger class of affine
systems.
