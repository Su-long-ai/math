# A08: degree-six rigidity inside the two-anchor Choudhry monomial ansatz

Status: **PROVED template-level rigidity.**

The broad-defect family in
`a08-broad-defect-four-cube-lift.md` has root polynomials of degree six.
This note asks whether the same mechanism can be compressed simply by
replacing the powers of the parameter in the Choudhry ansatz.

The answer is no: **degree six is optimal inside the entire monomial
two-anchor template below.**

## 1. General template

Fix nonzero rational integers/parameters (A,B,C), put
[
S=A+B,qquad D=A^2-B^2,
]
and assume
[
S
e0,qquad D
e0.
]
For integers
[
age1,qquad bge0,
]
consider
[
X_1=A-r^a m(r),qquad X_2=B+r^a m(r),
]
[
X_3=m(r)+Cr^b,qquad X_4=-Cr^b.
	ag{1}
]
A direct expansion gives
[
X_1^3+X_2^3+X_3^3+X_4^3-(A^3+B^3)=m(r)Q(r,m),
]
where
[
oxed{
Q=m^2+3(Sr^{2a}+Cr^b)m+3(-Dr^a+C^2r^{2b}).
}
	ag{2}
]

The zero root (m=0) is the trivial constant-sum branch.  We ask for a
nonconstant polynomial root
[
m(r)inmathbf Q[r]
]
of (Q=0), because then the ordinary signed sum is
[
X_1+X_2+X_3+X_4=S+m(r),
]
so broad ordinary defect requires precisely such a nonconstant (m).

## 2. The linear-power attempt (a=1) is impossible

The discriminant of (2) is
[
Delta=
9S^2r^{4a}+18SCr^{2a+b}-3C^2r^{2b}+12Dr^a.
	ag{3}
]

Set (a=1).

If (bge1), the lowest power of (r) in (3) is
[
12Dr,
]
because (D
e0).  Thus (r=0) is a zero of odd multiplicity one.
A square in (mathbf Q[r]) cannot have an odd-order zero, so (Delta)
is not a square.

If (b=0) and (C
e0), then
[
Delta(0)=-3C^2<0,
]
so it cannot be the square of a rational polynomial.  If (C=0), the
lowest term again is (12Dr).

Hence
[
oxed{a=1	ext{ admits no nonconstant polynomial branch when }D
e0.}
	ag{4}
]

This rules out the most obvious degree-three compression.

## 3. A degree ledger for all possible degree-(le5) roots

Let
[
d=deg mge1.
]
The five terms in (2) have possible top degrees
[
2d,qquad 2a+d,qquad b+d,qquad a,qquad 2b.
	ag{5}
]
If one of these degrees is strictly larger than all the others, its leading
coefficient cannot cancel.  Therefore the maximum in (5) must occur at
least twice.

If every (X_i) in (1) had degree at most five, then
[
a+dle5.
	ag{6}
]

For (a=2), (6) gives (dle3).  Checking (5), the **only** possible
degree tie is
[
oxed{(b,d)=(3,2).}
	ag{7}
]

For (a=3), one has (dle2), and the only possible tie is
[
oxed{(b,d)=(4,2).}
	ag{8}
]

For (a=4), one has (dle1), and there is no possible top-degree tie.
For (age5), every nonconstant (m) already makes (a+dge6).

Thus only (7) and (8) require coefficient checks.

## 4. The (a=2,b=3,d=2) candidate contradicts the next coefficient

Write
[
m=ur^2+vr+w,qquad u
e0.
]
Substitute in
[
m^2+3(Sr^4+Cr^3)m+3(-Dr^2+C^2r^6)=0.
]
The (r^6) coefficient gives
[
u=-rac{C^2}{S}.
]
The (r^5) coefficient then gives
[
v=rac{C^3}{S^2}.
]
The constant coefficient gives
[
w^2=0,
qquad w=0.
]
But the (r^3) coefficient is now
[
2uv+3Cw
=
-rac{2C^5}{S^3},
]
which is nonzero when (C,S
e0).  Contradiction.

So (7) does not occur.

## 5. The (a=3,b=4,d=2) candidate also contradicts the next coefficient

Again write
[
m=ur^2+vr+w.
]
Now
[
m^2+3(Sr^6+Cr^4)m+3(-Dr^3+C^2r^8)=0.
]
The (r^8,r^7,r^6) coefficients successively give
[
u=-rac{C^2}{S},qquad
v=0,qquad
w=rac{C^3}{S^2}.
]
The (r^4) coefficient is then
[
u^2+3Cw
=
rac{4C^4}{S^2}
e0,
]
again a contradiction.

Thus (8) does not occur.

## 6. Degree-six lower bound and sharpness

Combining Sections 2--5:
[
oxed{
max_ideg X_ige6
}
	ag{9}
]
for every nonconstant polynomial branch of the monomial two-anchor ansatz
(1) with (S,D,C
e0).

The A08.13 construction attains equality.  It is the case
[
a=2,qquad b=1,qquad C^2=D,
]
for which
[
Q=migl(m+3r(Sr^3+C)igr)
]
and the nonzero root is
[
m=-3r(Sr^3+C),
]
of degree four; hence (r^2m) has degree six.

Therefore the degree-six broad-defect lift is not an artifact of a poor
choice of monomial exponents.  Any substantial height improvement must use a
different algebraic architecture, not merely retune the original
two-anchor Choudhry template.

## 7. Impact

This does **not** prove a global degree-six lower bound for all fixed-level
four-cube polynomial identities.  It closes one broad and natural
compression class.

The A08 successor is now sharper:

- search genuinely different degree (3)--(5) identities, not monomial
  variants of (1); or
- prove a wider algebraic rigidity theorem for low-degree fixed-level curves.

Regression:
`experiments/a08_two_anchor_degree_barrier.py`.
