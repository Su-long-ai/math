# Adversarial verifier — mass-dense private-necklace packing preserves every bounded-phase quadratic excess above the leftover scale

**Audited long branch:** `587f66944075fbdeba8b0c75e49c363ea8b1ca9a`.

**Status:** proved a stronger quantitative consequence of the existing true-private edge-disjoint packing. The packing does not merely retain a constant/subpower fraction of positive row mass: on one dyadic row block, the **omitted row weight is a fixed-power small fraction**. Consequently every bounded-phase centered/signed quadratic form whose excess is above that deletion scale survives restriction to the packing.

This closes the natural final provenance objection that a positive-mass packing might accidentally discard all of the signed excess.

---

## 1. Dyadic private working block

Use the same dyadic private-necklace working graph as main.

Let
[
G^{(0)}
]
have
[
m_0=|E(G^{(0)})|
]
physical record edges and reciprocal-row weights
[
wle a_e<2w.
	ag{1}
]

On the fixed-power long branch,
[
oxed{
m_0ge n^{1+delta-o(1)}
}
	ag{2}
]
for one fixed (delta>0).

The iterative true-induced packing removes selected cycles until the remaining graph has at most
[
oxed{
m_{m bad}
le
n^{1+1/k+o(1)}
}
	ag{3}
]
edges, for fixed
[
1/k<delta.
]

Let
[
S=E(mathscr P_{m priv})
]
be the union of packed edges and
[
B=E(G^{(0)})setminus S
]
the leftover set.

---

## 2. The omitted row weight is fixed-power small

Put
[
W=sum_{ein E(G^{(0)})}a_e,
qquad
W_B=sum_{ein B}a_e.
]

From (1),
[
Wge wm_0,
]
while
[
W_Ble2wm_{m bad}.
]

Hence
[
oxed{
rac{W_B}{W}
le
2rac{m_{m bad}}{m_0}
le
n^{-(delta-1/k)+o(1)}.
}
	ag{4}
]

So the packing actually retains
[
oxed{
W_S
=
(1-n^{-(delta-1/k)+o(1)})W,
}
	ag{5}
]
not merely a constant fraction.

The coarser (1/2-o(1)) lower in the packing note is sufficient for its stated purpose but not sharp.

---

## 3. Stability of an arbitrary bounded-phase quadratic form

Let
[
u_{e,e'}
]
be any complex kernel satisfying
[
|u_{e,e'}|le1.
	ag{6}
]

Define
[
Q
=
sum_{e,e'in E(G^{(0)})}
a_ea_{e'}u_{e,e'},
]
and its packed restriction
[
Q_S
=
sum_{e,e'in S}
a_ea_{e'}u_{e,e'}.
]

Every term in
[
Q-Q_S
]
has at least one endpoint in (B). Therefore
[
egin{aligned}
|Q-Q_S|
&le
sum_{substack{ein B\e'in E}}a_ea_{e'}
+
sum_{substack{ein S\e'in B}}a_ea_{e'}\
&le
W_BW+W_SW_B\
&le
oxed{2W_BW}.
end{aligned}
	ag{7}
]

Using (4),
[
oxed{
|Q-Q_S|
le
n^{-(delta-1/k)+o(1)}W^2.
}
	ag{8}
]

This is completely phase-blind.

It applies equally to:

- a centered scalar covariance kernel;
- one fixed B09 character block;
- an alternating closed-word character;
- a graph-gap/carry decorated kernel;
- any bounded deterministic role/hole mask.

No positivity of (u) is required.

---

## 4. Fixed-power signed excess therefore survives

Suppose the pre-packing quadratic form has
[
oxed{
|Q|
ge
n^{-eta+o(1)}W^2
}
	ag{9}
]
with
[
eta<delta-1/k.
	ag{10}
]

Then (8) gives
[
oxed{
|Q_S|
ge
(1-o(1))|Q|.
}
	ag{11}
]

More generally, if (Q) is compared to a baseline (Q_0) and both kernels are bounded by one, the same estimate applies to the excess after paying the two restriction errors.

Since (k) is a freely chosen fixed long-necklace length parameter after the contradiction exponent is fixed, (1/k) may be taken arbitrarily small compared with the available long-branch density slack.

Thus every fixed-power signed excess lying above the natural leftover threshold can be moved to the edge-disjoint true-private packing with no exponent loss.

---

## 5. Original scalar normalization

The physical scalar atom is
[
b_e=rac{a_e}{n^2}
=
rac1{n^2N_{g(e)}}.
]

Multiplying every edge weight by the common (n^{-2}) leaves the ratio (4) unchanged.

For a covariance quadratic form the common (n^{-4}) factor multiplies both (Q) and the error (8), so the relative statement is identical.

No row population is replaced by graph degree.

---

## 6. Interaction with the partial-isometry packing

Once restricted to (S), the selected true private necklaces are pairwise edge-disjoint.

Therefore every position incidence
[
J_j
]
is a partial isometry:
[
|J_j|le1.
]

Combining with the already-proved root-injective all-(delta) Schur operator gives
[
|J_iK_{m all-delta}J_j^*|
ll n^{-1}.
]

Equation (11) supplies the missing provenance statement whenever the pre-packing centered/signed excess is at a fixed power above the leftover scale:

> the same excess may be tested on a carrier where the copy map is contractive.

---

## 7. Sharpness / limitation

If the signed excess is only of order
[
W_BW,
]
a mass-dense positive packing need not preserve it: all of that small signed quantity can indeed be supported on cross terms involving (B).

So no zero-loss statement is possible without comparing the actual excess scale to the deletion scale.

This is the exact quantitative gate; it is not enough to say merely that (W_B=o(W)).

---

## 8. Verifier verdict

**PROVED**

For the iterative true-private packing,
[
rac{W_B}{W}
le
n^{-(delta-1/k)+o(1)}.
]

Every bounded-phase quadratic form changes by at most
[
n^{-(delta-1/k)+o(1)}W^2.
]

Hence any fixed-power centered/signed excess larger than that threshold survives on the globally edge-disjoint true-private carrier, where the closed-word incidence is a partial isometry.

**LIVE SCALAR CHECK**

Only verify that the contradiction ledger's actual centered excess exponent lies above this explicit leftover threshold after all earlier dyadic/role refinements. If so, the long signed packing provenance is fully closed.


---

## 9. Scope correction after the weighted-cycle-moment audit

Main commit `b9466349b285600937c5234ea402cdbbc2f77766` identifies a different quantity which the theorem above does **not** preserve.

The estimates in Sections 1--8 concern edge-weight quadratic forms of the shape
[
sum_{e,e'}a_ea_{e'}u_{e,e'}.
]
They are correct.

The long closed-word lower, however, may be supplied by the multiplicative (2k)-cycle moment
[
mathcal M_{m full}
=
sum_{C_{2k}}
prod_{ein C}a_e.
]

An edge-disjoint packing contains only (O(m)) cycles, while the full dense graph may contain (m^{Theta(k)}) overlapping cycles.  Preserving almost all edge (L^1) mass therefore does not imply preserving a subpower fraction of (mathcal M_{m full}).

Consequently this checkpoint may be used only after the scalar/centered lower has already been represented as a bounded-phase quadratic form on physical edges.

It does **not** close the cross-word cycle-moment lower by itself.

The updated long P0 is exactly main's corrected gate: retain the complete overlapping weighted cycle moment while obtaining a subpower copy/trace norm, or prove sufficient concentration in exact cubic words.
