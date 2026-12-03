# Integrator no-go — the native additive coordinate is Latin on a CRT heavy strip

**Status: PROVED exact typing obstruction. Scalar eighth remains OPEN.**

The new generic rank theorem
[
rmapsto(C_r,Z_r,Q_r)
]
correctly repairs the *pointwise algebraic* 3-to-2 center-dimension problem.
However, on the canonical synchronized CRT heavy strip the third coordinate
(C_r) cannot supply the missing two-port spectral strictness.

The reason is exact and elementary.

Let
[
mathcal B={R_j:jin J}
]
be one synchronized strip on two fixed p-rows and one exact nonzero q-native
level.  By construction every leaf uses a **different q-column** (j).
The q-column is precisely the common native pair-score residue of the
vertical record:
[
oxed{
C(R_j)=b_jinmathbf F_q.
}
	ag{1}
]
The selected q-score support is injective, hence
[
j
e kLongrightarrow C(R_j)
e C(R_k).
	ag{2}
]

Fix a center (R_j).  For an outer leaf (R_k), the native additive edge
coordinate is
[
	au_{jk}=C(R_k)-C(R_j).
	ag{3}
]
Therefore
[
oxed{
kmapsto	au_{jk}
	ext{ is injective for every fixed center }j.
}
	ag{4}
]

Consequences:

1. the additive native character
   [
   e_q(gamma	au_{jk})
   =
   e_q(-gamma C_j)e_q(gamma C_k)
   	ag{5}
   ]
   is a pure vertex gauge on the complete strip;
2. for every fixed center and every (	au), there is at most one book
   neighbor in that (	au)-cell;
3. hence the same-(	au) off-diagonal neighbor correlation used by C01's
   character-preserving port polarization is **identically zero** when
   restricted to the pure synchronized book.

Thus the legitimate (gamma)-coordinate is useful as a deterministic
pointwise tag and in global pair-atom Parseval, but it cannot be counted as
a third non-coboundary spectral coordinate for the two-port wedge.

This clarifies the role of
`notes/integrator-center-score-two-port-generic-rank.md`:

- **valid use:** fixed ((C,Z,Q)) generic center recovery / aggregate HBL
  refinements before closed-word contraction;
- **invalid use:** treating (C) or (gamma) as an additional cycle phase
  that creates centerwise same-label collisions.

---

## 1. Why the q-column equals the native score

In the frozen single-real-pair CRT array, cell ((i,j)) stores one actual
unordered pair (U_{ij}) with exact score (s_{ij}) satisfying
[
s_{ij}equiv a_ipmod p,
qquad
s_{ij}equiv b_jpmod q.
	ag{6}
]

A vertical leaf on fixed p-rows (i,i') is
[
R_j=(U_{ij},U_{i'j}).
]
Its two pair scores are congruent modulo (q):
[
T(U_{ij})equiv T(U_{i'j})equiv b_jpmod q.
	ag{7}
]

This is exactly the alternate pair-score/native score coordinate (C) of
the q-native conditional record.  Therefore (1) holds.

The one-real-pair support uses distinct q-score columns, so the (b_j)'s are
distinct on the strip.

---

## 2. Exact diagonalization of the same-shift center energy

Use C01's notation
[
F_r(chi,	au)
=
sum_{substack{s:\C_s-C_r=	au}}
b_schi(W(r,s)).
	ag{8}
]

Restrict the target sum to (sinmathcal B).

By (4), every ((r,	au))-fibre contains at most one book leaf. Hence
[
oxed{
|F_r(chi,	au)|^2
=
sum_{substack{sinmathcal B:\C_s-C_r=	au}}
b_s^2
}
	ag{9}
]
for every character (chi).

The off-diagonal part
[
|F_r|^2-D_r(	au)
]
is therefore exactly zero.

Equivalently, for any split of the neighbors into two ports,
[
F_{r,1}(chi,	au)
overline{F_{r,2}(chi,	au)}
=0
	ag{10}
]
inside the pure book, because the unique leaf in a (	au)-cell cannot lie
in both ports.

Thus the character-preserving polarization theorem is correct globally, but
the canonical CRT heavy-strip mass itself sits entirely in its atomic
diagonal with respect to the native additive coordinate.

---

## 3. Closed-word cancellation

For any closed directed word
[
R_{j_0}	o R_{j_1}	ocdots	o R_{j_m}=R_{j_0},
]
the native additive increments telescope:
[
sum_{ell=0}^{m-1}
(C_{j_{ell+1}}-C_{j_ell})=0.
	ag{11}
]

Hence the product of additive phases is
[
prod_ell
e_q!left(
gamma(C_{j_{ell+1}}-C_{j_ell})
ight)
=1.
	ag{12}
]

So (gamma) carries no nontrivial holonomy on the root-private CRT book.
This is the exact analogue of the earlier transpose-gauge no-go.

---

## 4. Correct updated frontier

The synchronized-book strictness cannot come from:

- another fixed native-score fibre;
- centerwise same-(	au) polarization;
- treating the generic rank coordinate (C) as an extra independent
  character saving.

A successful theorem must instead use one of:

1. the genuinely nonseparable relative two-port labels ((H_{m gr},Q))
   across **different** native shifts;
2. exact integer carry / CRT lift geometry before the additive gauge is
   collapsed;
3. a whole-book algebraic stability theorem which turns high relative-label
   energy into a paid exact carrier;
4. a pair-atom-level operator which never requires two neighbors in one
   (	au)-cell.

The generic rank-three theorem remains useful for (3) as a deterministic
center state, but not as a spectral gain.

No scalar-eighth closure is claimed.
