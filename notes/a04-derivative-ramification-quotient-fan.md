> **SUPERSEDED REFINEMENT.**  The coarse nonsingular-derivative split below
> allowed high powers of finitely many discriminant primes.  This has since
> been sharpened in
> [a04-quadratic-derivative-congruence-pitch.md](a04-quadratic-derivative-congruence-pitch.md):
> for \(\Delta(P')\ne0\), *all* derivative-gcd primes lose only a fixed
> number of digits, so the final conclusion is
> \[
> D\le n^{2+o(1)}.
> \]
> Keep the derivation below as a historical intermediate step; do not use its
> weaker bad-prime alternative as the live frontier.

# A04: derivative-ramification refinement of the commensurate quotient lane

Status: **PROVED.**

The previous A04 inverse produced, on a near-full quotient-commensurate rich
subfan, a fixed modulus
[
Dge n^{1-o(1)}
]
such that

- (P(x)equiv rpmod D) for (n^{1-o(1)}) actual roots in one heavy
  score residue; and
- the unconditional cubic pitch satisfies
  [
  Q_0(D)le n^{1+o(1)}.
  ]

This note uses the derivative split already built into
`fixed-score-progression-square-mean.md` to sharpen that conclusion.

The surviving branch is forced into genuine (p)-adic ramification.

## 1. Split the dense root residue by derivative gcd

Fix the heavy score residue
[
P(x)equiv rpmod D
]
containing
[
m=n^{1-o(1)}
	ag{1}
]
actual roots.

For every such root define
[
g(x)=gcd(D,P'(x)).
]
There are only
[
D^{o(1)}=M^{o(1)}
]
possible divisors of (D), so one value (gmid D) occurs on a subset
[
Bsubset A,qquad |B|=n^{1-o(1)}.
	ag{2}
]

The derivative-dependent congruence-lane theorem gives the stronger pitch
[
oxed{
Q(D,g)
=
operatorname{lcm}left(Q_0(D),rac Dgight).
}
	ag{3}
]
The roots in (B) occupy only (M^{o(1)}) residue classes modulo
(Q(D,g)).

Thus one such lane contains (n^{1-o(1)}) roots.  Since the ambient root
height is (M=n^{2+o(1)}),
[
oxed{
Q(D,g)le n^{1+o(1)}.
}
	ag{4}
]

In particular
[
oxed{
rac Dgle n^{1+o(1)},
qquad
gge rac D{n^{1+o(1)}}.
}
	ag{5}
]

So a large commensurate quotient modulus can survive only if the same dense
root set has a comparably large derivative gcd.

## 2. Nonsingular derivative: the good-prime part of (g) is at most (n)

Write
[
P(X)=aX^3+bX^2+cX+d_0,
]
so
[
P'(X)=3aX^2+2bX+c.
]
Let
[
Delta_1=(2b)^2-4(3a)c=4b^2-12ac
	ag{6}
]
be the discriminant of the derivative.

Assume first
[
Delta_1
e0.
]

Let (mathcal S_P) be the fixed finite set of primes dividing
[
6aDelta_1.
]
Factor
[
g=g_{mathrm{bad}}g_{mathrm{good}},
]
where (g_{mathrm{bad}}) is supported on (mathcal S_P) and
((g_{mathrm{good}},6aDelta_1)=1).

For every prime power (ell^eVert g_{mathrm{good}}), the quadratic
congruence
[
P'(x)equiv0pmod{ell^e}
]
has at most two residue classes modulo (ell^e):

- modulo (ell), a root is simple because
  (ell
midDelta_1);
- Hensel lifting is unique along each root.

By CRT, all roots with
[
g_{mathrm{good}}mid P'(x)
]
lie in at most
[
2^{omega(g_{mathrm{good}})}
=
M^{o(1)}
]
residue classes modulo (g_{mathrm{good}}).

But every (xin B) satisfies (gmid P'(x)).  Hence the
(n^{1-o(1)}) roots in (B) occupy subpower many
(g_{mathrm{good}})-lanes.  One lane has (n^{1-o(1)}) roots, and
therefore
[
oxed{
g_{mathrm{good}}le n^{1+o(1)}.
}
	ag{7}
]

Combining (5) and (7),
[
oxed{
g_{mathrm{bad}}
ge
rac{D}{n^{2+o(1)}}.
}
	ag{8}
]

Consequences:

1. if
   [
   Dge n^{2+ho}
   ]
   for fixed (ho>0), then
   [
   g_{mathrm{bad}}ge n^{ho-o(1)};
   ]
   a fixed finite set of coefficient/discriminant primes carries a genuine
   power of the large quotient gcd;

2. if the fixed-bad-prime part is subpower, then necessarily
   [
   oxed{
   Dle n^{2+o(1)}.
   }
   	ag{9}
   ]

Thus for a cubic with nonsingular derivative, a commensurate quotient
modulus much larger than (n^2) is forced into finitely many fixed
ramified primes.

## 3. Singular derivative: square-critical cubics

Now suppose
[
Delta_1=0.
]
Over (mathbf Q), the derivative is a scalar multiple of a square:
after clearing one fixed denominator,
[
C,P'(x)=A(ux+v)^2
	ag{10}
]
for fixed nonzero integers (A,C,u,v).

Remove the fixed finite primes dividing (ACu) and write the remaining
part of (g) as (g_{mathrm{good}}).

For
[
ell^eVert g_{mathrm{good}},
]
the condition
[
ell^emid P'(x)
]
forces
[
ux+vequiv0
pmod{ell^{lceil e/2ceil}}.
]
Hence all such roots lie in one residue class modulo
[
R(g_{mathrm{good}})
=
prod_{ell^eVert g_{mathrm{good}}}
ell^{lceil e/2ceil}.
	ag{11}
]

The (n^{1-o(1)}) roots in (B) force
[
R(g_{mathrm{good}})
le n^{1+o(1)}.
]
Since
[
g_{mathrm{good}}
le
R(g_{mathrm{good}})^2,
]
we obtain
[
oxed{
g_{mathrm{good}}
le
n^{2+o(1)}.
}
	ag{12}
]

Together with (5), and away from fixed coefficient primes,
[
oxed{
Dle n^{3+o(1)}.
}
	ag{13}
]

For the pure cubic this is the natural square-critical ramification scale:
the derivative itself is quadratic-square rather than Hensel-simple.

## 4. Interpretation in the quotient-rich-fan problem

Recall how (D) arises.

On the quotient-commensurate branch of a rich outer triple fan,
[
D=gcd(k_i,k_j)
]
is fixed after a divisor pigeonhole and satisfies
[
Dge n^{1-o(1)}.
]

The previous root-lane theorem forced
[
Q_0(D)le n^{1+o(1)}.
]
The present theorem adds a second necessary condition:
there is a derivative gcd (gmid D) with
[
oxed{
gge D/n^{1+o(1)}
}
	ag{14}
]
on (n^{1-o(1)}) actual roots.

So the live commensurate branch is not merely a dense root progression.  It
is a **simultaneous score/derivative ramification carrier**.

For nonsingular derivative:
[
oxed{
Dle n^{2+o(1)}
quad	ext{or}quad
D/n^{2+o(1)}
	ext{ is supported on finitely many fixed bad primes}.
}
	ag{15}
]

For singular derivative:
[
oxed{
Dle n^{3+o(1)}
}
	ag{16}
]
away from fixed coefficient primes.

## 5. Strategic consequence

This sharply reduces the next search space.

### Nonsingular derivative

The only genuinely large (Dgg n^2) branch is fixed-prime-power
ramification at primes dividing (6aDelta_1).  Those primes are independent
of the input and of the first-prime colors.

### Singular derivative / pure cubic

The ramification is intrinsically square-critical and can persist up to
(Dsim n^3).  This is a genuinely different sector and should be attacked
with the pure-cubic square/valuation identities rather than generic Hensel
simplicity.

No claim is made that (15)--(16) close the full endpoint.  They turn the
quotient-commensurate fan into an explicit finite-prime / square-critical
ramification problem.
