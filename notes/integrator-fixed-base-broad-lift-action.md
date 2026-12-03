# Integrator checkpoint — one physical center contains a fixed-base broad lift action inside one complete word cell

**Status: PROVED combinatorial strengthening of the C02 dense lift-to-shift branch. Scalar eighth remains OPEN at the physical cubic classification of this action.**

Work in the C02 low-doubling/non-translation-broad branch, with one terminal partner center \(f\).

For every retained critical shift
\[
a\in\mathcal A,
\qquad
|\mathcal A|=K^{1-o(1)},
\]
C02 has refined the left and right one-port correspondence graphs to fixed canonical CRT translations
\[
v_a^L,\qquad v_a^R
\]
with source-domain sets
\[
E_a^L,\ E_a^R\subset\Gamma,
\qquad
|E_a^L|,|E_a^R|
\ge
K^{1-\varepsilon-o(1)}.
\]
The physical identities are
\[
\ell_{e_0}(x)
=
a\,\ell_f(x+v_a^L),
\qquad x\in E_a^L,
\tag{1}
\]
and
\[
\rho_{e_0}(z)
=
a^{-1}\rho_f(z+v_a^R),
\qquad z\in E_a^R.
\tag{2}
\]

Here \(\Gamma\) is the synchronized canonical lift graph and
\[
0<\varepsilon<1/10
\]
is arbitrary fixed.

Then there exists one fixed pair of physical strip states
\[
\boxed{(x_0,z_0)\in\Gamma^2}
\]
and a set of critical shifts
\[
\boxed{
\mathcal A_0\subset\mathcal A,
\qquad
|\mathcal A_0|
\ge
K^{1-2\varepsilon-o(1)}
}
\tag{3}
\]
such that for every \(a\in\mathcal A_0\),
\[
x_0\in E_a^L,\qquad z_0\in E_a^R.
\]

Consequently, writing
\[
y_a=x_0+v_a^L,
\qquad
w_a=z_0+v_a^R,
\]
we have
\[
\boxed{
\ell_f(y_a)=a^{-1}c_L,
\qquad
\rho_f(w_a)=a\,c_R,
}
\tag{4}
\]
where
\[
c_L=\ell_{e_0}(x_0),
\qquad
c_R=\rho_{e_0}(z_0)
\]
are fixed.

Hence
\[
\boxed{
\ell_f(y_a)\rho_f(w_a)
=
c_Lc_R
=:g_*
}
\tag{5}
\]
for every \(a\in\mathcal A_0\).

Moreover the maps
\[
a\mapsto v_a^L,\qquad
a\mapsto v_a^R
\]
are injective on \(\mathcal A_0\). Therefore the target records
\[
y_a,\qquad w_a
\]
are pairwise distinct on each shore, and (5) gives a near-linear family of genuinely different exact-lift outer pairs in one literal complete-word cell for the **same physical center** \(f\).

## Proof

For each \(a\), put
\[
P_a=E_a^L\times E_a^R\subset\Gamma^2.
\]
Then
\[
|P_a|
\ge
K^{2-2\varepsilon-o(1)}.
\]

Summing over
\[
|\mathcal A|=K^{1-o(1)}
\]
gives
\[
\sum_{a\in\mathcal A}|P_a|
\ge
K^{3-2\varepsilon-o(1)}.
\tag{6}
\]

Since
\[
|\Gamma^2|=K^{2+o(1)},
\]
some
\[
(x_0,z_0)
\]
belongs to at least
\[
K^{1-2\varepsilon-o(1)}
\]
sets \(P_a\). Those shifts form \(\mathcal A_0\), proving (3).

For \(a\in\mathcal A_0\), substitute \(x_0,z_0\) into (1)--(2) to obtain (4), hence (5).

If
\[
a\ne b
\]
but
\[
v_a^L=v_b^L,
\]
then with the same fixed source \(x_0\) the two left correspondence edges are literally the same ordered physical edge
\[
(x_0,x_0+v_a^L).
\]
That edge has one unique quotient shift, contradicting \(a\ne b\). Thus \(a\mapsto v_a^L\) is injective. The right map is identical. This completes the proof.

## Structural consequence

The flat branch is stronger than a pair of isolated autocorrelations.

It contains a physical partial action
\[
a
\longmapsto
(v_a^L,v_a^R)
\]
of a near-linear critical-shift set on one fixed base pair \((x_0,z_0)\), with the exact label law
\[
a
\longmapsto
(a^{-1}c_L,\ a c_R).
\]

Because the original critical-shift core may be chosen with subpower quotient doubling, \(\mathcal A_0\) satisfies
\[
|\mathcal A_0\mathcal A_0^{-1}|
\le K^{1+o(1)}.
\]
Relative to
\[
|\mathcal A_0|\ge K^{1-2\varepsilon-o(1)},
\]
this is a \(K^{2\varepsilon+o(1)}\)-approximate-group bound, with \(\varepsilon\) arbitrarily small fixed.

On the exact side, both
\[
v_a^L=(\Delta\rho_a^L,\Delta L_a^L),
\qquad
v_a^R=(\Delta\rho_a^R,\Delta L_a^R)
\]
are literal canonical CRT lift translations, not modular decorations.

Thus the terminal flat branch may be restated as:

> one physical center \(f\), one fixed base pair of outer records, and a near-linear approximate-group set of genuine one-port shifts act through pairwise distinct exact CRT translations on both shores while preserving one complete word label.

## Exact successor

Classify the physical graph
\[
\boxed{
\mathfrak G_f
=
\{(a,v_a^L,v_a^R):a\in\mathcal A_0\}.
}
\tag{7}
\]

Useful outcomes:

1. **bounded-degree exact carrier:** a power-rich subset of \(\mathfrak G_f\) lies on a characteristic-zero curve/surface whose endpoint projection is already paid by the terminal cross-prime theorem;
2. **Freiman-type rigidity:** the genuine cubic one-port maps force
   \[
   a\mapsto(v_a^L,v_a^R)
   \]
   to preserve a nontrivial exact additive relation, contradicting the Latin--Sidon sharpness model;
3. **fixed-power expansion:** the physical image of a \(K^{1-o(1)}\) approximate-group shift core cannot remain supported on only \(K^{1+o(1)}\) exact lift states on both shores;
4. **countermodel:** construct an actual synchronized cubic strip realizing (7) asymptotically.

Do not reduce this back to one pair \(a,b\) unless a later algebraic theorem specifically requires a fixed relative shift.
