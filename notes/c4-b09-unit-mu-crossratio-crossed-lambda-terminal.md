# C4 / B09 principal: unit mu cross-ratio is a crossed-lambda five-root terminal

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED. On the clean fixed-increment ladder, if the symmetric B09 (mu)-kernel has unit cross-ratio, then B09 principality forces one of two crossed one-chord (lambda)-collisions. Each crossed collision is a legal q-side five-root terminal on the bank-first globally root-injective carrier. Hence a surviving dimension-two principal escape cannot be explained by a rank-one / vertex-gauge factorization of (mu).

This sharpens
`c4-l2-b09-lambda-mu-crossratio.md`
and uses the q-side lambda supplier from
`five-root-derivative-boundary-lambda-supplier.md`.

---

## 1. Clean principal ladder

Let
[
E=(a,b),qquad F=(a',b')
]
be two root-disjoint physical transitions with the same exact nonzero increment
[
d(b)-d(a)=d(b')-d(a')=D.
]

Work at the bank-first good prime
[
pmid D
]
on the globally (p)-root/score-injective clean chart.

For a chord state (c), write
[
lambda(c)=rac{Q_kappa(c)}{j(c)}pmod p.
]

The exact antisymmetric B09 factorization gives, on the all-nonzero chart,
[
rac{
(lambda(b)-lambda(a))
(lambda(b')-lambda(a'))
}{
(lambda(a')-lambda(a))
(lambda(b')-lambda(b))
}
=
rac{
mu(a,b)mu(a',b')
}{
mu(a,a')mu(b,b')
}
pmod p
	ag{1}
]
whenever the ladder is B09 principal.

All four side lambda collisions in the denominators/numerators of (1) are already paid by the existing q-side lambda supplier, so the genuinely live principal lane may assume those four factors are nonzero.

---

## 2. Unit lambda cross-ratio factorizes into crossed collisions

For arbitrary scalars
[
x_1,x_2,x_3,x_4
]
one has the exact identity
[
oxed{
(x_2-x_1)(x_4-x_3)
-
(x_3-x_1)(x_4-x_2)
=
-(x_1-x_4)(x_2-x_3).
}
	ag{2}
]

Apply
[
(x_1,x_2,x_3,x_4)
=
(lambda(a),lambda(b),lambda(a'),lambda(b')).
]

Therefore
[
oxed{
operatorname{CR}_lambda=1
Longleftrightarrow
(lambda(a)-lambda(b'))
(lambda(b)-lambda(a'))=0.
}
	ag{3}
]

So unit projective lambda cross-ratio is not a generic four-point configuration.  It is exactly the union of the two crossed lambda-collision lanes
[
oxed{
lambda(a)=lambda(b')
quad	ext{or}quad
lambda(b)=lambda(a').
}
	ag{4}
]

No geometric irreducibility is involved.

---

## 3. A crossed lambda collision is still a five-root terminal

The q-side lambda supplier is not restricted to one of the four literal side pairs of the ladder.

### Case A: (lambda(a)=lambda(b'))

Take the complete source transition
[
E=(a,b).
]
Its four physical roots are known, hence the residue
[
lambda(a)
]
is prefix-visible.

Expose one endpoint (z) of the target chord (b'=(z,w)).  The equality
[
lambda(b')=lambda(a)=:lambda_*
]
gives
[
Q_kappa(z,w)=lambda_*(z-w).
]
Equivalently
[
oxed{
w^2+(z+lambda_*)w+
(z^2+kappa-lambda_*z)
equiv0pmod p.
}
	ag{5}
]

Thus (w) lies in at most two residue classes.  Global (p)-root injectivity gives (O(1)) retained physical mates.

Once (b') is fixed, the exact common transition increment gives
[
d(a')=d(b')-D.
	ag{6}
]
On the clean nonzero chord row, the exact binary cubic pair-score theorem leaves only
[
M^{o(1)}
]
choices for the ordered chord (a').

Hence
[
oxed{
E	ext{ complete}
+	ext{ one endpoint of }b'
+lambda(a)=lambda(b')
Longrightarrow
M^{o(1)}
	ext{ completions of }F.
}
	ag{7}
]

This is literally a five-root terminal.

### Case B: (lambda(b)=lambda(a'))

Use the same complete source transition (E), expose one endpoint of (a'), recover its mate from the quadratic analogue of (5), and then recover (b') from
[
d(b')=d(a')+D.
]

Again
[
oxed{
lambda(b)=lambda(a')
Longrightarrow
M^{o(1)}
	ext{ target completions after five roots.}
}
	ag{8}
]

Thus both crossed collision lanes in (4) are already paid by the same physical q-side supplier as the ordinary side collisions.

---

## 4. Unit mu cross-ratio is therefore paid

Define
[
operatorname{CR}_mu
=
rac{
mu(a,b)mu(a',b')
}{
mu(a,a')mu(b,b')
}.
	ag{9}
]

Suppose the ladder is principal and
[
oxed{
operatorname{CR}_mu=1pmod p.
}
	ag{10}
]

Equation (1) gives
[
operatorname{CR}_lambda=1.
]
By (3)--(8), the edge lies in a crossed q-lambda five-root terminal.

Therefore
[
oxed{
	ext{B09 principal}
+operatorname{CR}_mu=1
Longrightarrow
	ext{paid five-root lane}.
}
	ag{11}
]

No exact lift of the modular equality is required.

---

## 5. Rank-one / vertex-gauge mu degeneracy cannot support the residual

Suppose on a proposed principal escape component the symmetric kernel factors as
[
mu(c,d)=g(c)g(d)
	ag{12}
]
with all displayed factors nonzero.

Then automatically
[
operatorname{CR}_mu
=
rac{
g(a)g(b),g(a')g(b')
}{
g(a)g(a'),g(b)g(b')
}
=1.
]

By (11), the whole such branch is paid.

The same conclusion holds for any factorization differing from (12) by separate nonzero row/column gauges that cancel in the ladder cross-ratio.

Hence:
[
oxed{
	ext{a surviving dimension-two B09 principal escape must have genuinely non-rank-one }mu	ext{ cross-ratio.}
}
	ag{13}
]

This removes the most obvious modular rank-one explanation of the exceptional correspondence.

---

## 6. Relation to the crossed-principal successor

The repository already contains a genuine hollow-C4 fixture in which one root-disjoint ladder is principal and the crossed ladder is nonprincipal.  Thus crossed principality is a genuinely new equation.

The present theorem gives a complementary deletion:

- one principal equation alone does not force the crossed equation;
- but a principal equation whose (mu)-side has collapsed to a vertex gauge is already a five-root terminal.

Therefore any component on which a second crossed principal equation could vanish identically must preserve **nontrivial pair-dependent (mu)-geometry in both pairings**.

This is a substantially narrower component-classification problem than the original modular rank-one correspondence.

---

## 7. Successor

On the remaining generic principal escape, work only with
[
operatorname{CR}_mu
e1
]
and with all eight side/crossed lambda collisions removed.

The next useful test is to compare the two nontrivial (mu)-cross-ratios from the two root-disjoint pairings of the same hollow C4.  If their joint image is one-dimensional, the resulting bounded-degree relation is an exact carrier after the current curved/Kummer coordinate reduction; if it is two-dimensional, the crossed principal equation should cut the modular escape dimension.

**Main scalar theorem remains OPEN.**
