# General private necklaces: cyclic hole-derivative compression saves one full menu factor

**Branch:** `research/main-general-induced-necklace-code-budget`  
**Date:** 2026-12-04  
**Status:** PROVED exact compression theorem. The unrestricted necklace code budget remains OPEN.

This note continues the exact endpoint-private, full-ambient induced necklace branch.
It keeps the original integer roots, the original hard scalar dyad, both translated
root rosters, and the genuine missing cross corners.  The point is a small but
quantitatively useful correction to the current “compressed hole derivative”
ledger: the derivative word is cyclic and has exact zero total, so only
(ell-1) derivative entries are free.

The gain is one complete menu factor.  In particular a uniform exact derivative
menu of size (K) is target-scale whenever
[
oxed{Kle U^2/n^3,}
]
independently of the necklace length (2ell).

## 1. Genuine witness stream and exact reconstruction

Use the orientation of the original induced-necklace reduction:
[
d_{2i}=t-X_i+Y_i,qquad
d_{2i+1}=t-X_{i+1}+Y_i,
qquad iinmathbf Z/ellmathbf Z.
	ag{1}
]
On the endpoint-private branch choose the canonical genuine witness pair on
every cycle edge,
[
d_j=P(u_j)-P(v_j),
	ag{2}
]
with the actual integer roots required by the private extraction.  Put
[
R_j:=P(v_j)-P(u_j)=-d_j.
	ag{3}
]

Normalize as usual,
[
h_i=X_i-X_0,qquad g_i=Y_i-Y_0,qquad h_0=g_0=0,
]
and
[
z=t-X_0+Y_0.
	ag{4}
]
Then (1) gives the exact identities
[
oxed{z=-R_0,}
	ag{5}
]
[
oxed{
H_i:=X_{i+1}-X_i=R_{2i+1}-R_{2i},
}
	ag{6}
]
and, with
[
G_i:=Y_i-Y_{i-1},
]
[
oxed{
G_i=R_{2i-1}-R_{2i}.
}
	ag{7}
]
Thus the complete normalized score code is already determined by the genuine
witness word (R_0,dots,R_{2ell-1}): integrate the (H_i)'s and (G_i)'s
from the base (h_0=g_0=0), and use (5).

No surrogate residues or auxiliary roots are introduced.

## 2. The true missing corner and its cyclic derivative

For (ellge3), the off-cycle corner at the turn centered at (d_{2i}) is
[
t-X_{i+1}+Y_{i-1}
=d_{2i}-H_i-G_i.
	ag{8}
]
By full-ambient inducedness it is nonzero and absent from the complete original
difference support (V).

In the witness notation define
[
oxed{
eta_i:=R_{2i}-R_{2i-1}-R_{2i+1}.
}
	ag{9}
]
Equations (3), (6), (7) show that (eta_i) is exactly the score in (8), so
[
eta_i
e0,qquad eta_i
otin V.
	ag{10}
]

Now put
[
oxed{
delta_i:=eta_i-eta_{i+1}.
}
	ag{11}
]
A direct substitution gives the useful shore form
[
oxed{
delta_i=H_{i+1}-G_i.
}
	ag{12}
]
Most importantly, because (11) is a cyclic discrete derivative,
[
oxed{
sum_{i=0}^{ell-1}delta_i=0
}
	ag{13}
]
as an exact integer identity.

This is not a modular closure and not a new holonomy.  It is simply the exact
telescoping identity carried by the genuine missing-corner word.

## 3. One actual root roster, one center, and only (ell-1) derivatives determine the code

Fix the canonical actual (X)-root roster
[
(a_0,dots,a_{ell-1})in A^ell,
qquad X_i=P(a_i),
	ag{14}
]
chosen exactly as in the rooted-book trace note.  It determines every
[
H_i=P(a_{i+1})-P(a_i)
	ag{15}
]
and hence the full (h)-roster.

Suppose now that
[
delta_0,dots,delta_{ell-2}
	ag{16}
]
are prescribed.  Equation (13) forces the final value:
[
oxed{
delta_{ell-1}
=-sum_{i=0}^{ell-2}delta_i.
}
	ag{17}
]
Then (12) determines every (Y)-shore increment,
[
oxed{
G_i=H_{i+1}-delta_i.
}
	ag{18}
]
Since (sum_iH_i=0) and (sum_idelta_i=0), automatically
[
sum_iG_i=0.
	ag{19}
]
Starting from (g_0=0), the values (G_i=g_i-g_{i-1}) therefore reconstruct
the complete normalized (g)-roster.

Finally (z=d_0) is a genuine represented nonzero difference, so
[
zin V,qquad |V|le n^2.
	ag{20}
]
Once (z) is fixed, every cross mark is
[
c_{ij}=z-h_i+g_j,
	ag{21}
]
so the complete normalized necklace code is fixed.

Therefore the map
[
	ext{code}
longmapsto
igl(
a_0,dots,a_{ell-1};
z;
delta_0,dots,delta_{ell-2}
igr)
	ag{22}
]
is injective after the same canonical-lift convention already used on this
branch.  The original hard-(U) condition, endpoint privacy, represented
cycle edges, and all missing corners only delete choices from the right side.

## 4. Adaptive exact-menu theorem

The preceding injection does not require one global menu.

Let the first (ell-1) derivative entries be exposed in any fixed cyclic
order.  After the actual (X)-root roster, (z), and the preceding derivative
entries have been exposed, suppose the next exact integer (delta_i) belongs
to a genuinely supplied menu of size at most (K_i).  The menu may depend on
all previously exposed physical data.  No condition is needed for the final
derivative, because (17) fixes it.

Then
[
oxed{
mathcal I_{ell,mathrm{menus}}^{mathrm{priv}}(U)
ll_ell
n^{ell+2}
prod_{i=0}^{ell-2}K_i.
}
	ag{23}
]
All (M^{o(1)}) canonical-witness / divisor multiplicities may be restored,
giving
[
oxed{
mathcal I_{ell,mathrm{menus}}^{mathrm{priv}}(U)
ll
M^{o(1)}
n^{ell+2}
prod_{i=0}^{ell-2}K_i.
}
	ag{24}
]

This is prefix-measurable: the menus do not need to be known before the root
roster is read.  They do, however, have to be exact integer menus for the true
score derivative (11); a congruence class with unpaid lift width is not such a
menu.

## 5. Uniform-menu corollary and the corrected threshold

If every derivative lies in one exact set
[
mathcal Dsubsetmathbf Z,qquad |mathcal D|=K,
	ag{25}
]
then only a zero-sum (ell)-tuple is allowed.  Writing
[
Z_ell(mathcal D)
=
#{(delta_0,dots,delta_{ell-1})inmathcal D^ell:
delta_0+cdots+delta_{ell-1}=0},
	ag{26}
]
the sharper exact form is
[
oxed{
mathcal I_{ell,mathcal D}^{mathrm{priv}}(U)
ll
M^{o(1)}n^{ell+2}Z_ell(mathcal D).
}
	ag{27}
]
Trivially
[
Z_ell(mathcal D)le K^{ell-1},
	ag{28}
]
not (K^ell).  Hence
[
oxed{
mathcal I_{ell,mathcal D}^{mathrm{priv}}(U)
ll
M^{o(1)}K^{ell-1}n^{ell+2}.
}
	ag{29}
]

Put
[
d:=U/n.
	ag{30}
]
The requested true code budget is
[
M^{o(1)}n^3d^{2ell-2}.
	ag{31}
]
Comparing (29) with (31), the compressed derivative sector is paid whenever
[
K^{ell-1}
le
n^{1-ell}d^{2ell-2},
]
equivalently
[
oxed{
Kle d^2/n=U^2/n^3.
}
	ag{32}
]

The threshold (32) is independent of (ell).  At the top hard scale
(Uasymp n^2), every exact derivative support of size (O(n)) is therefore
already target-scale for every fixed long necklace length.

## 6. Stronger additive-energy formulation

Equation (27) is sometimes more useful than the support-size corollary.
A broad derivative set can still be paid if its exact zero-sum count is small.
For (ell=3), for example, only the genuine additive triples
[
delta_0+delta_1+delta_2=0
	ag{33}
]
matter.

Thus a super-budget long-necklace family must satisfy, on its actual
derivative support,
[
oxed{
Z_ell(mathcal D)
>
M^{-o(1)}n^{1-ell}d^{2ell-2}
}
	ag{34}
]
after the other already-paid sectors are removed.

This is a narrower successor than “the derivative is broad”: the surviving
broad derivative carrier must also be additively rich in exactly the cyclic
zero-sum pattern forced by the physical holes.

## 7. Relation to the current high-book residual

This compression is compatible with the rooted-book and two-book hollow-turn
reductions.

Each
[
delta_i=H_{i+1}-G_i
	ag{35}
]
is built from the two genuine shore secants that already satisfy the original
high-(R) / high-rooted-book constraints on the unresolved sector.  No
scalar weight is replaced.  The original hard scalar (t) and its
(R_tasymp U) selection remain untouched.

Accordingly the live long-necklace residual may now be taken to satisfy both:

1. the simultaneous high cyclic rooted-book products on the two actual root
   rosters; and
2. either exact derivative support larger than (U^2/n^3), or more generally
   an exact derivative zero-sum count exceeding the threshold in (34).

The next useful theorem should therefore attack an **additively rich,
two-shore high-book hollow derivative carrier**, not an arbitrary broad menu.

## 8. Scope and no-go warnings

- The derivative (delta_i) here is a **score-level hole derivative**.  It is
  not the C02 raw ordinary defect (h-h'); those coordinates must not be
  identified.
- The identity (sum_idelta_i=0) is a coboundary/telescoping fact.  It is
  used only to remove one menu choice, not as an independent spectral phase.
- The (n^2) price for (zin V) is deliberately retained.  No hidden
  ancestor-scalar summation or unproved small (z)-fibre is used.
- Missing corners remain missing in the full original difference support;
  no working-subgraph deletion is counted as a hole.
- The result does not pay the separate (ell=2) private rectangle branch.

**Successor.**  Combine the high-book product with the exact additive
richness forced by (34).  A useful next target is an inverse theorem saying
that a power-rich zero-sum family of
[
delta_i=H_{i+1}-G_i
]
with both (H)- and (G)-cycles high in the original scalar weights either
creates a paid short private rectangle / switched scalar clique, or lies on a
bounded-degree characteristic-zero carrier.
