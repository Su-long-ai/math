# The affine reciprocal \(q\)-denominator locus

This pays for the specific mixed sheared affine-reciprocal subcase
\(2q=(k+1)(l+1)\) after setting \(d=1\) by \(u=dx\), where
\(d=[u^2](W-V)/3\), and \(q=[x]Q\) in the
[affine normal form](even-degree-nine-linear-reciprocal-pure-axis.md).
It gives a fixed finite menu of rational score cubeclasses and
hence \(O_\eta(M^\eta n^3)\) actual ordered equal-score triple
pairs by the [binary norm argument](even-degree-nine-linear-reciprocal-b-axis-closure.md).
It does not assert the identity for a general affine reciprocal.

We may take \(k\ne1\) and \(l\notin\{0,1\}\), since the
[unit field](even-degree-nine-linear-reciprocal-unit-field.md),
[unsheared](even-degree-nine-linear-reciprocal-mixed-unsheared.md),
and [unit shear](even-degree-nine-linear-reciprocal-unit-shear.md)
cases are separate. On the mixed chart \(a,b,k\ne0\) and the
exact field equation is \(g=a^2k^2+abh+kb^2=0\).
The score cubeclass is represented by \(H=k(a/b)^2\).

Use \(R=x^3-3kx-h,\ T=ax^2+bx-2ak\) and
\[
 P=((x+l)^3+K)R^2+3(x+l)^2RT+3(x+l)T^2+\operatorname{quo}_x(T^3,R).
\]
Here \(K=1/(4d^3)\). The upper coefficients give
\(Q=x^2+qx+a-2k+1+(q-l)q\),
\(J=x^3+lx^2+(a-2k+1)x+j_0\), and force \(j_0\) from degree
six. In the remainder \(P-J^3+3Q^2J-2Q^3\), the coefficient
\(f_5\) determines \(U=K+h\) with coefficient \(-2l\), and
\(f_4\) then determines \(b\), with coefficient \(3(k-1)\);
\(b\) is affine in \(h\). Substitute these forced values,
take reduced numerators of \(g,f_3,f_2,f_1,f_0\), and then
set \(q=(k+1)(l+1)/2\). Call the results
\(G,C_3,C_2,C_1,C_0\).
The key \(D=-16C_2/(3(k-1)^2)\) is independent of \(h\)
and cubic in \(a\) with leading coefficient 32.

## 1. \(a\ne l^2-1\)

Take \(\operatorname{Res}_h(G,C_3)\) and
\(\operatorname{Res}_h(G,C_1)\).
After discarding factors supported on
\(l,k-1,a-l^2+1\), each has a single remaining factor, of
respective multidegrees in \(a,k,l\) given by \((8,9,18)\)
and \((9,11,20)\). These two factors are denoted by \(A,B\).
Each must vanish at any admissible point of this branch.
Now take \(\operatorname{Res}_a(D,A)\) and
\(\operatorname{Res}_a(D,B)\) and discard factors only on
\(l,l-1,k-1\). The resulting polynomials have \((k,l)\) degrees
\((29,38)\) and \((35,50)\) and are primitive in \(k\)
over \(\mathbb Q[l]\). Their \(k\)-degrees are preserved
at \(l=3\) modulo 101, where their \(k\)-resultant is \(36\).
This proves a fixed finite \(l,k\) menu; then \(D=0\)
gives finitely many \(a\).

For fixed \(l,k,a\), the forced \(b(h)\) is affine. If
\(g(h)\) is a nonzero polynomial, only finitely many \(h\)
and \(b\) are allowed. If it is identically zero, \(b\) must
be constant: at a zero of a nonconstant affine \(b\),
\(g=a^2k^2\ne0\). Thus even the latter case has fixed \(H\).

## 2. \(a=l^2-1\)

Now the forced \(b\) is independent of \(h\), as the \(h\)-coefficient
in \(f_4\) is \(3(a-l^2+1)\). The remaining field equation is
linear in \(h\) with leading coefficient \(ab\ne0\).
Solve for \(h\) and substitute it in \(C_3\). The resulting
reduced numerator, and \(C_2\), each has only one factor after
discarding factors on \(l-1,k-1\). These two primitive-in-\(k\)
polynomials have respective \((k,l)\) degrees \((7,9),(3,4)\).
Their \(k\)-degrees remain unchanged at \(l=3\) modulo 101,
where the \(k\)-resultant is \(34\). This again gives a finite
\(l,k\) menu, and now \(a,b\) are determined outright.

[Exact resultant certificate](../experiments/even_degree_nine_linear_reciprocal_q_denominator.py).
The finite-field witnesses only certify characteristic-zero
polynomial nonvanishing; no reduction-lifting of solution sets
is used.
