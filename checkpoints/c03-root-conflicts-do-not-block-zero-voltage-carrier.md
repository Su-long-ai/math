# C03 checkpoint 34 — root conflicts do not block the zero-voltage spectral carrier

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED support-order correction. Scalar eighth remains OPEN.

C01's weighted common-boundary amplification splits the large four-edge B04 word mass into

- clean theta words;
- same-internal-center words;
- words with an extra repeated physical root.

That checkpoint conservatively sends only the clean branch immediately to voltage analysis and leaves the two conflict branches for rooted/shared-root cleanup.

For the **zero-voltage spectral branch**, this cleanup is not necessary.

The exact multi-level B04 voltage and the physical shared-character paired-B09 voltage transform only require:

1. each selected B04 edge itself lies on the cleaned nonzero \(t,r,j,h\) chart;
2. the four-edge word is a genuine ordered closed composition;
3. one selected crossed transition lies on the generic paired-B09 phase chart.

They do **not** require the four B04 records to be globally root-private from one another.

Therefore every common-boundary pair of distinct two-port walks supplied by C01 checkpoint 34 — including same-center and extra-root-conflict pairs — is a legitimate physical multi-level voltage word.

If its modular multi-level voltage is zero, the shared-character theorem may be applied to a selected edge with the other three edges, repeated-root data, original records, row weights, A02/B03 labels and conflict type retained as Hilbert decorations.

Thus the support trichotomy
\[
\Theta_{\rm clean}+\Theta_{\rm ctr}+\Theta_{\rm phys}
\]
is **not** a prerequisite for entering the zero-voltage transform.

Root privacy is needed only on the complementary nonzero-voltage branch when one wants to invoke B03 path-code/hypersurface or root-private cycle machinery.

## 1. Multi-level voltage is edgewise

C02 checkpoint 21 proves that for every generic physical B04 edge \(e\),
\[
F_e(W)
=
W+
\frac{9a_P^2 t_e r_e/h_e}{W^2}
+
O(W^{-3}).
\]

For an oriented finite physical word
\[
\mathcal C=(e_1^{\varepsilon_1},\ldots,e_m^{\varepsilon_m}),
\]
composition gives
\[
\boxed{
\mathcal V_{\rm ml}(\mathcal C)
=
\sum_i
\varepsilon_i t_i\frac{r_i}{h_i}.
}
\tag{1}
\]

The proof is purely edgewise. It does not assume:

- distinct graph vertices across different edges;
- distinct companion roots across different edges;
- a simple cycle;
- a root-private path.

Repeated vertices only mean that some maps in the composition share physical parameters. Equation (1) remains the coefficient of the composed near-identity return map.

## 2. Every common-boundary pair is a closed B04 word

C01 gives two distinct length-two walks with the same ordered boundary:
\[
W=(a\to x\to b),
\qquad
W'=(a\to y\to b).
\]

Traverse \(W\) forward and \(W'\) backward:
\[
\boxed{
a\to x\to b\to y\to a.
}
\tag{2}
\]

If \(x=y\), (2) is a closed walk with a repeated internal graph vertex.

If \(x\ne y\) but two crossed records share an unintended companion root, (2) is still a closed graph walk and all four B04 edge maps are still defined.

Hence every off-diagonal common-boundary pair counted by
\[
\Theta
\]
has a genuine multi-level voltage (1), provided the individual edge charts retained by C02 checkpoint 23 hold.

Those edgewise generic conditions were already imposed by the two-port construction.

## 3. The modular zero-voltage projector is therefore genuine on every branch

For a physical closed word \(\mathcal C\), the condition
\[
\mathcal V_{\rm ml}(\mathcal C)\equiv0\pmod p
\tag{3}
\]
is an actual return-voltage condition.

It has the exact Fourier representation
\[
\boxed{
1_{\{\mathcal V_{\rm ml}=0\}}
=
\frac1p
\sum_{\xi\in\mathbf F_p}
e_p(\xi\mathcal V_{\rm ml}).
}
\tag{4}
\]

This is not an inserted auxiliary projector.

Fix three of the four B04 edges in (2) as part of a Hilbert-valued prefix and choose the fourth edge as the active crossed transition.

Its contribution to (1) has the form
\[
\pm t_e\frac{r_e}{h_e}.
\]

After the standard fixed row/level normalization, this is exactly the B04 voltage coordinate used by the physical shared-character transform, up to fixed nonzero scalar and additive prefix phase.

The prefix only contributes a unit-modulus multiplier
\[
e_p(\xi\cdot\text{prefix voltage})
\]
inside the Hilbert coefficient.

## 4. Shared-character theorem accepts the conflict data as Hilbert decoration

The physical theorem
\[
\sum_{c,\chi,\xi}
\|\widetilde B_{\chi,\xi}(c)\|^2
\le
\frac{12}{p}
\sum_{c,d}\|a_{c,d}\|^2
\tag{5}
\]
accepts arbitrary Hilbert-valued \(a_{c,d}\).

Therefore the coefficient Hilbert space may retain:

- the other three B04 edges;
- whether \(x=y\);
- every repeated physical root;
- the original center/outer records;
- all original score rows;
- exact crossed levels and native carry;
- A02/B03/B09 labels;
- the exact product reciprocal-row weight.

No Cauchy or summation over the conflict label is needed before (5).

The local paired-B09 fibre theorem used in (5) concerns the selected transition itself. Extra root reuse with the fixed prefix does not enlarge that local \((c,\lambda,\mu)\) target fibre.

## 5. Consequence for the common-boundary trichotomy

Write
\[
\Theta
=
\Theta_{\rm clean}
+\Theta_{\rm ctr}
+\Theta_{\rm phys}.
\]

For the modular zero-voltage subfamily,
\[
\Theta^{(0)}
=
\Theta_{\rm clean}^{(0)}
+\Theta_{\rm ctr}^{(0)}
+\Theta_{\rm phys}^{(0)},
\]
all three terms are legitimate inputs to the same physical voltage transform.

Thus it is unnecessary to prove
\[
\Theta_{\rm ctr}^{(0)}
+\Theta_{\rm phys}^{(0)}
=o(\Theta^{(0)})
\]
before obtaining the spectral \(1/p\) factor.

The clean/conflict split should be postponed until after the zero-voltage branch has been removed.

## 6. Where root privacy is genuinely needed

The complementary branch is
\[
\boxed{
\mathcal V_{\rm ml}\ne0.
}
\tag{6}
\]

There is no zero-voltage Fourier delta to supply the \(p^{-1}\) factor.

One must instead exploit nontrivial return data:

- B04 return germ / multiplier;
- B03 turn/path code and hypersurface avoidance;
- fixed-prefix fixed-voltage closing fibres;
- A05 theta/cycle packing.

These tools often require:

- distinct internal graph vertices;
- root-private edges or paths;
- bounded cross-cycle root reuse.

So \(\Theta_{\rm ctr}\) and \(\Theta_{\rm phys}\) remain real obstructions **only on (6)**.

This is the correct proof order.

## 7. Updated carrier interface

Checkpoint 33 left the map
\[
\text{covariance}
\to
\text{genuine voltage carrier}
\]
open.

C04/C02/C01 now provide:

1. supercritical covariance
   \[
   \Rightarrow
   \mathcal P_{\rm cross}
   \gg n^{2+2\eta-o(1)};
   \]
2. two-port split
   \[
   \Rightarrow
   \mathcal P_{\rm walk}
   \gg \mathcal P_{\rm cross};
   \]
3. common-boundary Cauchy
   \[
   \Rightarrow
   \Theta
   \gg n^{2+4\eta-o(1)};
   \]
4. **this checkpoint:** every element of \(\Theta\), not only the clean part, is a genuine multi-level voltage word.

Hence the covariance-to-voltage-carrier construction no longer has a support hole.

The remaining question is a **voltage-value dichotomy**, not a carrier-existence problem:

- zero modular voltage: apply shared-character spectral theorem;
- nonzero modular voltage: use return-germ / closing geometry, with root conflicts handled there.

## 8. Exact successor

The next quantitative target is:

> compare the weighted common-boundary mass \(\Theta\) with its modular zero-voltage component \(\Theta^{(0)}\).

If a target-scale fraction lies in \(\Theta^{(0)}\), the physical shared-character transform and C01 row/carry placement apply with no conflict cleanup.

If \(\Theta^{(0)}\) is small, then a polynomial fraction of the amplified mass has
\[
\mathcal V_{\rm ml}\ne0,
\]
and the proof should switch completely to the nonzero return-germ branch.

Only in the latter branch should same-center / repeated-root concentration be paid or structurally classified.

## 9. Verdict

**PROVED:** root conflicts do not prevent entry into the genuine zero-voltage spectral carrier.

**CARRIER EXISTENCE:** complete for all common-boundary walk pairs.

**ONLY LIVE DICHOTOMY:** modular zero voltage versus nonzero return voltage.
