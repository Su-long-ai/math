# C01 checkpoint — the broad critical absolute-shift menu contains a subpower-doubling core

**Status: PROVED structural strengthening of the broad-shift terminal inverse. Scalar eighth remains OPEN at synchronized exact-score / approximate-symmetry incidence.**

The current terminal CP73 inverse gives, for every exponent-relevant partner center-pair f, a critical shift set

  A_f subset G_q = F_q x F_q^*

of size K^{1-o(1)}. Every a in A_f supports K^{1-o(1)} left-port correspondences and K^{1-o(1)} right-port correspondences.

A separate C01 checkpoint applies asymmetric graph BSG to the left and right one-port label supports and produces K^{1-o(1)}-sized physical label subsets with subpower quotient doubling.

This checkpoint records the corresponding conclusion for the shift menu itself:

  boxed{
  every near-max partner f has a subset A_f^sharp subset A_f
  with |A_f^sharp|=K^{1-o(1)} and
  |A_f^sharp (A_f^sharp)^{-1}|=K^{1+o(1)}.
  }

Thus the terminal obstruction is not merely broad in the existential absolute shift. It contains a genuine physical approximate-symmetry set in the same group which acts on both one-port correspondence graphs.

---

## 1. Start from the dense restricted quotient graph

Use the left port; the right port is not needed for this extraction.

Let X_0 and X_f be the distinct physical one-port label supports for the anchor and partner. Point-fibre control gives

  |X_0|, |X_f| = K^{1-o(1)}.

Let Gamma_f be the bipartite graph of critical correspondence pairs

  (x,y) in X_0 x X_f

whose quotient

  x y^{-1}

lies in the critical shift set A_f.

The broad-shift theorem gives

  |E(Gamma_f)| = K^{2-o(1)},

while

  |A_f| = K^{1+o(1)}.

So Gamma_f is exactly the dense restricted-difference configuration to which the graph/asymmetric Balog--Szemeredi--Gowers theorem applies.

---

## 2. Use the edge-retaining graph BSG form

Write all subpower losses as one parameter

  L = K^{o(1)}.

The standard edge-retaining form of asymmetric graph BSG gives subsets

  X_0' subset X_0,
  X_f' subset X_f

and a retained subgraph

  Gamma_f' subset Gamma_f cap (X_0' x X_f')

such that

  |X_0'|, |X_f'| >= K/L^C,

  |E(Gamma_f')| >= K^2/L^C,

and

  |X_0' (X_f')^{-1}| <= L^C K

for one absolute BSG exponent C.

This is the same graph-BSG input already used for the physical low-doubling port-label inverse; the only extra bookkeeping here is to retain the graph edges rather than forgetting their quotient colours.

---

## 3. The retained graph uses near-linearly many critical shifts

Let

  A_f^sharp

be the set of quotient labels x y^{-1} used by edges of Gamma_f'.

Because Gamma_f' is a subgraph of the original critical graph,

  A_f^sharp subset A_f.

For one fixed shift a and one left label x, the right label is uniquely determined group-theoretically by

  y = a^{-1} x.

Hence one shift can support at most

  |X_0'| <= K^{1+o(1)}

unweighted label edges.

Therefore

  |A_f^sharp|
  >= |E(Gamma_f')| / |X_0'|
  >= K/L^{O(1)}
  = K^{1-o(1)}.

Thus the BSG core still uses an exponent-full menu of genuinely critical absolute shifts.

---

## 4. The ambient quotient set has subpower doubling

Put

  Q_f = X_0' (X_f')^{-1}.

We already have

  |Q_f| <= L^{O(1)} K,

while both endpoint sets have size at least K/L^{O(1)}.

Standard Ruzsa calculus / Plunnecke inequalities in an abelian group then give

  |Q_f Q_f^{-1}| <= L^{O(1)} K.

For completeness, the small mixed quotient implies

  |X_0'(X_0')^{-1}|, |X_f'(X_f')^{-1}| <= L^{O(1)}K

by Ruzsa's triangle inequality; iterating the usual Ruzsa/Plunnecke bounds on bounded sums and differences gives the displayed estimate for

  X_0'(X_f')^{-1} X_f'(X_0')^{-1}.

Since

  A_f^sharp subset Q_f,

we obtain

  |A_f^sharp (A_f^sharp)^{-1}|
  <= |Q_f Q_f^{-1}|
  <= L^{O(1)} K.

Together with |A_f^sharp|>=K/L^{O(1)}, this is exactly subpower quotient doubling:

  boxed{
  |A_f^sharp (A_f^sharp)^{-1}|
  <= K^{o(1)} |A_f^sharp|.
  }

---

## 5. The same approximate-symmetry set is physically meaningful

The elements of A_f^sharp are not auxiliary Freiman colours. Every one is an actual physical group shift in

  G_q = F_q x F_q^*

which is realized by a critical anchor/partner one-port correspondence.

Moreover the original CP73 identity uses the same shift a on the left port and a^{-1} on the right port.

So after replacing A_f by A_f^sharp, the terminal family still has a near-linear menu of physical shifts which act simultaneously on the two companion port systems.

The right-port low-doubling theorem can be retained independently; no second shift set is introduced.

---

## 6. Repeated exact-translation branch

On the repeated-T_* substar, the exact translation, native shift, CRT wrap and lift jump are already fixed.

The BSG extraction above is internal to one surviving partner and costs only K^{o(1)}.

Therefore each of the K^{1-eta-o(1)} repeated-T_* partners contains a physical shift core

  A_f^sharp

of size K^{1-o(1)} and subpower quotient doubling.

Together with the uniform exact-score indexing theorem, the clean terminal object is now:

  - near-linearly many distinct exact base scores S;
  - subpower physical multiplicity per S;
  - for every partner, a near-linear subpower-doubling critical shift core in G_q;
  - the same synchronized fixed-h, fixed-p-row CRT strip.

---

## 7. What remains

This checkpoint does not classify approximate subgroups of G_q, and generic approximate-group classification alone would not be enough: the subgroup sharpness model is a real abstract extremizer.

The next theorem must exploit the physical pullback to exact scores/lifts.

A valid target is now especially sharp:

  prove that a synchronized strip cannot realize a near-linear exact-score family together with a near-linear physical approximate-symmetry set A_f^sharp, unless the corresponding (score, shift) incidences lie on one bounded-degree characteristic-zero carrier.

Once such an exact curve is extracted, the existing cross-prime threshold theorem or the uniform Bombieri--Pila payment closes its occupancy.

No global STATUS.md or HANDOFF.md edit is made.