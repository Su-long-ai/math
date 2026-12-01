# A08: the separated-resultant family also carries generic first-prime secants

Status: **PROVED (local first-prime obstruction).**

This strengthens
[a08-parametric-separated-resultant-obstruction.md](a08-parametric-separated-resultant-obstruction.md)
using the current main-branch interface
`generic-first-prime-smooth-secants.md`.

It does **not** reproduce the heavy-mass abundance or prove that the marked
prime lies in every dyadic scale required by the inverse theorem.  It proves
that the new first-prime *local algebraic* conditions are compatible with the
previous separated-resultant countermodel.  Therefore the remaining
first-prime argument must use scale, abundance, weights, or cross-prime
incidence; a pointwise generic-secant contradiction is impossible.

## 1. Start with the same collision family

Let
[
T(m)=3367+35929m^3
]
and use
[
B_1=(15,2,2m,33m),qquad
B_2=(16,9,15m,34m).
]
Both (+--+) blocks have scalar score (T(m)).

For (B_1), write its two signed chords as
[
(x,y)=(15,2),qquad (z,w)=(2m,33m).
]
Then
[
d_1=13,quad s_1=17,quad v_1=221,quad
omega_1=15^3-2^3=3367,
]
and
[
d_2=-31m,quad s_2=35m,quad v_2=-1085m^2,quad
omega_2=(2m)^3-(33m)^3=-35929m^3.
]
Thus
[
T(m)=omega_1-omega_2.
]

The output invariants are
[
h=13+31m,qquad q=221+1085m^2,
]
and the secant determinant is
[
Delta=d_1v_2-d_2v_1
      =-403m(35m-17).
]

## 2. Force an actual moving prime mark

Fix a prime
[
pequiv2pmod3.
]
Then (gcd(3,p-1)=1), so the cube map is a bijection on
(mathbf F_p).  If (p
mid35929), the congruence
[
35929u^3+3367equiv0pmod p 	ag{1}
]
has a unique solution (u=u_p).

Let
[
Q=241842532656270
]
be the modulus from the previous obstruction note.  For every
(p
mid Q), CRT gives infinitely many positive integers (m) with
[
mequiv1pmod Q,qquad mequiv u_ppmod p. 	ag{2}
]
The first congruence preserves every separated-resultant and nondividing
cross-gap conclusion of the previous note.  The second gives
[
pmid T(m),
]
so
[
omega_1equivomega_2equiv r:=3367pmod p.
]

## 3. Only finitely many primes can cause a generic-secant failure

For (B_1), define the bad-factor polynomials
[
egin{aligned}
G_1(m)=;&m(m-1)(15-2m)(15-33m)(2-33m)\
&cdot(13+31m)(221+1085m^2)(35m-17)E(m),
end{aligned}
]
where
[
E(m)=(13+31m)^2+3(17-35m)^2.
]
The factors respectively exclude:
- collisions among the four root residues;
- (hequiv0);
- (qequiv0);
- (Deltaequiv0);
- the exceptional secant directions (1+3mu^2=0), where
  [
  mu=rac{s_1-s_2}{d_1-d_2}
      =rac{17-35m}{13+31m}.
  ]

Every factor of (G_1) is coprime to (T) over (mathbf Q[m]).
For reproducibility, the relevant nonzero resultants are
[
egin{array}{c|r}
g(m)&operatorname{Res}(T,g)\ hline
m&-3367\
m-1&-39296\
15-2m&121287311\
15-33m&242260254\
2-33m&121287311\
13+31m&-21370284\
221+1085m^2&28413949623628426\
35m-17&-320879302\
E(m)&301624924287165696.
end{array}
]
Let (mathcal S) be the finite set of primes dividing
[
6Qcdot3367cdot35929
]
or any integer in this resultant table.

For every prime
[
pequiv2pmod3,qquad p
otinmathcal S,
]
equation (1) has its unique root (u_p), and no root of (T) modulo
(p) can be a root of any factor of (G_1).  Hence every CRT lift
(2) satisfies
[
G_1(m)
otequiv0pmod p. 	ag{3}
]

There are infinitely many primes (pequiv2pmod3), and deleting the
finite set (mathcal S) leaves infinitely many choices.

## 4. Verification of the current generic first-prime interface

Take (pequiv2pmod3), (p
otinmathcal S), and a CRT lift (m).

### Distinct roots and six nonzero score contrasts

The four root residues
[
15,;2,;2m,;33m
]
are pairwise distinct modulo (p) by (3).  Since (xmapsto x^3) is
bijective modulo (p), their four cubic values are also pairwise
distinct.  Therefore all six root-score contrasts are nonzero.

### Common nonzero chord score

By construction,
[
15^3-2^3equiv(2m)^3-(33m)^3equiv r=3367
otequiv0pmod p.
]
Thus the two chord points lie on the same nonzero score cubic.

### Nonzero output invariants

Equation (3) gives
[
h
otequiv0,qquad q
otequiv0,qquad
Delta
otequiv0pmod p.
]
All four cross differences are nonzero, so the raw resultant
[
R=(15-2)(15-2m)(33m-2)(33m-2m)
]
is also a unit modulo (p).

### Smooth score cubic

For (P(X)=X^3), the chord cubic is
[
C_r:quad d^3+3ds^2-4r=0.
]
For (p
mid6) and (r
e0), it is smooth: an affine singular point
would have
[
6ds=0,qquad 3(d^2+s^2)=0.
]
If (d=0), the curve equation gives (r=0), impossible.  Hence
(d
e0), so (s=0), and then (d=0), again impossible.  The points
at infinity are smooth by the same standard derivative check used on
main.

The two actual chord points are
[
(13,17),qquad(-31m,35m)
]
on (C_r(mathbf F_p)), and they are distinct because (h
e0).

### Generic secant direction

The main branch permits deletion of the exceptional directions
(1+3mu^2=0).  Here
[
1+3mu^2
=rac{(13+31m)^2+3(17-35m)^2}{(13+31m)^2}
=rac{E(m)}{h^2},
]
which is nonzero by (3).

Thus (B_1) satisfies the full current **local** generic first-prime
secant conditions:
[
pmid T,qquad
p
mid hqRDelta,
]
the six score contrasts are nonzero, the common score cubic is smooth,
and the secant avoids the bounded exceptional slope used on main.

## 5. Compatibility with the separated-resultant obstruction

Because every CRT lift still obeys
[
mequiv1pmod Q,
]
the previous note applies unchanged to the pair (B_1,B_2):
[
|R_1-R_2|>41232m^3,
]
[
gcd(|R_1|,|R_2|)=m,
]
[
rac{min(|R_1|,|R_2|)}
{gcd(|R_1|,|R_2|)}
ge12896m^2,
]
and no cross-gap of either block divides the partner resultant.
The full eight-root public predicate also remains valid.

Therefore **generic smooth first-prime secant geometry does not by itself
contradict the cleaned separated-resultant off-diagonal**.

## 6. Concrete certificate

For example (p=101) is outside the displayed bad set.  The unique solution
of (1) is
[
u_{101}=54.
]
One CRT solution of
[
mequiv1pmod Q,qquad mequiv54pmod{101}
]
is
[
m=9915543838907071.
]
For this pair,
[
(h,q,R,Delta)equiv(71,54,54,41)pmod{101},
]
the two chord points are
[
(13,17),qquad(43,72)pmod{101},
]
and their secant slope is (mu=86), with
[
1+3mu^2equiv70
otequiv0pmod{101}.
]

## 7. Strongest surviving replacement

The following stronger pointwise forcing shape is now refuted:

> cleaned public separated-resultant conditions + a generic smooth
> first-prime secant mark (Rightarrow) no collision.

What remains plausible is necessarily global.  A useful theorem must exploit
at least one of:
1. the **required first-prime scale and heavy-mass abundance**;
2. simultaneous behavior across **many distinct first primes**;
3. common-level popularity / exact energy;
4. signed or incidence cancellation across many generic secants.

The next A08 target is a many-record/common-level model with generic prime
marks, or a counterexample to a proposed cross-prime dispersion statement.
