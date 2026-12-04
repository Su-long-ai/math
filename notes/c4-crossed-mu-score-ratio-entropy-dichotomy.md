# Short-C4 entropy dichotomy through the crossed source-μ product coordinate

**Branch:** `research/global-secant-code-pricing`  
**Status:** proved bounded atom for the one-dimensional crossed source-(mu)
product coordinate on the genuine bank-first hollow-(C_4) carrier. This
does not close the remaining broad-support branch; it isolates it as a
near-full finite-field entropy problem.

Work on the unchanged bank-first short-(C_4) carrier:

- exact original switch (t_0
e0);
- one genuine native prime (pasymp n, pmid t_0);
- all twelve roots in one globally signed root/score-injective set (A_p);
- matching-0 source roots (a_0,a_1,a_2,a_3);
- exact source connector score
  [
  h=P(a_1)-P(a_0)
e0.
  ]

Let
[
M_1=
mu((a_0,a_2),(a_1,a_3)),
qquad
M_2=
mu((a_0,a_3),(a_1,a_2))
]
be the two crossed source-side symmetric B09 coordinates in
(mathbf F_p).

Put
[
oxed{
Delta_mu:=M_1^2-M_2^2inmathbf F_p.
}
	ag{1}
]

The exact crossed-(mu) identity gives, after reduction modulo the native
prime,
[
oxed{
Delta_mu
=
-4,rac{P(a_3)-P(a_2)}{h}
pmod p.
}
	ag{2}
]
The denominator (h) is a unit by the bank-first score-injectivity theorem.

Throughout (L=M^{o(1)}).

## 1. Fixed ((t_0,h,Delta_mu)) has only (Ln) physical C4 lifts

Fix (t_0,p,h,Delta_mu).

First, the exact binary cubic-difference receiver gives only (L) actual
ordered source connectors
[
c_{01}=(a_0,a_1)
]
with
[
P(a_1)-P(a_0)=h.
	ag{3}
]

For each such (c_{01}), equation (2) fixes the residue
[
P(a_3)-P(a_2)
equiv
-rac h4,Delta_mu
pmod p.
	ag{4}
]

Choose (a_2in A_p). There are at most (n) choices. Equation (4) then
fixes (P(a_3)mod p). Global score injectivity of (A_p) leaves only
(O(1)) actual possibilities for (a_3).

Hence
[
#{(a_2,a_3)	ext{ compatible with }h,Delta_mu}
le O(n).
	ag{5}
]

Once the complete matching-0 source quartet
[
(a_0,a_1,a_2,a_3)
]
and the exact switch (t_0) are fixed, the existing exact hollow-C4
incidence identities determine the remaining physical edge scores, and
each nonzero exact score has only divisor-many true chord lifts.

Therefore
[
oxed{
(t_0,p,h,Delta_mu)
Longrightarrow
Ln	ext{ complete twelve-root hollow }C_4	ext{ states}.
}
	ag{6}
]

This is weaker per atom than the two-coordinate receiver
[
(t_0,p,h,M_1,M_2)Longrightarrow L,
]
but it uses only one finite-field coordinate.

## 2. One-dimensional support/entropy bound

For fixed ((p,t_0,h)), let
[
m_h(delta)
=
#{C:Delta_mu(C)=delta}
]
inside any retained clean hollow-C4 subfamily.

Equation (6) gives
[
oxed{
m_h(delta)le Ln
}
	ag{7}
]
for every (deltainmathbf F_p).

If
[
N_h=sum_delta m_h(delta),
qquad
R_h=|{delta:m_h(delta)>0}|,
]
then
[
oxed{
N_hle LnR_h
}
	ag{8}
]
and therefore
[
oxed{
R_hge rac{N_h}{Ln}.
}
	ag{9}
]

The collision energy satisfies
[
oxed{
sum_delta m_h(delta)^2
le
Ln,N_h.
}
	ag{10}
]
Thus the effective Rényi-2 support of (Delta_mu) is at least
(N_h/(Ln)).

Since (pasymp n), a family with (N_h) close to its maximal
(Ln^2) size must occupy (p^{1-o(1)}) values of the genuine
crossed-(mu) product coordinate.

## 3. Joint exact-(h) / finite-field-(Delta_mu) ledger

Let (mathcal H) be the exact connector-score support and put
[
H=|mathcal H|.
]
If every (h) uses at most (R) values of (Delta_mu), then by (8)
[
oxed{
|mathscr C|
le
LnHR.
}
	ag{11}
]

The lawful short-C4 target scale on a hard roster of size (U) is
[
LnU^2.
]
Therefore the entire branch is paid whenever
[
oxed{
HRle U^2
}
	ag{12}
]
up to subpower factors.

This sharpens the previous deterministic finite-field ledger
[
|mathscr C|le LHp^2
]
in every regime where the one-dimensional (Delta_mu) support is
substantially below (p).


## 4. Guardrail: (h) is an edge/C4 label, not a transition-vertex label

There is no additional bound (Hle U) available from the corrected
transition-graph formulation.

The lawful short-C4 graph has complete fixed-(t_0) transitions as
vertices.  One opposite transition pair
[
(E_{02},E_{13})
]
determines the full hollow state up to (L), and only **after both
transitions are known** does one recover
[
h=P(a_1)-P(a_0)
]
from the four matching-0 source roots carried jointly by that pair.

A single transition (E_{02}) contains (a_0,a_2), not the missing
(a_1), so it does not determine (h). Thus (h) is naturally an
edge-level label on the corrected transition graph.

Consequently one must not replace the physical bound (Hle n^2), or a
more refined edge-support estimate proved separately, by the unsupported
vertex bound (Hle U). Such a replacement would falsely close the whole
hard range (Ugg n).

This is exactly why the residual in (12) is a **joint edge entropy**
problem for ((h,Delta_mu)).


## 5. Exact residual

A short-C4 population which defeats (12) must be simultaneously broad in

1. the exact physical connector score (h), and
2. the genuine finite-field ratio/product coordinate
   [
   Delta_mu
   =
   -4,rac{d_{23}}h.
   ]

In particular, after the previously paid small-(H) sector, a power-rich
residual must have large multiplicative score-ratio entropy.

This is the short-branch analogue of the long spectral obstruction where
the genuine B09 closed-word holonomy has near-full support in
(mathbf F_p^	imes).

The analogy is structural but not an identification: (Delta_mu) is not
the long closed-word holonomy, and a quadratic character of
(d_{23}/h) is largely a chord-score gauge. No signed lower is claimed.

## 6. Why this does not yet close

At worst
[
Hasymp n^2,qquad
Rasymp pasymp n,
]
and (11) permits (Ln^4) states. For (U<n^{3/2}), this can exceed the
target (LnU^2).

Moreover an arbitrary score set can have nearly all pairwise score
differences represented, so broad (h) and broad (d_{23}/h) are not
excluded by local cubic lifting alone.

Thus the next theorem must pay the **near-full ratio-entropy branch** using
additional physical structure, rather than another finite-fibre decoder.

Natural exits are:

- a multiplicative product-energy theorem for the physical source-score
  pairs;
- a same-carrier relation with the literal B09 closed-word holonomy;
- or a characteristic-zero/grid selector forcing repeated exact
  ((h,d_{23})) data.

**Main scalar eighth remains OPEN.**
