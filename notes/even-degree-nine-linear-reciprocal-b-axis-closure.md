# Finite score cubeclasses for the affine reciprocal on \(B_0=0\)

In the [true even noncube quotient](even-degree-nine-noncube-quotient-and-cyclic-shapes.md),
take \(B_0=0\), \(A_0\ne0\), allowing arbitrary shear \(\ell\).
If \(W^{-1}\bmod V\) for the monic contact cubics is exactly affine,
then the true score \(L\) belongs to a fixed finite menu of rational
cubeclasses. Consequently this locus contributes
\(O_\eta(M^\eta n^3)\) actual ordered same-score triple pairs, without
any restriction on native prime-square contact labels or chart height.
For the separate constant reciprocal use the
[constant cut](even-degree-nine-constant-reciprocal-flat-cut.md).

Use the [affine reciprocal normal form](even-degree-nine-linear-reciprocal-pure-axis.md):
\(P=J^3-3d^2Q^2J+2d^3Q^3\), with \(Q\) monic quadratic and
\(d=[u^2](W-V)/3\ne0\). Substitute \(u=dx\), divide the monic
contact polynomial by \(d^9\), and rescale \(J,Q\) by \(d^3,d^2\).
The new \(d\) is 1. Renaming the normalized parameters, the true
polynomial becomes
\[
 R=x^3-h,\quad T=b x,\quad
 P=((x+l)^3+K)R^2+3(x+l)^2RT+3(x+l)T^2+
                \operatorname{quo}_x(T^3,R),\qquad
 h=A_0^3 L/d^3,\quad K=1/(4d^3).
\]
The value \(b\ne0\) comes from the nonzero coefficient
\(c_1/(\sigma d^3)\) in the true chart. Also \(h\ne0\).
The unsheared case \(l=0\) is cyclic, hence not genuinely affine;
equivalently the degree-five equation below has positive constant
quadratic coefficient in \(q\) when \(l=0\).

Write \(Q=x^2+q x+1+(q-l)q\), \(J=x^3+l x^2+x+j\).
Degree six determines \(j\) linearly. Let \(f_i=[x^i]\bigl(P-J^3+
3Q^2J-2Q^3\bigr)\), and substitute \(U=K+h\). Then
\[
 f_5=3l^2-12lq-2lU+4l+9q^2-6q+6 .
\]
In particular \(U\) is determined. Substitution in \(f_4\) gives a
linear equation in \(b\), with leading coefficient \(-3\);
thus \(b=b_0(l,q,h)\), an explicit rational expression with no
denominator zeros at \(l\ne0\).

Evaluate the remaining coefficients at these two forced values and
write \(A=4l^2 f_3,\ B=4l f_2,\ C=4f_1\). These are integer
polynomials, and \(A\) has degree two in \(h\) with leading term
\(-12l^2(l-1)(l+1)\). For \(l\ne0,1\), an actual point forces both
of the following integer polynomials to vanish:
\[
 R_1=\operatorname{Res}_h(A,B)/(36l^2(l-1)),\qquad
 R_2=\operatorname{Res}_h(A,C)/(-36l^2).
\]
The divisions are exact. The polynomials are primitive in \(q\)
over \(\mathbb Q[l]\), and their \(q\)-degrees are \(8,10\).
The exact checker verifies all of this and also certifies that
\(\operatorname{Res}_q(R_1,R_2)\not\equiv0\): at \(l=3\)
modulo 101 the degrees are unchanged and the resultant is \(-14\).
The vectors of coefficients in descending degree at that
specialization are
\[
 (-14,-27,-29,34,10,31,-30,23,-10),\quad
 (-45,37,22,-48,-30,-39,9,40,50,10,-37).
\]
Thus \(l\) belongs to a fixed finite set, and by primitivity
each resulting \(l\) allows finitely many \(q\).
For \(l\ne \pm1\) there are then at most two \(h\) by the
nonzero leading coefficient of \(A\). For \(l=-1\), \(B\)
has linear coefficient \(48q\) in \(h\), and its value at
\(q=0\) is 39, giving the same finiteness. At \(l=1\),
\(B=-9(q-1)^4\) forces \(q=1\), but
\(b_0(1,q,h)=2(q-1)^3\) then violates \(b\ne0\).
This finishes the fixed finite \(h\) menu, hence the score
cubeclass menu since \(h=(A_0/d)^3 L\).

To count actual tuples, for any one fixed rational cubeclass choose
two actual signed roots. If their sum of cubes is nonzero, the third
and the score's cube multiplier solve the corresponding nonzero
[binary cubic norm](pure-secant-conics-cubic-score-class-closure.md#2-exact-ideal-norm-completion),
with divisor-many choices. The sign-cancelling first pair only
gives \(O(n^2)\) triples in total. This is
\(O_\eta(M^\eta n^2)\) source triples. Each exact nonzero score
has at most \(O_\eta(M^\eta n)\) actual mates by fixing its first
root and applying the binary sum-of-cubes divisor bound; the
exceptionally zero binary score is one first root and \(O(n)\)
cancelling pairs. This gives the absolute announced count.
No finiteness result for mixed axes or for the opposite sheared
axis is needed in this argument.

[Exact symbolic certificate](../experiments/even_degree_nine_linear_reciprocal_b_axis.py).
