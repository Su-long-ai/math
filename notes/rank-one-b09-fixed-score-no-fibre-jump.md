# Rank-one B09 correspondence has no fixed-score fibre jump

**Branch:** research/global-secant-code-pricing  
**Date:** 2026-12-04  
**Status:** proved a uniform refinement of the exact rank-one B09 inverse.
The separable one-chord quotient
\[
V(b)=\frac{\varphi(b_1,b)}{\varphi(b_2,b)}
\]
is nonconstant on **every** live nonzero fixed-score chord curve whenever
\(b_1\ne b_2\).  Hence the first two equations of the exact rank-one
correspondence are uniformly bounded-fibre in both directions, with no
hidden positive-dimensional fibre-jump locus.

This continues the exact normal form
\[
d(b)-d(a)=D,\qquad
U(a)V(b)=c,
\]
from the characteristic-zero rank-one B09 branch.

Let
\[
P_\kappa(x)=x^3+\kappa x.
\]

For an oriented chord \(c=(x,y)\), write
\[
j=x-y,\qquad s=x+y,\qquad
q=Q_\kappa(x,y)=\frac{j^2+3s^2+4\kappa}{4},
\]
so
\[
d(c)=j q.
\]
On the live chart \(d(c)\ne0\), hence \(j q\ne0\).

For a target chord \(b=(z,w)\), write
\[
k=z-w,\qquad t=z+w,\qquad
r=Q_\kappa(z,w)=\frac{k^2+3t^2+4\kappa}{4}.
\]

The antisymmetric literal B09 kernel is
\[
\varphi(c,b)=\frac{jr-kq}{\mu(c,b)},
\]
where
\[
\mu(c,b)=
\frac{(z-x)Q_\kappa(w,y)-(w-y)Q_\kappa(z,x)}
     {(z-x)Q_\kappa(z,x)}.
\]

## 1. The fixed target-score cubic

Fix a nonzero exact target score
\[
d(b)=h\ne0.
\]
Then \((t,k)\) lies on
\[
\boxed{
\mathcal C_h:\quad
k(k^2+3t^2+4\kappa)=4h.
}
\tag{1}
\]

This affine cubic is absolutely irreducible.  Indeed a reducible plane
cubic has a linear factor.  A nonvertical line \(t=ak+b\) cannot divide
(1), because substituting \(k=0\) leaves the nonzero constant \(-4h\).
A vertical line \(k=k_0\) would have to kill the \(t^2\)-coefficient,
forcing \(k_0=0\), again leaving \(-4h\ne0\).

Thus a rational function on \(\mathcal C_h\) is constant exactly when its
Laurent expansions agree as one constant on all projective branches.

## 2. The branch \(k=0\) at infinity reads the source midpoint

Put
\[
u=t^{-1}.
\]
At the projective point
\[
P_0=[t:k:u]=[1:0:0],
\]
equation (1) gives
\[
k=\frac{4h}{3}u^2-\frac{16\kappa h}{9}u^4+O(u^6).
\tag{2}
\]

Direct substitution in the literal kernel gives
\[
\boxed{
\begin{aligned}
\varphi(c,b)
={}&-\frac{3}{16}u^{-3}
+\frac{3s}{16}u^{-2}\\
&+
\left(
\frac{h}{8j}
+\frac{3j^2}{32}
-\frac{5\kappa}{8}
-\frac{9s^2}{32}
\right)u^{-1}
+O(1).
\end{aligned}
}
\tag{3}
\]

The leading coefficient is independent of the source chord.

Now take two distinct clean reference chords
\[
c_i=(x_i,y_i),\qquad
(s_i,j_i,q_i),\qquad i=1,2,
\]
and define
\[
V_h(b)=\frac{\varphi(c_1,b)}{\varphi(c_2,b)}.
\tag{4}
\]

If \(V_h\equiv C\) on \(\mathcal C_h\), the \(u^{-3}\)-terms in (3)
force
\[
\boxed{C=1.}
\tag{5}
\]
The \(u^{-2}\)-terms then force
\[
\boxed{s_1=s_2.}
\tag{6}
\]

## 3. The other two points at infinity read the source quadratic value

Let
\[
\alpha^2=-3.
\]
At either of the two other projective infinity points,
\[
k=\alpha t+O(t^{-1}).
\]
Along \(\mathcal C_h\),
\[
r=\frac{h}{k}.
\]
The determinant numerator satisfies
\[
j_i r-kq_i=-\alpha q_i\,t+O(1),
\]
while the switched factor has source-independent leading value
\[
\mu(c_i,b)
=
-\frac{8\alpha}{(1+\alpha)^3}+O(t^{-1}).
\]
Hence
\[
\boxed{
\varphi(c_i,b)
=
\frac{q_i(1+\alpha)^3}{8}\,t+O(1).
}
\tag{7}
\]

Therefore a constant ratio on \(\mathcal C_h\) must also satisfy
\[
\boxed{C=\frac{q_1}{q_2}.}
\tag{8}
\]
Together with (5),
\[
\boxed{q_1=q_2.}
\tag{9}
\]

Using
\[
q_i=\frac{j_i^2+3s_i^2+4\kappa}{4}
\]
and (6),
\[
j_1^2=j_2^2.
\tag{10}
\]

## 4. The opposite-gap possibility is excluded by the nonzero target score

It remains only to rule out
\[
j_2=-j_1.
\]

With \(s_1=s_2\) and \(j_1^2=j_2^2\), compare the \(u^{-1}\)-coefficients
in (3).  Constancy with \(C=1\) gives
\[
\frac{h}{8j_1}
=
\frac{h}{8j_2}.
\]
Since \(h\ne0\) and the live source gaps are nonzero,
\[
j_1=j_2.
\tag{11}
\]

Together with (6),
\[
(s_1,j_1)=(s_2,j_2),
\]
hence the two oriented reference chords are identical:
\[
\boxed{c_1=c_2.}
\tag{12}
\]

This contradicts the distinct-reference hypothesis of the two-way
rank-one branch.

Therefore:

\[
\boxed{
c_1\ne c_2,\ h\ne0
\Longrightarrow
\left.
\frac{\varphi(c_1,b)}{\varphi(c_2,b)}
\right|_{d(b)=h}
\text{ is nonconstant.}
}
\tag{13}
\]

No genericity qualifier remains.

## 5. Uniform bounded fibres on every fixed score

All rational functions involved have absolute bounded degree.
After clearing the already-deleted B09 denominator seams, (13) and Bézout
give, uniformly in every prescribed live value \(v\),
\[
\boxed{
\#\{b:\ d(b)=h,\ V_h(b)=v\}
=O_P(1)
}
\tag{14}
\]
over the algebraic closure and hence on the physical root-injective set.

By exchanging source and target roles, the identical statement holds for
\[
U(a)=\frac{\varphi(a_1,a)}{\varphi(a_2,a)}
\]
on every nonzero fixed source-score curve.

## 6. Consequence for the exact rank-one B09 escape

The dangerous exact branch has
\[
\begin{cases}
d(b)-d(a)=D,\\
U(a)V(b)=c,\\
\varphi(a,b)=A(a)B(b).
\end{cases}
\tag{15}
\]

Fix a physical source chord \(a\).  Then
\[
h=d(a)+D
\]
is fixed and nonzero on the live transition chart, while the product law
fixes
\[
V(b)=c/U(a).
\]
By (14),
\[
\boxed{
\text{fixed source }a
\Longrightarrow
O_P(1)\text{ target chords }b
}
\tag{16}
\]
uniformly, not merely away from an algebraic branch locus.

The same holds in reverse.  Thus the first two equations in (15) define a
**uniform bounded-degree two-way correspondence** on every live score
slice.  The third rank-one equation only deletes points.

This removes a previously possible hidden obstruction:

> the exact rank-one branch cannot hide its mass in a positive-dimensional
> target fibre over an exceptional physical source chord.

## 7. What remains

Equation (16) does **not** by itself give the desired \(O(n)\) common
neighbour count.  A two-dimensional physical source chord set can still
support \(O(n^2)\) points of a bounded-degree matching-like
correspondence.

Therefore the remaining obstruction is now genuinely global:

- a power-rich subset of a **uniform bounded-degree two-way
  correspondence**;
- inherited full-support holes;
- the high-\(R\) clique/principal-pair structure;
- eight-gap outside-mask divisor separation.

The next useful theorem must exploit at least two correspondence edges
sharing physical vertices, or the inherited clique/hole structure.  No
single-source fibre theorem can save another power of \(n\).

**Single-transition fibre jumps: CLOSED.**  
**Exact rank-one B09 correspondence: OPEN only as a global multi-edge
incidence object.**  
**Scalar eighth: OPEN.**
