# A03 — a direct physical large sieve for normalized swapped row tensors

Status: **PROVED.**

Checkpoint 25 showed that the natural score-row trace sheaf is induced /
monomial, so the generic bountiful/gallant trace-function theorems do not
attach.  The present theorem replaces that missing external tool, at the
natural one-factor-n scale, by an elementary physical Schur argument.

Let
[
phi(u)=3au^2+2bu
]
and let (mathcal R_g) be the actual chord set in one nonzero first-prime
score row
[
P(x)-P(y)equiv gpmod p,
qquad
N_g=|mathcal R_g|.
]
Put
[
z(x,y)=(phi(x),phi(y)).
]

For arbitrary chord weights (|a_e|le1), define
[
L_g(r,s)
=
sum_{e=(x,y)inmathcal R_g}
a_e e_p(rphi(x)+sphi(y)).
]

Then, after decomposing the rows dyadically by (N_g), the normalized
swapped tensors
[
rac{L_g(r,s)L_g(s,r)}{N_g}
]
satisfy a family large-sieve inequality with squared operator norm
[
O_P(nlog n).
]

The proof uses only the actual (n)-root provenance and the already-proved
modular pair code.  No monodromy theorem is needed.

## 1. The physical swapped-sum bucket has only O(n) total lifts across all rows

For a row (g) and a code point
[
c=(c_1,c_2)inmathbf F_p^2,
]
let
[
Q_g(c)
=
sum_{substack{
e=(x,y),,f=(z,w)inmathcal R_g\
z(e)+operatorname{swap}(z(f))=c
}}
a_ea_f.
	ag{1}
]
Thus the code equations are
[
phi(x)+phi(w)=c_1,
qquad
phi(y)+phi(z)=c_2.
	ag{2}
]

Forget the weights for a moment and count all actual quadruples contributing
to one fixed (c), over every row (g).

Choose (xin A).  Since (phi) is a nonconstant quadratic and
[
phi(w)=c_1-phi(x),
]
there are at most two residue choices for (w), hence at most (2n)
actual ordered pairs ((x,w)).

For such a pair put
[
T=P(x)+P(w).
]
The same-row equation
[
P(x)-P(y)=P(z)-P(w)
]
is exactly
[
P(y)+P(z)=T.
	ag{3}
]
The second equation in (2) is
[
phi(y)+phi(z)=c_2.
	ag{4}
]

A01's modular pair code
[
(y,z)longmapsto
igl(P(y)+P(z),phi(y)+phi(z)igr)
]
has fibre at most (6) over a good first prime.  Therefore (3)--(4) have
at most six actual ordered lifts.

Consequently
[
oxed{
sum_g
#{(e,f)inmathcal R_g^2:
z(e)+operatorname{swap}(z(f))=c}
le12n.
}
	ag{5}
]

For arbitrary (|a_e|le1), this implies
[
oxed{
sum_g |Q_g(c)|le12n.
}
	ag{6}
]

This is the physical gain unavailable on the complete finite-field row
curves, where a fixed swapped sum can occur in (asymp p) rows.

## 2. Dyadic row normalization converts the O(n) bucket into a Schur bound

Fix one dyadic row range
[
Hle N_g<2H
]
and let (mathcal G_H) be the rows in this range.

Define the code matrix
[
B_H(c,g)=rac{Q_g(c)}{N_g}.
	ag{7}
]

For one column (g),
[
sum_c |B_H(c,g)|
le
rac1{N_g}
sum_{e,finmathcal R_g}|a_ea_f|
le
N_g
<
2H.
	ag{8}
]

For one row (c), (6) and (N_gge H) give
[
sum_{ginmathcal G_H}|B_H(c,g)|
le
rac{12n}{H}.
	ag{9}
]

Schur's test now yields
[
oxed{
|B_H|_{ell^2(g)	oell^2(c)}^2
le24n.
}
	ag{10}
]

The crucial point is that the dyadic row size cancels:
[
(2H)left(rac{12n}{H}ight)=24n.
]

Thus tiny rows and moderately large rows have the same family operator
scale.

## 3. Fourier form: direct large sieve for the swapped row tensors

By construction,
[
widehat{Q_g}(r,s)
=
L_g(r,s)L_g(s,r).
	ag{11}
]

Finite-field Plancherel and (10) therefore give, for arbitrary row
coefficients (alpha_g),
[
oxed{
sum_{r,sinmathbf F_p}
left|
sum_{ginmathcal G_H}
alpha_g
rac{L_g(r,s)L_g(s,r)}{N_g}
ight|^2
le
24n,p^2
sum_{ginmathcal G_H}|alpha_g|^2.
}
	ag{12}
]

This remains true if the dual plane is restricted to any subset, including
one dual hyperbola (rs=kappa).

There are only (O(log n)) nonempty dyadic row scales.  Decompose an
arbitrary row coefficient vector accordingly and use Cauchy over the
dyadic scales.  This gives the global form
[
oxed{
sum_{r,s}
left|
sum_{g}
alpha_g
rac{L_g(r,s)L_g(s,r)}{N_g}
ight|^2
ll
n,p^2log n
sum_g|alpha_g|^2.
}
	ag{13}
]

Hence the squared family large-sieve constant is
[
n^{1+o(1)}.
]

## 4. Relation to the current project deficit

A01 independently identified that the normalized shared-root route is
exactly one factor (n) short in squared norm, and its rich-fan color large
sieve gains exactly one factor (n).

Equation (13) shows that the **row-factorized swapped tensor itself already
has a direct physical family large sieve at that same n-scale**.

This is stronger than what checkpoint 25 obtained from external theorem
search:

- no bountiful/gallant monodromy is required;
- induced/monomial row structure is harmless at this scale;
- arbitrary common physical deletions and unit-modulus phases are allowed,
  because the Schur argument uses absolute physical fibres before Fourier
  transform.

## 5. Why this does not yet close the scalar endpoint

The remaining physical target is not the full dual-plane norm.

A02's hybrid exact-shift argument already reaches the correct (n^{-2})
energy after integrating an auxiliary exact-frequency variable, but the
actual same-level coefficient is the single evaluation (eta=0).

Likewise A01's normalized carry covariance evaluates a coherent exact-carry
mode.  The family estimate (13) controls the row tensor after retaining its
two-dimensional potential Fourier variables; it does not by itself prevent
many exact switching frequencies from aligning at the physical zero mode.

So (13) closes the **induced-family large-sieve subproblem**, but leaves the
same zero-mode / exact-carry projection isolated elsewhere in the project.

## 6. Interface with checkpoints 26--29

- Checkpoint 26 and A01's stronger self-bootstrap show that the genuinely
  bad cell may be localized to tiny rows.
- Checkpoint 27 shows abstract sparse mutual-Sidon rows can have rank-one
  coherence.
- Checkpoint 28 rules out the full-curve reflection mechanism.
- Checkpoint 29 gives constant row codegree for a fixed nonzero two-point
  anti-diagonal shape.

The present theorem explains why those geometric facts were pointing in the
right direction: once the **physical** pair code is retained, the total
swapped-sum bucket over all rows is only (O(n)), and this is exactly enough
for the n-scale Schur large sieve.

## 7. Next

Do not search further for a generic induced/monomial sheaf large sieve at
this scale; (13) is the required internal replacement.

The live successor is to attach (13) to the exact carry / beta-zero
coordinate.  Two precise options remain:

1. lift the swapped-sum code by one exact switching coordinate and use
   checkpoint 29's constant two-point row codegree to prevent the final
   zero-mode collapse; or
2. combine (13) with A01's new p-adic lifted-root normal form, where the
   exact carry is a fixed vertical shift on the lifted (n)-point root
   graph.

If either route still loses a factor (n), record the exact fibre that
causes it; no additional local resultant or row-sheaf theorem should be
needed.
