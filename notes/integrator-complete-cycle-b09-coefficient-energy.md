# Main integrator — complete weighted-cycle moment is the exact coefficient energy for the closed-word B09 transform

**Status: PROVED exact coefficient normalization.**  The complete overlapping weighted cycle family can be fed directly into the already-proved Hilbert-valued closed-word B09 transform, across all cubic increment words and without edge-disjoint thinning.  The unrestricted scalar eighth remains OPEN at the final two-port/shared-projector synthesis.

Use the complete retained true \(2k\)-cycle family
\[
\mathscr C_{2k}
\]
on the bank-first physical carrier.

For every physical edge state put
\[
b_e=\frac1{n^2N_{g(e)}},
\]
and for every oriented cycle
\[
C=(e_0,\ldots,e_{2k-1})
\]
put
\[
\boxed{
B_C=\prod_{j=0}^{2k-1}b_{e_j}.
}
\tag{1}
\]

Fix one distinguished cycle position \(j\).

---

## 1. The entire complementary cycle is one Hilbert coordinate

For a distinguished physical B09 transition \((c,d)=e_j(C)\), let the auxiliary Hilbert basis be indexed by the actual complementary cycle data
\[
m_C=(e_r(C))_{r\ne j}
\]
together with every deterministic physical label already retained:

- exact lifts;
- original rows;
- exact scalar/carry data;
- A02/B03 codes;
- endpoint/private/hole masks;
- first-prime provenance;
- role colours.

For each distinguished \((c,d)\), define
\[
a_{c,d}\in\mathcal H_c
\]
by
\[
\boxed{
a_{c,d}(m_C)
=
B_C^{1/2}z_C
}
\tag{2}
\]
when \(e_j(C)=(c,d)\), and zero otherwise, where
\[
|z_C|\le1
\]
contains only scalar signs/unit-modulus decorations not already represented by diagonal Hilbert operators.

Every oriented physical cycle occurs exactly once for the fixed distinguished position.

Hence this is not a copy map.

---

## 2. Exact coefficient energy

By orthogonality of the complementary physical-cycle basis,
\[
\sum_{c,d}\|a_{c,d}\|^2
=
\sum_{C\in\mathscr C_{2k}}B_C|z_C|^2.
\tag{3}
\]

For the unit positive cycle source \(z_C=1\),
\[
\boxed{
\sum_{c,d}\|a_{c,d}\|^2
=
\mathcal M_{2k}
:=
\sum_{C\in\mathscr C_{2k}}B_C.
}
\tag{4}
\]

This is the complete overlapping weighted cycle moment.

The row-normalized weighted-cycle theorem gives
\[
\mathcal M_{2k}
\ge
M^{-o(1)}
n^{-4k}
\left(\frac{A_t}{n}\right)^{2k}
\tag{5}
\]
on the hard exact level, after the already-legal finite conflict/rainbow thinning.

No word localization or edge-disjoint packing has been used.

---

## 3. All nondistinguished physical phases remain diagonal Hilbert unitaries

The closed-word placement theorem already proves that, for one actual multiplicative character \(\chi\),

- every nondistinguished literal B09 phase;
- every nondistinguished graph-gap Fourier phase;
- exact carry phases;
- deterministic physical selectors

act diagonally on the complementary Hilbert coordinate \(m_C\).

Therefore they preserve (3)--(4) exactly.

The distinguished transform is still
\[
B_{\chi,\xi}(c)
=
\sum_d
a_{c,d}\,
\chi(\theta_0(c,d))^{\varepsilon_0}
e_p(\xi\sigma_0r_0(d)),
\tag{6}
\]
up to one common Hilbert unitary.

---

## 4. Apply the existing all-target-row B09 theorem

The closed-word Hilbert theorem gives
\[
\sum_{c,\chi,\xi}
\|B_{\chi,\xi}(c)\|^2
\le
5M^{o(1)}p(p-1)
\sum_{c,d}\|a_{c,d}\|^2.
\tag{7}
\]

With synthesis normalization
\[
\widetilde B_{\chi,\xi}
=
\frac{B_{\chi,\xi}}{p\sqrt{p-1}},
\]
this becomes
\[
\boxed{
\sum_{c,\chi,\xi}
\|\widetilde B_{\chi,\xi}(c)\|^2
\le
\frac{5M^{o(1)}}p
\mathcal M_{2k}.
}
\tag{8}
\]

Thus the one-port closed-word square-function upper acts on the **entire**
overlapping weighted cycle source with no extra factor from

- the number of cubic words;
- prefix multiplicity;
- cycle overlap;
- row-population replication.

---

## 5. Compatibility with the weighted overlapping-cycle incidence

The separate weighted-incidence theorem puts

\[
\mathsf H_E=\ell^2(E,b),
\qquad
\mathsf H_C=\ell^2(\mathscr C_{2k},B)
\]
and proves the ordinary position pullback has no positive-power copy loss.

In counting coordinates, the incidence coefficient from cycle \(C\) to a distinguished edge \(e_j(C)\) is
\[
\left(\frac{B_C}{b_{e_j(C)}}\right)^{1/2}.
\tag{9}
\]

If a physical edge block contributes the natural factor
\[
\sqrt{b_{e_i(C)}b_{e_j(C')}},
\]
then the induced cycle-pair coefficient is exactly
\[
\sqrt{B_CB_{C'}}.
\tag{10}
\]

For the same cycle,
\[
\boxed{
\sqrt{\frac{B_C}{b_i}}
\sqrt{b_ib_j}
\sqrt{\frac{B_C}{b_j}}
=
B_C.
}
\tag{11}
\]

Therefore the coefficient energy (4), the weighted-cycle Hilbert space and the physical edge-block composition all use the same moment order.

---

## 6. What equation (8) resolves

The former question

> can the complete overlapping weighted cycle source be placed into the closed-word B09 theorem without fixing a cubic word or losing the multiplicative cycle moment?

is answered **yes**.

The exact input energy seen by the B09 square function is
\[
\mathcal M_{2k}
\]
itself.

This removes the cross-word coefficient-normalization gate.

---

## 7. Shared-projector guardrail

Equation (8) is still a one-port square-function estimate.

The closed word has one physical graph-gap frequency and one physical multiplicative character.  Separate Plancherel on a complementary scalar port may pay the reciprocal frequency energy and cancel the formal \(p^{-1}\).

Therefore one must **not** infer
\[
\text{scalar saving}=p^{-1}
\]
from (8) alone.

Likewise the root-injective all-\(\delta\) physical Schur bound
\[
\|K_{\rm all-\delta}\|\ll n^{-1}
\]
must not automatically be multiplied by the \(p^{-1}\) in (8).  A product is lawful only after the intermediate physical/cycle map is proved contractive in the exact scalar synthesis.

The weighted overlapping-cycle incidence theorem supplies the copy/weight contraction.  The remaining issue is the exact two-port/shared-projector operator ordering.

---

## 8. Current long-signed frontier

At this point the following are all target-safe:

1. weighted closed-cycle extraction with original reciprocal rows;
2. all-word overlapping-cycle Hilbert normalization;
3. literal B09 phase/carry/graph-gap placement;
4. complete-cycle B09 coefficient energy (8);
5. root-scale all-\(\delta\) physical Schur on the same bank-first root-injective carrier.

The remaining long signed theorem is therefore:

\[
\boxed{
\text{identify the centered scalar/two-port synthesis as a bounded composition}
}
\]
of these already-typed blocks, or exhibit the precise shared-projector obstruction preventing that composition.

No further copy, row, word or cycle-weight normalization lemma is needed.

**Main scalar eighth remains OPEN.**
