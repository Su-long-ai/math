# Shared-character diagonal projection preserves the heavy-strip A03 Schatten-4 gain

**Branch:** research/main-three-record-primitive-determinant-20261204  
**Date:** 2026-12-04  
**Status:** PROVED the diagonal/anti-diagonal shared-character placement theorem for the full Mellin Hilbert space. The unrestricted scalar eighth remains **OPEN**.

The incidence heavy-strip branch proved a genuine rooted A03 Bessel
strictness:

\[
\|\mathsf A D_a\|_{S_4}^4
\ll
a_{\rm typ}^4 K^{7/3+o(1)}
\tag{1}
\]

instead of the support-blind \(K^3\) fourth-power scale.

After the normalized Mellin transform in the physical split-product label
\(w=\Delta A\Delta B\), the same bound holds on the complete character
Hilbert space by unitary invariance.

That note left as a successor the problem of passing the gain to the
**same physical character on two ports** without treating the two character
coordinates as independent.

This placement is in fact an orthogonal diagonal (or anti-diagonal)
projection of the tensor product of the two complete Mellin Hilbert spaces.
Therefore every Schatten norm is contractive, and the two one-port
\(S_4\) gains multiply lawfully.

No character pigeonhole and no second physical character are introduced.

## 1. One-port full-character operators

Let the two synchronized physical ports be \(L,R\).

For port \(i\in\{L,R\}\), let

\[
\mathsf A_iD_i:
\mathsf H_i^{\rm edge}
\longrightarrow
\ell^2(J_i\times\mathbf F_p^\times)
\]

be the rooted physical split-product Bessel map with its genuine dyadic
square-root row amplitudes.

Let

\[
\mathcal U_i:
\ell^2(J_i\times\mathbf F_p^\times)
\longrightarrow
\ell^2(J_i\times\widehat{\mathbf F_p^\times})
\]

be the normalized Mellin transform

\[
(\mathcal U_iF)(j,\chi)
=
\frac1{\sqrt{p-1}}
\sum_{w\ne0}\chi(w)F(j,w).
\tag{2}
\]

Put

\[
\mathsf B_i=\mathcal U_i\mathsf A_iD_i.
\tag{3}
\]

Since \(\mathcal U_i\) is unitary,

\[
\boxed{
\|\mathsf B_i\|_{S_4}
=
\|\mathsf A_iD_i\|_{S_4}.
}
\tag{4}
\]

Hence the pinned Minkowski theorem gives

\[
\boxed{
\|\mathsf B_i\|_{S_4}^4
\ll
a_i^4K_i^{7/3+o(1)}.
}
\tag{5}
\]

All already-retained physical decorations may be included as extra output
Hilbert coordinates; the rooted collision theorem only improves under such
refinement.

## 2. The same-character subspace is an orthogonal tensor subspace

The tensor output is

\[
\mathsf G
=
\ell^2(J_L\times\widehat{\mathbf F_p^\times})
\otimes
\ell^2(J_R\times\widehat{\mathbf F_p^\times}).
\]

For \(\varepsilon\in\{+1,-1\}\), define

\[
\mathsf G_{\Delta,\varepsilon}
=
\operatorname{span}
\{
e_{j_L,\chi}\otimes e_{j_R,\chi^\varepsilon}
\}.
\tag{6}
\]

Let

\[
\Pi_{\Delta,\varepsilon}
:
\mathsf G\to\mathsf G_{\Delta,\varepsilon}
\]

be the orthogonal projection.

The sign \(\varepsilon\) covers the two physical orientation conventions:

- \(\chi(w_L)\chi(w_R)\);
- \(\chi(w_L)\overline{\chi(w_R)}
 =\chi(w_L/w_R)\).

Thus the actual requirement of one shared physical Mellin character is
exactly one of the two projections (6).

## 3. Exact normalized kernel after diagonal projection

For an input edge pair \((e_L,e_R)\) with rooted split-product labels
\(w_L,w_R\), the tensor transform contributes

\[
\frac1{p-1}
\chi_L(w_L)\chi_R(w_R).
\]

After \(\Pi_{\Delta,+}\),

\[
\boxed{
\frac1{p-1}
\chi(w_L)\chi(w_R)
}
\tag{7}
\]

remains in the \(\chi\)-coordinate.

After \(\Pi_{\Delta,-}\),

\[
\boxed{
\frac1{p-1}
\chi(w_L)\overline{\chi(w_R)}
=
\frac1{p-1}\chi(w_L/w_R).
}
\tag{8}
\]

Equations (7)--(8) have exactly the complete-Haar normalization of one
shared character averaged over the physical character group.

There is no factor \(p-1\), no sparse-bank renormalization, and no
independent second-character mass.

## 4. Schatten contraction

Define the shared-character two-port Bessel map

\[
\boxed{
\mathsf C_\varepsilon
=
\Pi_{\Delta,\varepsilon}
(\mathsf B_L\otimes\mathsf B_R).
}
\tag{9}
\]

Orthogonal projection is a contraction on the output Hilbert space.
Therefore for every Schatten index \(1\le r\le\infty\),

\[
\|\mathsf C_\varepsilon\|_{S_r}
\le
\|\mathsf B_L\otimes\mathsf B_R\|_{S_r}.
\tag{10}
\]

For tensor products,

\[
\|X\otimes Y\|_{S_r}
=
\|X\|_{S_r}\|Y\|_{S_r}.
\tag{11}
\]

Taking \(r=4\),

\[
\boxed{
\|\mathsf C_\varepsilon\|_{S_4}
\le
\|\mathsf B_L\|_{S_4}
\|\mathsf B_R\|_{S_4}.
}
\tag{12}
\]

Insert (5):

\[
\boxed{
\|\mathsf C_\varepsilon\|_{S_4}^4
\ll
a_L^4a_R^4
K_L^{7/3+o(1)}
K_R^{7/3+o(1)}.
}
\tag{13}
\]

For balanced ports \(K_L,K_R\asymp K\),

\[
\boxed{
\|\mathsf C_\varepsilon\|_{S_4}^4
\ll
a_{\rm typ}^8K^{14/3+o(1)}.
}
\tag{14}
\]

The support-blind rooted scale would allow \(K^6\).  Hence the legitimate
same-character two-port fourth-power gain is

\[
\boxed{
K^{-4/3+o(1)}
}
\tag{15}
\]

relative to that scale, namely one \(K^{-2/3}\) factor from each physical
port.

## 5. Why this does not violate the fixed-character guardrail

The false statement warned against on the incidence branch is a relation
such as

\[
\sum_\chi
\|\mathsf B_{i,\chi}\|_{S_4}^4
\ll K^{7/3}.
\]

We do not use it.

The proof keeps the complete transformed operator \(\mathsf B_i\) and forms
its tensor product **before** selecting the shared-character subspace.

The single physical character remains an orthogonal output coordinate.
The diagonal projection is applied once to the whole tensor operator.

Thus the proof order is

\[
\text{rooted physical }w
\to
\text{complete Mellin Hilbert space}
\to
\text{two-port tensor}
\to
\text{shared-character diagonal}.
\tag{16}
\]

It never assigns two independent physical characters to one scalar atom.

## 6. Stability under physical refinements

Suppose either port output is further refined by

- exact boundary root;
- outer record;
- carry/lift data;
- A02/B03 labels;
- secant-Haar coordinate;
- role/orientation;
- any deterministic physical Hilbert tag.

Such refinements split rooted \(w\)-fibres and therefore cannot increase the
one-port rooted \(S_4\) collision sum.

The tensor product and diagonal character projection commute with simply
retaining those extra orthogonal coordinates.

Hence (13) remains valid with the full provenance required by the current
two-port construction.

## 7. What this closes

The following successor from the pinned-Minkowski/A03 note is now proved:

\[
\boxed{
\text{full-character A03 }S_4\text{ strictness}
\Longrightarrow
\text{same-shared-character two-port }S_4\text{ strictness}.
}
\]

The diagonal shared-character placement itself carries no polynomial loss.

So the \(K^{-2/3}\) rooted gain is not trapped in an unusable
all-character average; it survives into the legitimate one-character
two-port Hilbert operator, and the two ports contribute multiplicatively.

## 8. What remains open

This theorem is a **pre-boundary / rooted-label** operator statement.

The physical C08/common-boundary operator aggregates many neighbor edges
inside one boundary cell before its scalar Schatten norm is taken.  The
spectral boundary-aggregation audit proves that this map has norm governed
by the positive boundary load and is not automatically an isometry.

Therefore (13) must still be transported through the genuine
edge-to-boundary aggregation in the correct projection order.

One cannot keep the neighbor record orthogonal after the scalar source has
already projected to the boundary merely to preserve (13).

The next exact question is now narrower:

> does the \(K^{-4/3}\) two-port rooted fourth-power gain dominate the
> boundary-load/effective-support loss on the canonical heavy strip, or does
> failure force concentration on a small number of rooted \(W_\square\)
> fibres, which are already bounded after fixing the physical boundary?

This is an explicit positive-load versus rooted-collision-energy comparison,
not a character-placement problem.

No scalar-eighth closure is claimed.
