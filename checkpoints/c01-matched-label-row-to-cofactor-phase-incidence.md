# C01 checkpoint — matched four-state row rainbow transfers losslessly to the native cofactor phase

**Status: PROVED global matched-label cofactor-phase fibre + bounded row/phase incidence. Scalar eighth remains OPEN.**

Fix one physical source conditional state
[
q_0=(C,A_0,B_0),
]
one native matched four-state label
[
(	au,c),
qquad
D=C+	au,
]
and work on the cleaned generic target sector.

For a target record
[
q=(x,y,z,w)
]
put
[
j=x-y,
qquad
j'=z-w,
]
and retain the genuine internal cofactor phase
[
lambda_{m cof}
=
rac{j}{j'}-rac{j'}{j}.
	ag{1}
]

On the retained prime class
[
pequiv11pmod{12},
]
and on the live chart
[
j j'
e0,
qquad
lambda_{m cof}
e0,
]
one has the global residue fibre bound
[
oxed{
#{q:
operatorname{label}(q_0,q)=(	au,c),lambda_{m cof}(q)=lambda
}
le72.
}
	ag{2}
]

Crucially, no target original row (h) is fixed in (2).

Together with C01's already-proved fixed-row fibre
[
oxed{
#{q	ext{ in one target row }h:
operatorname{label}(q_0,q)=(	au,c)}
le108,
}
	ag{3}
]
this makes the target-row / cofactor-phase incidence matrix for one fixed
source and matched label bounded-degree on **both** sides.

Hence the row-rainbow inverse from the matched-label theorem can be transferred
to the genuine cofactor-phase coordinate with only an absolute (ell^2)
loss.  No row direct sum and no new projector is introduced.

This is an interface theorem, not cancellation by itself.

---

## 1. The four projective equations

Work first in depressed coordinates
[
P_kappa(X)=X^3+kappa X,
]
with pair potential normalized to
[
Phi(x,w)=x^2+w^2.
]

Do **not** fix the target original row.  The requirement that the two target
chords lie in the same row is the single cubic equation
[
P_kappa(x)-P_kappa(y)
-
P_kappa(z)+P_kappa(w)
=0.
	ag{4}
]

The target alternate pair score is fixed by the matched shift:
[
P_kappa(x)+P_kappa(w)=D.
	ag{5}
]

The native product-difference label is
[
igl(x^2+w^2-A_0igr)
igl(y^2+z^2-B_0igr)=c.
	ag{6}
]

Finally (1) is equivalent, on (jj'
e0), to
[
oxed{
j^2-lambda j j'-(j')^2=0.
}
	ag{7}
]

The degrees of (4)--(7) are
[
3, 3, 4, 2.
]

---

## 2. Infinity analysis

Homogenize in
[
[x:y:z:w:T]inmathbf P^4.
]

At
[
T=0,
]
the two cubic equations give
[
x^3-y^3-z^3+w^3=0,
	ag{8}
]
[
x^3+w^3=0.
	ag{9}
]

Hence
[
y^3+z^3=0.
	ag{10}
]

The degree-four part of (6) is
[
(x^2+w^2)(y^2+z^2)=0.
	ag{11}
]

If (x,w
e0), put (r=w/x).  Then
[
r^3=-1.
]
The equation
[
x^2+w^2=0
]
would also give (r^2=-1), and the two identities force
[
r=r^3/r^2=1,
]
contradicting (r^2=-1).

Thus the first factor in (11) cannot vanish when (x,w
e0).  The same
argument applies to the second factor when (y,z
e0).

Therefore every common point at infinity must lie in one of two coordinate
lanes:
[
x=w=0
quad	ext{or}quad
y=z=0.
	ag{12}
]

### Lane A: (x=w=0)

Then (y,z
e0) and
[
z=ry,
qquad
r^3=-1.
]
The chord gaps are
[
j=-y,
qquad
j'=z=ry.
]
Equation (7) becomes
[
1+lambda r-r^2=0,
]
so
[
oxed{
lambda=r-r^{-1}.
}
	ag{13}
]

### Lane B: (y=z=0)

Now
[
w=rx,
qquad
r^3=-1,
]
and the same calculation gives exactly (13).

Thus all possible infinity phases arise from roots of
[
r^3=-1.
]

One root is (r=-1), giving
[
lambda=0.
]

The other two roots satisfy
[
r^2-r+1=0,
]
hence
[
r+r^{-1}=1
]
and therefore
[
lambda^2
=
(r-r^{-1})^2
=
(r+r^{-1})^2-4
=
-3.
	ag{14}
]

So:
[
oxed{
	ext{a projective point at infinity forces }
lambda=0
quad	ext{or}quad
lambda^2=-3.
}
	ag{15}
]

---

## 3. The retained prime class removes every infinity phase

For
[
pequiv11pmod{12},
]
one has
[
pequiv2pmod3.
]
Equivalently,
[
-3
]
is a quadratic nonresidue modulo (p).

Hence no
[
lambdainmathbf F_p
]
satisfies
[
lambda^2=-3.
]

The remaining value
[
lambda=0
]
means
[
a-a^{-1}=0,
qquad
a=j/j',
]
so
[
a=pm1.
]
Those are the already-separated split/equal-gap lanes on the generic
cofactor chart.

Therefore for every live
[
lambdainmathbf F_p^	imes
]
the homogenized system has **no point at infinity**.

---

## 4. Bézout fibre bound

If the affine common zero set of (4)--(7) contained a positive-dimensional
component, its projective closure would meet the hyperplane at infinity.

Section 3 rules this out.

Thus the affine fibre is zero-dimensional, and Bézout gives
[
3cdot3cdot4cdot2
=
oxed{72}.
	ag{16}
]

This proves (2).

Every endpoint-disjointness, exact-lift, exact-level, root-core, A02/B03/B09,
or orientation restriction only deletes points.

The same argument works after reversing source and target.

---

## 5. Bounded row / cofactor-phase incidence

Fix (q_0,	au,c).

Build the bipartite multigraph
[
mathcal I_{q_0,	au,c}
]
whose left vertices are genuine target original rows (h), right vertices
are live cofactor phases (lambda), and whose edges are target physical
records carrying those two labels.

C01's row-conditioned theorem gives
[
deg(h)le108M^{o(1)}.
	ag{17}
]

Equation (2) gives
[
deg(lambda)le72M^{o(1)}.
	ag{18}
]

Therefore Schur gives the analysis-map bound
[
oxed{
|mathcal I_{q_0,	au,c}|_{2	o2}
le
sqrt{108cdot72},M^{o(1)}
=
M^{o(1)}.
}
	ag{19}
]

Because (q_0) remains an explicit coordinate, taking the orthogonal direct
sum over source states costs nothing.

Thus a two-sided row-rainbow matched cell can be transferred to the
cofactor-phase representation with subpower norm.

---

## 6. What this does and does not buy

This theorem **does** remove a replication concern:

> the polynomial menu of target original rows forced by a heavy matched
> ((	au,c))-cell cannot collapse onto one cofactor phase, nor can one row
> explode into polynomially many cofactor phases through physical
> multiplicity.

The row and phase coordinates are mutually bounded-incidence after the
source and native matched label are retained.

This theorem **does not** convert phase support into cancellation.

A proof still needs an already-present physical character/phase transform
before scalarization.  One may not append an independent average over
(lambda_{m cof}) and count its normalization as a new saving.

The correct use is as an interface to an existing A01/B09 cofactor-character
representation, where (19) shows that the forced row-rainbow aggregation
does not incur another endpoint-copy loss.

This is complementary to, but not a replacement for, C05's paired B09
character work.

No global STATUS.md or HANDOFF.md edit is made.
