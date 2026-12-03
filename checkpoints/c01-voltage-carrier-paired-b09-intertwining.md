# C01 checkpoint — common-boundary multi-level voltage projector matches the physical paired-B09 voltage coordinate exactly

**Status: PROVED local carrier-to-spectral intertwining. Scalar eighth remains OPEN.**

The latest physical shared-character paired-B09 theorem uses the voltage
coordinate
\[
v(\alpha)=\frac1{\alpha-1}
\]
on one crossed four-root transition and gains
\[
\frac{12}{p}
\]
in squared Hilbert energy after the genuine normalized voltage Fourier
projector and the actual single B09 character are retained.

A separate concern was whether the B04 voltage created by the
C02/C04 common-boundary path carrier is actually the **same** coordinate.
This checkpoint proves that it is, including the genuine nonzero crossed
level.

Moreover, on one fixed source-row / crossed-residue block, the level
coefficient is a p-unit.  Hence the multi-level B04 Fourier phase is just an
invertible reparameterization of the exact voltage frequency used by the
paired-B09 theorem.

Therefore there is no coordinate mismatch between:

- the physical common-boundary B04 carrier; and
- the local paired-B09 voltage Plancherel theorem.

The only remaining aggregation issue is prefix/closing-edge replication.

---

## 1. One role-switched crossed B04 edge

Use B04 notation
\[
e=(D,C,A,B).
\]
Put
\[
r=C-D,\qquad
j=A-B,\qquad
h=j-r.
\tag{1}
\]

On the cleaned chart,
\[
rjh\ne0.
\]

Define the physical gap ratio
\[
\boxed{
\alpha=\frac jr.
}
\tag{2}
\]

Then
\[
h=r(\alpha-1),
\]
so
\[
\boxed{
\frac rh
=
\frac1{\alpha-1}.
}
\tag{3}
\]

The right side is exactly the voltage coordinate used by the C02
Jacobi/voltage convolution and by the physical shared-character paired-B09
transform:
\[
\boxed{
v(\alpha)=\frac1{\alpha-1}.
}
\tag{4}
\]

Thus B04's local all-unity voltage is not merely analogous to the spectral
coordinate.  It is literally the same rational function of the physical
gap ratio.

---

## 2. Cross-row role switching makes the exact edge level a p-unit

The C04 synchronized-book / C02 two-port constructions start from two
original same-\(t\) records in different A01 score rows
\[
g\ne h_0.
\]

For their role-switched crossed B04 transition,
\[
t_e
=
\omega(c)-\omega(d).
\]

Modulo the original good first prime,
\[
\boxed{
t_e\equiv g-h_0=:\delta\pmod p.
}
\tag{5}
\]

Since the original rows are different,
\[
\boxed{
\delta\ne0.
}
\tag{6}
\]

Hence every such crossed edge lies on the p-unit exact-level chart:
\[
\boxed{
p\nmid t_e.
}
\tag{7}
\]

This is exactly the same nonzero B09 modular level for which the corrected
phase is
\[
\lambda_{\delta/g}(\alpha)
=
\left(1-\frac{\delta}{g}\right)\alpha-\alpha^{-1}.
\tag{8}
\]

---

## 3. Multi-level B04 voltage on a common-boundary closed word

Let
\[
\mathcal C=(e_1^{\varepsilon_1},\ldots,e_m^{\varepsilon_m})
\]
be any physical common-boundary closed word produced from the two-port
carrier, with
\[
\varepsilon_i\in\{\pm1\}.
\]

C02's exact multi-level theorem gives
\[
\boxed{
\mathcal V_{\rm ml}(\mathcal C)
=
\sum_{i=1}^m
\varepsilon_i t_i\frac{r_i}{h_i}.
}
\tag{9}
\]

Using (3),
\[
\boxed{
\mathcal V_{\rm ml}
=
\sum_i
\varepsilon_i t_i
v(\alpha_i).
}
\tag{10}
\]

This identity is over the rationals on the physical chart.

Whenever all denominators are p-units, reduction modulo \(p\) gives the
legitimate modular voltage
\[
\boxed{
\overline{\mathcal V}_{\rm ml}
=
\sum_i
\varepsilon_i\delta_i
v(\alpha_i)
\in\mathbf F_p,
}
\tag{11}
\]
where
\[
\delta_i=t_i\bmod p.
\]

No false claim that the original first prime divides the crossed exact
levels is used.

---

## 4. Fix a prefix and isolate one closing edge

Fix all edges except the final edge \(e_m\).  Their contribution to (11)
is one constant
\[
V_{\rm pref}
=
\sum_{i<m}
\varepsilon_i\delta_i v(\alpha_i).
\tag{12}
\]

Fix a desired modular total voltage
\[
H\in\mathbf F_p.
\]

The closing edge must satisfy
\[
V_{\rm pref}
+
\varepsilon_m\delta_m v(\alpha_m)
=
H.
\tag{13}
\]

The corresponding Fourier delta is
\[
\boxed{
1_{\{\overline{\mathcal V}_{\rm ml}=H\}}
=
\frac1p
\sum_{\xi\in\mathbf F_p}
e_p\!\left(
\xi(V_{\rm pref}-H)
\right)
e_p\!\left(
\xi\varepsilon_m\delta_m
v(\alpha_m)
\right).
}
\tag{14}
\]

This is the exact physical origin of the \(p^{-1}\) voltage normalization.

---

## 5. On one \((g,\delta)\) block the closing frequency is just reindexed

Now restrict the closing crossed edge to one physical block
\[
(g,\delta),
\]
as in the pre-Bessel row-placement theorem.

Then
\[
\delta_m=\delta
\]
is fixed and nonzero.

Put
\[
\boxed{
\xi'
=
\xi\,\varepsilon_m\delta.
}
\tag{15}
\]

Because
\[
\varepsilon_m\delta\in\mathbf F_p^\times,
\]
the map
\[
\xi\longmapsto\xi'
\]
is a permutation of \(\mathbf F_p\).

Therefore
\[
e_p\!\left(
\xi\varepsilon_m\delta v(\alpha_m)
\right)
=
\boxed{
e_p\!\left(
\xi'v(\alpha_m)
\right),
}
\tag{16}
\]
which is exactly the additive voltage factor in the physical
shared-character paired-B09 transform.

The prefix factor becomes
\[
e_p\!\left(
(\xi'/(\varepsilon_m\delta))(V_{\rm pref}-H)
\right).
\tag{17}
\]

For a **fixed prefix, fixed \(H\), fixed \((g,\delta)\)** this is a scalar
of modulus one depending only on the Fourier coordinate.  It is independent
of the candidate closing edge inside the block.

Hence it may be placed outside the closing-edge sum or absorbed as a
unitary Fourier-coordinate multiplier.  It does not change any Hilbert
norm.

---

## 6. The multiplicative phase is simultaneously the correct one

On the same fixed \((g,\delta)\) block, the physical B09 character uses
\[
q=\delta/g
\]
and
\[
\lambda_q(\alpha)
=
(1-q)\alpha-\alpha^{-1}.
\]

The paired phase is
\[
\chi(\lambda_q(\alpha))
\overline{\chi(\mu)}
=
\chi(\lambda_q(\alpha)/\mu).
\tag{18}
\]

Thus after the frequency change (15), the closing-edge kernel in the
common-boundary voltage projector is exactly
\[
\boxed{
\chi(\lambda_q(\alpha)/\mu)\,
e_p\!\left(
\xi'v(\alpha)
\right),
}
\tag{19}
\]
up to the harmless fixed-prefix unit (17).

This is precisely the kernel paid by the physical shared-character theorem.

---

## 7. Conditional closing-edge estimate

Let all prefix data, the desired voltage \(H\), the source row \(g\), and
crossed residue \(\delta\) be fixed.

Let the candidate closing-edge coefficients be arbitrary Hilbert vectors
\[
a_{c,d}
\]
containing every remaining physical label and the other B09 transition.

Then the latest paired-phase theorem applies directly:
\[
\boxed{
\sum_{c,\chi,\xi'}
\left\|
\frac1{p\sqrt{p-1}}
\sum_d
a_{c,d}
\chi(\lambda_q(\alpha)/\mu)
e_p(\xi'v(\alpha))
\right\|^2
\le
\frac{12M^{o(1)}}p
\sum_{c,d}\|a_{c,d}\|^2.
}
\tag{20}
\]

The fixed-prefix multiplier (17) leaves both sides unchanged.

Direct-summing in \((g,\delta)\) and using row-carry Fourier remains
lossless by the preceding pre-Bessel placement theorem.

So:

\[
\boxed{
\text{fixed common-boundary prefix}
+
\text{voltage Fourier delta}
\Longrightarrow
\text{the closing crossed edge is spectrally paid at }12/p.
}
\tag{21}
\]

---

## 8. Exact remaining obstruction: prefix replication

Equation (20) is conditional on a fixed prefix.

If one now sums all physical prefixes naively, the same closing edge may be
reused in many different common-boundary words.  Writing the coefficient as
\[
a_{c,d,\pi}
\]
with prefix index \(\pi\), the Hilbert-valued theorem gives
\[
\frac{12}{p}
\sum_{c,d,\pi}
\|a_{c,d,\pi}\|^2.
\tag{22}
\]

Thus the next non-isometric map is not a row, exact-level, phase, or voltage
coordinate.

It is exactly the incidence-copy map
\[
\boxed{
\text{physical crossed edge}
\longmapsto
\{\text{common-boundary prefixes containing it}\}.
}
\tag{23}
\]

Its squared norm is the weighted prefix load of one physical crossed edge.

This is the sole remaining carrier-placement issue for the clean voltage
route.

---

## 9. Impact

The chain is now exact:

\[
\boxed{
\begin{array}{c}
\text{row-normalized Cartesian mass}\\
\Downarrow\\
\text{two-port physical B04 walks}\\
\Downarrow\\
\text{common-boundary closed words}\\
\Downarrow\\
\text{multi-level voltage Fourier delta}\\
\Downarrow\\
\text{actual single-character paired-B09 kernel}
\end{array}
}
\]

There is no algebraic or normalization mismatch in the last two arrows.

The remaining high-value theorem is a **prefix-load dichotomy**:

> either the common-boundary family admits a bounded/target-scale charging
> to one selected closing edge, so (20) gains \(1/p\); or one physical
> crossed edge belongs to a power-large family of prefixes, producing a
> fixed-edge book/rooted theta structure to be attacked separately.

No global STATUS.md or HANDOFF.md edit is made.
