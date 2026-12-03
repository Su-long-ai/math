# C01 checkpoint — the cross-row coherence book is isometric in the one physical nonprincipal character space

**Status: PROVED exact Hilbert-space retyping. Scalar eighth remains OPEN at cross-row synthesis after the character transform.**

The current live A01 residual is the centered native product-label variance
[
mathcal Q_{m np}
=
sum_{	au}sum_{c
e0}
|N_{	au,c}-overline N_	au|^2,
]
with the original reciprocal row weights retained.

C02 has independently shown that any fixed-power excess in the coherent synthesis over original row pairs forces a polynomial row-pair coherence book.

This checkpoint proves that the whole coherence-book statement transfers **isometrically** to the unique physical nonprincipal multiplicative-character coordinate already present in A01/A03/B09.

No character is selected, no second character is introduced, and no factor of (p) is lost.

This makes the remaining blocker exact:

> after the one physical character transform and the legitimate exact-carry Fourier transform, the only unresolved synthesis is over original row pairs.

---

## 1. Centered row-pair vectors

Fix one good first prime (p) and one genuine exact nonzero record level (t).

For each ordered original row pair
[
i=(g,h),
]
write
[
N^i_{	au,c}
=
N^{g,h}_{	au,c},
qquad cinmathbf F_p^	imes.
]

Define the (c)-mean at fixed (	au)
[
overline N^i_	au
=
rac1{p-1}sum_{c
e0}N^i_{	au,c},
]
and the centered vector
[
oxed{
v_i^circ(	au,c)
=
N^i_{	au,c}-overline N^i_	au.
}
	ag{1}
]

Thus
[
sum_{c
e0}v_i^circ(	au,c)=0
	ag{2}
]
for every (	au).

The exact centered global residual is
[
oxed{
S_circ
=
left|
sum_i v_i^circ
ight|_{ell^2_{	au,c}}^2.
}
	ag{3}
]

Its row-pair diagonal square function is
[
oxed{
D_circ
=
sum_i|v_i^circ|_2^2.
}
	ag{4}
]

No positivity is used here.

---

## 2. Normalized multiplicative transform

For each nonprincipal multiplicative character
[
chi
e1
]
of (mathbf F_p^	imes), define
[
oxed{
U_i(	au,chi)
=
rac1{sqrt{p-1}}
sum_{c
e0}
chi(c),v_i^circ(	au,c).
}
	ag{5}
]

Because of (2), the principal character coefficient is exactly zero:
[
U_i(	au,1)=0.
	ag{6}
]

Full multiplicative Parseval therefore gives
[
oxed{
sum_{chi
e1}|U_i(	au,chi)|^2
=
sum_{c
e0}|v_i^circ(	au,c)|^2.
}
	ag{7}
]

Summing (	au),
[
oxed{
|U_i|_{ell^2_{	au,chi
e1}}
=
|v_i^circ|_{ell^2_{	au,c}}.
}
	ag{8}
]

So the centered (c)-space and the nonprincipal-character space are exactly unitarily equivalent.

---

## 3. Cross-row correlations are preserved exactly

For two original row pairs (i,j), character orthogonality gives
[
egin{aligned}
langle U_i,U_jangle
&=
rac1{p-1}
sum_{	au}sum_{chi
e1}
left(sum_cchi(c)v_i^circ(	au,c)ight)
overline{
left(sum_{c'}chi(c')v_j^circ(	au,c')ight)
}.
end{aligned}
]

Since both vectors are mean zero in (c), the missing principal character contributes zero. Hence full orthogonality may be restored, giving
[
oxed{
langle U_i,U_jangle
=
langle v_i^circ,v_j^circangle.
}
	ag{9}
]

Thus not only norms but the complete row-pair Gram matrix is unchanged.

In particular
[
oxed{
D_circ
=
sum_i|U_i|^2,
}
	ag{10}
]
and
[
oxed{
S_circ
=
left|
sum_iU_i
ight|^2.
}
	ag{11}
]

This is the exact character-space form of the live centered native variance.

---

## 4. C02 coherence-book inverse transfers with zero loss

Assume
[
S_circge K D_circ,
qquad K>1.
	ag{12}
]

Apply C02's deterministic coherence-book inverse to the Hilbert vectors
[
U_iinell^2{(	au,chi):chi
e1}.
]

After the same (O(log n)) dyadic norm localization, there is one anchor original row pair
[
i_*=(g_*,h_*)
]
and a comparable leaf family (mathcal L) such that
[
oxed{
sum_{jinmathcal L}
|langle U_{i_*},U_jangle|
ge
left(rac{K}{O(log^2n)}-1ight)
|U_{i_*}|^2,
}
	ag{13}
]
with
[
oxed{
|mathcal L|
ge
rac{K}{O(log^2n)}-O(1).
}
	ag{14}
]

By (9), this is exactly the same physical book as in centered native ((	au,c))-space.

Therefore a fixed-power centered-variance failure
[
K=n^{sigma-o(1)}
]
forces
[
oxed{
n^{sigma-o(1)}
}
]
coherent original row-pair leaves **inside the one physical nonprincipal-character Hilbert space**.

There is no pigeonhole over (chi), hence no (p)-loss.

---

## 5. Relation to the exact A01 character formula

C01 already proved
[
mathcal Q_{m np}
=
rac1{p-1}
sum_{chi
e1,	au}
left|
sum_cchi(c)N_{	au,c}
ight|^2.
	ag{15}
]

Equation (5) is exactly the normalized row-pair decomposition of this same formula.

The transform is therefore not an auxiliary averaging device.  It is the existing physical character coordinate of A01/A03/B09.

The principal character is absent because the original A01 rank-one subtraction has already paid it.

Thus the coherence book has now been retyped into the exact spectral variable where C05's paired-B09 interface is allowed to operate.

---

## 6. Exact carry may be retained simultaneously

C05 checkpoint 06 proves that the genuine integer carry Fourier transform commutes with the paired B09 transform: the equal-record-level condition factorizes into opposite crossed-carry gauges, which are diagonal unitaries.

Therefore one may refine (5) to Hilbert-valued coefficients carrying the exact-carry Fourier variable (	heta):
[
U_i(	heta;	au,chi),
]
without changing the character-space identities above.

Carry Parseval is then performed after the paired B09 transform, with no endpoint copy over exact levels.

Consequently the live placement problem is not
[
	ext{rows + exact levels + characters}.
]

It is now only
[
oxed{
	ext{coherent synthesis across original row pairs},
}
	ag{16}
]
with ((	heta,chi)) already legitimate orthogonal Hilbert coordinates.

---

## 7. Why selecting one character is the wrong next step

Equation (13) is a lower bound for correlations in the full direct sum
[
igoplus_{chi
e1}ell^2_	au.
]

It does **not** imply that one character (chi_0) carries the entire polynomial book.

Indeed different leaves may correlate with the anchor on disjoint character bands.  Pigeonholing one (chi) could lose a factor as large as (p), exactly the forbidden scale.

No such selection is needed.

C05's spectral kernel must be used Hilbert-valuedly with the character index retained, as its existing estimates allow.

---

## 8. The remaining operator-order question

C05 has a legitimate vertex-attached row-to-cofactor analysis map
[
mathcal A_G
]
with
[
|mathcal A_G|
le
M^{o(1)}G^{-1/2}.
]

The current theorem removes one possible typing ambiguity: the native centered product character is already an orthogonal Hilbert coordinate and can stay inside the middle operator.

What is **not** yet proved is a factorization
[
mathcal T_{G,H}
=
mathcal A_G^*
mathcal K_{chi,	heta}
mathcal A_H
]
for the four-state difference-state coherence book with no extra vertex-to-difference copy map.

That is the sole next interface to audit.

If such a factorization is valid, the C05 target is the established middle norm
[
|mathcal K_{G,H}|
le
M^{o(1)}sqrt{GH}.
]

If it is not valid, the first additional analysis map and its exact replication norm must be exhibited.

---

## 9. Successor

Do not:
- choose one (chi);
- add a second multiplicative character;
- direct-sum exact levels;
- return to positive score-plane counting.

Instead, expand one anchor-leaf correlation after the vertex row-to-cofactor maps and determine whether the native difference-state character kernel is a genuine middle operator or whether forming
[
fmapsto f*widetilde f
]
introduces one extra non-isometric copy map.

That operator-order calculation is the current C01 endpoint.

No global STATUS.md or HANDOFF.md edit is made.
