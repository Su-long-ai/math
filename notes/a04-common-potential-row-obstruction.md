# A04: a common-potential critical-height obstruction to the row endpoint

Status: **PROVED abstract obstruction, stronger than independent-row models.**

A09 showed that a family of abstract two-point rows can have one common
exact carry and defeat every theorem based only on row sizes plus pairwise
additive data.  One might hope that A04's shared-root provenance repairs
this automatically because all rows come from differences of one common
vertex score set.

It does not.

There is an explicit single integer score set (S) of size (n), of
height (O(p)) with
[
pasymp n^2,
]
such that

- the scores are injective modulo (p);
- (n^{2-o(1)}) distinct nonzero rows each have size exactly two;
- in every one of those rows the two exact chord scores differ by the same
  nonzero carry (p);
- the genuine row-normalized quantity satisfies
  [
  W_p(p)gg1.
  ]

Thus **common vertex potential + critical height + residue injectivity**
still do not imply the desired (n^{-1+o(1)}) per-prime energy.

The remaining hypothesis must use that the common score set is specifically
[
P(A)={P(x):xin A}
]
for one fixed cubic and one (n)-point root set.

## 1. Four disjoint residue blocks

Let (m) be large and choose a prime
[
p>12m^2.
]
Put
[
s=4m^2.
]

For
[
0le i,j<m
]
define
[
a_i=i,
qquad
b_j=2m+mj.
]
Then
[
0le a_i<m,
qquad
2mle b_j<m^2+2m.
]

Create four groups of exact integer scores:
[
A_i=a_i,
qquad
B_j=b_j,
]
[
C_i=a_i+s+p,
qquad
D_j=b_j+s.
	ag{1}
]

Modulo (p), the four residue blocks are

[
A: [0,m),
]
[
B: [2m,m^2+2m),
]
[
C: [4m^2,4m^2+m),
]
[
D: [4m^2+2m,5m^2+2m).
]

For (p>12m^2) these blocks are pairwise disjoint.  Hence the full score
set
[
oxed{
S={A_i,B_j,C_i,D_j:0le i,j<m}
}
	ag{2}
]
has
[
|S|=4m=:n
]
and is injective modulo (p).

Also
[
max S<p+6m^2=O(p),
	ag{3}
]
so this is a genuine critical-height score model.

## 2. (m^2) exact rows with one common carry

For every ordered index pair ((i,j)), put
[
d_{ij}=a_i-b_j=i-2m-mj.
	ag{4}
]
Because
[
d_{ij}equiv ipmod m,
]
the map
[
(i,j)mapsto d_{ij}
]
is injective.

Now compare the two ordered score chords
[
e_{ij}^{(0)}=(A_i,B_j),
qquad
e_{ij}^{(1)}=(C_i,D_j).
]
Their exact chord scores are
[
omega(e_{ij}^{(0)})
=
A_i-B_j
=
d_{ij},
]
[
omega(e_{ij}^{(1)})
=
C_i-D_j
=
d_{ij}+p.
	ag{5}
]

Hence they lie in the same nonzero score row modulo (p), and
[
oxed{
omega(e_{ij}^{(1)})
-
omega(e_{ij}^{(0)})
=
p.
}
	ag{6}
]

Since the (d_{ij})'s are distinct and
[
|d_{ij}|<2m^2,
]
the corresponding canonical row residues
[
g_{ij}=d_{ij}pmod p
]
are (m^2) distinct nonzero residues.

## 3. The target rows have size exactly two

It remains to check that no other ordered score chord in (S^2) falls in
one of the target residues (g_{ij}).

The target residues lie in the top interval
[
p-2m^2<g_{ij}<p.
	ag{7}
]

Differences within or between the four residue blocks other than
(A-B) and (C-D) lie either

- in absolute value (<2m^2), whose nonnegative residues are below
  (2m^2); or
- after a wrap, in intervals centered at
  [
  p-s,quad p-2s,quad	ext{etc.},
  ]
  and hence at least (m^2) away from the target interval because
  (s=4m^2).

A direct interval check gives
[
oxed{
N_{g_{ij}}=2
}
	ag{8}
]
for every target row, with the two chords precisely those in (5).

This is also verified exhaustively in the finite regression.

## 4. Exact row-normalized endpoint fails by a full factor

For the genuine first-prime row normalization,
[
W_p(t)
=
rac1{n^2}
sum_grac{C_g(t)}{N_g}.
	ag{9}
]

On every one of the (m^2) target rows,
[
N_g=2,
qquad
C_g(p)=1.
]
Therefore
[
W_p(p)
ge
rac1{n^2}
cdot
m^2
cdot
rac12.
]
Since (n=4m),
[
oxed{
W_p(p)gerac1{32}.
}
	ag{10}
]

Consequently
[
oxed{
sum_{t
e0}W_p(t)^2
ge
rac1{1024}.
}
	ag{11}
]

The live A01/A09 target is
[
sum_{t
e0}W_p(t)^2
ll
n^{-1+o(1)}.
	ag{12}
]
Thus the common-potential model misses the desired scale by a full factor
(n^{1-o(1)}).

## 5. The lift-cocycle structure is genuinely present

Write every score (vin S) uniquely as
[
v=r_v+pQ_v,
qquad 0le r_v<p.
]
For a chord in canonical score row (g),
[
rac{v-w-ar g}{p}
=
Q_v-Q_w+arepsilon_{v,w},
qquad
arepsilon_{v,w}in{-1,0}.
	ag{13}
]

Thus all row lift coordinates are indeed differences of **one common
vertex potential** (Q_v), with only the canonical modular wrap.

The bad synchronized carry (6) is not created by assigning unrelated data
to different rows.  It is a genuine cocycle of one common score set.

Therefore the shared-potential representation by itself is not the missing
theorem.

## 6. Exact difference multiplicity remains small on the target

The target base differences
[
d_{ij}=i-2m-mj
]
are all distinct.  The lifted differences
[
d_{ij}+p
]
are also all distinct.

Hence every exact chord score used to produce (10) has multiplicity one
inside the displayed family.

The obstruction is therefore compatible with the binary divisor-thin
heuristic on the relevant chords; it does not rely on a high exact
difference multiplicity.

## 7. What physical input is still absent

The score set (2) is an arbitrary critical-height integer set.  It is **not**
claimed to equal
[
P(A)
]
for a fixed cubic (P) and (n) integer roots (Asubset[1,M]).

That distinction is now the exact frontier.

The sequence of A04 no-go models is:

1. independent compressed labels are insufficient;
2. arbitrary bounded-height pair-score potentials are insufficient;
3. even one common critical-height **root-score potential set**, injective
   modulo (p), is insufficient.

What remains is specifically the polynomial provenance
[
v=P(x)
]
of every score vertex.

## 8. Consequence for the next proof attempt

A proof of the endpoint may now use, and apparently must use, at least one
of:

- the cubic relation between the low residue (r_{P(x)}), high digit
  (Q_{P(x)}), and the physical root (x);
- cross-prime incompatibility of the same cubic root set;
- derivative / secant geometry that cannot be reproduced by the four-block
  score construction above.

Do not attempt another theorem based only on a common score potential,
residue injectivity, exact difference multiplicity, or critical height.
