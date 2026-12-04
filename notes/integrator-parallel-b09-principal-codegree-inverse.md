# Parallel B09 principal graph — corrected modular codegree audit and the prime-scale gate

**Status: CORRECTED.** The previous version of this checkpoint incorrectly promoted the one-character B09 holonomy equation from a congruence at the chosen good prime to a characteristic-zero equality. That promotion is withdrawn. The valid conclusion is a **finite-field codegree dichotomy**, with an explicit physical residue-multiplicity factor. The unrestricted scalar eighth remains OPEN.

The antisymmetric phase identity from
`notes/support-parallel-ladder-b09-antisymmetric-kernel.md`
remains valid as a rational identity. What changes is the meaning of the
one-character selector: the multiplicative character sees the reduction
[
mathcal H_{m B09}=1
quad	ext{in }mathbf F_p^	imes,
]
not an exact rational equality over (mathbf Q).

This note records exactly what survives.

---

## 1. Physical fixed-level transitions and modular principal adjacency

Work at one good B09 prime (p). A physical chord state is
[
c=(x,y)in A^2,
qquad
d(c)=P(x)-P(y)
e0.
]
On the clean chart put
[
arphi(c,d)=d(c)	heta(c,d),
]
so the exact rational reciprocity
[
arphi(d,c)=-arphi(c,d)
]
holds before reduction.

Fix one nonzero exact transition increment (D) and a retained family
[
mathcal E_D={e=(a,b):d(b)-d(a)=D}.
]

For
[
e=(a,b),qquad f=(a',b')
]
define modular principal adjacency by
[
oxed{
esim_{p,m prin}f
iff
arphi(a,b)arphi(a',b')
equiv
arphi(a,a')arphi(b,b')
pmod p,
}
	ag{1}
]
with all standard denominators nonzero modulo (p).

Equation (1) is exactly the literal one-character ladder holonomy selector.

---

## 2. The local chain multiplicity statement remains valid

Fix one cubic increment word and the canonical selected A2 witness chains.
At a fixed ladder position (j), a fixed physical local transition fixes the
exact score at that position and therefore fixes the initial witness score.

The parallel-chain theorem proves that a fixed initial score supports only
[
M^{o(1)}
]
canonical selected chains for the fixed word. Hence
[
oxed{
max_{einmathcal E_{D_j}}
#{mathcal C:T_j(mathcal C)=e}
le M^{o(1)}.
}
	ag{2}
]

Thus one may thin to distinct physical local transitions at only subpower
cost. This part of the earlier checkpoint did not use the false exactification.

---

## 3. Two references give a bounded-degree finite-field common-neighbour variety

Fix two distinct reference transitions
[
e_i=(a_i,b_i),
qquad i=1,2.
]
Write a candidate transition (e=(a,b)) in four physical roots
[
a=(x_1,x_2),qquad b=(x_3,x_4).
]

Modulo (p), common principal neighbours satisfy

1. the reduction of the exact fixed-level equation
   [
   d(b)-d(a)=D;
   ]
2. the two cleared B09 principal equations
   [
   arphi(a_i,b_i)arphi(a,b)
   -
   arphi(a_i,a)arphi(b_i,b)
   =0,
   qquad i=1,2.
   ]

After clearing only the already-retained nonzero denominators, these are
three bounded-degree polynomial equations over (mathbf F_p).

Let
[
mathcal Z_p(e_1,e_2;D)subset mathbf A^4_{mathbf F_p}
]
be their clean common zero set. Its degree and number of irreducible
components are (O_P(1)).

This is a finite-field variety. A positive-dimensional component at one
prime is **not** an exact characteristic-zero carrier.

---

## 4. Physical lifting depends on the root residue multiplicity

Put
[
ho_p
=
max_{ar xinmathbf F_p}
#{xin A:xequivar xpmod p},
]
and let
[
A_p={ar x:xin A}subsetmathbf F_p.
]

Assume every live irreducible component of
(mathcal Z_p(e_1,e_2;D)) has dimension at most one.

For a one-dimensional bounded-degree component, choose a nonconstant root
coordinate. Its fibres have (O_P(1)) geometric points, so the number of
residue points in (A_p^4) is
[
O_P(|A_p|).
]
Each residue four-tuple has at most (ho_p^4) physical lifts. Hence
[
oxed{
#{einmathcal E_D:
esim_{p,m prin}e_1, 
esim_{p,m prin}e_2}
ll_P
|A_p|ho_p^4.
}
	ag{3}
]

In particular, on a globally (p)-root-injective support,
[
ho_p=1,qquad |A_p|=n,
]
and
[
oxed{	ext{common principal degree}ll_P n.}
	ag{4}
]

At a historical large first prime (pasymp M), the physical interval has
only (O_P(1)) lifts per residue, so (3) again has the desired (O_P(n))
scale up to constants.

At a generic root-scale prime (pasymp n) with (Masymp n^2), however,
(ho_p) can be polynomially large. Equation (3) is then not a one-power
theorem.

---

## 5. Conditional KST consequence

After the subpower transition thinning (2), let (N) be the number of
distinct local physical transitions. If no pair of references lies on a
dimension-(ge2) modular component, the maximum graph codegree is
[
L_pll_P |A_p|ho_p^4.
]
The standard wedge count gives
[
oxed{
e(G_{p,m prin})
ll_P
N^{3/2}L_p^{1/2}+N.
}
	ag{5}
]

On a globally root-injective carrier this specializes to
[
oxed{
e(G_{p,m prin})
ll_P
N^{3/2}n^{1/2}+N.
}
	ag{6}
]

Thus the earlier (N^{3/2}n^{1/2}) principal-graph saving is valid **only
after** a physical low-lift / root-injective prime has been supplied on the
same ladder carrier.

It is not presently an unconditional theorem for the raw A2 long-necklace
carrier.

---

## 6. The finite-field exceptional branch

If (3) fails at the geometric level, then
(mathcal Z_p(e_1,e_2;D)) has a live irreducible component of dimension at
least two over (mathbf F_p).

The universal dimension-three degeneration can still be excluded on every
sufficiently good prime. Indeed, for one reference
(e_i=(a_i,b_i)), specialize the candidate source to (a=a_i). The
principal polynomial reduces to a nonzero multiple of
(arphi(a_i,b)) on the target score curve
[
d(b)equiv d(b_i)pmod p.
]
Its determinant numerator cannot vanish identically on that one-dimensional
nonzero-score curve: otherwise the target ordinary gap would be forced into
at most two values. Hence one principal equation is not identically zero on
the whole fixed-level threefold.

Therefore the only geometric escape is a **dimension-two modular
correspondence**
[
Sigma_psubset{d(b)-d(a)equiv Dpmod p}.
	ag{7}
]

If one source or target projection of (Sigma_p) is one-dimensional, the
same bounded-degree projection argument gives a low-dimensional modular
carrier. But one prime alone does not lift it to characteristic zero.

---

## 7. Modular rank-one normal form on the two-reference escape

On a two-reference modular component, put
[
w_i=arphi(a_i,b_i)pmod p.
]
The two principal equations are
[
w_iarphi(a,b)
=
arphi(a_i,a)arphi(b_i,b),
qquad i=1,2
quad(mod p).
	ag{8}
]

If both source and target projections are two-dimensional, the reference
source chords and target chords must be distinct. Define
[
U(a)=rac{arphi(a_1,a)}{arphi(a_2,a)},
qquad
V(b)=rac{arphi(b_1,b)}{arphi(b_2,b)}.
]
The rooted one-character nonconstancy theorem makes both functions
nonconstant on the clean chord plane.

Dividing (8) yields
[
oxed{
U(a)V(b)=w_1/w_2
quad(mod p),
}
	ag{9}
]
and either equation gives
[
oxed{
arphi(a,b)
=
rac{arphi(a_1,a)arphi(b_1,b)}{w_1}
quad(mod p).
}
	ag{10}
]

So the dangerous one-prime branch is a **modular rank-one B09
correspondence**, not an exact one.

---

## 8. What is withdrawn

The previous version asserted, without a legal exactification step, that:

- failure of the (O(n)) codegree bound forces a characteristic-zero
  correspondence;
- the raw top-dyad A2 carrier therefore has an unconditional
  (n^{-delta/4+o(1)}) principal-pair deficit.

Those statements are withdrawn.

The combinatorial observation behind the second statement remains useful
conditionally: if the same excess-carrying top word is first placed on a
globally root-injective B09 prime, then its support
[
Kge n^{1+delta/2-o(1)}
]
does turn (6) into
[
rac{e(G_{p,m prin})}{K^2}
ll n^{-delta/4+o(1)}.
]
The missing step is exactly the **same-carrier root-injective placement**.

---

## 9. Existing root-injective supply and the new bridge

The repository does contain
`notes/support-global-root-injective-two-prime-supply.md`
(commit `cfdb17d3`), which recovers a power-dense positive corpus on
globally root-injective native-prime masks by bank shuffling.

That theorem does **not** automatically say that the already-extracted A2
private long-necklace / parallel-ladder carrier survives on one such mask
with the needed density and proof order.

Therefore the next lawful bridge is one of:

1. rerun the long-necklace / full-label / parallel-chain extraction **inside
   the globally (p)-root-injective marked positive corpus**, keeping the
   first-prime mark through every pruning;
2. prove directly that the B09 prime carried by the relevant A2 ladder has
   (ho_p=M^{o(1)});
3. use two independent modular correspondence instances plus a
   polynomial-height selector to exactify the modular rank-one branch.

Only after one of these bridges is proved may the conditional KST saving
(6) be promoted back into the main contradiction ledger.

---

## 10. Correct current verdict

**PROVED**

- exact antisymmetric B09 kernel identity;
- subpower local-transition multiplicity of canonical parallel chains;
- finite-field two-reference principal variety;
- physical codegree bound (3) with explicit residue-multiplicity cost;
- (O(n)) codegree and KST principal sparsity on a globally root-injective
  / bounded-lift prime carrier;
- modular rank-one normal form (9)--(10) for the dimension-two escape.

**OPEN**

- same-carrier root-injective placement for the A2 excess-carrying parallel
  ladder;
- cross-prime exactification / payment of the modular rank-one
  correspondence;
- insertion into the centered one-character Hilbert ledger.

The main scalar theorem remains OPEN.
