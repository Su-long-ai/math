# C01 checkpoint — concentrated critical shifts force simultaneous exact-score / physical-label nonexpansion on the same outer records

**Status: PROVED product-group BSG refinement of the flat terminal branch. Scalar eighth remains OPEN at cubic classification of the resulting joint code.**

A recurring alignment problem in the terminal route is that

- exact integer pair-score BSG may select one large subset of the strip;
- physical one-port label BSG may select another;
- two \(K^{1-o(1)}\) subsets of a \(K\)-record book need not intersect at
  power size.

This checkpoint removes that problem on the **concentrated exact-translation
subbranch** which produces the flat/score-BSG alternative.

Do not intersect two independently chosen BSG subsets.

Instead attach to one physical outer record \(s\) the genuine joint code
\[
\boxed{
\Xi_e(s)
=
\bigl(
S(s),\,\ell_e(s)
\bigr)
\in
\mathbf Z\times G_q,
}
\tag{1}
\]
where

- \(S(s)\) is the literal integer upper pair score;
- \(\ell_e(s)\in G_q=\mathbf F_q^+\times\mathbf F_q^\times\) is the actual
  one-port relative label for one fixed center pair \(e\).

For a terminal center-pair pair \(e_0,f\), every correspondence edge
\[
(s,s')
\]
has the **joint difference**
\[
\boxed{
\Xi_f(s')\Xi_{e_0}(s)^{-1}
=
\bigl(
U,\ a^{-1}
\bigr),
}
\tag{2}
\]
up to the harmless orientation convention, where
\[
U=S(s')-S(s)
\]
is the literal exact translation and
\[
a=\ell_{e_0}(s)\ell_f(s')^{-1}
\]
is the physical CP70 group shift.

Suppose the near-max terminal inverse has

- \(K^{1-o(1)}\) critical shifts \(a\);
- for \(K^{1-o(1)}\) of them, one exact translation \(U_a\) carries
  \(K^{1-o(1)}\) correspondence edges.

Then the union of those popular cells is a bipartite graph
\[
\Gamma
\]
with
\[
\boxed{
|E(\Gamma)|=K^{2-o(1)}
}
\tag{3}
\]
but its joint difference set in
\[
\mathbf Z\times G_q
\]
has only
\[
\boxed{
K^{1+o(1)}
}
\tag{4}
\]
elements.

Graph/asymmetric Balog--Szemerédi--Gowers in the product abelian group then
gives physical record subsets
\[
\boxed{
X\subset L_{e_0},
\qquad
Y\subset L_f,
\qquad
|X|,|Y|=K^{1-o(1)}
}
\tag{5}
\]
such that
\[
\boxed{
\left|
\Xi_{e_0}(X)^{-1}\Xi_f(Y)
\right|
=
K^{1+o(1)}.
}
\tag{6}
\]

Ruzsa then gives subpower self-doubling of both joint code images:
\[
\boxed{
|\Xi_{e_0}(X)^{-1}\Xi_{e_0}(X)|
=
K^{1+o(1)},
}
\tag{7}
\]
\[
\boxed{
|\Xi_f(Y)^{-1}\Xi_f(Y)|
=
K^{1+o(1)}.
}
\tag{8}
\]

Therefore the flat terminal branch contains a **single physical outer-record
carrier** on which exact integer score and genuine \((\zeta,\nu)\) label are
simultaneously nonexpanding.

This is stronger and safer than separately asserting score low doubling and
label low doubling.

The next algebraic theorem can now act on the actual graph
\[
s\longmapsto
\bigl(
S(s),\,\zeta(s),\,\nu(s)
\bigr)
\tag{9}
\]
without a subset-alignment ambiguity.

---

## 1. Critical correspondence graph

Fix one port and one terminal partner \(f\) relative to anchor \(e_0\).

For a critical group shift \(a\), let
\[
\Gamma_a
=
\{(s,s'):
\ell_{e_0}(s)\ell_f(s')^{-1}=a\}.
\tag{10}
\]

The broad-shift theorem gives a critical set
\[
\mathcal A
\]
with
\[
|\mathcal A|=K^{1-o(1)}
\tag{11}
\]
and
\[
|\Gamma_a|=K^{1-o(1)}
\tag{12}
\]
for every \(a\in\mathcal A\).

Different \(a\)'s have disjoint edge sets because one ordered pair
\((s,s')\) determines its group quotient uniquely.

---

## 2. Concentrated exact-translation subbranch

For one \(a\), resolve
\[
\Gamma_a
=
\bigsqcup_U
\Gamma_{a,U},
\]
where
\[
\Gamma_{a,U}
=
\{(s,s')\in\Gamma_a:
S(s')-S(s)=U\}.
\tag{13}
\]

The flat/concentrated branch means that after subpower refinement there is
a set
\[
\mathcal A_{\rm conc}\subset\mathcal A,
\qquad
|\mathcal A_{\rm conc}|=K^{1-o(1)},
\tag{14}
\]
and for each \(a\in\mathcal A_{\rm conc}\) one literal translation
\[
U_a
\]
with
\[
\boxed{
|\Gamma_{a,U_a}|=K^{1-o(1)}.
}
\tag{15}
\]

This is exactly the exponent-near-max endpoint of the CP88 concentration
branch.  If (15) fails by a fixed power on almost all critical shifts, one
is on the already-separated broad-\(U\) / nonzero-curvature branch instead.

Define
\[
\boxed{
\Gamma
=
\bigcup_{a\in\mathcal A_{\rm conc}}
\Gamma_{a,U_a}.
}
\tag{16}
\]

By edge-disjointness,
\[
|E(\Gamma)|
=
\sum_a|\Gamma_{a,U_a}|
=
\boxed{
K^{2-o(1)}.
}
\tag{17}
\]

---

## 3. The joint score-label difference set is near-linear

For one edge
\[
(s,s')\in\Gamma_{a,U_a},
\]
equation (2) gives
\[
\Xi_f(s')\Xi_{e_0}(s)^{-1}
=
(U_a,a^{-1}).
\]

Hence
\[
\boxed{
\{
\Xi_f(s')\Xi_{e_0}(s)^{-1}:
(s,s')\in E(\Gamma)
\}
\subset
\{
(U_a,a^{-1}):
a\in\mathcal A_{\rm conc}
\}.
}
\tag{18}
\]

Therefore its cardinality is at most
\[
|\mathcal A_{\rm conc}|
=
\boxed{
K^{1+o(1)}.
}
\tag{19}
\]

This is an **edge-retained simultaneous nonexpansion statement**.

No independent exact-score BSG subset and no independent label BSG subset
has been chosen.

---

## 4. Physical point multiplicity is subpower

The score coordinate is injective on the synchronized strip modulo the
native q-column:
distinct book columns have distinct
\[
S(s)\pmod q,
\]
hence distinct literal \(S(s)\).

Thus
\[
s\mapsto S(s)
\]
is injective on the canonical book.

In particular
\[
\Xi_e(s)=(S(s),\ell_e(s))
\]
is injective as a map of book leaves, regardless of the finite label fibre.

So
\[
|\Xi_{e_0}(L_{e_0})|,
|\Xi_f(L_f)|
=
K^{1+o(1)}.
\tag{20}
\]

The graph (16) may therefore be identified directly with a dense graph
between two \(K^{1+o(1)}\)-sized subsets of
\[
\mathbf Z\times G_q.
\]

---

## 5. Graph BSG in the product group

The group
\[
\mathcal G
=
\mathbf Z\times G_q
\]
is abelian.

Equations (17), (19), and (20) are precisely the graph-BSG hypotheses:

- left and right vertex sets have size \(K^{1+o(1)}\);
- edge density is \(K^{-o(1)}\);
- the restricted quotient/difference set has size \(K^{1+o(1)}\).

Therefore asymmetric Balog--Szemerédi--Gowers gives subsets
\[
X\subset L_{e_0},
\qquad
Y\subset L_f
\]
with
\[
|X|,|Y|=K^{1-o(1)}
\]
and
\[
\left|
\Xi_{e_0}(X)^{-1}\Xi_f(Y)
\right|
=
K^{1+o(1)}.
\]
This proves (5)--(6).

---

## 6. Self-doubling of the same physical joint carrier

Ruzsa's triangle inequality in \(\mathcal G\) gives
\[
|\Xi_{e_0}(X)^{-1}\Xi_{e_0}(X)|
\le
\frac{
|\Xi_{e_0}(X)^{-1}\Xi_f(Y)|^2
}{
|\Xi_f(Y)|
}.
\]

The numerator is
\[
K^{2+o(1)}
\]
and the denominator is
\[
K^{1-o(1)}.
\]

Hence
\[
|\Xi_{e_0}(X)^{-1}\Xi_{e_0}(X)|
=
K^{1+o(1)}.
\]

The reverse orientation gives the same conclusion for
\[
\Xi_f(Y).
\]

Thus the exact score and physical label are simultaneously structured on
the **same records**.

---

## 7. Projection consequences

Projecting (7) to the integer score coordinate gives
\[
\boxed{
|S(X)-S(X)|
=
K^{1+o(1)}.
}
\tag{21}
\]

Projecting to \(G_q\) gives
\[
\boxed{
|\ell_{e_0}(X)\ell_{e_0}(X)^{-1}|
=
K^{1+o(1)}.
}
\tag{22}
\]

But (7) contains strictly more information than (21)--(22) separately:
the score and label differences are correlated inside one
\(K^{1+o(1)}\)-sized subset of the **product** group.

The formal Latin--Sidon sharpness model cannot realize this branch because
its exact score differences are Sidon; it belongs to the curved/rainbow
branch instead.

So the two terminal sharpness regimes are now cleanly separated.

---

## 8. Exact algebraic successor

On the flat branch the next theorem can be stated without any alignment
ambiguity:

> Let \(X\) be a \(K^{1-o(1)}\)-sized family of genuine root-private
> exact-\(h\) outer records in one fixed p-row strip.  Suppose the joint
> physical code
> \[
> \Xi(s)
> =
> \bigl(
> S(s),\zeta(s),\nu(s)
> \bigr)
> \]
> has subpower doubling in
> \[
> \mathbf Z\times\mathbf F_q\times\mathbf F_q^\times.
> \]
> Prove that \(X\) lies on a bounded-degree characteristic-zero carrier
> payable by the exact-carrier ledger, or obtain a fixed-power expansion
> contradiction.

This is exactly the simultaneous-small-doubling relation requested by the
current integrator/external-theorem frontier.

No Cartesian sampling assumption has been inserted: \(X\) is the actual
one-dimensional synchronized physical sample.

No global STATUS.md / HANDOFF.md edit is made.
