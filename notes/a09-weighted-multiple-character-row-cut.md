# A09 — weighted multiple-character cut via the quadratic-potential energy

Status: **PROVED external-theorem adaptation.**  
The final assigned-prime signed aggregation remains OPEN.

This note adapts the \(\nu=1\) mechanism in Shkredov--Shparlinski,
*On Some Multiple Character Sums* (arXiv:1610.01061), directly to the
physical quadratic potential
\[
\phi(u)=3au^2+2bu.
\]

The important point is that their proof is stronger for our purpose than the
cardinality-only statement of Theorem 1.1: after grouping the three coupled
variables by one composite label, the \(\nu=1\) argument pays the **energy of
that label**, not the full Cartesian product of the three projection sets.

## 1. External \(\nu=1\) mechanism in weighted form

Let \(\chi\) be a nonprincipal multiplicative character modulo a prime \(p\),
extended by zero at \(0\).  Suppose
\[
S
=
\sum_{a\in\mathcal A}\sum_{\omega\in\Omega}
\alpha_a\beta_\omega\,
\chi(a+\Lambda(\omega)),
\qquad
|\alpha_a|,|\beta_\omega|\le1.
\]
Put
\[
K(\lambda)
=
\sum_{\substack{\omega\in\Omega\\\Lambda(\omega)=\lambda}}
|\beta_\omega|.
\]
The first Cauchy step in the proof of Shkredov--Shparlinski Theorem 1.1 gives
\[
|S|^2
\le
\left(\sum_\lambda K(\lambda)^2\right)
\left(
\sum_\lambda
\left|\sum_{a\in\mathcal A}\alpha_a\chi(a+\lambda)\right|^2
\right).
\tag{1}
\]
Character orthogonality gives
\[
\sum_\lambda
\left|\sum_a\alpha_a\chi(a+\lambda)\right|^2
\le
p\sum_a|\alpha_a|^2.
\tag{2}
\]
Hence
\[
\boxed{
|S|
\le
p^{1/2}
\left(\sum_a|\alpha_a|^2\right)^{1/2}
\left(\sum_\lambda K(\lambda)^2\right)^{1/2}.
}
\tag{3}
\]

This is the support-sensitive \(\nu=1\) form needed below.  It remains valid
when the \(\omega\)-weight is an arbitrary joint weight; no product
factorization of the three coupled variables is assumed.

## 2. Exact \(a+b+cd\) representation of one physical potential difference

For four actual roots \(w_0,w_1,x_0,x_1\),
\[
\Delta A
=
\phi(x_1)+\phi(w_1)-\phi(x_0)-\phi(w_0).
\]
The quadratic difference factors exactly:
\[
\phi(x_1)-\phi(x_0)
=
(x_1-x_0)\bigl(3a(x_1+x_0)+2b\bigr).
\tag{4}
\]
Therefore
\[
\boxed{
\Delta A
=
\phi(w_1)-\phi(w_0)
+
(x_1-x_0)\bigl(3a(x_1+x_0)+2b\bigr).
}
\tag{5}
\]
This is precisely the Shkredov--Shparlinski \(a+b+cd\) kernel.

More usefully for the weighted proof, single out \(w_1\) and group the other
three roots by
\[
\lambda
=
-\phi(w_0)+\phi(x_1)-\phi(x_0).
\tag{6}
\]
Then
\[
\Delta A=\phi(w_1)+\lambda.
\]

## 3. The three-root composite label has fourth-scale energy

Let
\[
S_\phi=\phi(A)\subset\mathbf F_p.
\]
The map \(u\mapsto\phi(u)\) has fibre at most two modulo every good prime
\(p\nmid6a\).

The repository already proves the divisor-Sidon bound for the physical
potential:
\[
E^+(S_\phi)\ll M^\eta n^2
\tag{7}
\]
with the harmless constant multiplicity from the quadratic map absorbed.

Let
\[
r_3(\lambda)
=
\#\{(w_0,x_1,x_0)\in A^3:
-\phi(w_0)+\phi(x_1)-\phi(x_0)=\lambda\}.
\]
By Fourier orthogonality,
\[
\sum_\lambda r_3(\lambda)^2
=
\int_{\mathbf F_p}
\left|\sum_{u\in A}e_p(\theta\phi(u))\right|^6d\theta.
\]
Using the trivial \(L^\infty\) bound \(n\) against the fourth moment,
\[
\boxed{
\sum_\lambda r_3(\lambda)^2
\ll
M^\eta n^4.
}
\tag{8}
\]

Now allow an **arbitrary joint three-root weight**
\[
\beta_{w_0,x_1,x_0},
\qquad |\beta|\le1,
\]
including any physical restriction involving those three roots.  Its
absolute grouped multiplicity \(K(\lambda)\) is pointwise dominated by
\(r_3(\lambda)\).  Hence
\[
\boxed{
\sum_\lambda K(\lambda)^2
\ll M^\eta n^4.
}
\tag{9}
\]

## 4. A power-saving four-root character theorem

Let \(|\alpha_{w_1}|\le1\) and let
\(|\beta_{w_0,x_1,x_0}|\le1\) be arbitrary.  Then (3) and (9) yield
\[
\boxed{
\left|
\sum_{w_0,w_1,x_0,x_1\in A}
\alpha_{w_1}\beta_{w_0,x_1,x_0}
\chi\!\left(
\phi(x_1)+\phi(w_1)-\phi(x_0)-\phi(w_0)
\right)
\right|
\ll
M^\eta p^{1/2}n^{5/2}.
}
\tag{10}
\]

On the genuine first-prime band \(p\le n^{2+o(1)}\),
\[
\boxed{
|S|\ll M^\eta n^{7/2+o(1)}.
}
\tag{11}
\]
The trivial four-root scale is \(n^4\), so every such one-root-versus-three-
root separated weighted slice gains a full
\[
\boxed{n^{-1/2+o(1)}=p^{-1/4+o(1)}}.
\]

The same statement holds after singling out any one of the four roots, by
permuting the roles and signs.

## 5. Projective slice-norm corollary

For a general coefficient tensor
\[
\Gamma(w_0,w_1,x_0,x_1),
\]
define its \(w_1\,|\, (w_0,x_1,x_0)\) projective slice norm by
\[
\|\Gamma\|_{\pi,1|3}
=
\inf
\sum_j
\|\alpha_j\|_\infty\|\beta_j\|_\infty,
\]
where
\[
\Gamma
=
\sum_j
\alpha_j(w_1)\beta_j(w_0,x_1,x_0).
\]
By homogeneity and (10),
\[
\boxed{
\left|
\sum \Gamma\,\chi(\Delta A)
\right|
\ll
M^\eta p^{1/2}n^{5/2}\,
\|\Gamma\|_{\pi,1|3}.
}
\tag{12}
\]

Thus, after normalizing the coefficient tensor to unit entry scale, every
piece with
\[
\|\Gamma\|_{\pi,1|3}
\le
n^{1/2-\varepsilon}
\tag{13}
\]
is power-small against the \(n^4\) trivial scale.

This converts the vague phrase "coupled weights" into a quantitative
obstruction: a surviving character correlation must have large projective
slice norm in every root orientation.

## 6. Hilbert-valued \(\nu=1\) extension

There is an even more useful form that avoids paying an \(\ell^1\) sum of
slices.

Let \(H\) be a Hilbert space, let \(A_s,B_\lambda\in H\), and consider
\[
\mathcal S
=
\sum_{s,\lambda}
\langle A_s,B_\lambda\rangle_H\,\chi(s+\lambda).
\]
The scalar character-convolution operator has \(\ell^2\)-norm \(\sqrt p\);
tensoring it with the identity on \(H\) does not change the norm. Therefore
\[
\boxed{
|\mathcal S|
\le
\sqrt p
\left(\sum_s\|A_s\|_H^2\right)^{1/2}
\left(\sum_\lambda\|B_\lambda\|_H^2\right)^{1/2}.
}
\tag{14}
\]

Equation (14) is the natural row-coupled version of the external
Shkredov--Shparlinski \(\nu=1\) step.  It is designed for the A01 situation:
the Hilbert coordinate can store the genuine first-prime score row, so
different rows are paid in square-sum rather than by projective \(\ell^1\)
rank.

## 7. Impact on the live residual

A01 has already proved:

- every fixed switching frequency is character-bounded;
- the exact switching-frequency positive measure is dispersed;
- the conditional edge matrix is a sum of scaled partial permutations;
- the only live blocker is coherent signed alignment across many light
  switching frequencies.

The present theorem removes every low-projective-slice component of that
alignment with a fixed \(n^{-1/2}\) saving.

More importantly, (14) shows the correct next adaptation: encode the
first-prime score row as an orthogonal Hilbert coordinate and estimate the
three-root grouped vectors in \(\ell^2\).  If A01's reciprocal row
contraction
\[
\sum_g N_g^{-1}
\left|\sum_{e\in E_g}z_e\right|^2
\le\sum_e|z_e|^2
\]
can be inserted into the second factor of (14), the row coupling is absorbed
without a slice-rank loss.

## 8. Exact next step

Construct the Hilbert vectors from the true partial-permutation
decomposition
\[
\Lambda_{g,t}=(n^2N_g)^{-1}P_{g,t}
\]
and the four-root potential variables.

The target is to prove that the grouped three-root vector \(B_\lambda\)
satisfies an energy bound at the same scale as (9), with the score-row
coordinate weighted by \(N_g^{-1/2}\).  If so, (14) gives a genuine
many-switch signed saving.  If not, the excess Hilbert energy identifies the
precise row configuration that must be attacked next.

No final scalar eighth bound is claimed here.
