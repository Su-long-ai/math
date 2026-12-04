# Spectral branch — tensor-square covariance lift and exact cycle-holonomy transfer

**Branch:** `research/spectral-signed-positive-transfer`  
**Status: PROVED exact state-space correction + exact positive-to-nonprincipal cycle transfer. The unrestricted scalar eighth remains OPEN.**

This note continues the long signed / spectral route after:

- the exact one-chain twisted trace
  [
  S(chi)=operatorname{tr}(R_chi L_chi)^k,
  ]
- the complete overlapping weighted-cycle normalization,
- the pair-cycle covariance-state incidence theorem,
- and the root-injective all-(delta) Schur bound
  [
  |mathsf K_{m all-delta}|ll M^{o(1)}n^{-1}.
  ]

The main point is a state-space correction.

The all-(delta) operator acts on **covariance states**, i.e. ordered pairs of physical same-level edge states. Therefore the type-correct signed object is not the single-chain operator (R_chi L_chi) itself. It is its tensor square
[
(R_chi L_chi)otimes overline{(R_chi L_chi)}.
]

This produces an exact pair-cycle trace, preserves the original product weights (B_CB_{C'}), and gives an exact nonprincipal lower controlled only by the effective support of the genuine one-chain B09 holonomy.

No new Fourier projector, copied row population, or altered sampling measure is introduced.

---

## 1. Inputs and notation

Use the same weighted physical bipartite edge-state graph
[
G=(L,R,E)
]
as in the current long signed branch. For every physical edge state (e),
[
b_e=rac1{n^2N_{g(e)}}.
]

For one clean adjacent physical pair, let
[
ararphi(e,f)inmathbf F_p^	imes
]
be the antisymmetric B09 kernel.

For a fixed physical multiplicative character (chi), define
[
R_chi(e,f)
=
mathbf1_{r(e)=r(f)}
sqrt{b_eb_f},
chi(ararphi(e,f)),
]
[
L_chi(e,f)
=
mathbf1_{ell(e)=ell(f)}
sqrt{b_eb_f},
chi(ararphi(e,f))^{-1}.
]

Put
[
T_chi:=R_chi L_chi.
]

For an alternating closed physical (2k)-walk
[
C=(e_0,ldots,e_{2k-1})
]
write
[
B_C=prod_{j=0}^{2k-1}b_{e_j}
]
and
[
mathfrak h(C)
=
prod_{j=0}^{2k-1}
ararphi(e_j,e_{j+1})^{(-1)^j}.
]

The existing twisted-trace identity is
[
oxed{
S(chi)
:=
sum_C B_Cchi(mathfrak h(C))
=
operatorname{tr}(T_chi^k).
}
	ag{1}
]

For the trivial character,
[
S(1)=sum_CB_C=:mathcal M_{2k}.
	ag{2}
]

---

## 2. Exact tensor-square trace identity

Use the covariance pair space
[
mathsf H_{m pair-edge}
=
ell^2(E)otimesoverline{ell^2(E)}.
]

Then
[
overline{S(chi)}
=
operatorname{tr}(overline{T_chi}^{,k}),
]
so
[
oxed{
|S(chi)|^2
=
operatorname{Tr}
left(
(T_chiotimesoverline{T_chi})^k
ight).
}
	ag{3}
]

Indeed,
[
(T_chiotimesoverline{T_chi})^k
=
T_chi^kotimesoverline{T_chi}^{,k},
]
and
[
operatorname{Tr}(Aotimes B)
=
operatorname{tr}(A)operatorname{tr}(B).
]

Expanding (3) gives
[
oxed{
|S(chi)|^2
=
sum_{C,C'}
B_CB_{C'}
chi!left(
rac{mathfrak h(C)}{mathfrak h(C')}
ight).
}
	ag{4}
]

Thus the squared signed quantity is a genuine **two-chain / pair-cycle** object with the exact original product measure.

No cycle basis is copied: every ordered pair ((C,C')) occurs once.

---

## 3. The tensor transfer is exactly typed by covariance states

Write a pair-edge state as
[
s=(e,f)
]
with native positive atom
[
oxed{
omega_s=b_eb_f
=
rac1{n^4N_{g(e)}N_{g(f)}}.
}
	ag{5}
]

This is exactly the covariance-state weight in the current pair-cycle/all-(delta) bridge.

Define the right tensor transfer
[
mathcal R_chi
:=
R_chiotimesoverline{R_chi}.
]

Its kernel is
[
oxed{
mathcal R_chi((e,f),(e',f'))
=
mathbf1_{r(e)=r(e')}
mathbf1_{r(f)=r(f')}
sqrt{omega_{(e,f)}omega_{(e',f')}}
,
chi!left(
rac{ararphi(e,e')}
     {ararphi(f,f')}
ight).
}
	ag{6}
]

Likewise
[
mathcal L_chi
:=
L_chiotimesoverline{L_chi}
]
has kernel
[
oxed{
mathcal L_chi((e,f),(e',f'))
=
mathbf1_{ell(e)=ell(e')}
mathbf1_{ell(f)=ell(f')}
sqrt{omega_{(e,f)}omega_{(e',f')}}
,
chi!left(
rac{ararphi(e,e')}
     {ararphi(f,f')}
ight)^{-1}.
}
	ag{7}
]

Therefore
[
T_chiotimesoverline{T_chi}
=
mathcal R_chimathcal L_chi.
	ag{8}
]

Equations (5)--(8) are the exact typing needed by the covariance-space theorem:

- the physical state is an ordered pair of same-level records;
- the scalar atom is (b_eb_f), exactly once;
- the same physical character (chi) appears on the two transitions with quotient orientation;
- original rows, exact lifts, carry, A02/B03 labels and endpoint provenance remain auxiliary Hilbert coordinates or deterministic masks.

This is the correct place to compare with (mathsf K_{m all-delta}).

The earlier single-chain desideratum
[
T_chi=A_chi^*K_chi A_chi
]
was therefore too low-dimensional as a final typing statement unless (A_chi) first creates a genuine covariance partner. The tensor-square identity performs that lift canonically and without choosing or copying a partner.

---

## 4. Exact pair-cycle normalization

For one ordered pair of cycles ((C,C')), the pair-cycle weight is
[
B_CB_{C'}.
]

At cycle position (j), its covariance state is
[
s_j=(e_j(C),e_j(C')),
]
whose distinguished atom is
[
omega_{s_j}
=
b_{e_j(C)}b_{e_j(C')}.
]

The existing pair-cycle incidence coefficient into (s_j) is
[
left(
rac{B_CB_{C'}}
{b_{e_j(C)}b_{e_j(C')}}
ight)^{1/2}.
]

Composing two such incidences with a covariance kernel carrying
[
sqrt{omega_somega_{s'}}
]
produces
[
sqrt{B_CB_{C'}B_DB_{D'}}.
]

On the diagonal pair-cycle,
[
(C,C')=(D,D'),
]
this is exactly
[
B_CB_{C'}.
]

Hence (3)--(4) and the current pair-cycle all-(delta) bridge use the **same moment order and the same original scalar measure**.

There is no remaining row/copy/cycle normalization mismatch at the squared signed level.

---

## 5. Exact nonprincipal cycle-holonomy transfer

Group the positive cycle weights by the genuine one-chain B09 holonomy:
[
W(z)
=
sum_{substack{C\ mathfrak h(C)=z}}
B_C,
qquad
zinmathbf F_p^	imes.
	ag{9}
]

Then
[
mathcal M_{2k}
=
sum_zW(z)
	ag{10}
]
and
[
S(chi)
=
sum_zW(z)chi(z).
	ag{11}
]

Multiplicative orthogonality gives
[
oxed{
rac1{p-1}
sum_{chi}
|S(chi)|^2
=
sum_zW(z)^2.
}
	ag{12}
]

Subtracting the trivial character,
[
oxed{
rac1{p-1}
sum_{chi
e1}
|S(chi)|^2
=
sum_zW(z)^2
-
rac{mathcal M_{2k}^2}{p-1}.
}
	ag{13}
]

Define the effective cycle-holonomy support
[
oxed{
R_{m cyc}
=
rac{mathcal M_{2k}^2}
{sum_zW(z)^2}.
}
	ag{14}
]

Then
[
1le R_{m cyc}le p-1
	ag{15}
]
and (13) becomes
[
oxed{
rac1{p-1}
sum_{chi
e1}
|S(chi)|^2
=
mathcal M_{2k}^2
left(
rac1{R_{m cyc}}
-
rac1{p-1}
ight).
}
	ag{16}
]

Therefore, whenever
[
R_{m cyc}lerac{p-1}{2},
]
there exists a genuine nonprincipal character (chi_*) with
[
oxed{
|S(chi_*)|^2
ge
rac{mathcal M_{2k}^2}{2R_{m cyc}}.
}
	ag{17}
]

No (p)-pigeonhole loss is hidden in (17). The only loss is the actual physical dispersion of the closed-word holonomy.

This is the cycle-level analogue of the earlier boundary-label transfer, but it no longer carries the extraneous center-book support factor merely from choosing a boundary bucket.

---

## 6. Sharpness of the cycle-holonomy loss

The factor (R_{m cyc}) cannot be removed by positivity and character orthogonality alone.

If the cycle mass is equally distributed on (R) distinct holonomy values,
[
W(z_j)=rac{mathcal M_{2k}}R,
qquad 1le jle R,
]
then
[
R_{m cyc}=R
]
and (16) is exactly
[
rac1{p-1}
sum_{chi
e1}|S(chi)|^2
=
mathcal M_{2k}^2
left(
rac1R-rac1{p-1}
ight).
	ag{18}
]

Thus no argument using only

- the positive cycle mass,
- the original nonnegative weights,
- complete multiplicative character orthogonality,
- or bounded fibres for one prescribed local B09 value

can force a lossless coherent nonprincipal closed-word mode.

In particular, the one-character fourth-edge closing theorem is compatible with large (R_{m cyc}): bounded completion multiplicity controls the mass of one prescribed local fibre, not the number of distinct global holonomy values occupied by the positive cycle family.

---

## 7. Root-scale consequence: only near-full holonomy dispersion can saturate the existing Schur gain

On the bank-first long carrier,
[
p=n^{1+o(1)}.
]

The root-injective all-(delta) theorem supplies
[
|mathsf K_{m all-delta}|
ll
M^{o(1)}n^{-1}.
	ag{19}
]

Once the remaining full-frequency Gram placement is proved for the same tensor-square quantity, a pair-cycle signed upper of the schematic form
[
|S(chi)|^2
ll
M^{o(1)}n^{-1}mathcal M_{2k}^2
	ag{20}
]
would contradict (17) whenever
[
R_{m cyc}le n^{1-arepsilon}
]
for any fixed (arepsilon>0).

Therefore the only holonomy-dispersion regime which can survive such a typed comparison is
[
oxed{
R_{m cyc}
ge
n^{1-o(1)}
asymp
p^{1-o(1)}.
}
	ag{21}
]

So the signed-to-positive obstruction is now quantitatively sharper:

> after passing to the correct pair-cycle covariance state space, the bad branch must be nearly equidistributed across essentially the entire native multiplicative holonomy group.

A merely polynomially large but power-deficient holonomy menu would already be enough for the existing (n^{-1}) physical contraction.

Equation (21) is conditional only on the still-open exact full-frequency Gram placement in (20); no such placement is claimed here.

---

## 8. Raw tensor adjacency is not itself the all-delta relation

The tensor-square lift fixes the **state-space type**, but one must not now identify its raw adjacency kernel with the all-(delta) kernel.

The support of (mathcal R_chi) only requires
[
r(e)=r(e'),
qquad
r(f)=r(f'),
]
and the support of (mathcal L_chi) only requires the analogous left-root equalities.

By contrast, the full-frequency all-(delta) Gram relation additionally forces the alternate pair-score and potential-product equations
[
T(U_0)=T(V_0)=T(U_1)=T(V_1)=C
]
and
[
Phi(U_1)Phi(V_1)
=
Phi(U_0)Phi(V_0).
]

These are not identities on the raw endpoint-sharing adjacency variety.

For example, after fixing a shared physical boundary and all but one free endpoint, the difference
[
T(U_1)-T(V_1)
]
is a nonconstant cubic polynomial in that remaining endpoint on the live chart. Hence generic raw tensor transitions violate the all-(delta) pair-score equation.

Therefore
[
oxed{
operatorname{supp}
(mathcal R_chimathcal L_chi)

otsubset
mathcal G_{m all-delta}
}
	ag{22}
]
in general.

So the (n^{-1}) Schur factor cannot be attached directly to the raw tensor trace.

The shared ((gamma,r,s)) full-frequency Gram orthogonality must still be performed **before absolute values**, exactly as in the proved C01 all-(delta) theorem.

---

## 9. Correct remaining operator theorem

The long signed branch is now typed in the correct order:

1. keep the complete overlapping weighted closed-word source;
2. form the one-chain B09 twisted trace (S(chi));
3. square it, producing the canonical pair-cycle covariance trace (3)--(8);
4. retain the same physical character and all original weights;
5. perform the shared full-frequency ((gamma,r,s)) Gram on this covariance trace before positive collapse;
6. identify the resulting physical covariance block with a subkernel / Hilbert decoration of (mathsf K_{m all-delta}).

No second formal (1/p), (1/n), graph-gap projector, or independent character may be counted after step 6.

A sufficient final theorem is therefore a typed identity or bounded finite decomposition
[
oxed{
mathcal G_{m ff}
igl[
(T_chiotimesoverline{T_chi})^k
igr]
=
sum_{alpha=1}^{O(1)}
mathsf A_{alpha,chi}^*
mathsf K_{alpha,chi}^{m all-delta}
mathsf A_{alpha,chi},
}
	ag{23}
]
where

- (mathcal G_{m ff}) denotes the actual shared full-frequency Gramization, not a new projector;
- every (mathsf A_{alpha,chi}) is contractive in the original weighted pair-cycle/covariance Hilbert spaces;
- every (mathsf K_{alpha,chi}^{m all-delta}) is a genuine deterministic compression / unit-modulus decoration of the already-proved physical all-(delta) kernel.

If (23) holds, the only surviving lower-side obstruction is the near-full holonomy dispersion (21).

If (23) fails, the failure is an explicit incompatibility between the tensor B09 pair transition and the full-frequency C01 Gram, rather than a row-weight, cycle-copy, outer-record or sampling-normalization problem.

---

## 10. Relation to rational Haar / Schatten results

The rational-prime Haar fourth-Schatten theorem remains a valid independent upper on the complete original checkerboard matrix.

It does **not** replace the native (chi) in (1)--(23): independent rational-prime Haar signs are not the fixed old/native multiplicative character required by the C01/B09 covariance Gram.

The tensor-square formulation shows exactly what a future bridge would need to do:

- act on the same pair-cycle covariance atoms;
- preserve (B_CB_{C'});
- intertwine the native B09 quotient character with the rational-Haar coordinate by an actual same-atom operator map.

Without such an intertwiner, the rational Haar upper and (16) remain different signed interfaces.

---

## 11. Verdict

**PROVED here**

- the exact tensor-square identity
  [
  |S(chi)|^2
  =
  operatorname{Tr}
  ((T_chiotimesoverline{T_chi})^k);
  ]
- exact covariance-state kernels with native weight
  [
  b_eb_f;
  ]
- exact pair-cycle product normalization
  [
  B_CB_{C'};
  ]
- the cycle-holonomy nonprincipal transfer (16);
- sharp effective-support loss (R_{m cyc});
- the root-scale consequence that any power compression
  (R_{m cyc}le n^{1-arepsilon}) would be enough once the typed all-(delta) comparison is made;
- the raw-support no-go (22), so full-frequency Gramization cannot be skipped.

**STILL OPEN**

- the exact full-frequency Gram placement (23);
- a proof that the true positive cycle source has
  (R_{m cyc}le n^{1-arepsilon});
- or a positive/arithmetic payment of the near-equidistributed branch
  (R_{m cyc}ge n^{1-o(1)}).

The spectral/signed-to-positive problem is therefore narrowed to a single two-chain question:

[
oxed{
	ext{native pair-cycle full-frequency Gram}
quad	ext{vs.}quad
	ext{near-full B09 holonomy dispersion}.
}
]
