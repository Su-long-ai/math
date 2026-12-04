# Integrator checkpoint — heavy-strip secant mode closes source selection, but the legacy CP35 amplification is scale-incompatible

**Branch:** research/main-three-record-primitive-determinant-20261204  
**Date:** 2026-12-04  
**Status:** PROVED cross-branch typing theorem + quantitative no-go for the naive CP35 splice. The unrestricted scalar eighth remains **OPEN**.

This reconciles the newest results on the global secant-pricing and spectral signed-to-positive branches.

The important update is two-sided.

1. On a canonical root-private heavy strip, the original positive pair source now **does** supply a genuine q-native nonprincipal mode together with a nontrivial exact secant-Haar character on the same ordered pair atoms. This joint lower can be packaged as a legitimate Hilbert-valued physical source without any dimension loss.
2. That source is still only at the pair-\(\ell^2\) scale \(Q_2\). Feeding it into the historical CP35 center-Cauchy / same-code amplification loses too much before the all-\(\delta\) Gram is reached. Therefore the next theorem must act directly on the pair/covariance state, not route the new source back through the old leaf-amplification entrance.

No character-selection, secant-menu, or Hilbert-dimension gap remains in this statement.

## 1. Canonical weighted strip and the new joint lower

Let
\[
\mathcal B=\{R_1,\ldots,R_K\}
\]
be one canonical globally root-private q-native heavy strip, after the already-paid coordinate-axis deletions. Let \(\mathcal P\) be its genuine ordered pair atoms and let
\[
a_e\ge0,\qquad e\in\mathcal P
\]
be the original physical pair coefficients.

Write
\[
Q_2=\sum_{e\in\mathcal P}a_e^2.
\tag{1}
\]

Each pair carries the already-physical q-native labels
\[
(\tau_e,H_e,c_e)
\in\mathbf F_q\times\mathbf F_q\times\mathbf F_q^\times
\]
and the exact characteristic-zero secant label
\[
Z_e=\mathcal S_\Lambda(s_e)
=\prod_j(s_e+\lambda_j)\in\mathbf Q^\times.
\tag{2}
\]

The newest global-pricing theorem proves
\[
\boxed{
\mathbb E_{\eta}\,
\frac1{q^2(q-1)}
\sum_{\gamma,\xi}
\sum_{\chi\ne1}
\left|
\sum_{e\in\mathcal P}
a_e\,e_q(\gamma\tau_e+\xi H_e)
\chi(c_e)\eta(Z_e)
\right|^2
\ge
\left(\frac34-o(1)\right)Q_2 .
}
\tag{3}
\]

This is a same-atom positive-to-signed theorem. In particular the old observable-selection mismatch is gone on this carrier.

## 2. Exact Hilbert packaging

Let
\[
\Omega
=
\mathbf F_q\times\mathbf F_q\times\widehat{\mathbf Q^\times}
\]
with the normalized counting/Haar probability measure in
\((\gamma,\xi,\eta)\), and put
\[
\mathsf H=L^2(\Omega).
\]

For each fixed q-native multiplicative character \(\chi\), define
\[
v_\chi(e)(\gamma,\xi,\eta)
=
e_q(\gamma\tau_e+\xi H_e)\,
\chi(c_e)\,
\eta(Z_e).
\tag{4}
\]
Then
\[
\boxed{\|v_\chi(e)\|_{\mathsf H}=1}
\tag{5}
\]
for every physical pair atom.

Define the actual pair-source vector
\[
\mathcal S_\chi
=
\sum_{e\in\mathcal P}a_e\,v_\chi(e)
\in\mathsf H.
\tag{6}
\]

By Fubini, (3) is exactly
\[
\boxed{
\frac1{q-1}
\sum_{\chi\ne1}
\|\mathcal S_\chi\|_{\mathsf H}^2
\ge
\left(\frac34-o(1)\right)Q_2 .
}
\tag{7}
\]

Thus the heavy-strip result already has the precise vector-valued form required by any subsequent Hilbert-stable physical operator theorem. No choice of one \((\gamma,\xi,\eta)\) is necessary, and no factor \(\dim\mathsf H\) appears.

Moreover one may tensor \(\mathsf H\) with any additional deterministic physical Hilbert coordinate on which each atom acts by a unit vector or a diagonal unitary. In particular outer records, exact carries, and the eventual full-frequency coordinates may remain attached. This observation does not create a new lower by itself; it only records that the existing lower is already type-compatible with Hilbert amplification.

## 3. Dyadic physical scale

On the standard heavy-strip dyad, suppose
\[
N_{g(R_j)}\asymp G
\]
for all retained leaves. The physical Cartesian pair coefficient is then, up to the common subpower/fixed-role factor,
\[
a_{jk}\asymp G^{-2}.
\tag{8}
\]

With \(K\) leaves,
\[
\boxed{
P:=\sum_ea_e\asymp K^2G^{-2},
\qquad
Q_2\asymp K^2G^{-4}.
}
\tag{9}
\]

The complete clean two-port reservoir already proved for the same book has positive common-boundary weight
\[
\boxed{
\Theta_{\mathcal B}^{\rm wt}
\gg
K^4G^{-8}
\asymp Q_2^2.
}
\tag{10}
\]

So the natural next covariance scale is literally the square of the new pair-\(\ell^2\) signed source.

## 4. Why the legacy CP35 entrance does not accept this source

The Hilbert-valued CP35 theorem is analytically exact, but its entrance inequality is
\[
\mathcal P_\chi
\ge
\frac{\|\mathcal S_\chi\|_{\mathsf H}^2}{D n^2},
\tag{11}
\]
followed by the same-code subtraction
\[
\mathcal D_\chi\le K_0 S_+,
\qquad K_0=M^{o(1)},
\tag{12}
\]
where \(S_+\) is the original positive leaf-pair mass.

On the present dyadic strip,
\[
S_+\asymp P\asymp K^2G^{-2}.
\tag{13}
\]
The new source lower only gives
\[
\mathbb E_\chi\|\mathcal S_\chi\|^2
\gg Q_2
\asymp K^2G^{-4}.
\tag{14}
\]

Hence the positive part of the CP35 bracket is at most
\[
\frac{Q_2}{D n^2}
\asymp
\frac{K^2}{D n^2G^4},
\tag{15}
\]
whereas the same-code subtraction is of order
\[
K_0P
\asymp
K_0\frac{K^2}{G^2}.
\tag{16}
\]

Their ratio is
\[
\boxed{
\frac{Q_2/(Dn^2)}{K_0P}
\asymp
\frac1{DK_0\,n^2G^2},
}
\tag{17}
\]
which is far below one on every nontrivial physical row population.

Thus the bracket in the historical CP35 lower is not merely non-sharp here; the new \(Q_2\)-scale source does not pass its entrance threshold at all.

This is not a failure of the Hilbert-valued extension. It is a mismatch of homogeneity: CP35 was designed to amplify a coherent leaf source before the pair-\(\ell^2\) collapse, whereas (3) is already a signed theorem on pair atoms after that collapse.

## 5. Even a book-local first Cauchy does not repair the homogeneity

One might replace the crude global center count \(Dn^2\) in (11) by the actual \(K\) centers of one fixed book. Then the first term becomes at best
\[
Q_2/K\asymp K G^{-4}.
\tag{18}
\]

The subtraction (16) remains at the linear pair scale
\[
K^2G^{-2}.
\]

Therefore
\[
\frac{Q_2/K}{K_0P}
\asymp
\frac1{K_0KG^2}\ll1
\tag{19}
\]
on a polynomial heavy strip.

So the obstruction is not the use of \(n^2\) rather than \(K\). It is intrinsic to re-entering a leaf-level same-code subtraction after the source has already become pair-\(\ell^2\).

## 6. Correct next operator state

The new source should therefore remain on
\[
\boxed{\text{ordered pair / covariance states}}
\]
from this point onward.

Squaring (6) canonically gives
\[
\|\mathcal S_\chi\|_{\mathsf H}^2
=
\sum_{e,f}
a_ea_f
\langle v_\chi(e),v_\chi(f)\rangle_{\mathsf H},
\tag{20}
\]
which already has the four-leaf weight scale
\[
a_ea_f\asymp G^{-4}.
\]

The positive two-port reservoir (10) is also a four-leaf object. Hence the lawful remaining comparison is between

- the covariance/tensor square of the joint pair mode; and
- the genuine common-boundary/full-frequency four-leaf relation,

**before** a new leaf-level Cauchy or same-code subtraction is inserted.

This aligns with the spectral branch's exact tensor-square typing and with the completely Hilbert-valued all-\(\delta\) upper.

## 7. What the all-delta theorem now guarantees

Once the covariance source has been legally Gramized into the genuine full-frequency all-\(\delta\) physical relation, the spectral theorem gives
\[
\boxed{
\|K_{\rm all\text{-}\delta}\otimes I_{\mathsf H}\|
\ll M^{o(1)}n^{-1},
}
\tag{21}
\]
even with the q-native nonprincipal character, exact secant-Haar coordinate, carry and B09 unit phases, opposite records and outer data retained as Hilbert decorations.

Therefore no further character-placement or coefficient-scalarization problem remains **after** the Gram placement.

## 8. Exact remaining theorem

The surviving heavy-strip task is now:

> **Pair-covariance full-frequency placement.**  
> Starting from the vector source (6)--(7) on one canonical root-private heavy strip, perform the actual shared full-frequency Gram on its tensor square and prove either
>
> 1. a fixed fraction/power fraction of the \(Q_2^2\) covariance mass lands in the genuine all-\(\delta\) relation, where (21) gives strict contraction; or
> 2. failure of such placement forces a bounded-degree exact four-leaf/multi-record carrier already payable by the cross-prime incidence ledger.

A mere bounded target fibre, another pair character, or a new CP35 leaf-amplification cannot close this step.

## 9. Verdict

**CLOSED on canonical heavy strips**

- positive source to genuine q-native nonprincipal mode;
- refinement by a nontrivial exact secant-Haar observable;
- exact Hilbert-valued source packaging;
- upper-side Hilbert/phase stability after full-frequency placement.

**RULED OUT**

- feeding the \(Q_2\)-scale heavy-strip source back through the legacy CP35 center-Cauchy / same-code subtraction.

**OPEN**

- direct pair-covariance to full-frequency all-\(\delta\) placement or an exact multi-record carrier inverse.

This is narrower than the previous positive-to-signed transfer frontier: the missing object is now a four-leaf covariance/Gram theorem on the already synchronized physical book.
