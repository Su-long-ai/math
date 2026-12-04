# Root-scale is the optimal Ceva measuring-prime scale

**Branch:** \`research/c4-three-switch-star-kernel-20261204\`  
**Date:** 2026-12-04  
**Status:** PROVED scale guardrail. Raising the tangent-Ceva measuring prime
from \(p\asymp n\) to \(p\asymp M\) cannot supply the missing power.  The
principal and centered \(PGL_2\) contributions move in opposite directions,
and root scale is the optimal admissible balance.

This addresses a natural apparent shortcut after the exact
\(PGL_2(\mathbf F_p)\) Ceva spectrum was proved.

The label adjacency on ordered distinct triples has

\[
\deg \mathcal A_{\rm Ceva}=p^2,
\]

principal density

\[
\delta_p={p\over p^2-1}\asymp p^{-1},
\tag{1}
\]

and unnormalized centered singular norm

\[
\boxed{
\|\mathcal A_{\rm Ceva}^{\circ,\mathrm{unnorm}}\|
\le p.
}
\tag{2}
\]

It is tempting to observe that the **normalized** centered norm is
\(p^{-1}\), and then choose a much larger split prime.

That is not a lawful gain in the physical score--Ceva count, because the
physical analysis/synthesis maps do not carry the missing degree
normalization \(p^{-2}\).

---

## 1. Principal term improves with \(p\)

The role-separated exact score-gradient family has at most

\[
M^{o(1)}n^6
\]

states before imposing Ceva: choose the three star ordered root pairs
freely and complete each nonzero exact companion score at divisor cost.

The principal \(PGL_2\) contribution is therefore

\[
\boxed{
N_{\rm prin}(p)
\ll
M^{o(1)}{n^6\over p}.
}
\tag{3}
\]

Thus the principal term reaches fifth scale precisely once

\[
p\gtrsim n.
\tag{4}
\]

Larger \(p\) continues to improve (3).

---

## 2. The centered raw operator worsens with \(p\)

The exact six-frequency score--Ceva factorization has the centered term

\[
\langle F_{\alpha,\beta},
\mathcal A_{\rm Ceva}^{\circ,\mathrm{unnorm}}
G_{\alpha,\beta}\rangle.
\]

The role-separated physical state spaces have the natural Hilbert scales

\[
\|F_{\alpha,\beta}\|_2\le M^{o(1)}n^3,
\]

\[
\|G_{\alpha,\beta}\|_2\le M^{o(1)}n^2,
\tag{5}
\]

before exploiting the switch/scalar coupling.

Using only the label spectrum (2),

\[
\boxed{
|N_{\rm cent}^{\rm bare}(p)|
\lesssim
M^{o(1)}p\,n^5.
}
\tag{6}
\]

So the unnormalized centered label block gets **larger** with the measuring
prime.

At

\[
p\asymp n,
\]

(6) is the familiar normalization-sharp

\[
M^{o(1)}n^6
\]

bound, exactly one root power above the target.

At

\[
p\asymp M\asymp n^2,
\]

the same bare estimate becomes

\[
M^{o(1)}n^7,
\]

which is worse by another full root power.

---

## 3. Why the normalized \(p^{-1}\) cannot be used by itself

Dividing the label adjacency by its degree gives

\[
\left\|
{1\over p^2}
\mathcal A_{\rm Ceva}^\circ
\right\|
\le p^{-1}.
\tag{7}
\]

But the actual physical count is formed with the **unnormalized**
incidence adjacency.

There is no independent \(p^{-2}\) probability or averaging factor in the
physical analysis/synthesis map which would justify replacing (2) by (7)
while keeping the same physical vectors.

Equivalently, restoring the degree multiplies the normalized gain by
\(p^2\), returning exactly the \(p\) in (2).

The only legitimate way the \(p^{-1}\) normalized contraction becomes
useful is after the physical source has itself been normalized into the
corresponding Markov/conditional state space.  That is precisely the
double-centering / placement problem already isolated in the short branch.

Changing the prime scale does not perform that normalization.

---

## 4. The optimal scale from the two competing ledgers

The two raw \(PGL_2\) terms are

\[
N_{\rm prin}(p)
\lesssim {n^6\over p},
\]

and

\[
N_{\rm cent}^{\rm bare}(p)
\lesssim p\,n^5.
\]

For the principal term to be at most \(n^5\), one needs

\[
p\ge n.
\]

Among all such primes, the centered upper is minimized by taking the
smallest admissible scale:

\[
\boxed{
p\asymp n.
}
\tag{8}
\]

Thus the root-scale choice is not historical convenience.  It is the
optimal scale of the raw principal/centered \(PGL_2\) ledger.

A larger split-prime bank may still be useful for **different** purposes
such as root injection, CRT exactification, or an independent physical
measurement.  It cannot improve the existing tangent-Ceva centered
contraction merely through the \(PGL_2\) eigenvalue.

---

## 5. Consequence for the current cross term

The open scalar-principal × label-centered contribution cannot be closed by

- choosing \(p\gg n\);
- quoting the normalized \(p^{-1}\) label norm without physical
  normalization;
- or trading root-lift multiplicity against a larger field.

The missing saving must come from an actual physical source normalization
or extra arithmetic structure on the same root-scale carrier, for example

1. the canonical triangle scalar principal/centered decomposition;
2. the three true switch weights;
3. the rooted CDW six-root defect gate;
4. a bounded-degree inverse/carrier forced by concentration in the
   low-frequency physical label modes.

This leaves the current root-scale formulation unchanged and removes a
false large-prime escape.

**Main scalar eighth remains OPEN.**
