# Integrator — physical shared-character paired B09 × voltage double Plancherel

**Status: PROVED exact Hilbert energy theorem with the actual single B09 character index. Scalar eighth remains OPEN.**

C04 checkpoint 23 correctly observes that the physical A03/B09 branch does not provide two independent multiplicative characters for the paired phases \((\lambda,\mu)\). The physical phase is
\[
\chi(\lambda)\overline{\chi(\mu)}
=
\chi(\theta),
\qquad
\theta:=\lambda/\mu.
\]
Therefore C01's independent two-character fourth-trace theorem cannot be inserted directly.

The missing character-index gap disappears if the genuine B04 voltage Fourier coordinate is retained first.

Fix:
- one good prime \(p\equiv11\pmod{12}\);
- one original source row \(g\ne0\);
- one modular B09 level \(\delta\);
- hence
  \[
  q=\delta/g
  \]
  is fixed.

For a physical transition from source chord \(c\) to target chord \(d\), let
\[
\alpha=\frac{j(c)}{j(d)}\ne1,
\qquad
v(\alpha)=\frac1{\alpha-1},
\]
and use the correct nonzero-level first B09 phase
\[
\lambda_q(\alpha)
=
(1-q)\alpha-\alpha^{-1}.
\]
On the live paired-phase chart assume
\[
\lambda_q(\alpha)\mu(c,d)\ne0,
\]
and set
\[
\theta(c,d)=\lambda_q(\alpha)/\mu(c,d).
\]

Let \(a_{c,d}\) be arbitrary Hilbert-valued physical coefficients on this chart.

## 1. The physical joint transform

For the **one actual multiplicative character** \(\chi\) and voltage frequency \(\xi\in\mathbf F_p\), define
\[
\boxed{
B_{\chi,\xi}(c)
=
\sum_d
a_{c,d}\,
\chi(\theta(c,d))\,
e_p\!\left(\xi v(\alpha(c,d))\right).
}
\tag{1}
\]

The source chord \(c\) is retained as an orthogonal Hilbert coordinate. This is the correct order: no source coefficient is copied and summed before the spectral transform.

## 2. Voltage Parseval fixes the gap ratio exactly

For one fixed source \(c\), expand the square and sum over \(\xi\).
The map
\[
\alpha\mapsto v(\alpha)=\frac1{\alpha-1}
\]
is injective on \(\mathbf F_p^\times\setminus\{1\}\). Hence
\[
\sum_{\xi}
\|B_{\chi,\xi}(c)\|^2
=
p\sum_\alpha
\left\|
\sum_{d:\alpha(c,d)=\alpha}
a_{c,d}\chi(\theta(c,d))
\right\|^2.
\tag{2}
\]

Thus all cross-\(\alpha\) terms are already gone before the multiplicative character is summed.

## 3. The physical character now fixes the second B09 phase

At fixed \(g,\delta,\alpha\), the first phase
\[
\lambda_q(\alpha)
\]
is fixed. Therefore, on the nonzero-phase chart,
\[
\theta(c,d_1)=\theta(c,d_2)
\iff
\mu(c,d_1)=\mu(c,d_2).
\tag{3}
\]

Sum (2) over all \(p-1\) multiplicative characters. Character orthogonality gives
\[
\boxed{
\sum_{\chi,\xi}
\|B_{\chi,\xi}(c)\|^2
=
p(p-1)
\sum_{\alpha,\theta}
\left\|
\sum_{\substack{d:\\
\alpha(c,d)=\alpha\\
\theta(c,d)=\theta}}
a_{c,d}
\right\|^2.
}
\tag{4}
\]

## 4. C08/C01 paired-phase rigidity makes every surviving cell constant

C08 checkpoint 06 proves on this prime pool:
\[
\boxed{
c,\lambda,\mu\text{ fixed}
\Longrightarrow
\#\{d\}\le12
}
\tag{5}
\]
on the fully generic paired B09 chart.

A cell in (4) fixes
\[
c,\alpha,\theta.
\]
It therefore fixes
\[
\lambda=\lambda_q(\alpha),
\qquad
\mu=\lambda/\theta.
\]
Hence (5) applies.

Cauchy inside each surviving cell gives
\[
\left\|\sum_{\text{cell}}a_{c,d}\right\|^2
\le
12\sum_{\text{cell}}\|a_{c,d}\|^2.
\]
Substitute into (4):
\[
\boxed{
\sum_{\chi,\xi}
\|B_{\chi,\xi}(c)\|^2
\le
12p(p-1)
\sum_d\|a_{c,d}\|^2.
}
\tag{6}
\]

Direct-summing over every physical source chord preserves the same constant:
\[
\boxed{
\sum_{c,\chi,\xi}
\|B_{\chi,\xi}(c)\|^2
\le
12p(p-1)
\sum_{c,d}\|a_{c,d}\|^2.
}
\tag{7}
\]

## 5. Exact normalized saving

The modular voltage projector contributes the usual \(p^{-1}\), and the character Hilbert coordinate is normalized by \((p-1)^{-1/2}\). Put
\[
\widetilde B_{\chi,\xi}
=
\frac{B_{\chi,\xi}}{p\sqrt{p-1}}.
\]
Then (7) becomes
\[
\boxed{
\sum_{c,\chi,\xi}
\|\widetilde B_{\chi,\xi}(c)\|^2
\le
\frac{12}{p}
\sum_{c,d}\|a_{c,d}\|^2.
}
\tag{8}
\]

At the critical first-prime scale
\[
p=n^{2+o(1)},
\]
this is a genuine
\[
\boxed{n^{-2+o(1)}}
\]
squared-energy factor before any row-support estimate.

This theorem uses the **actual single diagonal B09 character**, not an invented independent second character.

## 6. Zero-phase and diagonal lanes

The proof above is stated on
\[
\lambda\mu\ne0,\qquad \alpha\ne1.
\]
The excluded lanes are already structurally separated:
- \(\alpha=1\): identity-gap/diagonal lane;
- \(\lambda=0\): at most two ratio values for every nonzero-level \(q\), and C01 gives positive Schur control;
- \(\mu=0\): C01's second-phase cubic gives \(O(n)\) rooted degree and target-scale positive Schur control on the true atom scale.

They do not require a second character average.

## 7. Impact

This closes the character-quantifier gap left by:
- C01's conditional independent two-character fourth trace;
- C04 checkpoint 23's diagonal-character audit;
- C02 checkpoints 35--37's one-phase voltage/Jacobi transform.

The correct physical mechanism is:
\[
\boxed{
\text{voltage Parseval}
\;\to\;
\alpha\text{ fixed}
\;\to\;
\lambda\text{ fixed}
\;\to\;
\text{one physical character fixes }\mu
\;\to\;
\text{paired-phase constant fibre}.
}
\]

No second Mellin index is needed.

## 8. Remaining global obstruction

Equation (8) is local in the sense that the original source row \(g\) and modular level ratio \(q=\delta/g\) are retained. It accepts arbitrary Hilbert-valued coefficients, so all exact lifts, endpoint labels, A02 codes and row weights may remain inside the coefficient vector.

The remaining theorem is therefore purely a **placement/direct-sum problem across original rows and exact levels**:

> insert (8) before the A01 cross-row covariance contracts the two original rows, and prove that the source-row / exact-level coordinates are not replicated with a power loss.

This is now narrower than the former phase problem. The paired B09 spectral kernel itself is paid with the correct physical character quantifier.

No scalar-eighth closure is claimed.
