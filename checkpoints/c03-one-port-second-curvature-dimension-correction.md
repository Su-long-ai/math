# C03 checkpoint 122 — one-port second-order flatness is still not curve-scale; companion synchronization is dimensionally minimal

**Branch:** research/c03-normalization-audit  
**Issue:** #24  
**Status:** PROVED dimension correction for checkpoint 121 and integration of C04 checkpoint 91 / C01 complementary two-port rank. Scalar eighth remains OPEN at same-pair companion synchronization or an equivalent two-scalar companion code.

C03 checkpoint 121 extracts a near-linear family of four-record exact-lift parallelograms
\[
R_{00},R_{10},R_{01},R_{11}
\]
with two fixed nonzero canonical lift directions \(d,\delta\), exact integer score curvature zero, and full one-port second label curvature zero:
\[
\partial_\delta\partial_dF_f=1.
\]

That is a genuine new physical rigidity statement.

However it is **not by itself curve-scale in characteristic zero**.

The correct ambient dimension ledger is:

1. one exact-\(h\) outer record has dimension \(3\);
2. four records have dimension \(12\);
3. fixing the two exact score translations \(U_d,U_\delta\) in a literal parallelogram imposes three independent exact upper-score equations;
4. hence the fixed score-parallelogram variety has generic dimension
   \[
   \boxed{9};
   \]
5. one complete one-port second-curvature condition contributes only two scalar equations;
6. therefore every nonempty irreducible fibre may still have dimension at least
   \[
   \boxed{7}.
   \]

So:
\[
\boxed{
\text{fixed }d,\delta
+\Delta_d\Delta_\delta S=0
+\partial_\delta\partial_dF_f=1
\not\Longrightarrow
\text{curve}.
}
\tag{1}
\]

This is the four-record analogue of C04 checkpoint 91, which proves that a
two-record fixed-lift one-port autocorrelation remains three-dimensional.

By contrast, C01's new complementary two-port outer-pair rank theorem proves
the exact minimal local state:

for **the same two outer records** \(R,R'\),
\[
h(R),h(R'),T
\]
plus both complementary physical relative one-port labels give generic rank
\(7\) in the eight outer-root variables, hence a generic **one-dimensional**
bounded-degree fibre.

Adding the absolute upper score \(S(R)\) raises the rank to \(8\), giving a
zero-dimensional bounded-degree fibre.

Therefore the P0 local bridge is now exact:

\[
\boxed{
\text{same outer-record pair}
+
\text{fixed exact translation}
+
\text{both companion relative labels}
\Longrightarrow
\text{generic exact curve}.
}
\tag{2}
\]

The missing work is not another one-port resultant.  It is to synchronize
the two C02 companion autocorrelations onto the same record pair, or attach an
equivalent two-scalar companion code to one rich one-port matching at
subpower cost.

---

## 1. One exact-level record

After a fixed role choice write
\[
R=(a,b;c,d)
\]
with
\[
P(a)+P(b)-P(c)-P(d)=h.
\tag{3}
\]

For nonzero fixed \(h\), the live characteristic-zero record variety
\[
V_h
\]
is a hypersurface in four variables, so
\[
\boxed{\dim V_h=3.}
\tag{4}
\]

The synchronized strip is a sparse arithmetic subset of \(V_h(\mathbf Z)\);
its sparsity does not alter the ambient algebraic dimension.

---

## 2. Four-record exact-score parallelogram

Take
\[
R_{00},R_{10},R_{01},R_{11}\in V_h.
\]

Let their exact upper pair scores be
\[
S_{ij}.
\]

Fix two literal nonzero score translations
\[
U_d,\qquad U_\delta
\]
and impose
\[
S_{10}-S_{00}=U_d,
\tag{5}
\]
\[
S_{01}-S_{00}=U_\delta,
\tag{6}
\]
\[
S_{11}-S_{01}=U_d.
\tag{7}
\]

Then automatically
\[
S_{11}-S_{10}=U_\delta
\]
and
\[
S_{11}-S_{10}-S_{01}+S_{00}=0.
\]

The product
\[
V_h^4
\]
has dimension \(12\).

Equations (5)--(7) are three genuine nonconstant characteristic-zero
equations on the live score-varying locus.

Thus the fixed-score-parallelogram variety has generic dimension
\[
\boxed{12-3=9.}
\tag{8}
\]

The additional CRT residue components of the canonical directions
\[
d=(\Delta\rho_d,\Delta L_d),\qquad
\delta=(\Delta\rho_\delta,\Delta L_\delta)
\]
are arithmetic congruence/lift provenance.  Once the exact translations
\(U_d,U_\delta\) are fixed, they are not additional characteristic-zero
polynomial equations.

---

## 3. One-port second curvature gives only two scalar equations

Fix one physical center \(f\).

On the selected port write
\[
F_f(R)=(\zeta_f(R),\nu_f(R))
\in
\mathbf G_a\times\mathbf G_m.
\]

Checkpoint 121 imposes
\[
F_f(R_{11})F_f(R_{01})^{-1}
=
F_f(R_{10})F_f(R_{00})^{-1}.
\tag{9}
\]

In coordinates this is exactly
\[
\zeta_{11}-\zeta_{01}-\zeta_{10}+\zeta_{00}=0
\tag{10}
\]
and
\[
\nu_{11}\nu_{00}
=
\nu_{01}\nu_{10}.
\tag{11}
\]

These are two scalar rational equations.

Therefore the fibre-dimension theorem gives
\[
\boxed{
\dim \ge 9-2=7
}
\tag{12}
\]
for every nonempty irreducible component, before any extra physical
companion information is used.

So a bounded-degree curve cannot be obtained from checkpoint 121's equations
alone.

---

## 4. Even both one-port second curvatures would still not be curve-scale

Suppose, hypothetically, the complementary port were also flat on the same
four-record parallelogram.

That would contribute only two further scalar equations, giving the lower
bound
\[
9-4=5.
\]

Thus on a four-record configuration, simply adding more label curvatures is
not dimensionally efficient enough.

This is why the correct local object is the **two-record pair**, not the
four-record square, when invoking the terminal exact-curve payment.

The four-record flatness remains useful as an inverse/combinatorial source
of structure, but not as the final carrier by equation count alone.

---

## 5. Two-record companion-complete state is exactly curve-scale

Now take only two exact-level records
\[
R,R'\in V_h
\]
and fix the literal upper-score translation
\[
T=S(R')-S(R).
\]

C04 checkpoint 91 gives
\[
\dim X_{h,T}=5.
\tag{13}
\]

A single one-port relative label gives two scalar coordinates, so the fibre
can remain three-dimensional.

C01's complementary two-port theorem instead retains both complementary
target chords of the same two records.

It defines the seven-output map
\[
\Phi(R,R')
=
\left(
h(R),h(R'),T,
\Delta\zeta_1,\Theta_1,
\Delta\zeta_2,\Theta_2
\right)
\]
and proves
\[
\boxed{\operatorname{rank}d\Phi=7}
\tag{14}
\]
generically for every fixed rational depressed cubic.

After fixing
\[
h(R)=h(R')=h,
\]
\(T\), and the four label scalars, the generic fibre is therefore
\[
\boxed{\dim=1.}
\tag{15}
\]

This is a bounded-degree characteristic-zero curve.

Adding
\[
S(R)
\]
gives the rank-eight augmented map and
\[
\boxed{\dim=0.}
\tag{16}
\]

So the one missing local absolute coordinate is exactly the absolute upper
score, in agreement with the independent center-pair rank theorems.

---

## 6. Consequence for C02's simultaneous same-center autocorrelations

C02 currently produces, for the same center \(f\),

- one rich left matching at fixed nonzero lift difference \(d_L\) and fixed
  relative label \(b\);
- one rich right matching at fixed nonzero lift difference \(d_R\) and fixed
  inverse relative label \(b^{-1}\).

But the two matchings may use different pairs of strip records.

The dimension ledger now proves that this mismatch is the exact missing
bridge.

If one can retain
\[
K^{1/2+\eta}
\]
pairs
\[
(R,R')
\]
which simultaneously satisfy the left and complementary-right fixed
relative labels for the **same** record pair and one fixed exact
translation, then C01 theorem (15) puts those pairs on a bounded-degree exact
curve.

The integrated cross-prime rich-carrier theorem then pays that branch.

No new local Jacobian is needed.

---

## 7. Checkpoint 121 remains useful, but with a corrected role

Checkpoint 121 should now be interpreted as an inverse which exposes genuine
second-order flatness of the physical cubic label on exact score
parallelograms.

It may help produce companion synchronization by one of:

1. forcing many edges of one direction to reuse the same companion
   translation;
2. producing a two-record subfamily on which both port derivatives are
   controlled;
3. forcing an exact absolute-score concentration.

But it should **not** be fed directly into the terminal curve theorem.

This correction prevents a dimensionally invalid carrier claim.

---

## 8. Minimal viable successor

The highest-value local theorem is now:

> **Companion synchronization.**  
> From the simultaneous C02 left/right same-center autocorrelation, extract a
> power-rich subfamily of the same ordered outer-record pairs on which both
> complementary relative labels are fixed.

Equivalent acceptable substitutes are:

- retain two additional exact scalar codes seeing the unused companion roots
  on one rich one-port matching;
- fix the absolute upper score on a power-rich one-port submatching;
- show the failure of synchronization itself forces a different already-paid
  exact carrier.

Once companion synchronization is available, the local algebra is already
done by C01.

---

## 9. Verdict

**CORRECTION:** one-port two-direction flatness is a seven-dimensional
ambient fibre, not a curve-scale object.

**PROVED MINIMAL LOCAL STATE:** two records + fixed exact translation + both
complementary physical relative labels are generically one-dimensional.

**NEXT:** companion synchronization / equivalent two-scalar companion code,
not another one-port resultant.
