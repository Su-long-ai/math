# C04 checkpoint 98 — correction to CP95: companion dispersion is already the genuine complete two-port derivative

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** CORRECTION / supersession of CP95's operator-placement objection. CP94 Branch B is locally typed to the existing joint additive-voltage / one-B09-character Fourier family. Scalar eighth remains OPEN only at global support synthesis of the fixed \((e,d,b)\) localization.

Checkpoint 95 made an over-strong claim:

> because C02 polarizes outer neighbours into left/right shores, evaluating the alternate port on the same physical record pair is only an auxiliary arithmetic statistic and cannot enter the scalar operator without a new copy map.

C02's exact half-word typing shows that this is false.

For one physical center \(e\), the genuine oriented complete half-word label attached to a full outer record \(s\) is already
\[
\boxed{
W_e(s)=\ell_e(s)^{\varepsilon_L}\rho_e(s)^{\varepsilon_R}
\in G,
}
\tag{1}
\]
where
\[
G=\mathbf F_r\times\mathbf F_r^\times
\]
is the existing additive-voltage / multiplicative B09 label group and
\[
\varepsilon_L,\varepsilon_R\in\{\pm1\}
\]
are the fixed physical orientation signs.

On CP94's heavy first-port derivative fibre
\[
A=
\{s:
s,s+d\in\mathcal B,\ 
\partial_d\ell_e(s)=b\},
\]
put
\[
c(s)=\partial_d\rho_e(s).
\]

Then
\[
\boxed{
\partial_dW_e(s)
=
b^{\varepsilon_L}c(s)^{\varepsilon_R}.
}
\tag{2}
\]

Therefore multiplication by the fixed \(b^{\varepsilon_L}\) and inversion are merely permutations of \(G\), so
\[
\boxed{
\sum_g
\#\{s\in A:\partial_dW_e(s)=g\}^2
=
\sum_c n(c)^2,
}
\tag{3}
\]
where
\[
n(c)=\#\{s\in A:c(s)=c\}.
\]

Thus CP94 Branch B's collision saving
\[
\sum_c n(c)^2
\le
K^{-\delta}|A|^2
\tag{4}
\]
is **exactly** a collision saving for the already-physical complete two-port derivative.

No extra label copy is needed.

---

## 1. Existing joint Fourier family sees the derivative exactly

The dual characters of
\[
G=\mathbf F_r\times\mathbf F_r^\times
\]
are
\[
\gamma_{\xi,\chi}(z,u)
=
e_r(\xi z)\chi(u),
\]
with the one physical additive voltage frequency \(\xi\) and the one physical B09 multiplicative character \(\chi\).

Parseval gives
\[
\boxed{
\frac1{|G|}
\sum_{\xi,\chi}
\left|
\sum_{s\in A}
\gamma_{\xi,\chi}(\partial_dW_e(s))
\right|^2
=
\sum_gm(g)^2,
}
\tag{5}
\]
where
\[
m(g)=\#\{s\in A:\partial_dW_e(s)=g\}.
\]

By (3)--(4),
\[
\boxed{
\frac1{|G|}
\sum_{\xi,\chi}
\left|
\sum_{s\in A}
\gamma_{\xi,\chi}(\partial_dW_e(s))
\right|^2
\le
K^{-\delta}|A|^2.
}
\tag{6}
\]

This is the same joint Fourier family already present in the genuine two-port collision operator.

---

## 2. Weighted reciprocal-row form

After the standard dyadic refinement of the true scalar reciprocal-row weights,
\[
w_s\asymp K^{o(1)}w_0
\]
on the retained physical class.

Define
\[
N_w(c)
=
\sum_{\substack{s\in A\\c(s)=c}}w_s.
\]

Then
\[
\boxed{
\sum_cN_w(c)^2
\le
K^{-\delta+o(1)}
\left(
\sum_{s\in A}w_s
\right)^2.
}
\tag{7}
\]

Equivalently,
\[
\boxed{
\frac1{|G|}
\sum_{\xi,\chi}
\left|
\sum_{s\in A}
w_s\,
\gamma_{\xi,\chi}(\partial_dW_e(s))
\right|^2
\le
K^{-\delta+o(1)}
\left(
\sum_{s\in A}w_s
\right)^2.
}
\tag{8}
\]

No new normalization factor is introduced.

---

## 3. What CP95 got right and what is superseded

CP95 correctly warned against inventing a second independent character or duplicating a physical coefficient into unrelated Hilbert coordinates.

That warning remains valid.

What is superseded is the statement that the alternate-port derivative
\[
c(s)
\]
is absent from the existing physical word.

Equation (2) shows that after combining the fixed first-port derivative with the alternate-port derivative, one obtains the derivative of the **already existing complete half-word label**.

So CP94-B does not need a doubled carrier.

It needs only the existing joint Fourier transform of the complete word.

---

## 4. Exact remaining placement question

The local operator typing is now closed.

The only possible loss is global:

> after localizing to one heavy cell
> \[
> (e,d,b),
> \]
> is this support localization retained without a power-sized copy/synthesis factor until the joint Fourier second moment (8) is applied?

This is a support-index question, not a spectral-coordinate question.

The relevant facts to audit are:

1. whether the full center record \(e\) remains an intermediate Hilbert/support state;
2. whether the canonical translation \(d\) is uniquely determined by one ordered strip pair;
3. whether the first-port derivative value \(b\) is uniquely determined by \((e,s,s+d)\);
4. whether summing over \((e,d,b)\) occurs before or after the positive square / Fourier Parseval.

If the cells form a genuine partition/orthogonal direct sum at that stage, Branch B closes with the fixed-power saving (8).

If not, the multiplicity of the synthesis map is the exact remaining obstruction.

---

## 5. Updated routing

### Companion-concentrated branch

Still an arithmetic two-record rank/terminal-curve branch.

### Companion-dispersed branch

Locally complete:
\[
K^{-\delta+o(1)}
\]
weighted collision saving under the existing joint Fourier family.

Only global support synthesis remains.

Checkpoint 95 is superseded on this point.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
