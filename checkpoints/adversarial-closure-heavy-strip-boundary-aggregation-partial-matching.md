# Adversarial closure verifier — root-private heavy strips make the C08 boundary aggregation a partial matching

**Branch:** \`research/adversarial-closure-latest-four-route-20261204\`  
**Status:** proved same-carrier aggregation collapse on the canonical root-private synchronized heavy strip. The unrestricted scalar eighth remains OPEN.

The latest spectral audit isolates one exact typed obstruction between the raw physical transition theorem and the C08 port operator.

A physical port atom is

\[
e=(r,s)
\]

with center record \(r\), outer/neighbor record \(s\), exact reciprocal-row coefficient

\[
\alpha_e=\frac1{N_rN_s},
\]

and a physical graph-boundary root

\[
a(e)=a(r,s).
\]

The C08 port first applies the coherent aggregation

\[
\mathcal B:(r,s)\longmapsto(a(r,s),r),
\]

so one boundary-center cell is

\[
E_{a,r}
=
\{(r,s):a(r,s)=a\}.
\]

On an arbitrary physical source this cell may contain many \(s\)'s, and the exact aggregation loss is measured by

\[
L_{a,r}
=
\frac1{N_r}
\sum_{s:a(r,s)=a}\frac1{N_s}
\]

and by the effective joint-label support

\[
R_{a,r}^{\rm port}
=
\frac{L_{a,r}^2}
{\sum_{h,q}A_{a,r}(h,q)^2}.
\]

A diffuse cell can therefore lose a full support factor.

On the canonical CRT heavy strip, this obstruction disappears completely.

---

## 1. Root-private heavy-strip input

Use one synchronized root-private strip

\[
\mathcal B
=
\{R_1,\ldots,R_K\}
\]

from the zero-curl heavy-strip theorem.

The defining physical property is

\[
\boxed{
R_j\ne R_k
\Longrightarrow
\operatorname{Roots}(R_j)
\cap
\operatorname{Roots}(R_k)
=
\varnothing.
}
\tag{1}
\]

Every \(R_j\) is a genuine four-root record on the same exact nonzero level.

The strip-to-two-port theorem then fixes a deterministic port convention.

For every ordered pair of distinct leaves

\[
(r,s)\in\mathcal B^2,
\qquad r\ne s,
\]

the port construction produces one physical crossed transition at the chosen port, and its graph-boundary root

\[
\boxed{
a(r,s)
\in
\operatorname{Roots}(s).
}
\tag{2}
\]

This is a literal physical root of the outer record \(s\), not a residue label or an auxiliary boundary coordinate.

All common-boundary four-edge words later used by C08 are built from these same atoms.

---

## 2. Fixed \((a,r)\) determines the outer book leaf

Fix a center leaf

\[
r\in\mathcal B
\]

and a physical boundary root \(a\).

Suppose two retained port atoms satisfy

\[
(r,s_1),
\qquad
(r,s_2),
\]

with

\[
a(r,s_1)=a(r,s_2)=a.
\]

By (2),

\[
a\in\operatorname{Roots}(s_1)
\]

and

\[
a\in\operatorname{Roots}(s_2).
\]

Root privacy (1) therefore gives

\[
\boxed{s_1=s_2.}
\tag{3}
\]

Hence every C08 boundary-center cell on the book obeys

\[
\boxed{
|E_{a,r}|\le1.
}
\tag{4}
\]

If one keeps a fixed finite menu of physical role conventions instead of one deterministic port choice, the same argument gives \(O(1)\) multiplicity, with the constant equal only to the role-menu size.  There is no \(K,n,p\), or row-population factor.

---

## 3. Exact boundary-analysis norm

On the deterministic strip, a nonempty cell contains one edge \(e=(r,s)\).

Therefore

\[
L_{a,r}
=
\alpha_e
=
\frac1{N_rN_s}.
\tag{5}
\]

The boundary analysis map

\[
(\mathcal Bh)(a,r)
=
\sum_{e\in E_{a,r}}\alpha_e h_e
\]

is thus a weighted partial matching.

For that one cell,

\[
|(\mathcal Bh)(a,r)|^2
=
\alpha_e^2|h_e|^2,
\]

while the edge Hilbert norm contributes

\[
\alpha_e|h_e|^2.
\]

Consequently

\[
\boxed{
\|\mathcal B\|^2
=
\max_{e\in E(\mathcal B)}
\alpha_e
}
\tag{6}
\]

on the retained heavy-strip port source.

This is exactly the intrinsic atom weight.  There is no additional coherent-fibre amplification.

---

## 4. The port effective-support loss is exactly one

Refine one cell by the genuine joint physical label

\[
(\zeta(e),\nu(e)).
\]

Because the cell has only one physical atom, one label cell has mass

\[
A_{a,r}(h,q)=\alpha_e
\]

and all others vanish.

Hence

\[
\sum_{h,q}A_{a,r}(h,q)^2
=
\alpha_e^2
=
L_{a,r}^2.
\]

Therefore

\[
\boxed{
R_{a,r}^{\rm port}=1
}
\tag{7}
\]

for every nonempty deterministic heavy-strip cell.

With a fixed \(O(1)\) role menu,

\[
R_{a,r}^{\rm port}=O(1).
\]

So the diffuse-boundary extremizer from the general spectral audit is **impossible on the canonical root-private heavy strip**.

---

## 5. Complete Haar square is lossless at the boundary projection

The C08 port entry is

\[
X_{\xi,\chi}(a,r)
=
\sum_{s:a(r,s)=a}
\frac1{N_rN_s}
e_p(\xi\zeta(r,s))
\chi(\nu(r,s)).
\]

On the root-private deterministic strip, this sum contains at most one term.

Therefore pointwise

\[
\boxed{
|X_{\xi,\chi}(a,r)|^2
=
\sum_{s:a(r,s)=a}
\frac1{N_r^2N_s^2}.
}
\tag{8}
\]

Averaging over \((\xi,\chi)\) introduces no support loss because there is no nontrivial coherent sum left inside one boundary cell.

Equivalently, the general identity

\[
\frac1{p(p-1)}
\sum_{\xi,\chi}
|X_{\xi,\chi}(a,r)|^2
=
\frac{L_{a,r}^2}{R_{a,r}^{\rm port}}
\]

specializes to

\[
\alpha_e^2.
\]

Thus the positive-versus-\(\ell^2\) boundary aggregation obstruction is absent on this carrier.

---

## 6. Compatibility with the heavy-strip positive lower

The same canonical strip already supports the theorem

\[
\text{positive pair source}
\to
\text{genuine q-native nonprincipal variance}
\to
\text{complete-projector Haar refinement}
\]

with one common Haar tuple satisfying both

\[
F(\boldsymbol\eta_*)\gg Q_2
\]

and

\[
\|K_{\boldsymbol\eta_*}\|
\le
L_\varepsilon
\sqrt{B\beta}\,
(B/\beta)^\varepsilon.
\]

The present note uses the **same ordered leaf-pair atoms**.

No new thinning, root choice, prime, character, or row normalization is introduced.

Hence the general spectral objection

\[
\text{raw transition signed mass}
\not\Rightarrow
\text{C08 boundary signed mass}
\]

does not apply to the canonical root-private heavy-strip reservoir through an effective-support factor.

The physical boundary pushforward is already injective on outer leaves.

---

## 7. Why this does not contradict the large common-boundary reservoir

The strip-to-two-port theorem also proves that for fixed outer leaves

\[
(s,u)
\]

and varying center \(r\), the ordered boundary pair

\[
(a_r,b_r)
\]

takes at most sixteen values.

This gives large **common-boundary amplification across different centers**.

There is no contradiction with (4).

The two statements fix different coordinates:

- C08 boundary aggregation fixes the center \(r\) and boundary root \(a\), then varies the outer record \(s\);
- the positive common-boundary reservoir fixes the outer records \((s,u)\), then varies the center \(r\).

Root privacy makes the first map injective and simultaneously permits the second map to be highly many-to-one.

This distinction is essential.

---

## 8. What is now closed on the heavy-strip route

The following former gates are now target-safe on the same canonical reservoir:

1. root-private synchronized strip extraction;
2. \(\Omega(K^4)\) clean common-boundary four-edge words;
3. genuine q-native nonprincipal positive lower;
4. complete-projector Haar refinement;
5. simultaneous choice of one Haar tuple with lower + near-square-root upper;
6. exact original reciprocal-row atoms;
7. C08 edge-to-boundary aggregation effective support:
   \[
   R_{a,r}^{\rm port}=1.
   \]

Therefore the heavy-strip route no longer needs a diffuse-boundary inverse theorem.

---

## 9. What still remains

This note does **not** by itself prove the final scalar contradiction.

The remaining downstream issue is the exact two-port/shared-projector synthesis:

- keep the same native character / projector Haar mode through the two-port common-boundary word;
- preserve the repeated-center reciprocal-row weight;
- apply the available closing / Schatten / all-\(\delta\) upper in the correct operator order;
- obtain a **strict quantitative gap** against the \(\Omega(K^4)\) positive reservoir.

The relevant remaining scalar ledger is closer to the existing

\[
J_t^2A_t^3
\]

two-port bound and the simultaneous near-rank-one inverse than to any boundary-support problem.

In particular no further theorem about the size of \(R_{a,r}^{\rm port}\) is needed on the canonical heavy strip.

---

## 10. Verifier verdict

**PROVED**

On a deterministic root-private synchronized heavy strip,

\[
\boxed{
(r,s)\mapsto(a(r,s),r)
}
\]

is injective in the outer leaf \(s\).

Hence

\[
\boxed{
|E_{a,r}|\le1,
\qquad
R_{a,r}^{\rm port}=1.
}
\]

**CONSEQUENCE**

The exact coherent boundary-aggregation loss isolated by the general spectral audit vanishes on the canonical heavy-strip reservoir.

**LIVE P0**

Finish the same-carrier two-port/shared-projector **strictness / weighted synthesis**.  The remaining obstruction is no longer pair-code pricing, boundary effective support, copy load, or projector-mode selection.

The unrestricted scalar eighth remains OPEN.
