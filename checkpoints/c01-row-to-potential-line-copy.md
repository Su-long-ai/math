# C01 checkpoint — original score row to natural potential-line copy is subpower

**Status: PROVED vertex-attached row/line incidence theorem. Scalar eighth remains OPEN.**

This checkpoint addresses the current legitimate successor after the
Mellin-to-\(J\) edge-copy audit.

The natural potential-line label is attached to **one physical record**, so
it avoids the typing problem of edge labels such as \(J(q,q')\).

On the generic fixed-\((p,t)\) branch, one original first-prime score row
and one natural potential line have only \(M^{o(1)}\) common physical
records.

Consequently, on every dyadic row block
\[
N_g\asymp G,
\]
the square-root row-normalized incidence map
\[
g\longleftrightarrow L
\]
has \(\ell^2\) operator norm \(M^{o(1)}\).

Thus one may pass from original row coordinates to the vertex-attached
potential-line coordinates **before** the Jacobi line-block analysis at no
power cost.

## 1. Setup

Use the depressed cubic
\[
P_\kappa(X)=X^3+\kappa X
\]
and one good first prime
\[
p\equiv11\pmod{12}.
\]
In particular
\[
p\equiv2\pmod3,
\]
so \(\mathbf F_p\) contains no nontrivial cube root of unity.

Fix one exact nonzero conditional level
\[
t,\qquad p\mid t.
\]

A conditional record is formed from two original chords in the same score
row \(g\):
\[
(x,y),\qquad(z,w),
\]
with
\[
P_\kappa(x)-P_\kappa(y)
\equiv
P_\kappa(z)-P_\kappa(w)
\equiv g\pmod p.
\tag{1}
\]

Use the same-sign pair sums
\[
s=x+w,\qquad r=y+z.
\tag{2}
\]

C01's natural potential-line checkpoint proves that, after the axis and
\(p\mid h\) lanes are deleted, one potential line
\[
L=L_{s,r}
\]
determines the residue pair
\[
(s,r)\in\mathbf F_p^2
\]
up to at most two possibilities.

We now add the genuine original row label \(g\).

## 2. Fixed \((g,s,r)\) gives a cubic/quadratic intersection

Fix
\[
g,s,r\in\mathbf F_p.
\]

Write
\[
w=s-x,\qquad z=r-y.
\]
The first row equation is
\[
\boxed{
F(x,y)
=
P_\kappa(x)-P_\kappa(y)-g
=0.
}
\tag{3}
\]

The second row equation is
\[
P_\kappa(r-y)-P_\kappa(s-x)-g=0.
\tag{4}
\]

Subtract (3) from (4). The cubic terms cancel and one obtains the quadratic
\[
\boxed{
G_{s,r}(x,y)
=
3r\,y^2-3r^2y+r^3+\kappa r
-3s\,x^2+3s^2x-s^3-\kappa s
=0.
}
\tag{5}
\]

Thus every physical record in the fixed \((g,s,r)\) cell lies in
\[
F=G_{s,r}=0
\]
inside \(\mathbb A^2\).

## 3. The two curves have no common component on the live branch

The degree-three homogeneous part of \(F\) is
\[
\boxed{
F_3=x^3-y^3.
}
\tag{6}
\]

The degree-two homogeneous part of \(G_{s,r}\) is
\[
\boxed{
G_2=3(ry^2-sx^2).
}
\tag{7}
\]

Assume the live non-axis, non-\(p\mid h\) branch:
\[
sr\ne0,\qquad s\ne r.
\tag{8}
\]

If \(F\) and \(G_{s,r}\) had a positive-dimensional common component, their
leading homogeneous forms would share a nonconstant factor.

Over \(\overline{\mathbf F}_p\),
\[
x^3-y^3
=
\prod_{\zeta^3=1}(x-\zeta y)
\]
up to harmless scalar convention.

A common linear factor with slope \(y=\zeta x\) would require
\[
r\zeta^2=s.
\tag{9}
\]

For \(\zeta=1\), equation (9) is
\[
s=r,
\]
excluded by (8).

For a nontrivial cube root \(\zeta\), (9) would give
\[
s/r=\zeta^2.
\]
The left side belongs to \(\mathbf F_p\), while
\[
p\equiv2\pmod3
\]
implies the nontrivial cube roots are not in \(\mathbf F_p\). Impossible.

Therefore
\[
\boxed{\gcd(F_3,G_2)=1.}
\tag{10}
\]
Hence
\[
\boxed{\gcd(F,G_{s,r})=1.}
\tag{11}
\]

By Bézout,
\[
\boxed{
\#\{(x,y)\in\overline{\mathbf F}_p^2:
F=G_{s,r}=0\}
\le 3\cdot2=6
}
\tag{12}
\]
counting multiplicity.

The remaining roots
\[
w=s-x,\qquad z=r-y
\]
are then fixed.

Thus, on the retained first-prime root core,
\[
\boxed{
\#\{\text{physical records at fixed }(p,t,g,s,r)\}
\le M^{o(1)}.
}
\tag{13}
\]

Endpoint-disjointness, canonical-label restrictions, A02/B09 codes and all
other one-record cleanups only thin this fibre.

## 4. Fixed row plus fixed potential line is subpower

On the same generic branch, one potential line \(L\) determines at most two
residue pairs \((s,r)\).

Combining with (13),
\[
\boxed{
m_{g,L}
:=
\#\{\text{live records in original row }g
\text{ and natural line }L\}
\le M^{o(1)}.
}
\tag{14}
\]

This is a genuinely vertex-attached common-fibre theorem.

It is stronger than the trivial row count
\[
C_g(t)\le M^{o(1)}N_g
\]
in the direction needed for changing coordinates.

## 5. Dyadic row-to-line incidence operator

Restrict to one dyadic original-row block
\[
N_g\asymp G.
\]

Let
\[
\mathcal L
\]
be the surviving natural potential lines and define the incidence matrix
\[
\boxed{
R_{g,L}
=
\frac{m_{g,L}}{\sqrt{N_g}}.
}
\tag{15}
\]

### Row sums

For one row \(g\),
\[
\sum_L m_{g,L}
\le
C_g(t)
\le
M^{o(1)}N_g.
\]
Therefore
\[
\boxed{
\sup_g\sum_L |R_{g,L}|
\le
M^{o(1)}\sqrt G.
}
\tag{16}
\]

### Column sums

C01's natural potential-line theorem proves, after the same generic
deletions, that one fixed potential line contains only
\[
M^{o(1)}
\]
physical records in the fixed exact level.

Hence
\[
\sum_g m_{g,L}\le M^{o(1)}.
\]
On the dyadic block,
\[
\boxed{
\sup_L\sum_g |R_{g,L}|
\le
\frac{M^{o(1)}}{\sqrt G}.
}
\tag{17}
\]

Schur's test now gives
\[
\boxed{
\|R\|_{\ell^2(\mathcal L)\to\ell^2(\text{rows})}
\le
M^{o(1)}.
}
\tag{18}
\]

The same bound holds for the adjoint.

## 6. Normalization meaning

The original conditional record weight contains
\[
\frac1{N_g}.
\]

Equation (18) says that after splitting this factor symmetrically as
\[
N_g^{-1/2}\cdot N_g^{-1/2},
\]
one may replace the genuine original row coordinate by the natural
potential-line coordinate at subpower Hilbert cost.

This is exactly the kind of coordinate change that failed for the
Mellin-to-\(J\) edge label: here both the row and the line are labels of a
**single physical record**, so no endpoint-to-edge replication map is
hidden.

## 7. Interaction with the Jacobi line-block theorem

For every surviving pair of potential lines
\[
L_0,L_1,
\]
C01 already proves that the completed physical Jacobi block has operator
norm
\[
\boxed{
\|K_{L_0,L_1}\|
\le
M^{o(1)}\sqrt p.
}
\tag{19}
\]

The current checkpoint shows that the original row normalization can be
transported to this line decomposition without a power loss.

Therefore the remaining obstruction is **only** the operator norm of the
matrix of line-to-line blocks themselves. It is no longer legitimate to
blame cross-line aggregation on a hidden reuse of one original score row
inside one potential line.

In particular, any future cross-line square-function or almost-orthogonality
theorem may work directly on line labels and then transfer back to the
original row-normalized covariance through (18).

## 8. Paid exceptional lanes

The proof used
\[
sr\ne0,\qquad s\ne r.
\]

These are exactly the previously separated sectors:
- \(s=0\) or \(r=0\): axis-line sectors, only \(M^{o(1)}n\) records at one
  fixed exact level;
- \(s=r\): \(h\equiv0\pmod p\), already fifth-scale after exact-lift
  summation.

No new exception is introduced.

## 9. Successor

The next live object is a genuine block operator on natural potential lines:
\[
\mathcal K=(K_{L_0,L_1})_{L_0,L_1}.
\]

Each block has norm \(M^{o(1)}\sqrt p\), and the row-to-line analysis maps
are subpower by (18).

A closure now needs a **cross-line almost-orthogonality theorem**, not
another physical fibre count.

The highest-value next calculation is the \(TT^\ast\) kernel between two
source lines:
\[
\sum_{L_1} K_{L_0,L_1}K_{L_0',L_1}^\ast.
\]
For distinct \(L_0,L_0'\), determine whether the complete potential-line
parameterization turns this into a bounded-conductor character sum with
\(O(\sqrt p)\) cancellation, leaving only the same-line diagonal already
paid.

That would promote the blockwise \(\sqrt p\) estimate to the full multi-line
operator without triangle loss.

No global STATUS.md or HANDOFF.md edit is made.
