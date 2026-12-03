# C04 checkpoint 80 — the joint residue/exact-score graph has no extra Freiman dimension

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED scope correction / route-killer for the zero-cocycle joint-BSG branch. Scalar eighth remains OPEN.

Main strengthens the zero-cocycle branch to a low-doubling set on the same
physical leaves:
\[
\mathcal G
=
\{(C_j,S_j)\}
\subset
\mathbf F_q\times\mathbf Z,
\tag{1}
\]
where \(C_j\) is the native q-column score residue and \(S_j\) is the true
integer pair score.

On the canonical CRT strip these coordinates are **not independent**:
\[
\boxed{
C_j\equiv S_j\pmod q.
}
\tag{2}
\]

Therefore \(\mathcal G\) lies in the subgroup
\[
H_q
=
\{(c,s)\in\mathbf F_q\times\mathbf Z:
c\equiv s\pmod q\}.
\tag{3}
\]

The map
\[
\boxed{
\iota:\mathbf Z\to H_q,
\qquad
s\mapsto(s\bmod q,s)
}
\tag{4}
\]
is a group isomorphism.

Consequently every additive-combinatorial statistic of \(\mathcal G\) is
**exactly** the corresponding statistic of the integer score set
\[
\mathcal S=\{S_j\}\subset\mathbf Z.
\]

In particular,
\[
\boxed{
|\mathcal G+\mathcal G|
=
|\mathcal S+\mathcal S|,
\qquad
|\mathcal G-\mathcal G|
=
|\mathcal S-\mathcal S|,
}
\tag{5}
\]
and
\[
\boxed{
E_+(\mathcal G)=E_+(\mathcal S).
}
\tag{6}
\]

Thus the joint \((C,S)\) formulation is valuable because it preserves the
**same physical subset** through the modular-to-integer passage, but it does
not create a second Freiman dimension and cannot by itself force
\[
S_C
\]
to be affine in \(C\).

Any attempt to use a generic "small-doubling graph of a function" theorem to
deduce an affine lift profile from (1) is therefore invalid.

---

## 1. CRT residue identity

In the single-pair CRT normal form,
\[
S_j=a_i+b_j+pqL_{ij}.
\tag{7}
\]

The row lift \(a_i\) is chosen with
\[
a_i\equiv0\pmod q,
\]
while the column lift satisfies
\[
b_j\equiv C_j\pmod q.
\]

Hence
\[
S_j\equiv C_j\pmod q,
\]
which is (2).

The same statement holds on the lower row because
\[
S'_j=S_j-h
\]
and the synchronized exact level obeys the corresponding fixed residue
translation.

---

## 2. The ambient subgroup is one-dimensional

Define
\[
H_q
=
\ker\left[
\mathbf F_q\times\mathbf Z
\longrightarrow
\mathbf F_q,
\quad
(c,s)\mapsto c-s\bmod q
\right].
\]

Every element of \(H_q\) is uniquely
\[
(s\bmod q,s)
\]
for one integer \(s\).

So (4) is bijective.

It is also additive:
\[
\iota(s+t)
=
((s+t)\bmod q,s+t)
=
\iota(s)+\iota(t).
\]

Thus
\[
\boxed{
H_q\cong(\mathbf Z,+).
}
\tag{8}
\]

---

## 3. Exact equality of representation functions

Let
\[
r_{\mathcal S-\mathcal S}(T)
=
\#\{(S_1,S_2)\in\mathcal S^2:S_2-S_1=T\}.
\]

For the joint graph,
\[
r_{\mathcal G-\mathcal G}(\tau,T)
\]
is nonzero only when
\[
\tau\equiv T\pmod q.
\]

On that unique residue,
\[
\boxed{
r_{\mathcal G-\mathcal G}(T\bmod q,T)
=
r_{\mathcal S-\mathcal S}(T).
}
\tag{9}
\]

Hence
\[
\begin{aligned}
E_+(\mathcal G)
&=
\sum_{\tau,T}
r_{\mathcal G-\mathcal G}(\tau,T)^2\\
&=
\sum_T
r_{\mathcal S-\mathcal S}(T)^2\\
&=
E_+(\mathcal S).
\end{aligned}
\]

This proves (6).

The same bijection proves the sumset and difference-set identities (5).

---

## 4. What the joint-BSG theorem really adds

The main joint-BSG checkpoint remains useful.

Before that checkpoint, separate modular and integer BSG arguments could
select **different** physical leaf subsets.

The joint formulation proves that one and the same physical subset has the
desired exact-score additive structure.

Checkpoint 80 does not weaken that provenance improvement.

It only says that once the subset has been selected, the additive geometry
is genuinely the one-dimensional integer geometry of \(\mathcal S\), not an
extra two-dimensional graph geometry.

So the correct interpretation is:

\[
\boxed{
\text{joint BSG = physical-subset alignment, not extra Freiman rank}.
}
\tag{10}
\]

---

## 5. Consequence for the current terminal branches

### Exact-score structured branch

A critical subset with
\[
|\mathcal G-\mathcal G|
\le
K^{1+o(1)}
\]
is exactly a subset with
\[
|\mathcal S-\mathcal S|
\le
K^{1+o(1)}.
\]

No further affine-lift conclusion follows formally.

To close this branch one must use additional information:

- each \(S\) is an actual binary cubic pair score;
- the two fixed p-score rows are smooth genus-one curves;
- the lower score is exactly \(S-h\);
- and the same leaves participate in the CP73/77 physical correspondence
  star.

Checkpoint 78 already rules out the simplest one-parameter affine cubic
models.

### Broad-carry branch

Large effective lift support remains a genuinely different branch.  It is
not contradicted by (8); arbitrary integer lift profiles are compatible with
the zero-curl matrix before physical cubic realizability is imposed.

---

## 6. Route-killer

Do **not** apply an Elekes--Rónyai / graph-of-function / approximate
homomorphism theorem to (1) merely because it is a graph in
\(\mathbf F_q\times\mathbf Z\).

The relation
\[
C=S\bmod q
\]
already makes it the graph of the canonical quotient homomorphism.

A small-doubling subset of \(H_q\) is just a small-doubling subset of
\(\mathbf Z\).  It may have high Freiman rank or arbitrary GAP coordinates
within the usual one-dimensional integer inverse theory.

There is no hidden second coordinate to exploit.

---

## 7. Successor

The exact-score branch should now be attacked using **physical cubic
realizability**, not abstract graph-Freiman structure.

Two concrete interfaces remain strongest:

1. combine the exact-score small-doubling set with the CP73/77
   double-correspondence / fixed-anchor word structure;
2. show that any power-rich characteristic-zero pullback generated by those
   physical correspondences has genus one (already paid) or else quantify
   the genus-\(\ge2\) integer-point population.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
