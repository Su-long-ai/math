# Finite score cubeclasses in the unsheared mixed affine reciprocal

In the [noncube even chart](even-degree-nine-noncube-quotient-and-cyclic-shapes.md),
take \(A_0B_0\ne0\) but \(\ell=0\), and assume the flat reciprocal
\(W^{-1}\bmod V\) is genuinely affine. The true score class belongs
to a fixed finite rational menu. Hence this locus contributes
\(O_\eta(M^\eta n^3)\) actual ordered same-score triple pairs,
with no contact-prime or coefficient-height restriction. In conjunction
with the two pure field
[axes](even-degree-nine-linear-reciprocal-a-axis-closure.md),
the unresolved affine-reciprocal subcase has
\(A_0B_0\ell\ne0\).

Normalize \(u=dx\), where \(d=[u^2](W-V)/3\ne0\), and
rename coefficients on the rescaled chart. In the
[affine reciprocal form](even-degree-nine-linear-reciprocal-pure-axis.md)
\(P=J^3-3Q^2J+2Q^3\), we have
\[
 \begin{gathered}
 R=x^3-3kx-h,\quad T=ax^2+bx-2ak,\quad K=1/(4d^3),\\
 P=(x^3+K)R^2+3x^2RT+3xT^2+\operatorname{quo}_x(T^3,R),\\
 Q=x^2+q x+a-2k+1+q^2,\quad J=x^3+(a-2k+1)x+j_0 ,
 \end{gathered}
\]
with \(j_0\) determined by degree six. Here \(a,b,k,K\)
are nonzero. The exact cubic-field relation and true score class are
\[
 g=a^2 k^2+abh+kb^2=0,\qquad
 H=k(a/b)^2=B_0^3L/A_0^3 .
\]
The ratio follows since \(k=A_0B_0L/d^2\),
\(a=c_2/(\sigma d^2)\), and \(b=c_1/(\sigma d^3)\)
in the canonical quotient. Thus a finite menu for \(H\)
suffices. Let \(f_i=[x^i](P-J^3+3Q^2J-2Q^3)\).

## 1. \(k=1\) is empty

In this case \(f_5=3(3q+1)(q-1)\).
At either \(q=1\) or \(q=-1/3\), the coefficient of \(h\) in \(f_4\)
is \(a\), so solve \(f_4=0\) for \(h\).
For \(q=1\), \(f_2\) then equals \(3K(a+1)^2\), forcing \(a=-1\).
Now \(f_3=-K(3b+2)\), so \(b=-2/3\);
\(g=25/9-2K/3\) forces \(K=25/6\), but \(f_0\ne0\)
at these values.
For \(q=-1/3\), after solving for \(h\), \(f_2\) is linear
in \(b\) with coefficient \(-8\). Substitute its forced value into
\(g,f_3,f_1,f_0\), and take reduced numerators.
The three resultants in \(K\) of the first numerator against each
of the others have monic gcd \(a^2\) over \(\mathbb Q[a]\).
This contradicts \(a\ne0\). Both checks are exact in the linked script.

## 2. \(k\ne1\): generic coefficient branches

Write \(U=K+h\). First \(f_5=0\) forces
\[
 a=\frac{-k^2-2k+3q^2-2q+2}{k-1}.
\]
Then \(f_4\) has coefficient \(3(k-1)\) at \(b\),
so it determines \(b\) as an affine function of \(U,h\).
Substitute these two forced values; denote the reduced numerators of
\(g,f_3,f_2,f_1,f_0\) by \(G,Y_3,Y_2,Y_1,Y_0\).
The polynomial \(Y_2\) is linear in \(h\), with coefficient
\[
 -3E_1E_2,\qquad E_1=-k+2q-1,\quad
 E_2=-3k+3q^2-2q+2.
\]
If \(E_1E_2\ne0\), solve \(Y_2=0\) for \(h\), which is
affine in \(U\). Call the resulting reduced numerators of
\(G,Y_3,Y_1\) respectively \(G_0,C_3,C_1\). The exact polynomials
\[
 R_1=\frac{\operatorname{Res}_U(G_0,C_3)}{-9(k-1)^2 E_1^4 E_2^2},
 \qquad
 R_2=\frac{\operatorname{Res}_U(G_0,C_1)}{-81(k-1)^4 E_1^4 E_2^2}
\]
are primitive in \(q\) over \(\mathbb Q[k]\). Their \(q\)-degrees
\(32,36\) are unchanged at \(k=2\) modulo 101, where their
\(q\)-resultant is \(-48\). The exact calculation in the checker
therefore certifies a finite \(k,q\) menu for this branch.

Fix such \(k,q\). If \(g\) after the forced affine functions
\(h(U),b(U)\) is a nonzero polynomial in \(U\), it allows only
finitely many \(b\). If it is identically zero, \(b(U)\) must
be constant: otherwise at its zero over the algebraic closure
\(g=a^2 k^2\ne0\). So the same finite \(b\) conclusion holds
even though \(U\) might not be fixed by this argument.
The desired projection \(H=k(a/b)^2\) is therefore finite.

## 3. The denominator-zero branches

If \(E_1=0\), substitute \(q=(k+1)/2\).
Now \(Y_2\) is independent of \(h\) and linear in \(U\).
The gcd of its linear coefficient and constant coefficient is a
nonzero rational multiple of \((k-1)^2\). Hence where
\(k\ne1\) the \(U\)-coefficient either is nonzero, or this
branch has no point. Solve \(Y_2=0\) for \(U\).
The \(h\)-resultant of the resulting numerators of
\(G,Y_3\) is nonzero: at \(k=2\) modulo 101 it equals
\(-20\) and both \(h\)-degrees remain two.
This gives finite \(k,q\) and fixes \(U\).

If \(E_2=0\), substitute \(k=(3q^2-2q+2)/3\).
Again \(Y_2\) is independent of \(h\) and linear in \(U\).
The gcd of its linear and constant coefficients is a nonzero
rational multiple of \((q-1)^2(3q+1)\), whose roots imply
\(k=1\). Thus solve for \(U\) as before.
The analogous \(h\)-resultant for \(G,Y_3\) at \(q=2\)
modulo 101 is \(-50\), retaining \(h\)-degrees \(1,2\).
This also gives finite \(k,q\) and fixes \(U\).

For either exceptional branch and fixed \(k,q,U\),
\(b\) is affine in \(h\); the same polynomial argument with
\(h\) taking the role of \(U\) gives finite \(b\), hence finite \(H\).
The coprime factors, denominators and specializations are all
checked by the [exact certificate](../experiments/even_degree_nine_linear_reciprocal_mixed_unsheared.py).

Since \(H\) is in the class of \(L\), the
[binary cubic norm count](even-degree-nine-linear-reciprocal-b-axis-closure.md)
costs \(O_\eta(M^\eta n^2)\) actual source triples in the fixed
finite classes, and each actual equal-score mate costs
\(O_\eta(M^\eta n)\). The argument does not treat a genuinely
sheared mixed chart.
