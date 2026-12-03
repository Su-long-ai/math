# C01 checkpoint — the determinant/phase cycle voltage is graph-closure tautological and does not constrain the m=5 second-voltage sum

**Status: PROVED scope correction for the m=5 path-aggregation successor. Scalar eighth remains OPEN.**

The exact-determinant bridge proves that one edge's second B04 voltage is a bounded transfer of the already-retained exact Type-II determinant.

A natural next idea is to combine this with the cycle relation
\[
\sum_e\varepsilon_e\frac{\Omega_e}{\lambda_e}=0\pmod p
\]
and hope that the determinant relation constrains the path sum
\[
\mathcal V_2(\mathcal P)=\sum_e\varepsilon_e\vartheta_2(e).
\]

This checkpoint records an important scope correction:

> the displayed determinant/phase cycle relation contains no independent cycle arithmetic.  On the original fixed-\((p,t)\) transition it is exactly the ordinary graph-score telescoping identity written in determinant coordinates.

Hence it cannot, by itself, control exact second-voltage cancellation.

The m=5 successor must use more than this modular relation.

---

## 1. Edge identity

On every live original fixed-level A01 transition,
\[
\Omega_e\equiv g_e\lambda_e\pmod p,
\qquad
\lambda_e=a_e-a_e^{-1}\ne0.
\tag{1}
\]

Therefore
\[
\boxed{
\frac{\Omega_e}{\lambda_e}\equiv g_e\pmod p.
}
\tag{2}
\]

No approximation is involved.

---

## 2. Closed-cycle identity

For an oriented physical graph cycle,
\[
\sum_e\varepsilon_e g_e=0\pmod p
\tag{3}
\]
by ordinary graph-score telescoping.

Substituting (2) gives
\[
\boxed{
\sum_e\varepsilon_e\frac{\Omega_e}{\lambda_e}=0\pmod p.
}
\tag{4}
\]

Conversely, on the live phase chart, (4) is just (3) after the edgewise change of variables (2).

Thus (4) is not an additional independent equation imposed on the determinant palette.

It is the same graph closure in a different coordinate system.

---

## 3. Exact determinant information is stronger than the cycle relation, but the relation sees only its residue

The m=5 bridge uses the **exact integer**
\[
\Omega_e=jq'-rq
\]
to recover the second voltage up to a bounded branch.

Equation (4), however, uses only
\[
\Omega_e\bmod p.
\]

The existing reflection fixture already shows that two physical edges may have
\[
\Omega_1\ne\Omega_2
\]
as integers while
\[
\Omega_1\equiv\Omega_2\pmod p,
\]
and may have different second voltages.

So even before path summation, (4) forgets precisely the exact determinant sheet needed to distinguish some \(V_2\) values.

---

## 4. Why no m=5 path bound follows from (4)

The second edge voltage is, on the clean chart,
\[
\vartheta_2(e)
=
\frac{j_er_e(A_e+B_e-C_e-D_e)}
{(j_e-r_e)^3}.
\tag{5}
\]

After fixing source, exact level and first voltage, \(\vartheta_2\) is a bounded transfer of the exact determinant \(\Omega_e\).

But the map
\[
\Omega_e\mapsto\Omega_e/\lambda_e\bmod p
\]
is neither exact-integer injective nor additive in \(\vartheta_2\).

Therefore the constraint
\[
\sum_e\varepsilon_e\Omega_e/\lambda_e=0\pmod p
\]
does not imply a nontrivial equation for
\[
\sum_e\varepsilon_e\vartheta_2(e).
\]

In particular, it cannot supply:
- bounded \(V_2\)-path fibres;
- a new \(p^{-1}\) normalization;
- or cancellation of the return-Sidon \(V_2\) values.

---

## 5. Correct role of the determinant bridge

The exact determinant bridge remains useful as a **deterministic edge colour**:

- fixed edge data plus exact \(\Omega\) give at most two \(V_2\) values;
- fixed edge data plus \(V_2\) recover exact \(\Omega\);
- therefore edge-\(V_2\) introduces no new hidden local multiplicity beyond the existing determinant palette.

What it does **not** provide is an independent path-level conservation law.

So the m=5 path problem is now cleanly separated into:
\[
\boxed{
\text{local edge encoding: paid}
\qquad
\text{global additive path cancellation: still open}.
}
\]

---

## 6. Successor

Do not use the modular determinant/phase cycle identity as a second independent voltage equation.

The next legitimate questions are instead:

1. whether the scalar/full-series trace only needs to exclude exact identity returns, in which case the existing return-Sidon \(V_2\) colour may already be enough deterministically; or
2. whether a quantitative operator bound is required before identity localization, in which case one must prove a weighted collision estimate for the \(V_2\)-coloured arms without assigning a new Fourier projector.

No global STATUS.md or HANDOFF.md edit is made.
