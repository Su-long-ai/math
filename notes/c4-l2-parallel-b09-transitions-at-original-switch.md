# C4 / ℓ=2: every hollow rectangle contains two root-disjoint parallel B09 transition pairs at the original switched level

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED exact carrier bridge. A twelve-root hollow C4 at original switch level (t_0) canonically supplies four physical chord transitions with common exact score increment (t_0). The opposite cross edges (02|13) and (03|12) give two pairs of completely root-disjoint parallel transitions. On the bank-first short branch these transitions lie on the same globally root-injective native prime (pasymp n), (pmid t_0).

This is a direct short-branch bridge to the literal B09 / parallel-ladder machinery.
No nonprincipal lower is inferred.

---

## 1. Matching-0 incidence roots

Use the physical score normalization
[
v_0=0,qquad
v_1=h,qquad
v_2=h+r,qquad
v_3=h+s.
]

Take the original opposite-edge matching
[
01mid23
]
with block offsets
[
b_{01},qquad b_{23},
]
and exact switched level
[
oxed{
t_0=b_{23}-b_{01}
e0.
}
	ag{1}
]

For each physical vertex (i), let (a_i) denote its matching-0 incidence
root:
[
P(a_0)=v_0-b_{01},qquad
P(a_1)=v_1-b_{01},
]
[
P(a_2)=v_2-b_{23},qquad
P(a_3)=v_3-b_{23}.
	ag{2}
]

These are four of the twelve selected hollow roots and are pairwise distinct.

For a cross edge
[
ijin{02,03,12,13},
]
define the **connector chord**
[
c_{ij}=(a_i,a_j)
]
oriented from (i) to (j).

Then
[
egin{aligned}
d(c_{ij})
&:=P(a_j)-P(a_i)\
&=(v_j-b_{23})-(v_i-b_{01})\
&=(v_j-v_i)-t_0.
end{aligned}
]
Hence
[
oxed{
d(c_{ij})=d_{ij}-t_0.
}
	ag{3}
]

This is the matching-0 part of the twelve-connector ledger.

---

## 2. Target physical chords

Let
[
e_{ij}=(x_{ij},y_{ij})
]
be the selected actual physical edge pair on the same cross edge, oriented
from (i) to (j).  By definition
[
oxed{
d(e_{ij})=P(y_{ij})-P(x_{ij})=d_{ij}.
}
	ag{4}
]

The eight roots in the four cross-edge pairs
[
e_{02},e_{03},e_{12},e_{13}
]
are exactly the remaining eight incidence roots in the other two matching
columns, hence are pairwise distinct and disjoint from
[
a_0,a_1,a_2,a_3.
]

---

## 3. Four exact (t_0)-transitions

For every cross edge define the physical chord-state transition
[
oxed{
E_{ij}:=(c_{ij},e_{ij}).
}
	ag{5}
]

Equations (3)--(4) give
[
oxed{
d(e_{ij})-d(c_{ij})=t_0
}
	ag{6}
]
for all four
[
ijin{02,03,12,13}.
]

Thus all four (E_{ij}) belong to the same fixed-level transition family
[
mathcal E_{t_0}
=
{(a,b):d(b)-d(a)=t_0}.
]

This is an **exact characteristic-zero** statement, not merely a congruence.

---

## 4. Two completely root-disjoint parallel pairs

Consider
[
E_{02},qquad E_{13}.
]

Their source connector chords use respectively
[
{a_0,a_2},
qquad
{a_1,a_3},
]
which are disjoint.

Their target physical chords use respectively the two selected edge pairs
on (02) and (13), which are disjoint because the hollow lift has twelve
distinct roots.

The source four roots are also disjoint from all target roots.

Therefore
[
oxed{
E_{02} 	ext{and} E_{13}
	ext{ are completely root-disjoint physical transitions.}
}
	ag{7}
]

Likewise
[
oxed{
E_{03} 	ext{and} E_{12}
	ext{ are completely root-disjoint physical transitions.}
}
	ag{8}
]

So every one hollow C4 contains **two genuine parallel transition pairs**
at common exact increment (t_0).

The adjacent transition pairs share one connector root and are not used for
this root-disjoint statement.

---

## 5. Bank-first native-prime provenance

On the bank-first short branch,
[
pasymp n,qquad pmid t_0,
]
and all twelve selected physical roots lie in one globally
(p)-root/(p)-score-injective set (A_p).

Therefore every chord state occurring in (5) is built from roots of (A_p),
and every one of the four common-increment transitions lives on the same
native measuring prime.

Modulo (p),
[
d(e_{ij})equiv d(c_{ij})pmod p,
]
but the exact score jump remains the nonzero integer (t_0).

Thus the corrected modular B09 principal relation is legally testable on the
two root-disjoint pairs (7)--(8) without a residue-lift factor.

---

## 6. The two parallel pairs are tied to the other switched levels

The first parallel pair uses the target matching
[
02mid13,
]
whose opposite-block level is (t_1).

The second uses
[
03mid12,
]
whose opposite-block level is (t_2).

Hence one hollow C4 packages:
[
oxed{
egin{array}{c}
	ext{native transition increment }t_0,\
	ext{parallel pair }(E_{02},E_{13})	ext{ attached to switch }t_1,\
	ext{parallel pair }(E_{03},E_{12})	ext{ attached to switch }t_2.
end{array}
}
	ag{9}
]

No statement is made here that (t_1,t_2) are B09 holonomies or are
divisible by (p).  They are independent exact positive scalar decorations
of the same twelve-root carrier.

---

## 7. Immediate principal/nonprincipal split

Let
[
mathcal H_{m B09}(E,F)inmathbf F_p^	imes
]
denote the literal one-character parallel-ladder holonomy on two clean
root-disjoint transitions, in the notation of the main B09 checkpoints.

Each retained C4 therefore has two honest tests:
[
mathcal H_{m B09}(E_{02},E_{13}),
qquad
mathcal H_{m B09}(E_{03},E_{12}).
	ag{10}
]

The C4 population splits into:

1. at least one of the two holonomies is nonprincipal;
2. both are principal;
3. one of the standard B09 denominator/zero-phase charts occurs.

The standard bad charts are already bounded-degree physical lanes and can be
kept in the existing exceptional ledger.

This split is type-correct because the B09 tests are made on actual
root-disjoint fixed-(t_0) transitions on the same marked physical carrier.

---

## 8. What is not yet proved

A nonprincipal value in (10) is **not automatically** a scalar signed lower.
The positive C4 count still has to retain the literal character before
Cauchy/absolute values collapse it.

Likewise, two principal tests do not by themselves imply a sparse population;
the corrected B09 principal graph theorem is a statement about a large
transition set and its codegrees, not two isolated edges.

The value of the present bridge is structural:

[
oxed{
	ext{private hollow C4}
Longrightarrow
	ext{two root-disjoint parallel B09 cells at native }(p,t_0).
}
]

Thus the short branch and the long parallel-ladder branch now share the same
literal B09 carrier, not merely an analogous label.

---

## 9. Highest-value successor

Use the three-scalar recovery
[
(h,t_1,t_2)Longrightarrow M^{o(1)}
	ext{ full C4 states}
]
to aggregate many C4s with common or overlapping transition states, and then
apply the corrected root-injective B09 principal-graph codegree theorem to
one of the two parallel pairs in (10).

A successful route would give:

- generic principal population sparse by KST; or
- a modular rank-one B09 correspondence on a dense C4 subfamily; or
- nonprincipal literal character mass retained on a centered scalar vector.

This is now a same-carrier problem.

**Main scalar theorem remains OPEN.**
