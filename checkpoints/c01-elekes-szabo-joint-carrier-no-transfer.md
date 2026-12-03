# C01 external audit — current Elekes–Rónyai / Elekes–Szabó / rational-map expansion theorems do not see the synchronized joint score-label carrier

**Status: Acceptance B / no-transfer certificate. Scalar eighth remains OPEN.**

The current flat terminal branch has a genuinely aligned physical carrier:
there are
\[
|X|=K^{1-o(1)}
\]
actual synchronized exact-\(h\) outer records such that the **same-record**
joint code
\[
\Xi(s)
=
\bigl(
S(s),\zeta(s),\nu(s)
\bigr)
\]
has subpower doubling in
\[
\mathbf Z\times\mathbf F_q^+\times\mathbf F_q^\times.
\]

This is stronger than separate score and label BSG statements.

A natural external-theorem target is an Elekes--Rónyai / Elekes--Szabó
expansion theorem or an approximate-group expansion theorem for rational
maps.

I audited the closest current results, including:

- Jahn--Raz, *Improved bound for the k-variate Elekes--Rónyai theorem*,
  arXiv:2511.04233;
- Sun, *A symmetric multivariate Elekes--Rónyai theorem*,
  arXiv:2504.02075;
- Mudgal, *An Elekes--Rónyai theorem for sets with few products*,
  arXiv:2308.04191;
- Solymosi--Zahl, *Improved Elekes--Szabó type estimates using proximity*,
  arXiv:2211.13294;
- Makhul, *A Geometric Criterion for Degeneracy in the Elekes--Szabó
  Theorem*, arXiv:2607.03366;
- Mérai--Shparlinski, *Sparsity of curves and additive and multiplicative
  expansion of rational maps over finite fields*, arXiv:1803.02165;
- Bays--Dobrowolski--Zou, *Elekes--Szabó for groups, and approximate
  subgroups in weak general position*, arXiv:2107.05547.

None of these presently transfers to the C01 carrier.

The first essential failure is not an exponent.

It is **sampling geometry**:

\[
\boxed{
\text{the external theorems require a Cartesian/grid family of independent
coordinates, while C01 has only one synchronized physical graph sample.}
}
\]

The C01 carrier supplies only
\[
K^{1-o(1)}
\]
physical triples
\[
(S,\zeta,\nu).
\]

The relevant Elekes--Szabó incidence thresholds require roughly a
codimension-one grid population, i.e. order
\[
K^{2-\eta}
\]
points of a three-coordinate Cartesian product (or an analogous dense
product family).

Small doubling of the **set of observed triples** does not manufacture
those missing physical combinations.

Doing so would be exactly the illegal Cartesian completion which earlier C01
checkpoints removed from the true row/strip geometry.

Therefore there is currently no black-box external theorem which turns
\[
|\Xi(X)\Xi(X)^{-1}|=K^{1+o(1)}
\]
into a fixed-power contradiction unless one first proves a new physical
decoupling/product theorem for the synchronized strip.

That missing theorem is already of the same difficulty as the live
residual.

---

## 1. Exact current input

The product-group BSG checkpoint gives one physical record subset
\[
X
\]
with
\[
|X|=K^{1-o(1)}
\]
and
\[
\boxed{
|\Xi(X)^{-1}\Xi(X)|
=
K^{1+o(1)}.
}
\tag{1}
\]

Projection gives
\[
|S(X)-S(X)|=K^{1+o(1)}
\]
and
\[
|L(X)L(X)^{-1}|=K^{1+o(1)},
\qquad
L=(\zeta,\nu).
\]

But the stronger fact is (1): score and physical label differences are
correlated on the same records.

The source \(X\) is a one-dimensional **discrete synchronized strip
sample** selected by

- one exact nonzero \(h\);
- two fixed original p-score rows;
- distinct q-columns;
- one common CRT lift sequence;
- root privacy.

It is not a Cartesian set in any of the physical root coordinates.

---

## 2. Why k-variate Elekes--Rónyai does not apply

Jahn--Raz 2511.04233 and the symmetric theorem 2504.02075 study the image
\[
f(A_1,\ldots,A_k)
\]
of a full Cartesian product
\[
A_1\times\cdots\times A_k
\]
under a bounded-degree polynomial over the reals.

Their expansion conclusion compares an \(n^k\)-sized **input grid** with the
size of its image, except for additive/multiplicative special forms.

C01 has only
\[
K
\]
physical source points.

There are no independent sets
\[
A_1,\ldots,A_k
\]
of size \(K^{1-o(1)}\) for which every tuple is a valid synchronized physical
record.

Replacing the actual strip by the Cartesian product of its coordinate
projections creates
\[
K^2,\ K^3,\ldots
\]
nonphysical root combinations and destroys

- exact \(h\);
- the fixed p-row pair;
- the common CRT lift sequence;
- root privacy.

Therefore the ER input hypothesis is not satisfied.

The issue persists even before field mismatch: the strongest cited ER
results are over \(\mathbf R/\mathbf C\), while the two physical label
coordinates are genuinely q-native.

---

## 3. Why Elekes--Szabó grid incidence does not apply

The ES framework asks for many points of
\[
A\times B\times C
\]
on one bounded-degree hypersurface
\[
F(x,y,z)=0.
\]

For coordinate sets of size \(K\), the non-group-like upper/lower
thresholds are near the codimension-one grid scale
\[
K^{2-\eta}.
\]

Our physical graph contains only
\[
\boxed{K^{1-o(1)}}
\tag{2}
\]
observed joint triples.

Even if
\[
|\pi_S\Xi(X)|,
|\pi_\zeta\Xi(X)|,
|\pi_\nu\Xi(X)|
\asymp K,
\]
we do **not** have
\[
K^{2-o(1)}
\]
physical triples in their Cartesian product.

Equation (1) is an additive-combinatorial property of the observed graph,
not a grid-density theorem.

To invoke ES one would first have to prove that low doubling of the graph
forces many recombined triples
\[
(S_i,\zeta_j,\nu_k)
\]
to remain physical.

No such recombination is available.

Indeed the entire CRT Latin--Sidon sharpness audit exists precisely because
the strip can correlate all three coordinates while keeping every forbidden
Cartesian recombination nonphysical.

Thus Makhul's 2026 geometric criterion for **group-related ES
hypersurfaces** is also downstream of a missing hypothesis: we do not have
an ES-dense grid on the physical relation to which the criterion could be
applied.

---

## 4. Why the finite-field rational-map sparsity theorem does not apply

Mérai--Shparlinski 1803.02165 gives strong bounds for points
\[
F(x,y)=0,
\qquad
x\in\mathcal A,\ y\in\mathcal B,
\]
when the two coordinate sets are, for example, short intervals or
multiplicative subgroups, and derives expansion statements for rational
maps.

Again the input is a two-coordinate product restriction.

C01 does not have independent physical coordinates \(x,y\).

The q-column and exact lift are coupled through
\[
S_j=a+pb_j+pq\ell_j,
\]
and the genuine \((\zeta,\nu)\) value depends on the full cubic record.

Even after Freiman/BSG, the exact score coordinate is only known to lie in
a small-doubling subset of \(\mathbf Z\); it is not a short interval of the
required scale, and the q-native label coordinate is not known to be a
subgroup.

More importantly, the two are correlated on the same record.

So the theorem cannot be applied to the projections separately and then
multiplied.

---

## 5. Why the 'few products' Elekes--Rónyai theorem does not apply

Mudgal 2308.04191 proves expansion of a nondegenerate polynomial
\[
F(A,\ldots,A)
\]
when \(A\subset\mathbf C\) has few products.

It again requires the full Cartesian power
\[
A^n.
\]

The C01 terminal input is not of this form, and its approximate structure
lives in the mixed group
\[
\mathbf Z\times
(\mathbf F_q^+\times\mathbf F_q^\times),
\]
not in one complex multiplicative set.

There is no field embedding preserving both

- literal integer score addition;
- q-native additive voltage;
- q-native multiplicative quotient phase.

Therefore this theorem cannot even be typed onto (1) without discarding one
of the three physical coordinates.

---

## 6. Why qualitative approximate-group classification is insufficient

Bays--Dobrowolski--Zou 2107.05547 and general approximate-group theory
describe approximate subgroups inside algebraic groups under general
position / model-theoretic hypotheses.

There are two obstacles here.

### Mixed arithmetic ambient group

The actual joint code lives in
\[
\mathbf Z\times\mathbf F_q^+\times\mathbf F_q^\times.
\]

Reducing the integer coordinate modulo \(q\) destroys the literal exact
translation / curvature information which distinguishes the physical
problem from the formal finite-field sharpness model.

Embedding the q-native coordinates in characteristic zero is not canonical.

### Group-like cases are exactly the sharpness obstruction

Even inside
\[
G_q=\mathbf F_q^+\times\mathbf F_q^\times,
\]
a low-doubling set may lie in a translate of an additive direction such as
\[
\mathbf F_q\times\{1\}.
\]

C01's formal sharpness models exploit exactly this possibility.

An abstract statement that the label set is controlled by an approximate
subgroup therefore restates the inverse already proved; it does not use the
cubic realizability of the labels.

The missing step is the pullback through the actual cubic one-port map.

---

## 7. Exponent mismatch if one forces a grid majorant

Suppose one ignores the sampling issue and replaces the \(K\) physical
triples by the full product of their three coordinate projections.

That produces as many as
\[
K^3
\]
candidate triples.

The physical carrier has only
\[
K
\]
atoms.

Even a hypothetical ES saving
\[
K^{2-\eta}
\]
on a hypersurface would still refer to a completely different measure:
the added \(K^2\) recombinations have no original reciprocal-row weight and
need not satisfy exact \(h\), p-row, lift, or root constraints.

Charging them by positivity is impossible; they are not supersets of the
physical operator in a weight-preserving sense.

So a Cartesian completion does not merely lose an exponent.  It changes the
operator.

---

## 8. Exact external-theorem frontier

The current literature would become applicable after **one genuinely new
physical statement** of either form.

### A. Product extraction
Prove that a \(K^{1-o(1)}\)-sized joint low-doubling strip contains
independent coordinate subsets
\[
A,B
\]
of polynomial size for which
\[
A\times B
\]
(or a comparable dense grid) lifts to valid physical records.

Then ER/ES/rational-map expansion can be revisited.

### B. One-dimensional algebraic approximate-subgroup theorem
Find/prove a theorem directly for a bounded-degree rational map
\[
\phi:C\to G
\]
from one physical algebraic curve and a sparse set \(X\subset C\), saying
\[
|\phi(X)\phi(X)^{-1}|
\le
|X|^{1+o(1)}
\]
forces \(\phi(C)\) to lie in a coset of an algebraic subgroup.

Such theorems can be useful **only after** C01 proves that the synchronized
strip sample actually lies on one bounded-degree characteristic-zero curve.

That curve is exactly what the live carrier/payment route is trying to
produce.

So using such a theorem before the curve is constructed is circular.

---

## 9. Verdict

\[
\boxed{\textbf{Acceptance B: no direct transfer from current ER/ES black boxes.}}
\]

The first essential missing hypothesis is:

\[
\boxed{
\text{Cartesian/product sampling or a pre-existing bounded-degree physical
curve containing the synchronized strip.}
}
\]

The C01 carrier supplies neither.

Therefore generic Elekes--Rónyai/Elekes--Szabó/sum-product theorem searches
should stop unless a source explicitly treats a **sparse one-dimensional
sample whose image itself has small doubling**, without assuming a
Cartesian source.

Return to the current physical routes:

1. construct/pay a bounded-degree characteristic-zero carrier from the
   synchronized exact score/lift equations;
2. use the genuine cubic one-port map to prove fixed-power expansion;
3. or close the CP94 exceptional-locus / companion-placement interfaces.

No global STATUS.md / HANDOFF.md edit is made.
