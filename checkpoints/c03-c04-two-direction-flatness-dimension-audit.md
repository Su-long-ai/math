# C03 checkpoint 131 — C04 joint-BSG two-direction flatness is not yet a terminal curve

**Branch:** research/c03-normalization-audit  
**Issue:** #24  
**Status:** PROVED characteristic-zero dimension correction for C04 checkpoint 102. Scalar eighth remains OPEN.

C04 checkpoint 102 is a strong and correct inverse statement:

- one fixed center \(e\);
- two fixed nonzero canonical lift directions \(d,t\);
- \(K^{1-o(1)}\) genuine root-private physical bases;
- exact no-wrap lift parallelograms;
- exact one-port label flatness
  \[
  \partial_t\partial_d\ell_e=1.
  \]

However its proposed “nonzero second-difference numerator \(\Rightarrow\) terminal exact carrier” shortcut is not dimensionally sufficient by itself.

The canonical lift coordinates
\[
(\rho,L)
\]
carry arithmetic congruence/lift provenance.  Once the literal exact score translations
\[
U_d=\Delta\rho_d+Q\Delta L_d,
\qquad
U_t=\Delta\rho_t+Q\Delta L_t
\]
are fixed, the separate values of \(\Delta\rho,\Delta L\) are **not additional characteristic-zero polynomial equations** on the root variables. They are residue/quotient restrictions on the integer points.

Therefore the characteristic-zero ambient dimension is the same ledger as C03 checkpoint 122:

1. one exact-\(h\) record has dimension \(3\);
2. four records have dimension \(12\);
3. fixing the exact score parallelogram with two translations imposes three independent scalar equations;
4. the resulting four-record variety has generic dimension
   \[
   12-3=9;
   \]
5. the full one-port second-curvature identity contributes two scalar rational equations;
6. every nonempty component may still have dimension at least
   \[
   \boxed{7}.
   \]

Hence
\[
\boxed{
d,t\text{ fixed in canonical lift coordinates}
+
\partial_t\partial_d\ell_e=1
\not\Longrightarrow
\text{curve-scale characteristic-zero carrier}.
}
\]

A cleared second-difference numerator being nonzero merely proves that the flat locus is a proper codimension-\(\le2\) subvariety of this high-dimensional four-record space.  It does not reduce it to dimension one.

The correct use of C04 checkpoint 102 is therefore as an **arithmetic inverse / structured integer family**, not as a terminal curve by equation count alone.

The minimal already-proved curve-scale local state remains:

\[
\boxed{
\text{same two outer records}
+
\text{fixed exact translation}
+
\text{both complementary relative physical labels}.
}
\]

C01 proves generic rank four for that same-pair two-port derivative map, giving a one-dimensional bounded-degree fibre.

Thus the highest-value successor for checkpoint 102 is still one of:

- synchronize a complementary port label on the same record pair;
- fix the absolute score on a power-rich subfamily;
- use a second-prime/characteristic-zero theorem which turns the canonical residue/lift restrictions into a genuine extra algebraic constraint;
- or classify a physical integer counterfamily on the seven-dimensional flat locus.

---

## 1. Why fixed canonical lift direction is not two characteristic-zero equations

Write the canonical score lift as
\[
S=\rho+QL,
\qquad
0\le\rho<Q.
\]

For one translated pair,
\[
S'-S
=
\Delta\rho+Q\Delta L.
\]

Fixing
\[
(\Delta\rho,\Delta L)
\]
certainly restricts the integer solutions more than fixing only
\[
U=S'-S.
\]

But over the characteristic-zero root variety the map
\[
S\mapsto \rho=S\bmod Q
\]
is not an algebraic coordinate.

The condition
\[
S'-S\equiv \Delta\rho\pmod Q
\]
is a congruence condition, and
\[
\Delta L=(U-\Delta\rho)/Q
\]
is then bookkeeping.

So it may improve an arithmetic integer-point count, but it cannot simply be subtracted from the algebraic dimension of the root variety.

This distinction is exactly why “no-wrap lift” is valuable but not automatically a new characteristic-zero hypersurface.

---

## 2. Four-record dimension ledger

Let
\[
R_{00},R_{10},R_{01},R_{11}\in V_h,
\]
where
\[
\dim V_h=3.
\]

Fix literal exact translations
\[
U_d,\qquad U_t.
\]

The score pattern is
\[
S_{10}=S_{00}+U_d,
\]
\[
S_{01}=S_{00}+U_t,
\]
\[
S_{11}=S_{00}+U_d+U_t.
\]

These are three independent scalar equations on
\[
V_h^4,
\]
so
\[
\dim=12-3=9.
\]

Now impose
\[
\ell_e(R_{10})\ell_e(R_{00})^{-1}
=
\ell_e(R_{11})\ell_e(R_{01})^{-1}.
\]

Since
\[
G_q=\mathbf F_q^+\times\mathbf F_q^\times,
\]
this is two scalar rational equations.

Therefore
\[
\dim\ge7
\]
on any nonempty component by the fibre-dimension theorem.

No generic Jacobian computation can turn two equations into six missing codimensions.

---

## 3. What a nonzero curvature numerator does prove

Let
\[
\mathcal K_{e,d,t}
\]
be a cleared numerator system for the two scalar second-curvature equations.

If it is not identically zero, then the flat family is a proper bounded-degree subvariety of the score-parallelogram variety.

That is useful:

- it rules out total algebraic flatness;
- it gives a bounded-degree condition for exact-carrier or incidence arguments;
- it may combine with congruence/lift restrictions at two primes.

But by itself it is not the one-dimensional carrier required by the terminal cross-prime payment.

So the correct target is not merely
\[
\mathcal K\not\equiv0.
\]

It is a **dimension-lowering arithmetic theorem** which uses the synchronized CRT integer structure in addition to \(\mathcal K=0\).

---

## 4. Relation to C03 checkpoint 121

Checkpoint 121 independently extracted the same structural object from the derivative grid.

Checkpoint 122 already corrected its role:
one-port two-direction flatness is high-dimensional and companion synchronization is the minimal local curve bridge.

C04 checkpoint 102 strengthens the *combinatorial production* of this object:

- the parallelograms come from one joint BSG carrier;
- the exact lift directions are simultaneous with the physical label;
- there are \(K^{3-o(1)}\) total configurations and one fixed direction pair with \(K^{1-o(1)}\) bases.

These improvements are fully retained.

The only correction is to the final characteristic-zero carrier claim.

---

## 5. Exact successor split

### Arithmetic route

Use the fixed canonical directions
\[
d=(\Delta\rho_d,\Delta L_d),
\qquad
t=(\Delta\rho_t,\Delta L_t)
\]
at both native primes and prove that the integer points on the seven-dimensional flat locus lie on finitely many bounded-degree exact carriers.

### Companion route

Show that a power-rich subfamily also fixes the complementary physical derivative on one of the two record edges.  Then C01's CP94 rank-four theorem gives a pair curve immediately.

### Absolute-score route

Fix
\[
S(R_{00})
\]
on a power-rich subfamily.  Together with the exact translations, all four record scores are fixed, reducing the physical fibres to \(M^{o(1)}\) per score state.

### Countermodel

Construct a synchronized exact-\(h\) integer family realizing the two-direction one-port flatness on a genuinely high-dimensional carrier.  That would prove the flat route sharp.

---

## 6. Verdict

**PROVED CORRECTION:** C04 checkpoint 102's two-direction flatness is a high-dimensional arithmetic inverse, not yet a terminal exact curve.

**DURABLE GAIN:** the same fixed two canonical directions and one-port second curvature zero occur on \(K^{1-o(1)}\) root-private bases.

**NEXT:** companion synchronization, absolute-score concentration, or genuine two-prime integer-point dimension reduction.
