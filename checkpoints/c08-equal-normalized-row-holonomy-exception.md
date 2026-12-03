# C08 checkpoint 07 — equal normalized-row sources are an exact paired-phase holonomy exception, but their physical mass is target-scale

**Status: PROVED exceptional branch + weighted payment.**

Checkpoint 06 proves constant target multiplicity at one fixed physical source
and one prescribed paired B09 phase value.  A two-character fourth trace
requires a different calculation: compare the paired phase outputs of
**two** source chords across two targets.

There is one immediate coherent source relation:
[
R(c_1)=R(c_2),
qquad
R(x,y)=rac{P(x)-P(y)}{(x-y)^2}.
]

On this branch the first B09 phase cross-ratio is identically one for every
target rectangle.  The branch can support growing ambient fibres even after
the second phase is retained.

However, on the actual sparse root set a fixed-(R) source bucket has only
linear support and, with the true root atom cap, only
[
n^{-1+o(1)}
]
weighted pair mass.

Thus this exact holonomy exception is already payable at the target scale.

## 1. A useful closed formula for the first B09 phase

Let a source chord be
[
c=(x,y)
=
left(m+rac j2,m-rac j2ight)
]
with
[
R=R(c)
=
rac{P(x)-P(y)}{j^2}.
]

Let a target chord be
[
d=(z,w)
=
left(n+rac k2,n-rac k2ight),
]
and put
[
T_d=k^2+4kappa+12n^2.
]

Since
[
P(z)-P(w)=rac k4T_d,
]
the first crossed B09 phase from (c) to (d) is exactly
[
oxed{
lambda(c,d)
=
rac{T_d-4Rk}{4Rj}.
}
	ag{1}
]

This is the same one-phase kernel whose complete-field normalization exposes
the coherent invariant (R=g/j^2).

## 2. Equal (R) makes the first character holonomy identically trivial

Take two distinct physical source chords
[
c_i=(m_i,j_i),
qquad
R_i=R(c_i).
]

If
[
R_1=R_2=R,
]
then for every generic target (d),
[
rac{lambda(c_1,d)}{lambda(c_2,d)}
=
oxed{rac{j_2}{j_1}},
	ag{2}
]
independent of (d).

Therefore for any two targets (d_1,d_2),
[
oxed{
lambda(c_1,d_1)lambda(c_2,d_2)
=
lambda(c_1,d_2)lambda(c_2,d_1).
}
	ag{3}
]

So a multiplicative-character average in the first B09 phase kills **none**
of the rectangles whose two sources lie in one exact (R)-bucket.

This is the precise fourth-trace form of C01's one-phase rank-one
obstruction.

## 3. The second phase does not turn the ambient equal-(R) branch into a bounded fibre

For fixed (c_1,c_2) with equal (R), the first phase ratio is already
constant.  The paired two-character target map reduces to one remaining
scalar:
[
dlongmapsto
rac{mu(c_1,d)}{mu(c_2,d)}.
]

The complete target-chord space has (asymp p^2) generic points and this
ratio has only (p) possible values.  After deleting the bounded-degree
degenerate loci, pigeonhole permits
[
Omega(p)
]
targets in one paired cross-ratio cell.

This is not just dimensional bookkeeping.  Exact finite-field enumeration
for (P=X^3+X), (p=23), on the six-endpoint, nonzero-level,
nonzero-phase chart finds an equal-(R) source pair
[
c_1=(15,8),
qquad
c_2=(20,3),
qquad
R=6,
]
for which one paired cross-ratio cell contains (28) generic target
chords.

Hence no ambient (K_{2,C}) theorem can include the equal-(R) branch.

## 4. Fixed (R) has only linear physical chord support

The sparse physical set behaves much better.

Fix
[
Rinmathbf F_p
]
and one physical second endpoint (y).

The equation
[
R(x,y)=R
]
is
[
P(x)-P(y)=R(x-y)^2.
]
After removing the diagonal (x=y),
[
oxed{
Q(x,y)=R(x-y),
}
	ag{4}
]
where for the depressed cubic
[
Q(x,y)=x^2+xy+y^2+kappa.
]

For fixed (y,R), equation (4) is quadratic in (x).  Thus there are at
most two residue values of (x).

At the critical physical scale, residue-to-integer lifting contributes only
(M^{o(1)}).  Therefore
[
oxed{
#{(x,y)in A^2:R(x,y)=R}
le
M^{o(1)}n.
}
	ag{5}
]

This is sharp enough to allow linear matching-type controls.

## 5. The true root atom cap pays the whole fixed-(R) bucket

Use the normalized root coefficients
[
w_x=rac{u_x}{sqrt n},
qquad
|u_x|le1.
]
Then
[
|w_x|^2lerac1n,
qquad
sum_x|w_x|^2le1.
]

Define the physical pair mass of one (R)-bucket:
[
M_R
=
sum_{substack{x,yin A\R(x,y)=R}}
|w_x|^2|w_y|^2.
]

For every fixed (y), (4) leaves only (M^{o(1)}) physical (x)'s, so
[
sum_{x:R(x,y)=R}|w_x|^2
le
M^{o(1)}n^{-1}.
]
Consequently
[
egin{aligned}
M_R
&=
sum_y|w_y|^2
sum_{x:R(x,y)=R}|w_x|^2\
&le
oxed{n^{-1+o(1)}}.
end{aligned}
	ag{6}
]

Thus the exact source bucket on which the first B09 character has completely
trivial (C_4) holonomy already carries only target-scale pair mass.

The same argument applies to a target-side fixed-(R) bucket.

## 6. Meaning for a paired-phase fourth trace

A correct two-character fourth-trace theorem should split source pairs into

1. **equal-(R) sources:** do not seek phase cancellation; pay them using
   (6);
2. **distinct-(R) sources:** the first phase ratio is nonconstant in the
   target, so the target map becomes genuinely two-dimensional once the
   second phase is retained.

This is directly analogous to the successful C04 natural-bucket holonomy
proof, where exact equal-bucket rectangles were paid by the atom cap rather
than forced to cancel.

The important difference is that the bucket here is the coherent normalized
row-gap invariant
[
R=rac{g}{j^2},
]
which was invisible if one only counted phase values.

## 7. Exact successor: (R_1
e R_2)

For two fixed sources with
[
R_1
e R_2
]
and a prescribed first phase ratio (L),
[
rac{lambda(c_1,d)}{lambda(c_2,d)}=L,
]
equation (1) gives
[
igl(R_2j_2-LR_1j_1igr)T_d
=
4R_1R_2igl(j_2-Lj_1igr)k.
	ag{7}
]

If the coefficient of (T_d) vanished, then because
[
R_1
e R_2
]
the right side could vanish only with
[
k=0,
]
which is outside the live target-chord chart.

Hence every live solution satisfies
[
oxed{
T_d=Ck
}
	ag{8}
]
for one fixed scalar (C) determined by the two sources and (L).
Equivalently,
[
12n^2+k^2-Ck+4kappa=0.
	ag{9}
]

So on the distinct-(R) branch, the first character already cuts the target
space to one explicit conic.  The second phase-ratio equation must now
intersect this conic.

This is the correct generic codegree problem.  A bounded-degree
intersection after classifying its common-component exceptions would
complete the local (R_1
e R_2) holonomy analysis.

## 8. Updated ledger

| Paired-phase branch | C08 status |
|---|---|
| fixed source + fixed ((lambda,mu)) | constant fibre, PROVED |
| two sources with (R_1=R_2) | first-phase holonomy identically trivial |
| ambient equal-(R) paired cross-ratio fibre | can be (Omega(p)) |
| physical fixed-(R) source mass | (n^{-1+o(1)}), **PAID** |
| (R_1
e R_2), fixed first ratio | target lies on explicit conic |
| second ratio on that conic | OPEN common-component classification |

The next pass should attack only the last line.
