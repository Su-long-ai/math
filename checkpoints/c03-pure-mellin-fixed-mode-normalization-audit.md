# C03 checkpoint 105 — fixed-mode Paley normalization does not equal the pure-Mellin Schatten target

**Branch:** research/c03-normalization-audit  
**Issue:** #24  
**Status:** PROVED normalization/interface audit between the latest C01 pure-Mellin \(S_4\) lower and C02 two-potential Paley factorization. Scalar eighth remains OPEN at source/autocorrelation synthesis.

The latest C01 correction removes the additive frequency from the Schatten problem:
\[
\mathsf A_{\gamma,\chi}
=
D_\gamma\mathsf A_{0,\chi}D_\gamma^\ast,
\]
so the exact signed lower is now a **pure native Mellin** lower:
\[
\boxed{
\mathbb E_{\chi\ne1}
\|\mathsf A_\chi\|_{S_4}^4
\ge
\mathcal Q_{\rm np}^2.
}
\tag{1}
\]

A scalar failure
\[
\mathcal Q_{\rm np}\ge n^{-2+\delta-o(1)}
\]
therefore forces
\[
\boxed{
\mathbb E_{\chi\ne1}
\|\mathsf A_\chi\|_{S_4}^4
\ge
n^{-4+2\delta-o(1)}.
}
\tag{2}
\]

C02 separately proves the exact two-potential Paley factorization for one normalized mode and obtains
\[
\boxed{
\|\widetilde{\mathsf A}_{\gamma,\chi}\|_{2\to2}
\le n^{-1+o(1)}.
}
\tag{3}
\]

This checkpoint records the exact normalization relation:

\[
\boxed{
\widetilde{\mathsf A}_{\gamma,\chi}
=
\frac{\mathsf A_{\gamma,\chi}}
{\sqrt{p(p-1)}}
}
\tag{4}
\]
at physical-record level, up to the already-audited bounded three-code aggregation and a harmless unit scalar.

Since
\[
p=n^{2+o(1)},
\]
\[
\sqrt{p(p-1)}=n^{2+o(1)}.
\]

Consequently the C01 target
\[
\mathbb E_\chi
\|\mathsf A_\chi\|_{S_4}^4
\ll n^{-4+o(1)}
\tag{5}
\]
is equivalent to
\[
\boxed{
\mathbb E_\chi
\|\widetilde{\mathsf A}_\chi\|_{S_4}^4
\ll
\frac{n^{-4+o(1)}}{[p(p-1)]^2}
=
n^{-12+o(1)}.
}
\tag{6}
\]

Thus the fixed-mode \(n^{-1}\) operator norm theorem is a local middle-kernel theorem, not a near-terminal Schatten estimate.

The entire remaining gap is the first non-isometric operation already identified by C01/C02:
\[
\boxed{
f\longmapsto f*\widetilde f,
}
\tag{7}
\]
i.e. source/autocorrelation synthesis before the fixed-mode contraction.

## 1. Put the two normalizations in the same notation

Let the genuine exact-level physical record atom be
\[
b_q=\frac1{n^2N_{g(q)}}.
\tag{8}
\]

C02 defines the normalized square-root weighted fixed-mode operator by
\[
\widetilde{\mathsf A}_{\gamma,\chi}(q,r)
=
\frac{
\sqrt{b_qb_r}\,
e_p(-\gamma(C_r-C_q))
\chi(W(q,r))
}
{\sqrt{p(p-1)}},
\tag{9}
\]
with
\[
W(q,r)=(A_r-A_q)(B_r-B_q).
\]

C01's Schatten matrix uses the same physical kernel without the Fourier normalization:
\[
\mathsf A_{\gamma,\chi}(q,r)
=
\sqrt{b_qb_r}\,
e_p(-\gamma(C_r-C_q))
\chi(W(q,r)).
\tag{10}
\]

This proves (4).

C01 often writes the pushed three-code mass
\[
f(C,A,B)
\]
rather than the underlying records. C02 explicitly states that \(f\) is obtained by aggregating the atoms (8) by the physical three-code. The three-code fibre is bounded by an absolute/subpower constant on the cleaned chart, so passing between record and code models changes no exponent in this audit.

## 2. The additive frequency disappears from Schatten norms on both sides

Because
\[
e_p(-\gamma(C_r-C_q))
=
e_p(\gamma C_q)e_p(-\gamma C_r),
\]
\[
\mathsf A_{\gamma,\chi}
=
D_\gamma
\mathsf A_{0,\chi}
D_\gamma^\ast.
\]

The same relation holds for the normalized operator:
\[
\widetilde{\mathsf A}_{\gamma,\chi}
=
D_\gamma
\widetilde{\mathsf A}_{0,\chi}
D_\gamma^\ast.
\]

Hence
\[
\|\mathsf A_{\gamma,\chi}\|_{S_s}
=
\|\mathsf A_{0,\chi}\|_{S_s},
\]
\[
\|\widetilde{\mathsf A}_{\gamma,\chi}\|_{S_s}
=
\|\widetilde{\mathsf A}_{0,\chi}\|_{S_s}.
\tag{11}
\]

So the issue is not a missing additive-frequency average. It is entirely the multiplicative-character family plus the source autocorrelation.

## 3. Fourth-power scaling

From (4),
\[
\|\mathsf A_\chi\|_{S_4}^4
=
[p(p-1)]^2
\|\widetilde{\mathsf A}_\chi\|_{S_4}^4.
\tag{12}
\]

At
\[
p=n^{2+o(1)},
\]
\[
[p(p-1)]^2=n^{8+o(1)}.
\tag{13}
\]

Therefore an \(n^{-4}\) target for the C01 matrix becomes an \(n^{-12}\) target for the C02-normalized matrix.

This is the exact eight-power normalization difference which must be remembered when comparing the two checkpoint families.

## 4. What the fixed-mode \(2\to2\) theorem actually gives

C02 factors
\[
\widetilde{\mathsf A}_{\gamma,\chi}
=
\mathcal R_\gamma^\ast
\mathcal K_\chi
\mathcal R_\gamma,
\]
with
\[
\|\mathcal K_\chi\|_{2\to2}=O(1)
\]
and
\[
\|\mathcal R_\gamma\|_{2\to2}^2
\le
n^{-1+o(1)}.
\]

Hence
\[
\boxed{
\|\widetilde{\mathsf A}_{\gamma,\chi}\|_{2\to2}
\le
n^{-1+o(1)}.
}
\tag{14}
\]

This closes the local two-potential middle kernel.

But (14) does not imply (6).

Even combining (14) with the trivial Hilbert--Schmidt mass gives only a much weaker bound. If
\[
\mu=\sum_q b_q\le1,
\]
then
\[
\|\widetilde{\mathsf A}_{\gamma,\chi}\|_{HS}^2
\le
\frac{\mu^2}{p(p-1)}
=
\mu^2 n^{-4+o(1)}.
\tag{15}
\]

Using
\[
\|T\|_{S_4}^4
\le
\|T\|_{2\to2}^2
\|T\|_{HS}^2,
\]
(14)--(15) yield only
\[
\boxed{
\|\widetilde{\mathsf A}_{\gamma,\chi}\|_{S_4}^4
\le
\mu^2 n^{-6+o(1)}.
}
\tag{16}
\]

The normalized target is \(n^{-12+o(1)}\).

Thus even the strongest immediate interpolation of the fixed-mode theorem remains six powers above the normalized \(S_4\) target when \(\mu\) is order one.

The missing powers cannot come from improving the already-\(O(1)\) normalized Paley middle kernel.

## 5. This matches C02's mode-sum correction

C02's corrected normalized scalar amplitude is
\[
Z_{\gamma,\chi}
=
\frac1{\sqrt{p(p-1)}}
\sum_{q,r}
b_qb_r
e_p(-\gamma\Delta C)
\chi(\Delta A\Delta B),
\]
with
\[
\mathcal Q_{\rm np}
=
\sum_{\gamma,\chi\ne1}
|Z_{\gamma,\chi}|^2.
\tag{17}
\]

The fixed-mode Paley theorem gives a pointwise bound after one mode is selected, but the sum in (17) is created by the autocorrelation
\[
f\mapsto f*\widetilde f.
\]

Checkpoint 105 and C02's correction therefore say the same thing in two different norms:

- C02 scalar view: pointwise normalized mode control does not control the full mode square-sum;
- C01 Schatten view: local \(2\to2\) control of the normalized middle operator does not control the averaged unnormalized \(S_4^4\).

Both failures occur **before** the middle Paley contraction.

## 6. No contradiction with one-sided forward Bessel

C01's recoupled native-character forward Bessel proves a genuine averaged gain
\[
n^{-1+o(1)}
\]
on the target shore.

That theorem acts before target synthesis and is fully normalization-correct.

Checkpoint 105 does not weaken it.

It only says that the same character average cannot be reused independently on the source shore. The source shore is coupled to the first by the same autocorrelation.

Thus the current exact chain is

\[
\boxed{
\text{physical }f
\;\xrightarrow{\text{autocorrelation}}\;
f*\widetilde f
\;\xrightarrow{\text{one-sided Bessel / fixed-mode Paley}}\;
\text{controlled middle kernel}.
}
\tag{18}
\]

The second arrow is now well understood. The first arrow is the live obstruction.

## 7. Acceptance gate for future “fixed-mode closes scalar” claims

Any proposed closure using a per-mode theorem must explicitly supply one of:

1. an \(L^4\)/Schatten square-function theorem across the same physical \(\chi\)-family;
2. a stability theorem showing that autocorrelation excess forces a physical branch already paid elsewhere;
3. a genuine second nonseparable coordinate already present before the autocorrelation is formed;
4. a direct whole-book weighted estimate at the unnormalized \(S_4\) scale.

The following are insufficient by themselves:

- \(\|\widetilde{\mathsf A}_{\gamma,\chi}\|_{2\to2}\le n^{-1+o(1)}\);
- a bounded \((A,B)\) or recoupling fibre;
- an auxiliary second character;
- summing the fixed-mode bound over \(p(p-1)\) modes.

## 8. Exact successor

The normalization audit leaves one clean target:

> control the source/autocorrelation synthesis of the physical three-code measure in the **same nonprincipal native character**, before the already-closed Paley/forward-Bessel middle kernel is used.

The most promising currently proved structure for that inverse is:

- C03 checkpoint 102/103 heavy pair-score progression;
- C01/C08 harmonic-row \(\to\) root-private theta routing;
- C01 weighted Sidon thinning, which kills hereditary support-only anti-Sidon;
- C02 cross-slope \(\sqrt p\) blocks, which isolate same-slope zero-mode coherence as the only complete-line spectral resonance.

The next C03 pass should combine these into a source-side dichotomy rather than reopen any fixed-mode local fibre.

## 9. Verdict

**PROVED:** C01 and C02 use the same physical native kernel with matrix normalization differing by \(\sqrt{p(p-1)}\).

**PROVED:** the C01 \(n^{-4}\) pure-Mellin \(S_4^4\) target is the C02-normalized \(n^{-12}\) \(S_4^4\) target.

**PROVED:** the fixed-mode \(n^{-1}\) \(2\to2\) theorem is not a scalar closure theorem.

**LIVE:** source/autocorrelation synthesis in the same character.
