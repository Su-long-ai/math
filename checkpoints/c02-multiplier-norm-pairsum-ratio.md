# C02 checkpoint — B04 multiplier norm is an oriented pair-sum ratio

**Status: PROVED exact shape identity and finite norm/split fibres.**
The scalar eighth remains open.

This sharpens the inert-prime cube-twist trichotomy by expressing the
nontrivial B04 multiplier quadratic directly in a physical pair-sum
coordinate.

## 1. Center the B04 shape

For one native B04 edge
\[
e=(D,C,A,B),
\qquad
r=C-D\ne0,
\]
write
\[
\alpha=\frac{A-B}{r},
\qquad
L=\frac{B-D}{r}.
\]
Introduce
\[
\boxed{
u:=2L+\alpha-1
=\frac{A+B-C-D}{C-D}.
}
\tag{1}
\]
Thus \(u\) is the exact pair-sum defect, normalized by the graph gap.

The raw quadratic whose two roots are the nontrivial leading multipliers is
\[
Q_{\alpha,L}(z)
=
A_2(z-1)^2+3A_1(z-1)+3(\alpha-1),
\]
with
\[
A_1=2\alpha L+\alpha^2-1,
\qquad
A_2=3\alpha L^2+3\alpha^2L+\alpha^3-1.
\]

Let
\[
q_{\alpha,u}(z)=z^2-S(\alpha,u)z+\Pi(\alpha,u)
\]
be its monic form on \(A_2\ne0\).

## 2. Exact coefficient formula

Substituting
\[
L=\frac{u-\alpha+1}{2}
\]
and collecting coefficients gives
\[
\boxed{
S(\alpha,u)
=
\frac{
2(\alpha^3+3\alpha u^2-3\alpha+2)
}{
\alpha^3+3\alpha u^2+6\alpha u+3\alpha-4
},
}
\tag{2}
\]
and
\[
\boxed{
\Pi(\alpha,u)
=
\frac{
\alpha^3+3\alpha u^2-6\alpha u+3\alpha-4
}{
\alpha^3+3\alpha u^2+6\alpha u+3\alpha-4
}.
}
\tag{3}
\]

Define
\[
\mathcal F_\alpha(u)
=
\alpha^3+3\alpha u^2+6\alpha u+3\alpha-4.
\tag{4}
\]
Then (3) is the particularly simple orientation identity
\[
\boxed{
\Pi(\alpha,u)
=
\frac{\mathcal F_\alpha(-u)}
     {\mathcal F_\alpha(u)}.
}
\tag{5}
\]

Reversing the normalized pair-sum defect therefore inverts the product of
the two nontrivial B04 multipliers:
\[
\boxed{
\Pi(\alpha,-u)=\Pi(\alpha,u)^{-1}
}
\tag{6}
\]
whenever both sides are on the good monic chart.

This identity is over characteristic zero and may also be reduced modulo any
good first prime.

## 3. Fixed multiplier norm has at most two normalized pair-sum defects

Fix a generic direction \(\alpha\ne0\) and a prescribed multiplier product
\(c\).  Equation
\[
\Pi(\alpha,u)=c
\]
is equivalent to
\[
\boxed{
3\alpha(1-c)u^2
-6\alpha(1+c)u
+(1-c)(\alpha^3+3\alpha-4)=0.
}
\tag{7}
\]

This polynomial is never identically zero:

- if \(c\ne1\), its quadratic coefficient is nonzero;
- if \(c=1\), (7) reduces to
  \[
  -12\alpha u=0,
  \]
  so \(u=0\).

Hence
\[
\boxed{
\#\{u:\Pi(\alpha,u)=c\}\le2
}
\tag{8}
\]
on every fixed generic direction.

In particular
\[
\boxed{
\Pi(\alpha,u)=1
\Longleftrightarrow
u=0
}
\tag{9}
\]
on the good chart with \(\alpha\ne0\).

Thus the generic norm lanes produced by the inert-prime Frobenius
trichotomy,
for example
\[
\Pi_1=\Pi_2
\qquad\text{or}\qquad
\Pi_1\Pi_3=1,
\]
have only two possible normalized pair-sum defects on the edge whose
direction is fixed after the other multiplier norm is prescribed.

## 4. Split quadratic lane is quartic in the same physical coordinate

The split alternative in the Frobenius trichotomy is
\[
\Pi=S^2.
\]
Using (2)--(3), its numerator is
\[
\boxed{
-3\alpha\Bigl(
\alpha^5
+6\alpha^3u^2
-10\alpha^3
+8\alpha^2
+9\alpha u^4
-18\alpha u^2
+9\alpha
+24u^2
-8
\Bigr).
}
\tag{10}
\]

For \(\alpha\ne0\), this is a nonzero polynomial of degree at most four in
\(u\).  Therefore
\[
\boxed{
\#\{u:\Pi(\alpha,u)=S(\alpha,u)^2\}\le4.
}
\tag{11}
\]

The additional root-evaluation condition in the inert-prime split
trichotomy can only reduce this count.

So both the generic norm branch and the split branch are finite in the same
physical transverse coordinate \(u\).

## 5. Physical completion after fixing an anchor

Once \((\alpha,u)\) is fixed,
\[
L=\frac{u-\alpha+1}{2}
\]
is fixed as well.

The previous C02 finite-shape checkpoint proves that, after fixing one graph
anchor \(D\) (or symmetrically \(C\)) and the exact nonzero edge level \(t\),
the scale
\[
r=C-D
\]
satisfies one nonzero polynomial equation of degree at most three.
Consequently
\[
\boxed{
\#\{\text{physical edges with fixed }
(D,t,\alpha,\Pi)\}
=O(1)
}
\tag{12}
\]
on a generic norm lane, and the same statement holds with a different
absolute constant on a split lane.

Thus the multiplier-product exceptions have no hidden free \(L\)- or
pair-sum coordinate once the direction is fixed.

## 6. Interpretation for the current C02/B04 frontier

The four cube-product prefix resonances were first reduced to finite
\(L\)-fibres.  Equations (1)--(5) identify the reason:

> the multiplier product is exactly an oriented rational norm in the
> normalized physical pair-sum defect.

The live exception is therefore genuinely a **direction aggregation**
problem.  Transversely to direction, the norm branch has degree two and the
split branch degree four.

This is better aligned with the already-proved C02 anchored
direction-height estimate and C01's high-direction / phase-rich
dichotomy than the original degree-12/24 resultant formulation.

## 7. Successor

Use the physical coordinate
\[
u=\frac{A+B-C-D}{C-D}
\]
when summing exceptional directions.

The next target is to combine:

1. the \(O(1)\) anchored completion (12);
2. C02's
   \[
   M^{o(1)}\min(n,1+M/H_{\rm dir})
   \]
   bound at one primitive direction;
3. C01's prime-averaged high-direction/phase-rich split.

No further algebraic classification in \(L\) is needed.
