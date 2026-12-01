# A05 — matching-number criterion and a B4-only hereditary weighted selector

**Status.** This is a rigorous hereditary weighted extraction theorem.  It replaces the old maximum fixed-level multiplicity criterion by the physically correct endpoint-disjoint matching number.  Its selector exposure has **no rooted (B_3) barrier**.

Let (P) be a fixed integral cubic and let (Asubset[1,M]).  For each scalar level (t), let (mathcal H_t(A)) be the four-uniform hypergraph whose ordered edges are the genuine four-distinct (+--+) records
[
r=(x,y,z,w),qquad
P(x)-P(y)-P(z)+P(w)=t.
]
The matching number (
u_t(A)) is the largest number of such records with pairwise disjoint physical endpoint sets.  Ordering multiplicities only change harmless absolute constants.

## 1. Small matching number implies weighted (Lambda(8))

Assume
[
oxed{sup_t
u_t(A)le K.} 	ag{1}
]
Then for every complex weight vector (w),
[
oxed{
int_{mathbb T}left|sum_{xin A}w_xe(alpha P(x))ight|^8dalpha
ll_{P,eta}
M^eta(1+K^2)left(sum_x|w_x|^2ight)^4.
} 	ag{2}
]

### Proof

By coefficientwise triangle inequality it suffices to take nonnegative weights
[
a_x=|w_x|.
]
Write (S_2=sum a_x^2), (F_a=sum a_xe(P(x)alpha)).

The non-four-distinct record contribution is already
[
O_{P,eta}(M^eta S_2^4)
]
by the repeated-root and cancellation estimates proved earlier in A05.

Fix (t).  Choose a maximal matching (mathcal M_t) in (mathcal H_t).  Its endpoint union
[
X_t=V(mathcal M_t)
]
has
[
|X_t|le4K
]
and is a vertex cover of (mathcal H_t): otherwise a record disjoint from (X_t) could be appended to the matching.

Assign every four-distinct record at level (t) to one chosen endpoint in (rcap X_t).  If (c_t) is the positive four-root coefficient at level (t), write
[
c_t=sum_{xin X_t}a_x b_{t,x},
]
where (b_{t,x}ge0) is a sum of triple weight products in the remaining three slots.

Cauchy gives
[
c_t^2
le |X_t|sum_{xin X_t}a_x^2b_{t,x}^2
le4Ksum_xa_x^2b_{t,x}^2. 	ag{3}
]
Split the assigned triples according to which of the four record roles contained (x).  For one fixed role and root (x), the assigned coefficient (b_{t,x}) is pointwise dominated by the full corresponding three-factor score coefficient.  Therefore
[
sum_t b_{t,x}^2
le int_{mathbb T}|F_a|^6
]
for each role.  Summing the four roles and then (x),
[
sum_{t,x}a_x^2b_{t,x}^2
le4S_2int|F_a|^6. 	ag{4}
]
Hence the four-distinct part obeys
[
sum_tc_t^2
ll K S_2int|F_a|^6. 	ag{5}
]

The weighted binary fourth moment gives
[
int|F_a|^4ll M^eta S_2^2.
]
Interpolating (L^6) between (L^4) and (L^8),
[
int|F_a|^6
ll M^{eta/2}S_2
left(int|F_a|^8ight)^{1/2}. 	ag{6}
]
Substitution into (5), followed by Young, yields (2), after reassigning the arbitrary divisor exponent.  This proof automatically includes all large rooted stars: they have small matching number even when their raw fixed-level multiplicity is huge.

## 2. A deterministic selector depending only on the fixed-level four-record count

Let (Usubset[1,M]), (|U|=N), and suppose every scalar level has at most
[
oxed{|mathcal H_t(U)|le B} 	ag{7}
]
four-distinct records.

Choose a uniform exact (s)-subset (Csubset U), with
[
s=lfloor pNfloor,qquad
p^4Blerac14. 	ag{8}
]
Let
[
L=lceil C_0log(2M)ceil
]
for a sufficiently large absolute (C_0).

At one level (t), the number of ordered (L)-matchings is at most (B^L).  Every such matching uses exactly (4L) distinct physical roots, so its probability of surviving in the exact (s)-subset is at most
[
p^{4L}.
]
There are only (O_P(M^3)) possible scalar levels.  Thus
[
mathbb E#{	ext{surviving level-(t) (L)-matchings over all (t)}}
ll_P
M^3(p^4B)^L
le M^3 4^{-L}<1 	ag{9}
]
for (C_0) large.

Hence some exact (s)-subset contains no (L)-matching at any scalar level:
[
sup_t
u_t(C)<L. 	ag{10}
]
Apply (2).  Since (L^2=(log M)^{O(1)}=M^{o(1)}),
[
oxed{
intleft|sum_{xin C}w_xe(alpha P(x))ight|^8
ll_{P,eta}
M^etaleft(sum_{xin C}|w_x|^2ight)^4
}
	ag{11}
]
for **every** complex weight vector on (C).

The property is hereditary because passing to a subset can only decrease every matching number.

As before, the exact-size existence proof can be made finite deterministic by conditional expectation applied to the number of surviving (L)-matchings while keeping the remaining-cardinality quota.

Therefore
[
oxed{
|C|gg N,B^{-1/4}
}
	ag{12}
]
up to harmless fixed constants and subpower factors.

## 3. Exponent ledger

If
[
Ble N^{eta+o(1)},
]
then A05 obtains a hereditary weighted core of exponent
[
oxed{alpha=1-eta/4.} 	ag{13}
]

Important cases:

* Current generic four-root completion:
  [
  Ble N^{2+o(1)}
  quadLongrightarrowquad
  |C|ge N^{1/2-o(1)}.
  ]
  This recovers the old selector.

* Generic nonzero fixed-level linear target:
  [
  Ble N^{1+o(1)}
  quadLongrightarrowquad
  oxed{|C|ge N^{3/4-o(1)}.}
  ]
  Thus an A07 proof of the linear fixed-level bound would feed directly into an optimal-generic A05 hereditary weighted core.  The previous (2/3) prediction was an artifact of controlling rooted multiplicity rather than matching number.

* Near-linear (N^{1-arepsilon}) extraction through this mechanism requires
  [
  Ble N^{4arepsilon+o(1)}.
  ]
  The padded large-expansion obstruction shows that no such conclusion can follow from generic set-level expansion alone.

## 4. Strategic consequence

The A05 selector problem is now sharply aligned with the fixed-level arithmetic:

> control the number of **pairwise endpoint-disjoint records at one scalar level**, not all records and not rooted degrees.

This is exactly the configuration addressed by the A04/A02/A08/A09 root-provenance program.

The next possible improvement over square root can come from either:

1. a genuine improvement (B<N^{2-o(1)}) for the relevant residual fixed levels; or
2. a direct bound on the matching number (
u_t(U)) that is stronger than the raw level count.

No (B_3), rooted-star, or label-broadness estimate is needed any longer.
