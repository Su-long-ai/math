# C4 / B09: native re-pairing reciprocity of the antisymmetric kernel

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED exact native-prime reciprocity between the literal antisymmetric B09 kernel and the fixed-increment transition re-pairing involution. If two chord states have equal nonzero cubic score modulo the native prime, then
[
arphi(c,d),arphi(ho c,ho d)
=
-,d(c),d(ho c).
]
Thus the B09 vertical factor and the re-paired block-offset state are reciprocal coordinates up to an explicit diagonal score gauge. This is the first direct bridge from the literal B09 character to the exact proper switch/block-offset color.

This continues
`support-parallel-ladder-b09-antisymmetric-kernel.md`,
`c4-l2-transition-repair-hard-hard-rectangle-kernel.md`, and
`c4-l2-block-offset-hard-hard-model.md`.

---

## 1. Literal antisymmetric kernel

Work over a good field of characteristic (p>3) with
[
P_kappa(X)=X^3+kappa X,
qquad
Q_kappa(u,v)=u^2+uv+v^2+kappa.
]

For an oriented chord
[
c=(x,y)
]
write
[
j=x-y,
qquad
s_c=d(c)=P_kappa(x)-P_kappa(y)
=jQ_kappa(x,y).
]

For a second chord
[
d=(z,w)
]
put
[
k=z-w,
qquad
s_d=d(d)=kQ_kappa(z,w).
]

The symmetric switched factor is
[
mu(c,d)
=
rac{
(z-x)Q_kappa(w,y)
-(w-y)Q_kappa(z,x)
}{
(z-x)Q_kappa(z,x)
}.
	ag{1}
]

The gauge-free antisymmetric B09 kernel is
[
oxed{
arphi(c,d)
=
rac{
jQ_kappa(z,w)-kQ_kappa(x,y)
}{
mu(c,d)
}.
}
	ag{2}
]

It satisfies
[
arphi(d,c)=-arphi(c,d).
]

---

## 2. Native same-score coordinates

Assume
[
oxed{
s_c=s_d=:S
e0
pmod p.
}
	ag{3}
]

This is exactly the situation of one fixed-increment physical transition
at a native prime
[
pmid D.
]

Write the chord centers
[
X=x+y,
qquad
Z=z+w,
]
and put
[
A=k-j,
qquad
m=j+k,
qquad
q=Z-X.
	ag{4}
]

The native symmetric-factor theorem gives
[
oxed{
mu(c,d)
=
rac{4Aq}{q^2-A^2}.
}
	ag{5}
]

Since
[
Q_kappa(x,y)=S/j,
qquad
Q_kappa(z,w)=S/k,
]
the determinant numerator in (2) is
[
jrac Sk-krac Sj
=
S,rac{j^2-k^2}{jk}.
]

Using
[
j^2-k^2=-Am,
qquad
jk=rac{m^2-A^2}{4},
]
one obtains
[
oxed{
arphi(c,d)
=
-,S,
rac{
m(q^2-A^2)
}{
q(m^2-A^2)
}.
}
	ag{6}
]

So on a native vertical transition the entire literal B09 kernel is one
score gauge times a projective rational function of the gap-sum/center-shift
coordinates.

---

## 3. Re-pair the same four roots

The score equality (3) rearranges to
[
P_kappa(z)-P_kappa(x)
=
P_kappa(w)-P_kappa(y).
	ag{7}
]

Therefore the crossed chords
[
oxed{
widetilde c=(z,x),
qquad
widetilde d=(w,y)
}
	ag{8}
]
also have a common score
[
widetilde S
=
d(widetilde c)
=
d(widetilde d)
=
P_kappa(z)-P_kappa(x).
	ag{9}
]

This is the same fixed-increment re-pairing involution, up to the harmless
global orientation convention used in the transition-repair checkpoint.

For the repaired pair, the three native coordinates transform as
[
oxed{
widetilde A=-A,
qquad
widetilde m=q,
qquad
widetilde q=-m.
}
	ag{10}
]

Indeed the repaired chord gaps are
[
z-x=rac{q+A}{2},
qquad
w-y=rac{q-A}{2}.
]

Applying (6) to the repaired pair gives
[
oxed{
arphi(widetilde c,widetilde d)
=
widetilde S,
rac{
q(m^2-A^2)
}{
m(q^2-A^2)
}.
}
	ag{11}
]

---

## 4. Exact reciprocity

Multiplying (6) and (11), every projective factor cancels:
[
oxed{
arphi(c,d),
arphi(widetilde c,widetilde d)
=
-,Swidetilde S.
}
	ag{12}
]

Equivalently,
[
oxed{
arphi(c,d)
=
-rac{
d(c),d(widetilde c)
}{
arphi(widetilde c,widetilde d)
}.
}
	ag{13}
]

This identity is valid on the clean nonzero native chart.  The deleted
factors are exactly the already-separated zero score, zero B09 phase and
cross-gap denominator lanes.

No approximation is involved; the only modular input is the native
same-score condition (3).

---

## 5. Interface with one exact fixed-D transition

Let
[
E=(c,d)inmathcal E_D,
qquad
pmid D.
]

Under the exact transition re-pairing
[
ho(E)=(widetilde c,widetilde d),
]
write the repaired source score as
[
q(E)=d(widetilde c).
]

The block-offset checkpoint gives
[
q(E)=-eta(E)
]
up to orientation, and fixed
[
(D,eta)
]
has only (M^{o(1)}) physical transition lifts.

Equation (13) becomes
[
oxed{
arphi_E^{m vert},
arphi_{ho(E)}^{m vert}
=
d(c),eta(E)
}
	ag{14}
]
up to the fixed sign convention.

Thus the literal native B09 vertical factor is reciprocal to the repaired
vertical factor, with a completely explicit product of

- the original exact source chord score;
- the exact re-paired block-offset coordinate.

The latter is exactly the vertex coordinate whose difference is the
companion switched level.

---

## 6. One C4 principal cell in mixed original/repaired form

Take a root-disjoint parallel pair
[
E=(a,b),
qquad
F=(a',b')
]
at the same native increment (D).

Its gauge-free principal holonomy is
[
mathcal H(E,F)
=
rac{
arphi(a,b)arphi(a',b')
}{
arphi(a,a')arphi(b,b')
}.
	ag{15}
]

Apply (13) to the two vertical factors:
[
arphi(a,b)
=
-rac{
d(a)d(widetilde a)
}{
arphi(widetilde a,widetilde b)
},
]
[
arphi(a',b')
=
-rac{
d(a')d(widetilde a')
}{
arphi(widetilde a',widetilde b')
}.
]

Hence
[
oxed{
mathcal H(E,F)
=
rac{
d(a)d(widetilde a),
d(a')d(widetilde a')
}{
arphi(a,a')arphi(b,b'),
arphi(widetilde a,widetilde b),
arphi(widetilde a',widetilde b')
}.
}
	ag{16}
]

The first line is a product of **vertex score gauges**.  The denominator
contains

- the two original horizontal B09 factors;
- one repaired vertical B09 factor for each transition.

So principal B09 geometry is now explicitly tied to the re-paired
fixed-score state on which the companion switch is a proper difference
color.

---

## 7. Why this is useful on the superwide C4 graph

For the fixed-D transition graph, every vertex (E) has

- a near-injective exact block-offset (eta(E));
- a repaired source score (q(E)=-eta(E));
- a companion switch on an edge
  [
  t=eta(F)-eta(E).
  ]

Equation (16) shows that the literal B09 principal selector does not live on
a coordinate system independent of this additive graph.

After one diagonal score gauge is removed, its vertical B09 factors are
the **reciprocals of B09 factors on the repaired transitions whose source
scores are exactly the proper-color coordinates**.

This is the missing algebraic bridge needed to combine

- the fixed-score B09 ratio-fibre theorem;
- the switched-level proper coloring;
- the literal principal/nonprincipal split

without projecting away the exact score row first.

---

## 8. Successor

Use the repaired source score
[
q(E)=-eta(E)
]
as the exact score coordinate in the two-reference fixed-score B09 ratio
theorem.

For a principal C4 edge (Esim F), the mixed identity (16) retains both
(q(E)) and (q(F)), whose difference is the hard companion switch.

A successful continuation should show that the dimension-two modular
rank-one escape becomes finite continuation once these repaired exact score
rows are held fixed, except on the already-isolated cyclic/critical carrier.

That would turn the superwide hard-level support from an obstruction into
the missing averaging coordinate rather than summing it out.

**Main scalar theorem remains OPEN.**
