# Adversarial verifier — exact pair-state isometry and induced two-step-cycle model for long private necklaces

**Status:** proved a word-free principal-free physical state space for the long branch.

This bypasses the polynomial hole-to-derivative-word replication obstruction.

For one exact hard scalar (t), lift each full-original hole score to its actual ordered cross-anchor root pairs with the **square-root multiplicity weight**. The lift is an exact isometry. A private (2ell)-necklace then becomes an induced directed two-step cycle on these pair states:

[
oxed{
E_t(q_i,q_j)in V
iff
j=i+1 	ext{or} i+2
pmodell.
}
]

The diagonal is the literal missing corner.

No derivative word is needed in the state definition.

---

## 1. Principal-free cross-anchor pair states

Let
[
r(s)
=
#{(a,b)in A^2:a
e b, P(a)-P(b)=s},
]
[
V=operatorname{supp}r.
]

Fix (t
e0).

Define the actual ordered pair-state set
[
oxed{
mathcal Q_t
=
left{
q=(a,b):
s(q):=P(a)-P(b)in V,t-s(q)
otin V
ight}.
}
	ag{1}
]

Every (qinmathcal Q_t) is a genuine nonzero cubic-difference representation.

Its associated literal hole coordinate is
[
oxed{
c(q)=t-s(q)
otin V.
}
	ag{2}
]

---

## 2. Exact isometric lift of the scalar hole vector

The raw scalar hole vector has coefficient
[
(Q_{m hole}v_t)(c)
=
r(t-c)
qquad(c
otin V).
]

For
[
qinmathcal Q_t
]
define
[
oxed{
u_t(q)
=
sqrt{r(s(q))}.
}
	ag{3}
]

Fix one score
[
sin V,qquad t-s
otin V.
]

There are exactly
[
r(s)
]
ordered pair states (q) with (s(q)=s).

Therefore
[
sum_{q:s(q)=s}|u_t(q)|^2
=
r(s)cdot r(s)
=
r(s)^2.
	ag{4}
]

Summing over the hole boundary,
[
oxed{
|u_t|_2^2
=
sum_{substack{sin V\t-s
otin V}}r(s)^2
=
B_t
=
|Q_{m hole}v_t|_2^2.
}
	ag{5}
]

Equivalently there is an exact isometry from the scalar hole subspace into the physical pair-state space:
[
oxed{
J_t|cangle
=
rac1{sqrt{r(t-c)}}
sum_{substack{q:s(q)=t-c}}
|qangle
}
	ag{6}
]
on every nonzero hole cell, and
[
u_t=J_t(Q_{m hole}v_t).
]

So the scalar-to-root-pair refinement costs **no norm**.

This is the correct way to refine a hole coordinate, in contrast to copying it to every derivative word.

---

## 3. Physical bridge relation on pair states

For
[
q=(a,b),
qquad
q'=(a',b')
]
define the exact integer cross mark
[
oxed{
E_t(q,q')
=
t-P(a)+P(b').
}
	ag{7}
]

Define the represented relation
[
qleadsto_t q'
quadLongleftrightarrowquad
E_t(q,q')in V.
	ag{8}
]

If represented, the number of actual complementary witness pairs is
[
r(E_t(q,q'))le M^{o(1)}.
]

The relation uses only actual roots and the full original difference support.

No working-subgraph hole is introduced.

---

## 4. A private necklace produces the canonical pair-state cycle

Take one genuine private induced (2ell)-necklace, (ellge3), with
[
X_i=P(a_i),
qquad
Y_i=P(b_i),
qquad
iinmathbf Z/ellmathbf Z.
]

Define
[
oxed{
q_i=(a_{i+1},b_{i-1}).
}
	ag{9}
]

Its state score is
[
s(q_i)=X_{i+1}-Y_{i-1}.
]

The original missing corner at turn (i) is
[
t-X_{i+1}+Y_{i-1}
=
t-s(q_i)

otin V.
]

Hence
[
oxed{
q_iinmathcal Q_t.
}
	ag{10}
]

The (q_i)'s are pairwise distinct because both physical shore rosters are simple.

---

## 5. Exact induced two-step pattern

For arbitrary (i,j),
[
E_t(q_i,q_j)
=
t-X_{i+1}+Y_{j-1}.
	ag{11}
]

The original full-support induced necklace has represented cross marks exactly when the (Y)-index equals the (X)-index or its predecessor.

For the (X)-index (i+1), represented means
[
j-1=i+1
quad	ext{or}quad
j-1=i.
]

Equivalently
[
oxed{
E_t(q_i,q_j)in V
iff
j=i+2
quad	ext{or}quad
j=i+1
pmodell.
}
	ag{12}
]

Thus the represented relation induced on
[
{q_0,ldots,q_{ell-1}}
]
is exactly the directed circulant with forward steps (1) and (2).

In particular:

- diagonal:
  [
  E_t(q_i,q_i)=t-X_{i+1}+Y_{i-1}
otin V;
  ]
- first forward edge:
  [
  E_t(q_i,q_{i+1})
  =
  t-X_{i+1}+Y_i
  =
  d_{2i+1}in V;
  ]
- second forward edge:
  [
  E_t(q_i,q_{i+2})
  =
  t-X_{i+1}+Y_{i+1}
  =
  d_{2i+2}in V;
  ]
- every other ordered pair is a genuine full-original hole.

This recovers **both** families of cycle edges from the pair-state relation.

---

## 6. The original two shore rosters are already inside the states

The first coordinates of
[
q_i=(a_{i+1},b_{i-1})
]
run through every (a_j) exactly once.

The second coordinates run through every (b_j) exactly once.

Therefore an ordered pair-state cycle
[
(q_0,ldots,q_{ell-1})
]
already contains both complete actual root rosters.

At fixed (t), it determines the normalized code.

Every represented relation (12) has only (M^{o(1)}) complementary witness lifts, so restoring the private edge witnesses for fixed bounded (ell) costs only
[
M^{o(1)}.
]

Thus the pair-state induced pattern is not a support surrogate; it is a bounded-fibre physical encoding of the true necklace.

---

## 7. Relation to the hole derivative

For consecutive pair states,
[
s(q_{i+1})-s(q_i)
=
delta_i.
]

Hence the derivative word is simply the edge-increment word of the pair-state score coordinate.

It need not be made an independent Hilbert axis.

This explains the previous reverse-copy obstruction:
many different pair-state cycles can pass through one score hole while carrying different derivative words.

The pair-state model retains the actual roots instead of orthogonalizing those words.

---

## 8. Weighted state norm is already target-scale

The private-necklace lower proved earlier gives
[
B_t
ge
M^{-o(1)}(U/n)^2.
]

By the exact isometry,
[
oxed{
|u_t|_2^2
=
B_t
ge
M^{-o(1)}(U/n)^2.
}
	ag{13}
]

So the long branch now has a target-scale positive vector on a genuine physical state space on which the principal scalar direction has already vanished.

No centered subtraction, Mellin character selection, prime selection, or derivative-word decoration remains in the source state.

---

## 9. Correct next operator target

Define the weighted bridge kernel
[
oxed{
K_t(q,q')
=
1_{{E_t(q,q')in V}}
,omega_t(q,q'),
}
	ag{14}
]
where (omega_t) retains the actual complementary-witness / row normalization needed by the chosen scalar operator.

The long private necklace is a bounded-fibre induced
[
C_ell(1,2)
]
pattern in this kernel.

The next theorem should exploit the literal pair-state weights (u_t) and one of:

1. a row-normalized (TT^*) estimate for (K_t);
2. a codegree/inverse theorem for the induced two-step circulant;
3. a factorization of (K_t) through the existing fixed-(D) local B09 operator;
4. a characteristic-zero inverse if (K_t) has excessive pair-state codegree.

This is strictly smaller and better typed than the broad derivative-word union.

---

## 10. Verifier verdict

**PROVED**

- exact isometric lift
  [
  Q_{m hole}v_t
  longrightarrow
  u_tinell^2(mathcal Q_t);
  ]
- private necklace (=) bounded-fibre induced directed two-step cycle on (mathcal Q_t);
- both root rosters and both cycle-edge families are retained by this pair-state model.

**LIVE**

Analyze the physical pair-state bridge kernel before adding any new spectral/projector coordinate.
