# Adversarial verifier — weighted primewise modular-curve synchronization

**Status:** proved weighted common-subset theorem. Combined with the evaluation-determinant exactification checkpoint, this gives a normalization-compatible route from primewise rich modular chord carriers to one exact characteristic-zero carrier on a dyadic physical weight block.

Let (S) be one common physical chord universe with nonnegative weights
[
w_xge0,
qquad
W=sum_{xin S}w_x.
]

Let
[
mathcal P={p_1,ldots,p_J}
]
be distinct primes.

For each (pinmathcal P), suppose a modular carrier selects
[
S_psubseteq S
]
with weighted mass
[
oxed{
sum_{xin S_p}w_xgealpha W.
}
	ag{1}
]

The subsets may be completely different at different primes.

---

## 1. Prime degrees and a heavy recurrent point set

For each physical chord (x), define
[
d_x
=
#{pinmathcal P:xin S_p}.
	ag{2}
]

Double counting gives
[
sum_xw_xd_x
=
sum_psum_{xin S_p}w_x
ge
alpha JW.
	ag{3}
]

Define the recurrent set
[
H
=
left{
x:d_xgerac{alpha J}{2}
ight}.
	ag{4}
]

Let
[
W_H=sum_{xin H}w_x.
]

Outside (H),
[
d_x<rac{alpha J}{2},
]
while always (d_xle J). Hence
[
alpha JW
le
JW_H+rac{alpha J}{2}(W-W_H).
]

Therefore
[
oxed{
W_H
ge
rac{alpha}{2-alpha}W
ge
racalpha2W.
}
	ag{5}
]

So an (alpha/2)-fraction of the original physical weight lies on chords recurring in at least (alpha J/2) primewise carriers.

---

## 2. Common intersection of (r) primes

Fix an integer (rge1) and assume
[
oxed{
alpha Jge4r.
}
	ag{6}
]

For an (r)-element prime set
[
Qsubsetmathcal P,
]
put
[
W_Q
=
sum_{xincap_{pin Q}S_p}w_x.
	ag{7}
]

Double counting gives
[
sum_{substack{Qsubsetmathcal P\|Q|=r}}W_Q
=
sum_xw_xinom{d_x}{r}.
	ag{8}
]

Restrict to (xin H). Then
[
d_xgerac{alpha J}{2}.
]
For (0le j<r), condition (6) gives
[
d_x-j
ge
rac{alpha J}{4}.
]
Hence
[
rac{inom{d_x}{r}}{inom Jr}
=
prod_{j=0}^{r-1}
rac{d_x-j}{J-j}
ge
left(racalpha4ight)^r.
	ag{9}
]

Using (5),
[
rac1{inom Jr}
sum_{|Q|=r}W_Q
ge
W_Hleft(racalpha4ight)^r
ge
oxed{
racalpha2
left(racalpha4ight)^rW.
}
	ag{10}
]

Therefore some (r) distinct primes satisfy
[
oxed{
W_Q
ge
racalpha2
left(racalpha4ight)^rW.
}
	ag{11}
]

This is the weighted synchronization theorem.

No independence of the primewise carriers is assumed.

---

## 3. Dyadic physical weights convert common mass to common actual chords

Suppose the physical block has
[
wle w_x<2w
]
for every retained chord.

Then
[
Wasymp wK,
qquad
K=|S|.
]

For the synchronized set
[
S_Q=igcap_{pin Q}S_p,
]
equation (11) gives
[
2w|S_Q|
ge W_Q
gg
alpha^{r+1}wK
]
up to an (r)-dependent constant.

Therefore
[
oxed{
|S_Q|
gg_r
alpha^{r+1}K.
}
	ag{12}
]

Thus on a dyadic original-weight block the weighted theorem recovers a power-large common set of **the same actual physical chords**.

This is exactly the input needed by the coefficient-free evaluation-determinant theorem.

---

## 4. Add modular degree-(D) carriers

Assume that for every prime (p), the selected set (S_p) lies on some
[
g_p=0,
qquad
deg g_ple D
]
over (mathbf F_p).

The (r) synchronized primes from Section 2 have the same physical set (S_Q) on all their modular carriers.

Let
[
N_D=inom{D+2}{2},
qquad
Sigma_D=rac{D(D+1)(D+2)}3.
]

If the physical chord coordinates have height at most (M) and
[
oxed{
prod_{pin Q}p
>
N_D!M^{Sigma_D},
}
	ag{13}
]
then every maximal degree-(D) evaluation minor on (S_Q) vanishes over the integers.

Hence there exists one nonzero
[
Ginmathbf Z[X,Y],
qquad
deg Gle D,
]
such that
[
oxed{
G(x)=0
quad	ext{for every }xin S_Q.
}
	ag{14}
]

Combining with (12), the exact carrier contains
[
gg_ralpha^{r+1}K
]
actual chords on the dyadic block.

---

## 5. Current fixed-outer exponent tradeoff

The book-local modular incidence theorem can produce a chord curve containing
[
K^{1-3eta-o(1)}
]
points, corresponding to
[
alpha=K^{-3eta-o(1)}
	ag{15}
]
on a uniform chord block.

The weighted synchronization theorem requires
[
J
ge
4ralpha^{-1}
=
K^{3eta+o(1)}
	ag{16}
]
primewise carrier instances.

Then the common exact subset has size
[
oxed{
|S_Q|
ge
K^{1-3eta(r+1)-o(1)}.
}
	ag{17}
]

If the downstream exact-carrier theorem only needs above-square-root occupancy, it is enough that
[
oxed{
3eta(r+1)<rac12.
}
	ag{18}
]

Thus the bank-size/exponent bill is explicit.

---

## 6. Why this is stronger than coefficient matching

The modular polynomials
[
g_p
]
may have unrelated coefficients and unrelated factorization types.

The theorem synchronizes only:

1. original physical chord identity;
2. original physical weight;
3. bounded modular degree.

Once the same chords recur across enough primes, the evaluation determinants exactify the geometry without lifting any factor coefficients.

This is precisely suited to the fixed-outer rank-drop branch, where the modular curve comes from a popularity/component argument and its coefficients are not prefix-stable.

---

## 7. Remaining normalization interface

To apply the theorem to the original scalar source one still has to verify that the primewise rich-curve extraction is performed on one common dyadic pushforward of the **same original outer-record weights**.

A prime-dependent reweighting of chords is not enough.

The correct sequence is:

[
oxed{
	ext{original outer weights}
	o
	ext{one common dyadic chord block}
	o
	ext{primewise modular rich subsets}
	o
	ext{weighted synchronization}
	o
	ext{evaluation-determinant exactification}.
}
]

If the dyadic block itself is reselected independently at every prime, its selection entropy must also be paid.

---

## 8. Verdict

**PROVED**

If (J) primewise degree-(D) modular carriers each retain at least an (alpha)-fraction of one common physical chord weight, and
[
alpha Jge4r,
]
then some (r) primes share at least
[
racalpha2(alpha/4)^r
]
of the original weight.

On a dyadic block this gives (gg_ralpha^{r+1}K) common actual chords.

If their prime product beats the evaluation-minor height, those chords lie on one exact degree-(D) characteristic-zero carrier.

**LIVE**

Produce a sufficiently large bank of primewise rich carriers on one common original-weight chord block.
