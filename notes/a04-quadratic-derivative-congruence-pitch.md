# A04: sharp quadratic-derivative congruence pitch

Status: **PROVED.**

This note sharpens
`a04-derivative-ramification-quotient-fan.md`.

The earlier coarse split allowed high powers of the finitely many primes
dividing the derivative discriminant to remain exceptional.  For a fixed
quadratic with **nonzero** discriminant, those powers also lose only a fixed
amount of congruence pitch.  Therefore the whole derivative gcd, including
the bad-prime part, is at most (n^{1+o(1)}) on a dense physical root
family.

Applied to the A04 commensurate quotient modulus, this gives the clean bound
[
oxed{Dle n^{2+o(1)}}
]
for every fixed cubic whose derivative has nonzero discriminant.

## 1. Fixed quadratic congruence lemma

Let
[
Q(X)=AX^2+BX+Cinmathbf Z[X],qquad A
e0,
]
with
[
Delta=B^2-4AC
e0.
]

There is a fixed integer (C_Qge1), depending only on (Q), with the
following property.

For every positive integer
[
m=prod_p p^{e_p}
]
of polynomial height, the solutions of
[
Q(x)equiv0pmod m
	ag{1}
]
occupy at most
[
m^{o(1)}
]
residue classes modulo an integer
[
m_*=prod_p p^{max(0,e_p-c_p)}
	ag{2}
]
where the constants (c_pge0) vanish for all but finitely many primes and
satisfy
[
prod_p p^{c_p}=C_Q.
]
In particular
[
oxed{
m_*ge m/C_Q.
}
	ag{3}
]

Thus, up to a fixed constant loss in pitch, a fixed nonsingular quadratic
congruence is Hensel-thin at **every** prime, including primes dividing its
discriminant.

## 2. Local proof by completing the square

Use
[
oxed{
(2Ax+B)^2-Delta
=
4A,Q(x).
}
	ag{4}
]

Fix a prime (p), write
[
e=v_p(m),qquad
alpha=v_p(2A),qquad
gamma=v_p(4A),qquad
s=v_p(Delta).
]
If
[
p^emid Q(x),
]
then with
[
Y=2Ax+B
]
we have
[
Y^2equivDeltapmod{p^{e+gamma}}.
	ag{5}
]

The numbers (alpha,gamma,s) are fixed once (Q) is fixed.

If
[
e+gammale s+O_Q(1),
]
we lose the entire (p)-power into the fixed constant (c_p).

Otherwise the modulus in (5) exceeds the exact (p)-adic valuation of
(Delta).

If (s) is odd, no solution exists once the modulus exponent is larger
than (s).

If (s=2h) is even, every solution has
[
v_p(Y)=h.
]
Writing
[
Y=p^h u,qquad Delta=p^{2h}delta,qquad p
middelta,
]
reduces (5) to
[
u^2equivdelta
pmod{p^{e+gamma-2h}}.
	ag{6}
]

For odd (p), a unit square congruence has at most two Hensel branches.
For (p=2), it has at most four branches after losing an absolute bounded
number of 2-adic digits.

Hence (Y) lies in (O_Q(1)) classes modulo
[
p^{e+gamma-h-O_Q(1)}.
]
Since
[
Y=2Ax+B
]
and (v_p(2A)=alpha), the integer (x) lies in (O_Q(1)) classes modulo
[
p^{e-O_Q(1)}.
	ag{7}
]

Choose (c_p) larger than this fixed local loss.  For primes not dividing
[
2ADelta,
]
one may take (c_p=0): the usual simple-root Hensel theorem gives at most
two classes modulo (p^e).

CRT proves the global statement.

The number of global lane choices is at most
[
O_Q(1)^{omega(m)}=m^{o(1)}
]
for polynomial-height (m).

## 3. Dense integer roots force (mle n)

Suppose a set
[
Bsubset[1,M]capmathbf Z
]
with
[
|B|=n^{1-o(1)},qquad M=n^{2+o(1)}
]
satisfies
[
mmid Q(x)
qquad(xin B).
	ag{8}
]

By Sections 1--2, (B) lies in (m^{o(1)}) residue classes modulo
(m_*ge m/C_Q).

One such lane contains (n^{1-o(1)}) roots, but a residue class modulo
(m_*) has at most
[
1+rac M{m_*}
]
integers in ([1,M]).  Therefore
[
m_*
le n^{1+o(1)},
]
and hence
[
oxed{
mle n^{1+o(1)}.
}
	ag{9}
]

This conclusion includes all fixed discriminant primes; there is no
power-sized bad-prime escape when (Delta
e0).

## 4. Apply to the derivative of a cubic

Let
[
P(X)=aX^3+bX^2+cX+d_0,
]
so
[
P'(X)=3aX^2+2bX+c
]
has discriminant
[
Delta_1=4b^2-12ac.
]

Assume
[
oxed{Delta_1
e0.}
]

On A04's quotient-commensurate near-full fan, the derivative refinement
already produces

- a common quotient divisor
  [
  Dge n^{1-o(1)};
  ]
- (n^{1-o(1)}) physical roots with one fixed
  [
  g=gcd(D,P'(x));
  ]
- and the stronger pitch
  [
  Q(D,g)=operatorname{lcm}(Q_0(D),D/g)
  le n^{1+o(1)}.
  ]

In particular
[
rac Dgle n^{1+o(1)}.
	ag{10}
]

Every root in the selected dense subfamily satisfies
[
gmid P'(x).
]
Applying (9) to the fixed nonsingular quadratic (P') gives
[
oxed{
gle n^{1+o(1)}.
}
	ag{11}
]

Multiplying (10) and (11),
[
oxed{
Dle n^{2+o(1)}.
}
	ag{12}
]

This is the sharp current modulus range for the commensurate quotient branch
of every cubic with nonsingular derivative.

## 5. Contrast with the square-critical case

If
[
Delta_1=0,
]
the derivative is a rational scalar times a square after a fixed affine
change.  Then the best universal pitch from
[
gmid P'(x)
]
is of square-root size:
[
asymp g^{1/2}
]
rather than (g).

A dense (n^{1-o(1)})-root family therefore only forces
[
gle n^{2+o(1)}.
]
Together with (D/gle n^{1+o(1)}), this leaves
[
oxed{
Dle n^{3+o(1)}.
}
	ag{13}
]

Thus the quotient-commensurate endpoint now has an intrinsic dichotomy:

[
oxed{
egin{array}{ll}
Delta(P')
e0:&Dle n^{2+o(1)},\[2mm]
Delta(P')=0:&Dle n^{3+o(1)}.
end{array}}
	ag{14}
]

The second line is exactly the affine-pure-cube / square-critical sector.

## 6. Strategic consequence

This supersedes the weaker “fixed bad primes may carry a large part of
(D)” alternative in the previous derivative note for nonsingular
derivatives.

There is no such unbounded bad-prime escape: the discriminant valuations are
fixed, so they cost only a fixed number of (p)-adic digits.

The remaining tasks are therefore much narrower:

- **nonsingular derivative:** study
  [
  n^{1-o(1)}le Dle n^{2+o(1)};
  ]
- **square-critical derivative:** study
  [
  n^{1-o(1)}le Dle n^{3+o(1)}
  ]
  with the extra affine-pure-cube root-divisor structure.

No generic graph inverse remains in either branch.
