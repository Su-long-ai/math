# Adversarial closure verifier — quantitative repeated-frequency minor energy forces near-zero additive curl

**Branch:** \`research/adversarial-closure-latest-four-route-20261204\`  
**Status:** proved a quantitative stability version of the exact common-rank-one zero-curl normal form. The unrestricted scalar eighth remains OPEN.

The exact verifier theorem says:

> if the same physical moving-center port matrix is rank one at two distinct additive frequencies carrying the same multiplicative character, then every live \(2\times2\) rectangle has exact additive voltage curl zero.

The current spectral near-extremizer theorem supplies small total \(2\times2\)-minor energy on many common mixed modes, not exact rank one.

This note quantifies the bridge.

The key estimate is

\[
\boxed{
\text{nonzero-curl rectangle mass}
\ \ll\
\rho\left(\frac pL\right)^2
\times
(\text{HS mass})^2,
}
\]

when \(L\) distinct additive frequencies at one fixed character each have relative minor energy at most \(\rho\).

Thus a frequency fibre of density \(\mu\) forces a near-zero-curl source once

\[
\rho\ll \mu^2.
\]

---

## 1. Physical mixed matrix and rectangle data

Let

\[
M_{\xi,\chi}(i,j)
=
a_{ij}\,
e_p(\xi\zeta_{ij})
\chi(\nu_{ij}),
\qquad
a_{ij}\ge0,
\tag{1}
\]

on one fixed physical row/column support.

The amplitudes \(a_{ij}\), additive voltages \(\zeta_{ij}\in\mathbf F_p\), and multiplicative labels \(\nu_{ij}\in\mathbf F_p^\times\) do not depend on \((\xi,\chi)\).

Put

\[
H
=
\|M_{\xi,\chi}\|_{HS}^2
=
\sum_{i,j}a_{ij}^2.
\tag{2}
\]

Thus \(H\) is frequency-independent.

For one live rectangle

\[
R=(i,i';j,j')
\]

define

\[
x_R=a_{ij}a_{i'j'},
\qquad
y_R=a_{ij'}a_{i'j},
\tag{3}
\]

\[
z_R
=
\zeta_{ij}
+\zeta_{i'j'}
-\zeta_{ij'}
-\zeta_{i'j}
\in\mathbf F_p,
\tag{4}
\]

and

\[
c_R
=
\chi\!\left(
\frac{\nu_{ij}\nu_{i'j'}}
{\nu_{ij'}\nu_{i'j}}
\right)
\in S^1.
\tag{5}
\]

After factoring one harmless unit phase, the rectangle determinant satisfies

\[
\boxed{
|\det_R M_{\xi,\chi}|^2
=
\left|
x_R c_Re_p(\xi z_R)-y_R
\right|^2.
}
\tag{6}
\]

Using

\[
|xe^{i\theta}-y|^2
=
(x-y)^2
+
xy\,|e^{i\theta}-1|^2,
\]

we obtain

\[
\boxed{
|\det_R M_{\xi,\chi}|^2
=
(x_R-y_R)^2
+
x_Ry_R
\left|
c_Re_p(\xi z_R)-1
\right|^2.
}
\tag{7}
\]

---

## 2. Discrete arc lemma for an arbitrary additive-frequency subset

Let

\[
\Xi\subset\mathbf F_p,
\qquad
|\Xi|=L\ge2,
\]

let

\[
z\ne0\pmod p,
\]

and let \(c\in S^1\) be arbitrary.

Then

\[
\boxed{
\frac1L
\sum_{\xi\in\Xi}
|ce_p(\xi z)-1|^2
\ge
\frac13
\left(\frac Lp\right)^2.
}
\tag{8}
\]

### Proof

Multiplication by \(z\ne0\) permutes the \(p\)-th roots of unity.

Order the angular distances from the point \(c^{-1}\) to the selected roots:

\[
0\le d_1\le\cdots\le d_L\le\pi.
\]

An arc of angular radius \(d\) contains at most

\[
1+\frac{pd}{\pi}
\]

points of the full \(p\)-th root set. Hence

\[
d_k\ge\frac{\pi(k-1)}p.
\]

For \(0\le d\le\pi\),

\[
|e^{id}-1|
=
2\sin(d/2)
\ge
\frac{2d}{\pi}.
\]

Therefore

\[
\sum_{\xi\in\Xi}
|ce_p(\xi z)-1|^2
\ge
\frac4{p^2}
\sum_{k=1}^L(k-1)^2.
\]

Since for \(L\ge2\),

\[
\sum_{k=1}^L(k-1)^2
\ge
\frac{L^3}{12},
\]

equation (8) follows.

No interval or equidistribution hypothesis on \(\Xi\) is used.

---

## 3. Quantitative zero-curl estimate

Fix one multiplicative character \(\chi\).

Suppose that for every

\[
\xi\in\Xi,
\qquad
|\Xi|=L\ge2,
\]

the total \(2\times2\)-minor energy satisfies

\[
\boxed{
\sum_R
|\det_R M_{\xi,\chi}|^2
\le
\rho H^2.
}
\tag{9}
\]

Sum (7) over \(\xi\in\Xi\), then over all rectangles with

\[
z_R\ne0.
\]

By (8),

\[
\sum_{\xi\in\Xi}
|\det_R M_{\xi,\chi}|^2
\ge
\frac13
L
\left(\frac Lp\right)^2
x_Ry_R
\]

for every nonzero-curl rectangle.

Hence

\[
\frac13
L
\left(\frac Lp\right)^2
\sum_{R:z_R\ne0}
x_Ry_R
\le
L\rho H^2.
\]

Cancel \(L\):

\[
\boxed{
\sum_{R:z_R\ne0}
x_Ry_R
\le
3\rho
\left(\frac pL\right)^2
H^2.
}
\tag{10}
\]

This is the desired weighted near-zero-curl theorem.

The weight \(x_Ry_R\) is exactly the product of the four original matrix amplitudes on the rectangle.

---

## 4. Amplitude cross-ratios are simultaneously near balanced

Equation (7) also gives, for every single frequency,

\[
|\det_R M_{\xi,\chi}|^2
\ge
(x_R-y_R)^2.
\]

Therefore (9) implies

\[
\boxed{
\sum_R
(x_R-y_R)^2
\le
\rho H^2.
}
\tag{11}
\]

So a repeated near-rank-one frequency fibre forces two independent pieces of structure:

1. most weighted rectangle mass has **B04-voltage** additive curl zero;
2. the physical amplitude cross-products are almost balanced.

The first is a genuine spectral physical carrier, but it is **not yet** the frozen CRT integer-score zero-curl input of the heavy-strip inverse. The second prevents the conclusion from being created purely by wildly unequal row weights.

---

## 5. Density form

Suppose a common near-rank-one mode set

\[
\Omega_*
\subset
\mathbf F_p\times\widehat{\mathbf F_p^\times}
\]

has normalized density

\[
d
=
\frac{|\Omega_*|}
{p(p-1)}.
\tag{12}
\]

By pigeonhole, some multiplicative character \(\chi_*\) occurs with at least

\[
L\ge dp
\tag{13}
\]

distinct additive frequencies.

If every mode in \(\Omega_*\) satisfies (9), then (10) gives

\[
\boxed{
\sum_{R:z_R\ne0}
x_Ry_R
\le
3\rho d^{-2}H^2.
}
\tag{14}
\]

Thus if

\[
\boxed{
\rho=o(d^2),
}
\tag{15}
\]

the nonzero-curl rectangle mass is \(o(H^2)\).

A fixed-power version is immediate: if

\[
\rho\le n^{-\kappa}d^2,
\]

then

\[
\sum_{R:z_R\ne0}
x_Ry_R
\le
3n^{-\kappa}H^2.
\]

---

## 6. Insert the existing near-extremizer theorem

The spectral stability theorem proves that under near saturation

\[
\Gamma\ge(1-\varepsilon)\mu,
\tag{16}
\]

one may extract a common mode set on which both physical ports are near rank one.

More generally choose a threshold \(0<\tau<1\).

From

\[
\langle x(1-x)\rangle
\le
(2\varepsilon-\varepsilon^2)\mu
\]

and the analogous bound for \(y\),

\[
\left\langle
x\,1_{\{x<1-\tau\}}
\right\rangle
\ll
\frac{\varepsilon\mu}{\tau},
\tag{17}
\]

and similarly for \(y\).

Thus, provided

\[
\varepsilon/\tau=o(1),
\]

a density \(\asymp\mu\) of the critical product mass remains on modes with

\[
x,y\ge1-\tau.
\]

For such a mode, the singular-value identity gives relative minor energy

\[
\boxed{
\rho\le\tau/2
}
\tag{18}
\]

up to the harmless normalization convention of the existing theorem.

Combining (14) and (18), a sufficient quantitative condition for a fixed-power near-zero-curl conclusion is

\[
\boxed{
\tau\ll \mu^2.
}
\tag{19}
\]

One may for instance take

\[
\tau=c\mu^2
\]

with small fixed \(c\), provided the near-saturation deficit obeys

\[
\varepsilon=o(\mu^2).
\]

This is much sharper than using the default threshold \(\tau=\sqrt\varepsilon\).

---

## 7. Exact limitation of the theorem

The same-frequency critical line can fail at scales much weaker than near saturation.

If merely

\[
\Gamma\ge c\mu
\]

for a fixed \(0<c<1\), the threshold inverse gives a common mode set with

\[
x,y\ge c/4,
\]

but this does **not** imply small minor energy.

The matrices need not be close to rank one.

Therefore the present theorem does not close the entire critical strip

\[
n^{-\kappa}\mu
\lesssim
\Gamma
\lesssim
(1-o(1))\mu.
\]

It closes only the genuinely near-extremal end.

This limitation is structural, not a proof artifact.

---

## 8. Coordinate-typing gate before any heavy-strip use

When (14) makes the nonzero-curl four-amplitude mass power-small, the remaining physical rectangle source has

\[
z_R=\Delta\zeta_{\rm B04}=0
\]

on a fixed-power weighted share.

This is the curl of the **B04 graph/voltage coordinate** in the mixed spectral matrix.

The deterministic heavy-strip inverse instead starts from the alternating curl of frozen CRT integer binary-score lifts \(s_{ij}\).

The existing strip-to-two-port theorem explicitly warns that

\[
\text{zero CRT integer curl}
\not\Rightarrow
\text{zero B04 word voltage}.
\]

No reverse implication has been established.

Therefore a full splice still requires, before any weight comparison:

1. a same-atom identity/inverse relating B04-voltage curl to CRT score-lift curl, **or** a direct inverse theorem for B04-voltage-zero rectangles;
2. only after that, comparison of the four-amplitude weight \(x_Ry_R\) with the positive source weight;
3. retention of endpoint conflicts and native/private masks;
4. correct proof order for the selected \(\chi_*\) and additive-frequency fibre.

The spectral inequality itself is proved; the remaining obstruction is now a coordinate/provenance theorem, not merely normalization.

---

## 9. Verifier verdict

**PROVED quantitative stability**

If one physical moving-center matrix has \(L\) distinct additive frequencies at the same multiplicative character with relative minor energy at most \(\rho\), then

\[
\boxed{
\text{nonzero-curl weighted rectangle mass}
\le
3\rho(p/L)^2H^2.
}
\]

**DENSITY FORM**

For a common mode set of density \(d\),

\[
\boxed{
\text{nonzero-curl mass}
\le
3\rho d^{-2}H^2.
}
\]

**LIVE P0**

Resolve the B04-voltage-curl versus CRT-score-curl typing gate (or prove a direct B04-voltage-zero inverse), then bridge the four-amplitude measure to the corresponding positive source. Separately handle the intermediate non-near-extremal same-frequency regime where the port matrices are large but not close to rank one.

The unrestricted scalar eighth remains OPEN.
