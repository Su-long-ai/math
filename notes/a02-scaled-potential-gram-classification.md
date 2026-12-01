# A02 × A01 — scaled quadratic-potential Gram classification

**Status: PROVED algebraic classification.**

A01's dual-hyperbola condition couples two additive-frequency pairs by

\[
rs=r's'.
\]

Write

\[
(r',s')=(\lambda r,\lambda^{-1}s),
\qquad
\lambda\in\mathbf F_p^\times.
\]

This note classifies the root-level algebraic matching created by one such
frequency scaling.

Let

\[
P(X)=aX^3+bX^2+cX+d,\qquad p>3,\quad p\nmid a,
\]

and

\[
\phi(u)=3au^2+2bu.
\]

The centered potential

\[
\boxed{
\Psi(u)=3a\phi(u)+b^2=(3au+b)^2
}
\tag{1}
\]

differs from \(3a\phi\) by a constant.  Therefore all potential
**differences**, and hence \(W_\square\), are unchanged up to one fixed
nonzero scalar.

## 1. The scaled matching system

For two oriented chords

\[
(y+j,y),\qquad (y'+k,y'),
\]

the frequency-scaled potential matching is

\[
\Psi(y+j)=\lambda\Psi(y'+k),
\tag{2}
\]

\[
\Psi(y')=\lambda\Psi(y).
\tag{3}
\]

Set

\[
X=3ay+b,\qquad
Y=3ay'+b,\qquad
J=3aj,\qquad
K=3ak.
\]

Then (2)--(3) become

\[
(X+J)^2=\lambda(Y+K)^2,
\tag{4}
\]

\[
Y^2=\lambda X^2.
\tag{5}
\]

Choose \(\mu\) in the algebraic closure with

\[
\mu^2=\lambda.
\]

Equation (5) gives

\[
Y=\varepsilon\mu X,
\qquad
\varepsilon\in\{\pm1\}.
\]

Equation (4) then gives

\[
X+J=\delta\mu(Y+K),
\qquad
\delta\in\{\pm1\},
\]

hence

\[
\boxed{
(1-\delta\varepsilon\lambda)X
=
\delta\mu K-J.
}
\tag{6}
\]

This completely classifies the fibre.

## 2. Generic scaling: at most four solutions

If

\[
\lambda\notin\{1,-1\},
\]

then

\[
1-\delta\varepsilon\lambda\ne0
\]

for every sign pair \((\delta,\varepsilon)\).

Thus (6) fixes \(X\), hence \(Y\), for each of the four sign pairs.

Therefore

\[
\boxed{
\#\{(y,y')\in\overline{\mathbf F}_p^2:
(2),(3)\}\le4,
\qquad
\lambda\ne\pm1.
}
\tag{7}
\]

The same bound holds a fortiori over \(\mathbf F_p\) and after imposing
actual-root membership.

## 3. The only positive-dimensional exceptional scalings

A positive-dimensional component can occur only if the coefficient of \(X\)
in (6) vanishes:

\[
\delta\varepsilon\lambda=1.
\tag{8}
\]

Since \(\delta\varepsilon=\pm1\), necessarily

\[
\lambda=\pm1.
\]

### 3.1 \(\lambda=1\)

A one-dimensional component requires, in addition,

\[
\delta\mu K-J=0.
\]

Since \(\mu^2=1\), this is equivalent to

\[
\boxed{
J^2=K^2,
\qquad\text{i.e.}\qquad
j^2=k^2.
}
\tag{9}
\]

Thus the only exceptional gap relations are

\[
j=k
\quad\text{or}\quad
j=-k.
\]

Away from (9), the system again has at most four points.

### 3.2 \(\lambda=-1\)

Now \(\mu^2=-1\).  A one-dimensional component requires

\[
J=\delta\mu K,
\]

and hence

\[
\boxed{
J^2=-K^2,
\qquad\text{i.e.}\qquad
j^2=-k^2.
}
\tag{10}
\]

If \(-1\) is nonsquare modulo \(p\), there are no nonzero
\(\mathbf F_p\)-gap pairs satisfying (10).  If \(-1\) is square, (10) is the
two fixed gap-ratio directions

\[
j/k=\pm\sqrt{-1}.
\]

Away from (10), the fibre again has at most four points.

## 4. Interpretation as the exact dual-hyperbola Gram geometry

For arbitrary chord coefficients \(c_{j,y}\), define

\[
L_j(r,s)
=
\sum_y
c_{j,y}
e_p\bigl(r\Psi(y+j)+s\Psi(y)\bigr).
\]

The complete scaled Gram

\[
\sum_{r,s\in\mathbf F_p}
L_j(r,s)
\overline{L_k(\lambda r,\lambda^{-1}s)}
\]

is, by additive orthogonality,

\[
p^2
\sum_{y,y'}
c_{j,y}\overline{c_{k,y'}}
1_{\Psi(y+j)=\lambda\Psi(y'+k)}
1_{\Psi(y')=\lambda\Psi(y)}.
\tag{11}
\]

Therefore Sections 2--3 show:

* for every \(\lambda\ne\pm1\), the Gram has at most four physical
  root-pair terms;
* for \(\lambda=1\), only equal/opposite gaps can support a long fibre;
* for \(\lambda=-1\), only the two quarter-turn gap directions
  \(j^2=-k^2\) can support a long fibre.

The generic dual-hyperbola scaling is therefore algebraically rigid before
any estimate on the row weights.

## 5. Relation to the direct Gauss-expansion attempt

Gauss-expanding the two multiplicative characters attached to

\[
W_\square=-\Delta A\,\Delta B
\]

produces two independent additive frequencies.  A single fixed-frequency
cofactor-chirp identity does not by itself close the problem because the
true reciprocal row factor

\[
1/N_g
\]

depends on the physical score row.

However, after the Mellin square is expanded, equality of the dual products
forces exactly the scaling relation

\[
(r',s')=(\lambda r,\lambda^{-1}s).
\]

Equation (11) identifies the complete algebraic kernel of that comparison.
Hence the remaining row-normalized problem has only three exceptional
scaling types to manage:

1. \(\lambda=1,\ j=k\) (diagonal);
2. \(\lambda=1,\ j=-k\) (antipodal/reflection);
3. \(\lambda=-1,\ j^2=-k^2\) (quarter-turn, when available).

All other gap/scaling interactions are finite-fibre.

## 6. Strategic consequence

This narrows A01/A02's missing signed \(n^{-1}\) factor substantially.

A new scalar Kloosterman theorem is not needed for the generic scaling
geometry.  The next job is to keep the reciprocal row weights and show that
the three exceptional scaling families are either:

* already paid by diagonal / cross-sign / bounded-direction cuts; or
* forced into a shared-root / reflected-root structure that A04/A09 can
  count.

If those exceptional families are paid, the dual-hyperbola obstruction is
reduced to a bounded-fibre row-coupled sum.
