# C01 checkpoint — parallel potential lines have a genuine Jacobi zero mode, but one fixed cofactor slope is only linear

**Status: PROVED cross-line no-go + two-phase sparsity theorem. Scalar eighth remains OPEN.**

The row-to-potential-line checkpoint makes the natural line decomposition
legitimate at the original square-root row normalization.

A tempting successor was to combine the \(O(\sqrt p)\) operator norm of
each fixed line-pair block by a second \(TT^\ast\) argument over all line
labels.

This checkpoint shows why that cannot work for the quadratic Jacobi factor
alone:

> on a family of distinct **parallel** potential lines, the additive
> zero-frequency block is a genuine rank-one coherent mode.

So pure line-block orthogonality is false.

The same calculation also identifies the needed second coordinate.
Fixing both

- the potential-line slope
  \[
  \rho=s/r,
  \]
- the genuine cofactor slope
  \[
  a=j/j',
  \]

leaves only
\[
\boxed{O(nM^{o(1)})}
\]
physical records at one fixed first-prime level.

Thus the dangerous parallel-line zero mode is already target-scale inside
one cofactor-phase fibre. Any super-target parallel family must be broad in
the A01/B01 cofactor phase
\[
a-a^{-1}.
\]

## 1. Complete quadratic Jacobi operator on parallel lines

Fix a non-axis potential-line slope
\[
\rho\in\mathbf F_p^\times.
\]
Write the parallel affine lines as
\[
\boxed{
L_b:\quad B=\rho A+b.
}
\tag{1}
\]

Parameterize a point on \(L_b\) by
\[
A=u,\qquad B=\rho u+b.
\]

For the quadratic character \(\chi_2\), the natural Jacobi kernel between
\((b_0,u)\) and \((b_1,v)\) is, up to a fixed nonzero square/scalar,
\[
\boxed{
K_{b_0,b_1}(u,v)
=
\chi_2\!\left(
(v-u)\bigl(\rho(v-u)+b_1-b_0\bigr)
\right).
}
\tag{2}
\]

For fixed line pair it is an additive convolution in
\[
d=v-u.
\]

## 2. The zero \(u\)-frequency is coherent across distinct parallel lines

Let
\[
\beta=b_1-b_0.
\]
For
\[
\beta\ne0,
\]
the zero additive Fourier multiplier of (2) is
\[
M_0(\beta)
=
\sum_{d\in\mathbf F_p}
\chi_2\!\left(d(\rho d+\beta)\right).
\tag{3}
\]

The quadratic polynomial
\[
\rho d^2+\beta d
\]
has nonzero discriminant \(\beta^2\). The standard quadratic-character
identity gives
\[
\boxed{
M_0(\beta)=-\chi_2(\rho)
\qquad(\beta\ne0).
}
\tag{4}
\]

For
\[
\beta=0,
\]
\[
M_0(0)
=
(p-1)\chi_2(\rho).
\tag{5}
\]
This is the same-line block, whose physical support is already subpower and
separately paid.

After deleting that diagonal, equation (4) says that on the zero
\(u\)-frequency the line-index matrix is
\[
\boxed{
-\chi_2(\rho)(\mathbf 1\mathbf 1^\ast-I).
}
\tag{6}
\]

For \(L\) distinct parallel lines, its operator norm is
\[
\boxed{L-1.}
\tag{7}
\]

Therefore no theorem of the form

> “every line-pair block is \(O(\sqrt p)\), hence the full multi-line
> operator is \(O(\sqrt p)\)”

can be true without another physical coordinate.

The obstruction is an exact rank-one line-coherence mode, not a weakness of
the previous block estimate.

## 3. Physical records at fixed potential-line slope and cofactor slope

We now work on one genuine first-prime exact-level cell
\[
p\mid t,\qquad t\ne0,
\]
with
\[
p\equiv11\pmod{12}.
\]

Use original chord gaps
\[
j=x-y,\qquad j'=z-w
\]
and same-sign pair sums
\[
s=x+w,\qquad r=y+z.
\]

Fix the modular slopes
\[
\boxed{
a=j/j'\in\mathbf F_p^\times,
\qquad
\rho=s/r\in\mathbf F_p^\times.
}
\tag{8}
\]

Assume the already-live generic sector
\[
a\ne1,\qquad \rho\ne1.
\tag{9}
\]

Put
\[
d=j'=z-w.
\]
Then modulo \(p\),
\[
x=y+ad,\qquad z=w+d.
\tag{10}
\]

The relation
\[
s=\rho r
\]
gives
\[
\boxed{
y+w
=
c\,d,
\qquad
c=\frac{\rho-a}{1-\rho}.
}
\tag{11}
\]
Thus
\[
w=cd-y.
\]

Since \(p\mid t\), the modular fixed-level equation is
\[
P_\kappa(x)-P_\kappa(y)
-
P_\kappa(z)+P_\kappa(w)
=0.
\tag{12}
\]

Substitute (10)--(11). After dividing the nonzero factor
\[
d(a-1)
\]
and the harmless denominator \((\rho-1)^2\), equation (12) becomes the
quadratic polynomial in \(d\)
\[
\boxed{
A_2(a,\rho)d^2
+
3y(\rho-1)A_1(a,\rho)d
+
(\kappa+3y^2)(\rho-1)^2
=0,
}
\tag{13}
\]
where
\[
\boxed{
A_1(a,\rho)
=
a(\rho-1)+\rho+1,
}
\tag{14}
\]
and
\[
\boxed{
A_2(a,\rho)
=
a^2(\rho-1)^2
+a(\rho^2-2\rho-2)
+\rho^2+\rho+1.
}
\tag{15}
\]

## 4. Only at most two \(y\)-values can make the \(d\)-equation identically zero

For (13) to vanish identically as a polynomial in \(d\), one needs
\[
A_2(a,\rho)=0,
\tag{16}
\]
\[
yA_1(a,\rho)=0,
\tag{17}
\]
\[
\kappa+3y^2=0.
\tag{18}
\]

If
\[
A_1(a,\rho)\ne0,
\]
then (17) forces
\[
y=0,
\]
and (18) further forces
\[
\kappa=0.
\]
So there is at most one exceptional \(y\).

If
\[
A_1(a,\rho)=0,
\]
equation (18) has at most two \(y\)-values.

Hence
\[
\boxed{
\#\{y\in\mathbf F_p:
\text{(13) is identically zero in }d\}
\le2.
}
\tag{19}
\]

For every other physical root
\[
y\in A_p,
\]
equation (13) has at most two \(d\)-values.

## 5. The exceptional \(y\)'s still contribute only linearly many physical records

Fix one exceptional \(y\).

Even if (13) imposes no restriction on \(d\), the physical conditions
\[
x=y+ad\in A_p,\qquad
z=cd-y+d\in A_p
\]
give at most \(n\) possible \(d\)'s:

- since \(a\ne0\), choosing the physical root \(x\in A_p\) fixes \(d\);
- equivalently one may use \(z\) if desired.

Thus the at most two exceptional \(y\)'s contribute only
\[
O(n)
\]
physical residue records.

The nonexceptional \(n\) possible \(y\)'s contribute at most two records
each.

Therefore
\[
\boxed{
\#\{\text{physical residue records at fixed }(p,t,\rho,a)\}
\le4n+O(1).
}
\tag{20}
\]

Allowing the standard \(M/p=M^{o(1)}\) physical lift convention gives
\[
\boxed{
\#\{\text{physical records at fixed }(p,t,\rho,a)\}
\ll nM^{o(1)}.
}
\tag{21}
\]

All endpoint-disjoint, row, canonical-label, A02/B09 and selector
restrictions only thin this count.

## 6. Convert cofactor slope to cofactor phase

On the generic first-prime chart, the A01/B01 cofactor phase is
\[
\lambda_{\rm cof}=a-a^{-1}.
\tag{22}
\]

For fixed \(\lambda_{\rm cof}\),
\[
a^2-\lambda_{\rm cof}a-1=0,
\]
so there are at most two slopes \(a\).

Hence one fixed potential-line slope \(\rho\) and one fixed cofactor phase
carry only
\[
\boxed{
O(nM^{o(1)})
}
\tag{23}
\]
physical records.

Since every positive conditional record has base mass at most \(n^{-2}\),
the corresponding physical mass is
\[
\boxed{
O(n^{-1+o(1)}).
}
\tag{24}
\]

The original reciprocal row factor only decreases it.

## 7. Meaning for the parallel-line rank-one mode

Equation (6) identifies the exact bad mode of the quadratic Jacobi operator:
many distinct parallel line intercepts may add coherently at zero internal
frequency.

Equation (24) says that this bad mode is already target-scale after one
cofactor phase is fixed.

Therefore a super-target parallel-line obstruction must occupy many distinct
cofactor phases.

This is the same two-phase principle seen earlier on one affine
Jacobi-neutral plane, now matched directly to the **cross-line zero mode**
of the natural potential-line decomposition.

## 8. What remains

Broad cofactor-phase support is not by itself cancellation; A08-type
matching controls forbid that shortcut.

The live parallel-line residual is now the off-diagonal cofactor-phase
operator:
\[
\boxed{
\rho\text{ fixed},\qquad
\lambda_{\rm cof}\ne\lambda'_{\rm cof}.
}
\tag{25}
\]

A valid closing theorem must retain the cofactor character/determinant phase
before summing the parallel line intercepts.

The pure Jacobi \(TT^\ast\) route is withdrawn.

## 9. Successor

On one fixed potential-line slope \(\rho\), combine the exact line-index
zero mode (6) with the cofactor-phase kernel.

The next sharp target is:

> after the same-cofactor-phase diagonal is removed by (24), prove a
> square-root or bounded fourth-trace estimate for the parallel-line
> operator on distinct cofactor slopes.

The existing character-averaged holonomy \(C_4\) theorem and the canonical
determinant formula are the natural inputs.

No global STATUS.md or HANDOFF.md edit is made.
