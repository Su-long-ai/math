# The normalized unit field-parameter cut

In a mixed even noncube quotient with a genuinely affine reciprocal,
write \(d=[u^2](W-V)/3\). This note pays for the selected
identity \(A_0 B_0L=d^2\), with no restriction on \(\ell\).
All its true scores lie in a fixed finite menu of rational
cubeclasses, so the [actual triple-pair count](even-degree-nine-linear-reciprocal-b-axis-closure.md)
is \(O_\eta(M^\eta n^3)\). The identity is not forced by
genuine affinity.

Normalize \(u=dx\) as in the
[unsheared case](even-degree-nine-linear-reciprocal-mixed-unsheared.md).
The chosen identity is then \(k=1\). We may assume
\(l=\ell/d\notin\{0,1\}\): at \(l=0\) the
[unsheared cut](even-degree-nine-linear-reciprocal-mixed-unsheared.md)
already applies, and \(l=1\) is the
[unit shear cut](even-degree-nine-linear-reciprocal-unit-shear.md).
Use \(R=x^3-3x-h,\ T=ax^2+bx-2a\),
\(K=1/(4d^3)\), and
\[
 P=((x+l)^3+K)R^2+3(x+l)^2RT+3(x+l)T^2+\operatorname{quo}_x(T^3,R).
\]
With \(Q=x^2+q x+a-1+(q-l)q\),
\(J=x^3+l x^2+(a-1)x+j_0\), degree six determines \(j_0\).
Write \(f_i=[x^i](P-J^3+3Q^2J-2Q^3)\). The field equation
is \(g=a^2+abh+b^2=0\) and the score cubeclass is represented by
\(H=(a/b)^2\); in particular \(a,b\ne0\).

Throughout substitute the value of \(U=K+h\) forced by \(f_5=0\).
Put
\[
 \begin{gathered}
 z=l^2-1,\quad B=q-l-1,\quad I=3q-l+1,\\
 C=l^3-3l^2q+3l^2+4lq^2-4lq+l-3q-1,\quad
 h_1=(l^2-4lq+2l+3q^2-2q-1)/l.
 \end{gathered}
\]
In \(f_4\) the \(h\)-coefficient is \(3(a-z)\), with
\(f_4\big|_{a=z}=3BC/(2l)\).
For \(a\ne z\) this determines
\(h=h_0=h_1-BC/(2l(a-z))\).

## 1. \(a\ne z\)

If \(B=0\), then \(h_0=2\) and \(g=(a+b)^2=0\), giving
the cube \(H=1\), excluded. Thus \(B\ne0\).
Substitute \(h_0\) in \(g,f_3,f_2,f_1,f_0\) and form their reduced
numerators. The numerator from \(f_2\) is linear in \(b\) with
coefficient \(-24l(l-1)(a-z)B\). Solve it for \(b\) and call the
resulting reduced numerators from \(g,f_3,f_1,f_0\) respectively
\(Z_0,Z_3,Z_1,Z_*\).

If \(IC\ne0\), two necessary fixed quotient resultants are
\[
 R_1=\frac{\operatorname{Res}_a(Z_0,Z_3)}
               {-1048576(l-1)^8 I^2 B^{10}C^4},
 \qquad
 R_2=\frac{\operatorname{Res}_a(Z_0,Z_1)}
               {-3131031158784(l-1)^{14}I^4 B^{10}C^4}.
\]
They are primitive in \(q\) over \(\mathbb Q[l]\). Their
\(q\)-degrees \(24,29\) are unchanged at \(l=3\) modulo 101,
where their resultant is \(-3\). This gives a fixed finite menu
for \(l,q\).

If \(I=0\), substitute \(q=(l-1)/3\) into \(Z_0,Z_3\).
Their \(a\)-resultant is nonzero, since at \(l=3\) modulo 101
their \(a\)-degrees remain \(4,2\) and the resultant is \(-26\).
This gives a fixed finite menu for \(l,q\) in this branch.

If \(C=0\), use \(h_0=h_1\) in the older equations,
and solve the same \(f_2=0\) for \(b\) after substituting \(h_1\).
Let \(D\) be the \(a\)-resultant of the resulting reduced
numerators from \(g,f_3\). The \(q\)-resultant of \(C,D\) is
nonzero: at \(l=3\) modulo 101 their \(q\)-degrees remain \(2,20\)
and the resultant is 5. Since \(C\) has \(q\)-degree two for
every \(l\ne0\), this again gives a fixed finite \(l,q\) menu.

For a fixed \(l,q\), the forced \(h_0(a)\) has rational-map degree
at most one, and the forced \(b=b(a)\) is rational in \(a\).
If \(g(a)\) after these substitutions is not the zero rational
function, only finitely many \(a\) are admitted. If it vanishes
identically, write \(v=b(a)/a\) (nonzero on the actual branch).
Then \(h_0=-v-v^{-1}\); a nonconstant rational \(v\) would make
the right side of degree \(2\deg v\), by composition on
\(\mathbb P^1\), a contradiction. Hence \(v\) is constant.
Either way, \(H=v^{-2}\) is on a fixed finite menu.

## 2. \(a=z\)

Here \(a\ne0\), so \(l\ne\pm1\).
If \(B\ne0\), \(f_4=0\) forces \(C=0\).
Now \(f_2=0\) determines \(h=b+e(l,q)\) for a fixed rational
expression \(e\), with no pole at \(l(l-1)B\ne0\).
Substitute this into \(g,f_3\). The \(b\)-resultant of their
reduced numerators, call it \(D'\), gives a nonzero
\(q\)-resultant against \(C\): at \(l=3\) modulo 101 the two
\(q\)-degrees remain \(2,10\) and this resultant is \(-28\).
This gives a fixed finite \(l,q\) menu. Moreover \(g\) after
this substitute is quadratic in \(b\), leading coefficient
\(l^2\ne0\), so \(H\) has finitely many possibilities.

Finally take \(B=0\) and \(a=z\). The exact residual \(f_3\)
becomes \((h-2)(3b-2l^3+2)\).
If \(h=2\), the cube \(H=1\) is excluded. Otherwise
\(b=2(l^3-1)/3\ne0\), and \(g\) determines \(h\).
The resulting \(f_0\) is the nonzero rational function
\[
 -\frac{(l-1)^4(l+2)(2l^2+5l+5)^2(2l^4+8l^3+16l^2+14l+5)}
        {36(l+1)^2(l^2+l+1)^2}.
\]
Thus \(l\), and then \(H\), are again on fixed finite menus.

Every denominator and finite-field witness above is checked from the
true monic polynomial by the
[exact script](../experiments/even_degree_nine_linear_reciprocal_unit_field.py).
The finite-field evaluations only certify nonvanishing of
characteristic-zero resultants, not lifting of solutions.
