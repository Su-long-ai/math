# C03 checkpoint 113 — rainbow-cycle packing alone is far below the exact-carry BSG energy scale

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED normalization/combinatorial no-go for the current \(m=0\) rainbow successor. Scalar eighth remains OPEN.

The main handoff now asks, on the carry-rainbow branch:

> if many bounded rainbow cycles have zero exact carry holonomy, convert them into enough additive energy of the literal carry set to enter the existing exact-score BSG / rich-carrier machinery.

The current **edge-disjoint rainbow-cycle packing alone is not strong enough**.

The missing issue is a full factor \(K\):

> one fixed ordered carry-colour word can close at as many as \(K\) different physical boundary starting vertices, because every colour is only a matching / partial permutation.

Consequently:

1. the existing edge-disjoint packing of
   \[
   K^{1+\rho-o(1)}
   \]
   rainbow cycles yields at best
   \[
   K^{\rho-o(1)}
   \]
   distinct additive carry relations after quotienting by physical realizations;
2. with
   \[
   R=K^{\rho-o(1)}
   \]
   carry colours, this is only \(R^{1-o(1)}\), weaker than the trivial diagonal \(k\)-fold additive energy \(R^k\);
3. even a hypothetical cycle supersaturation count of the natural spectral size
   \[
   K^{2k\rho-o(1)}
   \]
   would yield at best
   \[
   K^{2k\rho-1-o(1)}
   =
   R^{\,2k-1/\rho-o(1)}
   \]
   distinct \(k\)-vs-\(k\) relations;
4. in the actual broad-carry regime \(\rho\le1/2+o(1)\), this is at most
   \[
   R^{2k-2+o(1)},
   \]
   still a full power of \(R\) below the \(R^{2k-1-o(1)}\) near-maximal energy scale which would force low doubling by a generic BSG argument.

There is a sharp abstract model: let every colour be a translation matching on a cyclic boundary set. A zero-sum colour word then closes from **every** starting vertex, realizing exactly the \(K\)-fold multiplicity above.

Therefore the \(m=0\) branch needs one additional physical theorem before BSG becomes available:

\[
\boxed{
\text{fixed carry-colour word}
\Longrightarrow
K^{1-\sigma}\text{ or }M^{o(1)}
\text{ physical boundary-cycle realizations}
}
\]
for some fixed \(\sigma>0\),

or a direct characteristic-zero classification of the bounded carry relation.

---

## 1. Current rainbow packing scale

Write
\[
R=K^{\rho-o(1)}
\tag{1}
\]
for the number of distinct exact carry colours in the fixed
\[
(\tau_*,H_*,\nu_*)
\]
fan.

Each colour class is a matching of size
\[
K^{1-o(1)}
\]
on \(O(K)\) physical boundary-role vertices.

Hence the boundary graph has
\[
E=K^{1+\rho-o(1)}
\tag{2}
\]
edges.

C08 / the main integrator choose fixed
\[
k>1/\rho
\]
and iteratively extract
\[
\boxed{
\mathcal N_{\rm pack}
=
K^{1+\rho-o(1)}
}
\tag{3}
\]
pairwise edge-disjoint carry-rainbow \(C_{2k}\)'s.

Assume for the strongest possible \(m=0\) use that a fixed positive fraction of all cycles in (3) have
\[
D_1+D_3+\cdots+D_{2k-1}
=
D_2+D_4+\cdots+D_{2k}.
\tag{4}
\]

All \(2k\) carries in one cycle are pairwise distinct.

---

## 2. A fixed ordered colour word has at most \(O(K)\) physical realizations

Fix an ordered colour sequence
\[
\mathbf D=(D_1,\ldots,D_{2k}).
\tag{5}
\]

Because every colour class is a matching, at any boundary vertex there is at most one incident edge of prescribed colour \(D_j\).

Therefore, once

- the starting boundary vertex \(v_1\);
- the orientation / bipartite shore;
- the ordered colour sequence (5)

are fixed, the entire boundary walk is determined, if it exists.

There are only
\[
O(K)
\]
possible starting boundary-role vertices.

Thus
\[
\boxed{
\#\{\text{physical }C_{2k}\text{ realizing one ordered }\mathbf D\}
\le
O_k(K).
}
\tag{6}
\]

Rotations and reversal only change the constant \(O_k(1)\).

This bound uses exactly the current matching structure and no arithmetic.

---

## 3. Edge-disjoint packing gives only \(R\)-scale distinct relations

From (3), (4), and (6), the number of distinct ordered carry tuples satisfying the zero-holonomy relation is at least only
\[
\frac{K^{1+\rho-o(1)}}{K}
=
\boxed{
K^{\rho-o(1)}.
}
\tag{7}
\]

Using (1),
\[
\boxed{
N_{\rm rel}
\ge
R^{1-o(1)}.
}
\tag{8}
\]

But the ordinary \(k\)-fold additive energy
\[
E_k(\mathcal D)
=
\#\{
D_1+\cdots+D_k
=
D_{k+1}+\cdots+D_{2k}
\}
\]
already has the trivial diagonal lower bound
\[
\boxed{
E_k(\mathcal D)\ge R^k
}
\tag{9}
\]
from identical multisets.

For \(k\ge2\),
\[
R\ll R^k.
\]

So the information from the **edge-disjoint packing alone** does not even improve the universal diagonal energy lower bound.

It cannot by itself trigger BSG.

---

## 4. Even natural cycle supersaturation still loses one boundary power

Suppose one could strengthen the packing to the natural dense-graph scale
\[
\mathcal N_{2k}
\ge
K^{2k\rho-o(1)}
\tag{10}
\]
rainbow \(2k\)-cycles.

This is the scale suggested by a graph of average degree \(K^\rho\).

If all those cycles had \(m=0\), equation (6) would still give at best
\[
N_{\rm rel}
\ge
K^{2k\rho-1-o(1)}.
\tag{11}
\]

Since
\[
R=K^\rho,
\]
this is
\[
\boxed{
N_{\rm rel}
\ge
R^{\,2k-1/\rho-o(1)}.
}
\tag{12}
\]

A generic near-maximal \(k\)-fold additive-energy inverse would need roughly
\[
R^{2k-1-o(1)}
\tag{13}
\]
relations.

Comparing exponents, (12) reaches (13) only if
\[
1/\rho\le1+o(1),
\]
that is
\[
\rho\ge1-o(1).
\]

But the current root-private multicarry extraction has
\[
\rho=\eta/2\le1/2+o(1).
\tag{14}
\]

Therefore
\[
1/\rho\ge2-o(1)
\]
and (12) is at most
\[
\boxed{
R^{2k-2+o(1)}.
}
\tag{15}
\]

So even an optimal-looking cycle count, without improved fixed-colour-word multiplicity, remains one full carry-set power below the generic BSG threshold.

---

## 5. Sharp translation-matching model

The \(K\)-factor in (6) is real, not an artefact of the estimate.

Let the left and right boundary vertices both be
\[
\mathbf Z/K\mathbf Z.
\]

For every carry colour \(D\), choose a translation parameter
\[
t_D\in\mathbf Z/K\mathbf Z
\]
and let the colour-\(D\) matching be
\[
x\longmapsto x+t_D.
\tag{16}
\]

Distinct translations give a simple properly edge-coloured bipartite graph.

Take an even colour word
\[
D_1,\ldots,D_{2k}
\]
whose alternating translation sum vanishes:
\[
t_{D_1}-t_{D_2}+\cdots+t_{D_{2k-1}}-t_{D_{2k}}
=0.
\tag{17}
\]

Then the corresponding alternating boundary walk closes for **every**
\[
x\in\mathbf Z/K\mathbf Z.
\]

Hence the same ordered colour relation has exactly
\[
\boxed{K}
\]
different starting-point realizations (up to bounded degeneracy exclusions).

This saturates (6).

The model can be given one abstract constant word label on every edge, so the present fixed-label condition alone does not remove the multiplicity.

Thus any improvement over (6) must use the **physical cubic / CRT arithmetic**, not proper colouring or common word label by themselves.

---

## 6. What theorem would make the \(m=0\) route effective

Let
\[
M(\mathbf D)
\]
be the number of physical boundary cycles realizing one ordered rainbow carry word \(\mathbf D\).

Suppose one proves, on the actual synchronized CRT carrier,
\[
\boxed{
M(\mathbf D)\le K^{1-\sigma+o(1)}
}
\tag{18}
\]
uniformly for every zero-holonomy carry word, for some fixed \(\sigma>0\).

Then the edge-disjoint packing would yield
\[
K^{\rho+\sigma-o(1)}
\]
distinct relations.

This is still not automatically BSG-scale for small \(\rho\), but it is a genuine gain and can be combined with full cycle supersaturation.

If instead one proves the stronger
\[
\boxed{
M(\mathbf D)\le M^{o(1)},
}
\tag{19}
\]
then a natural \(K^{2k\rho}\) supersaturation theorem would produce
\[
R^{2k-o(1)}
\]
physical colour relations, more than enough to force strong additive structure.

So the correct missing interface is not merely “many cycles”; it is **cycle-word rigidity**.

---

## 7. Relation to the fixed-target / absolute-shift frontier

A fixed colour \(D\) already fixes one center pair selected from the multicarry fan.

A complete ordered carry word
\[
(D_1,\ldots,D_{2k})
\]
therefore fixes the bounded list of center-pair states used by the cycle.

What still varies in the sharp model is the outer boundary realization.

This is exactly where the handoff's absolute one-port shift
\[
a_f
\]
can matter: if the physical fixed-target/absolute-shift map makes a bounded carry word admit only subpower many boundary realizations, then (6) improves from \(K\) to \(M^{o(1)}\).

Thus the rainbow \(m=0\) branch and the absolute-shift branch are not independent problems. They meet at the same missing theorem:

\[
\boxed{
\text{fixed bounded center/carry word}
+
\text{physical absolute one-port data}
\Longrightarrow
\text{small outer-boundary realization fibre}.
}
\tag{20}
\]

---

## 8. Consequence for proof strategy

Do not claim that the existing edge-disjoint rainbow packing already feeds BSG.

The valid options are:

1. prove a cycle supersaturation theorem **and** a strong physical bound on \(M(\mathbf D)\);
2. use the fixed-target / absolute-shift machinery to obtain such a bound;
3. bypass additive-energy amplification and classify one zero-holonomy bounded characteristic-zero configuration directly;
4. construct a physical translation-matching-like counterfamily, which would prove the BSG route sharp.

---

## 9. Verdict

**PROVED NO-GO:** the current \(K^{1+\rho}\) edge-disjoint \(m=0\) rainbow packing gives at most \(K^\rho\) distinct carry relations after the unavoidable \(K\)-scale boundary realization multiplicity.

**PROVED SHARPNESS:** translation matchings realize one zero-sum colour word from all \(K\) boundary starts.

**NEXT:** attack fixed carry-word physical realization multiplicity / absolute one-port shift before invoking exact-score BSG.
