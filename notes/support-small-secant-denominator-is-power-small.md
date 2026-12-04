# Small reduced secant denominators are power-small on every hard true roster

Date: 2026-12-04.  This is a direct consequence of the exact asymmetric-denominator law in
`support-conditional-name-entropy-and-asymmetric-denominator.md` plus the already verified exact moment-plane curve bound.  No prime menu is assumed.

Fix one genuine private exact nonzero cubic level (t), and a roster (mathcal R_t) of (U) actual rows.  For
[
 E=(d,Q),qquad ho(E)=Q/d=r/w
]
write the reduced denominator (w(E)>0).  For two distinct rows with (d
e d'), write
[
 s(E,F)={ho(E)-ho(F)over d(E)-d(F)}={hover z},
 qquad (h,z)=1, z>0.
]
All standard exact diagonals ((d=0), identical exact moment point, or (d=d')) may be retained separately at their existing (Ln^5)-type costs.  The assertion below is only for the genuine secant branch.

## 1. One reduced row denominator has only (Ln) physical rows

The Newton identity gives
[
                         gcd(d,Q)mid2t.
]
If (ho=r/w) is reduced, then
[
                         d=pm g w,qquad gmid2t.
]
Thus fixing (w) leaves (L) exact values of (d).  For each such (d), the exact vertical line in the ((d,Q))-moment plane contains at most (Ln) genuine private rows by the all-exact-curves theorem in `support-moment-plane-basepoint.md`.  Absorbing divisor factors,
[
                 #{Einmathcal R_t:w(E)=w_0}le Ln.                 	ag{1}
]

This statement is compatible with hard rosters: a roster (Ugg n) must use many different reduced denominators.

## 2. A fixed anchor has only (LnZ) companions with secant denominator at most (Z)

Fix an anchor (E) with reduced denominator (w).  For a companion (F) with denominator (w'), define
[
 mathcal A(w,w')
 =prod_{ell:v_ell(w)
e v_ell(w')}
       ell^{max(v_ell(w),v_ell(w'))}.
]
The exact valuation lemma gives
[
                         mathcal A(w,w')mid z(E,F).                   	ag{2}
]

For one fixed integer (z), (2) permits at most (	au(z)) values of (w'): outside primes dividing (z) the valuations must equal those of (w); at (ell^eVert z), an unequal valuation is at most (e), while equality gives the already fixed anchor valuation.  Hence by (1)
[
 #{F:z(E,F)=z}le Ln,	au(z).
]
Summing,
[
 oxed{quad
 #{Finmathcal R_t:z(E,F)le Z}
       le Lnsum_{zle Z}	au(z)
       le L n Z .
 quad}                                                                	ag{3}
]
The last (L) absorbs the standard (Z^{o(1)}) divisor summatory factor at polynomial height.

Summing anchors yields the oriented pair bound
[
 oxed{quad
 N_t(Z):=#{(E,F)inmathcal R_t^2:z(E,F)le Z}
        le L U n Z .
 quad}                                                                	ag{4}
]

No prime names, CRT code, or exposed physical root of (F) occurs in this proof.

## 3. Scale-adaptive power saving on hard layers

Take
[
                         Z={Uover n^{1+eta}}
]
for any fixed (eta>0) with (Zge1).  Then (4) gives
[
                         N_t(Z)le L n^{-eta}U^2.                     	ag{5}
]
Thus on a hard layer (Uge n^{1+delta-o(1)}), every fixed
(0<eta<delta) permits deletion of a power-small pair mass so that every surviving genuine pair satisfies
[
                  oxed{quad z(E,F)>U n^{-1-eta}
                    ge n^{delta-eta-o(1)}.quad}                    	ag{6}
]
For the convenient choice (eta=delta/2), all but
(n^{-delta/2+o(1)}) of the full (U^2) pair scale have reduced secant denominator
[
                              zge n^{delta/2-o(1)}.
]

This is a true global divisor-packet statement, not a short-menu claim.  In fact it says the opposite: the hard branch is forced into *large* rational denominators.

## 4. Consequence for the entropy program

The small-denominator branch is no longer a possible carrier of fixed-power scalar excess.  Any remaining multi-prime/secant entropy proof may assume simultaneously:

- the unconditional true secant CRT marks from the current supplier;
- conditional prime-name multiplicity (M^{o(1)}) once the exact secant is known;
- and the lower bound (6) on the exact reduced secant denominator.

What is still missing is a payment for the large-denominator support.  Large (z) by itself does not make the CRT names free and does not imply a bounded list of exact secants.  A valid successor must exploit the physical factorization
[
                         zmid |dd'(d-d')|
]
together with (6), or transfer this large divisor packet into an already-paid ordinary-gap / incidence branch.

The unrestricted scalar eighth remains OPEN.
