# A finite score menu at normalized unit shear

In the mixed affine-reciprocal branch \(A_0B_0\ne0\), put
\(d=[u^2](W-V)/3\). This note treats just the selected identity
\(\ell=d\ne0\); it is not asserted to hold in arbitrary charts.
All true noncube scores admitted by this identity belong to a
fixed finite menu of rational cubeclasses. By the
[actual binary-norm count](even-degree-nine-linear-reciprocal-b-axis-closure.md)
their ordered equal-score triple pairs contribute
\(O_\eta(M^\eta n^3)\) without contact or height hypotheses.

Substitute \(u=dx\) as in the
[unsheared calculation](even-degree-nine-linear-reciprocal-mixed-unsheared.md),
and rename variables: \(d=1\), \(l=\ell/d=1\),
\(R=x^3-3kx-h\), \(T=ax^2+bx-2ak\), \(K=1/(4d_{\rm old}^3)\).
The monic polynomial is
\[
 P=((x+l)^3+K)R^2+3(x+l)^2RT+3(x+l)T^2+
                      \operatorname{quo}_x(T^3,R).
\]
With \(Q=x^2+q x+a-2k+1+(q-l)q\) and
\(J=x^3+l x^2+(a-2k+1)x+j_0\), the degree-six equation
determines \(j_0\). Write \(f_i=[x^i](P-J^3+3Q^2J-2Q^3)\).
The cubic-field constraint is \(g=a^2k^2+abh+kb^2=0\)
and the score cubeclass is given by \(H=k(a/b)^2\);
\(a,b,k\ne0\). Put \(U=K+h\), determined by \(f_5=0\)
because its coefficient is \(-2l\).

## 1. \(k\ne1\)

Once \(U\) is forced, \(f_4=0\) solves \(b\) with coefficient
\(3(k-1)\). Substitute this forced \(b\), take reduced numerators
in the ambient \(l\)-chart and then specialize \(l=1\).
Call the results from \(g,f_3,f_2,f_1,f_0\) respectively
\(G,C_3,C_2,C_1,C_0\). We have
\([h^2]G=4a^2\) and \(D=C_2/(-3(k-1))\) independent of \(h\),
with \([a^3]D=2(k-1)\).

Let
\[
 A=\frac{\operatorname{Res}_h(G,C_3)}{16(k-1)^2a^2},\qquad
 B=\frac{\operatorname{Res}_h(G,C_1)}{144(k-1)^4a^2}.
\]
For \(E=q-k-1\ne0\), the two further necessary equations are
\[
 S=\frac{\operatorname{Res}_a(D,A)}{-512(k-1)^3 E^{11}}=0,\qquad
 T=\frac{\operatorname{Res}_a(D,B)}{256(k-1)^2 E^{11}}=0 .
\]
All quotients are exact. Both polynomials are primitive in \(q\)
over \(\mathbb Q[k]\). Their \(q\)-degrees \(23,29\) are unchanged
at \(k=2\) modulo 101, where the \(q\)-resultant is \(43\).
Consequently there are only finitely many \(k,q\).
Then \(D=0\) and \(G=0\), by their leading terms, give
finitely many \(a,h\), and the forced \(b\) gives finite \(H\).

At \(q=k+1\), the specialization of \(D\) is
\(a^2(k-1)(2a-3k+3)\), forcing \(a=3(k-1)/2\).
With these two substitutions
\(\operatorname{Res}_h(G,C_3)\) is the nonzero polynomial
\(-6561(k-1)^{12}(10k^4-108k^3-33k^2-10k-3)/16\).
This likewise makes the menu finite.

## 2. \(k=1\)

With \(l=1\), after forcing \(U\) the coefficient of \(h\)
in \(f_4\) is \(3a\); use it to determine \(h\).
If \(q=2\), the residual \(g=(a+b)^2\) forces \(b=-a\),
giving \(H=1\), a cube excluded in this noncube chart.

If \(q\ne2\), the residual \(f_3\) is linear in \(b\)
with coefficient \(-3(q-2)(2a+2q^2-5q+2)/a\).
When this is nonzero, substitute the resulting \(b\) in \(g,f_2\)
and take the \(a\)-resultant of their reduced numerators.
It is a nonzero polynomial in \(q\), so \(q\) is on a fixed menu.
When that coefficient is zero,
\(a=-q^2+5q/2-1\) and the residual \(f_2\) becomes
\(3(q-2)^3(12q^3-12q^2-3q+4)/8\), again a nonzero polynomial
in \(q\). In both branches \(q\ne0\), since at \(q=0\)
\(f_2\ne0\). For fixed \(q\ne0,2\),
\[
 f_2=-3(q-2)(-6a^2q+3q^3-14q^2+20q-8)/4
\]
pins finitely many \(a\), and then \(g\) is quadratic with leading
coefficient 1 in \(b\). So \(H=(a/b)^2\) stays on a fixed finite menu.

[Exact symbolic certificate](../experiments/even_degree_nine_linear_reciprocal_unit_shear.py).
