# C01 checkpoint — simultaneous nonexpansion of exact CRT lifts and physical critical shifts on one correspondence graph

**Status: PROVED synchronized graph-BSG refinement of the score/label structured branch. Scalar eighth remains OPEN at algebraic classification of the resulting doubly-nonexpanding physical graph.**

Two recent inverses are currently separate:

1. broad critical absolute shifts contain a K^{1-o(1)} subpower-doubling physical core A_f^sharp in G_q;
2. near-max exact-score energy yields a low-doubling exact score set, hence by C02 a low-doubling canonical CRT lift graph.

This checkpoint shows that on the non-broad-exact-translation branch these two structures can be realized on the SAME physical correspondence edges.

Thus the terminal structured object is not merely two unrelated low-doubling sets. It is one dense physical bipartite correspondence graph whose:

- endpoint exact scores / canonical CRT lift states have small mutual difference set;
- edge colours are genuine critical shifts lying in one low-doubling subset of G_q;
- near-quadratic edge count is preserved up to the chosen fixed epsilon loss.

---

## 1. Start with the low-doubling critical shift core

Fix one near-max partner center-pair f and the left CP73 correspondence.

From `c01-critical-shift-low-doubling-core.md`, choose

  A^sharp subset G_q

with

  |A^sharp| >= K/L,
  |A^sharp (A^sharp)^{-1}| <= L K,

where L=K^{o(1)}.

Every a in A^sharp is genuinely critical and has a physical correspondence graph Gamma_a with

  E_a := |E(Gamma_a)| >= K/L.

Different a have disjoint edge sets.

---

## 2. If many shifts are exact-U broad, use the broad-incidence branch

Fix a small constant epsilon>0.

For every a decompose Gamma_a by literal exact outer score translation

  U=S(s')-S(s)

and let

  R_a = E_a^2 / sum_U m_a(U)^2.

If K^{1-o(1)} elements of A^sharp satisfy

  R_a >= K^epsilon,

we are already in the simultaneous broad exact-translation branch of

  `c01-broad-shift-exact-translation-energy-dichotomy.md`.

So suppose not.

After discarding at most a subdominant shift family, retain

  A_conc subset A^sharp,
  |A_conc| >= K/L^{O(1)},

such that

  R_a < K^epsilon

for every a in A_conc.

---

## 3. Choose one popular exact translation for every retained shift

For a in A_conc,

  sum_U m_a(U)=E_a

and

  sum_U m_a(U)^2 > E_a^2/K^epsilon.

Hence

  max_U m_a(U)
  >= [sum_U m_a(U)^2]/E_a
  > E_a/K^epsilon
  >= K^{1-epsilon}/L.

Choose one such popular translation U_a and retain the corresponding edge set

  Gamma_a^pop.

Then

  |E(Gamma_a^pop)| >= K^{1-epsilon}/L.

Let

  Gamma_pop = union_{a in A_conc} Gamma_a^pop.

Because different shift colours are edge-disjoint,

  boxed{
  |E(Gamma_pop)|
  >= K^{2-epsilon}/L^{O(1)}.
  }

---

## 4. The exact-difference menu of Gamma_pop has only K^{1+o(1)} values

Every edge of Gamma_a^pop has exact score difference U_a.

Therefore the restricted exact-difference set of Gamma_pop is contained in

  U_pop={U_a:a in A_conc}.

and

  |U_pop| <= |A_conc| <= K.

So Gamma_pop is a graph on two copies of the K-point exact strip score set with

  K^{2-epsilon-o(1)}

edges but only at most K restricted differences.

This is exactly the graph/asymmetric BSG regime.

---

## 5. Graph BSG gives exact-score subsets with small mutual difference while retaining edges

Apply the edge-retaining graph BSG theorem to Gamma_pop in the additive group of exact integer scores.

There exist score subsets

  S_L, S_R subset S_strip

and a retained graph

  Gamma_* subset Gamma_pop cap (S_L x S_R)

such that

  |S_L|,|S_R| >= K^{1-O(epsilon)-o(1)},

  |S_R-S_L| <= K^{1+O(epsilon)+o(1)},

and

  |E(Gamma_*)| >= K^{2-O(epsilon)-o(1)}.

Thus exact-score nonexpansion and the physical correspondence graph now live on the SAME witnesses.

By Ruzsa triangle, one may pass to a K^{1-O(epsilon)} subset on either shore with self-doubling K^{O(epsilon)+o(1)} if a one-set formulation is desired.

---

## 6. The retained edge colours remain a large subset of the SAME low-doubling shift core

Every edge of Gamma_* still carries its original critical shift colour

  a in A_conc subset A^sharp.

One fixed shift colour has at most K physical correspondence edges, simply because for each left strip record there is at most one right label value at a fixed quotient after bounded physical multiplicity; the existing all-boundary fibre theorem absorbs the subpower multiplicity.

Hence the K^{2-O(epsilon)-o(1)} retained edges use at least

  K^{1-O(epsilon)-o(1)}

distinct critical shift colours.

Let A_* be that colour set.

Then

  A_* subset A^sharp

and therefore

  |A_* A_*^{-1}|
  <= |A^sharp (A^sharp)^{-1}|
  <= K^{1+o(1)}.

Relative to

  |A_*| >= K^{1-O(epsilon)-o(1)},

this is a K^{O(epsilon)+o(1)} doubling bound.

In the no-fixed-power-loss terminal regime epsilon may be taken arbitrarily small, recovering an exponent-full subpower-doubling physical shift core on the retained score graph.

---

## 7. Transfer the SAME score core to canonical CRT lift states

C02 `c02-score-doubling-to-crt-lift-graph.md` writes every exact strip score canonically as

  S_C = rho_C + Q L_C,
  Q=pq,

and defines the injective lift state

  Gamma_C=(rho_C,L_C).

The map from lift-state sums/differences to exact score sums/differences is at most two-to-one.

Therefore the mutual score-difference bound from Section 5 transfers directly:

  boxed{
  |Gamma_R-Gamma_L|
  <= 2 |S_R-S_L|
  <= K^{1+O(epsilon)+o(1)}.
  }

The retained physical graph Gamma_* is unchanged: only the vertex labels have been enriched from exact scores S to their canonical CRT lift states (rho,L).

So Gamma_* is simultaneously:

- dense: K^{2-O(epsilon)-o(1)} physical edges;
- CRT-lift nonexpanding on its two shores;
- coloured by K^{1-O(epsilon)-o(1)} genuine critical shifts;
- with those shift colours lying in one low-doubling subset of G_q.

---

## 8. This is the exact simultaneous structured carrier

The structured branch of the current P0 can therefore be stated without separate existential subsets:

  boxed{
  there is one physical correspondence graph Gamma_*
  on the synchronized exact-h strip
  with near-quadratic edge density,
  small CRT-lift difference set,
  and small physical-shift quotient set.
  }

Every edge still satisfies the genuine translated one-port equation

  F_{e0}(d_C)=a F_f(d_C'),

with its actual colour a in A_*.

Thus the remaining problem is a joint algebraic relation between

  ((rho,L),(rho',L'),a)

on a dense graph, not a synchronization problem between independently chosen BSG cores.

---

## 9. Exact successor

The next carrier-extraction theorem may now work on Gamma_* directly.

Natural targets are:

1. prove that the bounded-degree physical relation between the two endpoint root records and colour a maps Gamma_* into O(K^{o(1)}) characteristic-zero bounded-degree carriers, forcing one rich carrier;
2. prove an expansion theorem: a bounded-degree physical one-port correspondence cannot have simultaneously a K^{1+o(1)} CRT-lift difference set and K^{1+o(1)} shift quotient set on K^{2-o(1)} physical edges unless it is one of an explicit algebraic group/symmetry families;
3. construct a genuine synchronized physical countermodel realizing this doubly-nonexpanding graph, which would refute the strip-expansion route.

Any rich exact bounded-degree curve obtained from this graph is already paid by the integrated cross-prime / Bombieri--Pila tools.

No new spectral coordinate is introduced.

No global STATUS.md or HANDOFF.md edit is made.