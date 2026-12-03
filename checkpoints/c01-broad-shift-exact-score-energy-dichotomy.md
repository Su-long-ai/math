# C01 checkpoint — broad critical shifts force exact-score low energy failure into simultaneous two-port fixed-shift multicarry bundles

**Status: PROVED combinatorial bridge from the broad-`a` / low-doubling one-port inverse back to literal exact-score geometry. Scalar eighth remains OPEN at the synchronized-strip arithmetic of the resulting fixed-shift bundles.**

The terminal CP73/C01 inverse now supplies, for one anchor center-pair
(e_0) and one exponent-relevant partner (f),

- one synchronized root-private CRT strip (mathcal B) of size (K^{1+o(1)});
- distinct literal exact upper pair scores
  [
  S(r)inmathbf Z,qquad rinmathcal B,
  ]
  because the strip leaves occupy distinct q-columns;
- a common critical shift set
  [
  mathcal A_fsubset G_q=mathbf F_q	imesmathbf F_q^	imes,
  qquad |mathcal A_f|=K^{1-o(1)};
  ]
- for every (ainmathcal A_f), both the left and right physical
  one-port translated-overlap counts are
  [
  m_a^L,m_a^R=K^{1-o(1)}.
  ]

This checkpoint records a sharp consequence which does **not** use BSG or
classification of approximate subgroups.

Let
[
r_T=#{(u,v)inmathcal B^2:S(v)-S(u)=T},
]
and
[
E_{mathbf Z}(mathcal B)=sum_T r_T^2.
]

Then exactly one of the following asymptotic alternatives occurs.

### Branch A — exact-score near-maximal energy

[
oxed{
E_{mathbf Z}(mathcal B)=K^{3-o(1)}.
}
	ag{1}
]

This is the already-routed Branch-I integer low-doubling regime.

### Branch B — simultaneous fixed-(a) multicarry

There is a fixed (eta>0) and a set
[
oxed{
mathcal A_{m good}subsetmathcal A_f,
qquad
|mathcal A_{m good}|=K^{1-o(1)},
}
	ag{2}
]
such that for every (ainmathcal A_{m good}), **on each companion
port separately** there is a physical matching of size
[
oxed{
K^{eta/2-o(1)}
}
	ag{3}
]
whose edges

- all carry the same genuine one-port group translation (a);
- have pairwise distinct literal exact score differences (T);
- are pairwise record-disjoint;
- hence are completely physical-root-disjoint by global strip privacy.

Thus if the exact score set is not already near-maximal-energy, the terminal
broad-(a) obstruction automatically contains near-(K) many common
one-port shifts (a), and **each such same (a)** simultaneously supports
polynomial multicarry reservoirs on both companion ports.

This is stronger than merely knowing that the one-port label image has
subpower doubling.

---

## 1. Physical translated-overlap multiplicities

For the left port write
[
ell_0(r)=ell_{e_0}(r),
qquad
ell_f(r)=ell_f(r),
qquad rinmathcal B.
]

For (ain G_q) define
[
m_a^L
=
#{
(u,v)inmathcal B^2:
ell_0(u)ell_f(v)^{-1}=a
}.
	ag{4}
]

Likewise on the right port,
[
m_a^R
=
#{
(u,v)inmathcal B^2:
ho_0(u)ho_f(v)^{-1}=a^{-1}
}.
	ag{5}
]

The broad critical-shift theorem gives one common set (mathcal A_f) with
[
|mathcal A_f|=K^{1-o(1)}
	ag{6}
]
and, uniformly for (ainmathcal A_f),
[
oxed{
m_a^L,m_a^R=K^{1-o(1)}.
}
	ag{7}
]

The harmless bounded/subpower multiplicity of one physical label is already
absorbed in the (o(1)).

---

## 2. Refine one translated overlap by literal exact score difference

For the left port put
[
m_{a,T}^L
=
#{
(u,v):
ell_0(u)ell_f(v)^{-1}=a, 
S(v)-S(u)=T
}.
	ag{8}
]

Every ordered record pair ((u,v)) has exactly one group quotient (a).
Therefore for every fixed exact difference (T),
[
sum_a m_{a,T}^L
le r_T.
	ag{9}
]

Since all quantities are nonnegative integers,
[
sum_a (m_{a,T}^L)^2
le
left(sum_a m_{a,T}^Light)^2
le r_T^2.
	ag{10}
]

Summing over (T),
[
oxed{
J_L
:=
sum_{a,T}(m_{a,T}^L)^2
le
E_{mathbf Z}(mathcal B).
}
	ag{11}
]

The identical argument gives
[
oxed{
J_R
:=
sum_{a,T}(m_{a,T}^R)^2
le
E_{mathbf Z}(mathcal B).
}
	ag{12}
]

No Fourier transform or orthogonal sum in (T) has been used.  These are
plain positive counting inequalities.

---

## 3. If Branch A fails, almost every critical shift is carry-rich

Suppose Branch A fails.  Then along some subsequence there is one fixed
[
eta>0
]
such that
[
oxed{
E_{mathbf Z}(mathcal B)
le
K^{3-eta}.
}
	ag{13}
]

For one port define
[
J_L(a)=sum_T(m_{a,T}^L)^2.
]

By (11),
[
sum_aJ_L(a)le K^{3-eta}.
	ag{14}
]

Call (a) left-bad if
[
J_L(a)>K^{2-eta/2}.
]
Then
[
#{a:	ext{left-bad}}
le
K^{1-eta/2}.
	ag{15}
]

The critical set has size (K^{1-o(1)}), so (15) removes a polynomially
smaller subset.  Hence
[
K^{1-o(1)}
]
critical shifts are left-good.

The same statement holds on the right port.  Taking the intersection,
[
oxed{
|mathcal A_{m good}|=K^{1-o(1)}
}
	ag{16}
]
such that every (ainmathcal A_{m good}) is good on **both** ports.

---

## 4. A good critical shift has polynomially many literal carries

Fix (ainmathcal A_{m good}).

By (7),
[
m_a^L
=
sum_Tm_{a,T}^L
=
K^{1-o(1)}.
	ag{17}
]

Cauchy in the literal carry (T) gives
[
#{T:m_{a,T}^L>0}
ge
rac{(m_a^L)^2}{J_L(a)}.
	ag{18}
]

Using left-goodness,
[
oxed{
#{T:m_{a,T}^L>0}
ge
K^{eta/2-o(1)}.
}
	ag{19}
]

Likewise,
[
oxed{
#{T:m_{a,T}^R>0}
ge
K^{eta/2-o(1)}.
}
	ag{20}
]

The two carry sets need not be identical.  What is simultaneous is the
**same physical group translation (a)**.

---

## 5. Extract root-private distinct-carry matchings

Choose one left edge for each literal (T) represented in (19).

For fixed (a), fixing one source record (u) fixes the required partner
label
[
ell_f(v)=a^{-1}ell_0(u).
]
The all-boundary physical label fibre has size (M^{o(1)}), so the selected
edge graph has maximum degree (M^{o(1)}) on both sides.

A greedy matching therefore retains
[
oxed{
K^{eta/2-o(1)}
}
	ag{21}
]
edges.

Because we selected at most one edge for each (T), their literal exact
score differences remain pairwise distinct.

Repeat on the right port.  For every
(ainmathcal A_{m good}) we obtain two physical matchings
[
mathcal M_a^L,qquadmathcal M_a^R
]
with
[
oxed{
|mathcal M_a^L|,
|mathcal M_a^R|
=
K^{eta/2-o(1)}.
}
	ag{22}
]

Every matching is record-disjoint.  Since the synchronized strip is globally
root-private, all physical roots occurring inside one matching are pairwise
disjoint.

---

## 6. Why this sharpens the current low-doubling P0

The asymmetric-BSG checkpoint says the physical one-port label images contain
large subpower-doubling subsets.

The present theorem adds exact integer information **without** attempting to
classify those approximate groups.

If exact-score energy is already near maximal, we are back in Branch I:
literal score low doubling / popular exact translations.

If not, then the low-doubling terminal star necessarily contains the much
more concrete structure
[
oxed{
	ext{same }a
+
	ext{many distinct literal }T	ext{'s}
}
]
on **both** companion ports, for (K^{1-o(1)}) distinct values of (a).

An abstract subgroup model in (G_q) is therefore not enough to model the
physical obstruction: it must also realize polynomial exact-carry spread
inside almost every critical translation matching.

---

## 7. Updated exact successor

The next target can now be stated without approximate-group ambiguity.

Fix
[
ainmathcal A_{m good}.
]

There are two root-private translated-overlap matchings
[
mathcal M_a^L,mathcal M_a^R
]
of polynomial size, each rainbow in the literal exact score difference.

A successful closure may prove one of:

1. **two-port exact-carrier extraction:** combining one left and one right
   edge at the same (a) forces a bounded-degree characteristic-zero
   carrier on a polynomial subfamily; the existing cross-prime theorem then
   pays it;

2. **fixed-(a) expansion:** one of the two translated-overlap matchings has
   only (K^{o(1)}) distinct exact carries unless it lies on such a carrier,
   contradicting (21)--(22);

3. **physical countermodel:** construct a synchronized exact-(h), fixed-p-row
   root-private strip in which one fixed one-port group translation (a)
   really supports polynomially many pairwise-disjoint distinct-carry edges
   on both companion ports.

No extra exact-(T) projector or second character is introduced.

No global `STATUS.md` / `HANDOFF.md` edit is made.
