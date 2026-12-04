# Finite-field crossed source-mu is a bounded-fibre code for the full hollow C4

**Branch:** `research/global-secant-code-pricing`  
**Status:** proved same-carrier finite-field code theorem. It converts the exact
record-dependent secant problem, on the bank-first hollow-C4 carrier, to a
genuine two-coordinate B09 label in (mathbf F_p^2) without paying an
adaptive prime-name menu. The unrestricted scalar eighth remains OPEN.

This note combines three already-proved same-carrier facts:

1. bank-first short-C4 localization: one actual root-scale prime
   (pasymp n, pmid t_0), with all twelve hollow roots in one globally
   signed root/score-injective set (A_p);
2. crossed source-(mu) inversion on the matching-0 source quartet;
3. characteristic-zero completion of the full hollow state from the
   matching-0 source quartet and (t_0).

The new point is that the crossed source-(mu) inversion may be used
**after reduction modulo the actual native prime**. Root/score injectivity
then lifts its finite-field output back to the genuine physical roots with
only bounded multiplicity. No exact rational (mu)-value has to be
disclosed.

Throughout (L=M^{o(1)}).

## 1. Same physical carrier and notation

Use one bank-first hollow (C_4) at original switch
[
t_0
e0,qquad pasymp n,qquad pmid t_0.
]
Let the four matching-0 incidence roots be
[
a_0,a_1,a_2,a_3in A_p.
]
Put
[
h=P(a_1)-P(a_0)
e0
]
as an exact integer.  Define the two crossed **source-side** symmetric B09
factors, now reduced at the actual measuring prime,
[
M_1=
muigl((a_0,a_2),(a_1,a_3)igr)inmathbf F_p,
]
[
M_2=
muigl((a_0,a_3),(a_1,a_2)igr)inmathbf F_p.
]

The characteristic-zero identities from the crossed source-(mu)
inversion remain valid after reduction:
[
M_1-M_2
=
-2,rac{a_2-a_3}{a_0-a_1},
	ag{1}
]
[
M_1+M_2
=
2,rac{Q_kappa(a_2,a_3)}
        {Q_kappa(a_0,a_1)}.
	ag{2}
]

## 2. The source-mu denominator is automatically a unit

The common denominator in (1)--(2) is built from
[
(a_0-a_1)Q_kappa(a_0,a_1).
]
Because all twelve roots lie in the globally (p)-root-injective set,
[
a_0-a_1
otequiv0pmod p.
]
Because the same set is globally (p)-score-injective and
(a_0
e a_1),
[
P(a_1)-P(a_0)=h
otequiv0pmod p.
]
But
[
h=(a_1-a_0)Q_kappa(a_1,a_0),
]
so
[
Q_kappa(a_0,a_1)
otequiv0pmod p.
]
Hence the entire source-(mu) inversion is legal on every retained
bank-first hollow state. No additional denominator lane is being silently
discarded.

## 3. Fixed source connector and ((M_1,M_2)) recover the opposite connector

Fix the actual ordered connector
[
c_{01}=(a_0,a_1).
]
From (1),
[
j_{23}:=a_2-a_3
=
-rac{a_0-a_1}{2}(M_1-M_2)
pmod p.
	ag{3}
]
From (2),
[
Q_{23}:=Q_kappa(a_2,a_3)
=
rac{Q_kappa(a_0,a_1)}{2}(M_1+M_2)
pmod p.
	ag{4}
]
Writing (s_{23}=a_2+a_3),
[
Q_{23}
=
rac{j_{23}^2+3s_{23}^2}{4}+kappa,
]
so
[
s_{23}^2
=
rac{4(Q_{23}-kappa)-j_{23}^2}{3}
pmod p.
	ag{5}
]
For every good (p>3), (5) gives at most two values of (s_{23}), and
then
[
a_2=(s_{23}+j_{23})/2,qquad
a_3=(s_{23}-j_{23})/2
]
are fixed modulo (p).

Global root injectivity of (A_p) turns these residue pairs into only
(O(1)) actual ordered physical pairs ((a_2,a_3)). Therefore
[
oxed{
(c_{01},p,M_1,M_2)
Longrightarrow
O(1)	ext{ actual opposite source connectors }c_{23}.
}
	ag{6}
]

This is a genuine finite-field receiver. It does not first reconstruct an
exact rational (mu).

## 4. One exact edge score is enough in place of the visible connector

For fixed nonzero exact cubic difference (h), the ordinary binary
cubic-difference divisor theorem gives only
[
L
]
actual ordered chords ((a_0,a_1)) with
[
P(a_1)-P(a_0)=h.
]
Applying (6) to each gives
[
oxed{
(p,h,M_1,M_2)
Longrightarrow
L	ext{ matching-0 source quartets}.
}
	ag{7}
]

Now restore the exact original switch (t_0). For each recovered source
quartet, the exact incidence identities give the remaining physical score
coordinates (r,s); equivalently all six physical edge scores are fixed.
Each nonzero edge score has only (L) true ordered chord lifts. Hence
[
oxed{
(t_0,p,h,M_1,M_2)
Longrightarrow
L	ext{ complete twelve-root hollow C4 states}.
}
	ag{8}
]

All hollow, privacy, distinct-root, hard-level and inherited-weight masks
only delete completions. No row weight or outer normalization has been
changed.

Since a fixed nonzero (t_0) has only (L) eligible root-scale native
prime divisors, the prime name itself is also only a subpower attachment.
It is nevertheless retained explicitly in (8), as required by physical
provenance.

## 5. Deterministic finite-field code bound

Let (mathscr C(p,t_0,h)) be any retained family of bank-first hollow
states with these exact physical labels.  The map
[
Clongmapsto (M_1(C),M_2(C))inmathbf F_p^2
]
has fibre at most (L) by (8). Therefore
[
oxed{
|mathscr C(p,t_0,h)|
le Lp^2.
}
	ag{9}
]

More generally, if the family uses (H) distinct exact values of (h),
[
oxed{
|mathscr C(p,t_0)|
le L H p^2.
}
	ag{10}
]
Since every (h) is the exact score difference of one actual ordered root
pair,
[
Hle n^2,
]
and on the root-scale bank (pasymp n),
[
oxed{
|mathscr C(p,t_0)|
le Ln^4.
}
	ag{11}
]

The useful form is (10), not merely the coarse (11): any independent
restriction on the exact physical-edge-score support immediately converts
to a sharper C4 count.

## 6. Relation to the record-dependent moment secant

Orient one fixed-(t_0) transition from source chord
[
c=(b,a),qquad j=b-a,quad S=a+b
]
to target chord
[
d=(v,u),qquad k=v-u,quad T=u+v.
]
Then its original moment-row coordinates are exactly
[
d_{m row}=a+v-b-u=k-j=:A,
	ag{12}
]
[
Q_{m row}=a^2+v^2-b^2-u^2
=kT-jS=:B.
	ag{13}
]
Thus
[
oxed{
ho_{m row}=rac{Q_{m row}}{d_{m row}}=rac BA.
}
	ag{14}
]

For the two opposite transitions (E_{02},E_{13}) in one hollow C4,
their exact projective moment secant is therefore a deterministic rational
function of the complete C4 state. By (8),
[
oxed{
(t_0,p,h,M_1,M_2)
Longrightarrow
L	ext{ possible exact moment secants}.
}
	ag{15}
]

So on this genuine multi-record carrier, the former adaptive prime/secant
code has been transferred to a fixed two-coordinate B09 field label after
one exact physical edge score (h) is retained.

This is precisely the kind of shared-carrier compression which is
impossible in the abstract two-row extremal model.

## 7. Entropy consequence

For any weighted/dyadic family on fixed ((p,t_0,h)), with the original
weights comparable within the usual (L)-factor, the field label
[
mathbf M=(M_1,M_2)
]
has atom mass at most (L) physical states. Consequently a family of
cardinality (N) satisfies
[
H_infty(mathbf M),,H_2(mathbf M)
ge log N-O(log L).
	ag{16}
]

In particular, high exact-secant entropy can no longer disappear merely by
reducing modulo the native prime on this carrier: once (h) is fixed, the
actual B09 source label itself has bounded physical fibres.

This avoids the invalid inference
“many exact rationals imply many residues” in the abstract. The bounded
fibre comes from the **physical crossed-source inversion plus global
root-injectivity**, not from rational height.

## 8. Exponent window for the short-C4 target

The standard private-C4 bookkeeping uses target scale
[
L,nU^2
]
on a hard roster of size (U).  The coarse bound (11) alone pays the whole
clean bank-first sector whenever
[
n^4le nU^2,
]
that is
[
oxed{
Uge n^{3/2}.
}
	ag{17}
]

More generally (10) pays whenever
[
oxed{
Hle rac{nU^2}{p^2}
asymp rac{U^2}{n}.
}
	ag{18}
]
Thus below (U=n^{3/2}), the only remaining clean short-C4 obstruction is
a simultaneously broad exact physical-edge-score support
[
Hgg U^2/n
]
and broad crossed source-(mu) support. This is a much narrower successor
than arbitrary secant-code pricing.

The standard B09 denominator/zero charts remain in their existing explicit
ledgers. The source denominator used here is automatically live by §2.

## 9. What remains

This theorem does not by itself close the unrestricted scalar eighth:

* it acts after the genuine bank-first hollow-C4 extraction;
* below the (Uge n^{3/2}) window, broad (h)-support can still saturate
  (10);
* it is a positive finite-field code bound, not yet the missing global
  positive-to-signed transfer on the long branch.

But on the short multi-record branch it removes the prime-name/secant-menu
problem entirely. The live residual is now:

> broad exact connector-score support (h), together with broad
> ((M_1,M_2)inmathbf F_p^2), on the same root-injective hollow C4
> reservoir.

A useful successor should exploit the existing two-principal / centered
B09 operator on this finite label space, rather than return to adaptive
prime-vector counting.

**Main scalar eighth remains OPEN.**
