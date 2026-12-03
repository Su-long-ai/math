# C03 checkpoint 31 — the current scalar chain has one Mellin index, not two independent B09 characters

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED integration obstruction / exact successor identification. Scalar eighth remains OPEN.

C01 has now proved the target-scale averaged fourth trace
\[
\frac1{(p-1)^2}\sum_{\chi,\psi}
\|A_{cd}\chi(\lambda(c,d))\psi(\mu(c,d))\|_{S_4}^4
\ll n^{-2+o(1)}
\]
at the genuine atom scale, provided the two B09 phase coordinates carry **independent** multiplicative-character indices.

This checkpoint audits that hypothesis against the actual A02/A03/B09 scalar chain.

The result is negative:

\[
\boxed{
\text{the currently documented scalar Mellin expansion supplies one character index } \chi,
\text{ not an independent pair }(\chi,\psi).
}
\]

A03's centered-residue inversion has one multiplicative variable
\[
W_\square=-\xi\zeta
\]
and therefore one Fourier/Mellin index \(\chi\). B09's actual Jacobi kernel for the paired phases uses that same-character pattern
\[
\boxed{
\chi(\lambda)\overline{\chi(\mu)}
=
\chi(\lambda/\mu).
}
\]

B09's stronger statement that its partial-unitary/Bessel estimate accepts arbitrary unit-modulus multipliers
\[
\Phi(\lambda)\overline{\Psi(\mu)}
\]
is an operator robustness theorem. It does **not** create a second Plancherel index in the physical scalar expansion.

Therefore C01's two-independent-character theorem is not yet directly integrable into the current scalar lower-bound chain.

The correct next analytic object is the **single-character ratio phase**
\[
\boxed{
\nu=\lambda/\mu.
}
\]

Its fourth-trace character average imposes the diagonal holonomy condition
\[
\boxed{
H_\nu=1
\iff
H_\lambda=H_\mu,
}
\]
not the two separate conditions
\[
H_\lambda=1,\qquad H_\mu=1
\]
used by the independent-character theorem.

## 1. A03 has exactly one multiplicative transform variable

On one exact \((p,t)\) cell, A03 defines
\[
W_\square=-\xi\zeta,
\]
where \(\xi\) and \(\zeta\) are the outer and inner centered-potential increments.

For one multiplicative character,
\[
\boxed{
\chi(W_\square)
=
\chi(-1)\chi(\xi)\chi(\zeta).
}
\tag{1}
\]

The exact residue inversion is
\[
\boxed{
1_{\{W_\square=w\}}
=
\frac1{p-1}
\sum_{\chi}
\chi(W_\square)\overline{\chi(w)}.
}
\tag{2}
\]

Thus there is one dual group
\[
\widehat{\mathbf F_p^\times}
\]
and one summation index
\[
\chi.
\]

The factorization in (1) puts the **same** character on the outer and inner switching chords. It does not introduce independent characters.

## 2. B09's actual Jacobi identity is diagonal in the character index

For one generic nonzero-level B09 transition, the paired phases satisfy
\[
g\lambda+\rho\mu=S.
\]

B09's complete-line Jacobi identity is
\[
\boxed{
\sum_{g\lambda+\rho\mu=S}
\chi(\lambda)\overline{\chi(\mu)}
=
-\chi(-1)\chi(\rho)\overline{\chi(g)}.
}
\tag{3}
\]

The physical cross-phase is therefore
\[
\boxed{
\chi(\lambda)\overline{\chi(\mu)}
=
\chi(\Omega)\overline{\chi(g)}
\overline{\chi(\Omega^\times)}\chi(\rho).
}
\tag{4}
\]

Again there is one character \(\chi\).

Equivalently, on the unit chart,
\[
\boxed{
\chi(\lambda)\overline{\chi(\mu)}
=
\chi(\lambda/\mu).
}
\tag{5}
\]

This is the phase naturally compatible with a one-index Mellin average.

## 3. Why arbitrary Bessel multipliers do not imply independent Plancherel indices

B09 proves the stronger analytic inequality
\[
\left|
\sum_r
A_r\overline{B_r}\,
\Phi(\lambda_r)\overline{\Psi(\mu_r)}
\right|
\le
\|A\|_2\|B\|_2
\tag{6}
\]
for arbitrary unit-modulus \(\Phi,\Psi\).

The tensor version similarly accepts
\[
\Phi_+(\lambda_+)\overline{\Psi_+(\mu_+)}
\Phi_-(\lambda_-)\overline{\Psi_-(\mu_-)}.
\]

This says:

> **if** a physical decomposition supplies chosen phase multipliers, the B09 partial permutation preserves the contraction.

It does not say that the original scalar coefficient admits the identity
\[
\frac1{(p-1)^2}
\sum_{\chi,\psi}
(\cdots)\chi(\lambda)\psi(\mu).
\]

No such two-dimensional Mellin inversion is present in the current A03 centered-residue formula.

Introducing an independent \(\psi\) would require a second independently inverted multiplicative physical coordinate. That coordinate has not been proved in the current scalar chain.

## 4. Exact difference between the two fourth-trace conditions

For a rectangle
\[
(c_1,c_2;d_1,d_2),
\]
write
\[
H_\lambda
=
\frac{
\lambda(c_1,d_1)\lambda(c_2,d_2)
}{
\lambda(c_1,d_2)\lambda(c_2,d_1)
},
\]
and similarly \(H_\mu\).

### Two independent characters

Averaging
\[
\chi(\lambda)\psi(\mu)
\]
independently forces
\[
\boxed{
H_\lambda=1,
\qquad
H_\mu=1.
}
\tag{7}
\]

C01 proves that this leaves only \(O(n^6)\) physical rectangles, hence the target \(n^{-2+o(1)}\) fourth trace.

### One diagonal character

For the actual same-character Jacobi phase
\[
\nu=\lambda/\mu,
\]
the rectangle holonomy is
\[
H_\nu=\frac{H_\lambda}{H_\mu}.
\]

Averaging only \(\chi(\nu)\) forces
\[
\boxed{
H_\lambda=H_\mu.
}
\tag{8}
\]

Condition (8) is strictly weaker than (7).

In particular, C01's first-phase factorization
\[
H_\lambda=1
\iff
(r_1-r_2)(s_1-s_2)=0
\]
cannot be invoked on (8): \(H_\lambda\) need not equal \(1\).

Likewise the rooted six-fibre theorem for a **fixed second-phase value** does not by itself count (8), because the prescribed second-phase cross-ratio is now allowed to vary with the first-phase cross-ratio.

## 5. The integration gap is not a normalization gap

Nothing in this audit changes the proved exponent ledger.

The scalar row covariance still has raw target
\[
n^{3+o(1)}
\]
before the explicit \(n^{-4}\).

The following remain exponent-zero or already paid:

- phase/code slice multiplicity;
- exact lift signs;
- A02 fixed-outer code fibres;
- joint B09 normalized-ratio physical fibre;
- single-axis Mellin degeneracies;
- same-potential same-cofactor diagonal;
- zero B09 phase lanes;
- original \(1/(N_gN_h)\) row normalization.

The only failure is **character dimensionality**:
\[
1\text{ physical Mellin index}
\ne
2\text{ independent indices}.
\]

## 6. What would make the two-character theorem integrable

There are exactly two legitimate routes.

### Route A — construct a second independent physical multiplicative coordinate

One must exhibit a second multiplicative label \(Z\) in the scalar expansion such that:

1. \(W_\square\) and \(Z\) are both retained before Cauchy/absolute values;
2. two-dimensional Mellin inversion gives independent indices \((\chi,\psi)\);
3. the B09 phases \((\lambda,\mu)\) are the corresponding two phase coordinates up to diagonal units;
4. the new transform preserves the true row weights.

No current repository theorem supplies this.

### Route B — prove the diagonal one-character trace directly

Define
\[
\boxed{
\nu(c,d)
=
\lambda(c,d)/\mu(c,d).
}
\tag{9}
\]

Prove
\[
\boxed{
\frac1{p-1}
\sum_\chi
\|A_{cd}\chi(\nu(c,d))\|_{S_4}^4
\ll
n^{-2+o(1)}
}
\tag{10}
\]
at \(|A_{cd}|\le n^{-2+o(1)}\).

This is equivalent to counting physical rectangles satisfying (8).

Route B is the minimal successor because it uses exactly the character family already present.

## 7. Relation to the C03 Möbius reduction

Checkpoints 28–30 already reduce the first centered-residue character trace to:

- a nondegenerate Möbius carrier in the natural potential plane;
- plus the same-potential, distinct-cofactor-phase off-diagonal.

The diagonal B09 ratio phase \(\nu\) is precisely the kind of second coordinate required on both residual pieces.

Thus the two C03 frontiers are now the same problem:

\[
\boxed{
\text{count single-character } \nu\text{-holonomy on the remaining physical carrier}.
}
\]

No further positive fibre decomposition is needed before this phase is used.

## 8. Immediate algebraic successor

For fixed distinct sources \(c_1,c_2\) and one target \(d_1\), condition (8) for the second target \(d\) is
\[
\boxed{
\frac{\nu(c_2,d)}{\nu(c_1,d)}
=
\frac{\nu(c_2,d_1)}{\nu(c_1,d_1)}.
}
\tag{11}
\]

Since
\[
\nu=\lambda/\mu,
\]
this becomes one explicit rational equation in the two endpoints of \(d\).

The next task is:

> clear denominators in (11), determine its degree and classify when the resulting polynomial is identically zero or has a physical curve component.

If it has no component for distinct generic sources, Cartesian Schwartz--Zippel gives an \(O(n)\) rooted closing bound. To reach the target \(n^6\) rectangle count, one must then extract one further \(n\)-saving from the already-reduced Möbius/potential/cofactor geometry.

That is now the exact quantitative frontier.

## 9. Verdict

**REFUTED AS A CURRENT INTEGRATION STEP:** invoking C01's two-independent-character \(S_4\) theorem directly on the present scalar chain.

**PROVED:** the documented A03/B09 physical Mellin structure is one-character/diagonal.

**CORRECT LIVE PHASE:** \(\nu=\lambda/\mu\).

**NEXT:** classify and count the single-character holonomy locus \(H_\lambda=H_\mu\).
