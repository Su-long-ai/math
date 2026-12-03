# C08 checkpoint — critical matching-cover saturation forces a huge fixed-center common-boundary book

**Status: PROVED stability / inverse theorem for the edge-uniform critical line. Scalar eighth remains OPEN.**

The matching-cover theorem removes the genuine first-prime \(p\)-loss and
reduces the edge-uniform dyadic ledger to the critical physical pair line.
The remaining question is whether a scalar counterexample can sit close to
that line without creating additional physical structure.

It cannot remain structureless.

On one dyadic outer-row block, write the retained cross-code two-port walk
mass and covariance-edge \(L^2\) energy as
\[
P=\sum_q m_q^2 p_q,
\qquad
K=\sum_q m_q^2 j_q,
\]
where \(q\) is the physical center record, \(m_q=1/N_{g(q)}\),
\[
p_q
=
\sum_{(s,u)\in\mathcal W_q}m_sm_u
\]
is the true retained opposite-port, cross-code walk mass through \(q\), and
\[
j_q
=
\sum_{s:(q,s)\in E_t}m_s^2.
\]

If the edge-uniform branch is at the critical matching-cover scale
\[
\frac KP
\le
n^{-2+\varepsilon+o(1)},
\]
then there is one center \(q\) for which

\[
\boxed{
\#\mathcal W_q
\ge
n^{4-2\varepsilon-o(1)}.
}
\]

Since there are only \(n^2\) ordered physical boundary pairs, one ordered
boundary \(\beta=(a,b)\) supports

\[
\boxed{
\#\mathcal W_{q,\beta}
\ge
n^{2-2\varepsilon-o(1)}
}
\]
actual retained cross-code two-port walks with the **same center record and
same ordered physical boundary**.

Thus near-saturation of the analytic \(p^{-1}\) inequality automatically
produces a polynomially huge **fixed-center, fixed-boundary rooted book**.
The critical line is therefore not a terminal cardinality obstruction.

Important typing point: because the center record is fixed, different
crossed B04 walks reuse the center record's port/companion roots.  Hence this
book is not yet the C08 theta whose distinct arms are root-private away from
the two graph boundaries.  A further cross-arm conflict thinning or rooted
classification is required before invoking the theta/return machinery.

---

## 1. Localize only the outer row scale

Fix the exact nonzero hard level \(t\), the first prime and all finite role
choices.  Localize the outer records of both ports to one dyadic row scale
\[
H\le N_{g(s)},N_{g(u)}<2H.
\]

Hence every outer record weight satisfies
\[
\boxed{
\frac1{2H}<m_s,m_u\le\frac1H.
}
\tag{1}
\]

The center rows may also be dyadically localized if desired, but their
weight \(m_q^2\) will cancel from the key ratio and is not used.

For a center \(q\), let \(\mathcal W_q\) be the actual retained ordered
two-port walk set after:

- the deterministic C02 port split;
- the cross-code inequality;
- endpoint-disjoint covariance selection;
- the live generic phase chart;
- all exact lift/role restrictions already imposed on the carrier.

Put
\[
W_q:=\#\mathcal W_q.
\tag{2}
\]

Let \(N(q)\) be the union of all live outer covariance neighbors of \(q\) in
this \(H\)-block and set
\[
d_q:=|N(q)|.
\tag{3}
\]

The edge-square load is
\[
j_q=\sum_{s\in N(q)}m_s^2.
\tag{4}
\]

The retained walk mass without the repeated center factor is
\[
p_q
=
\sum_{(s,u)\in\mathcal W_q}m_sm_u.
\tag{5}
\]

The true global masses are
\[
\boxed{
P=\sum_qm_q^2p_q,
\qquad
K=\sum_qm_q^2j_q.
}
\tag{6}
\]

No row population is replaced by a crossed-row population.

---

## 2. Critical global ratio forces one critical center

Because all summands are nonnegative,
\[
\frac PK
=
\frac{\sum_qm_q^2j_q\,(p_q/j_q)}
{\sum_qm_q^2j_q}
\]
is a weighted average of the local ratios \(p_q/j_q\) over centers with
\(j_q>0\).

Therefore there exists a physical center \(q_*\) such that
\[
\boxed{
\frac{p_{q_*}}{j_{q_*}}
\ge
\frac PK.
}
\tag{7}
\]

On the edge-uniform matching-cover branch,
\[
\frac KP
\le
n^{-2+\varepsilon+o(1)},
\]
hence
\[
\boxed{
\frac{p_{q_*}}{j_{q_*}}
\ge
n^{2-\varepsilon-o(1)}.
}
\tag{8}
\]

This is already a genuine local inverse: a single center attains the
near-maximal two-port/edge-square ratio.

---

## 3. Convert the local weighted ratio to actual walk count

By the dyadic bounds (1),
\[
p_q
\le
\frac{W_q}{H^2}.
\tag{9}
\]

Also
\[
j_q
\ge
\frac{d_q}{4H^2}.
\tag{10}
\]

Therefore
\[
\frac{p_q}{j_q}
\le
4\frac{W_q}{d_q}.
\tag{11}
\]

For \(q=q_*\), (8) gives
\[
\boxed{
W_{q_*}
\ge
\frac14
n^{2-\varepsilon-o(1)}d_{q_*}.
}
\tag{12}
\]

But every retained walk is an ordered pair of distinct port neighbors, so
trivially
\[
W_q\le d_q^2.
\tag{13}
\]

Combining (12) and (13),
\[
\boxed{
d_{q_*}
\ge
n^{2-\varepsilon-o(1)}.
}
\tag{14}
\]

Insert this back into (12):
\[
\boxed{
W_{q_*}
\ge
n^{4-2\varepsilon-o(1)}.
}
\tag{15}
\]

The absolute fixed-level record count is only \(n^{2+o(1)}\), so (14)--(15)
are near-maximal: \(q_*\) is adjacent to almost the entire available
fixed-level record population and almost all ordered neighbor pairs survive
the cross-code/port restrictions at power scale.

---

## 4. Pigeonhole the physical ordered boundary

Every retained two-port walk has one ordered physical boundary pair
\[
\beta=(a,b)\in A\times A.
\]

There are at most
\[
n^2
\]
such pairs.

Write
\[
\mathcal W_{q,\beta}
=
\{W\in\mathcal W_q:\partial W=\beta\}.
\]

From (15),
\[
\sum_\beta|\mathcal W_{q_*,\beta}|
=
W_{q_*}
\ge
n^{4-2\varepsilon-o(1)}.
\]

Hence one ordered physical boundary \(\beta_*=(a_*,b_*)\) satisfies
\[
\boxed{
|\mathcal W_{q_*,\beta_*}|
\ge
n^{2-2\varepsilon-o(1)}.
}
\tag{16}
\]

Every object counted in (16) is an **actual retained C02 two-port walk**:

- same exact original level \(t\);
- same physical center record \(q_*\);
- same ordered graph boundary \((a_*,b_*)\);
- opposite deterministic ports;
- distinct C02 codes;
- original reciprocal-row weights;
- live B04 voltage / B09 quotient-phase provenance.

Thus (16) is a common-boundary physical book, not an abstract graph
pigeonhole.

---

## 5. Root-private versus conflict branch survives

C02 checkpoint 23 attaches to every retained walk the exact conflict flag:
the two crossed B04 edges either share only their intended graph root or
have an additional selected-root intersection.

Split
\[
\mathcal W_{q_*,\beta_*}
=
\mathcal W_{\rm private}
\sqcup
\mathcal W_{\rm conflict}.
\]

At least one side has size
\[
\boxed{
\ge
\frac12n^{2-2\varepsilon-o(1)}.
}
\tag{17}
\]

Therefore critical saturation routes to one of two already-typed physical
successors.

### Internally private fixed-center book

There are \(n^{2-2\varepsilon-o(1)}\) two-edge B04 walks for which the two
crossed edges of each **individual walk** share only their intended graph
root.

This does **not** imply pairwise root privacy between different walks.
Indeed, fixing the center record fixes the center port roots and companion
roots, so those roots are reused throughout the book.

The correct successor is therefore a rooted-book theorem: either thin the
book to a large family whose *additional* outer/hidden roots are pairwise
private after treating the fixed center-root set as an allowed common core,
or show that cross-arm reuse of some further root has power-large
multiplicity and route that repeated-root carrier to the existing rooted /
shared-root machinery.

### Conflict book

There are \(n^{2-2\varepsilon-o(1)}\) walks with an additional selected-root
equality.

The role partition is finite.  Pigeonholing the repeated role gives a
power-large repeated-root carrier, exactly the branch C02 checkpoint 23
routes back to the row-normalized shared-root / rooted-fan machinery.

No untyped cardinality branch remains.

---

## 6. Quantitative stability formulation

The proof can be read contrapositively.

Fix \(\eta>0\).  If every physical center satisfies
\[
W_q
<
n^{4-\eta}
\]
or, more invariantly,
\[
\frac{p_q}{j_q}
<
n^{2-\eta/2+o(1)},
\]
then the weighted average (7) gives
\[
\frac PK
<
n^{2-\eta/2+o(1)}.
\]

Equivalently,
\[
\frac KP
>
n^{-2+\eta/2-o(1)}.
\]

So the true \(p^{-1}\) edge-uniform ratio cannot be approached without a
near-maximal fixed-center walk book.

This is the desired stability statement below the physical \(n^4\) line:
the only near-extremizers are forced into an explicit rooted/common-boundary
physical structure.

---

## 7. Relation to the critical dyadic ledger

The integrator's current comparison is
\[
\rho S_{G,H}GH\ll n^{4+o(1)}.
\]

The theorem above explains the equality mechanism on the operator side.
The critical \(n^4\) line corresponds to near-saturation of
\[
P\lesssim n^2K.
\]

Near equality forces the fixed-center book (16).  Thus the critical line is
not a featureless ambient maximum: it has a concrete inverse image in the
physical two-port carrier.

This is exactly the kind of stability/inverse theorem requested by the
current handoff.

---

## 8. Next

Use (17) immediately.

1. On the internally-private branch, treat the fixed center-record roots as
   an allowed common core and run a **cross-arm outer-root conflict
   dichotomy**.  Only after obtaining pairwise privacy outside that fixed
   core may the usual theta/return machinery be invoked.
2. On either the original conflict branch or a cross-arm repeated-root
   branch, retain the repeated physical role and compare its reciprocal-row
   mass with the already-paid rooted/shared-root sector.
3. Preserve the existing physical voltage/character labels before any
   positivity.  Do not introduce a new projector.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
