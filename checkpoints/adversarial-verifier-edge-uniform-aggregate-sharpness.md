# Adversarial verifier — aggregate edge-uniform inequalities admit a sharp \(p^{-3}\) extremizer

**Status:** exact abstract countermodel to closure from the currently available aggregate inequalities alone. This is not a counterexample to the arithmetic theorem.

Continue from the normalization audit on this branch.

The strongest current edge-uniform ledger contains several true statements:

\[
\frac{K_t}{P}\lesssim p^{-1},
\qquad p=n^{2+o(1)},
\tag{1}
\]
a synthesized walk-label collision estimate
\[
C_{\rm syn}\lesssim K_tP,
\tag{2}
\]
the positive common-boundary bound
\[
\Theta\lesssim pK_t^2,
\tag{3}
\]
and the fixed joint-cell cap
\[
\max_{H,\nu}M_{H,\nu}\lesssim K_t^2.
\tag{4}
\]

The previous audit showed that the two natural global insertions are
\[
\mathcal E\le \Theta C_{\rm syn}
\tag{5}
\]
and
\[
\mathcal E\le
\left(\max_{H,\nu}M_{H,\nu}\right)\Theta.
\tag{6}
\]

A possible hope is that (1)--(4), used simultaneously rather than one at a time, force an additional \(p^{-1}\). They do not.

---

## 1. Exact finite model

Fix a prime-sized cyclic label group \(G=\mathbf Z/p\mathbf Z\). Use \(p\) ordered boundaries
\[
\beta\in\mathbf Z/p\mathbf Z.
\]

On every boundary put the same uniform walk measure
\[
\mu_\beta(z)=p^{-2},
\qquad z\in G.
\tag{7}
\]

Suppress the multiplicative label by fixing it to one value. Set the abstract edge-energy scale
\[
K=p^{-1}.
\tag{8}
\]

Then each boundary has mass
\[
P_\beta=\sum_z\mu_\beta(z)=p^{-1},
\]
and therefore
\[
\boxed{P=1.}
\tag{9}
\]

The synthesized absolute-label collision is
\[
C_{\rm syn}
=
\sum_{\beta,z}\mu_\beta(z)^2
=
p\cdot p\cdot p^{-4}
=
\boxed{p^{-2}}.
\tag{10}
\]
In particular this is **stronger** than the required estimate
\[
C_{\rm syn}\le KP=p^{-1}.
\tag{11}
\]

The common-boundary mass is
\[
\Theta
=
\sum_\beta P_\beta^2
=
p\cdot p^{-2}
=
\boxed{p^{-1}}.
\tag{12}
\]
This exactly saturates the positive scale
\[
\Theta=pK^2.
\tag{13}
\]

---

## 2. Relative cells saturate the fixed-cell cap

For each boundary,
\[
\rho_\beta(h)
=
\sum_z\mu_\beta(z)\mu_\beta(z-h)
=
p\cdot p^{-4}
=
p^{-3}
\]
for every \(h\in G\).

After summing boundaries,
\[
M_h
=
\sum_\beta\rho_\beta(h)
=
p\cdot p^{-3}
=
\boxed{p^{-2}}.
\tag{14}
\]

Thus every occupied relative cell exactly saturates
\[
\boxed{
\max_hM_h=p^{-2}=K^2.
}
\tag{15}
\]

There are \(p\) occupied relative cells, so the full collision is
\[
\boxed{
\mathcal E
=
\sum_hM_h^2
=
p\cdot p^{-4}
=
p^{-3}.
}
\tag{16}
\]

Both global inequalities are sharp:
\[
\Theta C_{\rm syn}
=
p^{-1}p^{-2}
=
p^{-3},
\tag{17}
\]
and
\[
K^2\Theta
=
p^{-2}p^{-1}
=
p^{-3}.
\tag{18}
\]

So even unusually strong absolute-label delocalization does not force the missing final power.

---

## 3. Compare with the scalar terminal

At the critical scaling
\[
P\asymp D_t^2/n^2,
\qquad
p\asymp n^2,
\]
normalize \(P=1\). Then
\[
D_t^2\asymp n^2.
\]

The true C08 lower/target scale is
\[
\frac{D_t^8}{n^{16}}
\asymp
\frac{n^8}{n^{16}}
=
n^{-8}
=
\boxed{p^{-4}}.
\tag{19}
\]

The abstract model obeying all aggregate inequalities above has
\[
\mathcal E=p^{-3},
\]
one full factor \(p\) too large.

Therefore:

> **No algebraic combination of (1)--(4) alone can prove the missing \(p^{-1}\).**

Any successful edge-uniform closure must use information not encoded in those scalar norms.

---

## 4. What extra information would actually defeat the model?

The model has two deliberate symmetries:

1. every boundary carries the same absolute-label distribution;
2. every relative label has the same mass after boundary synthesis.

Thus a useful new theorem must break at least one of these coherences **while retaining the fixed-cell cap**.

Examples of genuinely stronger statements are:

### Boundary/label transversality

A bound on the operator
\[
\beta\mapsto \rho_\beta(H,\nu)
\]
which says that near-saturation of one fixed joint cell cannot occur coherently on \(p\) independent boundaries.

A Hilbert--Schmidt bound already used in \(\Theta\) is not enough; the new statement must see the relative label and boundary simultaneously.

### Fixed-cell spectral fourth moment

Instead of separately knowing
\[
M_{H,\nu}\le K^2
\]
and a Fourier \(L^2\) theorem for the underlying walks, prove an averaged estimate of the form
\[
\sum_{H,\nu}M_{H,\nu}^2
\ll p^{-1+o(1)}K^2\Theta.
\tag{20}
\]

This is exactly the missing terminal strength and cannot follow from the two factors separately, by the model above.

### Arithmetic incompatibility of saturating cells

Show that a configuration saturating the fixed-cell \(K^2\) fibre necessarily lands in one of the already-paid exact carriers, or forces the edge-concentrated branch. This would be a stability/inverse theorem rather than another application of Plancherel.

---

## 5. Verifier consequence

The edge-uniform route has now passed a stronger adversarial test:

- C02 center synthesis is not the issue;
- C07 Young is not the issue;
- the common-boundary sum can be handled correctly;
- the fixed-cell cap is real;
- nevertheless their **aggregate conjunction is insufficient**.

The remaining \(p^{-1}\) must be a new joint theorem at the boundary × relative-label × fixed-cell level, or an arithmetic inverse excluding the extremal geometry.

The companion edge-concentrated and multi-prime raw-supplier routes remain unaffected.

No scalar-eighth closure is claimed.
