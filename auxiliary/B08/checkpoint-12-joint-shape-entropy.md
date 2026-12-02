# B08 checkpoint 12 — the heavy exact cell has superlinear joint-shape entropy

**Status: proved corollary of the shared two-switch fibre theorem and A05 row lower bound.** This identifies what a superlinear common-selector cell must do beyond repeating one affine branch. It must occupy a superlinear number of distinct joint crossed-ratio shapes across its actual anchors.

The input is §2 of \`notes/support-two-switch-conic.md\`, pinned at
\`792af678b1bfa5c2c870be0521b5771879d0af8f\`.

## 1. Anchor-dependent joint-shape fibre bound

For each actual anchor \(w\), let
\[
\mathcal L_w\subset\mathbb P^1(\mathbb F_p)\times\mathbb P^1(\mathbb F_p)
\]
be any supplied list of joint shapes \((\alpha,\beta)\), allowed to depend arbitrarily on the actual anchor. On the two-unit sector, the shared theorem proves
\[
N(\{\mathcal L_w\})
\ll M^\varepsilon B\left(n+
\sum_{w:\,P'(w)\ne0\bmod p}|\mathcal L_w|\right),
\qquad B=1+M/p.
\tag{1}
\]
For one fixed joint shape and one noncritical anchor, the modular scalar equation is quadratic in the physical radius, hence has at most two radii. Each radius has \(O(B)\) actual lifts, and the exact nonzero integer score has divisor-many completions. The \(O(B)\) critical anchors are paid separately. No global or anchor-independent codebook is assumed.

The two Jacobi quantities \(\Omega/g\) and the signed crossing analogue determine at most four joint shapes on the two-unit sector. Thus replacing \(\mathcal L_w\) by the corresponding list of Jacobi-color pairs changes its size by at most a factor of four.

## 2. Apply the bound to A05's maximal-band cell

In A05's maximal-band alternative, after fixing the exact common \((p,t,T,\eta)\) cell, there are at least
\[
R_{\rm row}\ge n^{1+\gamma-o(1)},\qquad \gamma=\delta_*/4>0,
\]
distinct physical score rows. Choose one actual record from each row; this gives
\[
N_{\rm cell}\ge n^{1+\gamma-o(1)}
\]
records in the same exact cell. Since \(M/p=n^{o(1)}\), the prefactor \(M^\varepsilon B\) in (1) is \(n^{o(1)}\).

Now set \(\mathcal L_w\) equal to the exact set of joint shapes actually realized by this cell at anchor \(w\). Equation (1) gives
\[
\boxed{
\sum_w|\mathcal L_w|
\ge n^{1+\gamma-o(1)}.
}
\tag{2}
\]
There are at most \(n\) actual anchors on each designated side, so the average anchor carries at least
\[
\boxed{|\mathcal L_w|_{\rm avg}\ge n^{\gamma-o(1)}}
\tag{3}
\]
distinct joint shapes. The same lower bound, up to a factor four, holds for distinct pairs of Jacobi colors.

This is a genuine shape-entropy statement: the heavy cell cannot be supported by a subpower number of joint conic directions per anchor. It must use many different \((\alpha,\beta)\) branches at the same exact \((p,t,T,\eta)\).

## 3. Why this separates the known matching and cycle controls

The A08.17 affine family from checkpoint 10 has
\[
\alpha\equiv211,\qquad\beta\equiv12/13\pmod p
\]
for every record. After common \(T,\eta\) selection it gives only \(O(n)\) root-disjoint matching records, so its total anchor-shape incidence is \(O(n)\). It is compatible with (2) only at the linear scale, not in A05's superlinear maximal-band cell.

The C10 from checkpoint 08 is the finite opposite control: ten distinct physical supports lie in one exact selector cell, and all ten \(\alpha\)'s and all ten \(\beta\)'s are distinct. It exhibits a real cycle using variable joint shapes, although ten edges are not an asymptotic family.

A05's superlinear cell must therefore be structurally different from the low-low affine matching: it has superlinear joint-shape incidence and, by the existing Janzer extraction, superlinear edge-disjoint physical cycles. Checkpoint 09 additionally shows those cycles can be chosen with both switch heights at least \(n^{\gamma/3-\theta}\).

## 4. What this does not prove

The lower bound (2) does not by itself show that the joint shapes have height \(\gg\sqrt p\), or even that a positive fraction lie on a particular high-height conic component. There are \(O(p^2)\) possible joint shapes, so \(n^{\gamma}\) per anchor is far below the total available shape space at \(p\asymp n^2\).

The stronger \(\sqrt p/4\) threshold remains open asymptotically. The finite C10 proves compatibility at that threshold, while checkpoint 09 proves a superlinear cycle packing at the weaker polynomial threshold.

### Next active subclaim

Use the full A05 Jacobi palette to constrain the *distribution* of the \(n^{\gamma-o(1)}\) joint shapes per anchor. In particular, determine whether the two Jacobi colors force most of these shapes away from the low-height rational grid, or whether the nonexceptional irreducible conic branch can support a superlinear number of low-height shapes. A valid obstruction must keep the actual anchor \(w\) and physical radius \(r=z-w\); do not replace the conic by an unrestricted rational parametrization in \(r\).

No primary A01–A09 owner log, global STATUS/HANDOFF, or file outside \`auxiliary/B08/\` was changed.
