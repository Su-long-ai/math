# Rooted positive fans transfer almost all joint energy to the double-nontrivial spectrum

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** proved rooted positive-to-joint-spectrum transfer with only \(n^{-1+o(1)}\) loss.  This removes the near-critical zero-slice exception from the previous fan dichotomy.  Scalar eighth remains OPEN at the global positive-source / rooted-Bessel normalization comparison.

The previous checkpoint proved that every rooted fan with \(K\le p/4\)
already has large double-nontrivial voltage/quotient spectrum.

For \(K\asymp p\), the exact inclusion--exclusion formula left two possible
zero-slice obstructions:

1. concentration at fixed additive voltage \(\zeta\);
2. concentration at fixed quotient phase \(\nu\).

Both zero slices are in fact too thin on a rooted physical fan.  Each
single-coordinate cell contains only \(O(nM^{o(1)})\) **complete output
conditional states**, while
\[
                         p=n^{2+o(1)}.
\]

Therefore their contribution to the normalized spectral identity is smaller
than the full joint energy by \(n^{-1+o(1)}\).

## 1. Rooted physical setup

Fix one C01 input conditional state
\[
                         x_*
\]
and one physical source-chord role
\[
                         c=(x,y)
\]
inside it.

Let \(\mathcal F\) be any retained family of output conditional states,
after arbitrary exact-carry, broad-\(\tau\), padded, endpoint-disjoint and
row restrictions.

Put the leaves in one dyadic positive-weight block:
\[
                         \beta\le w_i<2\beta.
\tag{1}
\]

For one leaf use the genuine physical joint label
\[
                         (\zeta_i,\nu_i)
       \in
                         \mathbf F_p\times\mathbf F_p^\times.
\]

Define
\[
 \mu(\zeta,\nu)
   =\sum_{i:(\zeta_i,\nu_i)=(\zeta,\nu)}w_i,
\]
\[
 P=\sum_{\zeta,\nu}\mu(\zeta,\nu),
\qquad
 Q=\sum_{\zeta,\nu}\mu(\zeta,\nu)^2.
\tag{2}
\]

## 2. Fixed voltage has only \(O(n)\) complete leaves

The current C02 rooted voltage theorem gives, for one fixed physical source
chord \(c\) and one voltage value \(\zeta_0\),
\[
 \boxed{
 \#\{\text{geometric target chords with }\zeta=\zeta_0\}
 \le
 n\,M^{o(1)}.
 }
\tag{3}
\]

Restoring the fixed exact-level / conditional-state provenance costs only
the standing subpower factor, as in the critical-rooted joint-label
checkpoint.

Equivalently, on the present complete rooted fan,
\[
 \boxed{
 \#\{i:\zeta_i=\zeta_0\}
 \le n\,M^{o(1)}.
 }
\tag{4}
\]

Hence the additive marginal cell mass obeys
\[
 m_\zeta
 :=\sum_\nu\mu(\zeta,\nu)
 \le
 n\,M^{o(1)}\beta.
\tag{5}
\]

Therefore
\[
\begin{aligned}
 S_\zeta
 &:=
 \sum_\zeta m_\zeta^2\\
 &\le
 \left(\max_\zeta m_\zeta\right)
 \sum_\zeta m_\zeta\\
 &\le
 n\,M^{o(1)}\beta P.
\end{aligned}
\tag{6}
\]

## 3. Fixed quotient phase also has only \(O(n)\) complete leaves

This bound follows from two existing physical fibre theorems.

Fix
\[
                         \nu=\nu_0.
\]

Choose the first physical target endpoint \(z\in A\).  There are at most
\(n\) choices.

The fixed-source/fixed-boundary quotient theorem
\`integrator-fixed-boundary-quotient-phase-fibre.md\` gives
\[
 \boxed{
 c,\ z,\ \nu_0\text{ fixed}
 \Longrightarrow
 \le2
 \text{ target companions }w.
 }
\tag{7}
\]

Thus there are at most \(2n\) possible selected target chords
\[
                         d=(z,w)
\]
at this quotient phase.

Each target chord fixes its true original target score row
\[
                         h=P(z)-P(w),
\]
hence the cross-row colour
\[
                         \delta=g(x_*)-h.
\]

For fixed rooted input \(x_*\) and fixed \(\delta\), the current corrected
full-frequency relation has degree at most 108.

Therefore
\[
 \boxed{
 \#\{i:\nu_i=\nu_0\}
 \le
 216\,n\,M^{o(1)}.
 }
\tag{8}
\]

Consequently the multiplicative marginal masses
\[
 m_\nu:=\sum_\zeta\mu(\zeta,\nu)
\]
satisfy
\[
                         m_\nu
 \le
 n\,M^{o(1)}\beta,
\]
and
\[
 \boxed{
 S_\nu
 :=
 \sum_\nu m_\nu^2
 \le
 n\,M^{o(1)}\beta P.
 }
\tag{9}
\]

## 4. Compare the zero slices with the full joint energy

Because every nonempty joint cell contains at least one dyadic leaf of
weight \(\ge\beta\),
\[
 \mu(\zeta,\nu)^2
 \ge
 \beta\,\mu(\zeta,\nu)/2
\]
up to an absolute dyadic constant.  Summing,
\[
 \boxed{
 Q\ge c\,\beta P
 }
\tag{10}
\]
for one absolute \(c>0\).

Combining (6), (9) and (10),
\[
 \boxed{
 S_\zeta,\ S_\nu
 \le
 n\,M^{o(1)}Q.
 }
\tag{11}
\]

## 5. Exact inclusion--exclusion now has no large zero slice

The normalized double-nontrivial energy is
\[
 V_{\rm mix}
 =
 Q
 -{S_\zeta\over p-1}
 -{S_\nu\over p}
 +{P^2\over p(p-1)}.
\tag{12}
\]

The last term is nonnegative.  Use (11):
\[
\begin{aligned}
 V_{\rm mix}
 &\ge
 Q
 -
 n\,M^{o(1)}Q
 \left({1\over p-1}+{1\over p}\right).
\end{aligned}
\]

At the historical critical first-prime scale
\[
                         p=n^{2+o(1)},
\]
hence
\[
 \boxed{
 V_{\rm mix}
 \ge
 \bigl(1-n^{-1+o(1)}\bigr)Q.
 }
\tag{13}
\]

In particular, for all sufficiently large inputs,
\[
 \boxed{
                         V_{\rm mix}\ge Q/2.
 }
\tag{14}
\]

This holds for **every fan size** \(K\), including \(K\asymp p\).

## 6. Quantitative positive lower

From the dyadic block,
\[
                         P\asymp K\beta.
\]
Cauchy on at most \(K\) occupied joint cells gives
\[
                         Q\ge P^2/K.
\]

Therefore
\[
 \boxed{
 V_{\rm mix}
 \ge
 M^{-o(1)}
 {P^2\over K}.
 }
\tag{15}
\]

For the operator-excess rooted fan of
\`five-root-weighted-rooted-fan-joint-energy.md\`, this is a genuine lower
on exactly the spectral sector
\[
                         \xi\ne0,
\qquad                    \chi\ne\mathbf1
\]
required by the mixed B09 machinery.

No broad-label alternative remains at rooted level.

## 7. Why the earlier zero-slice warning was necessary

The universal inclusion--exclusion identity alone permits a critical
\(n\times n\) grid:

* \(n\) additive labels;
* \(n\) multiplicative labels;
* subpower joint multiplicity.

Such a grid could make one zero slice large.

The new input is physical: neither one-coordinate fibre can contain
\(n^2\) leaves.

Both are only \(O(nM^{o(1)})\), and the Haar denominator is
\(p\asymp n^2\).

That strict dimension gap is exactly what kills the zero slices.

## 8. Updated padded positive-to-spectrum interface

The rooted transfer arrow is now proved:
\[
\boxed{
\begin{array}{c}
\text{positive rooted physical fan}\\
\downarrow\quad\text{exact inclusion--exclusion + one-coordinate fibres}\\
\text{double-nontrivial }(\xi,\chi)\text{ mass}
\end{array}
}
\tag{16}
\]

with only \(n^{-1+o(1)}\) relative loss against the full joint
Plancherel energy, and no fixed-power loss.

The unresolved padded step is therefore one level higher:

> transfer the original global positive same-level reservoir into a
> collection of rooted fan blocks with enough total \(P^2/K\) mass, while
> retaining the original \(1/(N_gN_h)\) normalization.

Once rooted, the spectral typing is no longer an obstruction.
