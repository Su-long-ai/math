# C03 checkpoint 79 — critical fixed-center localization makes the native A01 difference state a legal zero-mode vertex coordinate

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED zero-mode operator-order bridge. Scalar eighth remains OPEN at the rooted split-product projection.

Checkpoint 74 proves that C01's full-frequency cross-\(\delta\) Gram theorem
cannot be inserted after the scalar switching sum has projected to
\[
\gamma=0.
\]
Its absolute pair-score equalities are supplied by genuine
\(\gamma\)-orthogonality and cannot be restored afterwards.

The native A01 quartic provides a different route which is legal at the
scalar zero mode.

Let
\[
f(C,A,B)
\]
be the genuine first-prime three-code measure and
\[
b=f*\widetilde f
\]
its additive autocorrelation.  The native dual-hyperbola quartic acts on
the **difference state**
\[
d=(c,a,b)
=
(\Delta C,\Delta A,\Delta B)
\]
and its split-product projection
\[
\boxed{
\pi(d)=(c,w),\qquad w=ab.
}
\tag{1}
\]

Globally, the map from one physical record into all of its differences is
a replication map and cannot be treated as an isometry.

On the critical fixed-center inverse carrier this obstruction disappears.

Fix the physical center record \(q_*\).  For every retained outer record
\(s\), define
\[
\boxed{
d_{q_*}(s)
=
\mathfrak c(s)-\mathfrak c(q_*),
\qquad
\mathfrak c(q)=(C(q),A(q),B(q)).
}
\tag{2}
\]

A01's three-code physical fibre is at most \(36\), hence
\[
\boxed{
d_{q_*}(s)=d_0
\Longrightarrow
\#\{s\}\le36M^{o(1)}.
}
\tag{3}
\]

Therefore the analysis map
\[
s\mapsto d_{q_*}(s)
\]
has \(L^2\) norm \(O(M^{o(1)})\), with the original reciprocal-row weight,
boundary labels, B04/B09 data and exact lifts retained as Hilbert
coordinates.

Thus, **after the stability inverse has fixed one real center**, the full
native difference state may be kept through the scalar \(\gamma=0\)
branch at zero exponent cost.

No switching-frequency projector is reintroduced.

## 1. Native quartic at the difference-state level

C01 rewrites the positive nonzero-axis part of the native A01 quartic as
\[
\boxed{
\sum_{c\in\mathbf F_p}
\sum_{w\ne0}
B(c,w)B(-c,w),
}
\tag{4}
\]
where
\[
B(c,w)
=
\sum_{\substack{a,b\ne0\\ab=w}}
b(c,a,b).
\tag{5}
\]

This is the exact physical energy of the joint label
\[
(\Delta C,\Delta A\Delta B).
\]

It does not require equality of four absolute pair scores.

Hence (4) remains correctly typed on the scalar zero-mode branch.

## 2. Fixed center removes the first autocorrelation copy loss

Globally,
\[
b(d)
=
\sum_x f(x)f(x-d)
\]
allows every state \(x\) to copy into many difference labels.

After fixing \(q_*\), only the rooted pairs
\[
(q_*,s)
\]
remain.

The rooted difference is deterministic:
\[
d=d_{q_*}(s).
\]

Define
\[
(\mathcal A_{q_*}F)(d)
=
\sum_{s:d_{q_*}(s)=d}F(s).
\tag{6}
\]

By (3),
\[
\boxed{
\|\mathcal A_{q_*}\|_{2\to2}
\le
6M^{o(1)}.
}
\tag{7}
\]

The adjoint synthesis map obeys the same bound.

So the dangerous global arrow
\[
f\mapsto f*\widetilde f
\]
becomes a bounded rooted relabeling on the critical book.

## 3. Critical saturation gives near-full rooted difference support

The fixed-center critical inverse has
\[
|N(q_*)|
\ge
n^{2-\varepsilon-o(1)}
\tag{8}
\]
outer records before the fixed-boundary refinement.

By (3),
\[
\boxed{
\#\{
d_{q_*}(s):s\in N(q_*)
\}
\ge
n^{2-\varepsilon-o(1)}.
}
\tag{9}
\]

At
\[
p=n^{2+o(1)},
\]
this is exponent-near-full support in the three-dimensional difference
code image.

After the fixed-boundary localization, a port with
\[
K\ge n^{1-\varepsilon-o(1)}
\]
outer records still has
\[
\boxed{
K M^{-o(1)}
}
\tag{10}
\]
distinct full difference states.

## 4. Safe rooted split-product dichotomy

The only many-to-one map still present is
\[
\pi(c,a,b)=(c,ab).
\]

Let \(S\) be any rooted family of \(K\) retained outer records with distinct
full difference states up to \(M^{o(1)}\) multiplicity.

For a threshold \(R\ge1\), one has the exact alternative:

### Broad product projection
\[
\boxed{
|\pi(d(S))|
\ge
M^{-o(1)}\frac K R;
}
\tag{11}
\]

or

### One hyperbola-rich rooted cell
there exists
\[
(c_0,w_0)
\]
containing at least
\[
\boxed{
R M^{-o(1)}
}
\tag{12}
\]
distinct full difference states
\[
(c_0,a,b),\qquad ab=w_0.
\]

This is only pigeonhole on the deterministic rooted labels; no spectral
gain is claimed.

Taking
\[
R=K^{1/2}
\]
gives
\[
\boxed{
\text{either }|\pi(d(S))|\ge K^{1/2-o(1)},
\quad
\text{or one }(c,w)\text{ cell contains }K^{1/2-o(1)}
\text{ distinct hyperbola parameters.}
}
\tag{13}
\]

## 5. Hyperbola-rich means genuine parameter richness

On a nonzero product cell
\[
ab=w_0\ne0,
\]
the value of \(a\) determines
\[
b=w_0a^{-1}.
\]

Thus distinct full difference states in one fixed
\[
(c_0,w_0)
\]
cell have distinct \(a\)-values and distinct \(b\)-values, up to the bounded
physical code fibre already paid in (3).

So the concentrated branch of (13) is not an unstructured collision.  It is
a rooted family of many points on one exact dual hyperbola:
\[
\boxed{
(a,b)=(a,w_0/a).
}
\tag{14}
\]

This is precisely the geometry on which A01's dual-hyperbola scaling
parameter
\[
\lambda
\]
acts.

## 6. Why this does not reintroduce the illegal full-frequency theorem

The coordinate \(c=\Delta C\) in (1) is a deterministic difference label of
the rooted physical record.

We are **not** averaging over a new additive frequency \(\gamma\).

Likewise retaining
\[
(a,b)
\]
or
\[
(c,w)
\]
as Hilbert labels spends no \(p^{-1}\) normalization.

Thus checkpoint 79 is compatible with checkpoint 74:

- full-frequency absolute-score Gram remains closed but separate;
- scalar zero-mode is handled through rooted **difference states**, not
  restored absolute scores.

## 7. Interaction with the clean-core/rooted split

C08's critical fixed-center book further yields either:

1. a clean-core family;
2. a repeated-root/rooted fan.

The difference-state analysis (7) is stable under arbitrary deletion.

Hence both branches may retain the full difference code simultaneously with:

- full B04 correspondence/unit-germ colours on the clean-core side;
- rooted \((\rho,\xi)\) and defect colours on the repeated-root side.

This is the first common zero-mode coordinate shared by both critical
branches.

## 8. Exact remaining zero-mode question

The scalar native quartic depends only on the projection
\[
(c,a,b)\mapsto(c,ab).
\]

Therefore the rooted critical obstruction is now sharply reduced to:

> Can an exponent-near-full physical rooted difference set concentrate
> strongly on only a small menu of split-product labels
> \[
> (c,ab)?
> \]

If not, the native quartic obtains broad physical label support.

If yes, checkpoint 79 forces a large exact hyperbola family (14) at one
physical center, which must be classified using the already-retained B04
full-series / cofactor / rooted-return structure.

No further record-to-difference replication theorem is needed.

## 9. Verdict

**PROVED:** after the critical inverse fixes a physical center, the full A01
three-code difference is a bounded-fibre vertex relabeling.

**LEGAL at \(\gamma=0\):** retain
\[
(\Delta C,\Delta A,\Delta B)
\]
as a deterministic physical coordinate.

**ONLY remaining many-to-one map:** the native split-product projection
\[
(\Delta C,\Delta A,\Delta B)
\mapsto
(\Delta C,\Delta A\Delta B).
\]

**NEXT:** classify the rooted hyperbola-rich branch or prove broad
split-product support.
