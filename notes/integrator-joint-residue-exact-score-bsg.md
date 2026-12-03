# Integrator checkpoint — zero second-lift curvature gives one jointly low-doubling residue/exact-score graph

**Status: PROVED BSG strengthening of the zero-cocycle branch. Scalar eighth remains OPEN on the resulting mixed characteristic-zero carrier.**

Use the exact CRT notation from C03 checkpoint 110.

Let
\[
J\subset\mathbf F_q,
\qquad |J|=K,
\]
be the q-column/native-score set of one synchronized strip, and let
\[
S_C
=
a_i+b_C+pqL_C
\in\mathbf Z
\]
be the corresponding exact upper pair score.

Define the graph
\[
\boxed{
\mathcal G
=
\{(C,S_C):C\in J\}
\subset
\mathbf F_q\times\mathbf Z.
}
\tag{1}
\]

For a q-additive quadruple
\[
C_1+C_2=C_3+C_4\pmod q,
\]
C03 proves
\[
S_{C_1}+S_{C_2}-S_{C_3}-S_{C_4}
=
pq(\omega+\Delta_2L).
\]

Hence the zero second-lift cocycle condition
\[
\omega+\Delta_2L=0
\]
is **exactly**
\[
(C_1,S_{C_1})+(C_2,S_{C_2})
=
(C_3,S_{C_3})+(C_4,S_{C_4})
\]
in the product group
\[
\mathbf F_q\times\mathbf Z.
\]

Therefore the zero-cocycle mass is not merely the additive energy of the
exact-score projection.  It is precisely
\[
\boxed{
E_+(\mathcal G).
}
\tag{2}
\]

If
\[
E_+(\mathcal G)
\ge
K^{3-\varepsilon},
\tag{3}
\]
then Balog--Szemerédi--Gowers in the abelian group
\(\mathbf F_q\times\mathbf Z\) gives a subset
\[
\mathcal G'\subset\mathcal G
\]
with
\[
\boxed{
|\mathcal G'|
\ge
K^{1-O(\varepsilon)}
}
\tag{4}
\]
and
\[
\boxed{
|\mathcal G'-\mathcal G'|
\le
K^{O(\varepsilon)}|\mathcal G'|.
}
\tag{5}
\]

In the subpower near-extremal regime,
\[
E_+(\mathcal G)\ge K^{3-o(1)},
\]
this becomes
\[
|\mathcal G'|=K^{1-o(1)},
\qquad
|\mathcal G'-\mathcal G'|
\le K^{1+o(1)}.
\tag{6}
\]

Projecting the **same subset** \(\mathcal G'\) to its two coordinates yields
simultaneously
\[
\boxed{
|J'-J'|
\le
K^{o(1)}|J'|,
}
\tag{7}
\]
and
\[
\boxed{
|S'-S'|
\le
K^{o(1)}|S'|,
}
\tag{8}
\]
where
\[
J'=\pi_q(\mathcal G'),
\qquad
S'=\pi_{\mathbf Z}(\mathcal G').
\]

Both projections remain injective because \(C\mapsto S_C\) is one-to-one on
the frozen CRT strip.  Thus
\[
|J'|=|S'|=|\mathcal G'|.
\]

This is strictly stronger than applying BSG separately to \(J\) and \(S\):
the same physical leaves simultaneously have low residue doubling and low
exact-score doubling, and all p-row / q-column / companion provenance is
retained.

---

## 1. Exact identity of energies

For
\[
g_C=(C,S_C)\in\mathcal G,
\]
an additive energy quadruple satisfies
\[
g_{C_1}+g_{C_2}=g_{C_3}+g_{C_4}.
\]
This is equivalent to the pair of equations
\[
C_1+C_2=C_3+C_4\pmod q
\]
and
\[
S_{C_1}+S_{C_2}=S_{C_3}+S_{C_4}.
\]

C03 checkpoint 110 identifies the second equality, conditional on the
first, with
\[
\omega+\Delta_2L=0.
\]

Hence
\[
E_+(\mathcal G)
=
\#\{
(C_1,C_2,C_3,C_4)\in J^4:
\text{q-additive and zero cocycle}
\}.
\tag{9}
\]

No projection inequality is used.

---

## 2. BSG applies in the product group

The classical BSG theorem is valid in every abelian group.

Assume
\[
E_+(\mathcal G)\ge |\mathcal G|^3/K_0.
\]
Then there is
\[
\mathcal G'\subset\mathcal G
\]
with
\[
|\mathcal G'|
\ge
K_0^{-O(1)}|\mathcal G|
\]
and
\[
|\mathcal G'-\mathcal G'|
\le
K_0^{O(1)}|\mathcal G'|.
\]

Take
\[
K_0=K^\varepsilon
\]
to obtain (4)--(5).

---

## 3. Simultaneous projection control

Projection is a group homomorphism, so
\[
J'-J'
=
\pi_q(\mathcal G'-\mathcal G'),
\]
and therefore
\[
|J'-J'|
\le
|\mathcal G'-\mathcal G'|.
\]

Similarly
\[
|S'-S'|
\le
|\mathcal G'-\mathcal G'|.
\]

Because the graph has exactly one exact score per q-column, both coordinate
projections are injective on \(\mathcal G'\).  Hence
\[
|J'|=|S'|=|\mathcal G'|.
\]

This proves (7)--(8).

---

## 4. Companion shore

The lower exact score is
\[
S_C-h.
\]
Translation by the fixed integer \(h\) preserves all additive differences.

Thus the same subset also has a low-doubling lower-score projection
\[
S'-h.
\]

So the output is one physical leaf set for which all three score objects
\[
J',
\qquad
S',
\qquad
S'-h
\]
are simultaneously structured.

---

## 5. Correct successor

The zero-cocycle branch can now be stated without separate BSG
pigeonholing:

> a polynomial-size root-private physical leaf set lies on the graph of one
> exact CRT score function
> \[
> C\mapsto S_C,
> \]
> and this graph has subpower doubling in
> \[
> \mathbf F_q\times\mathbf Z.
> \]

A next theorem may exploit this joint structure directly.

Natural possibilities:

1. a rectification theorem for this specific CRT graph;
2. show that small doubling of the graph forces the second lift \(L_C\) to
   have low-complexity finite differences on a large subset;
3. combine the exact pair-score cubic realizability of both \(S_C\) and
   \(S_C-h\) with the same low-doubling leaf set;
4. feed the joint graph into the existing resultant/defect machinery rather
   than treating residue and integer scores independently.

The nonzero-cocycle branch remains separate and must use the actual defect
\[
pq(\omega+\Delta_2L)\ne0.
\]

No scalar-eighth closure is claimed.
