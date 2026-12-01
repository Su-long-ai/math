# A05 — weighted eighth reduces to the endpoint-disjoint absolute form

**Status.** This is a rigorous weighted reduction.  It shows that large rooted stars and every other shared-endpoint interaction are self-absorbing; the only genuinely dangerous weighted term is the pair of four-distinct records with eight distinct physical roots.

Let
[
F(alpha)=sum_{xin A}w_xe(alpha P(x)),qquad
S_2=sum_{xin A}|w_x|^2,
]
for a fixed integral cubic (P).  As usual discard (O_P(1)) initial roots and restore them by Minkowski.

Write
[
T_8(w)=int_{mathbb T}|F(alpha)|^8,dalpha.
]
After the same-side repeated-root estimate from
`deterministic-selector-derandomization-and-exponent-barrier.md`
and the opposite-side cancellation estimate from
`physical-random-selector-lambda-eight.md`, all terms in which one individual four-root record is not four-distinct contribute
[
O_{P,eta}(M^eta S_2^4). 	ag{1}
]

For the remaining two-record expansion, let
[
D_{m disj}(w)
]
be the **absolute** sum of the weighted terms in which both records are four-distinct, lie at the same scalar level, and their two four-element physical endpoint sets are disjoint.

## 1. Every shared-endpoint slot pair is bounded by (S_2|F|_6^6)

Fix one of the (4	imes4=16) choices of a slot in the first record and a slot in the second record, and impose equality of those physical roots.

In the product of the first record coefficient with the conjugate of the second, the identified root contributes either
[
|w_x|^2,qquad w_x^2,qquad	ext{or}qquadoverline{w_x}^2,
]
so its absolute value is always (|w_x|^2).

After fixing (x), the other six slots form a Fourier coefficient of a product
[
F^aoverline F^{,6-a}
]
for some (0le ale6), at a frequency determined by (P(x)).  This includes the same-sign shared-slot case, where the frequency is zero, and opposite-sign slot cases, where a (pm2P(x)) shift remains.  In every case
[
left|widehat{F^aoverline F^{,6-a}}(L)ight|
le int_{mathbb T}|F|^6. 	ag{2}
]
Summing the common root therefore gives
[
oxed{
	ext{one shared-slot pattern}
le S_2int|F|^6.
} 	ag{3}
]
The union over 16 patterns overcounts multiple shared endpoints but is harmless.

Thus
[
T_8(w)
le D_{m disj}(w)
 +O!left(S_2int|F|^6ight)
 +O_{P,eta}(M^eta S_2^4). 	ag{4}
]

## 2. Self-absorption by the binary fourth moment

The binary cubic sum divisor estimate gives the weighted fourth moment
[
int|F|^4ll_{P,eta}M^eta S_2^2. 	ag{5}
]
Interpolation between (L^4) and (L^8) yields
[
int|F|^6
le
left(int|F|^4ight)^{1/2}
left(int|F|^8ight)^{1/2}
ll M^{eta/2}S_2,T_8(w)^{1/2}. 	ag{6}
]
Substitute into (4):
[
T_8(w)
le D_{m disj}(w)
 +O(M^{eta/2}S_2^2T_8(w)^{1/2})
 +O(M^eta S_2^4).
]
Young's inequality absorbs half of (T_8(w)) into the left side.  After the standard reassignment of the arbitrarily small divisor exponent,
[
oxed{
T_8(w)
ll_{P,eta}
D_{m disj}(w)+M^eta S_2^4.
} 	ag{7}
]

This is the desired reduction.

## 3. Consequences

### Unweighted

For (w_x=1),
[
D_{m disj}(1)=E_{m disj}(A),
]
the literal count of endpoint-disjoint same-level record pairs.  Hence
[
oxed{
E_8(P,A)
ll_{P,eta}
E_{m disj}(A)+M^eta |A|^4.
} 	ag{8}
]
So any improvement for the eight-distinct collision count transfers automatically to the full eighth.  Seven-root stars never need a separate loss.

### Weighted hereditary target

To prove weighted diagonal (Lambda(8)) on a candidate core, it is enough to control (D_{m disj}(w)) for all weights.  Large fixed-level stars are irrelevant after (7), even though they defeat the stronger criterion
[
max_t#mathcal R_t=O(M^eta).
]

Therefore the original physical-selector proof was structurally stronger than necessary: its (B_3) rooted-completion barrier arose from forcing every scalar record multiplicity to be small.  The actual weighted problem has **no separate rooted-star barrier**.

The remaining A05 object is an eight-distinct collision form.  Any future selector / discrepancy / spectral sparsifier should be built for that form directly.
