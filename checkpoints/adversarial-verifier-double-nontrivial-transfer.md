# Adversarial verifier — double-nontrivial correction to the positive-to-signed transfer

**Audited main:** b4125e6ff42411178244ab30d6563e07936c6a71  
**Status:** the new positive-to-nonprincipal Mellin identity is correct, but its claimed immediate compatibility with the root-scale mixed B09 upper is too strong unless the additive zero mode is removed. An exact inclusion--exclusion correction survives with the same effective-support loss when \(R_{\rm eff}\le p/4\).

The new main note
"main-original-positive-to-nonprincipal-transfer-obstruction.md"
defines
\[
K_{\xi,\chi}(b)
=
\sum_{h,q}
A_b(h,q)e_p(\xi h)\chi(q)
\]
and proves the normalized Mellin-nonprincipal identity
\[
\mathcal V_{\rm np}
=
\frac1{p(p-1)}
\sum_{\xi}\sum_{\chi\ne1}
\|K_{\xi,\chi}\|_{HS}^2.
\]

That identity is correct.

The interface problem is narrower:

> the pointwise root-scale theorem in
> "support-reverse-mixed-b09-pencil.md" requires a **nontrivial additive
> frequency** together with a nonprincipal Mellin character.

The average defining \(\mathcal V_{\rm np}\) still contains \(\xi=0\).
Therefore the existence conclusion from that average can select
\[
(\xi_*,\chi_*)=(0,\chi_*),
\qquad \chi_*\ne1,
\]
which is not yet a mode covered by the stated mixed theorem.

This checkpoint gives the exact corrected transfer.

---

## 1. Four physical square masses

Keep the actual nonnegative cell masses
\[
A_b(h,q)\ge0.
\]

Define
\[
\mathcal Q
=
\sum_{b,h,q}A_b(h,q)^2,
\tag{1}
\]
\[
S_h
=
\sum_{b,h}
\left(\sum_qA_b(h,q)\right)^2,
\tag{2}
\]
\[
S_q
=
\sum_{b,q}
\left(\sum_hA_b(h,q)\right)^2,
\tag{3}
\]
and the positive common-boundary source
\[
\mathcal C_{\rm pos}
=
\sum_b
\left(\sum_{h,q}A_b(h,q)\right)^2.
\tag{4}
\]

The main note's joint effective support is
\[
R_{\rm eff}
=
\frac{\mathcal C_{\rm pos}}{\mathcal Q}.
\tag{5}
\]

By positivity,
\[
S_h\le\mathcal C_{\rm pos},
\qquad
S_q\le\mathcal C_{\rm pos}.
\tag{6}
\]

---

## 2. Exact inclusion--exclusion for \(\xi\ne0,\chi\ne1\)

Define the genuinely double-nontrivial mass
\[
\boxed{
\mathcal V_{\rm mix}
=
\frac1{p(p-1)}
\sum_{\xi\ne0}\sum_{\chi\ne1}
\|K_{\xi,\chi}\|_{HS}^2.
}
\tag{7}
\]

Start with full additive \(\times\) multiplicative Parseval:
\[
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|K_{\xi,\chi}\|_{HS}^2
=
\mathcal Q.
\tag{8}
\]

The principal Mellin slice is
\[
\frac1{p(p-1)}
\sum_\xi
\|K_{\xi,1}\|_{HS}^2
=
\frac{S_h}{p-1}.
\tag{9}
\]

The additive zero slice is
\[
\frac1{p(p-1)}
\sum_\chi
\|K_{0,\chi}\|_{HS}^2
=
\frac{S_q}{p}.
\tag{10}
\]

Their intersection is
\[
\frac1{p(p-1)}
\|K_{0,1}\|_{HS}^2
=
\frac{\mathcal C_{\rm pos}}{p(p-1)}.
\tag{11}
\]

Therefore exact inclusion--exclusion gives
\[
\boxed{
\mathcal V_{\rm mix}
=
\mathcal Q
-\frac{S_h}{p-1}
-\frac{S_q}{p}
+\frac{\mathcal C_{\rm pos}}{p(p-1)}.
}
\tag{12}
\]

No operator comparison and no asymptotic estimate is used here.

---

## 3. A simple lower bound in terms of the same \(R_{\rm eff}\)

Using (6) in (12),
\[
\begin{aligned}
\mathcal V_{\rm mix}
&\ge
\mathcal Q
-\mathcal C_{\rm pos}
\left(
\frac1{p-1}
+
\frac1p
-
\frac1{p(p-1)}
\right)\\
&=
\mathcal Q
-\frac{2}{p}\mathcal C_{\rm pos}.
\end{aligned}
\tag{13}
\]

Hence
\[
\boxed{
\mathcal V_{\rm mix}
\ge
\mathcal C_{\rm pos}
\left(
\frac1{R_{\rm eff}}
-\frac2p
\right).
}
\tag{14}
\]

In particular, if
\[
R_{\rm eff}\le\frac p4,
\tag{15}
\]
then
\[
\boxed{
\mathcal V_{\rm mix}
\ge
\frac{\mathcal C_{\rm pos}}{2R_{\rm eff}}.
}
\tag{16}
\]

Since the normalization in (7) is by the full \(p(p-1)\), a positive lower in (16) implies the existence of at least one actual mode
\[
\boxed{
\xi_*\ne0,\qquad
\chi_*\ne1
}
\tag{17}
\]
with
\[
\|K_{\xi_*,\chi_*}\|_{HS}^2
\ge
\mathcal V_{\rm mix}
\]
(up to the harmless factor coming from the number of retained modes, which is \(<p(p-1)\)).

This is the correct spectral type for any later theorem which genuinely requires both axes nontrivial.

---

## 4. Corrected synchronized-book corollary

On the root-private synchronized \(K\)-book, main proves
\[
R_{\rm eff}\le K-2.
\]

Therefore if
\[
K-2\le p/4,
\tag{18}
\]
then
\[
\boxed{
\mathcal V_{\rm mix}
\gg
\frac{\mathcal C_{\rm pos}}{K}.
}
\tag{19}
\]

Thus the one-power book loss remains the real quantitative obstruction in the small/medium-book regime.

What changes is the typing:

- main's \(\mathcal V_{\rm np}\) is enough for a theorem requiring only \(\chi\ne1\);
- a theorem requiring \(\xi\ne0\) **and** \(\chi\ne1\) must use (12)--(19), or another argument that pays the additive zero slice.

The broad-label successor with a tunable
\[
L\le (p-1)/4
\]
is naturally compatible with this correction: on its compressed branch one can insist on the double-nontrivial mass instead of merely Mellin-nonprincipal mass, after keeping the exact zero-slice ledger.

---

## 5. Exact zero-additive countermodel

The distinction is not cosmetic.

Take one boundary, fix one multiplicative label \(q_0\), and put equal mass on **all** additive labels:
\[
A(h,q_0)=\frac{P}{p}
\qquad
(h\in\mathbf F_p).
\tag{20}
\]

Then
\[
K_{\xi,\chi}
=
\chi(q_0)\frac Pp
\sum_h e_p(\xi h).
\]

Hence
\[
\boxed{
K_{\xi,\chi}=0
\quad\text{for every }\xi\ne0,
}
\tag{21}
\]
while
\[
K_{0,\chi}=P\chi(q_0).
\]

The Mellin-nonprincipal mass from main is strictly positive:
\[
\mathcal V_{\rm np}
=
\frac{P^2}{p}
\left(1-\frac1{p-1}\right)
=
\frac{P^2(p-2)}{p(p-1)}.
\tag{22}
\]

But
\[
\boxed{
\mathcal V_{\rm mix}=0.
}
\tag{23}
\]

So a positive Mellin-nonprincipal average can be supported entirely on the additive zero mode.

This is an exact finite countermodel to the inference
\[
\mathcal V_{\rm np}>0
\Longrightarrow
\exists\,(\xi\ne0,\chi\ne1)\text{ with mass}.
\]

It is not claimed to be a cubic counterfamily. Its purpose is to enforce the projection-order/type gate.

---

## 6. Sharper structural reading

Equation (12) shows that there are really two independent zero-mode obstructions:

1. the principal Mellin slice \(S_h/(p-1)\);
2. the additive-zero slice \(S_q/p\).

The original main effective support
\[
R_{\rm eff}=\mathcal C_{\rm pos}/\mathcal Q
\]
controls both crudely, which is enough under (15).

For sharper future work one should retain the two conditional effective supports separately:
\[
R_h^{\times}
=
\frac{S_h}{\mathcal Q},
\qquad
R_q^{+}
=
\frac{S_q}{\mathcal Q}.
\tag{24}
\]

Then (12) becomes
\[
\boxed{
\mathcal V_{\rm mix}
=
\mathcal Q
\left[
1
-\frac{R_h^{\times}}{p-1}
-\frac{R_q^{+}}p
+\frac{R_{\rm eff}}{p(p-1)}
\right].
}
\tag{25}
\]

This is strictly more informative than treating every broad joint-label family as the same obstruction.

For example, broad additive dispersion with compressed multiplicative labels can make \(R_{\rm eff}\) large while the additive-zero slice itself is the only obstruction; broad multiplicative dispersion acts differently.

Any arithmetic inverse for the diffuse branch should distinguish these two geometries.

---

## 7. Verifier verdict on main b4125e6

**SURVIVES**

- the exact full-Haar identity;
- the exact Mellin-nonprincipal subtraction;
- the \(R_{\rm eff}\)-loss transfer as a statement about \(\chi\ne1\);
- the root-private \(K\)-book support bound;
- the broad-label dichotomy.

**NEEDS CORRECTION BEFORE COMPOSITION WITH THE MIXED B09 UPPER**

- the sentence that the mode from the Mellin-nonprincipal average is automatically of the right spectral type for a theorem requiring nontrivial additive frequency.

**CORRECT REPLACEMENT**

Use the exact double-nontrivial identity (12). In the regime
\[
R_{\rm eff}\le p/4
\]
— in particular \(K-2\le p/4\) on the synchronized book — the same \(1/K\) transfer survives with
\[
\xi_*\ne0,\qquad\chi_*\ne1.
\]

Outside that regime the additive-zero slice must be paid or localized; it cannot be silently discarded.

No scalar-eighth closure is claimed.
