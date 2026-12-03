# Positive/signed transfer successor: compressed-mode or fixed-outer broad-label dichotomy

**Status: PROVED quantitative successor to the exact \(R_{\rm eff}\) obstruction. Scalar eighth remains OPEN.**

This note continues
\`notes/main-original-positive-to-nonprincipal-transfer-obstruction.md\`.

The previous note proves that the correctly normalized nonprincipal
additive--Mellin mass is controlled by the effective physical label support

\[
R_{\rm eff}
=
\frac{\mathcal C_{\rm pos}}
{\sum_{b,h,q}A_b(h,q)^2}.
\]

The useful next statement is stronger than merely saying that a failed
spectral transfer is "diffuse":

> if the nonprincipal signed mass is below the scale required for a
> loss-\(L\) transfer, then a fixed positive proportion of the original
> common-boundary square mass lies on actual boundaries whose
> \((H,\nu)\)-distribution has effective support at least \(L\).

On a root-private synchronized book, each such boundary also fixes the two
actual outer records.  Thus failure of the signed route forces a concrete
fixed-outer broad-label physical family.

No new projection, row flattening, or character normalization is used.

---

## 1. Exact notation

Retain the physical cell masses

\[
A_b(h,q)\ge0
\]

from the preceding note, where \(b=(a_1,a_2)\) is the ordered graph
boundary after the genuine walk phases have been attached.

Put

\[
P_b=\sum_{h,q}A_b(h,q),
\qquad
Q_b=\sum_{h,q}A_b(h,q)^2,
\tag{1}
\]

and

\[
\mathcal C_{\rm pos}=\sum_b P_b^2,
\qquad
\mathcal Q=\sum_b Q_b.
\tag{2}
\]

For \(P_b>0\), define the boundarywise effective label support

\[
R_b=\frac{P_b^2}{Q_b}.
\tag{3}
\]

The global effective support is

\[
R_{\rm eff}
=
\frac{\mathcal C_{\rm pos}}{\mathcal Q}.
\tag{4}
\]

The exact normalized nonprincipal mass satisfies

\[
\mathcal V_{\rm np}
\ge
\mathcal Q-\frac{\mathcal C_{\rm pos}}{p-1}.
\tag{5}
\]

---

## 2. Failure of a loss-\(L\) spectral transfer forces \(R_{\rm eff}\gg L\)

Fix a parameter

\[
1\le L\le\frac{p-1}{4}.
\tag{6}
\]

Suppose the signed branch fails even at the scale

\[
\boxed{
\mathcal V_{\rm np}
<
\frac{\mathcal C_{\rm pos}}{4L}.
}
\tag{7}
\]

From (5),

\[
\mathcal Q
<
\frac{\mathcal C_{\rm pos}}{4L}
+
\frac{\mathcal C_{\rm pos}}{p-1}
\le
\frac{\mathcal C_{\rm pos}}{2L}.
\tag{8}
\]

Hence

\[
\boxed{
R_{\rm eff}>2L.
}
\tag{9}
\]

This is already an exact dichotomy:

\[
\boxed{
\mathcal V_{\rm np}\ge\frac{\mathcal C_{\rm pos}}{4L}
\quad\text{or}\quad
R_{\rm eff}>2L.
}
\tag{10}
\]

The first branch supplies a genuine nonprincipal mode of at least the same
normalized size.  The second branch is now localized below.

---

## 3. At least half of the positive square mass lies on \(R_b\ge L\)

Use the positive-square probability weights

\[
\alpha_b
=
\frac{P_b^2}{\mathcal C_{\rm pos}}.
\tag{11}
\]

Then

\[
\sum_b\alpha_b=1
\]

and

\[
\sum_b\frac{\alpha_b}{R_b}
=
\frac{\mathcal Q}{\mathcal C_{\rm pos}}
=
\frac1{R_{\rm eff}}.
\tag{12}
\]

On the branch (9),

\[
\sum_b\frac{\alpha_b}{R_b}
<
\frac1{2L}.
\tag{13}
\]

Let

\[
\mathcal B_{\rm narrow}
=
\{b:R_b<L\}.
\]

For every such boundary,

\[
\frac1{R_b}>\frac1L.
\]

Therefore

\[
\frac1L
\sum_{b\in\mathcal B_{\rm narrow}}\alpha_b
<
\frac1{2L},
\]

so

\[
\boxed{
\sum_{b:R_b<L}P_b^2
<
\frac12\mathcal C_{\rm pos}.
}
\tag{14}
\]

Equivalently,

\[
\boxed{
\sum_{b:R_b\ge L}P_b^2
>
\frac12\mathcal C_{\rm pos}.
}
\tag{15}
\]

Thus failure of the signed transfer does not merely allow a few diffuse
exceptions.  A fixed proportion of the **original positive common-boundary
square source** must be supported on broad-label boundaries.

---

## 4. What \(R_b\ge L\) says inside one actual boundary

Write the occupied physical label cells of one boundary as masses

\[
m_1,\dots,m_J>0.
\]

Then

\[
P_b=\sum_{j=1}^Jm_j,
\qquad
Q_b=\sum_{j=1}^Jm_j^2,
\qquad
R_b=\frac{P_b^2}{Q_b}.
\tag{16}
\]

Two deterministic consequences are immediate.

### 4.1 At least \(L\) genuine labels

By Cauchy,

\[
P_b^2\le JQ_b,
\]

so

\[
\boxed{
J\ge R_b.
}
\tag{17}
\]

Hence \(R_b\ge L\) implies at least \(L\) distinct physical
\((H,\nu)\)-labels.

### 4.2 No single label carries more than \(L^{-1/2}\) of the boundary mass

For every cell,

\[
m_j^2\le Q_b=\frac{P_b^2}{R_b}.
\]

Therefore

\[
\boxed{
\max_j m_j
\le
\frac{P_b}{\sqrt{R_b}}
\le
\frac{P_b}{\sqrt L}.
}
\tag{18}
\]

So the broad branch is genuinely delocalized: it cannot be explained by one
large label plus many negligible cells.

More generally, for any \(0<\theta<1\), the total mass of cells with

\[
m_j>\frac{P_b}{\sqrt{\theta R_b}}
\]

is at most a \(\sqrt\theta\)-fraction of \(P_b\), by (16).  Thus after a
constant-mass pruning one obtains many genuinely different labels with
comparable relevance.

---

## 5. On a root-private synchronized book the boundary fixes the actual outer pair

Return to the canonical root-private \(K\)-book.

A physical boundary root on the left belongs to exactly one book leaf, and
the same holds on the right.  Therefore an ordered boundary \(b=(a_1,a_2)\)
determines the ordered outer records

\[
\boxed{
(s,u).
}
\tag{19}
\]

The remaining walk freedom is the center leaf \(r\).

Hence every boundary in the broad branch (15) produces a **fixed actual
outer pair** \((s,u)\) and at least \(L\) distinct joint half-labels among
the allowed center records, provided \(L\le K-2\).

In particular, failure of the loss-\(L\) signed transfer forces a family of
the form

\[
\boxed{
\text{fixed }(s,u),\quad
r\in\mathcal R_{s,u},\quad
|\{(Z(W_r),Q(W_r)):r\in\mathcal R_{s,u}\}|
\ge L,
}
\tag{20}
\]

on boundaries carrying at least half of the original positive-square mass.

This keeps the actual outer records.  It does not replace them by a target
chord or by a residue-class surrogate.

---

## 6. Dyadic book interpretation

On a dyadic root-private book,

\[
\omega(W)\asymp G^{-4}.
\]

For one fixed boundary, let \(m_b\) be the number of center walks and let
\(c_{b,\lambda}\) be the number of those walks carrying joint label
\(\lambda=(H,\nu)\).  Then

\[
P_b\asymp m_bG^{-4},
\qquad
Q_b\asymp
\left(\sum_\lambda c_{b,\lambda}^2\right)G^{-8},
\]

and therefore

\[
\boxed{
R_b
\asymp
\frac{m_b^2}
{\sum_\lambda c_{b,\lambda}^2}.
}
\tag{21}
\]

Thus \(R_b\ge L\) says exactly that the center-to-label map cannot be
supported on fewer than \(L\) effective values.

Equation (18) becomes

\[
\boxed{
\max_\lambda c_{b,\lambda}
\ll
\frac{m_b}{\sqrt L}.
}
\tag{22}
\]

So a failed signed transfer yields not merely a large support but a
quantitative anti-concentration statement for the actual synchronized
center labels.

---

## 6.1 The broad fixed-outer branch is also broad in an exact characteristic-zero score

The repository already proves in
\`checkpoints/c08-uniform-exact-pair-score-fibre.md\` that, on the physical
positive integer domain and at one fixed exact nonzero level, a prescribed
exact center pair-score has only

\[
M^{o(1)}
\]

physical center records.  There is no exceptional exact score.

Apply that theorem inside one broad boundary from (15).  Since the boundary
fixes the actual outer pair and \(R_b\ge L\) forces at least \(L\) distinct
center walks, their center records use at least

\[
\boxed{
L\,M^{-o(1)}
}
\tag{23}
\]

distinct **exact integer** base scores.

Thus the diffuse alternative is not merely broad in a modular Fourier label.
On a fixed actual outer pair it is simultaneously broad in

\[
\boxed{
\bigl(
S(r),\ Z(W_r),\ Q(W_r)
\bigr),
}
\tag{24}
\]

where \(S(r)\) is the literal characteristic-zero center pair-score.

This is the absolute scalar that the fixed-target rank audit identifies as
missing from purely relative templates.  It does not by itself make the
family finite, because the complete two-port word label has only two group
coordinates and the synchronized strip still carries exact CRT lift
provenance.  But it means the large-\(R_b\) branch already lands in the
repository's existing **strip-incidence / exact-lift** frontier rather than
requiring another abstract spectral decomposition.

In particular, any future carrier extraction may work with a fixed real
outer pair and a polynomial menu of exact \(S\)-values; it need not first
manufacture an absolute score coordinate.

---

## 7. This is the correct input for the next arithmetic theorem

The one-port relative-Sidon result shows that a broad label image can occur
on one generic physical port without contradiction.

Therefore the next theorem must keep both companion ports and the exact
level.

The now-falsifiable target is:

> **Fixed-outer synchronized broad-label theorem.**
> For one root-private synchronized book, fix the two actual outer records
> \((s,u)\).  If at least \(L=n^c\) center records produce pairwise broad
> joint half-labels \((Z(W_r),Q(W_r))\), with the anti-concentration
> (22), then either
>
> 1. those centers lie with power multiplicity on a bounded-degree
>    characteristic-zero relation involving the exact center score/lift
>    data and the two fixed outer records; or
> 2. the pointwise mixed additive--Mellin operator on this same fixed-outer
>    family has a strict norm saving stronger than the \(L\)-dispersion
>    loss.

Outcome 1 can be sent to the already-integrated carrier/cross-prime ledger.
Outcome 2 closes the signed branch directly.

What is no longer useful is another abstract Parseval or bounded-fibre
argument: (10)--(22) show exactly what those tools have already exhausted.

---

## 8. Quantitative branch choice

For any chosen fixed \(c>0\), take

\[
L=n^c
\]

provided \(n^c\le(p-1)/4\).

Then either

\[
\boxed{
\mathcal V_{\rm np}
\ge
n^{-c}\mathcal C_{\rm pos}/4,
}
\tag{25}
\]

or more than half of the positive square mass lies on boundaries satisfying

\[
\boxed{
R_b\ge n^c,
\qquad
\max_{h,q}A_b(h,q)
\le
n^{-c/2}P_b.
}
\tag{26}
\]

Thus one may tune \(c\) to the available fixed-mode operator saving:

* if the signed upper saves more than \(n^{-c}\), use branch (25);
* otherwise branch (26) gives a polynomially broad fixed-outer physical
  family for the arithmetic carrier route.

This is the sharp way to combine the signed and positive strategies without
discarding a candidate merely because it loses one small power.

---

## 9. Verdict

The positive-to-signed interface is now reduced to a clean quantitative
dichotomy:

\[
\boxed{
\text{large genuine nonprincipal mass}
\quad\text{or}\quad
\text{fixed-outer, polynomially broad, anti-concentrated joint labels}.
}
\]

The second alternative preserves

* original reciprocal-row weights;
* actual outer records;
* twist-before-square projection order;
* complete sampling normalization.

The next research step is therefore no longer a Fourier-normalization audit.
It is a genuine synchronized two-port arithmetic question on the family
(20).
