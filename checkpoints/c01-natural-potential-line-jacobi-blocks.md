# C01 checkpoint 24 — fixed natural endpoint types are complete potential-line Jacobi blocks

**Status: PROVED block theorem.**  
The scalar eighth remains OPEN. This checkpoint aggregates the entire
\(\Tau\)-coordinate inside one pair of natural endpoint types and isolates
the next obstruction as coherence across **different potential lines**.

Work with the depressed cubic
\[
P_\kappa(X)=X^3+\kappa X
\]
on one genuine first-prime / fixed exact level cell
\[
D=t\ne0,\qquad p\mid D,
\]
and retain the already-admissible prime-pool restriction
\[
p\equiv11\pmod{12}.
\]
Thus
\[
p\equiv2\pmod3.
\]

For a record use natural coordinates
\[
(\Sigma,h,\Tau,k)
\]
and pair potentials
\[
A=\frac32(\Tau+k),\qquad
B=\frac32(\Tau-k).
\]

## 1. Fixed \((\Sigma,h)\) is exactly one affine line in the \((A,B)\)-plane

The natural level identity is
\[
8D
=
-h^3-3h\Sigma^2+6h\Tau+6k\Sigma+8\kappa h.
\]
Substitute
\[
\Tau=\frac{A+B}{3},\qquad
k=\frac{A-B}{3}.
\]
Modulo the genuine first prime, \(D\equiv0\), so
\[
\boxed{
(\Sigma+h)A+(h-\Sigma)B
=
\frac12 h(h^2+3\Sigma^2-8\kappa).
}
\tag{1}
\]

It is cleaner to use the same-sign pair sums
\[
s=\frac{\Sigma+h}{2}=x+w,
\qquad
r=\frac{\Sigma-h}{2}=y+z.
\]
Then (1) is
\[
\boxed{
sA-rB
=
(s-r)(s^2+sr+r^2-2\kappa).
}
\tag{2}
\]

Except at
\[
s\equiv r\equiv0\pmod p,
\]
this is a genuine affine line
\[
L_{s,r}\subset\mathbf F_p^2.
\]

So the natural endpoint type \((\Sigma,h)\) is not an arbitrary bucket:
after the level equation it is one complete one-dimensional potential line.

## 2. The assigned-prime character kernel between two such lines

For two records \(q_0,q_1\),
\[
W_\square
=
-(A_1-A_0)(B_1-B_0).
\]
Let \(\chi\) be a nonprincipal multiplicative character, extended by zero
at zero. On two fixed endpoint lines \(L_0,L_1\) consider the complete
model matrix
\[
\boxed{
M_\chi(P_0,P_1)
=
\chi\!\left(-(A_1-A_0)(B_1-B_0)\right),
\qquad
P_i=(A_i,B_i)\in L_i.
}
\tag{3}
\]

Every physical block with those endpoint types is a rectangular compression
of (3), so its operator norm is at most the complete-line norm.

## 3. Two non-axis lines: Mellin or additive Fourier gives \(O(\sqrt p)\)

Assume first
\[
sr\ne0
\]
on both endpoint lines. Write
\[
B=\rho A+b,
\qquad
\rho=s/r.
\]
Parameterize source and target by \(A\)-coordinates \(u,v\). Up to one
harmless unit scalar, (3) becomes
\[
\boxed{
K(u,v)
=
\chi\!\left(
(v-u)(v-\alpha u-\beta)
\right),
}
\tag{4}
\]
where
\[
\alpha=\rho_0/\rho_1.
\]

### 3.1 Different slopes

If
\[
\alpha\ne1,
\]
translate \(u,v\) by the common affine fixed point to remove \(\beta\).
On \(\mathbf F_p^\times\), for a multiplicative character basis vector
\(\eta(u)\),
\[
K\eta(v)
=
\chi^2(v)\eta(v)
\sum_{x\in\mathbf F_p^\times}
\eta(x)\chi(1-x)\chi(1-\alpha x).
\tag{5}
\]

Multiplication by \(\chi^2\) merely permutes the character basis. Since
\(0,1,\alpha^{-1}\) are distinct and \(\chi\) is nonprincipal, the complete
three-point character sum in (5) is never an identically principal rational
character. The standard Weil bound gives \(O(\sqrt p)\) uniformly in
\(\eta\). The omitted zero row/column is a rank-\(O(1)\) perturbation with
norm \(O(\sqrt p)\). Hence
\[
\boxed{\|K\|_{\rm op}\ll\sqrt p.}
\tag{6}
\]

### 3.2 Parallel but distinct lines

If
\[
\alpha=1,\qquad \beta\ne0,
\]
then
\[
K(u,v)=\chi\!\left((v-u)(v-u-\beta)\right)
\]
is additive convolution. Its Fourier multiplier is
\[
\sum_d
\chi(d(d-\beta))e_p(\xi d),
\]
a degree-two Jacobi/Gauss sum with two distinct roots, so
\[
\boxed{\|K\|_{\rm op}\ll\sqrt p.}
\tag{7}
\]

### 3.3 The same line

If
\[
\alpha=1,\qquad\beta=0,
\]
then
\[
K(u,v)=\chi((v-u)^2)=\chi^2(v-u).
\]
If
\[
\chi^2\ne1,
\]
additive Fourier again gives
\[
\boxed{\|K\|_{\rm op}\ll\sqrt p.}
\tag{8}
\]

The unique complete-model large block is therefore
\[
\boxed{
\chi=\chi_2
\quad\text{and}\quad
L_0=L_1,
}
\tag{9}
\]
where \(\chi_2\) is the quadratic character. In the complete model the
kernel is constant off the diagonal and has norm \(p-1\).

## 4. Axis lines and the only rank-one model exception

If \(r=0\), the line is vertical in the chosen \(A\)-parameterization; if
\(s=0\), it is horizontal.

Two vertical lines or two horizontal lines reduce to a one-variable
Paley/Jacobi convolution and have \(O(\sqrt p)\) norm unless the character
factor vanishes identically, in which case the block is zero.

One vertical line against one horizontal line is separable:
\[
K(u,v)=f(u)g(v).
\]
The complete model can therefore have rank-one norm \(\asymp p\).

But these axis cases are precisely
\[
\boxed{
x+w\equiv0\pmod p
\quad\text{or}\quad
y+z\equiv0\pmod p.
}
\tag{10}
\]

On one fixed exact level \(D\), either sector contains only
\(M^{o(1)}n\) physical records: choose the zero-sum pair in
\(nM^{o(1)}\) ways (the partner root is fixed modulo \(p\), with
\(M/p=M^{o(1)}\) lifts), then the opposite same-sign cubic pair score is
fixed exactly by \(D\) and has only \(M^{o(1)}\) representations.

Thus the axis-line model exception is a small physical record sector and
may be separated before the main superlinear cell is formed.

## 5. A non-axis potential line has only two endpoint residues, except
the paid \(p\mid h\) branch

Assume
\[
sr\ne0.
\]
Normalize (2) by \(r\):
\[
\rho A-B
=
(\rho-1)
\left(
r^2(\rho^2+\rho+1)-2\kappa
\right),
\qquad
\rho=s/r.
\tag{11}
\]

A line fixes \(\rho\) and the right side.

Because
\[
p\equiv2\pmod3,
\]
there are no nontrivial cube roots of unity, so
\[
\rho^2+\rho+1\ne0.
\tag{12}
\]

If
\[
\rho\ne1,
\]
equation (11) determines \(r^2\), hence at most two residues \(r\), and then
\(s=\rho r\). Therefore
\[
\boxed{
L_{s,r}\text{ fixed},\quad s,r\ne0,\quad s\ne r
\Longrightarrow
\#\{(s,r)\bmod p\}\le2.
}
\tag{13}
\]

The only slope where the intercept loses the scale variable is
\[
\rho=1,
\]
which is exactly
\[
s=r
\iff
h\equiv0\pmod p.
\tag{14}
\]

The whole \(p\mid h\) branch is already fifth-scale after summing its exact
integer lifts: \(|h|=O(M)\), so there are only \(M/p=M^{o(1)}\) possible
exact multiples of \(p\); the established fixed-whole-defect theorem costs
\(M^{o(1)}n^5\) for each prescribed exact \(h\).

Thus the large line-fibre branch (14) may be deleted from a genuine
maximal-excess cell.

## 6. On the remaining cell the quadratic same-line block is physically subpower

After deleting the axis sectors, the \(p\mid h\) sector, and the
already-known pair-sum norm-resonant sector, a fixed potential line has:

1. at most two residue pair-sum types \((s,r)\) by (13);
2. only \(M^{o(1)}\) exact integer lifts of each residue pair because
   \(M/p=M^{o(1)}\);
3. only \(M^{o(1)}\) physical records for each fixed exact \((D,s,r)\) by
   the nonresonant pair-sum-plane fibre theorem.

Hence
\[
\boxed{
\#\{\text{physical records on one remaining potential line}\}
\le M^{o(1)}.
}
\tag{15}
\]

Therefore even in the complete-model exceptional case
\[
\chi=\chi_2,\qquad L_0=L_1,
\]
the actual compressed physical matrix has dimension \(M^{o(1)}\), so
\[
\boxed{
\|M_{\chi_2}^{\rm phys}(L,L)\|_{\rm op}
\le M^{o(1)}.
}
\tag{16}
\]

Combining (6)--(8) and (16):
\[
\boxed{
\text{every surviving fixed-potential-line pair block has physical norm }
\ll M^{o(1)}\sqrt p.
}
\tag{17}
\]

This estimate already sums all exact \(\Tau\)-values inside the two endpoint
types. No exact-\(\Tau\) triangle inequality is used.

## 7. Relation to checkpoint 23

Checkpoint 23 fixes exact endpoint buckets
\[
(\Sigma_0,\Tau_0),\qquad(\Sigma_1,\Tau_1)
\]
and sums the \(k\)-coordinate as a complete Jacobi convolution.

The present checkpoint uses the complementary slicing:

- fix \((\Sigma_0,h_0)\), \((\Sigma_1,h_1)\);
- let the entire \(\Tau\)-coordinate vary;
- use the level equation to put every record on an affine potential line;
- diagonalize the complete line-to-line Jacobi transform.

Both slicings give the missing \(\sqrt p\) locally, but in genuinely
different coarse coordinates.

## 8. What remains

Equation (17) is not a free direct-sum theorem over all potential lines.
Summing the block norms over many line labels would simply recreate the
zero-mode loss.

The new residual is narrower:
\[
\boxed{
\text{control coherence across distinct natural potential lines while
retaining the original row-normalized coefficients.}
}
\tag{18}
\]

At this point:

- \(\Tau\)-aggregation inside one endpoint type is paid;
- the quadratic same-line exception is physically paid;
- axis and \(p\mid h\) degeneracies are paid/separated;
- no local complete Jacobi block remains large.

A closing step must therefore use line-label energy / row normalization /
a mass-preserving multi-line structure, not another one-line character sum.

No global STATUS or HANDOFF edit is made.
