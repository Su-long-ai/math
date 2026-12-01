# A08: generic first-prime rows can be glued independently

Status: **PROVED obstruction / replacement theorem.**

This note isolates a missing hypothesis in any future colored-switching
argument.

The current generic first-prime conditions are entirely local to one prime
row.  Arbitrarily many finite generic rows can be realized inside one integer
input while their row positions and the non-invariant integer labels are
chosen independently.

Therefore **local first-prime genericity alone cannot force cross-prime
alignment.**  Any successful colored theorem must use quantitative root reuse,
common-neighbor rectangles, or signed weights before absolute values.

## 1. Every sufficiently large inert prime has a generic row template

Work with the pure cube and a prime
[
pequiv2pmod3.
]
Fix the nonzero score residue
[
r=1.
]
Because (xmapsto x^3) is a permutation of (mathbf F_p), for every
(yinmathbf F_p) there is a unique (x) with
[
x^3-y^3=1.
]
Thus the score class contains exactly (p) ordered chords
[
(x,y). 	ag{1}
]

Choose two chords
[
(x,y),qquad(z,w)
]
from this class.  Their four-root output automatically has
[
t=x^3-y^3-z^3+w^3equiv0pmod p.
]

Only (O(p)) ordered chord pairs fail the current generic conditions:

- a shared endpoint costs (O(p)), because in the score-(1) graph every
  root occurs in only boundedly many endpoint positions;
- (h=0) means equal ordinary chord gaps, whose fixed-score fibre is at most
  (2);
- (q=0) means equal square gaps, whose fixed-score fibre is at most (4);
- (Delta=0) means equal chord sums, whose fixed-score fibre is at most
  (3);
- each prescribed secant slope contributes (O(p)) ordered pairs on the
  smooth cubic
  [
  d^3+3ds^2=4,
  ]
  since a line meets a smooth cubic in at most three points.

There are only two exceptional slopes with (1+3mu^2=0).  Hence for all
sufficiently large (p), among the (p(p-1)) distinct chord pairs there is a
pair with
[
oxed{
pmid t,qquad p
mid hqRDelta,
}
]
four distinct roots, six nonzero cubic-score contrasts, smooth common score
cubic, and nonexceptional secant direction.

So a generic first-prime template exists at every sufficiently large
(pequiv2pmod3).

## 2. Prime-multiple translation preserves the complete local mark

Let
[
B=(x,y,z,w)
]
be any such integer lift for (p), in sign order (+--+).  Translate all
four roots by
[
c=Lp,qquad Linmathbf Z:
]
[
B_c=(x+c,y+c,z+c,w+c). 	ag{2}
]

Modulo (p), nothing changes.  Hence all finite-field root residues,
pair-score residues, the smooth score cubic and the secant direction are
identical.

Over the integers, put
[
h=x-y-z+w,qquad
q=x^2-y^2-z^2+w^2,qquad
t=x^3-y^3-z^3+w^3.
]
A direct expansion gives
[
oxed{h_c=h,} 	ag{3}
]
[
oxed{q_c=q+2ch,} 	ag{4}
]
[
oxed{t_c=t+3cq+3c^2h.} 	ag{5}
]
All root differences are translation invariant, so
[
oxed{R_c=R.} 	ag{6}
]
The two chord gaps are unchanged and both chord sums increase by (2c), so
their difference is unchanged; consequently
[
oxed{Delta_c=Delta.} 	ag{7}
]

Thus the entire current local first-prime mark survives every
prime-multiple translation, while the integer (q) and (t) labels move
linearly and quadratically in an arbitrary integer parameter (L).

## 3. Finite collections of prime rows are algebraically independent

Take any finite list of sufficiently large primes
[
p_1,ldots,p_kequiv2pmod3
]
and choose one generic template (B_i) for each.  Translate row (i) by
[
c_i=L_ip_i.
]

Choose the integers (L_i) successively.

First make the four-root intervals disjoint by taking (|L_i|) large.
Next consider any finite list of desired **nonidentity** cross-row
polynomial inequalities in the translated roots, for example:

- no equality of two integer scalar labels (t_i=t_j);
- no equality of two square-defect labels (q_i=q_j);
- no prescribed affine relation
  [
  a q_i+b t_i+H(h_i)=
  a' q_j+b't_j+H'(h_j);
  ]
- no prescribed root, pair-sum, or square-sum collision between two rows.

After the preceding (L_1,ldots,L_{i-1}) are fixed, every such equality is
a polynomial equation in (L_i).  If it is not an identity forced by the
chosen templates, it has only finitely many integer roots.  There are only
finitely many conditions, so infinitely many admissible (L_i) remain.

Therefore one may realize all (k) generic prime rows in one integer set
while avoiding any prescribed finite menu of non-forced cross-row
coincidences.

This is an exact algebraic gluing statement; no probability or asymptotic
independence assumption is being made.

## 4. Concrete three-row certificate

The regression uses the following score-(1) templates, with residue (0)
lifted to the positive integer (p):
[
egin{array}{c|c}
p&B=(x,y,z,w)\ hline
101&(1,101,82,2)\
107&(1,107,90,2)\
113&(1,113,72,2).
end{array}
]
Their residue invariants ((h,q,R,Delta,mu)) are respectively
[
(22,48,32,75,10)pmod{101},
]
[
(20,37,42,90,65)pmod{107},
]
[
(44,19,109,25,42)pmod{113}.
]
All satisfy the generic first-prime conditions.

Translate them by
[
c_1=10^6cdot101,quad
c_2=2cdot10^6cdot107,quad
c_3=3cdot10^6cdot113.
]
The twelve actual roots are disjoint and positive; the three integer
(q)-labels and three integer (t)-labels are pairwise distinct, while every
local prime mark is unchanged.

## 5. What this refutes

The following kind of deterministic colored forcing is false:

> once every prime row is generic and nonzero-slope, finitely many rows must
> share or align one of the shifted ((t,h,q)), secant, or root-position
> labels.

They need not.  The rows can be separated by independent prime-multiple
translations while preserving every local first-prime condition.

More generally, no **finite menu of local algebraic row constraints** can by
itself create the cross-prime alignment needed by the main proof.

## 6. Strongest surviving replacement

The missing hypothesis must be quantitative and must couple rows through the
same actual input.

The constructions above use four essentially private roots per template.
Even if one takes a dense score row at each prime, disjoint row gluing has at
most quadratic marked mass in the number of used roots.  It does not reproduce
the repository's (n^{4-o(1)}) actual root-pair edge family or its
(n^{8-o(1)}) common-neighbor rectangle reservoir.

Therefore the strongest plausible replacement is:

> **cross-prime gain can only be forced after retaining quantitative root
> reuse / common-neighbor provenance (or the equivalent signed conditional
> weights); it is not a consequence of rowwise genericity.**

This matches A04's root-pair rectangle theorem, A01's instruction to preserve
row normalization before absolute values, and A09's colored common-neighbor
expansion.

## 7. Next A08 target

Move one level deeper: preserve an actual common-neighbor rectangle and test
whether its two first-prime colors can still be made locally independent.

The next obstruction search should therefore impose **shared roots**, not
private translated rows.  Candidate statements to test are:

1. a two-color shared-root rectangle must repeat a shifted
   ((t,h,q)) code;
2. it must place the achieved mixed-resultant in a short list;
3. its two prime secant slopes must satisfy a low-degree relation.

A09 already rules out a short achieved-resultant list in aggregate.  A08
should look for exact finite shared-root countermodels to the stronger
pointwise versions.
