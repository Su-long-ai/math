# Integrator checkpoint — broad critical shifts collapse the CP88 exact-translation trichotomy to two branches

**Status: PROVED combinatorial synthesis of the C01 broad-shift theorem with C04 checkpoint 88. Scalar eighth remains OPEN.**

C04 checkpoint 88 analyzes one selected popular group shift \(a_f\) per terminal partner and obtains three possible outputs:
1. broad exact outer-score translation support;
2. high additive energy / low doubling of the strip score set;
3. one fixed exact outer translation shared by polynomially many partners.

C01 subsequently proves something stronger than the hypothesis used in CP88:

> for every exponent-relevant terminal partner \(f\), there are
> \[
> K^{1-o(1)}
> \]
> distinct critical group shifts \(a\), and every one of them carries
> \[
> K^{1-o(1)}
> \]
> physical one-port correspondence edges.

Once this full shift menu is retained, CP88's third alternative is unnecessary. For a single partner, the exact-translation matching bound already forces either broad exact-\(U\) support on many critical shifts or near-maximal additive energy of the global strip score set.

## 1. Physical correspondence graphs for all critical shifts

Fix one terminal partner \(f\).

Let
\[
\mathcal A_f^{\rm crit}\subset G_q
\]
be the C01 critical shift set. Write all subpower factors as
\[
L=K^{o(1)}.
\]
Then
\[
|\mathcal A_f^{\rm crit}|\ge K/L.
\tag{1}
\]

For each
\[
a\in\mathcal A_f^{\rm crit},
\]
let
\[
\Gamma_a
\subset
\mathcal B\times\mathcal B
\]
be the corresponding left-port physical outer-record relation
\[
\ell_{e_0}(s)\ell_f(s')^{-1}=a.
\]

Using the one-port point-fibre bound to remove label multiplicities, the broad-shift theorem gives
\[
\boxed{
|E(\Gamma_a)|
\ge
K/L^{O(1)}
}
\tag{2}
\]
for every retained \(a\).

Two different shifts have disjoint physical edge sets:
\[
a\ne a'
\Longrightarrow
E(\Gamma_a)\cap E(\Gamma_{a'})=\varnothing,
\tag{3}
\]
because one physical ordered pair \((s,s')\) has the unique quotient
\[
\ell_{e_0}(s)\ell_f(s')^{-1}.
\]

## 2. Resolve every graph by literal exact outer-score translation

The synchronized strip has injective exact upper score map
\[
S:\mathcal B\to\mathbf Z.
\]

For one correspondence edge define
\[
U(s,s')=S(s')-S(s).
\]

For fixed \(U\), the full strip relation
\[
E_U
=
\{(s,s'):S(s')-S(s)=U\}
\]
is a directed matching. Hence
\[
\boxed{|E_U|\le K.}
\tag{4}
\]

For one critical shift \(a\), put
\[
m_a(U)
=
\#\{(s,s')\in E(\Gamma_a):U(s,s')=U\},
\]
\[
E_a=\sum_Um_a(U)=|E(\Gamma_a)|
\]
and define the effective exact-translation support
\[
R_a^{\rm eff}
=
\frac{E_a^2}{\sum_Um_a(U)^2}.
\tag{5}
\]

Fix any small constant
\[
0<\varepsilon<1/10.
\]

Call \(a\) translation-broad if
\[
R_a^{\rm eff}\ge K^\varepsilon.
\tag{6}
\]

## 3. If many shifts are not broad, each has a popular exact translation

Assume at least
\[
K/L^{O(1)}
\]
critical shifts are not translation-broad.

For each such \(a\),
\[
\sum_Um_a(U)^2
>
K^{-\varepsilon}E_a^2.
\]
Therefore
\[
\max_Um_a(U)
\ge
\frac{\sum_Um_a(U)^2}{E_a}
\ge
K^{1-\varepsilon}/L^{O(1)}.
\tag{7}
\]

Choose one value \(U_a\) with
\[
m_a(U_a)
\ge
K^{1-\varepsilon-o(1)}.
\tag{8}
\]

## 4. One exact translation cannot support many different critical shifts

Fix an integer \(U\).

By the disjointness (3),
\[
\sum_{a:U_a=U}m_a(U)
\le
|E_U|
\le K.
\tag{9}
\]

Every summand in (9) is at least
\[
K^{1-\varepsilon-o(1)}.
\]
Hence
\[
\boxed{
\#\{a:U_a=U\}
\le
K^{\varepsilon+o(1)}.
}
\tag{10}
\]

Since there are
\[
K^{1-o(1)}
\]
non-broad critical shifts, their chosen exact translations occupy at least
\[
\boxed{
K^{1-\varepsilon-o(1)}
}
\tag{11}
\]
distinct values of \(U\).

## 5. Many popular exact translations force near-maximal strip score energy

For every \(U\) occurring in (11), the global exact-score difference multiplicity
\[
r_{\mathcal S}(U)
=
\#\{(S,S')\in\mathcal S^2:S'-S=U\},
\qquad
\mathcal S=S(\mathcal B),
\]
satisfies
\[
r_{\mathcal S}(U)
\ge
K^{1-\varepsilon-o(1)}
\tag{12}
\]
because one critical-shift graph already contains that many distinct physical score pairs of difference \(U\).

Therefore
\[
\begin{aligned}
E_+(\mathcal S)
&=
\sum_U r_{\mathcal S}(U)^2\\
&\ge
K^{1-\varepsilon-o(1)}
K^{2-2\varepsilon-o(1)}\\
&=
\boxed{
K^{3-3\varepsilon-o(1)}.
}
\tag{13}
\end{aligned}
\]

Integer Balog--Szemerédi--Gowers then supplies
\[
\mathcal S'\subset\mathcal S
\]
with
\[
|\mathcal S'|
=
K^{1-O(\varepsilon)-o(1)}
\tag{14}
\]
and
\[
\boxed{
|\mathcal S'-\mathcal S'|
\le
K^{O(\varepsilon)+o(1)}
|\mathcal S'|.
}
\tag{15}
\]

This is exactly the CP88 exact-score low-doubling branch.

## 6. Strengthened terminal dichotomy

For every terminal partner \(f\), one of the following holds.

### A. Many critical shifts are exact-translation broad

A \(K^{1-o(1)}\)-scale subset of the physical critical shifts \(a\) satisfies
\[
R_a^{\rm eff}\ge K^\varepsilon
\]
(up to the harmless choice of a fixed positive proportion/subpower threshold).

Thus the translated-label overlap is simultaneously broad in the absolute group shift and polynomially broad in literal exact outer-score translations.

### B. The global synchronized-strip score set is low-doubling

Equations (14)--(15) hold.

In particular, once Branch B occurs for a single exponent-relevant partner, it is a global property of the common strip and no further partner pigeonhole is required.

Therefore the former CP88 branch “one fixed exact \(U_*\) shared by polynomially many partners” is not needed when the full C01 critical-shift menu is retained.

It remains a valid narrower subconfiguration, but it is no longer a terminal alternative.

## 7. Why this matters

The P0 now has only two structural nonexpansion modes:

1. **joint dispersion:** many physical absolute shifts, and for each many exact score translations;
2. **joint approximate-group structure:** the exact integer strip-score set has small additive doubling while the physical one-port label/shift sets already have small quotient doubling in
   \[
   G_q=\mathbf F_q\times\mathbf F_q^\times.
   \]

This is a cleaner input for the synchronized-strip expansion theorem.

Branch 2 is especially rigid: the same physical strip is simultaneously nonexpanding in an exact characteristic-zero score coordinate and in the genuine finite-field one-port label coordinates.

A bounded-degree exact carrier extracted from either branch is already paid by the terminal-curve / Bombieri--Pila ledgers.

## 8. Right port

The identical argument applies to the companion right-port correspondence graphs.

If Branch B is absent, one may retain a common partner family on which both ports have a near-linear menu of critical shifts with polynomially broad exact outer-translation support.

Thus the next genuinely new theorem should couple the two ports before any new pigeonhole to a fixed \(U\) or \(V\).
