# Spectral branch — exact boundary-aggregation map between the physical transition trace and the C08 port operator

**Branch:** \`research/spectral-signed-positive-transfer\`  
**Status: PROVED exact typed-comparison audit. The unrestricted scalar eighth remains OPEN.**

The current positive-to-signed ledger has two superficially similar signed
objects:

1. the physical chord-transition matrix in the shared-character / voltage
   fourth-trace theorem; and
2. the C08 port matrix
   \[
   X_{\xi,\chi}(a,r)
   =
   \sum_{s:\,a(r,s)=a}
   \frac1{N_rN_s}
   e_p(\xi\zeta(r,s))\chi(\nu(r,s)).
   \]

Their phases and reciprocal-row coefficients match exactly at the atomic
transition level.  Nevertheless they are **not the same operator**.

The difference is one explicit edge-to-boundary aggregation map:
all physical neighbor records \(s\) with the same pair
\[
(a,r)
\]
are summed before the C08 Schatten norm is taken.

This note computes that map exactly.  Its norm is the square root of the
largest positive boundary-cell mass, and complete Haar orthogonality after
the aggregation recovers precisely the weighted effective number of genuine
\((\zeta,\nu)\)-labels in the cell.

Thus the remaining comparison gap is not a hidden row weight, character
normalization, or outer-record mismatch.  It is exactly the same
positive-versus-\(\ell^2\) homogeneity obstruction already isolated in the
global positive transfer.

In particular, the phrase “all remaining labels may be retained as Hilbert
decorations” from the raw transition \(S_4\) theorem cannot be used for the
outer neighbor record \(s\) **after** the scalar source has projected to the
physical boundary \(a\).  Keeping \(s\) orthogonal at that point changes the
projection order.

---

## 1. Physical port atoms

Fix one exact level and one retained port orientation.

A physical port atom is an ordered pair
\[
e=(r,s),
\]
where

- \(r\) is the full center record;
- \(s\) is the actual neighbor record;
- \(a(e)=a(r,s)\) is the physical graph-boundary root;
- \(\zeta(e)\in\mathbf F_p\) is the genuine voltage half-label;
- \(\nu(e)\in\mathbf F_p^\times\) is the genuine one-character half-label.

Keep the exact reciprocal-row coefficient
\[
\boxed{
\alpha_e=\frac1{N_rN_s}.
}
\tag{1}
\]

No dyadic replacement is made.

For
\[
\omega=(\xi,\chi)
\in
\mathbf F_p\times\widehat{\mathbf F_p^\times},
\]
write
\[
\psi_\omega(e)
=
e_p(\xi\zeta(e))\chi(\nu(e)).
\tag{2}
\]

Then the C08 left port is exactly
\[
\boxed{
X_\omega(a,r)
=
\sum_{\substack{e=(r,s)\\a(e)=a}}
\alpha_e\psi_\omega(e).
}
\tag{3}
\]

The right port has the identical form with its own orientation convention.

---

## 2. The exact edge-to-boundary analysis map

Let
\[
\mathcal E
=
\{e=(r,s)\}
\]
be the retained physical port-edge set and let
\[
\mathcal C
=
\{c=(a,r)\}
\]
be the boundary-center cells.

Equip the edge space with the genuine weighted norm
\[
\|h\|_{\mathcal H_\alpha}^2
=
\sum_{e\in\mathcal E}\alpha_e|h_e|^2.
\tag{4}
\]

Define
\[
\boxed{
(\mathcal B h)(c)
=
\sum_{e\in E_c}\alpha_e h_e,
\qquad
E_c=\{e=(r,s):a(e)=a\}.
}
\tag{5}
\]

The cells \(E_c\) partition the physical edge set.

Put
\[
\boxed{
L_c
=
\sum_{e\in E_c}\alpha_e
=
\frac1{N_r}
\sum_{\substack{s\\a(r,s)=a}}
\frac1{N_s}.
}
\tag{6}
\]

For one cell, weighted Cauchy gives
\[
|(\mathcal B h)(c)|^2
\le
L_c
\sum_{e\in E_c}\alpha_e|h_e|^2.
\tag{7}
\]

Summing the disjoint cells,
\[
\|\mathcal B h\|_2^2
\le
\left(\max_cL_c\right)
\|h\|_{\mathcal H_\alpha}^2.
\tag{8}
\]

This is sharp.  If \(c_*\) maximizes \(L_c\), choose
\[
h_e=
\begin{cases}
1,&e\in E_{c_*},\\
0,&\text{otherwise}.
\end{cases}
\]
Then
\[
\|\mathcal B h\|_2^2=L_{c_*}^2,
\qquad
\|h\|_{\mathcal H_\alpha}^2=L_{c_*}.
\]

Therefore
\[
\boxed{
\|\mathcal B\|_{\mathcal H_\alpha\to\ell^2(\mathcal C)}^2
=
\max_{(a,r)}
\frac1{N_r}
\sum_{\substack{s\\a(r,s)=a}}
\frac1{N_s}.
}
\tag{9}
\]

So boundary aggregation is a genuine positive-load norm.  It is not an
isometry in general.

Equation (3) is simply
\[
\boxed{
X_\omega=\mathcal B\,\psi_\omega,
}
\tag{10}
\]
where \(|\psi_\omega(e)|=1\).

---

## 3. Refine one boundary cell by the genuine joint spectral label

For one cell
\[
c=(a,r)
\]
and one physical joint label
\[
\lambda=(h,q)
\in
\mathbf F_p\times\mathbf F_p^\times,
\]
define the exact positive cell mass
\[
\boxed{
A_c(h,q)
=
\sum_{\substack{e\in E_c\\
\zeta(e)=h,\ \nu(e)=q}}
\alpha_e.
}
\tag{11}
\]

Then
\[
L_c=\sum_{h,q}A_c(h,q),
\tag{12}
\]
and the C08 port entry is exactly the complete Haar transform
\[
\boxed{
X_{\xi,\chi}(c)
=
\sum_{h,q}
A_c(h,q)e_p(\xi h)\chi(q).
}
\tag{13}
\]

Thus the projection order is now completely explicit:

\[
\text{physical edges}
\longrightarrow
\text{same }(a,r,h,q)\text{ positive mass}
\longrightarrow
\text{Haar twist}
\longrightarrow
\text{sum in }(h,q)
\longrightarrow
X_{\xi,\chi}(a,r).
\]

The outer record \(s\) is part of the atom provenance in (11), but after the
physical boundary projection it is **not** an orthogonal output coordinate.

---

## 4. Exact Haar square identity for the aggregation map

Complete additive-multiplicative orthogonality gives, cell by cell,
\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
|X_{\xi,\chi}(c)|^2
=
\sum_{h,q}A_c(h,q)^2.
}
\tag{14}
\]

The untwisted positive cell is
\[
\boxed{
X_{0,\mathbf1}(c)=L_c.
}
\tag{15}
\]

Define the port-cell effective support
\[
\boxed{
R_c^{\rm port}
=
\frac{L_c^2}
{\sum_{h,q}A_c(h,q)^2}.
}
\tag{16}
\]

Then (14) becomes
\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
|X_{\xi,\chi}(c)|^2
=
\frac{L_c^2}{R_c^{\rm port}}.
}
\tag{17}
\]

This is the exact local positive-to-signed loss.

It is not caused by the number of Fourier modes.  It is the effective
number of **genuine physical joint labels occupied after the true boundary
projection**.

---

## 5. The loss is sharp even when every label fibre has one atom

Take one physical cell \(c\) and \(R\) edges
\[
e_1,\ldots,e_R
\]
with equal coefficient
\[
\alpha_{e_j}=\alpha
\]
and pairwise distinct genuine labels
\[
(\zeta(e_j),\nu(e_j)).
\]

Then
\[
L_c=R\alpha,
\qquad
\sum_{h,q}A_c(h,q)^2
=
R\alpha^2,
\]
so
\[
\boxed{
R_c^{\rm port}=R.
}
\tag{18}
\]

Every fixed \((h,q)\)-fibre contains exactly one physical atom.

Nevertheless the normalized Haar square is only
\[
R\alpha^2
=
\frac{(R\alpha)^2}{R},
\tag{19}
\]
one full factor \(R\) below the positive square.

Therefore:

> no bounded fixed-label fibre theorem can turn the edge-to-boundary
> aggregation into an isometry.

This is the port-level analogue of the sharp flat-cell obstruction in
the current global positive-to-nonprincipal theorem.

---

## 6. Why the raw shared-character / voltage \(S_4\) theorem does not directly bound \(X\)

The C02 physical joint trace uses a matrix whose atomic transition
coefficient is
\[
\sqrt{b_cb_d}\,
\kappa(c,d)\,
\chi(\theta(c,d))e_p(\xi v(c,d)),
\tag{20}
\]
and proves the target-scale complete-Haar fourth bound with arbitrary
support/Hilbert decorations.

At the reciprocal-row level one may indeed choose
\[
b_c\sim N_c^{-2},
\qquad
b_d\sim N_d^{-2},
\]
so
\[
\sqrt{b_cb_d}
=
\frac1{N_cN_d}.
\tag{21}
\]

Thus there is **no atomic weight mismatch**.

There is also no phase mismatch: the voltage and one-character coordinates
are the same physical B04/B09 coordinates already intertwined on main.

The mismatch occurs only after (20):

- the raw transition matrix retains the target physical state \(d\) as a
  matrix coordinate;
- the C08 port first maps many neighbor records \(s\) to the same physical
  boundary root \(a(r,s)=a\), then sums them as in (3).

This is an edge-attached pushforward.  It is not a vertex direct sum and it
is not a harmless Hilbert decoration.

If one keeps \(s\) orthogonal while applying the raw transition \(S_4\)
theorem and only afterwards declares the result to be \(X(a,r)\), one has
changed
\[
\left|\sum_s z_s\right|^2
\]
into
\[
\sum_s|z_s|^2.
\]
That reverses the actual scalar projection order.

So the raw C02 theorem cannot be inserted into C08 by a type-only
identification.

---

## 7. Relation to the existing C08 one-port \(S_4\) proof

The C08 one-port theorem already sees exactly this aggregation.

Its boundary loads are
\[
A_a(t)
=
\sum_{R:\,a\in V(R)}\frac1{N_{g(R)}},
\]
and
\[
B_t=\sum_a A_a(t)^2.
\]

For fixed center \(r\),
\[
\sum_{\substack{s\\a(r,s)=a}}
\frac1{N_s}
\]
is bounded by the corresponding physical boundary load, up to the fixed
role multiplicity.  Hence (6) is controlled by the same shared-root
geometry that enters \(B_t\).

This explains structurally why the proved one-port fourth moment is
\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|X_{\xi,\chi}\|_{S_4}^4
\ll
M^{o(1)}A_tB_tJ_t^2,
}
\tag{22}
\]
rather than the raw transition target scale with no \(B_t\).

The \(B_t\) factor is not an artefact of a loose proof: it records the
physical boundary aggregation absent from the raw chord-transition matrix.

---

## 8. Exact typed comparison theorem

The comparison between the two signed objects may now be stated safely.

### Atomic layer

At a fixed physical transition, the C02 joint character/voltage kernel and
the C08 port kernel have compatible:

- reciprocal-row coefficient;
- genuine B04 voltage coordinate;
- one physical B09 character;
- exact support/provenance masks.

### Aggregated layer

To obtain the C08 port matrix one must additionally apply
\[
\boxed{
\mathcal B:
(r,s)
\longmapsto
(a(r,s),r)
}
\tag{23}
\]
with coherent summation inside each fibre.

Its exact weighted norm is (9), and its complete-Haar positive/signed loss
inside each physical cell is (16)--(17).

Therefore any legal theorem transferring a raw transition \(S_4\) saving
to \(X\) must visibly pay or control this map.

There is no remaining hidden “typed comparison” beyond (23).

---

## 9. Consequence for the signed-to-positive program

The current spectral route has now reached the following exact trichotomy.

### A. Boundary-cell spectral compression

Prove on a polynomial fraction of the relevant positive port mass that
\[
\boxed{
R_c^{\rm port}=M^{o(1)}.
}
\tag{24}
\]

Then the raw joint character/voltage cancellation survives the physical
boundary aggregation with only subpower loss.

### B. Strict mixed norm beyond aggregation

Allow \(R_c^{\rm port}\) to be large, but prove that the actual mixed
B09/voltage kernel is strictly smaller on the same diffuse fibres by more
than the aggregation norm.

The simultaneous near-rank-one inverse in
\`spectral-same-frequency-near-extremizer-inverse.md\`
shows what failure of such strictness must look like: polynomially many
double-nontrivial modes on which both port matrices are almost rank one.

### C. Pay diffuse boundary cells positively

Show that a power-large family with
\[
R_c^{\rm port}\ge n^\eta
\]
forces a bounded-degree exact carrier, fixed-edge return book, cyclic
rank-one B09 escape, repeated exact carry, or another already-paid
cross-prime structure.

This is the port-local version of the global \(R_{\rm eff}\) dichotomy.

---

## 10. Strongest obstruction

The desired shortcut
\[
\text{raw transition mixed }S_4
\quad\Longrightarrow\quad
\text{C08 port }S_4
\]
with no extra cost is false at the level of the currently retained
information.

The exact obstruction is

\[
\boxed{
\text{coherent edge-to-boundary aggregation }
(r,s)\mapsto(a(r,s),r),
}
\]
whose norm and Haar loss are given by (9) and (16).

This obstruction is compatible with every existing bounded fixed-label
fibre theorem: a boundary cell may have one atom in each of many different
genuine \((\zeta,\nu)\)-labels and still saturate the loss.

Accordingly, the highest-value successor is no longer another raw
transition estimate.  It is a **diffuse-boundary inverse theorem** for
large \(R_c^{\rm port}\), or a strict same-frequency mixed-B09 theorem on
the simultaneous near-rank-one set.

The unrestricted scalar eighth remains OPEN.


---

## 11. Current root-private CRT specialization: the aggregation fibre collapses to one

The obstruction in Sections 2--10 is a real obstruction for a general
fixed-level two-port family.  It is **not** automatically the live
obstruction on the newest CRT heavy-strip carrier.

Let
\[
\mathcal B^\circ
\]
be a globally root-private synchronized strip from
\`integrator-zero-curl-heavy-strip-inverse.md\`, and use the deterministic
two-port construction of
\`integrator-crt-strip-to-clean-two-port-theta.md\`.

For every port transition \(e_i(r,s)\), its graph boundary root
\[
u_i(r,s)
\]
is literally one of the four physical roots of the outer record \(s\).

Because distinct leaves of \(\mathcal B^\circ\) have disjoint physical root
sets, a physical root \(a\) belongs to at most one outer leaf \(s\) of the
book.  Consequently, for a fixed center \(r\),
\[
\boxed{
a(r,s)=a
\quad\Longrightarrow\quad
s\text{ is unique inside }\mathcal B^\circ.
}
\tag{47}
\]

Hence every current book cell
\[
c=(a,r)
\]
contains at most one physical port edge:
\[
\boxed{|E_c|\le1.}
\tag{48}
\]

In the notation of (6),
\[
L_c=
\begin{cases}
\alpha_e,&E_c=\{e\},\\
0,&E_c=\varnothing,
\end{cases}
\]
and the local effective label support satisfies
\[
\boxed{
R_c^{\rm port}=1
}
\tag{49}
\]
on every occupied current-book port cell.

Thus on the root-private CRT reservoir the edge-to-boundary map does **not**
produce the historical \(R_c^{\rm port}\) loss.

This does not identify the common-boundary graph word with an ordinary
chord-transition \(S_4\) rectangle.  C02's coordinate-correction theorem
still applies:
\[
\text{graph common-boundary word}
\ne
\text{ordinary chord }S_4\text{ rectangle}.
\]
The correct upper remains the genuine two-port graph-word / \(XDY\)
operator.

The point is narrower and important:

> on the current root-private reservoir, the remaining signed-to-positive
> loss cannot be blamed on port-edge replication into one boundary cell.

The live loss occurs one level later, when many distinct **center walks**
with the same outer/boundary state occupy many genuine relative
\((H,\nu)\)-labels.  Equivalently, it is the weighted
\[
P=\sum a_e
\quad\text{versus}\quad
Q=\sum a_e^2
\]
homogeneity/effective-support problem in the current heavy-strip
Parseval checkpoint.

Therefore Sections 2--10 should be used as a type guardrail for arbitrary
families, while the current CRT successor is:

1. preserve root-private fibre-one aggregation;
2. retain the genuine joint \((\gamma,\chi,\xi_H)\) labels;
3. classify or pay the large effective-support branch of the center-pair
   weights.

This specialization supersedes the earlier “diffuse boundary cell” wording
as the highest-value successor on the newest main carrier.
