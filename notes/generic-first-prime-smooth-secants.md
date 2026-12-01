# Generic first-prime secants on smooth chord cubics

This strengthens the one-prime heavy-mass inverse without changing any exponent. The first prime can be required to mark a genuinely nondegenerate secant of a smooth finite-field cubic, not merely a scalar divisibility (pmid t).

Let
[
P(X)=aX^3+bX^2+cX+d,qquad a
e0,
]
and use the first-prime construction of `one-prime-ell2-heavy-mass-inverse.md`. For one retained first prime (p), after the score-collision deletion the selected root set has pairwise distinct (P)-values modulo (p), hence also pairwise distinct root residues modulo (p).

Write the two first chords of an output record as
[
(x,y),qquad (z,w),
]
with common score residue
[
requiv P(x)-P(y)equiv P(z)-P(w)pmod p.
]
Put
[
d_1=x-y,quad s_1=x+y,quad v_1=x^2-y^2=d_1s_1,
]
[
d_2=z-w,quad s_2=z+w,quad v_2=z^2-w^2=d_2s_2.
]
The output defects are
[
t=P(x)-P(y)-P(z)+P(w),quad
h=d_1-d_2,quad q=v_1-v_2.
]

## 1. Three bounded chord-feature fibres

For every sufficiently large first prime (p
mid 6a), the following maps on ordered distinct residue pairs have uniformly bounded fibres at fixed score residue (omega=P(x)-P(y)).

### Ordinary gap

For (d=x-y
e0),
[
P(y+d)-P(y)
 =3ad,y^2+(3ad^2+2bd)y+(ad^3+bd^2+cd).
]
Hence
[
#{(x,y):P(x)-P(y)=omega, x-y=d}le2. 	ag{1}
]

### Ordinary sum

With (s=x+y), (d=x-y),
[
4omega=digl(a(d^2+3s^2)+4bs+4cigr).
]
At fixed ((omega,s)) this is a cubic in (d), so
[
#{(x,y):P(x)-P(y)=omega, x+y=s}le3. 	ag{2}
]

### Square gap

Let (v=x^2-y^2=ds). Eliminating (s=v/d) gives
[
a d^4+4c d^2+(4bv-4omega)d+3av^2=0.
]
Thus
[
#{(x,y):P(x)-P(y)=omega, x^2-y^2=v}le4. 	ag{3}
]

Because the retained actual root set has at most one root in each residue class, these finite-field bounds apply directly to actual first chords.

## 2. Equal-feature outputs have only (O(p/n^2)) conditioned mass

Use the same positive base weight (1/n^2) as the one-prime inverse. For a score residue (r), let (k_r) be its chord-class size, and for a feature (phi) let (k_{r,u}) be the number of chords with (phi=u). After conditioning by the score residue, the positive base mass of ordered distinct outputs with equal feature is
[
rac1{n^2}sum_{r:k_r>0}
 rac{sum_u k_{r,u}(k_{r,u}-1)}{k_r}.
]
If the joint ((r,phi))-fibre has size at most (K), then
[
sum_u k_{r,u}(k_{r,u}-1)le (K-1)k_r,
]
so the total is at most
[
(K-1)rac p{n^2}. 	ag{4}
]

Apply (4) to (d,s,v) with (K=2,3,4). Deleting all outputs with
[
d_1=d_2,qquad s_1=s_2,qquad v_1=v_2pmod p
]
costs at most
[
6p/n^2. 	ag{5}
]
The first-prime interval in the one-prime inverse is already allowed to be a sufficiently small fixed multiple of
[
lambda^4n^2/D.
]
Shrink that fixed multiple once more. Then (5) is a sufficiently small constant times the existing (lambda^4) pointwise lower, uniformly for (n^{-sigma}lelambdale1), (sigma<1/5). Therefore this deletion preserves the first-walk lower bound and causes no exponent loss.

Consequently every retained output may be required to satisfy
[
oxed{p
mid h,qquad p
mid q.} 	ag{6}
]

There is also a natural determinant
[
Delta=d_1v_2-d_2v_1=d_1d_2(s_2-s_1).
]
Each (d_i) is already a unit modulo (p): equality of the two chord endpoints modulo (p) would contradict injectivity of their (P)-values. Since (s_1
e s_2),
[
oxed{p
midDelta.} 	ag{7}
]
Thus the two chord-feature vectors ((d_i,v_i)) have distinct finite-field slopes.

The existing six-score-contrast deletion also implies that all six root differences are nonzero modulo (p); in particular the true four-point resultant (R) is a unit:
[
oxed{p
mid R.} 	ag{8}
]

## 3. The common score lies on a smooth plane cubic

At fixed common score residue (r
e0), each chord point ((d,s)) lies on
[
C_r:quad
F_r(d,s):=
a d^3+3ad s^2+4bds+4cd-4r=0. 	ag{9}
]
The residue (r) is nonzero because the selected (P)-values are injective.

The projective closure is
[
a d^3+3ad s^2+4bdsz+4cdz^2-4rz^3=0.
]
All points at infinity are smooth for (p
mid6a). An affine singularity must satisfy
[
d
e0,qquad 3as+2b=0,
]
and then the remaining derivative equation fixes (d^2). Hence at most two score residues (r) can produce a singular cubic.

Those exceptional score classes are negligible before heavy deletion. At any fixed nonzero (r), for each actual (x) the congruence
[
P(y)equiv P(x)-rpmod p
]
has at most three residue solutions, hence the class contains at most (3n) actual first chords. Its normalized base mass is at most (3/n). Deleting the at most two singular (r)'s therefore costs (O(1/n)=o(lambda^4)) under (sigma<1/5).

So the retained first-prime output can additionally be required to have
[
oxed{C_r	ext{ a smooth projective plane cubic over }mathbf F_p.} 	ag{10}
]

## 4. Strengthened heavy-mass inverse

Every statement in the one-prime (ell^2) heavy-mass inverse remains valid, with the same exponents, if its heavy records are required to admit a first-prime mark ((p,r)) such that:

1. (pasymp lambda^4n^2/D) and (pmid t);
2. all six original pair-score contrasts are nonzero modulo (p);
3. (p
mid hqR);
4. the two first chords give two distinct points of the same smooth cubic (C_r);
5. their slope determinant (Delta=d_1v_2-d_2v_1) is nonzero modulo (p).

Indeed the new deletions occur before the heavy-level deletion and have pointwise absolute size bounded by their positive base mass, which is (o(lambda^4)) after shrinking the fixed prime-range constant. The subsequent Parseval average is unchanged.

In particular, if an actual dyadic upper band forces the heavy marked mass from the existing theorem, that mass may be taken entirely inside this generic secant locus.

## 5. Interface with the resultant geometry

For the output sign pattern (+,-,-,+), the exact four-point identity gives
[
a h^4+3a q^2+4bhq+4ch^2-4ht=12aR.
]
Since (pmid t), every retained first-prime record lies modulo (p) on
[
a h^4+3a q^2+4bhq+4ch^2=12aR, 	ag{11}
]
with
[
h,q,R,Deltainmathbf F_p^	imes.
]

This is the useful A01/A02 interface: the heavy branch is now a family of **generic secants on smooth score cubics** whose output lands on the nonvanishing quartic resultant surface. The next analytic target is no longer a singular/vertical secant cleanup; those loci can be removed for free at the heavy-inverse scale. The remaining problem is a genuine cross-prime dispersion/incidence estimate for these smooth secants.

No scalar fifth-scale theorem is claimed here.

## 6. Any bounded menu of bad secant slopes is removable

After (6), define the ordinary secant slope
[
m=rac{s_1-s_2}{d_1-d_2}inmathbf F_p.
]
Fix a score residue (r) for which (C_r) is smooth, and fix one slope (m). Through any chosen first chord point of (C_r) there is exactly one line of slope (m); because a smooth plane cubic has no line component, that line contains at most two other points of (C_r), counted without multiplicity. Hence a class of size (k_r) contributes at most (2k_r) ordered selected pairs with that slope.

Therefore, for any menu (mathcal M_r) of at most (J) slopes (the menu may depend on (p,r) but is supplied before the two output chords),
[
	ext{conditioned positive mass with }minmathcal M_r
 le rac{2Jp}{n^2}. 	ag{12}
]
For every fixed (J), shrink the fixed prime-range constant once more and this is negligible compared with the (lambda^4) first-walk lower.

Thus the heavy mark may avoid any bounded algebraic list of exceptional secant directions. In particular one may remove the at most two slopes satisfying
[
1+3m^2=0,
]
so substituting a retained secant line (s=md+u) into (9) keeps a genuine cubic leading term. This is useful for a later third-intersection / elliptic-group parametrization and costs no exponent.

