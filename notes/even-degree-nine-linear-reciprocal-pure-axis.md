# The affine reciprocal normal form and an unsheared axis exclusion

This is a local pure-cubic cut for the
[canonical even degree-nine chart](even-degree-nine-noncube-quotient-and-cyclic-shapes.md).
Take coprime squarefree monic cubics \(V,W\) and let
\(P=V^2W\) be the monic \(t^2\) polynomial. Assume the flat
contact-divisor condition \([x^2](W^{-1}\bmod V)=0\), and take
only the case where the reciprocal has degree exactly one. The
[constant case](even-degree-nine-constant-reciprocal-flat-cut.md)
is separate. We exclude the entire genuinely affine reciprocal
case with \(A_0B_0=0\) and \(\ell=0\); sheared axes and generic
mixed field coordinates are not addressed by this exclusion.

## 1. Exact affine normal form

Normalizing the leading term of the affine reciprocal gives the
polynomial Bezout identity
\[
 (x-p)W-(x-r)V=\eta,\qquad\eta\ne0 .
\]
The coefficient of \(V\) is monic linear because \(V,W\) are
monic cubics. Equality \(p=r\) would give a nonconstant divisor
of \(\eta\). The displayed equality can be written
\((x-p)(W-V)+(r-p)V=\eta\); hence \(W-V=3dQ\) with
\(3d=p-r\ne0\) and \(Q=x^2+qx+q_0\) monic. It follows that
\[
 V=(x-p)Q+\gamma,\quad W=(x-r)Q+\gamma,\quad
 \gamma=\eta/(r-p)\ne0.
\]
Conversely, these forms give the affine reciprocal. Put \(J=V+dQ\);
multiplication yields
\[
 P=J^3-3d^2Q^2J+2d^3Q^3.
\]
In the full true chart, the monic polynomial is
\[
 R=x^3-3kx-h,\quad T=ax^2+bx-2ak,\quad
 P=((x+\ell)^3+1/4)R^2+3(x+\ell)^2RT+3(x+\ell)T^2+
                   \operatorname{quo}_x(T^3,R).
\]
Comparing degrees eight and seven gives
\[
 J=x^3+\ell x^2+(a-2k+d^2)x+j_0,\qquad
 q_0=a-2k+d^2+(q-\ell)q .
\]
Degree six determines \(j_0\) linearly. This reduces the true
model to six residual coefficient equations, without assuming a
rational forecast for any actual tuple.

## 2. The unsheared pure axes

If \(B_0=0\) and \(\ell=0\), then \(k=a=0\) and \(P\) belongs
to \(\mathbb R[x^3]\). Here \(V\) is the monic gcd of \(P,P'\),
and \(W=P/V^2\). Multiplicities of roots are invariant under
\(x\mapsto\zeta_3 x\); the two root sets, each of cardinality
three, are therefore separately invariant. Neither can contain zero
(an invariant set containing it has size \(1\bmod3\)). Thus both
\(V,W\) have the form \(x^3+\mathrm{constant}\), inconsistent
with \(d\ne0\).

If \(A_0=0\), \(B_0\ne0\), and \(\ell=0\), then \(k=b=0\) and
\(a\ne0\). Put \(r_*=q/d\), write it as \(r\) below, and let
\(D=d^3\). Denote by \(f_i\) the coefficient of \(x^i\) in
\(P-J^3+3d^2Q^2J-2d^3Q^3\). Then \(f_5=0\) gives
\[
 a=-d^2(2-2r+3r^2).
\]
The equations \(f_4/d^2=f_2/(-d^4/4)=0\) become the linear system
\[
 \begin{split}
 -r(3r-2)h+2r(3r^2-3r+1)D+(6r^2-4r+3)/4&=0,\\
 -8U_4(r)h+8rU_5(r)D+U_4(r)&=0,
 \end{split}
\]
where
\[
 U_4(r)=9r^4-12r^3+13r^2-8r+3,\qquad
 U_5(r)=9r^4-9r^3+6r^2-4r+2.
\]
At \(r=0\) the first equation fails. Otherwise the determinant
is \(24rF_6(r)\), with
\[
 F_6(r)=9r^6-27r^5+44r^4-42r^3+26r^2-10r+2.
\]
If \(F_6(r)=0\), the Cramer numerator for \(D\) is
\(-3(3r^2-2r+2)U_4(r)\), nonzero over the reals:
\[
 U_4(r)=(3r^2-2r+1)^2+3r^2-4r+2>0.
\]
For the nonsingular system Cramer's rule gives
\[
 h=-\frac{9r^6-9r^5+5r^4-r+1}{4F_6(r)},\qquad
 D=-\frac{(3r^2-2r+2)U_4(r)}{8rF_6(r)} .
\]
Substituting these, the remaining degree-one coefficient
\(d^{-2}f_1\) is
\[
 -\frac{3(2r^2-2r+1)^2(3r^2-2r+2)^2(3r^2-r+1)^3U(r)}
         {64r^2F_6(r)^2},\qquad
 U(r)=9r^4-15r^3+18r^2-13r+5 .
\]
This cannot vanish, since
\(U(r)=(3r^2-5r/2+1)^2+23r^2/4-8r+4>0\)
and each displayed quadratic with positive leading coefficient
has negative discriminant. All identities are reconstructed from
polynomial division by the
[exact check](../experiments/even_degree_nine_linear_reciprocal_axis.py).
