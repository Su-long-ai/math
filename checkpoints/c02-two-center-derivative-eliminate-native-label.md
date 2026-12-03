# C02 checkpoint — two-center derivative synchronization eliminates the native label parameter and yields two literal q-divisibility polynomials

**Issue:** #23
**Branch:** research/c02-projected-fiber-energy
**Status:** PROVED mixed exact/native lift of the two-center cross-label cocycle. Scalar eighth remains OPEN on the exact double-carrier branch and the nonzero q-divisibility branches.

Use the C01 two-center synchronized exact score parallelogram
\[
R,\quad R+U,\quad R+V,\quad R+U+V
\]
with distinct physical centers
\[
e_0\ne f
\]
and the same genuine one-port derivative value
\[
b\in G_q
\]
on the two horizontal edges:
\[
\partial_UF_{e_0}(R)=b,
\]
\[
\partial_UF_f(R+V)=b.
\]

Write
\[
F_e(X)
=
\bigl(
\zeta_e(X),\nu_e(X)
\bigr)
\in
\mathbf F_q\times\mathbf F_q^\times.
\]

Eliminating b gives the exact native cocycle identities
\[
\boxed{
\zeta_{e_0}(R+U)-\zeta_{e_0}(R)
=
\zeta_f(R+U+V)-\zeta_f(R+V)
}
\tag{1}
\]
and
\[
\boxed{
\frac{\nu_{e_0}(R+U)}
{\nu_{e_0}(R)}
=
\frac{\nu_f(R+U+V)}
{\nu_f(R+V)}.
}
\tag{2}
\]

Every physical B04/B09 coordinate is a fixed bounded-degree rational function of the literal integer roots.

After the integrated live q-unit cleanup, all denominators in (1)--(2) are nonzero modulo q.

Therefore there exist two explicit bounded-degree literal integer polynomials
\[
\boxed{
H_{\rm add}(\Omega),
\qquad
H_{\rm mult}(\Omega),
}
\tag{3}
\]
where \(\Omega\) denotes the full literal four-record / two-center configuration, such that
\[
\boxed{
q\mid H_{\rm add}(\Omega),
\qquad
q\mid H_{\rm mult}(\Omega).
}
\tag{4}
\]

No q-native derivative value b appears in these polynomials.

Each polynomial has fixed degree and polynomial height
\[
|H_{\rm add}|+|H_{\rm mult}|
\le
M^{O_P(1)}.
\]

Thus each synchronized configuration falls into one of four exact/native sectors:

1. both exact:
   \[
   H_{\rm add}=H_{\rm mult}=0;
   \]
2. additive exact, multiplicative native-only:
   \[
   H_{\rm add}=0,\quad
   0\ne H_{\rm mult}\equiv0\pmod q;
   \]
3. multiplicative exact, additive native-only:
   \[
   H_{\rm mult}=0,\quad
   0\ne H_{\rm add}\equiv0\pmod q;
   \]
4. both native-only:
   \[
   0\ne H_{\rm add},H_{\rm mult},
   \qquad
   q\mid H_{\rm add},H_{\rm mult}.
   \]

This is the correct way to remove the q-dependent label b before attempting characteristic-zero geometry.

---

## 1. Additive polynomial

For every fixed physical port role, write the additive voltage as a reduced rational function
\[
\zeta_e(X)
=
\frac{N^\zeta_e(X)}
{D^\zeta_e(X)},
\]
where the numerator and denominator are integer polynomials in the literal roots after the fixed affine normalization.

All degrees are bounded by an absolute constant depending only on the cubic and role dictionary.

Equation (1) is
\[
\frac{N^\zeta_{e_0}(R+U)}
{D^\zeta_{e_0}(R+U)}
-
\frac{N^\zeta_{e_0}(R)}
{D^\zeta_{e_0}(R)}
-
\frac{N^\zeta_f(R+U+V)}
{D^\zeta_f(R+U+V)}
+
\frac{N^\zeta_f(R+V)}
{D^\zeta_f(R+V)}
\equiv0\pmod q.
\]

Multiply the four denominators.

Define the resulting integer numerator as
\[
H_{\rm add}.
\]

Since every denominator is a q-unit on the retained chart,
\[
\boxed{
(1)
\Longleftrightarrow
q\mid H_{\rm add}.
}
\tag{5}
\]

No information is lost.

---

## 2. Multiplicative polynomial

Similarly write
\[
\nu_e(X)
=
\frac{N^\nu_e(X)}
{D^\nu_e(X)}
\]
in reduced integer-polynomial form.

Equation (2) is equivalent to
\[
\nu_{e_0}(R+U)\nu_f(R+V)
=
\nu_{e_0}(R)\nu_f(R+U+V)
\quad(\bmod q).
\]

Clear the four q-unit denominators.

Define the resulting literal integer numerator as
\[
H_{\rm mult}.
\]

Then
\[
\boxed{
(2)
\Longleftrightarrow
q\mid H_{\rm mult}.
}
\tag{6}
\]

Again the q-native character/label value b has disappeared.

---

## 3. Characteristic-zero double carrier

The sector
\[
H_{\rm add}=H_{\rm mult}=0
\]
is a genuine pair of bounded-degree characteristic-zero algebraic relations on the four-record exact score parallelogram.

This is stronger than either one-port derivative equation separately because the q-dependent derivative value has been eliminated.

It is also stronger than the single cross-center cocycle statement:
both additive and multiplicative components lift exactly.

Any rank/carrier analysis of this sector may therefore be done entirely over characteristic zero.

No modular-to-exact promotion remains inside this sector.

---

## 4. Native-only sectors

If one of the H-polynomials is nonzero but divisible by q, the fixed-configuration prime multiplicity is divisor-bounded:
\[
\#\{q\asymp n:q\mid H(\Omega)\}
=
M^{o(1)}.
\]

As in c02-projective-qdiv-cross-prime-ledger.md, this does not by itself give a global saving, because the physical configuration \(\Omega\) may vary with q.

The correct missing bridge is again:

- q-independent configuration reuse;
- a small q-independent ambient family;
- or a bounded-degree full-record exact carrier.

This checkpoint does not overclaim a cross-prime saving.

---

## 5. Interaction with the eight-divisor exact chart

The synchronized square already carries eight exact divisor coordinates
\[
(\sigma_r,\tau_r),
\qquad
r\in\{0,U,V,U+V\},
\]
with outside-mask pairwise prime separation.

The polynomials
\[
H_{\rm add},H_{\rm mult}
\]
are bounded-degree functions of the same literal roots.

Therefore the exact double-carrier branch can be pulled back to the eight-divisor chart without introducing any q-native parameter.

This is the appropriate setting for resultant/elimination:

\[
\boxed{
\text{exact score parallelogram}
+
H_{\rm add}=0
+
H_{\rm mult}=0.
}
\tag{7}
\]

The highest-value exact question is whether (7) has only curve-scale physical components outside the already-paid reflection/repeated-root loci.

---

## 6. Relation to actual CP20 operator support

The four-record configuration here is an arithmetic synchronization object.

Equations (3)--(7) do not assert that any same-record companion is the actual right leaf of the CP20 trilinear walk.

Thus the CP95/CP100 operator-arity correction is fully respected.

If a later operator saving is desired, the exact/native carrier produced here must still be synchronized with actual left/right leaves separately.

---

## 7. Updated two-center P0

After eliminating the native derivative value b, the two-center heavy branch is reduced to:

### Exact double carrier
\[
H_{\rm add}=H_{\rm mult}=0.
\]
Do characteristic-zero rank/carrier elimination.

### Mixed exact/native
One H is zero exactly and the other is nonzero q-divisible.
Use the exact carrier to seek cross-prime reuse of the remaining divisibility condition.

### Double native-only
Both H are nonzero q-divisible.
Need a genuine q-independent reuse/ambient theorem.

This is the strongest type-correct exact/native split currently available from the two-center derivative synchronization.

No global status or handoff file is edited.
