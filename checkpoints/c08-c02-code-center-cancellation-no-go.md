# C08 checkpoint 31 — the C02 turn code cancels the center and cannot supply the missing third center constraint

**Status: PROVED structural no-go / correction to checkpoint 30. Scalar eighth remains OPEN.**

Checkpoint 30 proposed using the exact C02/A02 turn code
\[
\lambda(q,q')=(J,\Delta\Sigma,\Delta\tau)
\]
as a deterministic HBL coordinate in an aggregate common-center theorem.

The exact C02 formulas show that this code cannot be the missing
center-sensitive invariant.

On one fixed nonzero exact level \(D=t\), define the single-record feature
\[
\boxed{
\mathcal C(q)=(\Psi(q),\Sigma(q),\Tau(q)).
}
\tag{1}
\]
C02 proves
\[
\boxed{
\#\{q:D(q)=D,\ \mathcal C(q)=c\}\le16.
}
\tag{2}
\]

For two same-level records,
\[
J=\Psi(q)-\Psi(q'),
\qquad
u=\Sigma(q')-\Sigma(q),
\qquad
z=\Tau(q')-\Tau(q).
\]
Hence, up to the fixed sign convention on \(J\),
\[
\boxed{
\lambda(q,q')=\mathcal C(q')-\mathcal C(q).
}
\tag{3}
\]

Therefore, for a two-port walk with common center \(r\) and outer records
\(s,u\),
\[
\lambda(r,s)=\lambda(r,u)
\iff
\mathcal C(s)=\mathcal C(u).
\tag{4}
\]

The center coordinate cancels identically.

Thus the physical cross-code condition
\[
\lambda(r,s)\ne\lambda(r,u)
\]
is simply
\[
\boxed{
\mathcal C(s)\ne\mathcal C(u),
}
\tag{5}
\]
up to the finite role/sign conventions.

It thins the **outer pair**. It does not distinguish or decorrelate different
centers.

---

## 1. Why the local reverse fibre is nevertheless true

C02 checkpoint 03 proves that after one full record \(q\) and one code
\(\lambda\) are fixed, the partner \(q'\) has \(M^{o(1)}\) multiplicity.

Equation (3) explains this directly:
\[
\mathcal C(q')=\mathcal C(q)+\lambda,
\]
and (2) gives constant physical multiplicity once the target
\(\mathcal C\)-value is known.

By reversal, fixing the outer record and the code also gives a bounded center
menu.

This local reverse theorem is correct.

But it does not imply a global center saving when \(\lambda\) is summed
freely: summing all code values simply sums all possible
\(\mathcal C(r)\)-values back in.

---

## 2. Two fixed code constraints trivialize the center only because the codes themselves carry the missing dimension

Suppose one fixes an outer record \(s\) and a code value \(\lambda_1\).
Then
\[
\mathcal C(r)=\mathcal C(s)-\lambda_1.
\]
By (2), there are \(O(1)\) candidate centers.

Adding a second outer/code constraint can only reduce this set.

So a theorem of the form
\[
\#\{r:
(s,\lambda_1)\text{ and }(u,\lambda_2)
\text{ are both compatible}\}=O(1)
\]
is true but tautological at the HBL level.

The scalar two-port word has no equality condition fixing
\(\lambda_1,\lambda_2\). The accepted condition only says
\[
\lambda_1\ne\lambda_2.
\]
Direct-summing or pigeonholing the code values before the common-boundary
square would pay exactly their support/mass and recreate the missing center
replication.

So checkpoint 30's proposed common-center codegree is not, by itself, a new
global saving.

---

## 3. The correct center coordinates are already available

Equation (2) is still extremely useful.

It says that, on fixed \(D\), the physical center record is bounded-to-one
over the three-dimensional coordinate
\[
c_r=(\Psi_r,\Sigma_r,\Tau_r).
\]

Thus C01's dimension audit can be made literal:

- center space is genuinely three-dimensional in \(c_r\);
- the physical two-port walk label \((Z,Q)\) is two-dimensional;
- fixed target data plus fixed \((Z,Q)\) generically leave a one-dimensional
  center fibre.

The missing global problem is therefore an energy/incidence problem for the
map
\[
\boxed{
c_r\longmapsto (Z,Q)
}
\tag{6}
\]
over the actual weighted center set, not a hidden local multiplicity of the
record parametrization.

No further A02 decoding ambiguity remains: (2) already removes it.

---

## 4. Exact revised frontier

The following candidate is terminated:

> use the C02 difference code as a third independent center coordinate.

It is false as a global mechanism because the center cancels in (4).

The remaining viable center-level mechanisms are now narrower:

1. **aggregate energy of the two-dimensional map \((Z,Q)\) on the
   three-dimensional center set** — prove that one-dimensional fibres cannot
   all synchronize across the near-uniform hard carrier;
2. **a third physical center observable that does not telescope/cancel when
   the two ports are compared**;
3. **higher-order center incidence** — two genuinely independent
   \((Z,Q)\)-type constraints sharing the same center, with no freely summed
   code variable carrying the missing dimension;
4. **stronger lower amplification** avoiding coherent center summation.

This correction should be applied before any HBL argument that counts fixed
C02 codes as independent projections.
