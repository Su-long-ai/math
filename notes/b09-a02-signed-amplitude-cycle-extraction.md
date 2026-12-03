# B09/A02 — signed-amplitude weighted cycle extraction before outer-anchor squaring

**Branch:** `research/b09-a02-moving-denominator-scalar-source-20261204-v2`  
**Status:** PROVED signed-source-to-closed-cycle dichotomy.  This upgrades the existing positive weighted Janzer extraction: a fixed physical character's original reciprocal-row signed covariance itself supplies a polynomial weighted closed-cycle moment unless one record carries a supercritical fan load.  Scalar eighth remains OPEN on that high-fan branch / final moment comparison.

The repository already proves two separate facts:

1. reciprocal row weights (1/N_g) survive A05/Janzer physical-cycle extraction;
2. on a genuine closed physical cycle, graph-gap Fourier plus the one actual B09 character gives the normalized (5M^{o(1)}/p) two-transition Hilbert-energy bound, with the opposite transition kept as a Hilbert diagonal unitary.

What was still missing was **provenance from the signed bad mass itself**.  The positive cycle theorem starts from
[
A_t=sum_R m_R,qquad m_R:=N_{g(R)}^{-1},
]
whereas the scalar residual is a signed covariance in pairs of records.

This note gives the missing bridge without first forming a common-boundary square and without selecting one partner record per center.

---

## 1. Original fixed-character scalar covariance

Fix:

- one old first prime (p);
- one exact nonzero level (t);
- one physical nonprincipal character (chi);
- the endpoint-disjoint / live B09 chart after the already-paid finite cleanups.

Let (mathcal R(t)) be the retained physical four-root records.  For
[
R,Sinmathcal R(t)
]
write the actual covariance coefficient as
[
z_chi(R,S),
qquad
|z_chi(R,S)|le 1,
	ag{1}
]
where (z_chi) retains the literal B09/A02 phase, root coefficients and all deterministic physical selectors.  It is zero when ((R,S)) is not a legal covariance atom.

Keep the native record weights
[
m_R=rac1{N_{g(R)}}.
	ag{2}
]

Under the unnormalised-root convention, suppressing only the common outer (n^{-4}), the signed scalar source is
[
oxed{
mathcal S_chi
=
sum_{R,S}
m_Rm_S z_chi(R,S).
}
	ag{3}
]

Define the **signed fan amplitude**
[
oxed{
F_chi(R)
=
sum_S m_S z_chi(R,S).
}
	ag{4}
]
Then
[
oxed{
mathcal S_chi
=
sum_R m_RF_chi(R).
}
	ag{5}
]

No partner (S) has been chosen or squared.

---

## 2. Constant-size phase-sector extraction

Fix an even cycle length
[
2k
]
and partition the unit circle into
[
J=64k
]
half-open sectors of equal angular width.

For records with (F_chi(R)
e0), partition them by the argument of
(F_chi(R)).  Write
[
mathcal S_chi=sum_{
u=1}^J mathcal S_{chi,
u},
qquad
mathcal S_{chi,
u}
=
sum_{Rinmathcal E_
u}m_RF_chi(R).
]

By the triangle inequality,
[
sum_{
u=1}^J|mathcal S_{chi,
u}|
ge
|mathcal S_chi|.
]
Hence one sector (mathcal E) satisfies
[
oxed{
|mathcal S_{chi,mathcal E}|
ge
rac{|mathcal S_chi|}{64k}.
}
	ag{6}
]

Put
[
a_R:=m_R|F_chi(R)|,qquad Rinmathcal E,
	ag{7}
]
and
[
W:=sum_{Rinmathcal E}a_R.
	ag{8}
]
Since
[
|mathcal S_{chi,mathcal E}|le W,
]
we have
[
oxed{
Wge rac{|mathcal S_chi|}{64k}.
}
	ag{9}
]

All (F_chi(R)) in (mathcal E) have arguments in one interval of width
[
rac{2pi}{64k}.
	ag{10}
]

This sector is selected once for the fixed (chi); it is not a new Fourier projector.

---

## 3. Exact fan parameter

Let
[
a_*:=max_{Rinmathcal E}a_R.
	ag{11}
]
Define the signed-center effective support
[
oxed{
K_{m fan}:=rac{W}{a_*}.
}
	ag{12}
]

This is the natural (ell^1/ell^infty) fan size of the actual signed source.

Fix a constant
[
delta>0.
]

There are two branches.

### High-fan concentration
[
K_{m fan}<n^{1+delta}.
	ag{13}
]
Then some actual physical record (R_*) satisfies
[
oxed{
m_{R_*}|F_chi(R_*)|
>
rac{W}{n^{1+delta}}
gg_k
rac{|mathcal S_chi|}{n^{1+delta}}.
}
	ag{14}
]

This is precisely a quantitative outer-anchor/fan-load obstruction on the original scalar covariance, before any square.

### Cycle-rich signed support
[
K_{m fan}ge n^{1+delta}.
	ag{15}
]

The rest of the note treats this branch.

---

## 4. Weighted A05 reduction accepts the signed amplitudes

Use the same finite physical role colouring as the row-normalized weighted-cycle theorem.  Retain the role cell with largest total (a_R)-weight.

For one resulting A05 graph edge, the exact level fixes the complementary cubic difference, so the number of parallel physical record labels is (M^{o(1)}).  Choose the parallel record with largest (a_R).  This loses only (M^{o(1)}) in total (a)-weight.

Likewise all A05 arithmetic conflicts have (M^{o(1)}) local multiplicity.  Properly colour the conflict graph and keep the colour class of largest total (a)-weight.

Thus one obtains a simple conflict-clean physical A05 graph (G) with edge weights still denoted (a_e) and
[
oxed{
sum_{ein E(G)}a_e
ge
M^{-o(1)}W.
}
	ag{16}
]

This argument does not use the special formula (a_R=m_R).  It only uses nonnegativity and the existing subpower parallel/conflict multiplicities.

---

## 5. Dyadicization has no power cost

The weights (a_e) need not themselves be reciprocal row weights.

Normalize temporarily by (a_*):
[
widetilde a_e=a_e/a_*le1.
]

Edges with
[
a_e<
rac{W}{n^{10}}
	ag{17}
]
have total weight at most (n^{O(1)}W/n^{10}=o(W)), because the physical record family has polynomial cardinality.

Discard them.  On the remainder,
[
rac{a_*}{a_e}le n^{O(1)},
]
so only (O(log n)=M^{o(1)}) dyadic weight classes occur.

Choose one dyadic class
[
wle a_e<2w
	ag{18}
]
with total weight
[
W_0ge M^{-o(1)}W.
	ag{19}
]
If it contains (m) simple physical edges, then
[
mge rac{W_0}{2w}.
]
Since (wle a_*),
[
oxed{
m
ge
M^{-o(1)}rac{W}{a_*}
=
M^{-o(1)}K_{m fan}
ge
n^{1+delta-o(1)}.
}
	ag{20}
]

Thus the signed cycle-rich branch genuinely reaches the superlinear A05 regime.

---

## 6. Weighted Janzer on the signed amplitudes

Choose fixed (k) with
[
1/k<delta
	ag{21}
]
with slack for the subpower losses.

Apply the same quantitative Janzer / conflict-clean cycle theorem used in the row-normalized extraction.  One obtains genuine simple rainbow physical cycles
[
C=(R_1,ldots,R_{2k})
]
such that
[
#mathcal C_{2k}
ge
n^{-o(1)}
left(rac mnight)^{2k}.
	ag{22}
]

Every edge in the selected dyadic class has weight at least (w).  Hence
[
egin{aligned}
sum_{Cinmathcal C_{2k}}
prod_{Rin C}a_R
&ge
w^{2k}#mathcal C_{2k}\
&ge
n^{-o(1)}
w^{2k}left(rac mnight)^{2k}\
&ge
M^{-o(1)}
left(rac{W_0}{n}ight)^{2k}.
end{aligned}
]
Using (19),
[
oxed{
sum_{Cinmathcal C_{2k}}
prod_{Rin C}m_R|F_chi(R)|
ge
M^{-o(1)}
left(rac{W}{n}ight)^{2k}.
}
	ag{23}
]

Together with (9),
[
oxed{
sum_{Cinmathcal C_{2k}}
prod_{Rin C}m_R|F_chi(R)|
ge
M^{-o(1)}
left(rac{|mathcal S_chi|}{n}ight)^{2k}.
}
	ag{24}
]
The fixed (k)-dependent constant is absorbed in (M^{o(1)}).

This cycle moment comes from the signed source amplitudes themselves, not merely from (A_t).

---

## 7. The sector makes the cycle product genuinely signed

Let the bipartite traversal prescribe signs
[
arepsilon_iin{+1,-1}
]
for whether the coefficient on the (i)-th edge is used directly or conjugated.  Write
[
F^{(+)}=F,qquad F^{(-)}=overline F.
]

All phases of (F_chi(R)) lie in an interval of width (10).  Therefore for every fixed sign pattern of length (2k), the phase of
[
prod_{i=1}^{2k}F_chi(R_i)^{(arepsilon_i)}
]
lies in one interval of width at most
[
2kcdotrac{2pi}{64k}
=
rac{pi}{16}.
	ag{25}
]

The centre of this interval depends only on the chosen sector and the fixed traversal sign pattern, not on the cycle.

Hence there is one unit scalar (zeta) such that every retained cycle obeys
[
Releft[
zeta
prod_{i=1}^{2k}
F_chi(R_i)^{(arepsilon_i)}
ight]
ge
cos(pi/32)
prod_{i=1}^{2k}|F_chi(R_i)|.
	ag{26}
]

Consequently (24) is also a lower bound, up to an absolute constant, for the real part of a **genuine signed closed-cycle contraction**:
[
oxed{
Releft[
zeta
sum_{Cinmathcal C_{2k}}
prod_{i=1}^{2k}
m_{R_i}F_chi(R_i)^{(arepsilon_i)}
ight]
ge
M^{-o(1)}
left(rac{|mathcal S_chi|}{n}ight)^{2k}.
}
	ag{27}
]

No absolute value was taken separately on the partner records.

---

## 8. Expanding the fan amplitudes retains every actual opposite record

By definition,
[
F_chi(R_i)
=
sum_{S_i}
m_{S_i}z_chi(R_i,S_i).
]

Therefore each cycle product in (27) expands exactly as
[
oxed{
prod_{i=1}^{2k}
m_{R_i}F_chi(R_i)^{(arepsilon_i)}
=
sum_{S_1,ldots,S_{2k}}
prod_{i=1}^{2k}
m_{R_i}m_{S_i}
,z_chi(R_i,S_i)^{(arepsilon_i)}.
}
	ag{28}
]

Thus:

- (R_1,ldots,R_{2k}) are a genuine closed A05 physical cycle;
- each (S_i) is the **actual opposite record** from the original covariance atom;
- every original row weight occurs exactly once:
  [
  prod_irac1{N_{g(R_i)}N_{g(S_i)}}.
  ]
- exact lifts, A02/B03 labels, endpoint provenance and the literal opposite B09 phase remain attached to (S_i).

This is exactly the typing required by the two-transition Hilbert-unitary placement theorem: the (S_i) data may be retained in the auxiliary Hilbert axes rather than selected or squared.

---

## 9. Scalar normalization

If the scalar decorated-record convention is used, each covariance atom carries
[
rac1{n^4N_{g(R)}N_{g(S)}}.
]

Equation (28) then acquires the factor
[
n^{-4}
]
**once per covariance atom**.  No second (n^{-4}) is available after the Hilbert transform.

The closed-cycle expansion therefore preserves the original scalar-source normalization exactly.

---

## 10. Compatibility with graph-gap/B09 (p^{-1})

The (R_i) form a genuine closed A05 graph word, so the exact graph-gap identity
[
sum_iarepsilon_i r(R_i)=0
	ag{29}
]
holds.

Hence its normalized Fourier expansion is legal before the cycle contraction.

For every edge, the opposite covariance record (S_i) is already retained in (28).  By the two-transition placement theorem its literal opposite B09 character, exact carry and remaining physical phases act as diagonal unitaries on the corresponding Hilbert coordinate.

Therefore the full (5M^{o(1)}/p) graph-gap/shared-character square-function theorem is **type-correct on the signed cycles produced above**.

This note does not yet perform the final (2k)-moment comparison with that square function; it proves the previously missing weighted bad-mass extraction needed to make that comparison legal.

---

## 11. Exact dichotomy

For every fixed physical nonprincipal character (chi), exact nonzero level (t), and fixed (delta>0), choose (k>1/delta).

Then one of the following holds.

### A. High fan-load
There is one genuine physical record (R_*) such that
[
oxed{
m_{R_*}|F_chi(R_*)|
gg_k
rac{|mathcal S_chi|}{n^{1+delta}}.
}
	ag{30}
]

### B. Signed closed-cycle carrier
There is a conflict-clean family of genuine physical (2k)-cycles with
[
oxed{
Releft[
zeta
sum_C
prod_{R_iin C}
m_{R_i}F_chi(R_i)^{(arepsilon_i)}
ight]
ge
M^{-o(1)}
left(rac{|mathcal S_chi|}{n}ight)^{2k},
}
	ag{31}
]
and after expansion each term has the exact original atom weights
[
prod_i
rac1{N_{g(R_i)}N_{g(S_i)}}.
	ag{32}
]

Branch B is already a genuine graph-gap/B09 carrier **before outer-anchor squaring**.

---

## 12. What remains

The signed P0 is reduced to two sharply typed tasks.

1. **Cycle branch:** compare the lower (31) with the normalized (5/p) graph-gap/shared-character Hilbert square function at the same (2k)-moment order.  No further provenance or row-weight repair is needed.

2. **High-fan branch:** use the existing C01/C04 full-label/direction rigidity on the actual record (R_*) and its partner fan.  The fan is now quantitatively forced by (30), rather than introduced after a positive endpoint-energy collapse.

A linear A08 matching does not obstruct Branch B: condition (15) explicitly requires superlinear effective signed center support.

No denominator menu, variable substitution, second character, or crossed-row population appears anywhere in the argument.
