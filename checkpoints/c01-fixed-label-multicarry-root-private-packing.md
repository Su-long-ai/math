# C01 checkpoint — fixed-label multi-carry fan contains a root-private carry packing

**Status: PROVED deterministic packing refinement. Scalar eighth remains OPEN at arithmetic classification of the packed carries.**

The current broad-carry inverse gives one synchronized CRT strip of K root-private book leaves, one native q-shift tau_*, one genuine physical word label (H_*, nu_*), and a family F_* of K^{1-o(1)} center edges. Every edge e in F_* carries at least K^{1-o(1)} actual common-boundary outer words in that same physical label cell. The selected center edges use at least K^{eta/2-o(1)} distinct literal exact differences D.

This checkpoint shows that the distinct-carry conclusion can be made globally root-private at the word level.

Fix any eta > 0 from the broad-carry branch. There is a subfamily of

  M >= K^{eta/2-o(1)}

distinct exact carries D_1,...,D_M and, for every D_i, one actual four-record common-boundary word

  W_i = (r_i, r_i'; s_i, u_i)

such that:

1. the center pair (r_i,r_i') has exact difference D_i;
2. every W_i has the same native shift tau_* and the same physical relative word label (H_*,nu_*);
3. all 4M underlying book records are pairwise distinct;
4. therefore, because the synchronized CRT book is globally root-private, the physical roots used by different W_i are pairwise disjoint;
5. no carry Fourier variable, new character, or new projector is introduced.

Thus the hard broad-carry branch contains a polynomial family of pairwise root-disjoint physical witnesses with a common already-legal word label and pairwise distinct literal carries.

---

## 1. Choose one center edge per exact carry

From the fixed-label multi-carry theorem, the family F_* contains K^{1-o(1)} center edges and represents at least

  M0 >= K^{eta/2-o(1)}

distinct exact differences D.

Choose one center edge for every represented D. The fixed-tau relation is a partial translation graph C -> C+tau_* on the book's distinct q-score residues. On the underlying one-copy vertex set every book record has degree at most two in this graph: at most one outgoing edge and at most one incoming edge.

Therefore a greedy matching loses at most a factor three. We obtain

  M >= M0/3 = K^{eta/2-o(1)}

chosen center edges e_i=(r_i,r_i') with pairwise disjoint center records and still pairwise distinct exact carries D_i.

Since the effective carry support is at most the number of matching edges, eta <= 1+o(1). Hence

  M <= K^{1/2+o(1)}.

This square-root upper scale is exactly what makes the next greedy outer-word selection lossless at exponent level.

---

## 2. The fixed-label outer-word graph has subpower degree

For a chosen center edge e, let G_e be the bipartite graph whose left and right vertices are outer book records s and u, and whose edges are the actual common-boundary words in the fixed cell

  (H_*,nu_*).

The previous checkpoint gives

  |E(G_e)| >= K^{1-o(1)}.

The all-boundary one-port companion theorem also gives a two-sided subpower degree bound.

Indeed, after fixing e and one left outer record s, its left one-port relative label is fixed. The prescribed full label (H_*,nu_*) uniquely prescribes the required right one-port relative label. Across all physical boundaries there are only M^{o(1)} compatible right outer records u. Reversing left and right gives the same bound.

Hence

  Delta(G_e) <= M^{o(1)} = K^{o(1)}.

This is exactly the degree input already used to prove the one-cell cap; no new local fibre theorem is needed here.

---

## 3. Greedy choice of globally disjoint outer words

Process the M chosen center edges one by one.

Before processing e_i, forbid:

- all 2M center records appearing in the chosen center matching;
- the two outer records already selected for each earlier word W_j.

At stage i the forbidden set therefore has size at most

  2M + 2(i-1) <= 4M <= K^{1/2+o(1)}.

Each forbidden outer record deletes at most K^{o(1)} edges from G_{e_i}. Thus all forbidden records together delete at most

  K^{1/2+o(1)}

candidate fixed-label words.

But

  |E(G_{e_i})| >= K^{1-o(1)}.

For sufficiently large K the latter is larger by a fixed positive power. Therefore at least one admissible edge (s_i,u_i) remains.

Choose it and continue.

The resulting outer records are pairwise distinct and avoid every chosen center record.

---

## 4. Root privacy

Every synchronized CRT strip used in the heavy-book inverse is globally root-private: distinct book records have disjoint physical roots.

Section 3 makes all underlying records

  r_i, r_i', s_i, u_i

distinct over all i.

Consequently the corresponding physical common-boundary words W_i are pairwise root-disjoint across different carries. In particular no later argument has to pay repeated-root, shared-boundary-root, or record-reuse losses between the selected carry witnesses.

Inside each W_i the already-proved clean common-boundary construction supplies the intended four-edge physical word.

---

## 5. Final packed branch

The broad-carry branch may therefore be strengthened to the following exact alternative.

If critical word collision has no fixed-power saving and the exact-carry effective support is at least K^eta, then there exist

  M >= K^{eta/2-o(1)}

pairwise root-disjoint physical common-boundary words such that:

- all have the same genuine q-native shift tau_*;
- all have the same genuine relative word label (H_*,nu_*);
- their center pairs have pairwise distinct literal exact differences

    D_i = d_{tau_*} + p q kappa_i;

- all remain on the same exact vertical h and the same fixed p-row pair.

This is stronger than the previous fan statement because the remaining exact carries are now represented by independent physical witnesses rather than by a family with possible record reuse.

---

## 6. What this pays and what it does not

This checkpoint pays all combinatorial record-overlap issues in branch II.

It does not yet bound M. The common label (H_*,nu_*) is still a q-residue-level object, while D_i records an exact integer lift. The result therefore does not manufacture an exact characteristic-zero carrier.

The next arithmetic step can now assume root-disjointness from the start. In particular it is legitimate to test:

1. a private-prime / divisor extraction on the distinct literal carries D_i;
2. a characteristic-zero carrier supplied by the same fixed-label equations;
3. a third genuine exact congruence digit, if one can be attached to these independent witnesses.

Any successful next theorem must use such arithmetic information. Pure incidence counting on reused records is no longer a possible explanation for the broad-carry branch.


No global STATUS.md or HANDOFF.md edit is made.