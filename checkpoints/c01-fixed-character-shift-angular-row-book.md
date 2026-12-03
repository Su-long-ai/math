# C01 checkpoint — centered synthesis localizes to one nonprincipal character and one score shift

**Status: PROVED two-stage ratio localization and angular row-pair book. Scalar eighth remains OPEN.**

The preceding checkpoint proves that a centered cross-row synthesis excess
can be localized, with no first-prime pigeonhole loss, to one genuine
nonprincipal product character.

There is a second lossless localization which is useful for the remaining
nonseparable middle operator: the same synthesis ratio is attained at one
**single native score shift**
[
	au_*.
]

Thus a fixed-power counterexample forces a polynomial family of original
row-pair blocks whose complex amplitudes are already coherent at one fixed
physical spectral cell
[
(chi_*,	au_*),
qquad
chi_*
emathbf1.
]

No Fourier transform in the original row difference is used, and no new
projector is introduced.

---

## 1. Character-localized amplitudes

Keep the genuine row-pair decomposition
[
N_{	au,c}=sum_i N^i_{	au,c},
qquad i=(g,h),
]
and define
[
W_i(chi,	au)
=
rac1{sqrt{p-1}}
sum_{c
e0}chi(c)N^i_{	au,c}.
	ag{1}
]

For one nonprincipal character set
[
S_chi
=
sum_	au
left|
sum_iW_i(chi,	au)
ight|^2,
	ag{2}
]
[
D_chi
=
sum_	ausum_i|W_i(chi,	au)|^2.
	ag{3}
]

The previous checkpoint shows that if
[
Q_{m np}ge K D_{m np},
]
then some genuine
[
chi_*
emathbf1
]
satisfies
[
oxed{
S_{chi_*}ge K D_{chi_*}.
}
	ag{4}
]

---

## 2. One score shift inherits the full ratio

For fixed (chi_*), put
[
S_	au
=
left|
sum_iW_i(chi_*,	au)
ight|^2,
qquad
D_	au
=
sum_i|W_i(chi_*,	au)|^2.
	ag{5}
]

Then
[
S_{chi_*}=sum_	au S_	au,
qquad
D_{chi_*}=sum_	au D_	au.
]

If every (	au) with (D_	au>0) satisfied
[
S_	au<KD_	au,
]
summing would contradict (4).

Therefore there exists one actual score shift
[
oxed{	au_*}
	ag{6}
]
such that
[
oxed{
left|
sum_i a_i
ight|^2
ge
Ksum_i|a_i|^2,
qquad
a_i:=W_i(chi_*,	au_*).
}
	ag{7}
]

There is no factor equal to the number of (	au)-values.  This is again a
ratio-of-sums selection.

---

## 3. At least (K) original row pairs participate coherently

Let
[
A=sum_i a_i
]
and rotate all amplitudes by the common unit
[
u=overline A/|A|
]
when (A
e0).  Then
[
sum_i operatorname{Re}(u a_i)=|A|.
]

Let
[
I_+={i:operatorname{Re}(u a_i)>0}.
]

Discarding nonpositive real parts,
[
|A|
le
sum_{iin I_+}|a_i|
le
|I_+|^{1/2}
left(sum_i|a_i|^2ight)^{1/2}.
]

Using (7),
[
oxed{
|I_+|ge K.
}
	ag{8}
]

So at least (K) distinct original row-pair blocks already point into the
same open half-plane after one global phase rotation.

This is stronger than merely saying that (K) row pairs are active.

---

## 4. Comparable near-aligned subbook

Partition the open half-plane into four angular sectors of width
[
pi/4.
]
At least one sector contains
[
ge K/4
]
indices from (I_+).

The physical amplitudes have polynomial height, so their nonzero magnitudes
occupy only
[
L=O(log n)
]
dyadic classes.

Hence one angular sector and one dyadic class contain a subset
[
mathcal B
]
with
[
oxed{
|mathcal B|
ge
rac{K}{4L}
=
K n^{-o(1)}.
}
	ag{9}
]

For all (i,jinmathcal B),

- their magnitudes are comparable:
  [
  rac12le |a_i|/|a_j|le2;
  ]
- their arguments differ by at most
  [
  pi/4.
  ]

Therefore every pair in (mathcal B) has positive real correlation after
the common rotation:
[
oxed{
operatorname{Re}(a_ioverline{a_j})
ge
2^{-1/2}|a_i||a_j|.
}
	ag{10}
]

Thus the counterexample contains a genuine polynomial **angular coherence
book** at one fixed physical spectral cell.

If
[
K=n^{sigma-o(1)},
]
then
[
|mathcal B|=n^{sigma-o(1)}.
]

---

## 5. Exact physical meaning

For one original row pair (i=(g,h)),
[
oxed{
a_i
=
rac1{sqrt{p-1}}
sum_{c
e0}
chi_*(c),
N^{g,h}_{	au_*,c}.
}
	ag{11}
]

Hence every leaf of (mathcal B) uses

1. the same genuine native score shift (	au_*);
2. the same actual nonprincipal A01/A03/B09 character (chi_*);
3. its original reciprocal row weights;
4. no auxiliary character or row-difference Fourier variable.

The only variation left is the original row pair and the physical records
inside that row pair.

---

## 6. Consequence for the remaining operator

Main has now disproved both simple diagonal-gauge shortcuts:

- (W_square) is not a vertex gauge of the opposite first-phase product;
- C01 also proves it is not a vertex gauge of any natural product/conjugate
  of the opposite quotient holonomies.

The present theorem shows that this mismatch cannot be avoided by letting
different row-pair leaves choose different characters or different score
shifts.

A surviving power excess already lives at one fixed
[
(chi_*,	au_*).
]

Therefore the next operator theorem may freeze these two coordinates from
the start and study only the physical row-pair synthesis.  The exact target
is now:

> after the legitimate row-to-cofactor vertex Bessel maps, bound the
> nonseparable (W_square)-retaining middle kernel at fixed
> ((chi_*,	au_*)), or exhibit the first unavoidable edge/corner copy
> norm.

No global STATUS.md or HANDOFF.md edit is made.
