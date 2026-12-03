# C04 checkpoint 23 — exact character-index ledger: the physical B09/A03 branch is diagonal, not two-character

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED integration/quantifier audit. Scalar eighth remains OPEN.

C01 now has a target-scale paired B09 fourth-trace theorem **if**
the two B09 phase coordinates
\[
\lambda,\mu
\]
carry independent multiplicative-character averages:
\[
\frac1{(p-1)^2}\sum_{\chi,\psi}
\|A_{cd}\chi(\lambda(c,d))\psi(\mu(c,d))\|_{S_4}^4.
\]

The current physical A03/B09 expansion does **not** yet supply those two
independent indices.

The exact ledger is:

1. A03's centered-residue inversion introduces one character
   \[
   \chi(W_\square).
   \]
2. B09's paired cofactor phase on one physical conic is naturally
   \[
   \chi(\lambda)\overline{\chi(\mu)}
   =
   \chi(\lambda/\mu),
   \]
   with the **same** character on the two phase coordinates.
3. B09's no-loss paired Bessel theorem allows arbitrary unit-modulus
   multipliers \(\Phi(\lambda),\Psi(\mu)\), but this is an operator
   statement.  It does not create a second Plancherel index in the scalar
   identity.
4. Therefore the physical character family occupies the diagonal
   \[
   (\chi,\psi)=(\chi,\overline\chi)
   \]
   inside C01's two-character theorem, up to the harmless convention for
   where conjugation is placed.

An average over all \((\chi,\psi)\) does not control this diagonal subset.

The correct next trace condition is consequently **single-character
holonomy**
\[
\boxed{
H_{\lambda/\mu}=1
}
\]
or equivalently
\[
\boxed{
H_\lambda=H_\mu,
}
\]
not the stronger pair of conditions
\[
H_\lambda=1,\qquad H_\mu=1
\]
used by the independent two-character average.

This is the exact remaining B09 phase problem.

---

## 1. A03 introduces one multiplicative index

A03's character-twisted switching identity is
\[
W_\square=-\xi\zeta
\]
and
\[
\chi(W_\square)
=
\chi(-1)\chi(\xi)\chi(\zeta).
\]

For a prescribed nonzero centered residue \(w\),
\[
\boxed{
1_{\{W_\square=w\}}
=
\frac1{p-1}
\sum_\chi
\chi(W_\square)\overline{\chi(w)}.
}
\tag{1}
\]

There is exactly one character index in (1).

The outer/inner factorization
\[
\chi(\xi)\chi(\zeta)
\]
uses that same \(\chi\) on the two switching chords.  It is not an
independent \((\chi,\psi)\) transform.

C01's character-average ledger already proves that retaining this one
character average is in the correct proof order.

---

## 2. B09's physical paired phase is also one-character

On one B09 nonzero-level conic, the paired normalized phases are
\[
\lambda=\Omega/g,\qquad
\mu=\Omega^\times/\rho.
\]

The exact complete-line Jacobi kernel in B09 is
\[
\boxed{
\chi(\lambda)\overline{\chi(\mu)}.
}
\tag{2}
\]

Indeed, on
\[
g\lambda+\rho\mu=S\ne0,
\]
the complete identity is
\[
\sum_{g\lambda+\rho\mu=S}
\chi(\lambda)\overline{\chi(\mu)}
=
-\chi(-1)\chi(\rho)\overline{\chi(g)}.
\]

Thus the natural physical phase coordinate is the ratio
\[
\boxed{
\theta:=\lambda/\mu,
\qquad
\chi(\theta)=\chi(\lambda)\overline{\chi(\mu)}.
}
\tag{3}
\]

Again there is one character index.

---

## 3. Why arbitrary B09 multipliers do not create a second average

B09's paired Bessel theorem is stronger pointwise than the character
specialization: for arbitrary unit-modulus functions
\[
\Phi(\lambda),\qquad\Psi(\mu)
\]
the physical graph decomposition gives a no-loss bilinear contraction.

This means that **if** the scalar expansion supplies particular multipliers,
the B09 operator can carry them without norm loss.

It does not imply the exact identity
\[
F
=
\frac1{(p-1)^2}
\sum_{\chi,\psi}F_{\chi,\psi}
\]
for a scalar quantity that originally had only the one-character inversion
(1).

Adding a second average would insert an extra orthogonality constraint and
change the physical selector.

So the two statements must not be conflated:

- arbitrary \(\Phi,\Psi\): legal local operator testing;
- independent \(\chi,\psi\) Plancherel averages: require an actual second
  character inversion in the physical formula.

No such second inversion has been identified in the current A03/B09 chain.

---

## 4. Fourth-trace orthogonality: independent versus diagonal

For a rectangle
\[
(c_1,c_2;d_1,d_2)
\]
write the two phase holonomies
\[
H_\lambda
=
\frac{
\lambda(c_1,d_1)\lambda(c_2,d_2)
}{
\lambda(c_1,d_2)\lambda(c_2,d_1)
},
\]
\[
H_\mu
=
\frac{
\mu(c_1,d_1)\mu(c_2,d_2)
}{
\mu(c_1,d_2)\mu(c_2,d_1)
}.
\]

### Independent two-character average

Averaging
\[
\chi(H_\lambda)\psi(H_\mu)
\]
independently gives
\[
\boxed{
H_\lambda=1,\qquad H_\mu=1.
}
\tag{4}
\]

This is exactly the condition counted in C01's target-scale
two-character theorem.

### Physical diagonal average

The physical B09 phase (2) gives
\[
\chi(H_\lambda)\overline{\chi(H_\mu)}
=
\chi(H_\lambda/H_\mu).
\]

Averaging only over the actual character index gives
\[
\boxed{
H_\lambda/H_\mu=1
}
\tag{5}
\]
or
\[
\boxed{
H_\lambda=H_\mu.
}
\tag{6}
\]

Condition (6) is strictly weaker than (4).

Rectangles with
\[
H_\lambda=H_\mu\ne1
\]
survive the physical diagonal average but are deleted by the independent
two-character average.

---

## 5. No deduction from the independent average to the diagonal

Let
\[
X_{\chi,\psi}\ge0
\]
be any family.

A bound for
\[
\frac1{(p-1)^2}\sum_{\chi,\psi}X_{\chi,\psi}
\]
does not bound
\[
\frac1{p-1}\sum_\chi X_{\chi,\overline\chi}
\]
at the same scale: the latter is a subset of relative density
\[
\frac1{p-1}.
\]

In the worst case all mass may lie on that diagonal, producing a factor
\(p-1\).

The finite regression attached to this checkpoint checks the corresponding
orthogonality statements exactly in a cyclic character group and exhibits a
rectangle with
\[
H_\lambda=H_\mu\ne1
\]
that survives the diagonal average while its independent average is zero.

Thus C01's two-character theorem is a valid conditional result but is not
yet a theorem about the present physical scalar branch.

---

## 6. Interaction with C04 checkpoints 21–22

Checkpoint 21 proves there is no hidden power-size **fixed two-color**
common-neighbor fibre.

Checkpoint 22 proves that collapsing all affine colors at fixed \(\eta\)
nevertheless creates a genuine large Fourier mode.

Checkpoint 23 now explains why the strongest available paired-phase theorem
does not automatically remove that mode: the physical character transform
has only one dimension.

So the remaining obstruction is no longer ambiguous:

\[
\boxed{
\text{count/control physical rectangles satisfying }
H_\lambda=H_\mu.
}
\tag{7}
\]

This is a true non-coboundary condition.  It is stronger than positive
many-color support but weaker than simultaneous two-phase holonomy one.

---

## 7. Exact successor

Use C01's formulas:

- the first B09 holonomy has the cross-ratio form
  \[
  H_\lambda
  =
  \frac{(s_1-r_1)(s_2-r_2)}
       {(s_2-r_1)(s_1-r_2)};
  \]
- for distinct fixed source chords, the second phase ratio
  \[
  \mu(c_2,d)/\mu(c_1,d)
  \]
  is a nonconstant bounded-degree rational function of the target chord.

The next target is to prove the same for the **quotient**
\[
\boxed{
F_{c_1,c_2}(d)
=
\frac{\lambda(c_2,d)/\lambda(c_1,d)}
     {\mu(c_2,d)/\mu(c_1,d)}.
}
\tag{8}
\]

If \(F_{c_1,c_2}\) is nonconstant outside an explicit paid source
degeneracy, then for fixed \(c_1\ne c_2\) and one target \(d_1\), the
single-character holonomy condition
\[
F_{c_1,c_2}(d_2)=F_{c_1,c_2}(d_1)
\]
has only \(O(n)\) physical choices for \(d_2\) by Cartesian
Schwartz--Zippel.

That would reproduce C01's \(n^6\) rectangle count with only the **actual
one-character average**, removing the character-index gap entirely.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
