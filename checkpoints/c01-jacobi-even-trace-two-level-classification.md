# C01 checkpoint — Jacobi phase on every even trace is nondegenerate; the only identity branch is two-level potential collapse

**Status: PROVED all-fixed-length trace extension of the signed C4 theorem. Scalar eighth remains OPEN.**

On the equal-arm-voltage branch, C01 checkpoints 14–16 produce a graph
potential \(F\) and the Jacobi difference kernel
\[
k(d)=\chi(R(d)),
\qquad
R(d)=\frac{2d+1}{d(d+1)},
\tag{1}
\]
for every nontrivial multiplicative character \(\chi\).

Checkpoint 16 proves the \(C_4\) shifted-ratio theorem
\[
X\longmapsto \frac{R(X-b)}{R(X-a)}
\]
is never an \(m\)-th power for \(a\ne b\), where \(m>1\) is the order of
\(\chi\).

The same one-variable argument applies verbatim to **every fixed even trace**.

For a clean bipartite \(2k\)-cycle, the complete Jacobi phase has no
algebraic identity component unless all left potential coordinates coincide
and all right potential coordinates coincide.

Thus the long-cycle/theta route introduces no new hidden Jacobi resonance:
the only complete-field identity branch is the explicit two-level potential
collapse.

## 1. General bipartite trace phase

Let
\[
L_1,\ldots,L_k
\]
be left vertices and
\[
R_1,\ldots,R_k
\]
right vertices, with cyclic convention
\[
L_{k+1}=L_1.
\]

Write their potential coordinates
\[
a_i=F(L_i),
\qquad
b_i=F(R_i).
\]

For a phase matrix
\[
M_{\ell r}
=
A_{\ell r}\,
\chi(R(F(r)-F(\ell))),
\tag{2}
\]
the phase on the standard \(2k\)-word in
\[
\operatorname{tr}\big((MM^*)^k\big)
\]
is
\[
\boxed{
\mathscr H_k(\mathbf a,\mathbf b)
=
\chi\!\left(
\prod_{i=1}^k
\frac{R(b_i-a_i)}
     {R(b_i-a_{i+1})}
\right).
}
\tag{3}
\]

For \(k=2\), this is exactly checkpoint 16's signed \(C_4\) phase.

The physical mask \(A_{\ell r}\) is irrelevant for the algebraic
nondegeneracy statement below; it returns only when one tries to sum over the
actual sparse support.

## 2. One right coordinate sees exactly the C4 shifted ratio

Fix every coordinate except one
\[
b_j=X.
\]
Then all \(X\)-dependence in (3) is
\[
\boxed{
\chi\!\left(
\frac{R(X-a_j)}
     {R(X-a_{j+1})}
\right).
}
\tag{4}
\]

Checkpoint 16 proves that if
\[
a_j\ne a_{j+1},
\]
the rational function
\[
\frac{R(X-a_j)}{R(X-a_{j+1})}
\]
is not an \(m\)-th power in
\[
\overline{\mathbf F}_p(X)
\]
for any \(m>1\).

Therefore the complete \(b_j\)-sum satisfies
\[
\boxed{
\left|
\sum_{X\in\mathbf F_p}
\mathscr H_k(\mathbf a,
b_1,\ldots,b_{j-1},X,b_{j+1},\ldots,b_k)
\right|
\ll_k \sqrt p
}
\tag{5}
\]
after deleting the bounded singular set.

The conductor is absolute for fixed \(k\); in fact the \(X\)-dependent
rational function is the same bounded-conductor shifted ratio as in the
\(C_4\) case.

## 3. Symmetric left-coordinate statement

Fix every coordinate except
\[
a_j=X.
\]
The \(X\)-dependent part of (3) is, up to inversion and a constant factor,
\[
\frac{R(b_{j-1}-X)}
     {R(b_j-X)}.
\tag{6}
\]

After the change of variable \(Y=-X\), this is again a ratio of two
translates of \(R\). Hence if
\[
b_{j-1}\ne b_j,
\]
the complete \(a_j\)-sum has the same square-root bound:
\[
\boxed{
\left|
\sum_{X\in\mathbf F_p}
\mathscr H_k(
a_1,\ldots,a_{j-1},X,a_{j+1},\ldots,a_k;
\mathbf b)
\right|
\ll_k\sqrt p.
}
\tag{7}
\]

## 4. Complete algebraic identity classification

Suppose the phase in (3) is an \(m\)-th power / character-trivial rational
function in **every** right coordinate.

By Section 2, this forces
\[
a_j=a_{j+1}
\qquad
\text{for every }j.
\]
Hence
\[
\boxed{
a_1=\cdots=a_k=:A.
}
\tag{8}
\]

Likewise, character-triviality in every left coordinate forces
\[
\boxed{
b_1=\cdots=b_k=:B.
}
\tag{9}
\]

Conversely, if (8)–(9) hold, every factor in (3) is \(1\), so
\[
\mathscr H_k\equiv1.
\]

Therefore:
\[
\boxed{
\mathscr H_k
\text{ has a complete algebraic identity component}
\iff
F(L_1)=\cdots=F(L_k)
\ \text{and}\
F(R_1)=\cdots=F(R_k).
}
\tag{10}
\]

There are no other clean fixed-length Jacobi identity branches.

## 5. Physical meaning of the identity branch

On the two-level branch (10), every native left-to-right edge of the cycle
has the same potential difference
\[
\boxed{
d_0=B-A.
}
\tag{11}
\]

Hence C01 checkpoint 14 gives the same B04 edge voltage
\[
\rho_e=d_0
\tag{12}
\]
and the same exact shape ratio
\[
\boxed{
\alpha_e
=
1+d_0^{-1}
}
\tag{13}
\]
on every cycle edge.

Modulo the genuine first prime, every edge therefore has the same canonical
slope
\[
\boxed{a_e=a_0.}
\tag{14}
\]

The maximal superlinear cell has already been pruned to
\[
a_0\not\equiv\pm1,\qquad U_eV_e\ne0.
\]

Using
\[
pU_e
=
(C_e-D_e)
\left(
d_0^{-1}-(a_0-1)
\right),
\tag{15}
\]
the first lift is an exact linear function of the graph gap on this identity
branch.

Thus the sole algebraic identity branch of the full Jacobi trace is not an
unknown resonance: it is a **fixed exact edge-voltage / fixed canonical-slope
carrier**, with all remaining variation forced into the physical graph gaps
and exact lifts.

## 6. Interaction with the globally refined theta

C01's refined common-boundary theta may already be assumed to have:

- globally distinct canonical full labels \((a,U,V)\) on all edges;
- globally rainbow \(h,\Omega\) and the existing A05 palette;
- distinct nonzero arm boundary codes
  \[
  \mathfrak B=(\Delta\Psi,\Delta\Sigma,\Delta\Tau).
  \]

On the identity branch (14), global full-label injectivity therefore implies
that the pairs
\[
(U_e,V_e)
\]
are all distinct.

The exact determinant formula further allows \(V_e\) to be recovered from
\[
(a_0,U_e,h_e,\Omega_e).
\]
So the only complete-field identity branch is simultaneously:

\[
\boxed{
\begin{array}{l}
\text{fixed }a_0,\\
\text{fixed exact edge voltage }d_0,\\
\text{globally distinct }U_e,V_e,h_e,\Omega_e,\\
\text{boundary-code-dispersed across theta arms.}
\end{array}
}
\tag{16}
\]

This is far narrower than an arbitrary equal-voltage sparse mask.

## 7. What remains incomplete

The physical trace does not sum over complete copies of
\(\mathbf F_p\). A sparse adversarial mask can still avoid the complete
Weil cancellation in (5)–(7).

This checkpoint therefore does **not** turn the complete-coordinate theorem
into a physical restriction estimate.

It does prove that there is no need to classify any new Jacobi resonance at
length \(2k>4\). For every fixed A05 theta arm length, the only algebraic
identity case is (16).

## 8. Successor

Split the refined equal-voltage theta trace into:

1. **non-two-level cycles:** at least one adjacent same-side potential pair
   differs, so one physical coordinate carries the non-power shifted-ratio
   phase of (4) or (6);
2. **two-level collapse:** all edges have one fixed voltage/slope \(d_0,a_0\)
   and the variation is entirely in the exact lifts / graph gaps.

The highest-value next theorem on branch 2 is now concrete:

> bound a root-private common-boundary theta in one fixed \((p,t)\) cell
> whose every edge has the same exact B04 voltage \(d_0\), while its
> canonical full labels and \(h,\Omega\) colors are globally distinct.

On branch 1, the only missing input is a restriction theorem for the actual
physical subset of the one-variable shifted-ratio character sum.

No global STATUS.md or HANDOFF.md edit is made.
