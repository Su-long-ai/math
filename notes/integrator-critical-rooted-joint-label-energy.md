# Integrator checkpoint — critical rooted book has p^{-1} relative joint-label energy

**Status: PROVED rooted-book weighted collision theorem in the existing physical \((\zeta,\nu)\) spectrum. Scalar eighth remains OPEN at the global critical-line insertion.**

The critical-saturation route now supplies a synchronized rooted B04 book with one fixed physical source chord \(c\) and
\[
K\ge n^{2-\varepsilon-o(1)}
\]
decorated physical leaves \(d_i\), with original fixed-level/row provenance retained.

C01 proves the exact all-cross-row rooted fibre theorem:

\[
\boxed{
c,\ \zeta,\ \nu\ \text{ fixed}
\Longrightarrow
\le 32
\text{ geometric target chords},
}
\tag{1}
\]
where
\[
\zeta=\frac{\delta}{\alpha-1}
\in\mathbf F_p
\]
is the genuine level-weighted B04 voltage and
\[
\nu=\lambda/\mu\in\mathbf F_p^\times
\]
is the actual B09 quotient phase.

Restoring the fixed-\(t\) physical leaf-record provenance costs only \(M^{o(1)}\). Therefore one **joint** label cell on the rooted book contains only \(M^{o(1)}\) decorated leaves.

This upgrades the voltage-only \(n^{-1}\) collision saving to the full first-prime scale \(p^{-1}=n^{-2+o(1)}\).

## 1. Joint leaf measure

Let
\[
G=\mathbf F_p\times\mathbf F_p^\times
\]
with group law
\[
(z,q)(z',q')=(z+z',qq').
\]

For one decorated leaf \(i\), put
\[
g_i=(\zeta_i,\nu_i)\in G.
\]

Give the leaves arbitrary nonnegative weights \(w_i\le\beta\), and define
\[
\mu(g)
=
\sum_{i:g_i=g}w_i,
\qquad
P=\|\mu\|_1=\sum_iw_i.
\tag{2}
\]

By (1) plus the subpower physical provenance,
\[
\boxed{
\|\mu\|_\infty
\le
M^{o(1)}\beta.
}
\tag{3}
\]

Hence
\[
\boxed{
\|\mu\|_2^2
\le
\|\mu\|_\infty\|\mu\|_1
\le
M^{o(1)}\beta P.
}
\tag{4}
\]

## 2. Relative path label is exactly the group difference

For two leaves \(i,j\), the oriented two-edge rooted return has the genuine physical relative label
\[
\boxed{
(\Delta\zeta,\Delta\nu)
=
(\zeta_j-\zeta_i,\ \nu_j\nu_i^{-1}).
}
\tag{5}
\]

The additive coordinate is the true multilevel B04 voltage of the length-two path, and the multiplicative coordinate is the genuine one-character B09 quotient holonomy.

Thus the weighted relative-label measure is exactly
\[
\rho=\mu*\widetilde\mu,
\qquad
\widetilde\mu(z,q)=\mu(-z,q^{-1}).
\tag{6}
\]

No new spectral coordinate has been introduced.

## 3. Young gives the whole relative collision energy

Young's inequality gives
\[
\|\rho\|_2
\le
\|\mu\|_1\|\widetilde\mu\|_2
=
P\|\mu\|_2.
\]
Therefore
\[
\boxed{
\sum_{h\in G}\rho(h)^2
\le
M^{o(1)}\beta P^3.
}
\tag{7}
\]

If the rooted book is in one dyadic leaf-amplitude block with \(K\) leaves and comparable weights,
\[
P\asymp K\beta.
\]
Then
\[
\boxed{
\sum_h\rho(h)^2
\le
M^{o(1)}K^{-1}P^4.
}
\tag{8}
\]

For the critical rooted book,
\[
K\ge n^{2-\varepsilon-o(1)},
\]
so
\[
\boxed{
\sum_h\rho(h)^2
\le
n^{-2+\varepsilon+o(1)}P^4
=
p^{-1+o(1)+O(\varepsilon)}P^4.
}
\tag{9}
\]

This is one full first-prime power better than the completely coherent leaf-pair scale.

## 4. Fourier form is already legal

By finite-group Plancherel,
\[
\sum_h\rho(h)^2
=
\frac1{|G|}
\sum_{\xi,\chi}
\left|
\sum_i
w_i
e_p(\xi\zeta_i)
\chi(\nu_i)
\right|^4
\tag{10}
\]
up to the repository's fixed normalization convention.

The transform in (10) is exactly the existing physical voltage Fourier × B09 character transform. It is the same \((\xi,\chi)\) state already used in the C08 joint collision identity and in C01's all-cross-row Bessel theorem.

Therefore (9) does **not** spend an auxiliary \(p^{-1}\), a second character, or a new return-germ projector.

## 5. Relation to the voltage-only bound

C02's voltage-only theorem has one-cell leaf multiplicity \(O(nM^{o(1)})\), giving
\[
E_{\Delta\zeta}
\ll
(n/K)P^4.
\]

Retaining the already-existing quotient phase \(\nu\) reduces the joint cell multiplicity from \(O(n)\) to \(M^{o(1)}\), hence
\[
\boxed{
n/K
\longrightarrow
1/K.
}
\]

At \(K\asymp n^2\), this upgrades
\[
n^{-1}
\quad\text{to}\quad
n^{-2}\asymp p^{-1}.
\]

## 6. Scope

This theorem is rooted: the physical source chord is fixed. That is exactly the state produced by the critical-saturation inverse / synchronized-book switch.

It does not assert that arbitrary path families with moving source chords have bounded \((\zeta,\nu)\) fibres. For the critical route this is unnecessary: the center/source is already fixed before the collision estimate is applied.

All endpoint-disjoint, root-private, exact turn-code and original-row restrictions only thin the leaf family.

## 7. Exact successor

Insert (7)--(9) into the **same weighted critical-book lower** that arises from the matching-cover saturation inverse.

The required audit is now purely normalization:

1. express the C02 good-wedge mass at one critical center as a leaf-pair measure \(w_iw_j\);
2. retain the repeated-center factor separately;
3. apply (7) to the existing relative \((\zeta,\nu)\) label before summing centers;
4. sum the center blocks with the original \(1/(N_gN_h)\);
5. compare the resulting \(K^{-1}\) gain with the critical physical-pair lower.

If the insertion is lossless, critical \(n^4\)-saturation acquires a second strict first-prime-scale dispersion and is no longer an extremizer.

No further fixed-voltage or fixed-holonomy fibre theorem is needed.
