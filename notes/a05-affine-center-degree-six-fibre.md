# A05 — exact affine-center simplification and a degree-six continuation fibre

**Status.** This is a new algebraic interface between A01's affine-center
obstruction and A02's natural record coordinates.  It does not by itself
prove the missing signed center-energy bound.

Work in the pure-cubic normalized switching coordinates of A01/A02.  Take
two records (r_0,r_1) on the same exact scalar level (t).  Write
[
u=DeltaSigma,qquad
v=Delta h,qquad
z=DeltaTau,qquad
y=Delta q,qquad
omega=DeltaOmega.
]
Assume
[
u
e0.
]
This is exactly the branch retained after A02 pays (pmidDeltaSigma).

## 1. The affine center loses the base (h) and (Delta h) coordinates

A02's row/column increments are
[
a=rac{u+v}{2},qquad
b=rac{v-u}{2},
]
[
c=rac{z+y}{2},qquad
d=rac{y-z}{2}.
]
Hence
[
a-b=u,qquad
cd=rac{y^2-z^2}{4}.
]

The switching scalar offset is the outer-pair cubic increment
[
Delta_{m sw}=omega/2.
]

A01 defines
[
L=a-b=u
]
and, after removing the quartic base term,
[
Z=18Delta_square R-3abK.
]
The exact switching identity is
[
Z=6uDelta_{m sw}+9cd.
]
Therefore the exact rational affine center
[
Theta_{mathbf Q}:=rac{Z}{6u}
]
has the simple form
[
oxed{
Theta_{mathbf Q}
=
rac{omega}{2}
+
rac{3(y^2-z^2)}{8u}.
}
	ag{1}
]

In particular the center is independent of the base ordinary defect (h_0)
and the ordinary-defect increment (v) once the natural moment
differences are used.

Modulo the real first prime, (1) reduces to A01's affine center whenever
(p
mid 2u).

## 2. Fixing the first record, (u,z,Theta_{mathbf Q}) leaves at most six
natural-coordinate continuations

Fix the first record
[
r_0=(Sigma_0,h_0,Tau_0,q_0)
]
and the common scalar level (t).  Fix exact integers
[
u
e0,qquad z
]
and one exact rational value (Theta_{mathbf Q}).

Then
[
Sigma_1=Sigma_0+u,qquad
Tau_1=Tau_0+z
]
are fixed.

Let (H=h_1) be the only free signed first moment of the second record.

A02's exact scalar identity
[
8t=-H^3-3HSigma_1^2+6HTau_1+6q_1Sigma_1
]
gives
[
oxed{
q_1(H)=
rac{
8t+H^3+3HSigma_1^2-6HTau_1
}{
6Sigma_1
}.
}
	ag{2}
]
Here (Sigma_1>0) for actual positive physical roots.

A02's unsigned cubic identity gives
[
Omega_1(H)
=
rac{
-3H^2Sigma_1+6Hq_1(H)-Sigma_1^3+6Sigma_1Tau_1
}{8}.
	ag{3}
]

Put
[
y(H)=q_1(H)-q_0,qquad
omega(H)=Omega_1(H)-Omega_0.
]
Equation (1) becomes
[
4u,omega(H)+3igl(y(H)^2-z^2igr)-8uTheta_{mathbf Q}=0.
	ag{4}
]

After multiplying by the fixed denominator (12Sigma_1^2), (4) is a
polynomial equation in (H) of **degree exactly six**.

The reason the top degree cannot cancel is transparent from (2)--(3):
[
q_1(H)=rac{H^3}{6Sigma_1}+O(H),
]
so
[
3y(H)^2
=
rac{H^6}{12Sigma_1^2}+O(H^4),
]
whereas
[
4u,omega(H)=O(H^4).
]
Thus the cleared polynomial has nonzero (H^6) coefficient.

Consequently there are at most six possible values of (h_1).

For each one, (2) fixes (q_1), and A02's natural-coordinate theorem says
[
(Sigma_1,h_1,Tau_1,q_1)
]
determines the ordered physical record with multiplicity at most four.

Hence
[
oxed{
#{r_1:
t(r_1)=t, 
DeltaSigma=u, 
DeltaTau=z, 
Theta_{mathbf Q}(r_0,r_1)=Theta
}
le24.
}
	ag{5}
]

No divisor estimate is used in this last fibre bound.

## 3. Meaning for the live A01 obstruction

A01's affine-center problem originally appears to retain broad variation in
[
Delta h, Delta q, DeltaTau, DeltaOmega.
]
Equation (5) shows that after one source record, the exact center and the
two natural shifts
[
(DeltaSigma,DeltaTau)
]
already determine the continuation up to an absolute constant.

So the unexplained affine-center multiplicity is effectively
**one-dimensional after (DeltaSigma) is part of the center code**:
it is the aggregation over
[
z=DeltaTau.
]

This matches A02's strongest orthogonality theorem:
every fixed exact shift
[
(DeltaSigma,DeltaTau)=(u,z)
]
costs only
[
O(M^eta n^4)
]
same-level pairs globally.

Therefore the signed successor can be stated more sharply:

> retain the affine center and Fourier-transform in the unsigned square
> moment (Tau) before taking absolute values.

If the center mass uses only a short menu of (z)-shifts, A02's
fourth-scale shift budget pays it.  If it spreads over many (z)-shifts,
that broadness is now an explicit one-dimensional variable suitable for
orthogonality / large-sieve treatment.

The former broad ((v,y,z)) obstruction has been reduced to the single
natural shift (z=DeltaTau) once the exact affine center is retained.
