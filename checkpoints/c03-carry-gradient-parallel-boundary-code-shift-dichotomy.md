# C03 checkpoint 111 — exact carry is a column gradient; parallel-boundary multicarry reduces to broad synchronized code shift or the pair-critical locus

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED typing reduction for the C02 fixed-label multicarry short-cycle successor. Scalar eighth remains OPEN.

The newest broad-carry inverse now supplies, on one frozen root-private CRT strip,

- one fixed native q-shift \(\tau_*\);
- one fixed physical relative word label
  \[
  g_*=(H_*,\nu_*);
  \]
- fixed-power many distinct exact horizontal differences
  \[
  D=d_{\tau_*}+pq\,\kappa;
  \]
- for every selected \(D\), a \(K^{1-o(1)}\)-sized matching of actual outer words in the same \(g_*\)-cell.

C02 compresses these matchings to either

1. two different carry colours using the same ordered physical boundary-root pair; or
2. a bounded even boundary cycle whose alternating exact carry sum is
   \[
   \Omega=pq\,m.
   \]

This checkpoint supplies the exact integration rules for both outputs.

The main conclusions are:

\[
\boxed{
D(C)=pq\bigl(T(C+\tau)-T(C)\bigr)
}
\]
for one common rational/integer CRT lift potential \(T\);

\[
\boxed{
D(C)-D(C')
=
pq\,\Delta_{C,C'}\nabla_\tau T,
}
\]
so C03 checkpoint 110's nonzero carry cocycle is literally curvature of one scalar lift graph;

but the C02 cycle is a cycle in the **outer physical boundary graph**, not in the q-column graph, so its \(\Omega\) does not telescope merely from this gradient representation.

For the parallel-boundary branch, global root privacy fixes the complete outer records and roles. C01's generic rank-six theorem then gives:

\[
\boxed{
(\text{outer state},\tau,\delta,H,\nu)\text{ fixed}
\Longrightarrow
M^{o(1)}
\text{ center pairs}
}
\]
off the bounded-degree pair-critical locus.

Therefore a polynomial family of distinct exact carries over one fixed
\[
(\tau,H,\nu,a,b)
\]
must split into:

- a polynomial menu of distinct synchronized C02 code shifts
  \[
  \delta=\mathcal C(r)-\mathcal C(r'),
  \]
  with bounded charge; or
- polynomial occupancy of the explicit C01 pair-Jacobian critical locus.

Thus the parallel-boundary alternative is no longer an untyped carry collision.

---

## 1. One common CRT lift potential

Use C03 checkpoint 110.

Fix the p-row \(i\). Choose the additive CRT representatives
\[
a_i\equiv i\pmod p,\qquad a_i\equiv0\pmod q
\]
and
\[
b_C\equiv0\pmod p,\qquad b_C\equiv C\pmod q,
\qquad 0\le b_C<pq.
\]

Every exact upper score in the frozen strip is
\[
s_C=a_i+b_C+pqL_C.
\tag{1}
\]

Define the normalized exact lift potential
\[
\boxed{
T(C)
=
L_C+\frac{b_C}{pq}
=
\frac{s_C-a_i}{pq}.
}
\tag{2}
\]

This is rational-valued; its denominator divides \(q\), and \(pqT(C)\) is an integer after the fixed row offset is restored.

For the companion p-row \(i'\), checkpoint 110 gives
\[
L'_C=L_C-\ell_0.
\]
Hence its normalized potential is
\[
T'(C)=T(C)+\text{constant}.
\tag{3}
\]

So all first and higher discrete differences of \(T\) are identical on the two shores.

---

## 2. Exact horizontal carry is the fixed-\(\tau\) gradient

Take one native q-shift
\[
\tau\ne0.
\]

For every occupied directed center edge
\[
C\longrightarrow C+\tau
\]
in the fixed-\(\tau\) matching, its literal exact horizontal score difference is
\[
D(C)
=
s_{C+\tau}-s_C.
\]

Using (2),
\[
\boxed{
D(C)
=
pq\bigl(T(C+\tau)-T(C)\bigr).
}
\tag{4}
\]

Thus the broad exact-carry family is exactly the value set of one discrete derivative
\[
\nabla_\tau T(C)=T(C+\tau)-T(C).
\tag{5}
\]

The usual residue form
\[
D(C)=d_\tau+pq\,\kappa_C
\tag{6}
\]
is just the integer decomposition of the same derivative into its canonical CRT residue and its lift increment.

There are not independent carry functions on the two p-row shores.

---

## 3. The checkpoint-110 cocycle is the second difference of the same potential

Take two fixed-\(\tau\) center edges based at \(C,C'\).

Then
\[
\begin{aligned}
D(C)-D(C')
&=
pq\Bigl(
T(C+\tau)-T(C)
-T(C'+\tau)+T(C')
\Bigr).
\end{aligned}
\]

Therefore
\[
\boxed{
\frac{D(C)-D(C')}{pq}
=
\Delta_{C,C'}\nabla_\tau T.
}
\tag{7}
\]

For the corresponding q-additive quadruple
\[
(C+\tau)+C'=C+(C'+\tau),
\]
checkpoint 110 writes the exact defect as
\[
pq(\omega+\Delta_2L).
\]

Equation (7) shows these are the same object:
\[
\boxed{
\omega+\Delta_2L
=
\Delta_{C,C'}\nabla_\tau T.
}
\tag{8}
\]

So the nonzero broad-carry cross term from C02 is literally nonzero discrete curvature of the one common exact lift graph.

This is a useful simplification: no new second-lift object is required.

---

## 4. Important no-go: the C02 outer-boundary cycle is not a column cycle

C02's short-cycle theorem constructs a cycle in a bipartite graph whose vertices are **physical outer boundary roots / outer leaves**.

Its edge colours are exact carries
\[
D(C_j)
\]
coming from different center pairs.

The cycle incidence says that consecutive **outer words** share an outer boundary vertex.

It does **not** say that their center q-columns satisfy
\[
C_{j+1}=C_j+\tau
\]
or any other column-chain relation.

Therefore the alternating cycle sum
\[
\Omega
=
D(C_1)-D(C_2)+\cdots-D(C_{2\ell})
\tag{9}
\]
is
\[
pq\sum_{j=1}^{2\ell}(-1)^{j+1}\nabla_\tau T(C_j),
\tag{10}
\]
but there is no legitimate telescoping of the right side.

In particular:

\[
\boxed{
\text{outer-boundary closed cycle}
\not\Longrightarrow
\Omega=0.
}
\tag{11}
\]

Any proof of \(m=0\) must use an additional relation coupling the outer boundary graph to the center columns / exact lift potential.

This prevents an invalid “carry is a gradient, therefore every cycle has zero holonomy” shortcut.

---

## 5. Root privacy upgrades a repeated physical boundary to a fixed full outer state

Now consider C02's parallel-boundary alternative.

Suppose two or more selected carry colours use the same ordered physical boundary-root pair
\[
(a,b).
\]

The canonical synchronized book is globally root-private: every physical root belongs to one book leaf, apart from the explicitly shared role which is already fixed.

Therefore the boundary root \(a\) identifies its unique left outer leaf \(s\) and its root role; likewise \(b\) identifies the right outer leaf \(u\) and its role.

Hence
\[
\boxed{
(a,b)\text{ fixed}
\Longrightarrow
(s,u,\text{target-chord roles})\text{ fixed}.
}
\tag{12}
\]

So a parallel-boundary multicarry family is actually a family of center pairs
\[
e=(r,r')
\]
with

- the same two physical target chords / outer state;
- the same native shift \(\tau_*\);
- the same genuine relative word label \((H_*,\nu_*)\);
- different literal exact differences \(D(e)\).

This is much more rigid than merely sharing two graph roots.

---

## 6. Insert C01's rank-six pair theorem

For one center record let
\[
\mathcal C(r)=(-\Psi(r),\Sigma(r),\Tau(r)).
\]

For an ordered center pair put
\[
\boxed{
\delta(e)
=
\mathcal C(r)-\mathcal C(r').
}
\tag{13}
\]

C01's newest pair theorem proves, for fixed outer target-chord data and outside one bounded-degree pair-critical locus,
\[
\boxed{
\tau,\delta,H,\nu\text{ fixed}
\Longrightarrow
O_P(1)
\text{ center-pair residue states}.
}
\tag{14}
\]

Restoring literal physical provenance costs only \(M^{o(1)}\).

Apply (14) to the fixed outer state supplied by (12).

For a parallel-boundary family \(\mathcal F_\beta\) on one
\[
\beta=(a,b)
\]
and one
\[
(\tau_*,H_*,\nu_*),
\]
write
\[
\mathcal F_\beta^{\rm gen}
\]
for the pairs outside the pair-critical locus.

Then for every fixed code shift \(\delta_0\),
\[
\boxed{
\#\{e\in\mathcal F_\beta^{\rm gen}:
\delta(e)=\delta_0\}
\le
M^{o(1)}.
}
\tag{15}
\]

Therefore
\[
\boxed{
\#\{\delta(e):
e\in\mathcal F_\beta^{\rm gen}\}
\ge
M^{-o(1)}
|\mathcal F_\beta^{\rm gen}|.
}
\tag{16}
\]

Since different selected colors have different exact carries, the same conclusion holds for any polynomial multicarry subfamily.

---

## 7. Exact parallel-boundary dichotomy

Let
\[
R_\beta
=
\#\{D:
\text{the selected }D\text{-matching uses boundary }\beta\}.
\]

Assume
\[
R_\beta\ge K^\rho
\]
for some fixed \(\rho>0\).

Split the corresponding center pairs into generic and pair-critical sectors.

Then one of the following holds.

### A. Broad synchronized code-shift fan

At least half are generic. By (16),
\[
\boxed{
\#\{\delta(e)\}
\ge
K^{\rho-o(1)}.
}
\tag{17}
\]

Thus one fixed
\[
(\text{outer state},\tau_*,H_*,\nu_*)
\]
supports polynomially many distinct exact C02 code shifts and polynomially many distinct literal carries.

Each fixed \(\delta\) has only subpower charge.

### B. Pair-critical concentration

At least half lie on
\[
\boxed{
\det(D\phi(r)-D\phi(r'))=0,
}
\tag{18}
\]
together with the standard one-center rank-drop / pole / zero-phase exceptional charts.

This is an explicit bounded-degree algebraic carrier in the center-pair variables.

Thus:

\[
\boxed{
\text{parallel-boundary polynomial multicarry}
\Longrightarrow
\text{broad }\delta
\quad\text{or}\quad
\text{pair-critical algebraic concentration}.
}
\tag{19}
\]

There is no third generic fixed-\(\delta\) large-fibre lane.

---

## 8. Relation to the existing code-shift energy theorem

C01 also proves on a \(K\)-leaf same-level book
\[
\sum_\delta m(\delta)^2
\le
M^{o(1)}K^3,
\tag{20}
\]
because the single-record code potential has bounded physical fibre.

Equation (20) does not by itself pay the broad-\(\delta\) fan in (17): \(\delta\) is a deterministic edge label, not a free spectral coordinate.

But it gives the correct next Hilbert scale.

The parallel-boundary branch should now be attacked by one of:

1. a joint \((D,\delta)\) stability theorem;
2. a cross-prime theorem showing broad \(\delta\) at fixed
   \[
   (\tau,H,\nu,\text{outer state})
   \]
   produces an exact bounded-degree carrier;
3. direct payment of the pair-critical locus (18).

No additional fixed-\((\tau,H,\nu,\delta)\) fibre theorem is needed.

---

## 9. Short-cycle branch remains genuinely characteristic-zero

If the support is simple, C02 produces a bounded even outer-boundary cycle.

Equation (10) shows its exact carry holonomy is a bounded alternating sum of samples of the same gradient \(\nabla_\tau T\), but not a telescoping sum.

Therefore the two cases remain genuinely distinct:

\[
\boxed{
m\ne0:
\text{ nonzero characteristic-zero lift curvature sampled on a word cycle};
}
\]

\[
\boxed{
m=0:
\text{ bounded additive relation among distinct gradient values}.
}
\]

The correct next arithmetic theorem must use the common word label / outer incidence to constrain those gradient samples.

---

## 10. Verdict

**PROVED**
- exact carry is the fixed-\(\tau\) discrete derivative of one common CRT lift potential;
- checkpoint-110 curvature is the second difference of that potential;
- C02's outer-boundary cycle is not a column-potential cycle, so no automatic telescoping is legal;
- a polynomial parallel-boundary multicarry family forces broad synchronized code shift \(\delta\) or polynomial occupancy of the C01 pair-critical locus.

**NEXT**
1. pay/classify the pair-critical branch;
2. on the generic branch, couple broad \((D,\delta)\) variation before code-shift synthesis;
3. on the simple-support branch, classify nonzero lift-curvature short cycles.
