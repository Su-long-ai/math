# C01 checkpoint — CP94-B companion dispersion splits into exact-voltage/projective-gap spread or genuine holonomy spread

**Status: PROVED physical support dichotomy. Scalar eighth remains OPEN.**

C04 CP94-B gives one heavy fixed first-port derivative fibre
\[
A=\{s:\partial_d\ell_e(s)=b\},
\qquad |A|=K^{1-o(1)},
\]
and the same-record companion derivative
\[
c(s)
=
\partial_d\rho_e(s)
\in
G_q=\mathbf F_q^+\times\mathbf F_q^\times
\]
satisfies
\[
\sum_{g\in G_q}
n(g)^2
\le
K^{-\delta}|A|^2,
\qquad
n(g)=\#\{s\in A:c(s)=g\}.
\tag{1}
\]

The previous operator-placement audit shows that (1) is not automatically a
scalar Fourier saving, because the existing complete word uses independent
left/right outer leaves.

This checkpoint extracts the strongest type-correct arithmetic consequence
of (1) without introducing a new projector.

Write
\[
c(s)=\bigl(c_+(s),c_\times(s)\bigr)
\]
for the additive-voltage derivative and multiplicative quotient-holonomy
derivative.

Then at least one of the following holds.

### Additive-spread branch
\[
\boxed{
|\{c_+(s):s\in A\}|
\ge
K^{\delta/2-o(1)}.
}
\tag{2}
\]

For every \(s\), the additive coordinate has an **exact
characteristic-zero lift**
\[
c_+^{\mathbf Q}(s)
=
\zeta_2(s+d)-\zeta_2(s)
\]
whose reduction modulo \(q\) is \(c_+(s)\).

The complementary-port voltage bridge gives the exact identity
\[
\boxed{
c_+^{\mathbf Q}
=
(\mathcal R-\mathcal R')\zeta_1
-
\mathcal R' b_+^{\mathbf Q},
}
\tag{3}
\]
where

- \(\mathcal R,\mathcal R'\) are the exact projective target-gap ratios of
  the two physical records;
- \(\zeta_1\) is the exact first-port voltage of the base record;
- \(b_+^{\mathbf Q}=\zeta_1'-\zeta_1\) is the exact first-port additive
  derivative.

Hence (2) forces at least
\[
K^{\delta/2-o(1)}
\]
distinct exact rational values of the left side of (3).  In particular the
companion-dispersed family cannot lie in one exact
\[
(\mathcal R,\mathcal R',\zeta_1,b_+^{\mathbf Q})
\]
cell.

All four quantities in (3) are bounded-degree rational functions of the
existing exact factor-pair chart
\[
(d_i,m_i,\Delta_i),
\]
with the projective ratios recovered from exact gap splits.

Thus additive CP94-B is now an **exact factor-pair/projective-gap spread
branch**, not merely a modular phase-support statement.

### Multiplicative-spread branch
\[
\boxed{
|\{c_\times(s):s\in A\}|
\ge
K^{\delta/2-o(1)}.
}
\tag{4}
\]

This is genuine broad support in the physical quotient-holonomy derivative
\[
c_\times(s)
=
\frac{\rho_{\times,e}(s+d)}
     {\rho_{\times,e}(s)}
\in\mathbf F_q^\times.
\]

No characteristic-zero lift is claimed for (4).  It remains a true
q-native holonomy-spread branch and should be treated with the existing
quotient-phase / path-holonomy machinery, not by inventing an integer
representative.

So CP94-B is reduced to:

\[
\boxed{
\text{exact projective-gap/voltage spread}
\quad\text{or}\quad
\text{genuine multiplicative holonomy spread}.
}
\tag{5}
\]

This is the first use of the companion derivative which survives the
polarized-word typing audit without a new Fourier coordinate.

---

## 1. CP94-B forces many full derivative values

From (1) and Cauchy--Schwarz,
\[
|A|^2
=
\left(\sum_g n(g)\right)^2
\le
|\operatorname{supp}c|
\sum_gn(g)^2.
\]

Hence
\[
\boxed{
|\operatorname{supp}c|
\ge
K^\delta.
}
\tag{6}
\]

No dyadic pruning is needed.

---

## 2. One coordinate projection must be broad

Let
\[
C_+
=
\{c_+(s):s\in A\}
\subset\mathbf F_q,
\]
\[
C_\times
=
\{c_\times(s):s\in A\}
\subset\mathbf F_q^\times.
\]

Since
\[
\operatorname{supp}c
\subset
C_+\times C_\times,
\]
we have
\[
|\operatorname{supp}c|
\le
|C_+||C_\times|.
\]

Combining with (6),
\[
|C_+||C_\times|
\ge
K^\delta.
\]

Therefore
\[
\boxed{
\max(|C_+|,|C_\times|)
\ge
K^{\delta/2}.
}
\tag{7}
\]

This proves the support dichotomy (2)/(4).

---

## 3. Exact lift of the additive coordinate

The B04 additive voltage is an exact rational quantity before reduction:
for source chord \(c=(x,y)\), target chord \(d=(z,w)\),
\[
\zeta^{\mathbf Q}(c,d)
=
\bigl(G(c)-G(d)\bigr)
\frac{z-w}{(x-y)-(z-w)}.
\tag{8}
\]

All live denominators are nonzero on the cleaned chart.

Reduction modulo \(q\) gives the physical q-native additive voltage
\[
\zeta(c,d)\in\mathbf F_q.
\]

For a translated record pair \((s,s+d)\), define
\[
c_+^{\mathbf Q}(s)
=
\zeta_2^{\mathbf Q}(s+d)
-
\zeta_2^{\mathbf Q}(s).
\tag{9}
\]

Then
\[
c_+^{\mathbf Q}(s)\bmod q
=
c_+(s).
\]

Therefore distinct residues in \(C_+\) come from distinct exact rational
values:
\[
\boxed{
|\{c_+^{\mathbf Q}(s):s\in A\}|
\ge
|C_+|.
}
\tag{10}
\]

This is only a support lift.  It does **not** turn a fixed modular derivative
into a fixed exact derivative, so it does not conflict with the earlier
modular-to-exact no-go.

---

## 4. Exact complementary-port identity

For one outer record, let the two exact target gaps be
\[
r_1,r_2
\]
and the fixed center gaps be
\[
j_1,j_2.
\]

The two exact voltages share one exact score defect \(D\):
\[
\zeta_1
=
D\frac{r_1}{j_1-r_1},
\]
\[
\zeta_2
=
-D\frac{r_2}{j_2-r_2}.
\]

Define
\[
\mathcal R
=
-\frac{\zeta_2}{\zeta_1}
=
\frac{r_2(j_1-r_1)}
     {r_1(j_2-r_2)}.
\tag{11}
\]

For the translated record use primed variables.

Then
\[
\zeta_2=-\mathcal R\zeta_1,
\qquad
\zeta_2'=-\mathcal R'\zeta_1'.
\]

Put
\[
b_+^{\mathbf Q}
=
\zeta_1'-\zeta_1.
\]

Subtract:
\[
\begin{aligned}
c_+^{\mathbf Q}
&=
\zeta_2'-\zeta_2\\
&=
-\mathcal R'\zeta_1'
+
\mathcal R\zeta_1\\
&=
(\mathcal R-\mathcal R')\zeta_1
-
\mathcal R'b_+^{\mathbf Q}.
\end{aligned}
\]

This proves (3).

---

## 5. The projective ratios are exact factor-pair coordinates

The factor-pair chart reconstructs each record's transformed upper/lower
binary pair sums and discriminants.

Hence, after finite orientation choices, it reconstructs the two target
cross gaps
\[
r_1,r_2.
\]

Their sum
\[
r_1+r_2
\]
is already the exact upper/lower pair-sum gap in the factor chart.

The complementary-port voltage checkpoint proves that
\[
(j_1,j_2,r_1+r_2,\mathcal R)
\]
determines
\[
(r_1,r_2)
\]
with fibre at most two outside the paid pair-sum-gap diagonal.

So
\[
\mathcal R,\mathcal R'
\]
are not new spectral labels. They are bounded-degree exact rational functions
of the existing integer factor-pair state.

Therefore additive spread in (2) has been routed entirely into the exact
arithmetic carrier.

---

## 6. What the additive branch does and does not prove

Equation (2) plus (3) does **not** yet imply that one of
\[
\mathcal R,\mathcal R',\zeta_1,b_+^{\mathbf Q}
\]
is individually broad.

The exact values may compensate.

What is proved is the stronger type statement needed for the next
elimination:

> the companion additive derivative is already an exact rational observable
> of the factor-pair state.

Hence one may study its fibres or energy in characteristic zero without
adding a second character or performing a modular-to-integer lift.

This escapes the main CP94-B placement problem on the additive branch.

---

## 7. Multiplicative branch remains genuinely q-native

For
\[
c_\times(s)
=
\frac{\rho_{\times,e}(s+d)}
     {\rho_{\times,e}(s)},
\]
there is no currently retained integer exact code whose reduction is this
quantity.

The native-prime recurrence no-go applies: one cannot choose arbitrary
integer representatives and invoke divisor sparsity.

So Branch (4) must remain in the physical finite-field holonomy ledger.

Useful existing inputs include:

- fixed-h private theta-germ rainbow;
- fixed-boundary vertical quotient-phase codegree;
- quotient-phase one-anchor rainbow;
- pair-state holonomy closing fibres.

No exact lift is asserted here.

---

## 8. Exact successor

### Additive-spread branch
Study the exact rational map
\[
\mathcal C_+:
(d_i,m_i,\Delta_i)_{i=1}^8
\longmapsto
c_+^{\mathbf Q}
\]
on the aligned factor-pair parallelogram.

A useful theorem is:

1. every fibre is a bounded-degree characteristic-zero carrier; and
2. a power-rich fibre is paid by the existing carrier ledger;

or else classify the positive-dimensional identity components.

### Multiplicative-spread branch
Use the existing q-native holonomy graph directly.

A fixed-power support menu should be combined with the fixed-boundary
codegree / root-private theta-germ theorem before scalar synthesis.

Do not invent an integer quotient-phase lift.

No global STATUS.md / HANDOFF.md edit is made.
