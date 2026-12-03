# C08 checkpoint 29 — near-uniform hard levels are maximally dense, not matching-safe

**Status: PROVED structural inverse. Scalar eighth remains OPEN.**

Let one hard exact level satisfy, for fixed small \(\varepsilon>0\),
\[
B_t\le n^\varepsilon D_t/n,
\qquad
J_t\le n^\varepsilon D_t/n^2.
\tag{1}
\]

Then the level is not an A08-like matching boundary. It is forced to have:

1. almost maximal effective record support \(n^{2-o(1)}\);
2. almost \(n^2\) distinct selected physical chords;
3. an almost maximal endpoint-disjoint matching of size \(n^{1-o(1)}\);
4. matching-cover number at least \(n^{1-o(1)}\).

So the near-uniform branch is a genuinely dense/cycle-rich physical carrier.

---

## 1. Full square mass

The root-incidence floor gives
\[
B_t\gg A_t^2/n.
\]
Combining with (1),
\[
A_t^2\ll n^\varepsilon D_t.
\]
Since always \(D_t\le A_t^2\),
\[
\boxed{
D_t\le A_t^2\ll n^\varepsilon D_t.
}
\tag{2}
\]

---

## 2. Almost maximal effective record support

From
\[
J_t\le n^\varepsilon D_t/n^2
\le n^\varepsilon A_t^2/n^2
\]
we obtain
\[
\boxed{
A_t^2/J_t\ge n^{2-\varepsilon}.
}
\tag{3}
\]

If \(R_t\) is the number of retained fixed-\(t\) records, Cauchy gives
\[
A_t^2\le R_tJ_t.
\]
Hence
\[
\boxed{
R_t\ge n^{2-\varepsilon}.
}
\tag{4}
\]

This is within \(n^\varepsilon\) of the absolute \(n^2\)-scale record budget.

---

## 3. Almost \(n^2\) distinct selected chords

C05's fixed-selected-chord provenance theorem says that for one selected
physical chord and exact nonzero \(t\), only \(M^{o(1)}\) original records
lie above it.

Therefore (4) yields
\[
\boxed{
N_{\rm chord}\ge n^{2-\varepsilon-o(1)}
}
\tag{5}
\]
distinct selected physical chords on the same hard level.

So the physical role graph is dense at the scale of all ordered chord pairs.

---

## 4. Nearly maximal endpoint-disjoint matching

C06's weighted matching inverse gives
\[
A_t^2\le 4\nu_t B_t,
\tag{6}
\]
where \(\nu_t\) is the maximum number of pairwise endpoint-disjoint
fixed-\(t\) records.

Using (1), (2),
\[
\nu_t
\ge
\frac{A_t^2}{4B_t}
\gg
n^{1-\varepsilon-o(1)}.
\tag{7}
\]

Since an endpoint-disjoint four-root matching has size \(O(n)\), (7) is
essentially maximal:
\[
\boxed{
\nu_t=n^{1-o(1)}
}
\tag{8}
\]
after taking \(\varepsilon\) arbitrarily small relative to the fixed excess.

---

## 5. Matching-cover number is polynomial

Every endpoint-disjoint matching contains at most \(n/4\) records.

Any cover of the \(R_t\) records by \(L_t\) endpoint-disjoint matchings must
therefore satisfy
\[
L_t\ge 4R_t/n.
\]
By (4),
\[
\boxed{
L_t\ge n^{1-\varepsilon-o(1)}.
}
\tag{9}
\]

Thus C06's matching-cover safe theorem, which closes \(L_t=n^{o(1)}\),
is maximally far from this branch.

The near-uniform hard level cannot be explained by a union of a few A08-type
matchings.

---

## 6. Consequence for the proof strategy

The branch split should no longer be described as

- concentrated versus random.

The correct geometric split is:

### Concentrated branch
One of \(B_t,J_t\) is power above its incidence floor; exploit explicit
root/record concentration.

### Dense near-uniform branch
The exact level contains nearly all possible record/chord degrees of freedom,
a linear-size endpoint-disjoint matching, and polynomial matching-cover
complexity.

This branch should be attacked by dense cycle/path algebra, not by another
row or matching estimate.

The strongest current compatible inputs are now C01's exact-return
coordinates on short paths:

- first additive voltage \(V_1\);
- second additive coordinate \(V_2\);
- the first noncommutative Heisenberg coordinate \(V_3\).

C01 proves generic rank three of \((V_1,V_2,V_3)\) on the short-path code and
a bounded-fibre full exact edge correspondence.

The next verifier target is to quantify how much label entropy these three
return coordinates force on a dense \(N_{\rm chord}=n^{2-o(1)}\) carrier,
and whether that higher-dimensional return map can replace the insufficient
single \((H,\nu)\) collision energy.
