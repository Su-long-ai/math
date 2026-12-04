# Spectral branch — exact same-q exponent audit: why the present one-key lower cannot contradict the Schatten upper

**Branch:** research/spectral-signed-positive-transfer  
**Status: PROVED quantitative obstruction. The unrestricted scalar eighth remains OPEN.**

This note compares two results that genuinely live on the same auxiliary-q one-key bins, with the same original record weights and the same literal additive/multiplicative observables:

1. the one-key doubly nonprincipal positive-to-signed lower, which gives one mode of size
   \[
   \gg W/q^2;
   \]
2. the one-key additive anti-concentration / mixed Schatten theorem, which gives
   \[
   \mathbb E_{\xi}\|K_{\xi,\chi}\|_{S_4}^4
   \ll q^{-c_2} b_0^4
   \]
   for every fixed multiplicative character and arbitrary separate row/column gauges.

The comparison rules out a tempting shortcut: making the auxiliary conductor \(q=n^\sigma\) arbitrarily small does not by itself turn these two statements into a contradiction. The obstruction is an exponent mismatch internal to the same \(q\), not a cross-conductor problem.

---

## 1. Common normalization

Fix one surviving one-key bin. Let
\[
b_0=\sum_E w_E
\]
be the total one-side original weight in the bin, and let \(W\) be the retained regular pair mass used by the one-key lower. Write
\[
\vartheta=\frac{W}{b_0^2}\le 1.
\tag{1}
\]

All \(w_E\) are the original weights from the old padded source; no native state is reset to unit mass.

For one fixed tuple of the three legal separated additive gauges and one fixed multiplicative character, write
\[
F_{\xi,\chi}
=
\sum_{E,F}
w_Ew_F\,a(E,F)\,
e_q(\xi H(E,F))\chi(V(E,F)),
\tag{2}
\]
where \(|a(E,F)|\le1\) contains the static physical mask and legal row/column unit gauges.

The one-key theorem supplies at least one genuinely nonprincipal tuple with
\[
\boxed{
|F_{\xi_*,\chi_*}|
\gg
\frac{W}{q^2}
=
\vartheta\,\frac{b_0^2}{q^2}.
}
\tag{3}
\]

---

## 2. Convert the scalar lower to an operator-norm lower

The mixed matrix is
\[
K_{\xi,\chi}(E,F)
=
\sqrt{w_Ew_F}\,
a(E,F)e_q(\xi H(E,F))\chi(V(E,F)).
\tag{4}
\]

For the selected legal row/column gauges put
\[
x_E=\sqrt{w_E}\alpha_E,\qquad
y_F=\sqrt{w_F}\beta_F.
\]
Then \(\|x\|_2,\|y\|_2\le b_0^{1/2}\) and
\[
F_{\xi,\chi}=\langle x,K_{\xi,\chi}y\rangle.
\]
Hence
\[
|F_{\xi,\chi}|
\le
b_0\|K_{\xi,\chi}\|_{2\to2}
\le
b_0\|K_{\xi,\chi}\|_{S_4}.
\tag{5}
\]

From (3),
\[
\boxed{
\|K_{\xi_*,\chi_*}\|_{S_4}
\gg
\vartheta\,\frac{b_0}{q^2},
}
\tag{6}
\]
and therefore
\[
\boxed{
\|K_{\xi_*,\chi_*}\|_{S_4}^4
\gg
\vartheta^4\frac{b_0^4}{q^8}.
}
\tag{7}
\]

No weight or sampling normalization has changed.

---

## 3. One exceptional additive frequency costs another \(1/q\)

The proved one-key upper is
\[
\boxed{
\mathbb E_{\xi\in\mathbf F_q}
\|K_{\xi,\chi}\|_{S_4}^4
\ll
q^{-c_2}b_0^4
}
\tag{8}
\]
for every fixed \(\chi\), including \(\chi_*\).

A single exceptional frequency satisfying (7) contributes only
\[
\boxed{
\vartheta^4\frac{b_0^4}{q^9}
}
\tag{9}
\]
to the normalized average. Thus (7) contradicts (8) only if
\[
\boxed{
c_2
>
9+4\log_q(\vartheta^{-1})
}
\tag{10}
\]
up to subpower slack.

The available anti-concentration theorem supplies only a small positive power \(c_2\) derived from the line/atom anti-concentration exponent; it does not supply (10). Consequently the present \(W/q^2\) lower and the present fourth-Schatten upper are quantitatively compatible.

Taking \(q=n^\sigma\) with smaller fixed \(\sigma>0\) rescales both sides by the same \(\sigma\). It does not change threshold (10).

---

## 4. Even many additive frequencies do not repair the exponent

Suppose \(L_\xi\) distinct additive frequencies all obey the same lower (3) for the same fixed character/gauge tuple. Then the left side of (8) is at least
\[
\frac{L_\xi}{q}\,
\vartheta^4\frac{b_0^4}{q^8}.
\]
A contradiction would require
\[
\boxed{
c_2
>
9-\log_q L_\xi
+
4\log_q(\vartheta^{-1}).
}
\tag{11}
\]
Since \(L_\xi\le q\), even a lower of size \(W/q^2\) at every additive frequency would still need
\[
c_2>8+4\log_q(\vartheta^{-1}).
\tag{12}
\]

So the missing bridge is not merely “show the exceptional frequency is not unique.” The amplitude loss \(q^{-2}\) itself is too large for the current \(S_4\) saving.

---

## 5. The bilinear first-moment upper is farther away

The same theorem gives
\[
\mathbb E_\xi |F_{\xi,\chi}|
\ll
q^{-c_2/4}b_0^2.
\tag{13}
\]
One frequency satisfying (3) contributes only
\[
\vartheta\frac{b_0^2}{q^3}
\tag{14}
\]
to this average. A direct first-moment contradiction would therefore require
\[
\boxed{
c_2
>
12+4\log_q(\vartheta^{-1}).
}
\tag{15}
\]

Thus the fourth-Schatten comparison is the stronger available comparison, and it is still far from closure.

---

## 6. Where the \(q^{-2}\) loss comes from

The one-key lower uses the nonnegative table
\[
b_{m,m',S,h,v}.
\]
The physical geometry proves at most \(q^4\) occupied cells: \((m,m',S,j)\) determines the displayed output labels. Hence, for total mass \(W\),
\[
\sum b^2\ge \frac{W^2}{q^4}.
\tag{16}
\]
After removing the additive principal mode and forbidden multiplicative characters, Parseval in the displayed Fourier coordinates yields the existential coefficient \(W/q^2\).

Thus the loss \(q^{-2}\) is exactly the square root of a four-dimensional effective-support budget. It is not caused by original row weights, copied outer records, projection order, or the later Schatten estimate.

---

## 7. Effective-support formulation

Define
\[
\boxed{
R_{\rm aux}
=
\frac{W^2}
{\sum_{m,m',S,h,v} b_{m,m',S,h,v}^2}.
}
\tag{17}
\]
The present theorem only knows
\[
R_{\rm aux}\le q^4.
\tag{18}
\]
The Parseval lower improves to
\[
\boxed{
\frac{W}{\sqrt{R_{\rm aux}}}.
}
\tag{19}
\]

If one could prove
\[
R_{\rm aux}\le q^\rho,
\tag{20}
\]
then one selected mixed mode would have size \(\gg Wq^{-\rho/2}\). Repeating the \(S_4\) audit, a single selected additive frequency would contradict (8) once
\[
\boxed{
c_2
>
1+2\rho
+
4\log_q(\vartheta^{-1}).
}
\tag{21}
\]
For the currently known \(\rho=4\), this is exactly (10).

Therefore any useful same-\(q\) successor must dramatically compress the actual effective label support or replace single-mode selection by a joint square-function theorem.

---

## 8. Total Fourier energy alone does not solve it

Parseval gives a lower on the sum of squared allowed Fourier coefficients before choosing one mode. But that energy may spread over the multiplicative character and the three separated gauge frequencies. The Schatten theorem is uniform for each fixed such tuple but averages only the additive frequency. Summing its pointwise upper over those independent mode choices pays their cardinality again.

So replacing “one large mode” by “nonzero total Fourier energy” does not remove the four-dimensional support entropy unless one proves a Bessel/Schatten theorem jointly over those gauge coordinates with no corresponding mode-count factor.

That joint square-function theorem would be a genuinely new input.

---

## 9. Parallel with the native B09 holonomy obstruction

The native long-\(p\) branch has
\[
R_{\rm cyc}
=
\frac{\mathcal M^2}{\sum_zW(z)^2},
\]
with the exact centered identity
\[
\frac1{p-1}\sum_{\chi\ne1}|S(\chi)|^2
=
\mathcal M^2
\left(
\frac1{R_{\rm cyc}}-\frac1{p-1}
\right).
\]

The two surviving spectral obstructions are structurally parallel:
\[
\boxed{
\begin{array}{ll}
\text{native long branch:}&R_{\rm cyc}\text{ may be almost }p,\\[1mm]
\text{one-key auxiliary branch:}&R_{\rm aux}\text{ may be almost }q^4.
\end{array}
}
\tag{22}
\]

In both cases the signed upper becomes useful only after a positive-to-signed entropy/coherence theorem compresses the relevant physical label support.

---

## 10. Sharp successor targets

A same-\(q\) closure can now come from one of four genuinely stronger inputs:

1. **Auxiliary effective-support compression:** prove \(R_{\rm aux}\le q^\rho\) with \(\rho\) satisfying (21).
2. **Joint gauge square-function Schatten bound:** average/square-sum simultaneously in the legal gauge frequencies and character without paying their cardinality.
3. **Direct native centered lower:** bypass the one-key \(q^4\) table and place the original scalar excess directly into the Hilbert-valued centered source of spectral-hilbert-valued-signed-lower-amplification.md.
4. **Arithmetic payment of the entropy-flat branch:** show that near-uniformity across the four auxiliary labels forces one of the already-paid exact rational/incidence carriers.

No currently proved local decoder or bounded fibre implies any of these.

---

## Verdict

The same-conductor comparison is now separated from the earlier conductor mismatch. The obstruction is quantitative:
\[
\boxed{
\text{one-key lower }W/q^2
\quad\text{versus}\quad
\mathbb E_\xi S_4^4\ll q^{-c_2}
}
\]
cannot close the scalar eighth with the present exponents, even if \(q\) is chosen at an arbitrarily small fixed power of \(n\).

The highest-value spectral successor is to remove the four-dimensional auxiliary label entropy before Fourier mode selection, or prove a direct vector-valued native centered lower from the original scalar excess.
