# C04 checkpoint 41 — state-retained \(p^{-1}\) walk delocalization does not survive center/boundary synthesis for free

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED placement obstruction / exact synthesis target. Scalar eighth remains OPEN.

C02 \`f1604849\` and C01 \`ee9323e7\` prove an important correctly typed
physical theorem on the near-uniform \(J_t\) branch:
\[
\sum_{r,a,b,Z,Q}
T_{r,a,b}(Z,Q)^2
\ll
n^{-2+o(1)}\,\mathcal P_t^2.
\tag{1}
\]

Here \(T_{r,a,b}(Z,Q)\) is the positive mass of genuine two-port walks with

- full center record \(r\);
- ordered graph boundary \((a,b)\);
- actual walk voltage/quotient label \((Z,Q)\).

The remaining text in both checkpoints correctly says that an operator
placement/intertwining is still required.

This checkpoint proves that this warning is essential: **(1) alone cannot be
contracted to the scalar relative-label collision.**  The
\(n^{-2}\) in (1) may come entirely from dispersion in the Hilbert state
\((r,a,b)\), with no dispersion at all in \((Z,Q)\).

So near-uniform is not yet closed merely from the state-retained estimate.

---

## 1. Exact scalar synthesis

Let
\[
\mathcal G=\mathbf F_p\times\mathbf F_p^\times
\]
with group law
\[
(Z,Q)(Z',Q')=(Z+Z',QQ').
\]

For one ordered graph boundary \(b=(a_0,a_1)\), define the center-synthesized
walk measure
\[
\boxed{
\mu_b(g)=\sum_r T_{r,b}(g),
\qquad g=(Z,Q)\in\mathcal G.
}
\tag{2}
\]

The positive four-edge word measure at relative label \(h\in\mathcal G\) is
\[
\boxed{
M(h)
=
\sum_b
\sum_{g\in\mathcal G}
\mu_b(g)\mu_b(gh^{-1}).
}
\tag{3}
\]

This is exactly the untwisted version of C08 checkpoint 20:
two walks must have the same ordered graph boundary, but their center records
are synthesized before the relative label is formed.

The joint collision energy is
\[
\boxed{
\mathcal E
=
\sum_{h\in\mathcal G}M(h)^2.
}
\tag{4}
\]

Equivalently, Fourier/Plancherel gives C08's exact
\[
\mathcal E
=
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|K_{\xi,\chi}\|_{HS}^4.
\]

Thus the synthesis map needed after (1) is not the orthogonal inclusion
\[
(r,b,g)\mapsto(r,b,g).
\]
It is the nonlinear operation
\[
\{T_{r,b}\}_r
\longmapsto
\left(\sum_rT_{r,b}\right)
*
\left(\sum_r\widetilde T_{r,b}\right),
\tag{5}
\]
followed by summation over \(b\).

---

## 2. Sharp abstract countermodel

Let
\[
N=n^2
\]
and take \(N\) distinct Hilbert states
\[
r_1,\dots,r_N
\]
on one fixed ordered boundary \(b_0\).

Choose one single physical-label symbol
\[
g_0\in\mathcal G.
\]

Put
\[
T_{r_i,b_0}(g)
=
\begin{cases}
1/N,&g=g_0,\\
0,&g\ne g_0.
\end{cases}
\tag{6}
\]

Then the total walk mass is
\[
\mathcal P=1.
\]

The state-retained collision is
\[
\sum_{r,b,g}T_{r,b}(g)^2
=
N\cdot N^{-2}
=
\boxed{n^{-2}}.
\tag{7}
\]

So (1) is saturated at exactly the desired \(p^{-1}\) scale.

But after center synthesis,
\[
\mu_{b_0}(g_0)=1.
\]
Hence every four-edge word has relative label
\[
h=e_{\mathcal G}.
\]

Therefore
\[
M(e_{\mathcal G})=1,
\qquad
M(h)=0\quad(h\ne e_{\mathcal G}),
\]
and
\[
\boxed{
\mathcal E=1.
}
\tag{8}
\]

The entire \(n^{-2}\) saving in (7) disappears.

This model does not claim to be a physical cubic configuration.  Its role is
logical and exact:

\[
\boxed{
\text{state-retained collision delocalization}
\not\Rightarrow
\text{relative-label collision delocalization}.
}
\tag{9}
\]

Any valid placement theorem must use additional physical information linking
the state variables to the joint label.

---

## 3. Boundary dispersion alone is also insufficient

One may instead put one state on each of \(N=n^2\) different boundaries,
again with the same \(g_0\).

Then (7) is unchanged.

Now words only pair inside one boundary, so the total word mass is smaller,
but every surviving word still has the same relative label.

Thus boundary diversity can reduce the **amount** of positive word mass, but
does not by itself spread that mass over \((H,\nu)\).

This is why C08's common-boundary Cauchy lower and C02's walk-cell
delocalization must be compared on the same weighted carrier rather than
multiplied as independent savings.

---

## 4. The exact missing center/boundary coherence quantity

For each boundary \(b\) and Fourier character
\[
\gamma=(\xi,\chi)\in\widehat{\mathcal G},
\]
put
\[
\widehat T_{r,b}(\gamma)
=
\sum_gT_{r,b}(g)\gamma(g).
\]

C08's synthesized twisted boundary entry is
\[
\boxed{
K_\gamma(b)
=
\sum_r \widehat T_{r,b}(\gamma)
}
\tag{10}
\]
(up to the already-fixed cross-code signs/unit phases).

The final energy is
\[
\boxed{
\mathcal E
=
\mathbb E_\gamma
\left(
\sum_b |K_\gamma(b)|^2
\right)^2.
}
\tag{11}
\]

By contrast, (1) is equivalent by Plancherel to control of
\[
\boxed{
\mathbb E_\gamma
\sum_{r,b}
|\widehat T_{r,b}(\gamma)|^2.
}
\tag{12}
\]

So the only remaining near-uniform placement problem is now exactly the
difference between (11) and (12):

\[
\boxed{
\text{control coherent synthesis }
\sum_r\widehat T_{r,b}(\gamma)
\text{ uniformly on average in the same }\gamma.
}
\tag{13}
\]

No further fixed-\((r,b,Z,Q)\) fibre theorem can solve (13).

---

## 5. A quantitative coherence factor

Define
\[
\mathfrak C(\gamma,b)
=
\frac{
\left|\sum_r\widehat T_{r,b}(\gamma)\right|^2
}{
\sum_r|\widehat T_{r,b}(\gamma)|^2
}
\tag{14}
\]
whenever the denominator is nonzero.

Then
\[
1\le \mathfrak C(\gamma,b)\le
\#\{r:T_{r,b}\ne0\}.
\]

Equation (11) may be written
\[
\mathcal E
=
\mathbb E_\gamma
\left(
\sum_b
\mathfrak C(\gamma,b)
\sum_r|\widehat T_{r,b}(\gamma)|^2
\right)^2.
\tag{15}
\]

Therefore a sufficient near-uniform placement theorem is not another
pointwise walk fibre, but an averaged bound of the form
\[
\boxed{
\mathbb E_\gamma
\left(
\sum_b
\mathfrak C(\gamma,b)E_{\gamma,b}
\right)^2
\le
n^{o(1)}
\mathbb E_\gamma
\left(
\sum_bE_{\gamma,b}
\right)^2,
}
\tag{16}
\]
where
\[
E_{\gamma,b}
=
\sum_r|\widehat T_{r,b}(\gamma)|^2.
\]

C01's dimension audit already proves that
\(\mathfrak C\) cannot be bounded pointwise by \(M^{o(1)}\) using only
\((Z,Q)\): the reverse center fibre is generically positive-dimensional.

Hence (16) must be genuinely aggregate or must use a third center-sensitive
physical invariant present before positivity.

---

## 6. Relation to the C03 graph-support obstruction

C03 checkpoint 53 gives a different sharp model:
joint labels can lie on a graph
\[
\nu=f(H)
\]
while both coordinate projections are individually rich.

Checkpoint 41 shows the orthogonal complementary failure mode:
even if the walk atoms are numerous in the full
\[
(r,b,Z,Q)
\]
state space, their label component \((Z,Q)\) can remain completely coherent
after state synthesis.

Thus a correct final \(p^{-1}\) theorem must rule out **both**:

1. state-only delocalization with label coherence;
2. graph-supported two-dimensional label failure.

This is precisely why the final theorem has to be an operator/aggregate
center-label expansion theorem, not a count of local fibres.

---

## 7. Immediate successor

There are two currently physical ways to attack (13).

### A. Same-frequency row-triple Sidon

C02 \`06538a11\` proves a weighted Sidon inequality for the two ports at the
**same actual** \((\xi,\chi)\).  It acts after row labels are fixed and so is
a natural candidate to control the coherence factor during row synthesis.

The missing theorem is a row-weighted direct-sum/Schur estimate which sums
the fixed-row-triple Sidon bounds without copying one center record into
power-many row states.

### B. Third exact center-sensitive path coordinate

C01's all-unity exact germ supplies the Heisenberg coordinates
\[
(V_1,V_2,V_3),
\]
with generic rank three on a three-edge physical path and a two-sided
\(M^{o(1)}\) exact-germ colour.

If a third coordinate can be retained in the **actual two-port operator**
before the center sum, it can cut the one-dimensional reverse-center fibre
identified by C01.  It cannot be inserted as an artificial projector after
positivity.

These are now the exact two near-uniform successors.

---

## 8. Verdict

**PROVED obstruction:** the new \(n^{-2}\) state-retained walk-label
delocalization does not by itself close the near-uniform branch.

**PROVED exact target:** the remaining placement is the averaged coherent
center/boundary synthesis (13)--(16).

**DO NOT CLAIM:** that \`f1604849\` / \`ee9323e7\` already supplies the
missing \(p^{-1}\) in C08's final joint collision.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
