# C01 checkpoint — arbitrary even-cycle cofactor-character holonomy has an \(n^{-1}\) weighted trace gain

**Status: PROVED signed physical-support theorem. Scalar eighth integration remains OPEN.**

This checkpoint combines two already-proved ingredients on the owner-routed
four-state carrier:

1. a power-heavy matched \((\tau,c)\) cell forces a bounded even cycle of
   **actual physical conditional states**;
2. C05 proves that the genuine normalized original-row coordinate
   \[
   r(q)=\frac{g(q)}{j(q)^2}
   \]
   has fixed-fibre conditional mass
   \[
   \sup_\rho\sum_{q:r(q)=\rho}b_q
   \le n^{-1+o(1)}.
   \]

For one A04-crossed edge from a source conditional state \(q\) to a target
state \(s\), B09's first physical cofactor phase satisfies
\[
\boxed{
\lambda(q,s)
=
\frac{j(s)}{j(q)}
\frac{r(s)-r(q)}{r(q)}.
}
\tag{1}
\]

Thus, after diagonal unitary conjugation, the physical character kernel is
simply
\[
\boxed{
\chi(r(s)-r(q)).
}
\tag{2}
\]

The main result below is an arbitrary-\(2k\) extension of the previously
proved \(C_4\) holonomy estimate.

Let \(E\) be **any** physical bipartite support on the live
\(r(s)\ne r(q)\) branch.  No completeness, random support, fixed codegree,
or Cartesian-product hypothesis is assumed.

Put positive vertex masses \(b_q,b'_s\), with
\[
\mu_L=\sum_qb_q,\qquad
\mu_R=\sum_sb'_s,
\]
and fixed-\(r\) caps
\[
\alpha_L
=
\sup_\rho\sum_{q:r(q)=\rho}b_q,
\qquad
\alpha_R
=
\sup_\rho\sum_{s:r(s)=\rho}b'_s.
\]

Define
\[
T_\chi(q,s)
=
1_E(q,s)\sqrt{b_qb'_s}\,\chi(\lambda(q,s)).
\tag{3}
\]

Then for every fixed integer \(k\ge2\),
\[
\boxed{
\frac1{p-1}\sum_\chi
\|T_\chi\|_{S_{2k}}^{2k}
\le
\alpha_R\,\mu_L^k\mu_R^{k-1}
+
\alpha_L\,\mu_L^{k-1}\mu_R^k.
}
\tag{4}
\]

For the genuine C01/C05 conditional masses,
\[
\alpha_L,\alpha_R\le n^{-1+o(1)}.
\]
Hence
\[
\boxed{
\frac1{p-1}\sum_\chi
\|T_\chi\|_{S_{2k}}^{2k}
\le
n^{-1+o(1)}
\left(
\mu_L^k\mu_R^{k-1}
+
\mu_L^{k-1}\mu_R^k
\right).
}
\tag{5}
\]

In particular, when both total masses are \(O(1)\),
\[
\boxed{
\frac1{p-1}\sum_\chi
\|T_\chi\|_{\rm op}^{2k}
\le
n^{-1+o(1)}.
}
\tag{6}
\]

This gain survives an arbitrary sparse physical mask.

## 1. Diagonal units cancel on every closed trace word

From (1),
\[
\chi(\lambda(q,s))
=
\chi(j(s))\overline{\chi(j(q))}
\chi(r(s)-r(q))
\overline{\chi(r(q))}.
\tag{7}
\]

All factors depending on one vertex alone are diagonal unitaries on the
left or right Hilbert spaces.  Schatten norms are invariant under such
conjugation.

So it is enough to replace (3) by
\[
\widetilde T_\chi(q,s)
=
1_E(q,s)\sqrt{b_qb'_s}
\chi(r(s)-r(q)).
\tag{8}
\]

## 2. Exact \(2k\)-trace holonomy

Expand
\[
\|\widetilde T_\chi\|_{S_{2k}}^{2k}
=
\operatorname{tr}
\bigl((\widetilde T_\chi\widetilde T_\chi^*)^k\bigr).
\]

A closed word is
\[
q_1,s_1,q_2,s_2,\ldots,q_k,s_k,q_1.
\]

Its character phase is
\[
\chi(\mathscr H),
\]
where
\[
\boxed{
\mathscr H
=
\prod_{i=1}^k
\frac{r(s_i)-r(q_i)}
     {r(s_i)-r(q_{i+1})},
\qquad
q_{k+1}=q_1.
}
\tag{9}
\]

Character orthogonality gives
\[
\frac1{p-1}\sum_\chi\chi(\mathscr H)
=
1_{\{\mathscr H=1\}}.
\tag{10}
\]

So the averaged trace is exactly the positive weighted mass of physical
closed words with **unit normalized-row holonomy**.

## 3. Noncollision branch: the last target ratio is uniquely determined

Fix all vertices except \(s_k\).

Write
\[
a=r(q_k),\qquad b=r(q_1),
\]
and let
\[
K
=
\prod_{i=1}^{k-1}
\frac{r(s_i)-r(q_i)}
     {r(s_i)-r(q_{i+1})}.
\]

The unit-holonomy equation becomes
\[
K\frac{x-a}{x-b}=1,
\qquad x=r(s_k).
\tag{11}
\]

Assume
\[
a\ne b.
\]
Then (11) has at most one solution \(x\in\mathbf F_p\).

Indeed, if \(K\ne1\),
\[
x=\frac{Ka-b}{K-1},
\]
while if \(K=1\), equation (11) would force \(a=b\), impossible.

Therefore the weighted sum over \(s_k\) is at most the fixed-ratio mass cap
\[
\alpha_R.
\]

After dropping all physical edge restrictions on the remaining vertices,
the total noncollision contribution is bounded by
\[
\boxed{
\alpha_R\,
\mu_L^k\mu_R^{k-1}.
}
\tag{12}
\]

## 4. Collision branch

Now suppose
\[
r(q_k)=r(q_1).
\]

For fixed \(r(q_1)=\rho\), the weighted mass of possible \(q_k\)'s is at
most \(\alpha_L\).

Hence
\[
\sum_{\rho}
\left(
\sum_{q_1:r(q_1)=\rho}b_{q_1}
\right)
\left(
\sum_{q_k:r(q_k)=\rho}b_{q_k}
\right)
\le
\alpha_L\mu_L.
\tag{13}
\]

Drop every other edge and holonomy restriction.  The remaining
\(k-2\) left vertices contribute at most \(\mu_L^{k-2}\), and all \(k\)
right vertices contribute at most \(\mu_R^k\).

Thus the collision contribution is at most
\[
\boxed{
\alpha_L\,
\mu_L^{k-1}\mu_R^k.
}
\tag{14}
\]

Equations (12),(14) prove (4).

## 5. Physical normalization

For the genuine first-prime conditional output,
\[
b_q\ll\frac1{n^2N_{g(q)}}.
\]

C05's fixed normalized-row theorem gives, uniformly in every dyadic row
block and after all standard physical deletions,
\[
\boxed{
\sup_\rho
\sum_{q:r(q)=\rho}b_q
\le n^{-1+o(1)}.
}
\tag{15}
\]

The same theorem holds on the target copy.

Substituting (15) into (4) proves (5).

No degree bound for the physical support \(E\) is used.

## 6. Relation to the heavy four-state cell

The preceding C01 checkpoint proves that a power-heavy native
\((\tau,c)\) cell contains a bounded even cycle of actual physical states.

Equation (4) says that **for the real B09 cofactor-character family**, the
entire unit-holonomy part of every such bounded closed-word trace already
pays one full factor
\[
n^{-1+o(1)}.
\]

So a matching-style phase obstruction cannot persist after the four-state
cell becomes cycle-rich.

This is stronger than merely proving that many cofactor phases occur.

## 7. Exact limitation / integration obligation

The Mellin character selecting A02's product label
\[
c=(\Delta A)(\Delta B)
\]
and B09's cofactor character are not being identified here.

Equation (4) applies to the **actual B09/A03 cofactor-character average**
once the A04 crossed edge has been formed.  It does not manufacture a new
character average inside one fixed \(c\)-cell.

Therefore the remaining owner-routed integration question is precise:

> Can the B09 cofactor-character average be kept through the original A04
> role switch on the same four-state carrier **before** the coherent
> \((\tau,c)\) scalar sum is taken?

If yes, (5) supplies a full \(n^{-1}\) trace gain on arbitrary physical
support, exceeding the \(n^{-6/13}\) positive-energy gap left by MPSS.

If not, the first exact copy/projection map where this character is lost is
the obstruction that must be recorded.

No global STATUS.md or HANDOFF.md edit is made.
