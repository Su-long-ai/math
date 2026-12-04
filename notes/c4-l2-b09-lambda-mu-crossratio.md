# C4 / ℓ=2: B09 principal holonomy is a lambda / switched-kernel cross-ratio identity

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED exact factorization of the antisymmetric B09 kernel through the physical chord invariant
[
lambda(c)=Q_kappa(c)/j(c).
]
On every clean ladder rectangle, all ordinary-gap gauges cancel.  The principal selector is exactly equality between a projective cross ratio of four one-chord (lambda)-values and a cross ratio of the symmetric switched kernel (mu).  Any side (lambda)-collision is the newly integrated five-root supplier lane.

This refines
`support-parallel-ladder-b09-antisymmetric-kernel.md`
on the bank-first private-C4 carrier.

---

## 1. One-chord lambda invariant

For an oriented chord state
[
c=(x,y),
]
put
[
j_c=x-y,
qquad
Q_c=x^2+xy+y^2+kappa,
]
so that
[
d(c)=j_cQ_c.
]

On the nonzero-gap clean chart define
[
oxed{
lambda(c)=rac{Q_c}{j_c}.
}
	ag{1}
]

For two chord states (c,d), the determinant numerator of the antisymmetric
B09 kernel is
[
N(c,d)=j_cQ_d-j_dQ_c.
]
Therefore
[
oxed{
N(c,d)
=
j_cj_digl(lambda(d)-lambda(c)igr).
}
	ag{2}
]

Since
[
arphi(c,d)=rac{N(c,d)}{mu(c,d)},
]
we get the exact factorization
[
oxed{
arphi(c,d)
=
rac{
j_cj_digl(lambda(d)-lambda(c)igr)
}{
mu(c,d)
}.
}
	ag{3}
]

The switched factor
[
mu(c,d)=mu(d,c)
]
is symmetric, while the lambda difference is antisymmetric.

---

## 2. Gap factors cancel from a ladder minor

Take a root-disjoint ladder rectangle with chord states
[
a, b, a', b'
]
and principal B09 condition
[
arphi(a,b)arphi(a',b')
=
arphi(a,a')arphi(b,b').
	ag{4}
]

Substitute (3).

Both sides contain exactly the same product
[
j_aj_bj_{a'}j_{b'}.
]
On the clean nonzero-gap chart it cancels identically.

Thus (4) is equivalent to
[
oxed{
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
}.
}
	ag{5}
]

No ordinary-gap gauge remains.

The left side is a genuine projective cross ratio of the four one-chord
lambda values, up to the fixed orientation convention.

The right side is the corresponding cross ratio of the pair-dependent
symmetric switched kernel.

This is the exact nonlinear content of B09 principal holonomy.

---

## 3. Every side lambda collision is a five-root supplier

The four lambda differences in (5) correspond exactly to the four physical
side transitions of the ladder:
[
(a,b),qquad
(a',b'),qquad
(a,a'),qquad
(b,b').
]

The newly integrated derivative-boundary supplier proves the following
physical terminal on the globally root-injective good-(p) carrier:

> one complete source quartet plus one target root, together with equality
> of the relevant chord lambda invariant, leaves only (M^{o(1)}) target
> completions.

Therefore any C4 subfamily on which one of
[
oxed{
lambda(a)=lambda(b),quad
lambda(a')=lambda(b'),quad
lambda(a)=lambda(a'),quad
lambda(b)=lambda(b')
}
	ag{6}
]
is prescribed/captured is a paid five-root lane after the usual directed
source/target choice.

The vertical two collisions occur on the native (t_0)-transitions.

The horizontal two occur on the companion (t_1)-transitions of the
re-paired rectangle.

Thus on the genuinely unclosed B09-principal C4 residual, all four
denominators/numerators in the projective cross ratio (5) may be assumed
nonzero.

---

## 4. Same-score simplification on the native direction

On the bank-first C4 carrier,
[
pmid t_0.
]
Hence along each vertical transition
[
a	o b,
qquad
a'	o b',
]
the source and target chord scores are equal modulo (p):
[
d(a)equiv d(b)pmod p,
qquad
d(a')equiv d(b')pmod p.
]

If their common nonzero score is (S), then
[
Q_c=S/j_c
]
and therefore
[
oxed{
lambda(c)
=
rac{S}{j_c^2}.
}
	ag{7}
]

Consequently on a vertical transition
[
oxed{
rac{lambda(b)}{lambda(a)}
=
left(rac{j_a}{j_b}ight)^2.
}
	ag{8}
]

Thus the one-chord lambda label is equivalent to the squared ordinary-gap
ratio on the native same-score direction.

In particular a vertical lambda collision is exactly
[
j_b^2=j_a^2,
]
the two equal/reversed-gap branches already paid by the supplier.

---

## 5. Bounded transition fibre at fixed lambda ratio

Fix one source chord (a) on the native same-score chart and prescribe
[
Lambda=rac{lambda(b)}{lambda(a)}
e0.
]

Equation (8) fixes
[
j_b^2=rac{j_a^2}{Lambda},
]
so there are at most two possible target gaps in (mathbf F_p).

For each target gap (j_b), the common exact score residue fixes
[
Q_b=rac{S}{j_b}.
]
Since
[
Q_b
=
rac{j_b^2+3s_b^2}{4}+kappa,
]
the target center square (s_b^2) is fixed, giving at most two target
centers.

Hence
[
oxed{
	ext{fixed native source chord + fixed }Lambda
Longrightarrow
O(1)
	ext{ target chord residues.}
}
	ag{9}
]

Global (p)-root injectivity converts this into (O(1)) retained physical
target chords.

So the native transition ratio
[
Lambda_E=lambda(	ext{target})/lambda(	ext{source})
]
is a genuine bounded-fibre transition label.

---

## 6. Reinterpretation of the dimension-two principal escape

The corrected B09 codegree theorem leaves one modular dimension-two
rank-one correspondence on the principal branch.

Equation (5) shows exactly what that escape must preserve on the
lambda-generic lane:

[
oxed{
	ext{projective cross ratio of four one-chord }lambda	ext{ values}
=
	ext{pair-kernel }mu	ext{ cross ratio}.
}
	ag{10}
]

The decomposable numerator alone cannot create the escape: its projective
geometry is now explicit and all side collisions are paid.

Therefore any surviving dimension-two modular correspondence must be carried
by the genuinely pair-dependent symmetric factors
[
mu(c,d).
]

Equivalently, after the lambda coordinates are used as bounded-fibre native
transition labels, the only nonlinear freedom left in the B09-principal
escape is the failure of (mu) to factor into vertex gauges.

This is a sharper target than a generic four-root modular surface.

---

## 7. Next exact test

Use the two root-disjoint parallel pairs supplied by one hollow C4.

If **both** crossed pairings lie in dimension-two B09-principal escape
components, then (10) holds in two distinct re-pairings of the same twelve
roots.

The highest-value successor is to intersect these two
projective-vs-(mu) correspondences.

A generic intersection should either

1. force a side lambda collision, already fifth-scale; or
2. force a bounded-degree relation among the symmetric (mu)-factors,
   producing a characteristic-zero carrier / second-prime exactification; or
3. drop the modular dimension and restore the (O(n)) two-reference
   codegree.

No such intersection theorem is claimed here.

**Main scalar theorem remains OPEN.**
