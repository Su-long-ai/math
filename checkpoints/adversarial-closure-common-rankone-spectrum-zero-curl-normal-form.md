# Adversarial closure verifier — a common exact rank-one mixed spectrum forces zero additive curl and low-order multiplicative rectangles

**Branch:** \`research/adversarial-closure-latest-four-route-20261204\`  
**Status:** exact extremizer normal form for the moving-center two-port spectral obstruction. The unrestricted scalar eighth remains OPEN.

The current spectral stability theorem proves that near saturation of the same-frequency two-port critical line produces a polynomial set of common double-nontrivial modes

\[
\Omega_{\rm mix}
\subset
\mathbf F_p\times\widehat{\mathbf F_p^\times}
\]

on which both physical port matrices are near rank one.

After fixing the source/center too aggressively, rank-one is a vertex-gauge tautology and carries no information.

Before that collapse, however, an **exact** common rank-one family has a strong physical consequence.

If the same moving-center matrix is rank one on more than one additive frequency at a fixed multiplicative character, then every live physical \(2\times2\) rectangle has zero additive voltage curl.

If many multiplicative characters also occur at one additive frequency, the multiplicative rectangle holonomy is forced into a low-order subgroup.

This gives the exact normal form to which a quantitative near-extremizer theorem should converge.

---

## 1. General mixed physical port matrix

Let the row/column indices be genuine physical port coordinates \(i,j\).

On every live entry write the physical joint label as

\[
g_{ij}
=
(\zeta_{ij},\nu_{ij})
\in
\mathbf F_p\times\mathbf F_p^\times.
\]

Let

\[
a_{ij}>0
\]

be the exact physical amplitude, including the original reciprocal-row atom and deterministic support masks.

For one mixed frequency

\[
\omega=(\xi,\chi)
\]

define

\[
\boxed{
M_{\xi,\chi}(i,j)
=
a_{ij}\,
e_p(\xi\zeta_{ij})
\chi(\nu_{ij}).
}
\tag{1}
\]

No assumption is made that \((\zeta,\nu)\) is a vertex difference.

The moving-center regime is precisely the case where this matrix need not be a gauge outer product.

---

## 2. Exact rank one forces every live rectangle phase to vanish

Suppose the four entries

\[
(i,j),\quad(i,j'),\quad(i',j),\quad(i',j')
\]

are all live.

If \(M_{\xi,\chi}\) has rank one, its \(2\times2\) minor vanishes:

\[
M_{ij}M_{i'j'}
=
M_{ij'}M_{i'j}.
\tag{2}
\]

Taking absolute values gives the amplitude relation

\[
\boxed{
a_{ij}a_{i'j'}
=
a_{ij'}a_{i'j}.
}
\tag{3}
\]

Dividing the complex equality by this common positive amplitude yields

\[
\boxed{
e_p(\xi\,\Delta\zeta)
\chi(\Omega_\nu)
=
1,
}
\tag{4}
\]

where

\[
\Delta\zeta
=
\zeta_{ij}
+\zeta_{i'j'}
-\zeta_{ij'}
-\zeta_{i'j},
\tag{5}
\]

and

\[
\Omega_\nu
=
\frac{
\nu_{ij}\nu_{i'j'}
}{
\nu_{ij'}\nu_{i'j}
}.
\tag{6}
\]

Thus exact rank one is a genuine joint rectangle-holonomy equation.

---

## 3. Two additive frequencies with the same character force exact zero curl

Suppose

\[
M_{\xi_1,\chi}
\]

and

\[
M_{\xi_2,\chi}
\]

are both rank one on the same live physical support, with

\[
\xi_1\ne\xi_2.
\]

Apply (4) to the same rectangle for both frequencies and divide:

\[
e_p((\xi_1-\xi_2)\Delta\zeta)=1.
\]

Because \(p\) is prime and

\[
\xi_1-\xi_2\ne0,
\]

\[
\boxed{
\Delta\zeta=0
\quad\text{in }\mathbf F_p.
}
\tag{7}
\]

Substituting back into (4),

\[
\boxed{
\chi(\Omega_\nu)=1.
}
\tag{8}
\]

Therefore every live physical rectangle in the matrix has exact additive zero curl.

This conclusion uses one actual repeated multiplicative character, not a new Fourier projector.

---

## 4. A polynomial common spectrum automatically supplies such a repeated character

Let

\[
\Omega
\subset
\mathbf F_p\times\widehat{\mathbf F_p^\times}
\]

be a set of frequencies on which the same physical matrix is exactly rank one.

Write

\[
|\Omega|
=
\mu\,p(p-1).
\tag{9}
\]

There are only \(p-1\) multiplicative characters.

Hence some fixed \(\chi_*\) occurs with at least

\[
\mu p
\]

different additive frequencies.

If

\[
\boxed{
\mu p>1,
}
\tag{10}
\]

then that fibre contains two distinct values

\[
\xi_1\ne\xi_2.
\]

Therefore the zero-curl conclusion (7) holds for **every live \(2\times2\) rectangle** of the moving-center port support.

In the historical near-critical regime the stability theorem has

\[
\mu
\asymp
M^{o(1)}A_t/B_t
\]

and explicitly isolates the case

\[
\mu p\to\infty
\]

at a polynomial rate.

So the exact extremal limit lies on the zero-curl carrier.

---

## 5. Many characters at one additive frequency force low multiplicative order

The same density argument in the other coordinate gives some fixed additive frequency \(\xi_*\) occurring with at least

\[
\mu(p-1)
\]

different multiplicative characters.

Let

\[
\mathcal X_{\xi_*}
=
\{\chi:(\xi_*,\chi)\in\Omega\}.
\]

Assume again exact rank one for every mode in this fibre.

By Section 3, once zero curl is known, every \(\chi\in\mathcal X_{\xi_*}\) satisfies

\[
\chi(\Omega_\nu)=1
\]

for every live rectangle.

Fix one rectangle and let

\[
r=\operatorname{ord}(\Omega_\nu)
\]

in \(\mathbf F_p^\times\).

Exactly

\[
\frac{p-1}{r}
\]

multiplicative characters annihilate an element of order \(r\).

Therefore

\[
\mu(p-1)
\le
\frac{p-1}{r},
\]

so

\[
\boxed{
\operatorname{ord}(\Omega_\nu)
\le
\mu^{-1}.
}
\tag{11}
\]

Thus the exact common near-critical normal form is:

\[
\boxed{
\Delta\zeta=0,
\qquad
\operatorname{ord}(\Omega_\nu)\le\mu^{-1}
}
\tag{12}
\]

on every live physical rectangle.

---

## 6. Typing correction: this is B04-voltage curl, not the frozen CRT score-lift curl

The additive conclusion is

\[
\Delta\zeta_{\rm B04}=0,
\]

where \(\zeta\) is the genuine B04 graph/voltage coordinate appearing in the mixed spectral port.

This must **not** be identified with the zero-curl variable in
\`integrator-zero-curl-heavy-strip-inverse.md\`, which is the alternating curl of the frozen CRT **integer binary-score lifts** \(s_{ij}\).

The existing strip-to-two-port bridge explicitly records the non-implication

\[
\boxed{
\text{zero integer CRT curl / same exact }h
\not\Rightarrow
\text{zero B04 word voltage}.
}
\tag{13}
\]

No converse intertwiner

\[
\Delta\zeta_{\rm B04}=0
\Longrightarrow
\Delta s_{\rm CRT}=0
\]

has been proved either.

Therefore the exact spectral extremizer theorem currently yields a genuine **B04-voltage zero-curl carrier**, not yet a heavy-strip source.

A lawful bridge would need an additional same-atom physical identity or a new inverse theorem for B04-voltage-zero rectangles.

---

## 7. Multiplicative conclusion is stronger than mere nonprincipality

The multiplicative rectangle holonomy is not merely constrained to be nonprincipal or principal.

It belongs to the union of subgroups of order at most

\[
\mu^{-1}.
\]

The number of field elements of order at most \(R\) is at most

\[
\sum_{1\le d\le R}\varphi(d)
\ll
R^2.
\]

Hence (11) places every exact-extremal rectangle holonomy in a menu of size at most

\[
\boxed{
O(\mu^{-2}).
}
\tag{14}
\]

This can be much smaller than \(p\) when

\[
\mu p^{1/2}\to\infty.
\]

Whether that menu is already payable depends on the physical scale and must be checked against the actual fixed-holonomy incidence theorem; no free scalar saving is asserted here.

---

## 8. Why this theorem must be used before fixing the center

On a fixed rooted book with relative labels

\[
g_jg_i^{-1},
\]

every character matrix already factors as

\[
v_\omega v_\omega^*.
\]

Then exact rank one holds for every frequency by pure gauge, while no new zero-curl theorem is obtained: the physical rectangle label itself is already a vertex coboundary.

The present argument is informative only in the **moving-center / full two-transition matrix** where the joint label \(g_{ij}\) is genuinely nonseparable.

This matches the guardrail in the spectral near-extremizer checkpoint.

---

## 9. Quantitative near-rank-one successor

The current stability theorem yields not exact rank one but

\[
\sum_{2\times2\text{ minors}}
|\det M_{\omega}|^2
\le
\eta\,\|M_\omega\|_{HS}^4
\]

on polynomially many common modes.

A quantitative version of Sections 3--5 should therefore aim to show:

1. if the same \(\chi\) supports many distinct \(\xi\)'s with small minor energy, then the original weighted rectangle mass has small additive-curl energy away from
   \[
   \Delta\zeta=0;
   \]

2. if the same \(\xi\) supports many \(\chi\)'s, then the remaining multiplicative rectangle labels concentrate on low-order subgroups;

3. after deleting the resulting small error, either prove a same-atom intertwiner from B04-voltage curl to the frozen CRT score-lift curl, or develop a direct inverse/payment theorem for the B04-voltage-zero carrier.

This is now a precise stability theorem, but it is **not yet** a heavy-strip splice.

---

## 10. Verifier verdict

**PROVED exact normal form**

If a common exact rank-one mode set has density \(\mu\) with

\[
\mu p>1,
\]

then every live moving-center rectangle has

\[
\boxed{\Delta\zeta=0.}
\]

If one additive fibre contains \(\mu(p-1)\) characters, then additionally

\[
\boxed{
\operatorname{ord}(\Omega_\nu)\le\mu^{-1}.
}
\]

**LIVE P0**

Quantify this exact argument using the existing total \(2\times2\) minor-energy stability theorem, then resolve the remaining **coordinate-typing gate** between B04-voltage curl and the frozen CRT score-lift curl.

The unrestricted scalar eighth estimate remains OPEN.
