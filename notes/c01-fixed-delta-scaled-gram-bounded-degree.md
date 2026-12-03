> **2026-12-03 AUDIT / SUPERSESSION.** Sections 1–3 through equation (11) contain a valid **one-chord** algebraic lemma: for one input chord and prescribed output score, the union over all one-chord A02 scaled-potential parameters has at most 24 outputs. **Sections 4–6 and equations (12)–(18) are withdrawn as an application to the actual A01 conditional-state Fourier kernel.** The real kernel is (L_g(r,s)L_g(s,r)): its two chord factors share the same frequency pair. After scaled Gram orthogonality one gets two equations for **sums of endpoint potentials**, not four independent one-chord matching equations, so the claimed (24^2) product-degree bound does not follow. See `notes/c01-shared-frequency-scaled-gram-repair.md` for the corrected kernel and the valid fixed-scaling fibre theorem. Checkpoints 01–03 are unaffected.

# C01 checkpoint 04 — fixed row difference makes the full scaled-Gram union bounded-degree

**Status: PROVED new finite-field operator lemma + row-normalized weighted bound.**  
The scalar eighth is not yet claimed closed. This strengthens A02's fixed-scaling Gram classification in exactly the variable \(\delta=g-h\) retained by C01/B09.

## 1. Centered cubic and potential coordinates

Work over a good first prime \(p>3\). After the fixed affine depression and harmless nonzero rescaling, write the cubic score as
\[
F(Z)=Z^3+\kappa Z.
\tag{1}
\]
Use the centered quadratic potential
\[
\Psi(Z)=Z^2.
\tag{2}
\]

An oriented chord is an ordered pair
\[
c=(A,B),
\qquad A\ne B,
\]
with score
\[
G(c)=F(A)-F(B).
\tag{3}
\]

A02's scaled-potential Gram relation between an input chord
\[
c=(A,B)
\]
and an output chord
\[
c'=(A',B')
\]
is, for some
\[
\lambda\in\mathbf F_p^\times,
\]
\[
\boxed{
A^2=\lambda A'^2,
\qquad
B'^2=\lambda B^2.
}
\tag{4}
\]
This is the same relation as
\[
(X+J)^2=\lambda(Y+K)^2,\qquad Y^2=\lambda X^2
\]
in A02's gap coordinates.

## 2. Fixing the output row score kills the scaling parameter

Fix one input chord \(c=(A,B)\), and fix a desired output row score
\[
H\in\mathbf F_p.
\tag{5}
\]

Choose \(\mu\) in the algebraic closure with
\[
\mu^2=\lambda.
\]
For signs
\[
\varepsilon,\sigma\in\{\pm1\},
\]
equations (4) give
\[
B'=\varepsilon\mu B,
\qquad
A'=\sigma\mu^{-1}A.
\tag{6}
\]

The output score condition is
\[
F(A')-F(B')=H.
\tag{7}
\]
Substituting (1) and (6),
\[
\sigma\mu^{-3}A^3
+\kappa\sigma\mu^{-1}A
-\varepsilon\mu^3B^3
-\kappa\varepsilon\mu B
=H.
\]
Multiplying by \(\mu^3\) gives
\[
\boxed{
\varepsilon B^3\mu^6
+\kappa\varepsilon B\mu^4
+H\mu^3
-\kappa\sigma A\mu^2
-\sigma A^3
=0.
}
\tag{8}
\]

For a nonzero chord \(A\ne B\), this polynomial is never identically zero:
- if \(B\ne0\), the \(\mu^6\) coefficient is nonzero;
- if \(B=0\), then \(A\ne0\), so the constant coefficient is nonzero.

Hence for each sign pair there are at most six possible \(\mu\)'s.

Therefore
\[
\boxed{
\#\{c':
G(c')=H,\ 
c\sim_\lambda c'\text{ for some }\lambda\}
\le24.
}
\tag{9}
\]

The same argument with input and output interchanged gives the reverse bound \(24\).

This bound is uniform in:
- \(p\);
- \(\kappa\);
- the input chord;
- the prescribed output score;
- all scaling values \(\lambda\).

It automatically includes the \(\lambda=\pm1\) cases. In particular no separate quarter-turn restriction is needed once the row score is fixed.

## 3. C01 specialization: fixed crossed row difference

Let the input row be \(g\) and fix
\[
\delta\ne0.
\]
The output row is then prescribed:
\[
h=g-\delta.
\tag{10}
\]

So (9) gives:

\[
\boxed{
\text{for one input chord and one fixed }\delta,
\text{ there are at most }24
\text{ output chords across \emph{all} Gram scalings.}
}
\tag{11}
\]

This is stronger than A02's statement “at most four outputs for one fixed generic scaling”: the scaling parameter has been eliminated by the cubic score equation.

## 4. Two-chord conditional states have degree at most \(24^2\)

An A01 row-normalized conditional state is an ordered pair of chords
\[
e=(c_0,c_1)
\]
lying in the same score row \(g\). Restricting to an exact nonzero carry \(t\) merely deletes such states.

In the scaled-Gram square, a second state
\[
e'=(c'_0,c'_1)
\]
in row \(h=g-\delta\) must satisfy one scaled-potential matching for each chord factor. The two factors may be required to use the same \(\lambda\), or reciprocal scalings depending on the chosen Fourier orientation.

If that compatibility is ignored, the set only becomes larger. By (11), each input chord has at most \(24\) candidate outputs. Therefore
\[
\boxed{
\deg(e)\le24^2=576
}
\tag{12}
\]
for the union over all scalings at one fixed row difference \(\delta\).

The reverse degree is also at most \(576\).

Any additional requirements only decrease this degree:
- common scaling;
- exact carry \(t\);
- B09 phase/lift labels;
- A02 master-code branch;
- endpoint-disjointness;
- first-prime genericity.

## 5. The genuine reciprocal row weights give the missing \(n^{-2}\) scale on one \(\delta\)-slice

For row \(g\), one conditional state has positive atom weight
\[
\boxed{
\omega_e=\frac1{n^2N_g}.
}
\tag{13}
\]

Over all ordered states in row \(g\), the total positive weight is
\[
N_g^2\cdot\frac1{n^2N_g}
=
\frac{N_g}{n^2}.
\]
Summing all rows,
\[
\boxed{
\sum_e\omega_e
=
\frac1{n^2}\sum_gN_g
\le1.
}
\tag{14}
\]
Any exact-\(t\) or generic subfamily only decreases (14).

Also
\[
\boxed{
\max_e\omega_e\le n^{-2}.
}
\tag{15}
\]

Let \(\mathcal R_\delta\) be the fixed-\(\delta\) two-state scaled-Gram relation from Section 4, with any desired exact-\(t\), B09, or A02 restrictions attached. Then
\[
\begin{aligned}
\sum_{e\mathcal R_\delta e'}
\omega_e\omega_{e'}
&=
\sum_e\omega_e
\sum_{e'\in N_\delta(e)}\omega_{e'}\\
&\le
\sum_e\omega_e\cdot
576\,n^{-2}\\
&\le
576\,n^{-2}.
\end{aligned}
\tag{16}
\]

Hence
\[
\boxed{
\sum_{e\mathcal R_\delta e'}
\omega_e\omega_{e'}
\ll n^{-2}
}
\tag{17}
\]
uniformly for every fixed nonzero crossed row difference \(\delta\).

This is exactly the physical scale that A02's three-code incidence note identified as the missing one-power improvement over its \(n^{-1}\) positive incidence energy.

The gain comes from retaining the row score difference while eliminating the scaling parameter algebraically.

## 6. Hilbert-valued / sliced version

Suppose every state also carries a Hilbert label \(\eta\) encoding:
- B09 phase sums;
- exact lift;
- graph colour;
- A02 code branch;
- orientation.

If the matching relation preserves or deterministically maps these labels, its physical support degree remains at most \(576\). If a physical state has only \(O(1)\) representations in these labels, the degree changes by only \(O(1)\).

Thus the same Schur/weighted-degree argument gives
\[
\boxed{
\|\mathcal R_\delta\|_{\rm weighted\ Gram}
\ll n^{-2}
}
\tag{18}
\]
with all B09 slice coordinates retained as direct-sum coordinates.

This is compatible with B09 checkpoint 12, which proves that summing its deterministic \((\delta,S)\), lift, code, and orientation slices does not create a cardinality factor.

## 7. Relation to checkpoints 02 and 03

Checkpoint 02 identified
\[
\delta=g-h
\]
as the exact outer row-difference variable and isolated the desired \(\delta\)-square function.

Checkpoint 03 removed the quarter-turn positive-dimensional branch by restricting the prime pool to \(p\equiv3\pmod4\).

The present theorem is stronger locally: once \(\delta\) is fixed, even without restricting \(p\), the union over all scaled-Gram parameters has bounded degree. Thus checkpoint 03 is still a valid simplification of the global prime pool, but it is no longer needed for the fixed-\(\delta\) fibre estimate.

## 8. What remains before claiming C01 closed

The bound (17) is on the **signed Fourier/Mellin Gram matching relation** at fixed \(\delta\). It is not the unrestricted positive row-pair mass
\[
D_{p,t}(\delta)
=
\sum_g a_g(t)a_{g-\delta}(t).
\]
Those are different objects: the signed transform gains precisely by imposing the scaled-potential matching after orthogonality.

Therefore one must still verify the final operator ordering:

1. keep \(\delta\) as a B09 direct-sum coordinate;
2. apply the row-color / scaled-potential Fourier-Mellin transform before absolute values;
3. use (17) on every \(\delta\)-slice;
4. invoke B09 checkpoint 12's lossless slice resummation.

If that exact factorization matches the physical endpoint covariance, (17) supplies the missing factor. If it does not, the mismatch is now a concrete operator-ordering issue, not a fibre-count or exceptional-scaling issue.

## 9. IMPACT / NEXT

**IMPACT.** At one fixed genuine crossed row difference, the entire scaled-Gram union over \(\lambda\) is a bounded-degree correspondence, and the original \(1/N_g\) normalization places its weighted collision mass at \(O(n^{-2})\).

**NEXT.** Write the B09 paired endpoint operator with \(\delta\) retained and explicitly insert the A01 Fourier-Mellin row transform. Check whether the resulting Gram kernel is exactly a subrelation of \(\mathcal R_\delta\). This is now a finite algebraic/operator identity check.

No global STATUS/HANDOFF file is edited.
