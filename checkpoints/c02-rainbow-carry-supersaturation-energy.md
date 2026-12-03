# C02 checkpoint — rainbow carry supersaturation gives a high-order exact-carry energy dichotomy

**Issue:** #23  
**Branch:** research/c02-projected-fiber-energy  
**Status:** PROVED quantitative strengthening of the fixed-label multicarry rainbow-cycle branch. Scalar eighth remains OPEN.

The previous rainbow reduction used the properly edge-coloured boundary graph only to extract edge-disjoint bounded rainbow cycles.

That leaves substantial counting strength unused.

Let the boundary graph have

- \(N=K^{1+o(1)}\) physical boundary-role vertices;
- \(R\) distinct exact-carry colours;
- every colour class a matching of size \(K^{1-o(1)}\);
- hence
  \[
  E=RK^{1-o(1)}
  \]
  edges;
- and therefore
  \[
  \Delta\le R,
  \qquad
  d_{\rm av}=R K^{-o(1)}.
  \]

Fix an integer \(k\ge2\) such that

\[
\boxed{R^k\ge K^{1+\sigma}}
\tag{1}
\]

for some fixed \(\sigma>0\).

Then the graph contains

\[
\boxed{
R^{2k}K^{-o(1)}
}
\tag{2}
\]

fully labelled rainbow \(C_{2k}\)'s.

Consequently one of the following holds.

### Nonzero-holonomy supersaturation

There are

\[
R^{2k}K^{-o(1)}
\]

rainbow cycles with

\[
\Omega
=
D_1-D_2+\cdots+D_{2k-1}-D_{2k}
=
pq\,m,
\qquad m\ne0.
\]

### Zero-holonomy high-order energy

The exact carry set

\[
\mathcal D=\{D:\text{selected carry colour}\},
\qquad |\mathcal D|=R,
\]

has at least

\[
\boxed{
\frac{R^{2k}}{K^{1+o(1)}}
}
\tag{3}
\]

distinct ordered rainbow additive relations

\[
D_1+D_3+\cdots+D_{2k-1}
=
D_2+D_4+\cdots+D_{2k},
\tag{4}
\]

with all \(2k\) carries pairwise distinct.

Equivalently the distinct-entry \(k\)-fold additive energy obeys

\[
\boxed{
E_k^{\rm rb}(\mathcal D)
\ge
R^{2k}K^{-1-o(1)}.
}
\tag{5}
\]

This is much stronger than the previous existence / edge-disjoint packing statement.

It does **not** by itself imply small doubling of \(\mathcal D\); the factor \(K\) in (5) is a real possible multiplicity coming from the starting boundary vertex. The checkpoint records the exact strengthened arithmetic object and leaves the inverse step honest.

---

## 1. Degenerate closed-walk inequality

Use J. Kim, J. Lee, H. Liu and T. Tran,
*Rainbow Cycles in Properly Edge-Colored Graphs*, Combinatorica 44 (2024), 909–919,
DOI 10.1007/s00493-024-00101-7.

For a properly edge-coloured graph \(G\), write

\[
H_{2k}:=|\operatorname{Hom}(C_{2k},G)|
\]

and let \(\mathcal D_{2k}\) be the degenerate closed \(2k\)-walks, meaning walks with a repeated internal vertex or repeated colour.

Their Lemma 2.1 gives

\[
|\mathcal D_{2k}|
\le
4k^2 U_1
\tag{6}
\]

and

\[
U_1^k
\le
H_{2k}^{\,k-1}
|\operatorname{Hom}(S_k,G)|.
\tag{7}
\]

Hence

\[
\boxed{
\frac{|\mathcal D_{2k}|}{H_{2k}}
\le
4k^2
\left(
\frac{|\operatorname{Hom}(S_k,G)|}{H_{2k}}
\right)^{1/k}.
}
\tag{8}
\]

A nondegenerate closed \(2k\)-walk is exactly a fully labelled rainbow \(C_{2k}\).

---

## 2. Star upper from proper carry colouring

Because every exact carry colour is a matching,

\[
\deg(v)\le R
\]

at every boundary-role vertex.

Therefore

\[
|\operatorname{Hom}(S_k,G)|
=
\sum_v \deg(v)^k
\le
N R^k
=
K^{1+o(1)}R^k.
\tag{9}
\]

This uses only proper colouring; no regularity hypothesis is required.

---

## 3. Cycle-homomorphism lower

The graph is bipartite. Let its two shores have sizes \(N_L,N_R\le K^{1+o(1)}\).

Since

\[
E=R K^{1-o(1)},
\]

the two shore-average degrees satisfy

\[
d_L=\frac{E}{N_L}
\ge
R K^{-o(1)},
\qquad
d_R=\frac{E}{N_R}
\ge
R K^{-o(1)}.
\tag{10}
\]

The elementary even-cycle Sidorenko / singular-value inequality gives

\[
H_{2k}
\ge
d_L^k d_R^k.
\]

Hence

\[
\boxed{
H_{2k}
\ge
R^{2k}K^{-o(1)}.
}
\tag{11}
\]

---

## 4. Degenerate walks are power-negligible once \(R^k\gg K\)

Combine (8), (9), (11):

\[
\frac{|\mathcal D_{2k}|}{H_{2k}}
\le
K^{o(1)}
\left(
\frac{K R^k}{R^{2k}}
\right)^{1/k}
=
K^{o(1)}
\left(
\frac{K}{R^k}
\right)^{1/k}.
\tag{12}
\]

Under (1),

\[
\frac{K}{R^k}
\le
K^{-\sigma},
\]

so

\[
\boxed{
\frac{|\mathcal D_{2k}|}{H_{2k}}
\le
K^{-\sigma/k+o(1)}.
}
\tag{13}
\]

Therefore a \(1-o(1)\) fraction of the closed \(2k\)-walk homomorphisms are nondegenerate rainbow cycles.

Using (11),

\[
\boxed{
\#\{\text{fully labelled rainbow }C_{2k}\}
\ge
R^{2k}K^{-o(1)}.
}
\tag{14}
\]

For the original broad-carry lower

\[
R\ge K^{\eta/2-o(1)},
\]

it is enough to choose any fixed

\[
k>\frac{2}{\eta}
\]

with fixed slack.

---

## 5. Split by exact integer holonomy

Every rainbow cycle has pairwise distinct carry colours

\[
D_1,\dots,D_{2k}
\]

and, because all colours lie over the same fixed CRT residue,

\[
\Omega
=
D_1-D_2+\cdots+D_{2k-1}-D_{2k}
\in pq\mathbf Z.
\tag{15}
\]

Split the rainbow cycles into

\[
\Omega\ne0
\]

and

\[
\Omega=0.
\]

At least one class contains half of (14), which is still

\[
R^{2k}K^{-o(1)}.
\]

The first class is the claimed nonzero-holonomy supersaturation branch.

---

## 6. Zero holonomy produces many distinct carry tuples

Assume the zero-holonomy class is dominant.

Map each fully labelled oriented rainbow cycle

\[
(v_0,\dots,v_{2k-1})
\]

to its ordered colour tuple

\[
(D_1,\dots,D_{2k}).
\]

For a **fixed starting vertex** \(v_0\) and fixed ordered colour tuple, the walk is uniquely determined if it exists:

- at each step there is at most one incident edge of the prescribed colour, because each colour class is a matching.

Therefore a fixed ordered colour tuple is realized by at most

\[
N=K^{1+o(1)}
\]

fully labelled cycles.

Dividing the zero-cycle count by this maximum multiplicity gives at least

\[
\boxed{
R^{2k}K^{-1-o(1)}
}
\tag{16}
\]

distinct ordered colour tuples satisfying

\[
D_1-D_2+\cdots+D_{2k-1}-D_{2k}=0.
\]

Since every cycle is rainbow, all \(D_i\) are pairwise distinct.

This proves (3)–(5).

---

## 7. One popular exact k-sum

Let

\[
r_k(s)
=
\#\{
(D_1,D_3,\dots,D_{2k-1})\in\mathcal D^k:
D_i\text{ distinct},
\ \sum D_i=s
\}.
\]

Equation (5) implies

\[
\sum_s r_k(s)^2
\ge
R^{2k}K^{-1-o(1)}.
\]

Since

\[
\sum_s r_k(s)\le R^k,
\]

there exists one exact integer sum \(s_*\) with

\[
\boxed{
r_k(s_*)
\ge
R^kK^{-1-o(1)}.
}
\tag{17}
\]

Under (1) this is a fixed-power number of distinct-carry \(k\)-tuples.

Thus the zero-holonomy branch contains a genuine bounded-length additive concentration, not merely isolated cycle relations.

---

## 8. What is and is not proved

The previous edge-disjoint extraction supplied only

\[
O(KR)
\]

rainbow cycles.

The present homomorphism argument upgrades this to

\[
R^{2k}K^{-o(1)}
\]

for any fixed \(k\) with \(R^k\gg K\).

However, (5) loses a factor \(K\) when cycles are projected to colour tuples. That loss is genuine in an abstract union of matchings: one ordered colour word can close from many different starting boundary vertices.

So this checkpoint does **not** claim:

- ordinary additive energy \(E_2(\mathcal D)\) is near maximal;
- \(\mathcal D\) has small doubling;
- the exact-score BSG branch is already reached.

The next zero-holonomy discriminator is now sharper:

1. prove that physical cubic/root-private geometry improves the colour-word multiplicity below \(K\); or
2. apply a quantitative higher-order BSG/inverse theorem to (5) at the actual exponent \(R\ge K^{\eta/2-o(1)}\); or
3. show a high-multiplicity fixed colour word forces a bounded-degree exact carrier, which is paid by c02-terminal-curve-cross-prime-threshold.md.

On the nonzero-holonomy side, there are now \(R^{2k}K^{-o(1)}\) bounded rainbow configurations to feed a finite resultant/carrier elimination, rather than only an edge-disjoint packing.

No global STATUS.md / HANDOFF.md edit is made.
