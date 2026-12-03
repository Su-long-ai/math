# C01 checkpoint — two broad pair-score planes force a large switching score row

**Status: PROVED sharp positive structural inequality. Scalar eighth remains OPEN.**

Let
[
S=P(A)subsetmathbf F_p
]
be the injective first-prime score set, so
[
|S|=n.
]

For a pair-score value (C), write
[
d_C
=
#{(a,b)in S^2:a+b=C}.
]
For a score difference (	au), write
[
N_	au
=
#{(x,y)in S^2:x-y=	au}.
]

Then for every two pair-score values (C,D),
[
oxed{
d_C+d_D-n
le
N_{D-C}.
}
	ag{1}
]

Equivalently,
[
oxed{
d_C+d_D
le
n+N_{D-C}.
}
	ag{2}
]

Thus two alternate score planes separated by
[
	au=D-C
]
cannot both be substantially larger than (n/2) unless the genuine
switching score row (	au) is itself large.

In particular, if
[
d_C,d_Dge J,
]
then
[
oxed{
N_	auge 2J-n.
}
	ag{3}
]

This is sharp at the scale relevant to the C01 small-row residual: the
corrected four-block Sidon control family has two broad planes of size
(sim n/2) while all nonzero score rows stay (O(1)).

So the remaining broad-plane corner splits naturally into:

1. **near-half planes**
   [
   Jle n/2+o(n),
   ]
   where thin switching rows are possible;
2. **super-half planes**
   [
   Jge n/2+L,
   ]
   which force
   [
   N_	auge2L.
   ]

Any attempt to push the MPSS worst case all the way to (Jasymp n)
therefore enters a large genuine switching-row carrier.  This is additional
physical structure not visible in the generic mixed-set product theorem.

---

## 1. Proof

For each pair-score value (C), define the set of first coordinates
participating in a (C)-pair:
[
X_C
=
{ain S:C-ain S}.
	ag{4}
]

For every (ain X_C), the second coordinate is uniquely
[
b=C-a.
]
Therefore
[
oxed{
|X_C|=d_C.
}
	ag{5}
]

Take
[
ain X_Ccap X_D.
]
Then both
[
C-ain S,
qquad
D-ain S.
]
Their difference is
[
(D-a)-(C-a)=D-C.
]

The map
[
alongmapsto(D-a,C-a)
]
is injective, so
[
oxed{
|X_Ccap X_D|
le
N_{D-C}.
}
	ag{6}
]

But
[
X_Ccup X_Dsubseteq S,
]
hence
[
|X_C|+|X_D|-|X_Ccap X_D|
=
|X_Ccup X_D|
le n.
]
Using (5)--(6),
[
d_C+d_D-N_{D-C}
le n,
]
which is (1).

No cubic-specific algebra is needed after injectivity of the score map.

---

## 2. Equality structure

Equality in (1) requires both

[
X_Ccup X_D=S
	ag{7}
]
and
[
|X_Ccap X_D|=N_{D-C},
	ag{8}
]
so every representation of the switching row (D-C) is exactly of the
paired form
[
(D-a,C-a)
]
coming from a common first coordinate (a).

Thus near-equality imposes a strong covering geometry: almost every score
root lies in at least one of the two reflection matchings
[
aleftrightarrow C-a,
qquad
aleftrightarrow D-a.
]

The composition of the two reflections is translation by
[
D-C.
]
Hence the near-equality branch is a union of long alternating
reflection/translation chains, up to the missing endpoints.

This gives a concrete physical successor if a C01 counterexample
concentrates on two planes near the extremal boundary of (2).

---

## 3. Relation to the corrected Sidon control

The corrected C01 control uses
[
S
=
B_1cup B_2cup(R-B_1)cup(T-B_2),
]
where (B_1,B_2) are disjoint halves of one Sidon set.

The two broad pair-score planes satisfy
[
d_R,d_Tsim n/2,
]
while
[
N_{T-R}=O(1).
]

Thus
[
d_R+d_T-n=O(1),
]
showing (1) is sharp at the exact threshold where thin switching rows remain
possible.

The control family therefore does not contradict this theorem; it identifies
its sharp boundary.

---

## 4. Use in the four-state residual

The positive MPSS envelope on a dyadic plane pair leaves
[
n^{-2+o(1)}
rac{J^{6/13}}{(GG')^2}.
]

Equation (3) says that the part of this expression with
[
J>n/2
]
cannot be treated as an arbitrary pair of broad sets: it carries a genuine
switching row of size at least
[
2J-n.
]

This does not by itself provide the missing cancellation because
(N_{D-C}) is not one of the two original reciprocal row denominators
(G,G').

Its value is routing:

> any extremizer with very broad alternate planes must also solve the
> large-switching-row problem; the genuinely thin-switching-row residual is
> confined to the near-half regime.

The next analytic step should therefore combine the switching-row carrier
with an already-existing A01/B09 phase, rather than rerunning a generic
mixed-set product estimate.

No global STATUS.md or HANDOFF.md edit is made.
