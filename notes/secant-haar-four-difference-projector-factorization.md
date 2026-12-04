# Exact four-difference factorization of the three-shift secant Haar observable

**Branch:** `research/global-secant-code-pricing`  
**Status:** proved exact characteristic-zero factorization on the unchanged
true moment rows. This identifies the rational secant-Haar phase as a
nonseparable four-coordinate difference kernel built from the original
projector coordinates. Main scalar eighth remains OPEN.

Let two true rows at the same exact nonzero cubic level be
[
E=(d,Q),qquad F=(d',Q'),
]
with
[
d,d'
e0,qquad
ho=Q/d,qquad ho'=Q'/d'.
]
Assume (d
e d'), after the already-paid equal-(d) branch.

For three fixed pairwise distinct global projector labels
[
lambda_1,lambda_2,lambda_3
]
define
[
r_i(E):=ho+lambda_i d,qquad
r_i(F):=ho'+lambda_i d'.
	ag{1}
]
These are exactly the rational coordinates whose residues are partitioned
in the unconditional true secant projector.

The exact secant is
[
s(E,F)=rac{ho-ho'}{d-d'}.
	ag{2}
]

## 1. Three shifted secant factors are projected-coordinate differences

For every (i),
[
s+lambda_i
=
rac{
(ho+lambda_i d)-(ho'+lambda_i d')
}{d-d'}.
]
Thus
[
oxed{
s+lambda_i
=
rac{r_i(E)-r_i(F)}{d-d'}.
}
	ag{3}
]

Multiplying the three identities,
[
prod_{i=1}^3(s+lambda_i)
=
rac{
prod_{i=1}^3(r_i(E)-r_i(F))
}{(d-d')^3}.
	ag{4}
]

In the rational squareclass group
(mathbb Q^	imes/mathbb Q^{	imes2}), inverse and direct classes agree
and an odd cube has the class of its base. Therefore
[
oxed{
Xi(s(E,F))
=
left[
(d-d')
prod_{i=1}^3
(r_i(E)-r_i(F))
ight].
}
	ag{5}
]

This is the exact four-difference factorization.

## 2. Equivalent determinant form and cancellation of all row gauges

Recall
[
D=Qd'-Q'd,qquad
C_1=dd'(d-d').
]
Then
[
D+lambda_iC_1
=
dd'igl(r_i(E)-r_i(F)igr).
	ag{6}
]
Also
[
s+lambda_i
=
rac{D+lambda_iC_1}{C_1}.
]
Hence
[
prod_i(s+lambda_i)
=
rac{prod_i(D+lambda_iC_1)}{C_1^3}.
	ag{7}
]

Passing to squareclasses,
[
left[
C_1prod_i(D+lambda_iC_1)
ight]
=
left[
(dd')^4
(d-d')
prod_i(r_i(E)-r_i(F))
ight].
]
The factor ((dd')^4) is a perfect square. Thus (7) reduces exactly to
(5).

This calculation is useful because it shows that **all apparent vertex
(d,d') gauges cancel before any character is applied**. The surviving
quadratic-Haar edge observable is genuinely nonseparable.

## 3. Rational-Haar character form

For every quadratic rational character (chi),
[
oxed{
chi(Xi(s(E,F)))
=
chi(d-d')
prod_{i=1}^3
chiigl(r_i(E)-r_i(F)igr).
}
	ag{8}
]

Thus the secant-Haar kernel is the Schur/Hadamard product of four
one-coordinate difference-character kernels on the true row map
[
oxed{
Phi(E)=
igl(
d(E),
r_1(E),
r_2(E),
r_3(E)
igr).
}
	ag{9}
]

No anonymous coordinate is introduced. The ordering of
(r_1,r_2,r_3) is the original fixed projection order.

This sharply contrasts with the primitive denominator-distance phase
[
[Delta(E,F)]=[w_Ew_F],
]
which is a product of two vertex gauges.  Formula (8) has no such
factorization into (u(E)u(F)) in general.

## 4. Provenance of the actual prime names

On every edge in the unconditional true projector corpus, the genuine named
prime in slot (i) satisfies
[
q_imid D+lambda_iC_1,qquad q_i
mid dd'(d-d').
]
Using (6),
[
oxed{
q_imid r_i(E)-r_i(F)
}
	ag{10}
]
on the unit chart, after clearing the harmless rational denominator
(dd').

Therefore the three actual synchronized prime names attach to the three
ordered projected-coordinate differences in (8), one slot at a time.

No claim is made that (v_{q_i}) is odd. Hence (10) supplies physical
provenance for the Haar factor, not an automatic prescribed Haar sign.

## 5. B09 transition dictionary

For a physical fixed-level B09 transition with gap-center coordinates
[
j,S,qquad k,T,
]
put
[
A=k-j,quad
B=kT-jS,quad
q=T-S,quad
m=j+k,quad
p_0=S+T.
]
The exact moment dictionary gives
[
d=A,qquad
ho=B/A,
]
and
[
2B=A p_0+m q.
]
Writing (sigma=q/A),
[
oxed{
ho=rac{p_0}{2}+rac{m}{2}sigma.
}
	ag{11}
]
Hence every projector coordinate is
[
oxed{
r_i
=
rac{p_0}{2}
+rac{m}{2}sigma
+lambda_i A.
}
	ag{12}
]

Substituting (12) into (8), the rational-Haar edge phase is a product of
four exact difference characters in the genuine transition coordinates
[
A,qquad
p_0,qquad
m,qquad
sigma,
]
with no new physical root.

At a native prime the vertical B09 (mu)-value reads (sigma) up to the
known involution, while Kummer data control (m^2).  The remaining exact
lift is precisely the absolute-center information already isolated in the
B09/secant dictionary.

On the hollow-C4 carrier,
`finite-field-source-mu-code-for-full-c4.md`
supplies that missing physical lift after one exact connector score is
retained.

## 6. Consequence for the character-transfer target

The remaining rational-Haar/native-B09 bridge should no longer be phrased as

> identify a mysterious character of the exact secant with a native B09
> character.

The exact object to transport is instead the four-difference kernel (8).
A lawful intertwiner may keep the four coordinates in (9) or (12) as
Hilbert coordinates and compare their difference-character block with the
literal B09 block on the same physical atoms.

This formulation has three advantages:

1. actual prime-name provenance is visible slot-by-slot through (10);
2. all row-only quadratic gauges have already cancelled algebraically;
3. the existing Hilbert-valued secant-Haar row contraction applies without
   collapsing any of the four coordinates or any outer record.

What remains is a positive-to-signed statement for this same
four-difference physical kernel, or an arithmetic theorem showing that
failure of such a transfer forces an already-paid low-dimensional carrier.


## 7. Guardrail: four factors are not four independent geometric dimensions

The wording “four-difference kernel” refers to the four multiplicative
**factors** in (8), not to four independent coordinates of the positive
row geometry.

Indeed
[
r_i=ho+lambda_i d
]
implies, for every pair (i,j),
[
oxed{
r_i-r_j=(lambda_i-lambda_j)d.
}
	ag{13}
]
Thus the row map (Phi) in (9) has only the original two-dimensional
moment-plane image ((d,ho)); the three projected coordinates are
affinely dependent once (d) is known.

For an edge put
[
X=d-d',qquad Y=ho-ho'.
]
Then (5) is simply
[
oxed{
Xi(s(E,F))
=
left[
Xprod_{i=1}^3(Y+lambda_iX)
ight].
}
	ag{14}
]
The polynomial
[
F_Lambda(X,Y)
=
Xprod_{i=1}^3(Y+lambda_iX)
	ag{15}
]
is a homogeneous binary quartic.  Scaling
[
(X,Y)mapsto(cX,cY)
]
multiplies (F_Lambda) by (c^4), a square.  Therefore its squareclass
depends only on the projective direction
[
[Y:X]=[s:1].
	ag{16}
]

This is exactly consistent with the original definition of (Xi(s)):
the Haar colour is a one-dimensional projective **edge-direction** code,
even though it admits the useful four-factor physical factorization (8).

Consequently this note does **not** compress, identify with, or refund the
four-dimensional native support
[
(j,k,r,s)
]
in `spectral-one-key-four-dimensional-native-entropy.md`.  That (q^4)
carrier consists of four genuinely independent row-gap variables; the
present four factors are evaluations of one affine function of the two
moment differences.

The lawful gain from (8) is therefore structural/provenance:

* it exposes the nonseparable edge kernel;
* it places the three genuine projector names on ordered physical
  difference factors;
* it removes row-only squareclass gauges.

It is **not** an auxiliary-support compression theorem.


**Main scalar eighth remains OPEN.**
