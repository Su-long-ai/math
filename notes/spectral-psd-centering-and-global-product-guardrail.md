# Spectral branch — PSD centering versus the CP20 negative-axis counterexample, and the global-product guardrail

**Branch:** research/spectral-signed-positive-transfer  
**Status: PROVED scope audit / no-go. The unrestricted scalar eighth remains OPEN.**

Two facts must be kept separate.

1. The exact CP20 integer fixture proves that an old book can have a strictly
   negative double-nonprincipal mean after subtracting the repeated-center
   diagonal and both principal additive/Mellin axes.
2. The centered kernels now used on the spectral branch are genuine Gram
   covariances or orthogonal Fourier energies and therefore cannot become
   negative.

The CP20 fixture does not refute the new PSD centered objects. It proves a
different and equally important statement: **large positive book mass alone
does not force any target-strength lower in those PSD centered objects.**

A second guardrail is also essential. The existing local B09 principal-graph
inverse controls ladder cells with \(\mathcal H_j=1\). The global closed-word
collision instead requires only
\[
\prod_j\mathcal H_j^{(-1)^j}=1.
\]
Nontrivial local holonomies may cancel. Thus local principal sparsity is not
a bound for the global holonomy collision energy.

---

## 1. Why the CP20 centered mean can be negative

For the old CP20 two-axis Fourier table, after removing the true repeated
center diagonal, the double-nonprincipal mean is
\[
A_{Z,Q}
-\frac{A_Q}{p}
-\frac{A_Z}{p-1}
+\frac{A_{\rm all}}{p(p-1)}.
\tag{1}
\]

This is inclusion-exclusion after deleting two Fourier axes. It is not the
quadratic form of one orthogonal projection of a positive vector. Hence it
need not be nonnegative.

The exact repository fixture at \(p=167\) has
\[
A_{Z,Q}=0
\]
and a strictly negative value of (1), with actual original reciprocal-row
weights and true physical records.

Therefore one must never use
\[
\text{positive book mass}
\Longrightarrow
\text{positive double-nonprincipal CP20 mean}.
\tag{2}
\]

---

## 2. The current centered objects are PSD for structural reasons

### Hard-level scalar covariance

\[
K^\circ(t,t')
=
\left\langle
v_t-\frac{R_t}{R_0}v_0,
v_{t'}-\frac{R_{t'}}{R_0}v_0
\right\rangle.
\]

Hence for every coefficient vector \(a_t\),
\[
\sum_{t,t'}a_t\overline{a_{t'}}K^\circ(t,t')\ge0.
\tag{3}
\]

### Physical common-anchor covariance

\[
m^\circ(t,t')
=
\langle u_t^\circ,u_{t'}^\circ\rangle_{\ell^2(\Omega)},
\]
so likewise
\[
\sum_{t,t'}a_t\overline{a_{t'}}m^\circ(t,t')\ge0.
\tag{4}
\]

### Reversed cycle-holonomy centered energy

For one weighted cycle family,
\[
\mathcal P_{\rm rev}
-\frac{\mathcal M^2}{p-1}
=
\frac1{p-1}
\sum_{\chi\ne1}|S(\chi)|^2
\ge0.
\tag{5}
\]

Thus none of (3)--(5) can exhibit the CP20 negative-axis phenomenon.

---

## 3. What the CP20 fixture still proves against an automatic source lower

Nonnegativity is not a lower bound.

A positive physical source may lie almost entirely in the principal
direction of a Gram decomposition, or may have a nearly uniform native
holonomy distribution. In those cases the centered PSD energy can be zero
or power-small while the original positive mass is large.

For the cycle source this is exact. If
\[
W(z)=\frac{\mathcal M}{p-1}
\qquad
(z\in\mathbf F_p^\times),
\tag{6}
\]
then
\[
\mathcal P_{\rm rev}
=
\frac{\mathcal M^2}{p-1}
\]
and
\[
\boxed{
\frac1{p-1}\sum_{\chi\ne1}|S(\chi)|^2=0.
}
\tag{7}
\]

So the remaining source arrow cannot follow from positivity, bounded fibres,
or the existence of many modes alone.

The CP20 fixture is a genuine physical warning that such failed centered
transfers are not merely artificial Fourier countermodels.

---

## 4. Local principal-cell sparsity is not global holonomy sparsity

For two parallel closed chains the local ladder holonomies satisfy
\[
\mathcal H_j
=
\frac{h_jh'_j}{v_jv_{j+1}}.
\]

The proved alternating factorization is
\[
\boxed{
\prod_j\mathcal H_j^{(-1)^j}
=
\mathfrak h(\mathcal C)\mathfrak h(\mathcal C').
}
\tag{8}
\]

Therefore the global principal selector is
\[
\boxed{
\mathfrak h(\mathcal C)\mathfrak h(\mathcal C')=1.
}
\tag{9}
\]

Every all-cell-principal pair,
\[
\mathcal H_j=1\quad\forall j,
\]
satisfies (9), but the converse is false in general.

For example any tuple of nonunit local values satisfying
\[
\prod_j z_j^{(-1)^j}=1
\tag{10}
\]
is globally principal although no \(z_j\) need equal \(1\).

Consequently the one-cell KST theorem and the cyclic all-cell-principal
rank-one inverse control only the subfamily
\[
\{\mathcal H_j=1\ \forall j\}
\subsetneq
\{\mathcal H_{\rm alt}=1\}.
\tag{11}
\]

They cannot by themselves bound
\[
\sum_zW(z)^2
\]
or \(R_{\rm cyc}\).

---

## 5. Exact surviving global problem

The global collision is
\[
\sum_zW(z)^2
=
\frac1{p-1}\sum_\chi|S(\chi)|^2.
\tag{12}
\]

Equivalently, on a pair of chains it is a multiplicative product-energy
condition on all local cell holonomies:
\[
\prod_j\mathcal H_j^{(-1)^j}=1.
\tag{13}
\]

A valid successor must therefore see the **joint multi-cell product law**.
A theorem which fixes one cell, or even rules out local principal holonomy
at every cell separately, is insufficient because nonprincipal local values
can cancel around the cycle.

This sharply separates two inverse problems:

- **local principal inverse:** already reduced to rank-one B09
  correspondences;
- **global collision inverse:** still open and must control multiplicative
  product energy across the whole physical closed word.

---

## 6. The upper side remains compatible

The complete all-\(\delta\) Hilbert placement on this branch gives
\[
\|K_{\rm all-\delta}\otimes I_{\mathsf H}\|
\ll M^{o(1)}n^{-1}
\]
for any retained Hilbert coefficient and unit B09 decoration, once the
source is genuinely inside the full-frequency relation.

So the unresolved issue is not the upper estimate.

It is the lower/source statement:
\[
\boxed{
\text{original positive scalar excess}
\longrightarrow
\text{target-strength centered global closed-word energy}.
}
\tag{14}
\]

Equation (7) shows that (14) is false without additional physical geometry.

---

## 7. Correct next alternatives

The remaining spectral route now has only three genuinely different ways
forward.

1. **Multi-cell product-energy theorem.**  
   Prove that a large physical closed carrier cannot have near-uniform
   \(\mathfrak h\)-distribution unless it lies on an already-paid exact
   carrier.

2. **High-entropy payment.**  
   Treat \(R_{\rm cyc}\asymp p\) by an independent physical theorem
   (rational-Haar / exact-rational / incidence) which acts on the same
   original weighted closed carrier.

3. **Direct scalar-to-Hilbert covariance placement.**  
   Route the original scalar excess into the centered hard-level/common-
   anchor Hilbert block before holonomy Fourier selection, so no large
   nonprincipal mode has to be extracted first.

The CP20 counterexample and the global factorization jointly rule out
another round of generic positive book Parseval or one-cell principal
counting.

**Unrestricted scalar eighth remains OPEN.**
