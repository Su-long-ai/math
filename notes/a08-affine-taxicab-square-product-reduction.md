# A08: affine fixed-level compression reduces to a square-product taxicab condition

Status: **PROVED exact conditional reduction / computationally unresolved
Diophantine subproblem.**

A08.13 gives a broad-defect fixed-level family but with degree-six root
polynomials.  The most dangerous possible compression would be an affine
line of positive roots
[
X(t)=A+t,v
]
lying entirely on one nonzero cubic level.  Such a line would have height
(M=O(p)) after a first-prime lift and could therefore reach the critical
density scale after selecting only (asympsqrt p) records.

This note classifies exactly when such a line can occur for a prescribed
positive direction.

## 1. Cubic polar conditions

Write
[
F(x,y,z,w)=x^3-y^3-z^3+w^3.
]
Let
[
v=(a,b,c,d)inmathbf Q_{>0}^4
]
be a nontrivial positive zero direction,
[
oxed{a^3+d^3=b^3+c^3.}
	ag{1}
]
For a base point
[
A=(x,y,z,w),
]
expansion gives
[
F(A+t v)=F(A)+3tL_1+3t^2L_2+t^3F(v),
]
where
[
L_1=a x^2-b y^2-c z^2+d w^2,
]
[
L_2=a^2x-b^2y-c^2z+d^2w.
]
Therefore the whole affine line has constant cubic level iff
[
oxed{L_1=L_2=0.}
	ag{2}
]

## 2. Quotient by the radial solution

Put
[
r_1=x/a,quad r_2=y/b,quad r_3=z/c,quad r_4=w/d,
]
and weights
[
alpha=a^3,quad eta=-b^3,quad
gamma=-c^3,quad delta=d^3.
]
Equation (1) is
[
alpha+eta+gamma+delta=0,
]
while (2) becomes
[
sum omega_i r_i=0,qquad
sum omega_i r_i^2=0.
	ag{3}
]

Adding the same constant to all (r_i) only moves the base point along the
direction (v), so set (r_4=0).  Write
[
u=r_2,qquad s=r_3.
]
The linear equation gives
[
r_1=rac{b^3u+c^3s}{a^3}.
]
Substitution into the quadratic equation yields
[
oxed{
b^3(b^3-a^3)u^2
+2b^3c^3us
+c^3(c^3-a^3)s^2=0.
}
	ag{4}
]

Its discriminant is
[
egin{aligned}
Delta
&=4b^6c^6
-4b^3c^3(b^3-a^3)(c^3-a^3)\\
&=4a^3b^3c^3(b^3+c^3-a^3)\\
&=oxed{4(abcd)^3}.
end{aligned}
	ag{5}
]

Consequently a nonradial rational solution of (3) exists iff
[
oxed{abcd	ext{ is a rational square}.}
	ag{6}
]
For integer (a,b,c,d), this is simply the condition that their product is
a perfect square.

## 3. The resulting level is genuinely nonzero for a nontrivial taxicab direction

Suppose (1) is a nontrivial equality of unordered positive pairs.  On a
nonradial solution of (3), the constant level is
[
F(A)=sumomega_i r_i^3.
]
If this also vanished, then after (r_4=0) the first three weighted moments
of the three nonzero nodes would vanish.  Direct reduction by (4) gives the
same conclusion more explicitly: with (P=a^3,Q=b^3,R=c^3), setting
(s=1), the cubic moment modulo the quadratic relation is proportional to
[
P R(P-Q-R)igl((P+Q)u+R-Pigr).
]
The extra linear factor can vanish on (4) only when
[
P=Qquad	ext{or}quad P=R,
]
which makes the taxicab equality trivial up to swapping the two pairs.

Thus every nontrivial square-product direction gives a genuine rational
affine line on a **nonzero** level.

Also
[
a-b-c+d
e0
]
for a nontrivial positive taxicab equality: equality of both the first and
third power sums of two positive numbers forces the unordered pairs to be
equal.  Hence the ordinary defect varies linearly along the line.

## 4. Why one such direction would be dangerous for A08

Assume a nontrivial integer direction satisfying (1) and (6), and choose an
integer multiple of a rational base point (A_0) with
[
F(A_0)=C_0
e0.
]
For any large prime (p) outside a finite exceptional set, consider
[
A_p=pA_0
]
and the line
[
A_p+t v.
]
Its exact level is
[
p^3C_0,
]
so (p) is automatically a first-prime divisor.  Modulo (p), all roots
reduce to (t(a,b,c,d)).

If the fixed direction also avoids the finite local degeneracies
((h,q,R,Delta,Omega) and the exceptional secant slope), then for
(pequiv2pmod3) the cube map is bijective and a bounded-conflict greedy
selection gives (cp) distinct generic rows with globally injective cube
scores.  Selecting only (Kasympsqrt p) of them yields
[
n=4Kasympsqrt p,qquad M=O(p)asymp n^2,
]
while the exact ordinary defects vary linearly.

So a **generic square-product taxicab direction would produce precisely the
critical-height affine obstruction that A08.13 failed to reach.**

## 5. Exact finite search

The regression
`experiments/a08_affine_taxicab_square_product.py`
enumerates every positive equal-sum-of-two-cubes collision with all bases at
most (700).  It checks (5) exactly on every collision.

There are (949) unordered representation-pairs in this range, and none has
(abcd) a square.

This is evidence only, not a nonexistence theorem.

The first examples include
[
1^3+12^3=9^3+10^3
]
and
[
2^3+16^3=9^3+15^3;
]
their products are not squares.

## 6. Successor

The degree-one compression question is now isolated as a concrete
Diophantine problem:

> Does there exist a nontrivial positive integer solution
> [
> a^3+d^3=b^3+c^3
> ]
> with (abcd) a perfect square, preferably satisfying the finite A01
> generic direction conditions?

A positive answer would give a critical-height A08 countermodel.
A negative theorem would eliminate the entire affine route at once.

This condition is weaker than asking all four bases to be squares.  The
latter would be the famous unresolved equation
[
A^6+D^6=B^6+C^6,
]
so one should not silently replace (6) by that much stronger problem.
