# C02 checkpoint — aggregate-center codegree gives a weighted S4 HBL bound at the edge-L2 scale

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED generic weighted HBL insertion for C01's aggregate-center theorem. Scalar eighth remains OPEN at the Jacobian-critical locus and the subsequent full-state-to-boundary synthesis.

C01 proves the exact generic aggregate-center theorem requested by C08
checkpoint 30:

> two distinct independent full physical outer/walk states have only
> \(M^{o(1)}\) compatible physical centers, outside the explicit bounded-degree
> Jacobian critical locus
> \[
> \mathfrak A_\kappa=0.
> \]

This checkpoint inserts that theorem with the **true reciprocal-row walk
weights**.

Let
\[
E_t
\]
be the live endpoint-disjoint covariance graph at the selected exact level,
with
\[
m_q=\frac1{N_{g(q)}},
\qquad
j_r=\sum_{s:(r,s)\in E_t}m_s^2,
\]
and
\[
K_t=\sum_r m_r^2j_r
=\sum_{(r,s)\in E_t}m_r^2m_s^2.
\tag{1}
\]

Let \(\mathfrak S\) be the set of **full two-port outer/walk states** used in
C01's aggregate-center theorem.  A state keeps the actual two target chords,
ordered boundary/role data and every deterministic C02 cross-code
decoration.  It does not declare any of those labels orthogonal.

For a center \(r\) compatible with a full state \(\mathfrak s\), let
\[
x_{r,\mathfrak s}\ge0
\]
be the true two-port walk weight
\[
\boxed{
x_{r,\mathfrak s}
=
m_r^2m_sm_u
}
\tag{2}
\]
for the two physical outer neighbor records \(s,u\) encoded by
\(\mathfrak s\), including only the bounded role/orientation multiplicity.

Define the center-to-state incidence operator
\[
T:\ell^2(\mathfrak S)\to\ell^2(\mathcal R_t),
\qquad
T_{r,\mathfrak s}=x_{r,\mathfrak s}.
\tag{3}
\]

After restricting to the generic locus
\[
\mathfrak A_\kappa\ne0
\]
for every distinct state pair, C01's theorem and the physical row weights
give
\[
\boxed{
\|T\|_{S_4}^4
=
\|T^*T\|_{HS}^2
\ll
M^{o(1)}K_t^4.
}
\tag{4}
\]

This is exactly the weighted HBL insertion requested in the successor of
C01's aggregate-center checkpoint.

It does **not** replace the C02 cross-code by a Hilbert direct sum and does
not yet identify the many full states with one boundary output.  The
remaining global issue is the state-to-boundary synthesis and the critical
locus \(\mathfrak A_\kappa=0\).

---

## 1. Physical row \(L^2\) norm of the incidence operator

Fix one center record \(r\).

A full two-port state \(\mathfrak s\) compatible with \(r\) contains one
neighbor from each deterministic port class:
\[
s\in\mathcal N_1(r),
\qquad
u\in\mathcal N_2(r).
\]

Because the deterministic role/cross-code refinements only partition the
physical pairs, a fixed ordered neighbor pair \((s,u)\) gives at most
\(M^{o(1)}\) full states after all finite exact-lift/provenance decorations
are restored.

Therefore
\[
\begin{aligned}
\sum_{\mathfrak s}|x_{r,\mathfrak s}|^2
&\ll
M^{o(1)}
m_r^4
\sum_{s\in\mathcal N_1(r)}
\sum_{u\in\mathcal N_2(r)}
m_s^2m_u^2\\
&\le
M^{o(1)}
m_r^4j_r^2.
\end{aligned}
\]
Thus
\[
\boxed{
\sum_{\mathfrak s}|x_{r,\mathfrak s}|^2
\ll
M^{o(1)}
(m_r^2j_r)^2.
}
\tag{5}
\]

Put
\[
a_r=m_r^2j_r.
\]
Then
\[
\sum_ra_r=K_t.
\tag{6}
\]

---

## 2. Distinct-state Gram entries use the aggregate-center codegree

For two distinct full states
\[
\mathfrak s\ne\mathfrak t
\]
on the generic locus, C01 proves
\[
\boxed{
\#\{r:
x_{r,\mathfrak s}x_{r,\mathfrak t}\ne0\}
\le
M^{o(1)}.
}
\tag{7}
\]

The corresponding Gram entry is
\[
G_{\mathfrak s,\mathfrak t}
=
\sum_r
x_{r,\mathfrak s}
\overline{x_{r,\mathfrak t}}.
\tag{8}
\]

By Cauchy over the subpower common-center set,
\[
|G_{\mathfrak s,\mathfrak t}|^2
\ll
M^{o(1)}
\sum_r
|x_{r,\mathfrak s}|^2
|x_{r,\mathfrak t}|^2.
\tag{9}
\]

Sum over all ordered distinct state pairs:
\[
\begin{aligned}
\sum_{\mathfrak s\ne\mathfrak t}
|G_{\mathfrak s,\mathfrak t}|^2
&\ll
M^{o(1)}
\sum_r
\sum_{\mathfrak s\ne\mathfrak t}
|x_{r,\mathfrak s}|^2
|x_{r,\mathfrak t}|^2\\
&\le
M^{o(1)}
\sum_r
\left(
\sum_{\mathfrak s}|x_{r,\mathfrak s}|^2
\right)^2.
\end{aligned}
\tag{10}
\]

Use (5):
\[
\sum_{\mathfrak s\ne\mathfrak t}
|G_{\mathfrak s,\mathfrak t}|^2
\ll
M^{o(1)}
\sum_ra_r^4.
\tag{11}
\]

Since \(a_r\ge0\),
\[
\sum_ra_r^4
\le
\left(\sum_ra_r\right)^4
=
K_t^4.
\]
Hence
\[
\boxed{
\sum_{\mathfrak s\ne\mathfrak t}
|G_{\mathfrak s,\mathfrak t}|^2
\ll
M^{o(1)}K_t^4.
}
\tag{12}
\]

---

## 3. State diagonal needs no codegree theorem

For one state,
\[
G_{\mathfrak s,\mathfrak s}
=
\sum_r|x_{r,\mathfrak s}|^2.
\]

Therefore
\[
\begin{aligned}
\sum_{\mathfrak s}
|G_{\mathfrak s,\mathfrak s}|^2
&\le
\left(
\sum_{\mathfrak s}\sum_r
|x_{r,\mathfrak s}|^2
\right)^2\\
&=
\left(
\sum_r\sum_{\mathfrak s}
|x_{r,\mathfrak s}|^2
\right)^2.
\end{aligned}
\tag{13}
\]

By (5),
\[
\sum_r\sum_{\mathfrak s}|x_{r,\mathfrak s}|^2
\ll
M^{o(1)}
\sum_ra_r^2
\le
M^{o(1)}K_t^2.
\]
Thus
\[
\boxed{
\sum_{\mathfrak s}
|G_{\mathfrak s,\mathfrak s}|^2
\ll
M^{o(1)}K_t^4.
}
\tag{14}
\]

The same-state diagonal is therefore already at the desired edge-\(L^2\)
Hilbert scale.  No matching/diagonal deletion is required for (4).

---

## 4. Schatten-four conclusion

Since
\[
T^*T=(G_{\mathfrak s,\mathfrak t}),
\]
\[
\|T\|_{S_4}^4
=
\|T^*T\|_{HS}^2
=
\sum_{\mathfrak s,\mathfrak t}
|G_{\mathfrak s,\mathfrak t}|^2.
\]

Combine (12) and (14):
\[
\boxed{
\|T\|_{S_4}^4
\ll
M^{o(1)}K_t^4.
}
\tag{15}
\]

This proves (4).

---

## 5. Why this is the correct HBL use of the cross-code

The full state \(\mathfrak s\) may contain

- C02 exact cross-code labels;
- endpoint roles;
- exact lifts;
- target-chord identities;
- ordered boundary data.

None is declared orthogonal in the scalar output.

They are only deterministic coordinates used to define the incidence
relation
\[
r\sim\mathfrak s.
\]

The only orthogonal spaces in (3) are the literal center and full-state
index sets of the incidence operator whose \(S_4\) norm is being estimated.

Thus C08 checkpoint 30's direct-sum warning is respected exactly.

---

## 6. Exceptional Jacobian locus

C01's aggregate-center theorem is generic:
positive-dimensional common-center fibres lie in
\[
\mathfrak A_\kappa=0.
\]

Let
\[
T=T_{\rm gen}+T_{\rm crit}
\]
be the incidence operator split according to whether the relevant distinct
state pair is outside or on this critical relation.

Equation (15) proves the complete bound for the generic pair relation.

No assertion is made here that
\[
T_{\rm crit}
\]
is small.

The remaining local algebraic problem is precisely the fixed bounded-degree
critical hypersurface from C01, not an unknown center fibre.

---

## 7. Relation to the old \(n^2K_t^4\) positive carrier

C02 previously proved
\[
\mathcal E_{H,\nu}^{\rm live}
\ll
M^{o(1)}
n^2K_t^4
\]
by bounding two boundary bucket square masses positively.

Equation (15) shows that **before full-state-to-boundary synthesis**, the
generic center incidence already sits at
\[
M^{o(1)}K_t^4,
\]
i.e. exactly the missing first-prime scale lower than the positive
\(n^2\) carrier.

So the \(n^2\) loss cannot come from generic center synchronization.

It can only come from:

1. the state-to-boundary many-to-one synthesis; or
2. the Jacobian critical locus
   \[
   \mathfrak A_\kappa=0.
   \]

This isolates the remaining cross-boundary problem sharply.

---

## 8. Successor

There are two exact next tasks.

### A. Critical-locus arithmetic
Classify/pay
\[
\mathfrak A_\kappa=0
\]
on the fixed-\(t\), endpoint-disjoint physical root set.

The shortest-theta bounded-degree hypersurface machinery and the B01/C02
exact-line spread are candidate controls.

### B. State-to-boundary synthesis
Let
\[
S:\ell^2(\mathfrak S)\to\ell^2(\partial)
\]
forget the internal target-chord/code coordinates and retain only the
ordered graph boundary.

Do **not** bound \(\|S\|\) by the raw number of states per boundary.

The required estimate is for the composition
\[
ST^*
\]
or its Schatten-four trace, using that two distinct states in one boundary
bucket already have subpower common-center codegree.

A successful estimate must preserve the \(K_t^4\) scale of (15).

No scalar-eighth closure is claimed.
