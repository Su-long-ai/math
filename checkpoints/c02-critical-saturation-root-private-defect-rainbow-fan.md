# C02 checkpoint — critical pair saturation forces a root-private, defect-rainbow fixed-level fan

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED structural inverse from the physical \(n^4\) critical line to a rooted petal carrier. Scalar eighth remains OPEN.

The preceding C02 checkpoints show that a block surviving near the new
edge-uniform critical line must contain
\[
R\ge n^{2-\varepsilon-o(1)}
\]
clean physical records at one fixed nonzero exact level \(t\), and that
every fixed ordinary defect \(h\) supports only \(nM^{o(1)}\) records
globally.

This checkpoint upgrades that global statement to a **single rooted
physical carrier**.

For any such record family \(\mathcal R\), there exists

- one physical root \(x_*\);
- one fixed record role of \(x_*\);
- a subfamily \(\mathcal F\subset\mathcal R\)

such that
\[
\boxed{
|\mathcal F|
\ge n^{1-\varepsilon-o(1)},
}
\tag{1}
\]
every two records in \(\mathcal F\)

- share exactly the root \(x_*\);
- are otherwise physically root-disjoint;

and their exact ordinary defects are pairwise distinct:
\[
\boxed{
q\ne q'
\quad\Longrightarrow\quad
h(q)\ne h(q').
}
\tag{2}
\]

Thus near-critical pair saturation automatically enters a
**root-private, \(h\)-rainbow fan** at the same exact nonzero level.

No weighted cycle extraction or new projector is used.

---

## 1. A root of degree \(R/n\)

Every clean four-root record has four physical endpoints.  Summing physical
root incidences over \(\mathcal R\),
\[
\sum_{x\in A} d(x)=4R.
\]
Hence some physical root \(x_*\) has
\[
d(x_*)\ge \frac{4R}{n}.
\tag{3}
\]

There are only four record roles, so after fixing one role of \(x_*\) we
retain a rooted family \(\mathcal F_0\) with
\[
\boxed{
|\mathcal F_0|
\gg \frac{R}{n}
\ge n^{1-\varepsilon-o(1)}.
}
\tag{4}
\]

All records remain at the same exact level \(t\).

---

## 2. Two fixed physical roots have subpower record codegree

Fix \(x_*\) in its chosen role and fix another physical root \(y\ne x_*\)
in any one of the other three roles.

The remaining two roots satisfy one prescribed binary cubic equation.

Depending on the two free signs this is either
\[
P_\kappa(u)-P_\kappa(v)=L
\]
or
\[
P_\kappa(u)+P_\kappa(v)=L.
\]

For the difference case, \(L=0\) would force \(u=v\) on the retained
monotone/positive tail and is excluded by four-distinctness.  Thus every
actual difference completion has \(L\ne0\).

For the sum case the standard binary cubic two-sum factorization applies
directly.

Hence uniformly
\[
\boxed{
\#\{q\in\mathcal F_0:y\in V(q)\}
\le M^{o(1)}.
}
\tag{5}
\]

This is true for each of the three outer roles; the finite role constant is
harmless.

---

## 3. Greedy root-private petal extraction

Choose one record \(q\in\mathcal F_0\).

Besides the common root \(x_*\), it has three outer roots.  By (5), all
records of \(\mathcal F_0\) sharing any one of those outer roots form a set
of size at most
\[
M^{o(1)}.
\]

Therefore selecting \(q\) and deleting every record that shares an outer
root with it removes only
\[
M^{o(1)}
\]
records.

Greedy iteration yields a subfamily \(\mathcal F_1\subset\mathcal F_0\)
with
\[
\boxed{
|\mathcal F_1|
\ge M^{-o(1)}|\mathcal F_0|
\ge n^{1-\varepsilon-o(1)}
}
\tag{6}
\]
such that distinct records in \(\mathcal F_1\) intersect physically only at
the common root \(x_*\).

Equivalently, after deleting the center, the three-root petals are pairwise
disjoint.

---

## 4. Fixed rooted defect has subpower multiplicity

The proof of
\`c02-fixed-level-ordinary-defect-spread.md\`
is stronger after \(x_*\) is already fixed.

For fixed
\[
x_*,\quad t,\quad h,
\]
the remaining signed triple has fixed ordinary sum and fixed cubic sum.
The exact identity
\[
S^3-V
=
3(u_1+u_2)(u_1+u_3)(u_2+u_3)
\]
has nonzero right-hand factors on the clean four-distinct positive branch.

Therefore
\[
\boxed{
\#\{q\in\mathcal F_1:h(q)=h\}
\le M^{o(1)}.
}
\tag{7}
\]

Colour the records of \(\mathcal F_1\) by \(h\).  Taking one representative
from every colour loses only \(M^{o(1)}\), giving
\[
\mathcal F\subset\mathcal F_1
\]
with
\[
\boxed{
|\mathcal F|
\ge n^{1-\varepsilon-o(1)}
}
\tag{8}
\]
and pairwise distinct exact defects.

This proves (1)--(2).

---

## 5. Weighted dyadic form

On one dyadic original-row block, every retained record weight is comparable
within the relevant row scale.  Hence the greedy extraction above loses
only the same \(M^{o(1)}\) factor in total reciprocal-row mass.

In particular, a near-critical dyadic block does not merely contain an
unweighted sunflower hidden in negligible coefficients: one may choose the
rooted petal carrier from a dyadic weighted subblock preserving its
polynomial exponent.

---

## 6. Relation to the existing C08/A05 machinery

The carrier produced here has exactly the structural properties repeatedly
requested by the current integrator handoff:

- one genuine fixed nonzero level \(t\);
- one physical root anchor;
- polynomially many petals;
- pairwise private outer roots;
- an exact \(h\)-rainbow edge colour.

Thus the edge-uniform critical-line branch can no longer remain an abstract
near-\(n^4\) pair-count extremizer.  It is forced into the same kind of
root-private/petal-disjoint physical geometry used by the C08 theta /
supergraph / return machinery.

What remains is a **typed transfer** from each four-root petal record to the
native A05/B04 edge or two-port state used by those theorems, preserving
the original row weight and avoiding a role-switch replication loss.

---

## 7. Successor

Use \(x_*\) as the deterministic physical anchor in the already-integrated
B03/C04 anchored code.

For the fan \(\mathcal F\):

1. assign the native A05/B04 role using the fixed record role of \(x_*\);
2. retain the exact defect \(h\) as a rainbow colour;
3. use C02's fixed-\((p,t,a,U,h,\Omega_{\rm det})\) absolute local code;
4. either obtain a bounded-length root-private cycle/theta with a genuine
   non-coboundary B04 voltage, or prove that failure of the role-switch map
   forces a paid shared-root / repeated-role branch.

The next task is therefore no longer to seek a strict point-count below
\(n^2\): near-saturation already supplies the structural carrier needed for
the nonlinear inverse route.

No global STATUS.md or HANDOFF.md edit is made.
