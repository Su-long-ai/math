# Smooth common value divisors with critical cubic residues

This supplies a genuinely mixed cut for arbitrary fixed **nonzero depressed linear coefficient**, extending the regular-composite estimate in [large-prime-chord-cut.md](large-prime-chord-cut.md) into a regime of potentially smooth shared divisors with noninvertible derivatives. It is not an unmarked eighth-moment bound and does not treat the pure-cube critical ramification with the same exponent.

Depress the fixed cubic (P), and write (F(X)=X^3+kX), (k
e0), in its actual integral affine coordinates. Their diameter and height are (O_P(M)). Work on the one-sign monotone tail, removing the finite head and fixed exceptional roots as usual. Write (n=|A|), (T_*) for the exact nonzero four-chord energy, and (v(X,Y)=F(X)-F(Y)). The affine change and uniform rescaling of the values do not affect exact collisions. Call a modulus good if coprime to (6k).

**Conclusion.** Consider any pair of the four true chords sharing a divisor (gge Gge1) of their nonzero scalar values. Set
[
 B(G)=1+M^{4/3}G^{-2/3}.
]
The count of such collisions is bounded by the sum of a mixed term (O_{P,eta}(M^eta n^{5/2}T_*^{1/2})) and a term
[
 O_{P,eta}igl(M^eta B(G)^{1/4}n,T_*^{3/4}igr).
 	ag{1}
]
Consequently they can be removed by absorption at target scale if (Gge M^2/n^{3/2}). At (nasympsqrt M), for any fixed (delta>0), (Gge M^{1/2+delta}) gives a fixed saving from (M^eta n^6) in the corresponding absorption budget; no individual prime has to be large. Sections 1–3 treat good divisors; §4 removes this qualification, including when most of the modulus is supported on the fixed bad primes.

## 1. A derivative-related root selector with no value modulus

Define the fixed polynomial
[
 J(X)=(3X^2+k)(3X^2+4k).
]
Its roots are simple at every good prime, by (k
e0). Remove the finitely many actual roots with (J(X)=0), at the usual (O_{P,eta}(M^eta n^5)) total fixed-endpoint cost. For a good integer (d), write (A_d={Xin A:dmid J(X)}), (n_d=|A_d|). Each (A_d) lies in at most (4^{omega(d)}) progression cells of index diameter (O_P(1+M/d)). Moreover
[
 sum_d n_dll_{P,eta}M^eta n
]
by actual divisor counting, even when (d) is smooth. The localized coefficient-uniform cubic foliation [proved here](cubic-length-band-energy.md) bounds the eighth moment on one such cell (C) by (O_{P,eta}(M^eta(1+M/d)|C|^4)), also for affine coordinates. Minkowski across the subpower number of cells gives
[
 |F_{A_d}|_8^2 ll_{P,eta} M^eta (1+M/d)^{1/4} n_d
]
where (F_C(alpha)=sum_{Xin C}e(alpha F(X))). This last inequality follows either by Cauchy on (sum_C|C|^{1/2}) or just the bounded-cell-count triangle inequality.

For any (D>0) the subfamily of true chords with some common good (dge D) dividing (J(X),J(Y)) is dominated coefficientwise by (sum_{dge D}|F_{A_d}|^2). Its (L^4) norm is therefore (O(M^eta(1+M/D)^{1/4}n)); one may remove zero chords first or keep them in this majorant. Hölder against the three other chord factors yields the second term of (1) with (B=1+M/D). This argument needs neither (dmid X-Y) nor any hypothesis on the other individual chords.

## 2. The local simple/critical preimage at good primes

Fix (p^eparallel g) and a purported fibre (F(X)equivgammapmod{p^e}). Every simple root modulo (p) lifts uniquely to pitch (p^e). At a critical root, there is a unique (p)-adic critical point (c) in that residue with (F'(c)=0) and (3c) a unit. Locally
[
 F(X)-F(c)=3c(X-c)^2left(1+rac{X-c}{3c}
ight).
]
As in the [critical reflection proof](adjacent-resultant-actual-cell-mean.md#4-critical-adjacent-primes-with-the-cubic-ramification-when-k0), absorbing the unit square into (X-c) gives an isometric bijection on congruence classes in this disk. If the right-side score difference vanishes mod (p^e), every root is in one progression of pitch (p^j), (j=lceil e/2
ceil), and (v_p(F'(X))ge j). Otherwise its valuation, if solvable, is (2t<e), there are at most two progressions of pitch (p^j), (j=e-t), and (v_p(F'(X))=t). Thus the local fibre is a union of boundedly many classes, and for each actual endpoint put
[
 h_p(X)=minigl(v_p(F'(X)),,lceil e/2
ceiligr),
]
with depth zero for a simple residue. On each cell this value is constant, and its pitch exponent (j) satisfies
[
 jge e-h_p(X),qquad v_p(gcd(p^j,F'(X)))le h_p(X).
 	ag{2}
]

If (p^emid v(X,Y)), put (t=max(h_p(X),h_p(Y))). Then (p^t) divides both (J(X)) and (J(Y)).

* If both endpoints are simple, (t=0).
* If both are critical, they are in the same critical residue. Indeed the two distinct critical residues (pm c), when they exist, have distinct values (F(c)=-2c^3) and (F(-c)=2c^3) modulo a good prime. In a single critical fibre the two truncated depths are equal by the preceding progression description; hence (p^t) divides both original derivatives.
* If (X) is critical and (Y) is simple, (Y-X) is a unit. Factor
[
 F(Y)-F(X)=(Y-X)igl((Y-X)(Y+2X)+F'(X)igr).
]
Modulo (p^t) this implies (Yequiv-2X), so (3Y^2+4kequiv4(3X^2+k)equiv0pmod{p^t}). This proves the claim in the mixed case too.

Thus the actual integer
[
 d_g(X,Y)=prod_{pmid g}p^{max(h_p(X),h_p(Y))}
 	ag{3}
]
is one of the derivative-related common divisors in §1. The product does not assume a common critical side across primes.

## 3. Aggregating the remaining moduli at target scale

Choose (D=(G^2/M)^{1/3}). If either selected chord has (3) at least (D), it is already counted in (1) by §1. Otherwise both endpoints of each selected chord satisfy (prod_{pmid g}p^{h_p(X)}<D). For a fixed (gge G), enlarge to all true nonzero chords whose endpoints satisfy this componentwise test and have the same (F)-value modulo (g). Call their phase sum (U_g) and their actual number (W_g).

At fixed fibre (gammamod g), CRT on §2 gives a union of (M^{o(1)}) progression cells, each with cell pitch (Q) and common truncated product (d_0<D). By (2),
[
 Q^2/gcd(Q,F'(r))ge g^2/d_0^3ge M
 	ag{4}
]
for an integer representative (r) of that cell. The derivative gcd is invariant under changing (r) by (Q), and the bound is uniform on an inhabited cell. The congruence on any same-cell eight-root equality, after (X=r+Qx), is (F'(r) S_1equiv0mod Q). Its ordinary index defect (S_1) ranges over an interval of length (O_P(1+M/Q)); (4) implies only (O_P(1)) possibilities. For each, fix one group of four actual endpoints and one opposite endpoint. The remaining three have known ordinary and cubic sums in physical affine coordinates (subtract the fixed (k) times ordinary sum from their (F)-value). Their pair-sum product is fixed and nonzero on the one-sign tail, so they have divisor-many lifts. The eighth moment in a cell of size (s) is (O(M^eta s^5)). The residue (gamma), with all its eligible cells, obeys (O(M^eta s_gamma^5)) by Minkowski over its subpower number of cells.

Only active fibres with at least two distinct actual scores produce a nonzero chord; on our monotone tail this means (s_gammage2). Their phase polynomials are bounded in (L^4) by (O(M^eta s_gamma^{5/4})), after omitting zero chords. Summing them and using ((sum_gamma s_gamma^{5/4})^4le n^3sum_gamma s_gamma^2) proves
[
 |U_g|_4^4ll M^eta n^3 W_g .
]
Since each nonzero true chord value offers divisor-many (g), (sum_g W_gll M^eta n^2). At each nonzero two-chord score (ell) only (gmidell) can appear in the coefficient of (U_g^2), costing a further subpower factor by Cauchy. The total zero coefficient is (O(M^eta n^2)) by the fixed nonzero individual score bound and the same (sum W_g). Thus (|sum_g U_g^2|_2^2ll M^eta n^5). Exact positivity and Cauchy against the remaining two chords give the first term of (1).

The assertion about absorption follows from Young's inequality with a small fixed coefficient of (T_*). At critical density (Gge M^{1/2+delta}) gives (B(G)n^4ll n^4+n^{6-4delta/3}) up to constants; the mixed term is already at the fifth scale. This covers a smooth high-divisibility stratum, not its complement. In the pure-cube case both (J) factors coincide and the critical local lift has exponent one third; the above argument must not be used with (k=0). The [root-scale normalized pure-cube cut](normalized-composite-mixed-absorption.md) uses the genuinely different normalization by (d^3).

## 4. Fixed bad prime powers, without losing the smooth threshold

The word "good" in the conclusion can be removed. Here are the additional local details; all losses at the finite primes (pmid 6k) are absolute constants depending on (P), not (p^{o(e)}) assumptions.

First, the fixed polynomial (J) is squarefree over (mathbb Q) since (k
e0). At a fixed prime (p), its (possibly empty) set of roots in (mathbb Z_p) is finite. Around each integral (p)-adic root (a), choose a fixed sufficiently deep disk so (v_p(J(x))=v_p(J'(a))+v_p(x-a)) there, by the Taylor expansion with nonzero (J'(a)). On the compact complement (v_p(J)) is bounded, since (J) has no zero there. Consequently (J(x)equiv0mod p^e) lies in (O_P(1)) progression classes of pitch at least (p^{e-C_P}), for every (e). The divisor-sum estimate of §1 remains unchanged, as does its norm estimate (constant factors in the combined pitch all occur at the finite bad primes).

For the preimage of (F), partition (mathbb Z_p) into sufficiently deep disks, choosing one disjoint disk around each integral critical point (c) and a finite set of smaller disks on the compact noncritical complement. The derivative valuation is bounded on the latter; within each sufficiently small noncritical disk the ordinary Taylor expansion gives
[
 v_p(F(x)-F(y))=v_p(F'(x))+v_p(x-y)
]
for distinct (x,y) in that disk, with the derivative valuation constant there. Thus one residue fibre in that disk is covered by at most one progression of pitch (p^{e-O_P(1)}). If (e) is bounded the whole disk suffices.

Within a critical disk (F(X)-F(c)=3c(X-c)^2(1+(X-c)/(3c))) as before, and (v_p(F'(X))=v_p(6c)+v_p(X-c)) after shrinking the disk. Here (c
e0), and the valuations of (3c), (6c) are fixed. The same square-root change is an isometric bijection on the disk, including (p=2): take the disk deep enough that its unit argument lies in (1+8mathbb Z_2), with square root in (1+4mathbb Z_2). Subtracting two such squares shows the square-root difference has valuation (v_p(X-X')-v_p(3c)-v_p(2)). The error term in the difference of the two new coordinates has an extra factor (X'-c) of sufficiently high valuation, so it is strictly smaller than the principal term. This proves the isometry and the bijection on the finite reductions of the disk. After dividing out the fixed valuation (v_p(3c)), solve the resulting congruence for a square. In the zero case its root has depth at least the ceiling of half the new modulus exponent; in the nonzero case of valuation (2t) its depth is exactly (t), and the unit square congruence has at most four classes. The latter assertion for (p=2) follows from ((u-u')(u+u')): two odd roots are equal up to sign in a residue of pitch at least (2^{E-1}) for a square congruence of exponent (Ege3); bounded exponents are harmless. Thus for (h_p=min(v_p(F'(X)),lceil e/2
ceil)) the critical cells again satisfy (2) up to fixed additive errors at this prime. The truncated depth is constant on each cell after a bounded further split. For example in the saturated zero-square branch the depth before truncation is at least (lceil(e-v_p(3c))/2
ceil+v_p(6c)gelceil e/2
ceil); when nonzero, the derivative valuation is fixed by (t).

If two equal-score roots are in the same critical disk, their truncated depths are equal as above. Distinct integral critical points have distinct critical values by (k
e0), so the critical disks may be chosen with images disjoint to a fixed finite precision. For larger (e) two roots in different critical disks cannot share the score residue. If a root in one critical disk is paired with a root outside it, (v_p(X-Y)) is bounded by the fixed radius of that disk. The factorization in §2 therefore implies
[
 v_p(Y+2X)ge h_p(X)-O_P(1),qquad
 v_p(3Y^2+4k)ge h_p(X)-O_P(1).
]
Indeed one can divide out (Y-X) at the expense of its bounded valuation in each step; (ege h_p(X)). The derivative depth of any root outside the critical disks is itself bounded. Small (e) also incurs only a constant. These facts give
[
 p^{max(0,max(h_p(X),h_p(Y))-C_P)}mid gcd(J(X),J(Y))
]
at each fixed bad (p). Use these exponents instead of the unmodified ones in (3). Compared to the original depth products the change is by a bounded factor, and (4) loses only a bounded factor as well. Replacing (D=(G^2/M)^{1/3}) by a suitable fixed smaller multiple restores the full effective pitch. All (ell^2) and (ell^4) sums in §3 are then identical. In particular (1) holds for **arbitrary common integer divisors**, including those primarily supported on the fixed bad primes. The [finite residue checks](../experiments/critical_divisor_absorption_checks.py) independently exercise the good-prime depth implication and some bad-prime examples, not the full (p)-adic or norm proof.
