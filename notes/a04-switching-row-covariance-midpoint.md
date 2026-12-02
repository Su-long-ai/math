# A04: switching identifies the exact opposite-row two-transition object in A01

Status: **PROVED (exact weighted switching identity).**

This is the direct interface between A04's root-pair switching and A01's
remaining row-normalized cross-carry covariance.

## 1. Chord and row notation

For a physical chord (c=(x,y)), write
[
omega(c)=P(x)-P(y),qquad z_c(alpha)=w_xoverline{w_y},e(alphaomega(c)).
]
Fix a first prime (p).  Use the centered residue representative
[
ho_p(m)in[-(p-1)/2,(p-1)/2]
]
and define the row and lift of a chord by
[
g(c)=ho_p(omega(c)),qquad
k(c)=rac{omega(c)-g(c)}p.
]

A four-root record is an ordered pair of chords ((c,c')), with score
[
t=omega(c)-omega(c').
]
The first-prime condition (pmid t) says precisely that (c,c') lie in
the same residue row.  If (t=pK), then
[
k(c)-k(c')=K.
]

For a row (g), A01's weighted carry coefficient is
[
C_g(K)
=
sum_{substack{c,c'inmathcal R_g\k(c)-k(c')=K}}
z_c(alpha)overline{z_{c'}(alpha)}.
]

## 2. The cross-row covariance is a four-chord switching sum

Take two rows (g,h) and two ordered transitions
[
(c,c')inmathcal R_g^2,qquad
(d,d')inmathcal R_h^2
]
with the same nonzero lift difference
[
k(c)-k(c')=k(d)-k(d')=K
e0.
	ag{1}
]

The corresponding summand in A01's off-diagonal covariance
(C_g(K)overline{C_h(K)}) is
[
oxed{
zeta_{m cov}
=
z_coverline{z_{c'}}
overline{z_d}z_{d'}.
}
	ag{2}
]

Set
[
delta=ho_p(g-h).
]
Since (g-h=delta+mp) for some (min{-1,0,1}), the two *crossed*
transitions
[
(c,d),qquad(d',c')
]
have exact scores
[
omega(c)-omega(d)
=delta+p,k_+,
]
[
omega(d')-omega(c')
=-delta+p,k_-,
]
where
[
k_+=k(c)-k(d)+m,qquad
k_-=k(d')-k(c')-m.
]
Using (1),
[
oxed{k_++k_-=0.}
	ag{3}
]

Their residues are the opposite nonzero rows (delta,-delta) whenever
(g
e h).  Their physical coefficients multiply to
[
egin{aligned}
zeta_+zeta_-
&=(z_coverline{z_d})(z_{d'}overline{z_{c'}})\
&=oxed{z_coverline{z_{c'}}overline{z_d}z_{d'}}
=zeta_{m cov}.
end{aligned}
	ag{4}
]

Thus every off-diagonal A01 covariance atom is exactly a pair of
opposite-residue transitions whose quotient lifts sum to zero, with the
original physical rank-one coefficient preserved multiplicatively.

This is not an absolute-value majorization: (4) is an exact complex identity.

## 3. Same-orientation collision version

For comparison, if both original four-root records have score (+pK),
rather than using the conjugated second record in the covariance, the
crossed transitions are
[
(c,d'),qquad(d,c').
]
They have opposite residues (delta,-delta), their quotient lifts obey
[
oxed{k_++k_-=2K,}
	ag{5}
]
and their coefficient product is the product of the two original
same-orientation record coefficients.

Equation (3), not (5), is the version corresponding to the
(C_g(K)overline{C_h(K)}) term in A01.

## 4. The row normalization must remain attached to the original rows

The covariance atom (2) carries the exact weight
[
rac1{N_gN_h}.
]
Switching sends its two transitions to opposite difference residues
(delta,-delta), but it does **not** justify replacing this weight by
(1/(N_delta N_{-delta})).  Those are different row populations.

Therefore the switched A01 residual has the exact form
[
sum_{g
e h}sum_{K
e0}
rac1{N_gN_h}
sum_{substack{c,c',d,d'\
k(c)-k(c')=k(d)-k(d')=K}}
z_coverline{z_{c'}}overline{z_d}z_{d'},
	ag{6}
]
and every summand can be rewritten using (3)--(4) as a paired
opposite-residue transition with zero-sum lifts.

This gives the precise structured class missing from the generic
rank-one chirp problem:

- two original small rows (g
e h);
- equal nonzero within-row lift differences (K);
- two crossed transitions in rows (delta,-delta);
- opposite quotient lifts (k_+=-k_-);
- the exact reciprocal normalization (1/(N_gN_h));
- and the physical rank-one coefficient product (4).

A01's unrestricted rank-one endpoint-chirp bound is false, but its
counterexample has not been shown to realize this entire
opposite-residue, zero-sum, tiny-row package.

## 5. Highest-value next theorem

Prove a **paired opposite-row chirp/Bessel estimate** for (6), retaining
the original (1/(N_gN_h)) weights and the zero-sum lift condition
(k_++k_-=0).

Do not apply the complete-field chirp frame separately to the two
transitions after taking absolute values: that loses the product identity
(4), which is the only coupling between their physical coefficients.

This is the exact A04-to-A01 graph-inverse interface.  It is narrower than
the false arbitrary rank-one estimate and is forced by every off-diagonal
same-carry covariance atom.
