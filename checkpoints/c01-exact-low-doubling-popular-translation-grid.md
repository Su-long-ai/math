# C01 checkpoint — exact low-doubling branch contains a dense popular-translation graph and many zero-curvature 4-cycles

**Status: PROVED strengthening of Branch I in the global no-saving dichotomy. Scalar eighth remains OPEN.**

Continue the exact-score branch of

- \`c01-global-no-saving-exact-low-doubling-or-aligned-multicarry.md\`;
- \`c01-modular-energy-exact-carry-dichotomy.md\`.

Let
\[
S=\{s_r:r\in\mathcal B\}\subset\mathbf Z,
\qquad |S|=K,
\]
be the literal upper-row pair-score set on one canonical synchronized CRT strip, one score per book leaf.

For an exact integer difference \(D\), put
\[
r(D)
=
\#\{(s,s')\in S^2:s'-s=D\}.
\]
Branch I gives
\[
\boxed{
E_{\mathbf Z}(S)
=
\sum_D r(D)^2
=
K^{3-o(1)}.
}
\tag{1}
\]

This checkpoint proves that (1) can be upgraded from an abstract BSG statement to a dense family of **literal exact translations**:

1. there are \(K^{1-o(1)}\) distinct exact differences \(D\) with
   \[
   r(D)=K^{1-o(1)};
   \]
2. these popular differences support \(K^{2-o(1)}\) ordered center edges;
3. because one fixed q-shift is a partial matching, at least
   \(K^{1-o(1)}\) distinct modular shifts \(\tau=D\bmod q\) occur;
4. the popular-translation graph contains
   \[
   \boxed{K^{4-o(1)}}
   \]
   genuine bipartite \(4\)-cycles, and every such cycle has exact zero
   second-lift curvature:
   \[
   D_{11}+D_{22}-D_{12}-D_{21}=0.
   \]

Thus the global no-saving dichotomy may be sharpened to

\[
\boxed{
\begin{array}{ll}
\textbf{I.}&
\text{a dense exact zero-curvature translation grid;}\\[1mm]
\textbf{II.}&
\text{an aligned fixed-word-label fan whose critical cross terms have }
D(e)-D(f)=pq\,m\ne0.
\end{array}
}
\]

This cleanly separates the two characteristic-zero regimes seen by C03's second-lift cocycle.

---

## 1. Subpower loss parameter

Write (1) as
\[
E_{\mathbf Z}(S)\ge \frac{K^3}{L},
\tag{2}
\]
where
\[
L=K^{o(1)},\qquad L\ge2
\]
after enlarging \(L\) harmlessly.

Define the popular exact-difference set
\[
\boxed{
\mathcal D_{\rm pop}
=
\left\{
D:
r(D)\ge \frac{K}{L^2}
\right\}.
}
\tag{3}
\]

The complementary energy is bounded by
\[
\sum_{D\notin\mathcal D_{\rm pop}}r(D)^2
\le
\frac{K}{L^2}\sum_Dr(D).
\]
Since
\[
\sum_Dr(D)=K^2,
\]
we obtain
\[
\boxed{
\sum_{D\notin\mathcal D_{\rm pop}}r(D)^2
\le
\frac{K^3}{L^2}.
}
\tag{4}
\]

Comparing (2) and (4),
\[
\boxed{
\sum_{D\in\mathcal D_{\rm pop}}r(D)^2
\ge
\frac{K^3}{2L}
}
\tag{5}
\]
for large \(K\), after another harmless constant adjustment of \(L\).

---

## 2. Polynomially many popular literal shifts

Since always
\[
r(D)\le K,
\]
equation (5) implies
\[
|\mathcal D_{\rm pop}|K^2
\ge
\frac{K^3}{2L}.
\]
Therefore
\[
\boxed{
|\mathcal D_{\rm pop}|
\ge
\frac{K}{2L}
=
K^{1-o(1)}.
}
\tag{6}
\]

By definition, every
\[
D\in\mathcal D_{\rm pop}
\]
has
\[
\boxed{
r(D)
\ge
K/L^2
=
K^{1-o(1)}.
}
\tag{7}
\]

So Branch I contains exponent-linearly many **literal integer translations**, each acting on exponent-linearly many book leaves.

This is stronger than merely knowing that a large BSG subset has small doubling.

---

## 3. The popular translations carry almost quadratic pair mass

From
\[
r(D)^2\le K\,r(D),
\]
equation (5) gives
\[
K
\sum_{D\in\mathcal D_{\rm pop}}r(D)
\ge
\frac{K^3}{2L}.
\]
Hence
\[
\boxed{
E_{\rm pop}
:=
\sum_{D\in\mathcal D_{\rm pop}}r(D)
\ge
\frac{K^2}{2L}
=
K^{2-o(1)}.
}
\tag{8}
\]

Interpret these as directed center edges
\[
r\to r'
\quad\Longleftrightarrow\quad
s_{r'}-s_r=D\in\mathcal D_{\rm pop}.
\]

Thus the popular exact-difference graph has \(K\) source vertices, \(K\) target vertices, and \(K^{2-o(1)}\) actual edges.

No additive model or Freiman embedding is being substituted for the physical book: the vertices are the literal CRT centers.

---

## 4. Popular exact shifts occupy many distinct q-native shifts

Every exact difference determines the native q-shift
\[
\tau\equiv D\pmod q.
\]

Because the q-column residues of the synchronized strip are distinct, one fixed \(\tau\) is a partial matching:
\[
m_\tau\le K.
\tag{9}
\]

The exact-\(D\) classes inside that matching are disjoint. Every popular
\(D\) contributes at least \(K/L^2\) edges, so one fixed \(\tau\) can contain at most
\[
\boxed{
L^2
}
\tag{10}
\]
popular exact differences.

Combining (6) and (10),
\[
\boxed{
\#\{\tau:\exists D\in\mathcal D_{\rm pop},\ D\equiv\tau\pmod q\}
\ge
\frac{K}{2L^3}
=
K^{1-o(1)}.
}
\tag{11}
\]

Hence Branch I is simultaneously broad in

- literal exact shifts \(D\);
- native q-shifts \(\tau\).

It is not a single-\(\tau\) frozen-carry phenomenon.

---

## 5. Dense popular-translation graph forces many 4-cycles

Form the bipartite graph
\[
\mathfrak G_{\rm pop}
\subset
S_{\rm left}\times S_{\rm right}
\]
whose edge
\[
(s_i,s_j)
\]
is present iff
\[
s_j-s_i\in\mathcal D_{\rm pop}.
\]

It has
\[
|V_{\rm left}|=|V_{\rm right}|=K
\]
and, by (8),
\[
E:=|E(\mathfrak G_{\rm pop})|
\ge
K^2/(2L).
\tag{12}
\]

Let \(d_y\) be the degree of a right vertex. The number of left-left wedges through a right vertex is
\[
W
=
\sum_y\binom{d_y}{2}.
\]
By convexity,
\[
W
\ge
K\binom{E/K}{2}
\gg
\frac{E^2}{K}
\gg
\frac{K^3}{L^2}.
\tag{13}
\]

For two distinct left vertices \(x,x'\), let
\[
c(x,x')
\]
be their common-neighbor count. Then
\[
\sum_{x<x'}c(x,x')=W.
\]

The number of bipartite \(4\)-cycles is
\[
N_{C_4}
=
\sum_{x<x'}\binom{c(x,x')}{2}.
\]
A second convexity estimate gives
\[
N_{C_4}
\gg
\frac{W^2}{K^2}-W.
\]
Using (13) and \(L=K^{o(1)}\),
\[
\boxed{
N_{C_4}
\ge
\frac{K^4}{L^4}K^{-o(1)}
=
K^{4-o(1)}.
}
\tag{14}
\]

In particular, Branch I contains not merely one bounded relation but an exponent-full family of exact parallelograms.

---

## 6. Every popular 4-cycle has zero exact second-lift curvature

Take one \(4\)-cycle with distinct left vertices
\[
s_1,s_2
\]
and distinct right vertices
\[
t_1,t_2.
\]

Define its four exact edge differences
\[
D_{ij}=t_j-s_i.
\]
Every
\[
D_{ij}\in\mathcal D_{\rm pop}.
\]

Then identically
\[
\begin{aligned}
D_{11}+D_{22}-D_{12}-D_{21}
&=
(t_1-s_1)+(t_2-s_2)\\
&\quad-(t_2-s_1)-(t_1-s_2)\\
&=0.
\end{aligned}
\]
Thus
\[
\boxed{
D_{11}+D_{22}-D_{12}-D_{21}=0.
}
\tag{15}
\]

Reducing modulo \(q\), the corresponding q-native shifts also form an additive parallelogram.

In C03's second-lift notation this is precisely the **zero characteristic-zero cocycle**:
\[
\omega+\Delta_2L=0.
\]

Adjacent exact shifts on the cycle are automatically distinct:
\[
D_{11}\ne D_{12},
\qquad
D_{11}\ne D_{21},
\]
because \(t_1\ne t_2\) and \(s_1\ne s_2\).

So (15) is a genuine nontrivial bounded exact relation, not a repeated-edge identity.

---

## 7. Relation to Branch II

C02 proves that the broad-carry branch has the opposite behavior at exponent scale.

For one critical fixed \(\tau\),
\[
\sum_{D\ne D'}
\langle\Sigma_{\tau,D},\Sigma_{\tau,D'}\rangle
=
K^{5-o(1)}G^{-16},
\]
and every such pair has
\[
\boxed{
D-D'=pq\,m\ne0.
}
\tag{16}
\]

Thus the two no-saving branches can now be typed by the exact second-lift curvature:

### Branch I — flat exact translation grid
\[
K^{4-o(1)}
\]
popular exact parallelograms with zero cocycle (15).

### Branch II — curved aligned fan
critical word-label inner product is carried by distinct exact lifts with nonzero cocycle (16), and C01/C02 further extract a fixed literal
\[
(\tau_*,H_*,\nu_*)
\]
plus a fixed target chord on a power-many-carry star.

This is a sharper characteristic-zero dichotomy than “small doubling versus many carries.”

---

## 8. Exact successor

### Flat branch

Use the \(K^{4-o(1)}\) **physical** zero-curvature popular translation rectangles together with the fact that both shores \(s\) and \(s+h\) are represented on two fixed smooth cubic pair-score rows.

The next arithmetic question is no longer generic BSG:

> can a pair of fixed smooth cubic score rows support a \(K^{2-o(1)}\)-edge popular translation graph with \(K^{4-o(1)}\) exact zero-curvature rectangles without producing a repeated bounded-degree characteristic-zero correspondence?

For non-pure rows, any genus-one/graph-type correspondence is already paid by the row-isogeny ledger; for pure cubic, every rational genus-one correspondence is already paid by the fixed-\(h\) divisor theorem. A surviving carrier must therefore genuinely enter the genus-\(\ge2\) / repeated-carrier branch.

### Curved branch

Use the fixed-target-star reduction and the nonzero
\[
pq\,m
\]
second-lift curvature to classify the joint source geometry.

No new exact-shift Fourier projector or modular character is introduced.

No global STATUS.md / HANDOFF.md edit is made.
