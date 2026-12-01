# A08: the entire Choudhry critical family is divisor-limited in ordinary defect

Status: **PROVED structural obstruction.**

A03's critical-height harmonic-row countermodel uses the full two-parameter
Choudhry identity.  Its displayed subfamily has one fixed ordinary defect
(h_-=P+Q).  A natural attempted repair is to mix many anchor pairs
((P,Q)) on the same scalar level.

That repair cannot work: the whole architecture forces the ordinary defect
to divide the scalar level for **every integer cubic**.

## 1. Choudhry block

For integers (P,Q) and parameter (r), write
[
egin{aligned}
x&=2(P+Q)r^2+4Qr+Q,\
w&=2(P+Q)r^2+4Qr-P+2Q,\
y&=2(P+Q)r^2-(P-3Q)r-P,\
z&=2(P+Q)r^2+(P+5Q)r-P+2Q.
end{aligned}
]
Then
[
x^3-y^3-z^3+w^3=P^3+Q^3.
	ag{1}
]

Put
[
S=P+Q.
]
The two chord gaps are
[
j=x-y=S(r+1),qquad j'=z-w=Sr,
]
so
[
oxed{h:=x-y-z+w=j-j'=S.}
	ag{2}
]

## 2. Both lower moments are divisible by (h)

The cubic defect factors immediately:
[
ell_3
=P^3+Q^3
=(P+Q)(P^2-PQ+Q^2),
]
hence
[
oxed{hmidell_3.}
	ag{3}
]

For the square defect,
[
q=x^2-y^2-z^2+w^2
=j(x+y)-j'(z+w).
]
Using the gap formulas,
[
q
=Sigl((r+1)(x+y)-r(z+w)igr),
]
so
[
oxed{hmid q.}
	ag{4}
]

No asymptotics or genericity assumptions are involved.

## 3. Every integer cubic scalar level is divisible by (h)

Let
[
F(X)=aX^3+bX^2+cX+dinmathbf Z[X].
]
The signed four-root scalar level is
[
t_F=F(x)-F(y)-F(z)+F(w).
]
The constant term cancels and
[
t_F=aell_3+bq+ch.
]
By (3)--(4),
[
oxed{hmid t_F.}
	ag{5}
]

Thus this obstruction is not special to pure cubes.  It survives arbitrary
integer quadratic/linear perturbations and common translations encoded by
changing the cubic coefficients.

Integer common scaling also preserves the conclusion.

## 4. Fixed-level consequence

Fix one nonzero scalar level (t_F).
Every Choudhry block on that level has
[
hmid t_F.
]
Therefore the number of possible nonzero ordinary defects is at most the
signed divisor count:
[
oxed{
#{h:	ext{Choudhry block on level }t_F}
le 2	au(|t_F|).
}
	ag{6}
]

In the polynomial-height regime,
[
	au(|t_F|)=M^{o(1)}.
]
Hence the entire family, even after mixing **all** anchor pairs ((P,Q))
and all parameters (r), has only subpower ordinary-defect support on one
fixed level.

Main's genuine high branch instead requires polynomial support
[
{mathsf H}(t)ge n^{delta/2-o(1)}.
]
So the Choudhry critical-height obstruction can never be promoted into the
broad-(h) branch merely by mixing anchors.

## 5. Impact

This closes the most obvious attempt to combine:
- A03's critical-height harmonic-row obstruction, and
- A08's broad-(h) requirement.

The failure is structural rather than quantitative.

The current obstruction frontier is therefore sharper:

- the A03 Choudhry architecture reaches **critical height** but is
  intrinsically divisor-limited in (h);
- the A08.13 two-anchor extension reaches **broad (h)** but currently only
  at (Mll n^{10});
- the A08 critical modular-potential construction reaches
  **critical height + maximal modular aliasing** but does not impose one
  fixed exact scalar level.

A genuine countermodel to the live main residual must use a different
architecture that crosses all three barriers simultaneously.

Regression:
`experiments/a08_choudhry_defect_divisor_barrier.py`.
