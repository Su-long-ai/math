# C01 checkpoint — thin original rows and two broad pair-score planes are physically compatible

**Status: CORRECTED / PROVED control family. Scalar eighth remains OPEN.**

This file corrects the first construction in commit `020f1e2`.
That version reused the same Sidon set (B) in both reflected blocks
(R-B) and (T-B). Then
[
(T-b)-(R-b)=T-R
]
for every (bin B), so the nonzero row (T-R) had multiplicity
(asymp |B|). The claimed uniform bound (N_g=O(1)) did not hold.

The control-family conclusion itself survives after one necessary repair:
use **two disjoint halves of one larger Sidon set** for the two broad
pair-score planes.

---

## 1. Corrected Sidon score core

Let
[
B=B_1sqcup B_2subsetmathbf Z
]
be a Sidon set of size (2m), split into two disjoint subsets
[
|B_1|=|B_2|=m,
]
and contained in an interval of length (O(m^2)).

Choose two large separated shifts (R,T), and define
[
oxed{
S
=
B_1cup B_2cup(R-B_1)cup(T-B_2).
}
	ag{1}
]

Take the shifts far enough apart that these four blocks are disjoint and,
after choosing
[
pequiv2pmod3,qquad pasymp m^2,
]
all relevant sums and differences embed without modular wraparound.

Then
[
|S|=4m=:n.
]

Because the cube map is a permutation of (mathbf F_p), this score set is
realized by an actual pure-cubic first-prime root core
[
A={xinmathbf F_p:x^3in S},
]
at the critical scale
[
pasymp n^2.
]

---

## 2. Every nonzero original row is bounded

Every block in (1) is of the form
[
epsilon B_i+ho,
qquad
epsilonin{pm1},
quad
iin{1,2}.
]

Fix two ordered block types and one nonzero score difference (g).
After removing the fixed block shift, the equation is one of

[
b-b'=d,
qquad
b+b'=d,
]
with (b,b'in B).

For a Sidon set:

- every nonzero difference has (O(1)) ordered representations;
- every prescribed sum has (O(1)) ordered representations.

The only dangerous high-multiplicity case would be the **zero internal
difference**
[
b-b'=0
]
inside two equally oriented translated copies of the same underlying
elements.

That is exactly what the incorrect construction allowed between
(R-B) and (T-B).

In the corrected construction, the only two distinct negative translated
blocks are
[
R-B_1,qquad T-B_2,
]
and (B_1cap B_2=arnothing). Therefore (b=b') is impossible across
those blocks.

Inside one block, zero internal difference produces only the actual score
difference (g=0), which is outside the nonzero-row claim.

Since there are only sixteen ordered block pairs,
[
oxed{
max_{g
e0}N_g=O(1).
}
	ag{2}
]

Thus every nonzero original A01 row lies in a constant dyadic bin:
[
G,G'=O(1).
]

---

## 3. Two broad alternate pair-score planes remain

For every (bin B_1),
[
b+(R-b)=R.
]
Both orientations occur, so
[
d_Rge2m=rac n2.
]

Likewise, for (bin B_2),
[
b+(T-b)=T,
]
and
[
d_Tge2m=rac n2.
]

Hence
[
oxed{
d_R,d_Tasymp n
}
	ag{3}
]
for two distinct pair-score planes (R
e T), while all nonzero original
difference rows remain (O(1)).

This is precisely the dyadic regime
[
H,Jasymp n,qquad G,G'=O(1)
]
left open by the positive MPSS estimate.

---

## 4. Potential coordinates are broad

The A01 pair code
[
Ulongmapsto(T(U),Phi(U))
]
has fibre at most six on the cleaned first-prime core.

Therefore the (asymp n) ordered pair representations in each of the two
planes occupy (asymp n) distinct potential values:
[
oxed{
|S_R^Phi|,|S_T^Phi|asymp n.
}
	ag{4}
]

So the two alternate potential planes really are broad in the corrected
physical family.

---

## 5. Conditional-state support is dense inside each broad plane

Take two ordered pair vertices (U,V) with the same pair score (R).
Equality of their pair scores implies that the two physical chords obtained
from the alternate pairing lie in one common original score row (g).

Except for (U=V), this row is nonzero.

By (2),
[
N_g=O(1),
]
so every such conditional state has genuine base weight
[
rac1{n^2N_g}asymprac1{n^2}.
	ag{5}
]

Thus the physical conditional support in the (R)-plane is
constant-factor comparable to the full off-diagonal Cartesian product of
its pair representations. The same holds in the (T)-plane.

Therefore no polynomial gain can come merely from the reciprocal original
row weights.

---

## 6. Signed remainder

Let
[
X=S_R^Phi,qquad Y=S_T^Phi.
]

In the equal-weight Cartesian model, for nonprincipal multiplicative
character (chi),
[
sum_{substack{A,Bin X\A',B'in Y}}
chi!left((A'-A)(B'-B)ight)
=
left(
sum_{Ain X, A'in Y}chi(A'-A)
ight)^2.
	ag{6}
]

Hence the nonprincipal four-state contribution is governed by
[
oxed{
rac1{p-1}
sum_{chi
e1}
left|
sum_{Ain X, A'in Y}chi(A'-A)
ight|^4.
}
	ag{7}
]

The bounded original row weights in the corrected control family only
change individual coefficients by absolute factors. They do not supply a
power saving.

Thus the live (J^{6/13}) gap is genuinely a signed/harmonic problem, not a
hidden positive row-population contradiction.

---

## 7. What the correction changes

**Withdrawn:** the specific three-block example
[
Bcup(R-B)cup(T-B)
]
from commit `020f1e2`.

**Still proved:** there are actual critical pure-cubic inputs with
[
G,G'=O(1),
qquad
H,Jasymp n,
]
using the four-block disjoint-half construction (1).

Therefore the strategic conclusion of the checkpoint is unchanged:

- broad alternate score planes do not force the original weighted rows to
  be polynomially large;
- another positive Schur/row-count argument cannot close the remaining
  corner;
- the next gain must use the native signed variance or another already
  physical nonseparable phase.

No global `STATUS.md` or `HANDOFF.md` edit is made.
