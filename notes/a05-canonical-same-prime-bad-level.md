# A05 — one maximal first-prime level contains a canonical separated matching

**Status.** This is a rigorous refinement of the cleaned monochromatic matching theorem.  It uses A07's one-level pair bounds to put the obstruction inside a **single** large ((p,t)) cell and simultaneously separate the A07 product coordinates.

The unrestricted scalar eighth remains open.

## 1. A single superlinear colored cell is forced

The current fixed-ratio colored reservoir satisfies
[
sum_{p,t}m_{p,t}^2=n^{5+delta/2-o(1)}, 	ag{1}
]
while the total number of marked records is
[
sum_{p,t}m_{p,t}le n^{4+o(1)}. 	ag{2}
]
Therefore
[
oxed{
m:=max_{p,t}m_{p,t}
ge
rac{sum m_{p,t}^2}{sum m_{p,t}}
ge n^{1+delta/2-o(1)}.
} 	ag{3}
]

Fix one maximizing cell ((p_0,t_0)), and let
[
mathcal E=mathcal R_{p_0,t_0},qquad |mathcal E|=m.
]
The generic four-root completion bound gives
[
mle n^{2+o(1)}. 	ag{4}
]
Write
[
m=n^{	heta+o(1)},qquad
1+delta/2le	hetale2. 	ag{5}
]

All records in (mathcal E) have the same actual first prime and the same exact nonzero scalar level.

## 2. Import the A07 one-level normal form

Delete the three A07 one-product resonant record sets.  Their total size is
[
O(M^eta n)=o(m).
]
On the surviving family, each exact value of
[
A=(u_1-u_2)(u_4-u_3),quad
B=(u_1-u_3)(u_4-u_2),quad
C=(u_1+u_4)(u_2+u_3),quad
R=AB
]
has multiplicity (M^{o(1)}).

A01 also gives divisor-size fixed ((t_0,Omega)) fibres on the retained first-prime sector.

A07 proves the following pair bounds inside this same marked level:

* shared physical endpoint:
  [
  O(M^eta n m);
  ]
* for (Zin{A,B,C,R}),
  [
  #{|Z-Z'|le L}
  ll M^eta m(1+L);
  ]
* corrected tangent excess:
  [
  #{mathcal E^sharple K}
  ll M^eta m(1+K^{3/4});
  ]
* each A03 zero-code branch (U=0) or (V=0):
  [
  O(M^eta n m).
  ]

The fixed-((t,Omega)) theorem gives the same near-diagonal estimate
[
#{|Omega-Omega'|le L}ll M^eta m(1+L). 	ag{6}
]

The fixed-value divisor theorems for (A,B,C,R,Omega) also imply that the pair set where the corresponding reduced ratio is at most (n) has size
[
O(M^eta n m). 	ag{7}
]
For (R) this is the existing fixed-resultant corollary; for (A,B,C,Omega), fix the first value, enumerate the (M^{o(1)}n) candidate partner values by gcd/reduced cofactor, and use the divisor-size fixed-value fibre.

Finally the factor-level cross-gap-divides-partner-resultant branch costs
[
O(M^eta n m) 	ag{8}
]
inside this one level, directly from its proof: after the first record is fixed, the relevant gap is chosen from divisor-many candidates, one partner endpoint costs (n), and the remaining binary score is divisor-thin.

## 3. Adaptive separation scale

Choose
[
ho=
rac{4(	heta-1)}{3	heta}+arepsilon_0 	ag{9}
]
for a sufficiently small fixed (arepsilon_0>0).  Since (1<	hetale2),
[
0<holerac23+arepsilon_0.
]

Put
[
L=m^{1-ho},qquad
K=m^{4/3-ho}. 	ag{10}
]
Then
[
m^{1-3ho/4}
le n^{1-carepsilon_0+o(1)}, 	ag{11}
]
so the tangent-bad pair count is
[
O(M^eta n^{1-carepsilon_0}m)
subset O(M^eta n m). 	ag{12}
]
Also (Lle n^{1+o(1)}), and more precisely
[
L
=
n^{(4-	heta)/3-c'arepsilon_0+o(1)}
ge
n^{2/3-c'arepsilon_0-o(1)}. 	ag{13}
]

Thus the union of all pair conflicts listed below has only
[
O(M^eta n m) 	ag{14}
]
ordered pairs:

1. shared endpoint;
2. equal ordinary defect (h) (using the one-level fixed-(h) multiplicity (O(M^eta n)));
3. (|Z-Z'|le L) for (Z=A,B,C,R,Omega);
4. reduced ratio (le n) for (Z=A,B,C,R,Omega);
5. cross-gap divides partner resultant;
6. corrected tangent excess (le K);
7. A03 (U=0) or (V=0).

## 4. Extract the canonical matching

Make the conflict graph on the (m(1-o(1))) surviving records.  Its ordered edge count is
[
ell M^eta n m.
]
Caro--Wei/Turán gives an independent set of size
[
alpha
gg
rac{m^2}{m+e}
gg
M^{-eta}rac{m}{n}. 	ag{15}
]
By (3),
[
oxed{
alphage n^{delta/2-o(1)}.
} 	ag{16}
]

Call this independent family (mathcal M).

It has all of the following properties simultaneously.

### Common color and level

Every (rinmathcal M) has
[
p(r)=p_0,qquad t(r)=t_0.
]

### Physical matching

The records are pairwise endpoint-disjoint.

### Ordinary-defect rainbow

All ordinary defects (h(r)) are distinct.

### Five separated arithmetic coordinates

For every distinct (r,r'inmathcal M) and every
[
Zin{A,B,C,R,Omega},
]
[
oxed{|Z(r)-Z(r')|>Lge n^{2/3-o(1)}.} 	ag{17}
]
Moreover
[
oxed{
rac{min(|Z(r)|,|Z(r')|)}
{gcd(|Z(r)|,|Z(r')|)}
>n.
} 	ag{18}
]

### Existing off-diagonal cuts

No cross-gap of one record divides the partner resultant.

### Strong quartic non-tangency

[
oxed{
mathcal E^sharp_r(r')>K=m^{4/3-ho}.
} 	ag{19}
]

### Full A03 pair-code activation

For every ordered pair,
[
U=C_{t_0}(h)-C_{t_0}(h')
e0,
qquad
V=X^2-X'^2
e0.
]
Hence
[
36a^2(R-R')=U+V
]
and every fixed ((t_0,U,V)) has only (M^{o(1)}) actual pair lifts.

Therefore the (alpha^2) ordered pairs from (mathcal M) realize
[
oxed{n^{delta-o(1)}}
]
distinct nonzero A03 pair-code points ((U,V)). 	ag{20}

## 5. Why this is the right obstruction object

This one family simultaneously removes all of the easy explanations:

* it is not a rooted star;
* it is not a union of private prime rows;
* it is not a fixed-gap or fixed-(h) curve;
* it is not concentrated in any A07 product coordinate;
* it is not near the resultant or determinant diagonal;
* it is not a small-reduced-ratio family;
* it is not in the factor-divisibility branch;
* it is not near the quartic tangent locus;
* it is not in either A03 zero-code coordinate.

The remaining question is genuinely global:

> can one exact first-prime / scalar-level cell contain
> (n^{delta/2-o(1)}) endpoint-disjoint records whose five arithmetic
> coordinates (A,B,C,R,Omega) are pairwise (n^{2/3-o(1)})-separated
> while all A03 pair codes remain nondegenerate?

A08's current constructions do not realize this package.  In particular, its strongest nonlinear fixed-level family still concentrates the ordinary defect, whereas (mathcal M) is (h)-rainbow.

This is the canonical A05 adversary to attack next.
