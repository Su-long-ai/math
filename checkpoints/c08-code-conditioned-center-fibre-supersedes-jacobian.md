# C08 verifier correction — exact C02 code already gives subpower center fibre for one fixed outer/code state

**Status: PROVED typing correction. Scalar eighth remains OPEN at code synthesis / signed operator placement.**

C08 checkpoint 30 correctly says that the C02 cross-code is a deterministic HBL coordinate, not a free Hilbert direct sum.

Combining that typing statement with the exact C02 local-fibre theorem yields a stronger consequence that makes the later four-output aggregate-center Jacobian analysis unnecessary **at the code-conditioned local-incidence level**.

The cross-code used by C04/C02 is exactly
\[
\boxed{
\lambda(r,s)
=
\bigl(
J(r,s),
\Delta\Sigma(r,s),
\Delta\Tau(r,s)
\bigr).
}
\tag{1}
\]

C02 checkpoint 03 proves
\[
\boxed{
r,\ t,\ \lambda
\text{ fixed}
\Longrightarrow
\#\{s:\lambda(r,s)=\lambda\}
=
M^{o(1)}.
}
\tag{2}
\]

By reversal,
\[
\lambda(s,r)=-\lambda(r,s)
\]
componentwise, so
\[
\boxed{
s,\ t,\ \lambda(r,s)
\text{ fixed}
\Longrightarrow
\#\{r:\lambda(r,s)=\lambda\}
=
M^{o(1)}.
}
\tag{3}
\]

But C08 checkpoint 30 defines one outer/code state precisely as
\[
\mathfrak a
=
(s,u,\sigma_1,\sigma_2,\text{boundary/role data}),
\]
where
\[
\sigma_1=\lambda(r,s),
\qquad
\sigma_2=\lambda(r,u),
\qquad
\sigma_1\ne\sigma_2.
\]

Therefore a **single** fixed outer/code state already has only subpower many compatible physical centers:
\[
\boxed{
\#\{r:r\text{ compatible with }\mathfrak a\}
\le M^{o(1)}.
}
\tag{4}
\]

Consequently two fixed outer/code states have subpower common center fibre automatically:
\[
\boxed{
\#\{r:r\text{ compatible with }\mathfrak a,\mathfrak b\}
\le M^{o(1)}.
}
\tag{5}
\]

There is no exceptional Jacobian critical curve in (4)--(5), because the exact C02 code has not been forgotten.

This does **not** close the scalar operator.  The positive matrix still sums coherently over many code values, and C08 checkpoint 30 already proves that replacing this sum by an orthogonal direct sum is false.

Thus the correct remaining blocker is:

\[
\boxed{
\text{exact-code synthesis / cross-code coherence},
}
\]
not aggregate-center pointwise geometry.

---

## 1. Exact identification of the code

C04 checkpoint 12 defines, for an ordered endpoint-disjoint same-\(t\) atom,
\[
\lambda(r,s)
=
\bigl(
J(r,s),
\Delta\Sigma(r,s),
\Delta\Tau(r,s)
\bigr).
\tag{6}
\]

C02 checkpoint 23 then retains only ordered wedges
\[
(s,r,u)
\]
with
\[
\lambda(r,s)\ne\lambda(r,u),
\tag{7}
\]
and calls these the cross-code wedges.

C08 checkpoint 30 writes the same decomposition as
\[
M(a,b)
=
\sum_r\sum_{\sigma\ne\tau}
L_{r,\sigma}(a)R_{r,\tau}(b),
\tag{8}
\]
with
\[
\sigma,\tau
\]
the exact C02 outer codes.

So there is no change of meaning between
\[
\lambda,\sigma,\tau.
\]

They are the same full exact code values.

---

## 2. Reversal of the local fibre theorem

For two same-level records \(r,s\),
\[
J(s,r)=-J(r,s),
\]
\[
\Delta\Sigma(s,r)=-\Delta\Sigma(r,s),
\]
\[
\Delta\Tau(s,r)=-\Delta\Tau(r,s).
\]

Hence
\[
\boxed{
\lambda(s,r)=-\lambda(r,s).
}
\tag{9}
\]

C02 checkpoint 03 gives the local theorem
\[
q\text{ fixed},\quad
(D,J,\Delta\Sigma,\Delta\Tau)\text{ fixed}
\Longrightarrow
\#\{q'\}=M^{o(1)}.
\tag{10}
\]

Apply (10) with
\[
q=s,
\qquad
q'=r,
\qquad
\lambda(s,r)=-\sigma_1.
\]

This proves (3).

All row, first-prime, endpoint-disjoint, port, boundary and live-chart restrictions only delete candidates.

---

## 3. One outer/code state already fixes the center up to subpower

Fix
\[
\mathfrak a
=
(s,u,\sigma_1,\sigma_2,\text{boundary/role data}).
\]

Any compatible center \(r\) must satisfy
\[
\lambda(r,s)=\sigma_1.
\]

By (3),
\[
\#\{r:\lambda(r,s)=\sigma_1\}
\le M^{o(1)}.
\]

The second constraint
\[
\lambda(r,u)=\sigma_2
\]
and the physical walk labels
\[
(Z,Q)
\]
only reduce this set.

Therefore
\[
\boxed{
\deg_{\rm center}(\mathfrak a)
\le M^{o(1)}.
}
\tag{11}
\]

In particular, for any second state \(\mathfrak b\),
\[
\boxed{
\operatorname{codeg}_{\rm center}(\mathfrak a,\mathfrak b)
\le M^{o(1)}.
}
\tag{12}
\]

This is stronger than the generic four-output Jacobian theorem and has no algebraic exceptional locus.

---

## 4. Why the four-output critical curve nevertheless appeared

If one forgets \(\sigma_1,\sigma_2\) and retains only the physical two-port walk labels
\[
(Z,Q),
\]
then the center source variety is three-dimensional while one walk supplies only two rational coordinates.

Two such code-forgotten walk states lead naturally to the aggregate map
\[
(X,j_1,j_2)
\mapsto
(Z_1,Q_1,Z_2,Q_2),
\]
whose rank-two critical locus can indeed contain curves.

That analysis is mathematically correct for the **code-forgotten projection**.

It is not the local incidence problem seen by the actual C08 HBL state, because checkpoint 30 explicitly retains the exact codes as deterministic coordinates.

So the dependency ledger should distinguish:

- code-forgotten center map: critical curves are real;
- code-conditioned HBL state: center fibre is already \(M^{o(1)}\).

---

## 5. Why this is not a free scalar closure

Equation (8) is still a coherent positive sum over
\[
\sigma\ne\tau.
\]

The Hilbert--Schmidt square contains cross terms between different code pairs:
\[
(\sigma,\tau)\ne(\sigma',\tau').
\]

Therefore one cannot replace (8) by
\[
\bigoplus_{\sigma\ne\tau}
M_{\sigma,\tau}.
\]

C08 checkpoint 30 gives the sharp abstract counterexample: coherent code classes can lose the full code multiplicity.

Thus (11)--(12) solve **local center replication**, but not **global code synthesis**.

This is exactly analogous to the later full-series-colour audit:
small fixed-colour degree does not make the colour an orthogonal frequency.

---

## 6. Existing signed mechanism that can use the code safely

C03 checkpoint 48 already supplies the correct proof order on the character-retained side:

1. keep the physical Mellin character before positivity;
2. resolve every center-neighbor coefficient by the exact C02 code;
3. pay the same-code diagonal using the local fibre theorem;
4. randomly split whole code classes between the two physical ports;
5. retain only cross-code pairs without declaring code classes orthogonal.

So the exact code is already known to be safely usable as a deterministic Hilbert/HBL refinement.

The remaining question is quantitative lower localization / synthesis, not whether the center has enough physical coordinates.

---

## 7. Consequence for P0-A

The P0-A branch should now be retyped.

The following are **not** live blockers for the code-conditioned carrier:

- one chosen aggregate-center Jacobian minor;
- the full four-minor determinantal critical curve;
- finding a fifth walk-label output solely to make the center map finite.

The exact code has already supplied the missing center-sensitive data.

The live question is instead:

> after retaining exact code classes long enough to use (11)--(12), can the physical signed/character lower be propagated through code synthesis without paying the code participation ratio?

C03 checkpoint 48 is the current positive interface for that question.

The earlier C08 \(J\)-fifth-output transversality result remains a valid stress test for the code-forgotten geometry, but it is no longer the highest-value local route.

---

## 8. Verifier ledger update

- fixed center + exact code \(\to\) outer partner: **PROVED \(M^{o(1)}\)**;
- fixed outer record + exact code \(\to\) center partner: **PROVED by reversal**;
- one fixed outer/code state \(\to\) compatible centers: **PROVED \(M^{o(1)}\)**;
- two fixed outer/code states \(\to\) common centers: **PROVED \(M^{o(1)}\)**;
- four-output code-forgotten critical curve: **REAL BUT NOT THE CODE-CONDITIONED LOCAL BLOCKER**;
- exact code as a free orthogonal direct sum: **FALSE**;
- remaining blocker: **signed/code-synthesis placement**.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
