# Correction: ladder B09 holonomy needs no \(p\mid D\); the real gate is B04-voltage carrier placement

**Status: PROVED correction and exact reduction. Supersedes the native-prime gate claimed in
\`notes/main-parallel-ladder-b09-paired-kernel.md\`.
Scalar eighth remains OPEN.**

The previous ladder checkpoint correctly identified the exact character
factorization

\[
M_\chi
=
D^L_\chi K^{\rm vert}_\chi D^R_\chi,
\]

where the two horizontal B09 factors are diagonal unitaries on the two chain
spaces and the coupled vertical phase is the opposite-transition B09 kernel

\[
R_+=(a,a'),
\qquad
R_-=(b',b).
\]

It then imposed the extra condition \(p\mid D\) in order to regard
\((a,b)\) and \((a',b')\) as original same-row A01 record vertices.

That condition is **not** needed for the local A04/B09 tensor theorem.

The original B09 checkpoint proves its tensor-Bessel contraction for any two
physical four-root transitions with exact defects

\[
t_+=\delta+pK,
\qquad
t_-=-\delta-pK,
\]

on the cleaned nonzero-level chart.  It does not require the two horizontal
ladder pairs to be same-row records.

For a ladder cell,

\[
t_+
=
d(a)-d(a')
=
-\Delta,
\]

\[
t_-
=
d(b')-d(b)
=
\Delta,
\]

**exactly over the integers**.  Hence for every predeclared good prime \(p\)

\[
\delta\equiv-\Delta\pmod p,
\qquad
K=\frac{-\Delta-\bar\delta}{p},
\]

and the opposite transition has residue \(-\delta\) and quotient lift
\(-K\).

Therefore the ladder vertical pair is already an opposite-residue,
zero-sum-lift B09 pair for every clean prime with \(p\nmid\Delta\).

The nonlinear ladder holonomy upper thus reduces, with no prime-selection
issue, to the already-proved **no-loss A04 tensor-Bessel contraction**.

What does **not** follow is the normalized \(p^{-1}\) gain.

That gain in the stronger shared-character theorem comes from an additional
physical B04 voltage Fourier projector

\[
v(\alpha)=\frac1{\alpha-1}.
\]

The repository proves that this coordinate is available on a genuine
common-boundary B04 closed word, where the multi-level voltage identity gives

\[
\mathcal V_{\rm ml}
=
\sum_e\varepsilon_e t_e v(\alpha_e).
\]

A parallel full-label ladder is a genuine chord-transition \(S_4\)
rectangle, and its linear raw \((J,Q,d)\) curl is exactly zero.  It has **not**
yet been proved to be a common-boundary B04 closed word carrying the above
multi-level voltage constraint.

Thus the exact ladder signed frontier is now:

\[
\boxed{
\text{B09 holonomy: no-loss tensor contraction already paid;}
\qquad
\text{missing one power: B04-voltage / prefix placement.}
}
\]

No target-selected prime is needed.

---

## 1. Exact defects of the two vertical transitions

Use the ladder scores

\[
d(a)=s,
\qquad
d(b)=s+D,
\]

\[
d(a')=s+\Delta,
\qquad
d(b')=s+D+\Delta.
\]

Orient the two coupled transitions as

\[
R_+=(a,a'),
\qquad
R_-=(b',b).
\]

Their exact B09 defects are

\[
\boxed{
t_+=-\Delta,
\qquad
t_-=\Delta.
}
\tag{1}
\]

Hence

\[
\boxed{
t_-=-t_+
}
\tag{2}
\]

without any modular assumption.

Fix any good prime \(p\).  Choose the centered residue \(\delta\) of
\(-\Delta\):

\[
-\Delta=\delta+pK.
\tag{3}
\]

Then

\[
\Delta=-\delta-pK.
\tag{4}
\]

So the quotient lifts are exactly

\[
\boxed{(K,-K).}
\tag{5}
\]

This is the precise opposite-residue / zero-sum-lift hypothesis in the
original A04 tensor-Bessel theorem.

No condition on the horizontal increment \(D\) appears.

---

## 2. Row data for the two vertical transitions

For \(R_+=(a,a')\), put

\[
g_+=d(a)\pmod p,
\qquad
g_+-\delta=d(a')\pmod p
\]

with the repository's sign convention adjusted if necessary by replacing
\(\delta\) with \(-\delta\).

For \(R_-=(b',b)\), the source/target rows are

\[
g_-=d(b')\pmod p,
\qquad
g_-+\delta=d(b)\pmod p.
\]

Because

\[
d(b)-d(a)=D,
\qquad
d(b')-d(a')=D,
\]

the two horizontal row shifts are parallel:

\[
g_- - (g_+-\delta)
\equiv D\pmod p,
\]

\[
(g_-+\delta)-g_+
\equiv D\pmod p.
\]

This parallelism is exactly what makes the two crossed defects opposite.

The local nonzero-level theorem only asks that the four row values and the
standard phase denominators be units on the cleaned chart.  These are
ordinary finite-field bad lanes.

For any fixed physical ladder cell of polynomial height, only \(O_P(1)\)
root-scale primes in a predeclared bank can divide one of the finitely many
nonzero exact row/denominator/root-difference integers.  Thus cleanliness
can be imposed by the standard bank-average deletion; it is not a
target-selected divisor condition.

---

## 3. The character kernel is already the A04 tensor kernel

For a fixed multiplicative character \(\chi\),

\[
\chi(\mathcal H_{\rm B09})
=
u_\chi(C)\,
v_\chi(C')\,
\chi(\theta(R_+))^{-1}
\chi(\theta(R_-))^{-1},
\tag{6}
\]

where

\[
|u_\chi(C)|=|v_\chi(C')|=1.
\]

Therefore the ladder matrix is unitarily equivalent to the vertical kernel

\[
K_\chi^{\rm vert}(C,C')
=
A(C,C')
\chi(\theta(R_+))^{-1}
\chi(\theta(R_-))^{-1}.
\tag{7}
\]

The original B09 A04 theorem is stated for two physical transitions with
defects

\[
\delta+pK,\qquad-\delta-pK
\]

and allows arbitrary unit-modulus phase multipliers on the two phase-line
coordinates.

Equations (1)--(5) put the ladder vertical pair exactly in that theorem.

Hence, after the standard bounded-fibre coloring,

\[
\boxed{
\text{literal ladder B09 holonomy}
\quad\stackrel{\rm unitary}{\sim}\quad
\text{a no-loss paired tensor-Bessel kernel}
}
\tag{8}
\]

for every predeclared clean good prime.

This statement does not use \(p\mid D\).

---

## 4. Why the tensor contraction does not by itself give \(p^{-1}\)

The A04 tensor theorem is a contraction:

\[
|\langle K_\chi A,B\rangle|
\le
\|A\|_2\|B\|_2.
\tag{9}
\]

It prevents an additional phase-line / fibre loss, but it contains no
standalone field-size gain.

The stronger shared-character theorem gets

\[
\frac{M^{o(1)}}p
\tag{10}
\]

only after retaining the additive voltage transform

\[
e_p\!\left(\xi v(\alpha)\right),
\qquad
v(\alpha)=\frac1{\alpha-1},
\tag{11}
\]

with the physical normalization

\[
\frac1{p\sqrt{p-1}}.
\]

Thus one cannot infer (10) from (8) by character averaging alone.

---

## 5. Where the voltage projector physically comes from

The exact C01 intertwining theorem proves that on a physical
common-boundary B04 closed word

\[
\mathcal C=(e_1^{\varepsilon_1},\ldots,e_m^{\varepsilon_m}),
\]

the multi-level voltage is

\[
\boxed{
\mathcal V_{\rm ml}(\mathcal C)
=
\sum_i
\varepsilon_i t_i v(\alpha_i).
}
\tag{12}
\]

After reduction modulo \(p\), fixing a desired total voltage \(H\) gives the
legitimate Fourier delta

\[
1_{\{\mathcal V_{\rm ml}=H\}}
=
\frac1p
\sum_{\xi}
e_p(\xi(\mathcal V_{\rm ml}-H)).
\tag{13}
\]

When all but one closing crossed edge are fixed, its level coefficient is a
nonzero \(p\)-unit, so the frequency is merely reindexed and the closing
kernel is exactly

\[
\chi(\theta)
e_p(\xi'v(\alpha)).
\tag{14}
\]

This is the source of the \(p^{-1}\).

The theorem also identifies the remaining obstruction there as **prefix
replication**.

---

## 6. A chord-transition ladder is not yet typed as that voltage carrier

The parallel-ladder theorem proves that every cell is a genuine Cartesian
\(S_4\) rectangle of chord transitions:

\[
(a,b),\quad
(a,a'),\quad
(b',b),\quad
(b',a').
\]

It also proves the exact linear tag identity

\[
\Xi(b)-\Xi(a)
+
\Xi(b')-\Xi(b)
-
\Xi(b')+\Xi(a')
-
\Xi(a')+\Xi(a)
=
0.
\tag{15}
\]

Thus the ordinary, quadratic and cubic raw moment curls close.

But (12) is a different, nonlinear physical voltage involving

\[
v(\alpha)=\frac1{\alpha-1}.
\]

No current ladder theorem proves

\[
\sum_{\rm ladder\ sides}
\varepsilon_i t_i v(\alpha_i)
=
H
\tag{16}
\]

for a prescribed \(H\), nor that the chord-state rectangle carries the same
**common graph boundary** required by the C02/C04 voltage construction.

Therefore the implication

\[
\text{true ladder }S_4
\Longrightarrow
\text{legal B04-voltage projector}
\tag{17}
\]

is currently **OPEN**.

This is the real missing one-power placement.

---

## 7. Exact updated ladder frontier

The previous apparent obstacles now separate cleanly.

### Paid: physical rectangle placement

Every good parallel cell has all four actual transitions.

### Paid: nonlinear B09 phase upper

The literal holonomy is diagonal-gauge equivalent to the existing
opposite-residue zero-sum-lift A04 tensor kernel.

### Not needed: \(p\mid D\)

The vertical pair already has exact defects \(\pm\Delta\), so every
predeclared clean prime sees opposite modular levels/lifts.

### Open: voltage / prefix placement

To reach the normalized paired theorem with its \(p^{-1}\), one must supply
the same physical B04 voltage coordinate before the ladder coefficient is
scalarized.

Hence the live theorem is

\[
\boxed{
\text{parallel ladder}
\longrightarrow
\text{common-boundary multi-level voltage carrier}
}
\tag{18}
\]

or an alternative nonseparable additive coordinate producing the same
one-power gain.

---

## 8. Two viable successors

### A. Voltage identification on the ladder

Show that the checkerboard \(S_4\) cell admits a genuine C02/C04
common-boundary realization for which its closing-edge voltage is the same
\(v(\alpha)\) already present in the paired-B09 transform.

Then the C01 intertwining theorem immediately gives the \(M^{o(1)}/p\)
closing-edge estimate.

The only remaining loss would be prefix load.

### B. TT* without explicit common-boundary realization

Work directly with two parallel chains and retain the two vertical
\(v(\alpha)\) coordinates in a Hilbert-valued TT*.

Prove that equality/collision of the relevant ladder voltage has bounded or
target-scale fibre on the same physical chain-pair support.

This would reproduce the voltage Parseval gain without asserting a false
graph-boundary identification.

---

## 9. Corrected verdict

**PROVED**

- horizontal B09 phases are harmless chain-side diagonal unitaries;
- the coupled vertical ladder phases are exactly an A04 opposite-transition
  pair;
- their exact defects are \(-\Delta,+\Delta\);
- the A04 tensor-Bessel contraction applies for every predeclared clean good
  prime;
- no native divisor \(p\mid D\) is required.

**OPEN**

- the physical B04 voltage projector on the ladder carrier;
- the resulting prefix-load / closing-edge normalization;
- positive-to-nonprincipal lower and scalar closure.

So the latest nonlinear-holonomy residual is no longer an unknown B09
incidence problem and no longer a prime-selection problem.

It is a **voltage-carrier placement problem**.
