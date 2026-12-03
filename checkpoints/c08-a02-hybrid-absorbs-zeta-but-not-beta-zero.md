# C08 checkpoint 04 — A02 hybrid energy absorbs ((z,eta)) as a secondary label, but not the (eta=0) exact-(	au) zero mode

**Status: PROVED interface sharpening.**

C08 checkpoint 03 showed that fixed-((z,eta)) operator estimates cannot be
summed by a fake edge-color direct sum.  This checkpoint checks the actual
A02 hybrid theorem and identifies what it *does* pay.

The conclusion is stronger and cleaner than “(z,eta) aggregation remains
completely open”:

> the A02 exact-(	au) weighted energy theorem already allows
> ((z,eta)) to be included for free as part of its arbitrary secondary
> pair label.

What remains open is the coherent evaluation at the single auxiliary
frequency (eta=0), i.e. summation over exact (	au) with no Fourier
oscillation.

## 1. Exact A02 theorem

On one genuine fixed ((p,t)) record cell, A02 proves:

- for one record (r) and one exact outer pair-score shift (	au),
  [
  deg_	au(r)le M^{o(1)};
  ]
- for coefficients (|a_r|le b_rleeta), total positive mass
  [
  mu=sum_r b_r,
  ]
  and **any** secondary label (ho(r,r')),
  [
  
u(	au,ho)
  =
  sum_{substack{r,r'\
  Delta T=	au\
  ho(r,r')=ho}}
  a_roverline{a_{r'}},
  ]
  satisfies
  [
  oxed{
  sum_{	au,ho}|
u(	au,ho)|^2
  le
  M^{o(1)}etamu^3.
  }
  ]

At the genuine atom scale
[
eta=n^{-2},
]
this is the desired (n^{-2+o(1)}) pair-energy scale.

The proof uses only the exact-(	au) degree bound, the atom cap, and
positive mass.  It does not require any algebraic structure of (ho).

## 2. Put the C01/C04 edge colors into (ho)

For the natural-coordinate holonomy graph define
[
z=DeltaTau,
qquad
eta=
rac{3igl((Delta k)^2-z^2igr)}
     {8,DeltaSigma}
]
on the live (DeltaSigma
e0), (eta
e0) branch.

These are edge labels, so checkpoint 03 correctly forbids a free
vertex-space direct sum.

But A02's theorem permits
[
oxed{
ho=(z,eta,ho_{m extra})
}
]
for any other exact/modular edge data one wants to retain.

Therefore, for every fixed unit-modulus edge multiplier as well, the same
triangle-inequality proof gives
[
oxed{
sum_{	au,z,eta,ho_{m extra}}
|
u(	au,z,eta,ho_{m extra})|^2
le
M^{o(1)}etamu^3.
}
]

So the ((z,eta)) colors do **not** require a separate L2 direct-sum
argument once exact (	au) is kept as the primary degree-controlling
coordinate.

This is the correct replacement for the false direct sum in checkpoint 03.

## 3. Unit pair phases do not break the energy theorem

C01's holonomy operator contains unit edge phases such as
[
kappa(q,r)chi(Sigma_r-Sigma_q).
]

For a fixed character (chi), define
[

u_chi(	au,ho)
=
sum_{substack{q,r\
Delta T=	au\
ho(q,r)=ho}}
a_qoverline{a_r},
kappa(q,r)chi(Sigma_r-Sigma_q).
]

The A02 proof of the energy bound uses
[
|
u_chi(	au,ho)|
le
sum b_qb_r
]
inside the same exact-(	au) fibre.  Hence arbitrary unit pair phases do
not change the bound:
[
oxed{
sum_{	au,ho}
|
u_chi(	au,ho)|^2
le
M^{o(1)}etamu^3.
}
]

Thus the interface is compatible with the actual signed physical kernel; it
is not restricted to a positive unphased pair count.

## 4. Where Parseval actually lives

A02 then defines
[
mathcal H_chi(eta)
=
sum_{	au,ho}

u(	au,ho)chi(ho)e(eta	au)
]
and obtains the hybrid Fourier--Mellin (L^2) identity by Parseval in
(	au) and Plancherel in the modular label.

This is a **pair-correlation** transform.  The pairs have already been
formed.

It is therefore not the vertex-level square function requested in C08
checkpoint 03, and it does not contradict the edge-color replication
countermodel.

Instead, it supplies a different route: keep exact (	au), group all other
edge colors inside (ho), and work at the pair-energy level.

## 5. The only remaining zero-mode obstruction

The physical same-level coefficient corresponds to summing over all exact
(	au) **without** an auxiliary Fourier phase.  In A02 notation this is
the point
[
oxed{eta=0.}
]

An (L^2(deta)) estimate does not control one prescribed point.

Equivalently, from
[
sum_{	au,ho}|
u(	au,ho)|^2
ll
n^{-2+o(1)}
]
one cannot infer
[
sum_ho
left|
sum_	au 
u(	au,ho)
ight|^2
ll
n^{-2+o(1)}
]
without additional structure.  Constant-sign (	au)-fibres give the
sharp abstract obstruction.

Therefore the global nonneutral beta-zero residual can now be stated as:

[
oxed{
	ext{remove/control the exact-}	au	ext{ zero Fourier mode after all }
(z,eta)	ext{ colors have been retained inside }ho.
}
]

## 6. Interaction with fixed-((z,eta)) holonomy

Main commit
`02bd3a0722b0f2dad2d8d1c337411eae59955f1f`
proves an excellent character-averaged (S_4) estimate on every fixed
((z,eta
e0)) graph.

A02 proves an excellent exact-(	au) pair-energy estimate uniformly after
((z,eta)) is added to the secondary label.

These are complementary:

- holonomy controls **within one ((z,eta)) operator** after character
  averaging;
- A02 controls **all ((z,eta)) pair colors in L2** while exact (	au)
  remains explicit.

Neither theorem alone controls the coherent (eta=0) sum over (	au).

Thus the correct integration target is no longer “prove (z,eta)
orthogonality.”  It is:

> combine the fixed-((z,eta)) holonomy trace with the exact-(	au)
> hybrid energy **before evaluating (eta=0)**, or prove that
> (eta=0) coherence forces an already-paid row/root alignment.

## 7. Updated dependency ledger

| Arrow | C08 verdict |
|---|---|
| fixed ((z,eta)) weighted (S_4) theorem | PROVED IN SCOPE |
| free vertex-space direct sum over ((z,eta)) | FALSE |
| A02 exact-(	au) energy with arbitrary secondary label | PROVED |
| choose secondary label (ho=(z,eta,ldots)) | **VALID / FREE IN A02 ENERGY** |
| unit physical edge phases preserve A02 energy upper bound | **PROVED HERE** |
| A02 Parseval is vertex-level endpoint orthogonality | FALSE |
| A02 controls the physical (eta=0) evaluation | FALSE / explicitly open in A02 |
| residual after combining interfaces | **exact-(	au) zero mode** |

## 8. Successor

Do not spend another pass on ((z,eta)) fibre counts.

The highest-value next theorem is a zero-mode remover in exact (	au).
Candidate mechanisms must be genuinely signed or structural:

1. retain the paired B09 cofactor phases through the (	au)-sum;
2. use a row/first-prime chirp whose phase depends nontrivially on (	au);
3. prove that a long coherent (	au)-fan forces shared-root/row alignment;
4. derive a fourth-trace inequality in the joint
   ((chi,eta)) transform strong enough to control the point
   (eta=0) by a physical regularity principle.

A second positive fibre theorem cannot solve this zero mode.
