# C02 checkpoint — joint-cell mass depends on covariance edge L2, not ambient record J

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED edge-energy tightening and intrinsic small-row inverse. Scalar eighth remains OPEN.

The current live joint-collision upper uses
\[
J_t^4
\]
for the fixed-cell center/outer mass.  This is still too coarse even after
restricting \(J_t\) to the active record support: a heavy active record may
have only a tiny amount of genuine endpoint-disjoint covariance attached to
it.

The fixed-center pair-state proof actually sees a smaller quantity.

Let \(E_t\) be the live ordered endpoint-disjoint different-row covariance
graph at the selected exact level \(t\).  Give a record
\[
q
\]
its true reciprocal-row weight
\[
m_q=\frac1{N_{g(q)}}.
\]
Thus
\[
D_t=\sum_{(q,r)\in E_t}m_qm_r.
\tag{1}
\]

Define the genuine covariance edge \(L^2\) energy
\[
\boxed{
K_t
:=
\sum_{(q,r)\in E_t}
(m_qm_r)^2.
}
\tag{2}
\]

Then every live physical joint word cell satisfies
\[
\boxed{
M_{H,\nu}
\ll
M^{o(1)}K_t^2.
}
\tag{3}
\]
Consequently
\[
\boxed{
\mathcal E_{H,\nu}^{\rm live}
\ll
M^{o(1)}
B_t^{*\,2}J_t^{*\,2}K_t^2.
}
\tag{4}
\]

This strictly strengthens the previous
\[
B_t^{*\,2}J_t^{*\,6}
\]
because
\[
K_t\le J_t^{*\,2}.
\]

More importantly, concentration in \(K_t\) is intrinsically carried by
actual bad covariance edges.  It cannot be caused by dormant or
low-interaction records.

---

## 1. Neighbor square mass at one center

For an active record \(q\), define
\[
j_q
=
\sum_{r:(q,r)\in E_t}m_r^2.
\tag{5}
\]

Then
\[
\boxed{
K_t
=
\sum_qm_q^2j_q.
}
\tag{6}
\]

Indeed both sides are
\[
\sum_{(q,r)\in E_t}m_q^2m_r^2.
\]

The two C02 ports only restrict the endpoint-disjoint neighbor set further.
If
\[
\mathcal N_1(q),\mathcal N_2(q)
\subseteq
\{r:(q,r)\in E_t\}
\]
are the two retained port-neighbor classes, put
\[
j_{q,i}
=
\sum_{r\in\mathcal N_i(q)}m_r^2.
\]
Then
\[
j_{q,i}\le j_q.
\tag{7}
\]

---

## 2. Pair-state L2 norm is \(j_q\), not global \(J_t\)

Fix a full center record \(q\).

A two-port outer pair state is
\[
u=(s_1,s_2),
\qquad
s_i\in\mathcal N_i(q),
\]
with product weight
\[
F_q(u)=m_{s_1}m_{s_2}.
\tag{8}
\]

Its square norm is
\[
\begin{aligned}
\|F_q\|_2^2
&=
\sum_{s_1\in\mathcal N_1(q)}
\sum_{s_2\in\mathcal N_2(q)}
m_{s_1}^2m_{s_2}^2\\
&=
j_{q,1}j_{q,2}\\
&\le
j_q^2.
\end{aligned}
\]
Hence
\[
\boxed{
\|F_q\|_2\le j_q.
}
\tag{9}
\]

This is the exact local norm that was previously enlarged to \(J_t^*\).

---

## 3. Fixed joint cell sums to \(K_t^2\)

Fix two full centers
\[
q,\bar q
\]
and one physical joint word cell
\[
(H,\nu).
\]

The completed C02/C07 voltage/phase pair-state theorem gives two-sided
degree
\[
M^{o(1)}
\]
for the adjacency graph between the two outer pair-state sets.

Schur therefore gives
\[
\boxed{
\sum_{\substack{u\sim v\\(H,\nu)\ {\rm fixed}}}
F_q(u)F_{\bar q}(v)
\ll
M^{o(1)}j_qj_{\bar q}.
}
\tag{10}
\]

The repeated center weights in one four-edge word are
\[
m_q^2m_{\bar q}^2.
\]

Summing the centers:
\[
\begin{aligned}
M_{H,\nu}
&\ll
M^{o(1)}
\sum_{q,\bar q}
m_q^2m_{\bar q}^2j_qj_{\bar q}\\
&=
M^{o(1)}
\left(
\sum_qm_q^2j_q
\right)^2.
\end{aligned}
\]
By (6),
\[
\boxed{
M_{H,\nu}
\ll
M^{o(1)}K_t^2.
}
\tag{11}
\]

This proves (3).

No ambient active record outside a genuine covariance edge enters (11).

---

## 4. Joint collision upper

The total live word mass is still bounded by the active-support two-port
Hilbert--Schmidt estimate
\[
\Theta_{\rm all}
\ll
M^{o(1)}
B_t^{*\,2}J_t^{*\,2}.
\tag{12}
\]

Therefore
\[
\begin{aligned}
\mathcal E_{H,\nu}^{\rm live}
&=
\sum_{H,\nu}M_{H,\nu}^2\\
&\le
\left(\max_{H,\nu}M_{H,\nu}\right)
\sum_{H,\nu}M_{H,\nu}\\
&\ll
M^{o(1)}
K_t^2
B_t^{*\,2}J_t^{*\,2}.
\end{aligned}
\]
Thus
\[
\boxed{
\mathcal E_{H,\nu}^{\rm live}
\ll
M^{o(1)}
B_t^{*\,2}J_t^{*\,2}K_t^2.
}
\tag{13}
\]

Since
\[
j_q\le J_t^*,
\]
(6) gives
\[
K_t\le J_t^{*\,2},
\]
so (13) recovers and strengthens
\[
B_t^{*\,2}J_t^{*\,6}.
\]

---

## 5. Incidence floor for \(K_t\)

Let
\[
E_{\rm phys}=|E_t|
\]
be the number of ordered live covariance edges.

Cauchy gives
\[
D_t^2
\le
E_{\rm phys}\,K_t.
\tag{14}
\]

The active fixed-level record set has at most
\[
M^{o(1)}n^2
\]
vertices, so
\[
E_{\rm phys}\le M^{o(1)}n^4.
\]
Hence
\[
\boxed{
K_t
\ge
M^{-o(1)}
\frac{D_t^2}{n^4}.
}
\tag{15}
\]

Thus \(D_t^2/n^4\) is the true uniform-edge floor.

At the simultaneous incidence floors
\[
B_t^*\asymp D_t/n,\qquad
J_t^*\asymp D_t/n^2,\qquad
K_t\asymp D_t^2/n^4,
\]
the new upper (13) is
\[
\frac{D_t^2}{n^2}
\frac{D_t^2}{n^4}
\frac{D_t^4}{n^8}
=
\frac{D_t^8}{n^{14}},
\]
so the same irreducible \(n^2\) gap remains on the fully uniform branch.
The improvement is structural on the concentrated branch.

---

## 6. Edge concentration gives a genuine small-row bad pair

Suppose
\[
\boxed{
K_t
>
n^\varepsilon
\frac{D_t^2}{n^4}.
}
\tag{16}
\]

Because
\[
K_t
=
\sum_{e\in E_t}w_e^2,
\qquad
D_t=\sum_{e\in E_t}w_e,
\qquad
w_{(q,r)}=m_qm_r,
\]
we have
\[
K_t
\le
\left(\max_{e\in E_t}w_e\right)D_t.
\]
Therefore some genuine endpoint-disjoint covariance edge
\[
(q,r)\in E_t
\]
satisfies
\[
\boxed{
m_qm_r
\ge
\frac{K_t}{D_t}
>
n^\varepsilon\frac{D_t}{n^4}.
}
\tag{17}
\]

On the selected hard level,
\[
D_t\ge n^{2+2\delta-o(1)}.
\]
Thus
\[
m_qm_r
\ge
n^{-2+2\delta+\varepsilon-o(1)}.
\tag{18}
\]

Hence at least one endpoint of this **actual bad edge** obeys
\[
\boxed{
m_q
\ge
n^{-1+\delta+\varepsilon/2-o(1)}.
}
\tag{19}
\]

Equivalently its original score-row population satisfies
\[
\boxed{
N_{g(q)}
\le
n^{1-\delta-\varepsilon/2+o(1)}.
}
\tag{20}
\]

So edge-energy concentration forces a strictly sublinear genuine first-prime
row containing a record that already has an endpoint-disjoint bad neighbor.

This is stronger than deriving a small row from ambient \(J_t^*\), because
the row is automatically attached to the live scalar obstruction.

---

## 7. Effective edge-support inverse

Equation (14) may be rewritten as
\[
\boxed{
\frac{D_t^2}{K_t}
\le
|E_t|.
}
\tag{21}
\]

The left side is the effective support size of the weighted covariance edge
measure.

Under (16),
\[
\boxed{
\frac{D_t^2}{K_t}
<
n^{4-\varepsilon}.
}
\tag{22}
\]

Thus the concentrated branch is genuinely an edge-support deficit:
the bad covariance mass occupies a power-smaller subset of the possible
ordered record pairs.

No isolated-record explanation remains.

---

## 8. Updated intrinsic split

Future joint-collision work should use the three active quantities
\[
B_t^*,\qquad J_t^*,\qquad K_t.
\]

The sharp structural branches are:

### Uniform-edge branch
\[
K_t
\le
n^{o(1)}D_t^2/n^4.
\]
The fixed joint-cell mass is already at its minimal edge-incidence scale.
The missing \(p^{-1}\) must be spectral/monodromy.

### Edge-concentrated branch
\[
K_t
>
n^\varepsilon D_t^2/n^4.
\]
Then there is a genuine endpoint-disjoint bad edge with a strictly sublinear
row as in (20), and the effective bad-edge support is \(<n^{4-\varepsilon}\).

This is the correct place to invoke C01/B01 small-row phase-or-lift structure:
the small row is no longer an ambient artefact.

---

## 9. Successor

On the edge-concentrated branch, dyadically localize the two row populations
\[
N_g\asymp G,\qquad N_h\asymp H
\]
on a subfamily carrying a fixed-power fraction of \(K_t\).

Then combine

1. the product lower forced by (17);
2. C01's already-paid \(GH\ge n^{1+o(1)}\) reverse-fan box;
3. the live small-row restriction \(GH<n^{1+o(1)}\);
4. the exact B01 phase-or-lift / C02 row-difference labels.

A contradiction, if available, must now occur on an actual covariance edge,
not on an ambient record.

No scalar-eighth closure is claimed.
