# C01 checkpoint — CP94 same-record companion dispersion is not the existing two-port walk Fourier coordinate

**Status: PROVED operator-typing correction.  CP94 Branch-B's collision saving is a genuine arithmetic fact, but it is not directly the joint Fourier/Schatten saving of the polarized two-port walk operator.  Scalar eighth remains OPEN at an explicit intertwining/re-polarization step.**

There are two superficially similar products of one-port labels in the
current proof, but they live on different multilinear objects.

For one center record \(e\), after the genuine C02 polarization

\[
\mathcal N_e=L_e\sqcup R_e,
\]

an actual two-port walk is

\[
W=(s,e,u),
\qquad
s\in L_e,\quad u\in R_e.
\]

Its physical half-word label is

\[
\boxed{
\mathcal W_e(s,u)
=
\ell_e(s)^{\varepsilon_L}
\rho_e(u)^{\varepsilon_R}.
}
\tag{1}
\]

This is exactly the invariant whose additive-voltage / one-character twist
appears in the C08 joint Fourier matrix
\(K_{\xi,\chi}=X_{\xi,\chi}DY_{\xi,\chi}\).

By contrast, CP94 fixes a heavy left-shore exact-translation pair

\[
s,\ s+d\in L_e
\]

and evaluates on those **same full outer records**

\[
\partial_d\ell_e(s)=b
\]

together with the counterfactual companion value

\[
c(s)
=
\partial_d\rho_e(s).
\]

The algebraic product

\[
\boxed{
\widetilde W_e(s)
=
\ell_e(s)^{\varepsilon_L}
\rho_e(s)^{\varepsilon_R}
}
\tag{2}
\]

is a perfectly legitimate deterministic function of the full physical
record \(s\), and

\[
\partial_d\widetilde W_e(s)
=
b^{\varepsilon_L}c(s)^{\varepsilon_R}.
\tag{3}
\]

However, (2) is **not** the label of an actual polarized two-port walk:
it would require the same outer record \(s\) to occupy both the left and
right walk slots simultaneously.

Since

\[
L_e\cap R_e=\varnothing,
\]

the formal walks

\[
(s,e,s),
\qquad
(s+d,e,s+d)
\]

are absent from the chosen physical carrier.

Consequently CP94-B's exact collision saving

\[
\sum_c n(c)^2
\le
K^{-\delta}|A|^2
\]

does **not** equal a sub-energy of the existing joint Fourier/Schatten
operator merely by applying Parseval to (3).

The first missing theorem is now exact:

> intertwine the same-record companion derivative with the genuine
> two-slot walk coordinate (1), or re-polarize with a controlled norm so
> that the companion values become actual opposite-shore atoms.

Without that theorem, the \(K^{-\delta}\) arithmetic saving cannot be
inserted for free into the scalar operator.

---

## 1. The actual C08 walk Fourier coordinate

C08's two-port Schatten factorization defines one physical walk

\[
W=(r;s,u)
\]

with center \(r\), left neighbor \(s\), right neighbor \(u\), and fixed
ordered boundary.

The walk invariants are

\[
Z(W)
=
\varepsilon_L\zeta_L(r,s)
+
\varepsilon_R\zeta_R(r,u),
\]

\[
Q(W)
=
\nu_L(r,s)^{\varepsilon_L}
\nu_R(r,u)^{\varepsilon_R}.
\]

Thus its joint character is

\[
\gamma_{\xi,\chi}(W)
=
\gamma_{\xi,\chi}\!\bigl(\ell_r(s)\bigr)^{\varepsilon_L}
\gamma_{\xi,\chi}\!\bigl(\rho_r(u)\bigr)^{\varepsilon_R}.
\tag{4}
\]

The twisted boundary matrix is

\[
K_{\xi,\chi}(a,b)
=
\sum_{\substack{W:\\\partial W=(a,b)}}
\omega(W)\gamma_{\xi,\chi}(W).
\]

Every monomial contains **two independently polarized outer slots**.

This is the object whose Hilbert--Schmidt fourth moment equals the genuine
joint \((H,\nu)\) collision energy.

---

## 2. CP94 uses a different diagonal evaluation map

Fix the CP94 heavy first-port fibre

\[
A
=
\{s\in L_e:
s+d\in L_e,\ 
\partial_d\ell_e(s)=b\}.
\]

For every \(s\in A\), the full physical record still determines the
alternate-port label \(\rho_e(s)\), so

\[
c(s)=\rho_e(s+d)\rho_e(s)^{-1}
\]

is real arithmetic data.

But the map

\[
s\longmapsto
(\ell_e(s),\rho_e(s))
\tag{5}
\]

is a **diagonal evaluation** in the product of the two port label spaces.
It is not the same as the physical walk map

\[
(s,u)\longmapsto
(\ell_e(s),\rho_e(u)),
\qquad
(s,u)\in L_e\times R_e.
\tag{6}
\]

Equation (5) is supported on the formal diagonal \(u=s\), while the
polarized walk support (6) is disjoint from that diagonal.

Therefore the identity

\[
\partial_d\widetilde W_e(s)
=
b^{\varepsilon_L}c(s)^{\varepsilon_R}
\]

is an identity on the diagonal evaluation (5), not on an actual walk
subfamily.

---

## 3. Why existing Parseval does not repair the support mismatch

Let

\[
m(g)
=
\#\{s\in A:
\partial_d\widetilde W_e(s)=g\}.
\]

Then it is true that

\[
\frac1{|G|}
\sum_{\gamma\in\widehat G}
\left|
\sum_{s\in A}
\gamma(\partial_d\widetilde W_e(s))
\right|^2
=
\sum_g m(g)^2.
\tag{7}
\]

CP94-B therefore proves a genuine spectral statement for the
**diagonal-evaluation sequence** \(\widetilde W_e(s)\).

But C08's existing joint Fourier transform averages instead

\[
\sum_{s\in L_e}\sum_{u\in R_e}
a_{s,u}\,
\gamma\!\left(
\ell_e(s)^{\varepsilon_L}
\rho_e(u)^{\varepsilon_R}
\right).
\tag{8}
\]

There is no term in (8) with \(u=s\).

Thus (7) is not a restriction, submatrix, diagonal block, or orthogonal
slice of (8).

Applying the same character family to two different supports does not
identify the corresponding \(L^2\) energies.

---

## 4. Exact copy/intertwining map that would be needed

To use CP94-B inside the polarized walk operator, one would need a map which
takes a left atom \(s\in L_e\) and exposes its alternate-port label as an
actual right coordinate.

Formally this is the diagonal embedding

\[
\mathcal D_e:
s
\longmapsto
(s_L,s_R).
\tag{9}
\]

But the physical carrier contains only one copy of \(s\), assigned to one
shore.

Replacing it by two copies

\[
(s,L),\qquad(s,R)
\]

changes the Hilbert space and duplicates the physical coefficient.

The required theorem is therefore not another Fourier identity.  It is a
norm/intertwining estimate for the copy map (9), compatible with

- reciprocal-row weights;
- cross-code signs;
- endpoint disjointness;
- common-boundary synthesis;
- the one actual physical character;
- and the deterministic port split.

No such estimate is supplied by the local collision inequality itself.

---

## 5. Random re-polarization is not automatically enough

One might choose a second independent port split in which the same records
\(s,s+d\) happen to lie on the opposite shore.

That produces a second valid scalar carrier, but not the same monomial as
the first carrier.

To combine the two collision statements into one operator saving one must
couple the two polarizations and control the norm of the map

\[
\text{one physical coefficient}
\longmapsto
\text{its two polarization copies}.
\]

A constant expected retention probability alone does not identify the two
joint Fourier matrices or their Schatten moments.

So a re-polarization proof remains possible, but it is a separate theorem
with an explicit copy norm; it cannot be inferred from CP94-B by
linearity alone.

---

## 6. Relation to C08 checkpoint 20

C08 checkpoint 20 proves

\[
K_{\xi,\chi}
=
X_{\xi,\chi}DY_{\xi,\chi}
\]

for the true two-port walk operator.

Here

- \(X_{\xi,\chi}\) twists the actual left edge
  \((e,s)\), \(s\in L_e\);
- \(Y_{\xi,\chi}\) twists the actual right edge
  \((e,u)\), \(u\in R_e\).

The factorization never places both one-port labels of the same outer
record in one atom.

Therefore CP94-B may be used inside this operator only after one proves that
its same-record companion statistic controls a genuine left--right
bilinear form.

This is precisely the support-synthesis gap; it is not a missing character
or voltage normalization.

---

## 7. What remains valid from CP94-B

None of the arithmetic is lost.

On one heavy fixed-\((e,d,b)\) fibre,

\[
\sum_c n(c)^2
\le
K^{-\delta}|A|^2
\]

is a real deterministic statement about the cubic physical map.

It has three legitimate uses:

1. **arithmetic expansion:** combine the broad companion values with the
   synchronized CRT constraints to force an exact carrier or contradiction;

2. **four-record placement:** pair heavy left edges with actual independent
   right-shore records carrying the same companion labels, keeping the true
   multilinear dimension;

3. **controlled re-polarization/intertwining:** prove a bounded analysis map
   that moves the companion evaluation into a genuine opposite-shore
   coordinate.

What is invalid is the shortcut

\[
\text{same-record companion collision}
\stackrel{\rm free}{=}
\text{existing two-port walk Fourier collision}.
\]

---

## 8. Updated operator ledger

For the CP94 broad-companion branch:

- arithmetic \(K^{-\delta}\) collision saving: **PROVED**;
- same physical record determines both labels: **PROVED**;
- existing physical character family is the correct dual group: **PROVED**;
- diagonal-evaluation Parseval (7): **PROVED**;
- identification of (7) with a sub-energy of
  \(X_{\xi,\chi}DY_{\xi,\chi}\): **FALSE without an intertwiner**;
- compatible copy/re-polarization norm: **OPEN**.

Thus the next exact operator task is:

\[
\boxed{
\text{construct or refute a bounded intertwiner from same-record
companion derivatives to the genuine polarized two-port walk space.}
}
\]

If no such bounded intertwiner exists, return CP94-B to the arithmetic
exact-carrier branch rather than counting a spectral saving twice.

No global STATUS.md / HANDOFF.md edit is made.
