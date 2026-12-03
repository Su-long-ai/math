# C08 verifier cleanup — principal Mellin mode is only baseline-scale at the CP48 threshold

**Status: PROVED normalization bound. Scalar eighth remains OPEN only at the lower localization that must produce total character energy above baseline.**

C03 checkpoint 48 reduces the signed cross-code amplification to one quantitative trigger:
\[
\mathcal E_\chi
=
\frac1{p-1}\sum_{\chi}|Q_\chi|^2
\gg
M^{o(1)}n^2S,
\tag{1}
\]
where \(S\) is the positive endpoint-disjoint fixed-\((p,t)\) reciprocal-row mass.

A remaining bookkeeping ambiguity is whether a large value of \(\mathcal E_\chi\) could be carried mainly by the principal character and hence fail to give the centered/nonprincipal Mellin mass needed downstream.

It cannot happen at fixed-power scale.

For the genuine first-prime band
\[
p=n^{2+o(1)},
\]
the principal contribution is always at most
\[
\boxed{
\frac{|Q_{\chi_0}|^2}{p-1}
\ll
M^{o(1)}n^2S.
}
\tag{2}
\]

Thus any fixed-power excess over the CP48 threshold automatically survives after removing the principal character.

The unresolved question is only whether the scalar hard-cell lower actually forces (1); principal-mode localization is not an additional branch.

---

## 1. Principal coefficient is bounded by the positive row mass

C03 CP48 writes
\[
Q_\chi
=
\sum_g\frac1{N_g}
\sum_{r\in\mathcal R_g(t)}
\sum_{\substack{s\cap r=\varnothing\\g(s)\ne g}}
\frac{\varphi_\chi(r,s)}{N_{g(s)}},
\tag{3}
\]
where
\[
|\varphi_\chi(r,s)|=1.
\]

For the principal character, any residual unit physical coefficient remains modulus one, so triangle inequality gives
\[
\boxed{
|Q_{\chi_0}|
\le
S,
}
\tag{4}
\]
with
\[
S
=
\sum_{g\ne h}
\frac{A_{g,h}}{N_gN_h}.
\tag{5}
\]

No positivity of the root coefficient is required for (4).

---

## 2. Absolute fixed-level bound for \(S\)

The integrated exact-row theorem gives
\[
C_g(t)\le D N_g,
\qquad
D=M^{o(1)},
\tag{6}
\]
and
\[
\sum_gN_g=n^2.
\tag{7}
\]

Hence the total number of retained fixed-\(t\) records satisfies
\[
R_t
=
\sum_g C_g(t)
\le
D n^2.
\tag{8}
\]

Every normalized atom weight obeys
\[
\frac1{N_gN_h}\le1.
\]

Therefore, even before endpoint-disjoint deletion,
\[
S
\le
R_t^2
\le
D^2 n^4.
\tag{9}
\]

Equivalently,
\[
\boxed{
S\le M^{o(1)}n^4.
}
\tag{10}
\]

This crude global bound is already sufficient for the principal-mode audit.

---

## 3. Normalize by the first-prime group size

The principal term inside \(\mathcal E_\chi\) is
\[
\mathcal E_{\rm princ}
=
\frac{|Q_{\chi_0}|^2}{p-1}.
\]

Using (4) and then one factor of (10),
\[
\mathcal E_{\rm princ}
\le
\frac{S^2}{p-1}
\le
M^{o(1)}
\frac{n^4}{p}\,S.
\]

On the genuine first-prime band,
\[
p=n^{2+o(1)}.
\]

Therefore
\[
\boxed{
\mathcal E_{\rm princ}
\le
M^{o(1)}n^2S.
}
\tag{11}
\]

This is exactly the CP48 threshold scale.

---

## 4. Fixed-power excess is necessarily nonprincipal

Write
\[
\mathcal E_{\rm np}
=
\frac1{p-1}
\sum_{\chi\ne\chi_0}|Q_\chi|^2.
\]

Then
\[
\mathcal E_\chi
=
\mathcal E_{\rm princ}
+
\mathcal E_{\rm np}.
\]

Suppose for some fixed \(\delta>0\),
\[
\mathcal E_\chi
\ge
n^\delta M^{o(1)}n^2S.
\tag{12}
\]

Equation (11) gives
\[
\boxed{
\mathcal E_{\rm np}
\ge
n^{\delta-o(1)}n^2S.
}
\tag{13}
\]

So after a harmless subpower adjustment, the entire fixed-power excess remains in the centered/nonprincipal Mellin family.

This is exactly the character family used by the centered-residue Plancherel identity.

---

## 5. Uniform residue baseline has the same bound

Let
\[
\mu(w),
\qquad
w\in\mathbf F_p^\times,
\]
be the corresponding residue-cell coefficient measure, and put
\[
M=\sum_w\mu(w).
\]

The uniform component has squared \(L^2\)-mass
\[
\frac{|M|^2}{p-1}.
\]

Since the total positive envelope is at most \(S\),
\[
|M|\le S.
\]

Therefore
\[
\boxed{
\frac{|M|^2}{p-1}
\le
M^{o(1)}n^2S.
}
\tag{14}
\]

Thus “uniform residue distribution” and “principal Mellin character” are the same baseline-scale issue from the CP48 exponent ledger.

Neither can carry a fixed-power supercritical character energy.

---

## 6. What remains genuinely open

This checkpoint does **not** prove
\[
\mathcal E_\chi
\gg
n^\delta n^2S.
\]

That is still the real lower-localization problem.

The logical split is now clean:

1. if the scalar chain yields total pre-positive Mellin energy above \(n^2S\) by a fixed power, CP48 may immediately discard the principal mode and run on the nonprincipal family;
2. if it does not, then the failure occurred **before** character amplification, in the scalar-to-Mellin lower transfer.

No separate principal-character branch remains to analyze.

---

## 7. Verifier ledger update

- principal character contribution: **baseline-scale only**;
- uniform residue baseline: **baseline-scale only**;
- fixed-power total Mellin excess \(\Rightarrow\) fixed-power nonprincipal excess: **PROVED**;
- scalar hard-cell failure \(\Rightarrow\) total Mellin excess above CP48 threshold: **OPEN / exact remaining lower-localization interface**.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
