# C08 verifier cleanup — projective spectrum supersedes all three old one-edge degeneracy lanes

**Status: PROVED dependency-ledger cleanup. Scalar eighth remains OPEN at global signed/operator placement.**

C03 checkpoint 70 originally left three one-edge spectrum-degeneracy curves as local exceptions to the full two-edge B04 factorization theorem:
\[
A_2=0,
\qquad
A_2-3A_1+3B=0,
\qquad
3A_1^2-4A_2B=0.
\tag{1}
\]

Those exceptions are now fully superseded by C01's later projective-spectrum theorem
\[
\texttt{checkpoints/c01-projective-spectrum-unconditional-two-edge-factorization.md}.
\]

The correct local statement is now:

\[
\boxed{
\text{one prescribed full exact two-edge B04 correspondence}
\Longrightarrow
O_P(1)\text{ ordered shape factorizations}
}
\tag{2}
\]
on the complete live unit-branch chart
\[
B_i\ne0,\qquad \alpha_i\ne0,
\]
including zero, infinite, and repeated nonunit multipliers.

Combining with the fixed-shape exact-edge divisor theorem,
\[
\boxed{
\#\{\text{physical length-two paths with one prescribed full exact correspondence}\}
\le M^{o(1)}
}
\tag{3}
\]
globally over graph endpoints.

---

## 1. \(A_2=0\): projective multiplier at infinity

When
\[
A_2=0,\qquad A_1\ne0,
\]
the nonunit multiplier divisor is
\[
\{\infty,\mu_0\},
\qquad
\mu_0=1-\frac{B}{A_1}.
\]

The projective divisor still determines
\[
u=A_1/B,\qquad v=A_2/B=0,
\]
and the same recovery cubic for \(B\) leaves at most three live shapes.

If also
\[
A_1=0,
\]
the divisor is
\[
\{\infty,\infty\}.
\]
The recovery equation reduces to
\[
B(B^2+4B+6)=0.
\]
Since \(B\ne0\) on the live unit chart, again only finitely many shapes remain.

Thus the old infinite-multiplier lane is closed.

---

## 2. \(A_2-3A_1+3B=0\): zero nonunit multiplier

For finite spectrum,
\[
q=\mu_+\mu_-=\frac{A_2-3A_1+3B}{A_2}.
\]

Hence
\[
A_2-3A_1+3B=0
\]
is exactly the case
\[
q=0,
\]
i.e. one nonunit multiplier is zero.

C01's finite projective-spectrum recovery explicitly allows
\[
q=0.
\]
The denominator in the recovery formula is
\[
q+1-s=\frac{3B}{A_2},
\]
which is nonzero because \(B\ne0\) and \(A_2\ne0\) on this subcase.

So the zero-multiplier lane is also closed.

---

## 3. \(3A_1^2-4A_2B=0\): repeated nonunit multiplier

The nonunit discriminant is
\[
9A_1^2-12A_2B
=
3(3A_1^2-4A_2B).
\]

Thus the third curve is exactly the repeated-root case
\[
\mu_+=\mu_-.
\]

C01's projective divisor is a degree-two divisor **with multiplicity retained**.
The recovery theorem does not require simple nonunit roots.  Therefore a repeated projective multiplier still leaves at most three edge shapes.

So this lane is closed as well.

---

## 4. Consequence for the current J-rich rooted book

The C03 checkpoint-70 split
\[
\text{generic full-spectrum leaves}
\quad\sqcup\quad
\text{spectrum-degenerate leaves}
\]
is obsolete.

On the complete live unit-branch chart, every leaf pair is covered by the same projective-spectrum factorization theorem.

Therefore the current rooted synchronized book has no residual local algebraic exception from (1).  Its exact full-series colour satisfies the global subpower physical fibre (3) uniformly on the live unit chart.

C03 checkpoint 72 separately proves that one prescribed canonical unit composite germ has subpower **forward and reverse degree** on the rooted leaf graph.

Thus the only remaining full-series issue is the one already isolated by C08:
\[
\boxed{
\text{operator/signed placement of the full return colour, not local factorization.}
}
\]

No work should return to the three curves (1), the old unit-jet Jacobian divisor, or multiplier simplicity.

---

## 5. Updated verifier ledger

- full exact two-edge correspondence, generic multiplier chart: **PROVED**;
- \(A_2=0\) / multiplier at infinity: **PROVED**;
- zero nonunit multiplier: **PROVED**;
- repeated nonunit multiplier: **PROVED**;
- unit-jet ramification divisor \(R=0\): **NOT A FULL-CORRESPONDENCE OBSTRUCTION**;
- fixed canonical unit-germ forward/reverse degree: **PROVED**;
- full-series colour as a new orthogonal scalar coordinate: **FALSE / NOT LEGITIMATE** by C08 operator-placement audit;
- live blocker: projection/placement inside already-existing physical spectral structure.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
