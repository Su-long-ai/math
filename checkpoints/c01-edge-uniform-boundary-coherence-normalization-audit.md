# C01 audit — edge-uniform Young saving is boundary-diagonal, while the C08 lower is boundary-coherent

**Status: PROVED normalization/type correction. Edge-uniform scalar closure is
still OPEN, but the remaining obstruction is now exactly cross-boundary
relative-label coherence.**

C02 proves, for the genuine retained two-port walk measure,
\[
\mu_\beta(\ell),\qquad
\beta=(a,b),\quad
\ell=(Z,Q)\in \mathbf F_p\times\mathbf F_p^\times,
\]
with true weight
\[
m_r^2m_sm_u,
\]
that
\[
C_{\rm syn}
=
\sum_{\beta,\ell}\mu_\beta(\ell)^2
\ll M^{o(1)}K_tP,
\tag{1}
\]
where
\[
P=\sum_{\beta,\ell}\mu_\beta(\ell).
\]

On the edge-uniform branch,
\[
K_t/P\le n^{-2+\varepsilon+o(1)},
\]
so
\[
C_{\rm syn}
\le n^{-2+\varepsilon+o(1)}P^2.
\tag{2}
\]

C07 then correctly applies Young **for each fixed ordered boundary**
\[
\rho_\beta(g)
=
(\mu_\beta*\widetilde\mu_\beta)(g),
\qquad
g=(H,\nu),
\tag{3}
\]
to obtain
\[
\boxed{
E_{\rm bdry}
:=
\sum_{\beta,g}\rho_\beta(g)^2
\le
P^2C_{\rm syn}
\le
n^{-2+\varepsilon+o(1)}P^4.
}
\tag{4}
\]

Equation (4) is a genuine physical \(p^{-1}\)-scale saving.

However the C08 checkpoint-18 collision lower is not \(E_{\rm bdry}\).
Its physical cell first sums all common-boundary words having the same
relative label and only then squares:
\[
M_g=\sum_\beta\rho_\beta(g),
\tag{5}
\]
\[
\boxed{
E_{\rm C08}
=
\sum_gM_g^2
=
\sum_g\left(\sum_\beta\rho_\beta(g)\right)^2.
}
\tag{6}
\]

Therefore
\[
E_{\rm bdry}
=
\sum_{\beta,g}\rho_\beta(g)^2
\]
is only the boundary-diagonal part of \(E_{\rm C08}\).

Since all masses are nonnegative,
\[
E_{\rm C08}\ge E_{\rm bdry},
\]
not the other way around.

A crude Cauchy estimate gives
\[
E_{\rm C08}
\le
N_\beta E_{\rm bdry},
\qquad
N_\beta\le n^2,
\tag{7}
\]
which exactly permits the loss of the full \(n^2\asymp p\) factor just
gained in (4).

Thus the edge-uniform branch is **not yet closed** by the current
center-forgetting + Young argument.

---

## 1. The walk mass \(P\) itself is correctly typed

The failure above is not a mismatch of record weights.

C08 checkpoint 11 starts from the same fixed-level endpoint-disjoint mass
\[
D_t
\]
with original weights \(m_qm_r\), and its Cartesian amplification gives
\[
\mathcal P_{\rm cross}
\ge
M^{-o(1)}D_t^2/n^2.
\tag{8}
\]

C02's deterministic two-port split retains a fixed positive fraction of
this mass as genuine physical walks of weight
\[
m_r^2m_sm_u.
\tag{9}
\]

Thus the C02 synthesized walk mass \(P\) may be taken on the same retained
walk carrier used in the later C08 common-boundary construction, with
\[
\boxed{
P\ge M^{-o(1)}D_t^2/n^2.
}
\tag{10}
\]

Finite role, port, code and generic cleanups cost only \(M^{o(1)}\).

So the C02/C07 \(P\) and the C08 hard walk carrier are compatible.

---

## 2. C08 common-boundary mass is the first boundary square

For the retained walk mass write
\[
P_\beta=\sum_\ell\mu_\beta(\ell).
\]

The positive common-boundary pairing is
\[
\Theta
=
\sum_\beta P_\beta^2
\tag{11}
\]
up to the already-fixed bounded admissibility/deletion factors.

Since there are at most \(n^2\) ordered graph boundary pairs,
\[
\Theta
\ge
\frac{P^2}{n^2}.
\tag{12}
\]

Combining with (10) gives
\[
\Theta
\ge
M^{-o(1)}D_t^4/n^6,
\]
which is exactly the C08 checkpoint-24 lower scale.

Thus the first boundary Cauchy in the C08 lower is precisely the
\[
P\longmapsto \{P_\beta\}
\]
coherence step.

---

## 3. C08 then forgets the boundary before the second square

For each boundary,
\[
\rho_\beta(H,\nu)
=
\sum_{Z,Q}
\mu_\beta(Z,Q)
\mu_\beta(Z-H,Q\nu^{-1}).
\tag{13}
\]

It satisfies
\[
\sum_{H,\nu}\rho_\beta(H,\nu)=P_\beta^2.
\]

The full physical word cell in C08 checkpoint 18 is
\[
\boxed{
M_{H,\nu}
=
\sum_\beta\rho_\beta(H,\nu).
}
\tag{14}
\]

Hence
\[
\sum_{H,\nu}M_{H,\nu}
=
\sum_\beta P_\beta^2
=
\Theta.
\tag{15}
\]

C08 applies Cauchy only over the \(p(p-1)\) relative-label cells:
\[
E_{\rm C08}
\ge
\frac{\Theta^2}{p(p-1)}.
\tag{16}
\]

No boundary coordinate appears in that denominator because it was already
summed inside (14).

This is exactly why (4) cannot be substituted into (16) as an upper bound.

---

## 4. What C07 actually proves in the same notation

Young on each boundary gives
\[
\|\rho_\beta\|_2^2
\le
P_\beta^2\|\mu_\beta\|_2^2.
\]

Summing \(\beta\):
\[
E_{\rm bdry}
\le
P^2C_{\rm syn}.
\tag{17}
\]

On edge-uniform:
\[
E_{\rm bdry}
\le
p^{-1+o(1)}P^4.
\tag{18}
\]

This controls collisions of two relative words **that also have the same
ordered boundary pair**.

The missing terms in C08 are
\[
\boxed{
\sum_{\beta\ne\beta'}
\sum_g
\rho_\beta(g)\rho_{\beta'}(g).
}
\tag{19}
\]

These are precisely pairs of common-boundary words with different boundary
pairs but the same physical relative label \((H,\nu)\).

---

## 5. Exact remaining edge-uniform target

Define the cross-boundary Gram kernel
\[
\mathcal G(\beta,\beta')
=
\langle\rho_\beta,\rho_{\beta'}\rangle_{\ell^2(G)},
\qquad
G=\mathbf F_p\times\mathbf F_p^\times.
\tag{20}
\]

Then
\[
E_{\rm C08}
=
\sum_{\beta,\beta'}\mathcal G(\beta,\beta').
\tag{21}
\]

The diagonal is already paid by (18).

The remaining theorem is now exactly one of the following equivalent forms.

### Cross-boundary almost orthogonality
\[
\boxed{
\sum_{\beta,\beta'}\mathcal G(\beta,\beta')
\le
M^{o(1)}
\sum_\beta\mathcal G(\beta,\beta).
}
\tag{22}
\]

### Bounded boundary codegree for a relative label
For two sufficiently independent boundary pairs, equality of the genuine
relative walk label should have only subpower physical common provenance,
with an explicit bounded-degree resonance menu.

### Weighted boundary Schur
The analysis map
\[
\beta\mapsto \rho_\beta
\]
should have \(M^{o(1)}\) synthesis norm after the true covariance-edge
weights are retained.

Any one of these would preserve the physical \(p^{-1}\) from (18) all the
way to the C08 collision object.

---

## 6. Why the aggregate-center theorem is relevant but not sufficient by itself

C01 proves that two independent physical outer/walk states have only
\(M^{o(1)}\) common center records outside one bounded-degree critical
locus.

That theorem is exactly the right local input for the cross-boundary terms
(19): a collision between
\[
\rho_\beta(g)
\quad\text{and}\quad
\rho_{\beta'}(g)
\]
contains two independent boundary/walk states.

However (19) contains four walks, not one center incidence, and the two
words may use different center pairs.

Therefore the aggregate-center theorem must be inserted through an HBL/Schur
factorization of the cross-boundary collision before claiming (22).

It is not a free orthogonality statement.

---

## 7. Corrected edge-uniform frontier

The analytic chain now is:

1. fixed-level covariance edge measure \(K_t\): **typed**;
2. center synthesis to \(\mu_\beta(Z,Q)\): **typed**;
3. edge-uniform physical label delocalization:
   \[
   C_{\rm syn}\le p^{-1+o(1)}P^2
   \]
   **proved**;
4. Young from walk labels to relative labels at fixed boundary:
   \[
   E_{\rm bdry}\le p^{-1+o(1)}P^4
   \]
   **proved**;
5. replace boundary-diagonal collision by the C08 boundary-coherent collision:
   **OPEN**.

So the missing \(p\)-scale is no longer center synthesis and no longer
label convolution. It is **cross-boundary coherence at fixed physical
relative label**.

This is the exact edge-uniform successor.

The edge-concentrated branch remains unchanged: localize \(K_t\) to actual
small-row bad covariance edges and use B01/C02 phase-or-lift structure.

No global STATUS.md or HANDOFF.md edit is made.
