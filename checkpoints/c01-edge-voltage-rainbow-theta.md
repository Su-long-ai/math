# C01 checkpoint — exact B04 edge voltage is a locally bounded rainbow color on the maximal fixed-carry graph

**Status: PROVED extraction upgrade. Scalar eighth remains OPEN.**

The fixed-voltage divisor theorem proves that, on one fixed nonzero exact
carry \(t\), every prescribed exact B04 voltage
\[
d_0=\frac r h
\]
allows only \(M^{o(1)}\) graph-gap values \(r\). Each fixed graph gap is a
matching in the A05 role-separated simple graph.

Therefore the exact edge voltage is not merely an analytic observable: it is
a **locally \(M^{o(1)}\)-bounded edge color**.

It may consequently be inserted into the same conflict palette used by the
A05 Janzer cycle/theta extraction.

The maximal-band carrier can thus be chosen so that **all exact B04 edge
voltages are globally distinct across the entire selected cycle or theta**.

## 1. Local multiplicity of one voltage color

Fix the common maximal-band exact level
\[
t\ne0
\]
and one exact rational voltage
\[
d_0.
\]

The preceding fixed-voltage theorem writes
\[
\frac jr
=
1+d_0^{-1}
=
\frac mn
\]
in lowest terms and proves
\[
j=ms,\qquad r=ns,\qquad s\mid t.
\]
Hence there are only
\[
M^{o(1)}
\]
possible graph gaps \(r\).

For one exact graph gap, the simple role graph is a matching:
\[
C=D+r.
\]
Therefore for every physical graph vertex \(v\),
\[
\boxed{
\deg_{d_0}(v)
:=
\#\{e\ni v:\rho_{\rm B04}(e)=d_0\}
\le M^{o(1)}.
}
\tag{1}
\]

This is exactly the local-boundedness hypothesis required for a rainbow
edge color.

The global color class may still have \(n^{1+o(1)}\) edges, as in the linear
matching controls; only local multiplicity is used.

## 2. Add voltage equality to the conflict relation

Start from the already-pruned maximal-band graph:

- same exact \((p,t,T,\eta)\);
- \(e(G)\ge n^{1+\gamma-o(1)}\);
- one record per score row;
- globally injective canonical full labels after the C01 thinning;
- the existing A05 rooted conflict palette.

Declare two graph edges to conflict additionally when they have the same
exact B04 voltage
\[
\rho_{\rm B04}(e)=\frac{r_e}{h_e}.
\]

By (1), the added local conflict parameter is only \(M^{o(1)}\). The union
with the old palette therefore still has
\[
s=n^{o(1)}
\tag{2}
\]
local conflict size.

No exponent in the Janzer extraction changes.

## 3. Voltage-rainbow bounded cycles

Choose fixed \(k\) with
\[
1/k<\gamma.
\]
The fully-rainbow cycle theorem now gives a physical \(C_{2k}\) on which,
in addition to the existing A05 colors,
\[
\boxed{
\rho_{\rm B04}(e_1),\ldots,\rho_{\rm B04}(e_{2k})
\text{ are pairwise distinct as exact rationals.}
}
\tag{3}
\]

Repeating the extraction after deleting each bounded cycle again produces
\[
n^{1+\gamma-o(1)}
\]
edge-disjoint cycles while preserving global canonical-full-label
injectivity.

Every packed cycle can therefore be assumed voltage-rainbow.

## 4. Voltage-rainbow polynomial-arm theta

Use the quantitative A05 theta theorem with the enlarged conflict palette.
For fixed
\[
0<\chi<\frac{\gamma-1/k}{2},
\]
we obtain a common-boundary
\[
\theta_{k,L},
\qquad
L=n^{\chi-o(1)},
\]
such that, across **all \(kL\) theta edges**,
\[
\boxed{
e\ne f
\Longrightarrow
\rho_{\rm B04}(e)\ne\rho_{\rm B04}(f).
}
\tag{4}
\]

All previous properties survive simultaneously:

- root privacy outside the two intended boundary roots;
- same exact \((p,t,T,\eta)\);
- global edge injectivity in canonical full label \((a,U,V)\);
- global rainbow \(h,\Omega\) and the existing A05 palette;
- after arm thinning, distinct nonzero C02 boundary codes
  \[
  \mathfrak B=(\Delta\Psi,\Delta\Sigma,\Delta\Tau).
  \]

Thus exact edge voltage is now another genuine globally rainbow physical
coordinate on the current theta.

## 5. Consequence for the equal-arm-voltage obstruction

Suppose the theta arms nevertheless have one common **path** voltage
\[
\mathcal V(\mathcal P_i)=V_*.
\]
C01 checkpoint 14 gives a graph potential
\[
\rho_{\rm B04}(D\to C)
=
F(C)-F(D).
\]

Equation (4) says:
\[
\boxed{
F(C_e)-F(D_e)
\text{ is different for every theta edge }e.
}
\tag{5}
\]

Hence no single arm of length \(k\ge2\) can lie on a two-level alternating
potential pattern. Such an arm would have one common native left-to-right
potential difference on all of its edges, contradicting (4).

In particular, on every theta arm there exists an internal position where
the two same-side neighboring potential values differ. Equivalently, every
arm contains a coordinate on which the long Jacobi trace sees the
non-power shifted ratio
\[
R(X-a)/R(X-b),
\qquad a\ne b.
\tag{6}
\]

So the complete-field Jacobi nondegeneracy is now present **arm by arm**,
not merely after pairing two favorable arms.

## 6. What remains

A voltage-rainbow sparse physical set can still choose its distinct
potential differences adversarially with respect to a multiplicative
character. Distinctness by itself is not cancellation.

Therefore (4) does not close the incomplete character sum.

It does remove two remaining structural excuses for failure:

1. repeated exact edge-voltage classes;
2. two-level alternating arms.

The only live issue is the distribution of a genuinely distinct,
root-generated voltage set inside the non-power Jacobi kernel.

## 7. Successor

On the voltage-rainbow, full-label-rainbow, boundary-code-injective theta,
choose for every arm one canonical internal nondegenerate coordinate
(position chosen deterministically, e.g. the first position where the
same-side potential values differ).

The next target is a rooted physical fibre/energy theorem for the resulting
one-variable voltage coordinate, retaining the local C02 turn code. A
sufficient statement is:

> fixed neighboring physical turn data plus one Jacobi coordinate value has
> \(M^{o(1)}\) arm fibre, and its collision energy over the theta is
> \(L^{1+o(1)}\), not \(L^2\).

Such a theorem would permit the complete shifted-ratio character bound to
survive restriction to the actual physical support.

No global STATUS.md or HANDOFF.md edit is made.
