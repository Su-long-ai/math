# C08 checkpoint 12 — every scalar power failure yields a balanced fixed-voltage successor

**Status: PROVED quantitative inverse composition.**

This checkpoint composes four already-proved, correctly typed steps:

1. C08 endpoint-disjoint exact-level localization;
2. C04 row-normalized cross-code wedge amplification;
3. C01 common-boundary Cauchy amplification;
4. C01 physical fixed-voltage selection and weighted prefix-load dichotomy.

The output is a clean quantitative fork with no hidden row, exact-level, or
voltage normalization loss.

> If the actual endpoint-disjoint scalar residual exceeds the target by a
> fixed power \(n^\delta\), then on one genuine fixed-\((p,t,H)\) physical
> carrier one gets either
>
> - a fixed crossed edge supporting a weighted return book of mass
>   \(n^{4\delta-o(1)}\), or
> - \(n^{4\delta-o(1)}\) pairwise crossed-edge-disjoint fixed-voltage closed
>   words.

This gives the correct polynomial scale for the two remaining structural
successors.

## 1. Start from the actual endpoint-disjoint failure

Use C08 checkpoint 11.

If
\[
\sum_{t\ne0}D_t\ge n^{3+\delta-o(1)},
\]
then one exact nonzero level \(t_*\) satisfies
\[
A_{t_*}\ge n^{1+\delta-o(1)}
\]
and, more importantly,
\[
\boxed{
S:=D_{t_*}\ge n^{2+2\delta-o(1)}.
}
\tag{1}
\]

Here \(S\) is already the genuine endpoint-disjoint, different-row,
row-normalized mass. Shared-root mass has been removed before (1).

## 2. Cross-code wedge amplification

C04 checkpoint 12 gives
\[
\mathcal P_{\rm cross}
\ge
\frac{S^2}{M^{o(1)}n^2}-M^{o(1)}S.
\]

Insert (1). The quadratic term dominates the linear term by a fixed power,
so
\[
\boxed{
\mathcal P_{\rm cross}
\ge
n^{2+4\delta-o(1)}.
}
\tag{2}
\]

C02's deterministic two-port split retains a fixed positive fraction as
genuine physical length-two multi-level B04 walks with the exact original
reciprocal row weights. Write the retained walk mass as \(\mathcal P\);
then
\[
\boxed{
\mathcal P\ge n^{2+4\delta-o(1)}.
}
\tag{3}
\]

## 3. Common-boundary amplification

C01's weighted common-boundary theorem gives
\[
\Theta
\ge
\frac{\mathcal P^2}{n^2}
-
\mathcal P.
\]

Using (3), the first term dominates, hence
\[
\boxed{
\Theta
\ge
n^{2+8\delta-o(1)}.
}
\tag{4}
\]

Every term in \(\Theta\) is an actual ordered closed four-edge B04 word,
including same-center and repeated-root words. C03 checkpoint 34 proves that
these support conflicts do not invalidate the physical multi-level voltage.

## 4. Select one genuine physical voltage

Every closed word has one actual modular multi-level voltage
\[
H\in\mathbf F_p.
\]

C01's heavy fixed-voltage theorem partitions
\[
\Theta=\sum_{H\in\mathbf F_p}\Theta_H.
\]

On the active first-prime scale
\[
p=n^{2+o(1)}.
\]

Therefore some \(H_*\) has
\[
\Theta_{H_*}
\ge
\Theta/p.
\]
Using (4),
\[
\boxed{
\Theta_{H_*}
\ge
n^{8\delta-o(1)}.
}
\tag{5}
\]

This step is a partition by a real physical invariant, not an auxiliary
Fourier average.

Consequently
\[
1_{\{\mathcal V_{\rm ml}=H_*\}}
=
\frac1p\sum_{\xi\in\mathbf F_p}
e_p\!\bigl(\xi(\mathcal V_{\rm ml}-H_*)\bigr)
\]
is a genuine physical projector on the selected carrier. Thus the C08
voltage-normalization obstruction is fully respected.

## 5. Balance the prefix-load dichotomy

Inside the fixed-\(H_*\) family define the exact weighted crossed-edge load
\[
L(e)=
\sum_{\substack{C:\ e\in E(C)\\
\mathcal V_{\rm ml}(C)=H_*}}
w(C).
\]

C01 proves that for every threshold \(\Lambda>0\), either

1. some physical crossed edge \(e_*\) has
   \[
   L(e_*)\ge\Lambda,
   \]
   or
2. greedy deletion gives at least
   \[
   \Theta_{H_*}/(4\Lambda)
   \]
   pairwise crossed-edge-disjoint fixed-\(H_*\) words.

Choose
\[
\boxed{
\Lambda=n^{4\delta}.
}
\tag{6}
\]

Then by (5) we obtain the balanced fork:

### A. Fixed-edge return book
\[
\boxed{
L(e_*)\ge n^{4\delta-o(1)}.
}
\tag{7}
\]

### B. Edge-disjoint fixed-voltage packing
\[
\boxed{
K\ge n^{4\delta-o(1)}.
}
\tag{8}
\]

No choice of a vanishingly small or near-\(p\) threshold is required; both
successors retain a polynomial amount of structure.

## 6. Spectral data available on either branch

C01's all-row voltage/quotient theorem proves that on a genuine
fixed-voltage carrier, for one physical source chord,
\[
\zeta=\frac{\delta}{\alpha-1},
\qquad
\nu=\frac{\lambda}{\mu}
\]
has target fibre at most \(32\) across **all target rows**.

Therefore the real \((\xi,\chi)\) transform satisfies
\[
\sum_{c,\chi,\xi}
\|\mathcal T_{\chi,\xi}(c)\|^2
\le
\frac{32}{p}
\sum_{c,d}\|a_{c,d}\|^2
\]
whenever the closing-edge coefficient has been placed without prefix-copy
loss.

Hence:

- branch B removes prefix replication by physical edge-disjointness;
- branch A isolates prefix replication into one fixed physical crossed edge.

The old target-row / \(\delta\)-slice forward-copy obstruction is gone on
both branches; it is absorbed by the joint \((\zeta,\nu)\) transform.

## 7. What remains open

The two successors require different endgames.

### Branch B — edge-disjoint words

Carrier placement is clean. What remains is to reconnect the signed
\((\xi,\chi)\) edge transform to the scalar inverse lower bound without a
new tensor-flattening or prefix-synthesis loss.

### Branch A — fixed-edge book

The closing edge is frozen, so the variation lies entirely in return
prefixes. The correct tools are:

- B04 fixed-boundary return germ / multiplier trackers;
- C02 fixed-prefix/fixed-voltage closing fibres;
- B03 path-code near-injectivity;
- A05 rooted/two-center structure if physical roots are heavily reused.

No unrestricted row-pair or prefix sum should be reintroduced.

## 8. Updated C08 frontier

The scalar inverse now reaches one of two polynomially large, fully physical
objects at exponent \(4\delta\):

\[
\boxed{
\text{endpoint-disjoint scalar failure}
\Longrightarrow
\begin{cases}
\text{fixed crossed-edge fixed-voltage return book},\\
\text{edge-disjoint fixed-voltage closed-word packing}.
\end{cases}
}
\]

Every step retains the original reciprocal row weights and uses a genuine
physical voltage projector only after the fixed voltage has been selected.

The next C08 pass should independently close or refute one of these two
balanced successors rather than reopening row/exact-level normalization.
