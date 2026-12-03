# C4 / ℓ=2: genuine Cayley-Ceva is a triangle trace of one exact-score Kummer operator

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED exact character/trace reduction and a conditional closure theorem. The remaining unproved input is one square-root operator estimate on a type-correct exact-score triangle kernel.

Continue from `c4-l2-critical-point-cayley-ceva.md` and
`c4-l2-tangent-slope-collision-fifth-scale.md`.

After the zero-bracket lanes are paid, the tangent-critical branch has six nonzero Cayley differences and satisfies
[
rac{(Z_{12}-Z_{02})(Z_{13}-Z_{01})(Z_{23}-Z_{03})}
     {(Z_{12}-Z_{01})(Z_{13}-Z_{03})(Z_{23}-Z_{02})}
=1.
	ag{1}
]

The main point here is that (1) does not require a six-variable character expansion.  The three companion edges can be summed first.  For each nonprincipal character, the resulting weighted (K_4) count is **exactly the trace of the cube of one Hermitian operator** on actual ordered root pairs.

The operator retains the exact characteristic-zero score equation
[
d_g=d_f-d_e.
]
Only the Cayley-Ceva equality is measured modulo a prime.

At a measuring prime (pasymp n), a square-root bound
[
|K_chi|_{2	o2}ll M^{o(1)}n
]
would close the entire genuine tangent-Ceva lane at fifth scale.

---

## 1. Actual edge-state space

Assume first (kappa
e0) and work at a prime (p) for which the fixed critical-point quadratic extension splits.  Let
[
c^2equiv-3/kappapmod p
]
and, away from the finitely many Cayley poles,
[
z(x)=rac{1+cx}{1-cx},
qquad
Z(x,y)=z(x)z(y)inmathbf F_p^	imes.
	ag{2}
]

Let (mathscr E) be the set of actual ordered root pairs
[
e=(x_e,y_e)in A^2
]
with nonzero **integer**
[
d_e=P(y_e)-P(x_e).
	ag{3}
]
Keep distinct physical root pairs as distinct states even if they have the same residue modulo (p).

Write
[
Z_e=Z(x_e,y_e)pmod p.
]

Reversal
[
e^*=(y_e,x_e)
]
satisfies
[
d_{e^*}=-d_e,
qquad
Z_{e^*}=Z_e.
	ag{4}
]

For a fixed nonzero integer score, the exact cubic chord divisor theorem gives
[
#{einmathscr E:d_e=d}le M^{o(1)}.
	ag{5}
]

The pure-cube case uses the reciprocal additive label from the preceding note.  The operator formulation below is written for the nonzero-(kappa) Cayley chart; the same trace architecture applies after replacing (Z) by the corresponding projective reciprocal label.

---

## 2. Exact-score companion completion

For two star states
[
e,finmathscr E
]
define their actual companion set
[
Gamma(e,f)
=
{ginmathscr E:
d_g=d_f-d_e}.
	ag{6}
]

This is an **integer equality**, not a congruence.

By (5),
[
|Gamma(e,f)|le M^{o(1)}.
	ag{7}
]

If (e,f) are the selected physical edges (01,02), then a state
[
ginGamma(e,f)
]
is exactly an allowed selected root pair on physical edge (12), up to the fixed orientation.

Thus the three companion rows in a physical (K_4) are obtained from the three star-edge pairs by (6).

---

## 3. The Kummer triangle kernel

Let (chi) be a multiplicative character of (mathbf F_p^	imes), extended by zero at zero.

Define
[
oxed{
K_chi(e,f)
=
sum_{ginGamma(e,f)}
chi!left(
rac{Z_g-Z_f}{Z_g-Z_e}
ight).
}
	ag{8}
]

The zero extension automatically deletes a modular tangent-label collision in either denominator/numerator.  On the exact all-brackets-nonzero branch these modular collisions are handled by the measuring-prime cleanliness cut below.

Each entry satisfies
[
|K_chi(e,f)|le M^{o(1)}.
	ag{9}
]

Since
[
|mathscr E|le n^2,
]
the Hilbert--Schmidt norm has the unconditional bound
[
oxed{
|K_chi|_{HS}^2
le M^{o(1)}n^4.
}
	ag{10}
]

---

## 4. (K_chi) is Hermitian

Take (ginGamma(e,f)).  Then
[
g^*inGamma(f,e)
]
by (4), and
[
Z_{g^*}=Z_g.
]

Therefore
[
chi!left(
rac{Z_{g^*}-Z_e}{Z_{g^*}-Z_f}
ight)
=
overline{
chi!left(
rac{Z_g-Z_f}{Z_g-Z_e}
ight)
}.
]
Reversal is a bijection of the companion sets, so
[
oxed{
K_chi(f,e)=overline{K_chi(e,f)}.
}
	ag{11}
]

Hence (K_chi) is Hermitian for every character.

This is not a formal symmetry of an ambient score graph; it uses the true reversed root pair and the exact integer score sign.

---

## 5. The character-weighted physical (K_4) count is (operatorname{tr}K_chi^3)

Take three star states
[
e_{01},e_{02},e_{03}inmathscr E.
]

Expanding
[
K_chi(e_{01},e_{02})
K_chi(e_{02},e_{03})
K_chi(e_{03},e_{01})
]
chooses:

- (e_{12}) with
  [
  d_{12}=d_{02}-d_{01};
  ]
- (e_{23}) with
  [
  d_{23}=d_{03}-d_{02};
  ]
- a state of score
  [
  d_{01}-d_{03},
  ]
  which by reversal is the physical edge (13) with score
  [
  d_{13}=d_{03}-d_{01}.
  ]

The product of the three character weights is
[
chi!left(
rac{Z_{12}-Z_{02}}{Z_{12}-Z_{01}}
ight)
chi!left(
rac{Z_{23}-Z_{03}}{Z_{23}-Z_{02}}
ight)
chi!left(
rac{Z_{13}-Z_{01}}{Z_{13}-Z_{03}}
ight).
	ag{12}
]

This is exactly (chi(mathcal R)), where
[
mathcal R
=
rac{(Z_{12}-Z_{02})(Z_{13}-Z_{01})(Z_{23}-Z_{03})}
     {(Z_{12}-Z_{01})(Z_{13}-Z_{03})(Z_{23}-Z_{02})}.
	ag{13}
]

Therefore
[
oxed{
operatorname{tr}(K_chi^3)
=
sum_{substack{	ext{actual ordered six-edge}\
                 	ext{score-gradient }K_4	ext{ states}}}
chi(mathcal R),
}
	ag{14}
]
with the zero-extension convention on modular collisions.

Root distinctness, hereditary privacy, hollowness, high switched levels and the six broad rooted books may all be imposed as extra masks on the left-hand physical family.  For the conditional upper below it is enough to count the larger unmasked family after separately deleting modular collision objects.

Equation (14) is the exact type-correct triangle trace promised above.

---

## 6. Character orthogonality detects the mod-(p) Ceva relation

On states for which all six differences in (13) are nonzero modulo (p),
[
1_{mathcal R=1}
=
rac1{p-1}
sum_{chimod p}chi(mathcal R).
	ag{15}
]

Combining (14)--(15),
[
oxed{
N_{m Ceva}(p)
=
rac1{p-1}
sum_{chimod p}
operatorname{tr}(K_chi^3),
}
	ag{16}
]
for the full exact-score-gradient family with modularly clean Cayley differences.

Every exact characteristic-zero Ceva state which is modularly clean at (p) is counted by the left side.

---

## 7. The principal character is already fifth-scale at (pgtrsim n)

For the principal character, discard the modular noncollision mask as an upper.

Choose the three star ordered root pairs freely:
[
O(n^6)
]
choices.

Each of the three companion exact score rows has only
[
M^{o(1)}
]
actual root-pair lifts by (5).  Hence
[
operatorname{tr}(K_1^3)
le
M^{o(1)}n^6.
	ag{17}
]

After the normalization in (16),
[
rac{operatorname{tr}(K_1^3)}{p-1}
le
M^{o(1)}rac{n^6}{p}.
	ag{18}
]

Thus any measuring prime
[
pasymp n
	ag{19}
]
already puts the principal contribution at
[
M^{o(1)}n^5.
]

No equidistribution statement is needed for the principal mode.

---

## 8. One square-root operator theorem closes every nonprincipal character

For Hermitian (K_chi),
[
|operatorname{tr}(K_chi^3)|
le
|K_chi|_{2	o2},
|K_chi|_{HS}^2.
	ag{20}
]

Using (10), the single estimate
[
oxed{
|K_chi|_{2	o2}
le
M^{o(1)}n
qquad(chi
e1)
}
	ag{21}
]
would give
[
|operatorname{tr}(K_chi^3)|
le
M^{o(1)}n^5
	ag{22}
]
uniformly for every nonprincipal character.

Averaging (22) over the (p-2) nonprincipal characters in (16) does not enlarge the bound.

Together with (18),
[
oxed{
N_{m Ceva}(p)
le
M^{o(1)}n^5.
}
	ag{23}
]

Therefore (21) is a complete local terminal for the genuine tangent-Ceva branch.

The desired norm is the square root of the state-space cardinality:
[
|mathscr E|asymp n^2.
]
So (21) is a genuine square-root operator statement, not an artificially stronger target.

---

## 9. A root-scale split measuring prime can be selected without an answer-selected-prime error

The character detector does not need the exact score coordinates to be injective modulo (p).  Equation (6) remains an integer equality throughout.

The prime is used only to measure the nonzero characteristic-zero Cayley differences in (13).

Fix the current exact C4 family after the zero-bracket lanes are deleted.  For one relevant adjacent comparison, the cleared tangent determinant
[
D_{e,f}
]
is a nonzero integer of polynomial height in (M).  It has only
[
O(log M)
]
distinct prime divisors.

Take the fixed dyadic bank of primes
[
pasymp n
]
which split the quadratic critical-point field and avoid the finitely many coefficient primes.  Since (n) is a fixed positive power of (M) on the current hard regime, the prime number theorem in the fixed quadratic splitting class gives
[
gg n/log n
]
such primes.

For one exact C4 state, at most
[
O(log M)
]
bank primes can kill any one of the six already-nonzero tangent differences.  Summing over the six comparisons and averaging over the bank, there exists one split measuring prime for which the modular-collision portion is
[
O!left(rac{log^2 M}{n}ight)
]
of the family, up to fixed constants.

Thus a power-large genuine Ceva family has a common
[
pasymp n
]
on which a (1-o(1)) share is modularly clean.

This is a **global family-level prime selection**, made before character orthogonality.  It is not a target-dependent prime forecast and does not enter the five-root supplier ledger.

---

## 10. What (21) is really asking

The kernel (8) keeps three pieces simultaneously:

1. the exact integer score transport
   [
   d_g=d_f-d_e;
   ]
2. the actual critical-point pair labels
   [
   Z_r=z(x_r)z(y_r);
   ]
3. the nonseparable Kummer cross-ratio
   [
   chi!left(rac{Z_g-Z_f}{Z_g-Z_e}ight).
   ]

If one drops the exact score condition, the kernel becomes an ambient Paley/Kummer transform with large multiplicity in the pair-product label.  If one replaces the Kummer ratio by a plain Mellin character of (Z_g), the character is vertex-separable because (Z_g=z(x_g)z(y_g)).

So neither simplification proves (21).

The new P0 is specifically a **mixed exact-score / critical-point-Kummer square-root theorem**.

It is the positive-C4 analogue of the mixed additive--Mellin operators already successful on the signed branch, but it lives on true chord states and its score transport is exact rather than a Fourier surrogate.

---

## 11. Diagnostic finite experiments

Small exact finite-field experiments on intervals, random subsets, symmetric sets, squares and geometric sets show
[
|K_chi|_{2	o2}
asymp sqrt{|mathscr E|}
]
for all sampled nonprincipal character orders.

On generic small sets the dominant norm is often exactly the unavoidable shared-root triangle scale (O(n)).  These experiments are **not** a proof and are not used in (16)--(23).

They are useful only diagnostically: no growing finite example found so far violates the square-root target (21).

A rigorous proof must still treat the six-distinct/high-hollow sector rather than infer cancellation from these samples.

---

## 12. Updated tangent-Ceva frontier

The tangent-critical branch is now:

- vertex-local tangent collision: **PAID**, (M^{o(1)}n^5);
- genuine all-nonzero Ceva:
  - exact character detector: **PROVED**;
  - triangle trace identity: **PROVED**;
  - principal mode at (pasymp n): **PAID**;
  - modular collision bank: **PAID by averaging**;
  - nonprincipal square-root bound (21): **OPEN**.

The separate (3	imes3) switch-coordinate critical branch remains open.

Thus proving (21), or producing a real cubic counterexample to it, is now the highest-value tangent-Ceva task.

**Main scalar theorem remains OPEN.**
