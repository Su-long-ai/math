# A05 — row normalization pays every bounded-fibre endpoint-feature collision

**Status: PROVED target-scale covariance bound. The unrestricted scalar eighth remains OPEN.**

The shared-root estimate in `notes/a05-row-normalized-shared-root-covariance.md` extends verbatim to any endpoint feature whose fibres on the physical root set are subpower. At the critical first-prime scale (pasymp M), this pays not only literal root reuse but also cross-record equality of
[
xmod p,qquad P(x)mod p,qquad P'(x)mod p,
]
and any fixed finite collection of bounded-degree polynomial endpoint features.

Thus the remaining endpoint-disjoint A01 covariance may be cleaned to a genuinely modularly separated eight-root sector at the same (n^{-1+o(1)}) normalized price.

## 1. General feature lemma

Fix one good first prime (p). Let (mathcal C_p) be A01's physical chord family, partitioned into score rows
[
mathcal R_g,qquad N_g=|mathcal R_g|.
]
For nonzero exact (t), let (C_g(t)) be the usual ordered same-row transition count.

Let
[
phi:Alongrightarrow mathcal S
]
be any endpoint feature. Write
[
a_s=|{xin A:phi(x)=s}|,qquad
b_phi=max_s a_s.
	ag{1}
]

For a row (g), define the endpoint-incidence count
[
d_g(s)
=
sum_{cinmathcal R_g}
#{xin V(c):phi(x)=s}.
	ag{2}
]
For a transition pair ((c,c')inmathcal R_g^2) of exact difference (t), let
[
D_{g,t}(s)
]
count it if at least one of its four physical endpoints has feature value (s).

Summing over exact differences,
[
sum_tD_{g,t}(s)le 2d_g(s)N_g,
	ag{3}
]
because the feature can occur in the first or the second chord. Hence
[
sum_trac{D_{g,t}(s)}{N_g}le2d_g(s).
	ag{4}
]

Now sum over rows. A fixed physical root belongs to at most (O(n)) oriented physical chords, so
[
sum_g d_g(s)ll n,a_s.
	ag{5}
]
Therefore
[
oxed{
sum_{g,t}rac{D_{g,t}(s)}{N_g}
ll n,a_s.
}
	ag{6}
]

## 2. Cross-record feature collisions are target-scale

Take two same-(t) transitions from rows (g,h). If some endpoint of the first and some endpoint of the second have the same feature value (s), the pair is counted by
[
D_{g,t}(s)D_{h,t}(s).
]
Overcounting multiple coincidences is harmless.

Thus the unnormalized feature-collision covariance is bounded by
[
egin{aligned}
S_phi
&le
sum_ssum_t
left(sum_grac{D_{g,t}(s)}{N_g}ight)^2\
&le
sum_s
left(sum_{g,t}rac{D_{g,t}(s)}{N_g}ight)^2\
&ll
n^2sum_s a_s^2\
&le
oxed{,b_phi,n^3,}.
end{aligned}
	ag{7}
]

Consequently its contribution to A01's (n^{-4})-normalized covariance is
[
oxed{
ll rac{b_phi}{n}.
}
	ag{8}
]

No row-size lower bound, divisor theorem, positivity of a Fourier coefficient, or first-prime mixing theorem is used. The reciprocal (1/N_g) normalization is exactly what cancels the free same-row partner.

For a fixed finite menu (phi_1,ldots,phi_J), the union of all cross-record collisions costs
[
ll n^{-1}sum_{j=1}^J b_{phi_j}.
	ag{9}
]

## 3. Critical-scale modular features

Assume the current maximal-band regime
[
pasymp n^{2-o(1)},qquad Masymp n^2,
]
and put
[
B=1+rac Mp=n^{o(1)}.
	ag{10}
]

### Physical root residue

For
[
phi_0(x)=xmod p,
]
each residue has at most (B) physical lifts, so
[
b_{phi_0}le B=n^{o(1)}.
]

### Cubic score residue

For
[
phi_1(x)=P(x)mod p,
]
a fixed value has at most three root residues modulo (p) once the fixed finitely many coefficient primes are removed. Hence
[
b_{phi_1}le3B=n^{o(1)}.
]

### Derivative residue

For
[
phi_2(x)=P'(x)mod p,
]
the derivative is a nonconstant quadratic modulo every retained large good prime, so
[
b_{phi_2}le2B=n^{o(1)}.
]

More generally, for any fixed nonconstant (Finmathbf Z[X]) of bounded degree with nonzero reduction modulo the retained prime,
[
phi_F(x)=F(x)mod p
]
has
[
b_{phi_F}ll_F B=n^{o(1)}.
	ag{11}
]

Therefore all cross-record collisions in any fixed finite list of such endpoint features contribute only
[
oxed{n^{-1+o(1)}}
]
to the normalized covariance.

## 4. Strengthened residual

Main has already paid literal shared-root covariance. Combining that theorem with (8)--(11), the unresolved different-row same-level covariance may be restricted further to pairs of four-root records which are:

- physically endpoint-disjoint;
- cross-distinct in root residues modulo (p);
- cross-distinct in endpoint cubic-score residues modulo (p);
- cross-distinct in derivative residues modulo (p);

after also retaining the existing within-record genericity deletions.

Thus, on the standard individually generic four-root support, the surviving eight endpoints are fully separated in these three modular feature systems.

This is exactly the alias-free regime in which B09's nonzero-level conic code, B04 switch charts, and support-side smooth-secant conditions are cleanest. It removes the need to pay those cross-record endpoint aliases again by an unnormalized positive count.

## 5. Scope

The lemma requires a feature with subpower **endpoint fibre**. It does not apply to:
- an arbitrary row label depending on two roots;
- the exact quotient lift (k(c));
- B09's conic phase (lambda);
- a feature whose reduction becomes constant at the tested prime.

It also does not by itself give cancellation on the alias-free residual.

**Next:** rerun the A04/B09 switch dictionary only on this modularly separated endpoint-disjoint sector. Any remaining failure of the global Bessel transfer is then a genuine row/lift/code-correlation problem, not a root/score/derivative alias.
