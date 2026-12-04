# Spectral branch — the root-scale all-\(\delta\) contraction is completely Hilbert-valued and phase-stable

**Branch:** research/spectral-signed-positive-transfer  
**Status: PROVED upper-side placement lemma. Main scalar eighth remains OPEN.**

On the bank-first globally \(p\)-root-injective carrier, main proves the
full-frequency all-\(\delta\) physical kernel
\[
K_{\rm all\text{-}\delta}(e,e')
=
1_{e\sim e'}u_{e,e'}\sqrt{\omega_e\omega_{e'}},
\qquad |u_{e,e'}|\le1,
\]
with
\[
\|K_{\rm all\text{-}\delta}\|_{2\to2}
\ll M^{o(1)}n^{-1}.
\]

The proof is a weighted Schur argument using only

- forward and reverse physical degree \(O(n)\);
- the original state weight \(\omega_e\le n^{-2}\).

This note records the consequence for the spectral/signed branch:

> the same \(n^{-1}\) bound holds with arbitrary retained Hilbert
> coefficients and arbitrary unit-modulus literal-B09 / carry / outer-data
> decorations on the physical relation.

Thus, once a centered B09 source has legitimately entered the genuine
\((\gamma,r,s)\) full-frequency relation, the upper side has no remaining
character-placement, opposite-record, or coefficient-scalarization loss.

The only live issue is constructing that source from the original positive
scalar excess before collapse.

---

## 1. Hilbert amplification costs exactly nothing

Let \(\mathsf H\) be an arbitrary Hilbert space and consider
\[
\mathcal K
=
K_{\rm all\text{-}\delta}\otimes I_{\mathsf H}
\]
on
\[
\ell^2(E)\otimes\mathsf H.
\]

Since tensoring by the identity preserves the operator norm,
\[
\boxed{
\|\mathcal K\|
=
\|K_{\rm all\text{-}\delta}\|
\ll M^{o(1)}n^{-1}.
}
\tag{1}
\]

Equivalently, for arbitrary vectors \(a_e\in\mathsf H\),
\[
\left|
\sum_{e\sim e'}
\sqrt{\omega_e\omega_{e'}}
u_{e,e'}
\langle a_e,a_{e'}\rangle_{\mathsf H}
\right|
\ll
M^{o(1)}n^{-1}
\sum_e\|a_e\|_{\mathsf H}^2.
\tag{2}
\]

No factor depending on \(\dim\mathsf H\) appears.

---

## 2. Direct weighted-Schur proof for operator-valued coefficients

More generally, let
\[
U_{e,e'}:\mathsf H_{e'}\to\mathsf H_e
\]
be contractions,
\[
\|U_{e,e'}\|\le1,
\]
on a direct sum of arbitrary physical Hilbert fibres.

Define
\[
\mathbb K(e,e')
=
1_{e\sim e'}
\sqrt{\omega_e\omega_{e'}}
\,U_{e,e'}.
\tag{3}
\]

The scalar row majorant is
\[
\sum_{e'}\|\mathbb K(e,e')\|
\le
\sum_{e'\sim e}\sqrt{\omega_e\omega_{e'}}
\ll
n\cdot n^{-2}
\ll n^{-1},
\]
and the same holds for columns.

The operator-valued Schur test gives
\[
\boxed{
\|\mathbb K\|
\ll M^{o(1)}n^{-1}.
}
\tag{4}
\]

So the upper is stable not only under a common Hilbert identity but under
arbitrary norm-one physical block decorations.

---

## 3. Literal B09 phases are admissible decorations

For a fixed genuine physical multiplicative character \(\chi\), any literal
B09 factor on a full-frequency physical transition has modulus one:
\[
|\chi(\theta(e,e'))|=1.
\]

Therefore the decorated kernel
\[
K_\chi(e,e')
=
K_{\rm all\text{-}\delta}(e,e')
\chi(\theta(e,e'))
\tag{5}
\]
has exactly the same Schur majorants and hence
\[
\boxed{
\|K_\chi\|
\ll M^{o(1)}n^{-1}
}
\tag{6}
\]
uniformly in \(\chi\).

The same is true for products of the already-typed

- opposite B09 phase;
- exact-carry phase;
- graph-gap phase when it is an existing physical coordinate;
- orientation signs;
- deterministic A02/B03 masks.

No second character is introduced.

---

## 4. Opposite physical data may remain Hilbert coordinates

The two-transition B09 placement theorem puts the opposite record data
\[
(c',d',\text{lifts, rows, endpoint provenance},\ldots)
\]
in an auxiliary Hilbert basis.

Its B09, carry and graph-gap factors are diagonal unitaries on that basis.

Taking this auxiliary space as \(\mathsf H\) in (1) or (4) shows that the
root-scale all-\(\delta\) contraction survives the **full two-transition
literal coefficient**, not merely a scalarized forward phase.

Thus the following operations are all legal before the final norm:

1. retain the opposite physical transition;
2. retain outer records;
3. retain exact carries and original rows;
4. apply the single genuine B09 character;
5. perform the genuine \((\gamma,r,s)\) full-frequency Gram;
6. use the all-\(\delta\) \(n^{-1}\) Schur contraction.

---

## 5. Centered scalar and anchor covariances are also admissible

The two centered kernels proved on this branch,

\[
G_{\rm hard}(t,t')
=
\frac{K^\circ(t,t')}{R_0}
\]
and
\[
G_{\rm anc}(t,t')
=
\frac{m^\circ(t,t')}{\sqrt{A_tA_{t'}}},
\]
are completely contractive Schur multipliers.

Therefore they may be applied to the hard-level block index before or after
the Hilbert amplification in (1), with no increase of the all-\(\delta\)
operator norm.

Concretely, a physical block kernel carrying any combination of

- centered hard-level covariance;
- centered common-anchor covariance;
- literal B09 unit phases;
- opposite-record Hilbert coordinates

still has norm
\[
\ll M^{o(1)}n^{-1}
\]
once its physical support lies inside the genuine all-\(\delta\)
full-frequency relation.

---

## 6. What is *not* being multiplied

This lemma does **not** multiply the all-\(\delta\) \(n^{-1}\) with the
historical normalized B09 \(5/p\) as two independent gains.

The all-\(\delta\) estimate is the target physical contraction **after** the
centered signed source has entered the shared full-frequency Gram.

Any character/graph-gap Parseval factor already used to create that source
must keep its original normalization. It cannot be counted again in (6).

The point of (6) is placement stability, not a second formal saving.

---

## 7. Exact remaining arrow

The upper side is therefore complete in the following conditional form:

\[
\boxed{
\text{centered B09 / scalar Hilbert source}
\ \xrightarrow{\text{genuine }(\gamma,r,s)\text{ Gram}}\
\text{all-\(\delta\) physical relation}
\ \xrightarrow{\;n^{-1}\;}\
\text{target upper}.
}
\tag{7}
\]

All original weights and outer records can remain present through this arrow.

What is still missing is only

\[
\boxed{
\text{original positive scalar excess}
\longrightarrow
\text{the centered Hilbert source on the left of (7)}
}
\tag{8}
\]

at the required strength and before any positive collapse.

This is now the unique spectral signed-to-positive placement obstruction on
this branch. The unrestricted scalar eighth remains OPEN.
