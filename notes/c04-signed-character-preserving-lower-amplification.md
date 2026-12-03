# C04 checkpoint 35 — signed Mellin covariance admits a character-preserving Cartesian/common-boundary lower amplification

**Issue:** #25  
**Branch:** `research/c04-codegree-transfer`  
**Status:** PROVED conditional signed lower-amplification theorem with the exact surviving diagonal obstruction. Scalar eighth remains OPEN.\n\n**Normalization warning:** the \(\beta,\mu\) in checkpoint 34 are masses of the *two-port atom edges*, not the C05 record-vertex masses \(b_q\). They must be typed separately before any scalar exponent substitution.

Checkpoint 34 gives the upper theorem
[
rac1{p-1}sum_chi |M_chi|_{HS}^2
le
M^{o(1)}etamu^3
	ag{0}
]
for the genuine one-character two-port boundary operator, without chord realignment or affine-color summation.

The remaining question was whether one must first take absolute values in order to obtain the Cartesian wedge and common-boundary lower bounds. The answer is **no**.

The original checkpoint-12 Cauchy amplification has a signed/character-preserving version. It works character-by-character, then averages. There is no (p)-loss. The only term that must still be subtracted is the already-known same-C02-code diagonal.

This checkpoint isolates that term exactly.

## 1. Signed row-normalized covariance at one exact level

Fix one good first prime (p) and one exact nonzero original scalar level (t).

For each original score row (g), let
[
mathcal R_g(t)
]
be the retained four-distinct physical records and
[
C_g(t)=|mathcal R_g(t)|.
]

Use the integrated partner bound
[
C_g(t)le D N_g,
qquad D=M^{o(1)},
	ag{1}
]
and
[
sum_g N_g=n^2.
	ag{2}
]

For one physical Mellin character (chi), let
[
phi_chi(r,s)
]
be the true unit-modulus one-character multiplier of an endpoint-disjoint same-(t) atom ((r,s)), with every opposite B09 leg / exact lift / A02 code allowed to remain as a fixed Hilbert decoration. Thus
[
|phi_chi(r,s)|le1.
]

Define the signed reciprocal-row leaf sum
[
L_chi(r)
=
sum_{substack{scap r=arnothing}}
rac{phi_chi(r,s)}{N_{h(s)}}.
	ag{3}
]

The corresponding signed row-normalized covariance is
[
oxed{
mathcal S_chi
=
sum_gsum_{rinmathcal R_g(t)}
rac{L_chi(r)}{N_g}.
}
	ag{4}
]

Let the positive atom mass be
[
oxed{
S_+
=
sum_gsum_{rinmathcal R_g(t)}
rac{L_+(r)}{N_g},
qquad
L_+(r)
=
sum_{scap r=arnothing}rac1{N_{h(s)}}.
}
	ag{5}
]

This is the checkpoint-12 quantity (S).

## 2. Character-preserving first Cauchy amplification

Define
[
oxed{
mathcal P_chi
=
sum_grac1{N_g^2}
sum_{rinmathcal R_g(t)}
|L_chi(r)|^2.
}
	ag{6}
]

There are at most
[
sum_g C_g(t)
le
Dsum_gN_g
=
Dn^2
	ag{7}
]
physical center records.

Apply ordinary Cauchy to the summands
[
L_chi(r)/N_{g(r)}
]
in (4):
[
|mathcal S_chi|^2
le
Dn^2,mathcal P_chi.
]

Hence for every (chi),
[
oxed{
mathcal P_chi
ge
rac{|mathcal S_chi|^2}{Dn^2}.
}
	ag{8}
]

Averaging the actual physical character family gives
[
oxed{
mathbb E_chimathcal P_chi
ge
rac{mathbb E_chi|mathcal S_chi|^2}{Dn^2}.
}
	ag{9}
]

There is **no factor (1/p)** in (9). The character coordinate was retained before Cauchy rather than reconstructed from a positive load afterwards.

This is the signed analogue of checkpoint 12 equation (13).

## 3. The same-code diagonal is uniformly positive and small

Resolve every atom edge by the exact C02 code
[
lambda(r,s).
]

Write
[
L_{chi,lambda}(r)
=
sum_{substack{scap r=arnothing\
lambda(r,s)=lambda}}
rac{phi_chi(r,s)}{N_{h(s)}}.
	ag{10}
]

The fixed-center fixed-code fibre theorem gives
[
#{s:lambda(r,s)=lambda}le K,
qquad K=M^{o(1)}.
	ag{11}
]

Therefore
[
egin{aligned}
|L_{chi,lambda}(r)|^2
&le
K
sum_{substack{s:lambda(r,s)=lambda}}
rac1{N_{h(s)}^2}\
&le
K
sum_{substack{s:lambda(r,s)=lambda}}
rac1{N_{h(s)}}.
end{aligned}
	ag{12}
]

Summing (lambda),
[
sum_lambda |L_{chi,lambda}(r)|^2
le
K L_+(r).
	ag{13}
]

Hence the global same-code energy obeys, uniformly in (chi),
[
egin{aligned}
mathcal D_chi
&:=
sum_grac1{N_g^2}
sum_{rinmathcal R_g(t)}
sum_lambda |L_{chi,lambda}(r)|^2\
&le
K
sum_grac1{N_g^2}
sum_r L_+(r).
end{aligned}
]

Checkpoint 12 gives
[
sum_{rinmathcal R_g(t)}L_+(r)=N_gd_g,
]
so
[
mathcal D_chi
le
Ksum_grac{d_g}{N_g}
le
Ksum_gd_g
=
oxed{KS_+.}
	ag{14}
]

No character average is needed for this bound.

## 4. Signed cross-code correlation survives above the exact threshold

Since
[
L_chi(r)=sum_lambda L_{chi,lambda}(r),
]
we have the identity
[
|L_chi(r)|^2
-
sum_lambda |L_{chi,lambda}(r)|^2
=
sum_{lambda
elambda'}
L_{chi,lambda}(r)
overline{L_{chi,lambda'}(r)}.
	ag{15}
]

The left side is real. Define the signed cross-code correlation
[
oxed{
mathcal C_chi
=
mathcal P_chi-mathcal D_chi.
}
	ag{16}
]

Combining (9) and (14),
[
oxed{
mathbb E_chimathcal C_chi
ge
rac{mathbb E_chi|mathcal S_chi|^2}{Dn^2}
-
KS_+.
}
	ag{17}
]

Put
[
oxed{
Gamma
:=
rac{mathbb E_chi|mathcal S_chi|^2}{Dn^2}
-
KS_+.
}
	ag{18}
]

Whenever
[
Gamma>0,
]
a positive signed cross-code carrier survives **before** absolute values.

This is the exact signed replacement for the positive checkpoint-12 condition
[
S_+^2/(Dn^2)gg KS_+.
]

## 5. Random port split preserves the character-averaged signed correlation

Checkpoint 23 of C02 proves the two-port bridge by assigning every Cartesian
neighbor of each center record independently to one of two ports.  For a
fixed ordered pair of distinct neighbors, the indicator that they land on
different ports has expectation (1/2).

The same statement is valid for the signed correlation because the random
port indicator is independent of the physical Mellin character and of the
complex coefficient.

Let (omega) denote a random port assignment and let
[
mathcal C_{chi,omega}
]
be the cross-code correlation retained by the split, with the deterministic
finite role/orientation convention fixed first.  For every (chi),
linearity of expectation gives
[
mathbf E_omega mathcal C_{chi,omega}
=
rac12,mathcal C_chi
	ag{19}
]
(up to the harmless fixed orientation multiplicity).

Average (19) over the **actual physical character family**:
[
mathbf E_omegamathbf E_chi
mathcal C_{chi,omega}
=
rac12,mathbf E_chimathcal C_chi.
	ag{20}
]

Hence, if (Gamma>0), there exists one deterministic port assignment
(omega_*), chosen once and for all and independent of (chi), such that
[
oxed{
mathbf E_chimathcal C_{chi,omega_*}
ge
rac12Gamma.
}
	ag{21}
]

This is the rigorous signed replacement for the positive probabilistic split
in C02 checkpoint 23.  It does **not** choose a different port assignment for
different characters and therefore introduces no hidden character-dependent
selector.

## 6. Common-boundary Cauchy is also character-preserving

For the chosen port type, group its signed two-port walks by ordered physical graph boundary
[
(a,b).
]

Let
[
M_chi(a,b)
]
be the total signed amplitude in that boundary bucket, with the full center record and exact code retained in the internal (XDY) state.

Then
[
sum_{a,b}M_chi(a,b)
=
mathcal C_{chi,j_*}.
	ag{21}
]

There are at most
[
n^2
	ag{22}
]
ordered physical boundary pairs.

Therefore, for every (chi),
[
|M_chi|_{HS}^2
=
sum_{a,b}|M_chi(a,b)|^2
ge
rac{|mathcal C_{chi,j_*}|^2}{n^2}.
	ag{23}
]

Average and use Jensen:
[
egin{aligned}
mathbb E_chi|M_chi|_{HS}^2
&ge
rac1{n^2}
mathbb E_chi|mathcal C_{chi,j_*}|^2\
&ge
rac1{n^2}
left|
mathbb E_chimathcal C_{chi,j_*}
ight|^2.
end{aligned}
]

Using (21),
[
oxed{
mathbb E_chi|M_chi|_{HS}^2
gg
rac{Gamma^2}{n^2}.
}
	ag{24}
]

Again there is no (p)-loss.

## 7. Combine with checkpoint 34

Checkpoint 34 gives on the same one-character two-port object
[
mathbb E_chi|M_chi|_{HS}^2
le
M^{o(1)}etamu^3.
	ag{25}
]

Hence every live signed cell satisfies the explicit inequality
[
oxed{
left(
rac{mathbb E_chi|mathcal S_chi|^2}{Dn^2}
-
KS_+
ight)_+^2
ll
M^{o(1)}
n^2etamu^3.
}
	ag{26}
]

Equivalently,
[
oxed{
mathbb E_chi|mathcal S_chi|^2
le
Dn^2
left(
KS_+
+
M^{o(1)}nsqrt{etamu^3}
ight).
}
	ag{27}
]

This is a genuine signed covariance estimate with all forward multiplicities explicit.

## 8. What (26) changes

Before checkpoints 34–35, the live concern was that positive common-boundary amplification destroyed the only physical Mellin character, so the one-character closing theorem might be unusable.

Equations (8)–(24) show that the entire lower amplification can instead be run character-by-character.

Therefore the character need not be reconstructed after a positive collapse.

The only remaining quantitative issue is the true scalar scale of the three positive quantities in (26):
[
S_+,qquad eta,qquad mu.
]

No graph/chord realignment, color sum, port-copy factor, or character-count factor remains.

## 9. Exact successor

Insert the **actual scalar two-port majorants** into (26).

The next ledger must identify, on the jointly selected C08 hard level and with the true square-root B09/A01 normalization:

1. the precise transition majorant (w(e)), hence (eta);
2. its total mass (mu);
3. the positive endpoint-disjoint mass (S_+);
4. the Mellin-signed covariance energy
   [
   mathbb E_chi|mathcal S_chi|^2
   ]
   forced by the original scalar excess.

Then compare exponents in (26).

If the right side is already below the hard-level lower bound, the one-character branch closes.

If not, the larger of
[
KS_+
quad	ext{and}quad
nsqrt{etamu^3}
]
is the exact final normalization obstruction to attack.

## 10. Verdict

**PROVED:** the checkpoint-12 Cartesian amplification and the common-boundary amplification both admit a character-preserving signed form with no (1/p) loss.

**PROVED:** after subtracting the same-code diagonal, the lower and upper theorems combine into (26)–(27).

**NEXT:** substitute the actual scalar ((S_+,eta,mu)) ledger; no further geometric fibre theorem is needed before that calculation.
