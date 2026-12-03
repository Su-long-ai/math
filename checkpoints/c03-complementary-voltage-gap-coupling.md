# C03 checkpoint 130 — complementary B04 voltages share one exact defect; Branch B splits into gap-ratio or B09-phase expansion

**Branch:** research/c03-normalization-audit  
**Issue:** #24  
**Status:** PROVED exact same-record two-port voltage coupling and a scalar-coordinate split of the square-root companion-dispersion branch. Scalar eighth remains OPEN.

Let the fixed center record and one outer record both lie at the same exact
nonzero level \(h\).

Choose the complementary physical source chords
\[
p_1=(x_1,y_1),\qquad
p_2=(x_2,y_2)
\]
of the center and the complementary target chords
\[
q_1=(a,c),\qquad
q_2=(b,d)
\]
of the outer record.

Write their directed cubic scores
\[
g_i=P(x_i)-P(y_i),
\qquad
t_i=P(q_i^+)-P(q_i^-).
\]

Because both four-root records have exact level \(h\),
\[
g_1+g_2=h,
\qquad
t_1+t_2=h.
\]

Hence the two port score defects satisfy the exact identity
\[
\boxed{
g_2-t_2=-(g_1-t_1).
}
\tag{1}
\]

Let
\[
j_i=x_i-y_i,
\qquad
r_i=q_i^+-q_i^-.
\]

The genuine B04 voltages are
\[
\zeta_1
=
(g_1-t_1)\frac{r_1}{j_1-r_1},
\tag{2}
\]
\[
\zeta_2
=
(g_2-t_2)\frac{r_2}{j_2-r_2}.
\tag{3}
\]

Using (1),
\[
\boxed{
\zeta_2
=
\mathfrak a(r_1,r_2)\,\zeta_1,
}
\tag{4}
\]
where
\[
\boxed{
\mathfrak a(r_1,r_2)
=
-
\frac{r_2(j_1-r_1)}
     {r_1(j_2-r_2)}.
}
\tag{5}
\]

Equivalently,
\[
\boxed{
\zeta_1\frac{j_1-r_1}{r_1}
+
\zeta_2\frac{j_2-r_2}{r_2}
=0.
}
\tag{6}
\]

This is an exact physical identity on every live denominator-safe same-level
outer record.

Now take a translated record pair
\[
R,\ R'
\]
at one fixed nonresonant exact score translation
\[
U\ne0,\pm h.
\]

Put
\[
\zeta_1' - \zeta_1=B
\tag{7}
\]
for the fixed additive coordinate of the heavy first-port derivative.

Let
\[
C=\zeta_2'-\zeta_2
\]
be the additive coordinate of the companion derivative.

Write
\[
\alpha=\mathfrak a(r_1,r_2),
\qquad
\alpha'=\mathfrak a(r_1',r_2').
\]

Then (4) on the two records gives the exact formula
\[
\boxed{
C
=
(\alpha'-\alpha)\zeta_1
+
\alpha' B.
}
\tag{8}
\]

So the companion additive derivative is controlled by

- the already-fixed first-port additive derivative \(B\);
- one first-port absolute voltage \(\zeta_1\);
- two explicit rational gap factors \(\alpha,\alpha'\).

No independent companion voltage variable remains.

In C02's four-divisor coordinates the target gaps are explicit:
\[
r_1
=
\frac{
\sigma-\tau
+\epsilon\Delta_\sigma
-\eta\Delta_\tau
}{2},
\tag{9}
\]
\[
r_2
=
\frac{
\sigma-\tau
-\epsilon\Delta_\sigma
+\eta\Delta_\tau
}{2},
\tag{10}
\]
and analogously for \(r_1',r_2'\).

Thus \(\alpha,\alpha'\) are bounded-degree rational functions of the exact
divisor normal form.

Finally, C03 checkpoint 129 gives effective support
\[
R_{\rm comp}^{\rm eff}\ge K^{1/2-o(1)}
\]
for the full companion group value
\[
c=(C,\Xi)
\in
\mathbf F_q\times\mathbf F_q^\times.
\]

Hence its actual support has at least that size.

If
\[
\mathcal C_{\rm add}
=
\{C\}
\]
and
\[
\mathcal C_{\rm mult}
=
\{\Xi\},
\]
then
\[
|\operatorname{supp}c|
\le
|\mathcal C_{\rm add}|
|\mathcal C_{\rm mult}|.
\]

Therefore every surviving Branch-B block satisfies the sharp scalar split
\[
\boxed{
|\mathcal C_{\rm add}|
\ge K^{1/4-o(1)}
\quad\text{or}\quad
|\mathcal C_{\rm mult}|
\ge K^{1/4-o(1)}.
}
\tag{11}
\]

The first branch is now an explicit **gap-ratio/voltage expansion** problem
through (8)--(10).

The second branch is a genuine **paired B09 quotient-phase expansion**
problem after the B04 additive coordinate has failed to carry the support.

This is the first Branch-B reduction which uses the actual same-record
cubic companion relation and is absent from the abstract Latin/subgroup
sharpness models.

---

## 1. Complementary score defects

For the center record,
\[
P(x_1)+P(x_2)-P(y_1)-P(y_2)=h.
\]

Therefore
\[
g_1+g_2=h.
\]

For the outer record,
\[
P(a)+P(b)-P(c)-P(d)=h,
\]
hence
\[
t_1+t_2=h.
\]

Subtract:
\[
(g_1-t_1)+(g_2-t_2)=0.
\]

This proves (1).

No finite-field reduction or approximate equality is used.

---

## 2. B04 voltage coupling

For a source chord of gap \(j\) and target chord of gap \(r\), the physical
level-weighted B04 voltage is
\[
\zeta=(g-t)\frac r{j-r}.
\]

Apply this to the two complementary ports and use
\[
g_2-t_2=-(g_1-t_1).
\]

The result is (4)--(6).

The live chart already deletes
\[
r_i=0,\qquad
j_i-r_i=0,
\]
so the displayed rational factors are legitimate.

---

## 3. Translation derivative identity

On the translated record \(R'\),
\[
\zeta_2'=\alpha'\zeta_1'.
\]

On \(R\),
\[
\zeta_2=\alpha\zeta_1.
\]

Since
\[
\zeta_1'=\zeta_1+B,
\]
\[
\begin{aligned}
C
&=\zeta_2'-\zeta_2\\
&=\alpha'(\zeta_1+B)-\alpha\zeta_1\\
&=(\alpha'-\alpha)\zeta_1+\alpha'B.
\end{aligned}
\]

This proves (8).

---

## 4. Divisor-coordinate form

After affine depression, the upper binary pair of one outer record has
transformed roots
\[
\frac{\sigma\pm\Delta_\sigma}{2},
\]
and the lower binary pair has
\[
\frac{\tau\pm\Delta_\tau}{2}.
\]

A finite physical role choice selects one upper sign
\[
\epsilon\in\{\pm1\}
\]
and one lower sign
\[
\eta\in\{\pm1\}
\]
for port 1.

The complementary port necessarily uses the opposite two roots.

Thus
\[
r_1
=
\frac{\sigma+\epsilon\Delta_\sigma}{2}
-
\frac{\tau+\eta\Delta_\tau}{2},
\]
which is (9), while
\[
r_2
=
\frac{\sigma-\epsilon\Delta_\sigma}{2}
-
\frac{\tau-\eta\Delta_\tau}{2},
\]
which is (10).

The affine depression scales every physical gap by the same fixed nonzero
constant \(3a\).  Since (5) uses only ratios of source/target gaps and
differences of gaps with the same scale, the factor cancels.

Hence (5) may be evaluated directly in transformed gaps.

---

## 5. Coordinate-support split

Checkpoint 129 gives
\[
R_{\rm comp}^{\rm eff}
=
\frac{|A|^2}{\sum_c n(c)^2}
\ge
K^{1/2-o(1)}.
\]

Since effective support never exceeds actual support,
\[
|\operatorname{supp}c|
\ge
K^{1/2-o(1)}.
\]

Every group value \(c\) is determined by its additive and multiplicative
coordinates, so
\[
|\operatorname{supp}c|
\le
|\mathcal C_{\rm add}|
|\mathcal C_{\rm mult}|.
\]

Taking square roots yields (11).

No assumption on coordinate independence is made.

---

## 6. Additive-expansion successor

Assume
\[
|\mathcal C_{\rm add}|
\ge
K^{1/4-o(1)}.
\]

Then (8) proves that the actual integer/divisor solutions realize
\(K^{1/4-o(1)}\) distinct values of
\[
(\alpha'-\alpha)\zeta_1+\alpha'B.
\]

Here

- \(B\) is fixed;
- \(\alpha,\alpha'\) are explicit rational functions of the four divisor
  square-root coordinates through (5), (9), (10);
- \(\zeta_1\) is the genuine first-port voltage on the first record.

The next arithmetic target is therefore a bounded-degree image-expansion or
carrier theorem for this explicit scalar function.

---

## 7. Multiplicative-expansion successor

Assume instead
\[
|\mathcal C_{\rm mult}|
\ge
K^{1/4-o(1)}.
\]

Then the complementary B09 quotient-phase derivative itself has polynomial
support while the first-port full derivative is fixed.

This branch should be combined with the existing paired-B09 constant-fibre
theorems, but only after preserving the exact translated-record/divisor
coordinates; abstract character orthogonality alone is not a scalar
placement theorem by checkpoint 128.

---

## 8. Verdict

**PROVED:** the two complementary B04 voltages share one exact score-defect
scalar and satisfy the rational coupling (4)--(6).

**PROVED:** the companion additive derivative has the explicit divisor-gap
form (8).

**PROVED:** square-root full companion dispersion forces at least
\(K^{1/4-o(1)}\) support in either the additive voltage derivative or the
multiplicative B09 derivative coordinate.

**NEXT:** attack these two scalar arithmetic branches separately.
