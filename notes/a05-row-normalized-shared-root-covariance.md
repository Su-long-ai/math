# A05 — row normalization pays the entire shared-root cross-row covariance

**Status.** This proves a target-scale bound for one exact part of A01's final
medium/small-row covariance.  The unrestricted scalar eighth remains open.

Fix one good first prime (p) and use A01's cleaned chord family
[
mathcal C_p={c=(x,y)},
qquad
omega(c)=P(x)-P(y),
qquad
g(c)=omega(c)mod p.
]
Let
[
mathcal R_g={c:g(c)=g},
qquad
N_g=|mathcal R_g|.
]
For nonzero integer (t),
[
C_g(t)
=
#{(c,c')inmathcal R_g^2:
omega(c)-omega(c')=t}.
]
A01's remaining normalized cross-row covariance is
[
rac1{n^4}
sum_{g
e h}sum_{t
e0}
rac{C_g(t)C_h(t)}{N_gN_h}. 	ag{1}
]

We isolate the subfamily in which the two four-root records represented by
((c,c')) and ((d,d')) share at least one physical root.

## 1. Rooted row-translation counts

For a physical root (x), define
[
D_{g,t}(x)
=
#Bigl{
(c,c')inmathcal R_g^2:
omega(c)-omega(c')=t, 
xin V(c)cup V(c')
Bigr},
	ag{2}
]
where (V(c)) is the two-endpoint set of the chord (c).

Any ordered pair of same-(t) row records from rows (g,h) that shares a
physical root is counted by
[
sum_x D_{g,t}(x)D_{h,t}(x).
	ag{3}
]
Pairs sharing more than one root are overcounted, which is harmless.

Let
[
d_g(x)
=
#{cinmathcal R_g:xin V(c)}.
	ag{4}
]
Summing (2) over all (t), a record pair containing (x) has (x) in the
first chord or in the second chord.  Hence
[
sum_t D_{g,t}(x)
le 2d_g(x)N_g.
	ag{5}
]
Therefore
[
sum_trac{D_{g,t}(x)}{N_g}
le 2d_g(x). 	ag{6}
]

Now sum over rows.  Since the rows partition the physical chord family,
[
sum_g d_g(x)
=
#{cinmathcal C_p:xin V(c)}
ll n,
	ag{7}
]
with only the fixed role/core constant hidden.  Thus
[
oxed{
sum_{g,t}rac{D_{g,t}(x)}{N_g}
ll n.
}
	ag{8}
]

No divisor theorem, row-size lower bound, or genericity input is needed here:
the reciprocal (1/N_g) exactly cancels the number of possible partners in
that row.

## 2. Target-scale shared-root covariance

By positivity,
[
egin{aligned}
S_{m sh}
&:=
sum_xsum_t
left(
sum_grac{D_{g,t}(x)}{N_g}
ight)^2\
&le
sum_x
left(
sum_{g,t}rac{D_{g,t}(x)}{N_g}
ight)^2.
end{aligned}
	ag{9}
]
Using (8) and at most (n) physical roots,
[
oxed{
S_{m sh}ll n^3.
}
	ag{10}
]

Consequently the shared-root portion of (1) is
[
oxed{
rac{S_{m sh}}{n^4}
ll n^{-1}.
}
	ag{11}
]
This is exactly the target normalized scale, with room for the usual
(n^{o(1)}) role/core bookkeeping.

The estimate includes all row sizes, so it is compatible with A01's prior
large-row pruning and is strongest on the remaining medium/small-row sector.

## 3. Structural consequence

A01's final covariance problem may now be restricted further:

* (g
e h);
* (2le N_g,N_h<n^{1-o(1)});
* the two same-(t) four-root records are **endpoint-disjoint**.

Thus the physical root-reuse sector is no longer part of the zero-mode
obstruction after the genuine (1/N_g) normalization is retained.

This is sharper than the earlier unnormalized A05 theorem
[
#{	ext{same-level record pairs sharing a root}}
ll M^eta n^5,
]
because it uses the exact first-prime projection weights and lands directly
at A01's normalized (n^{-1}) target.

## 4. Relation to the rainbow-sunflower decomposition

The mass-preserving A05 sunflower decomposition remains useful as a
structural witness, but (11) shows that its **positive shared-root
cross-row covariance is already paid**.  Any remaining use of the
sunflowers must therefore be genuinely signed (for example, retaining the
center as a Hilbert coordinate together with the exact switch/determinant
phase), not another positive root-reuse count.

In particular the final obstruction cannot be a collection of heavy rooted
stars whose pairwise mass merely aligns at one exact carry: row normalization
absorbs all such shared-root covariance.

## 5. Next

Attack only the endpoint-disjoint medium/small-row covariance
[
rac1{n^4}
sum_{g
e h}sum_{t
e0}
rac{C_g(t)C_h(t)}{N_gN_h}
]
after deleting the shared-root pairs above.

The surviving records now have eight distinct physical endpoints and
different score rows.  This is the correct place to combine A07's
near-Sidon exact moment-shift codes and A01's cofactor-chirp orthogonality.
