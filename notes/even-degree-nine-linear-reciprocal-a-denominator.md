# The affine reciprocal \(a\)-denominator locus

For the true mixed sheared affine-reciprocal quotient, normalize
\(d=[u^2](W-V)/3\ne0\) by \(u=dx\), and use the coefficients of
the [affine normal form](even-degree-nine-linear-reciprocal-pure-axis.md).
This note pays for the specific identity \(a+k=l^2\).
The true score \(L\) then belongs to a fixed finite menu of
rational cubeclasses, giving \(O_\eta(M^\eta n^3)\) actual
ordered equal-score triple pairs by the
[binary norm argument](even-degree-nine-linear-reciprocal-b-axis-closure.md).

Use the same setup as in the
[other denominator cut](even-degree-nine-linear-reciprocal-q-denominator.md):
\(a,b,k\ne0,\ k\ne1,\ l\notin\{0,1\}\), and
\[
 R=x^3-3kx-h,\quad T=ax^2+bx-2ak,\quad
 P=((x+l)^3+K)R^2+3(x+l)^2RT+3(x+l)T^2+\operatorname{quo}_x(T^3,R).
\]
The omitted \(k,l\) values are covered in the
[unit field](even-degree-nine-linear-reciprocal-unit-field.md),
[unsheared](even-degree-nine-linear-reciprocal-mixed-unsheared.md)
and [unit shear](even-degree-nine-linear-reciprocal-unit-shear.md)
notes. In \(P=J^3-3Q^2J+2Q^3\), compare upper coefficients as there.
Write \(f_i\) for the lower coefficient remainders. They give
\(U=K+h\) from \(f_5=0\) and then \(b=b_0(h,a,k,l,q)\)
from \(f_4=0\). The coefficients being divided by are \(-2l\)
and \(3(k-1)\), respectively. After substituting these forced
values, take reduced numerators of the field relation
\(g=a^2k^2+abh+kb^2\) and of \(f_3,f_2,f_1,f_0\);
specialize \(a=l^2-k\) and call the results
\(G,C_3,C_2,C_1,C_0\).

On this locus \(b_0=h+B_0(k,l,q)\) because the \(h\)-coefficient
in \(f_4\) is \(3(a-l^2+1)\). Thus the rational field relation
is quadratic in \(h\), with leading coefficient \(a+k=l^2\ne0\).
The other useful equation \(C_2=0\) is independent of \(h\).
It has \(q\)-degree four; its leading coefficient is
\[
 3\big((4l^2-16l+9)k+12l^2-9\big).
\]
For an admissible rational \(l\), the coefficient \(4l^2-16l+9\)
does not vanish. If the leading coefficient is zero, substitute
\(k=(9-12l^2)/(4l^2-16l+9)\) in the other four \(q\)-coefficients.
Their reduced numerators have monic gcd \(l-1\),
so for \(l\ne1\) the specialized polynomial \(C_2\) is
never identically zero. In particular a fixed \(k,l\) gives
finitely many possible \(q\).

First take \(\operatorname{Res}_h(G,C_3)\).
It has a single factor after discarding factors on \(l,k-1\);
call it \(A\), of \((q,k,l)\) degrees \((10,11,18)\).
Then \(\operatorname{Res}_q(C_2/3,A)\) again has a single factor
after discarding factors on \(l,k-1\); call it \(E\), of
\((k,l)\) degrees \((42,84)\). It is primitive in \(k\)
over \(\mathbb Q[l]\). At every admissible shape \(E=0\).
A second necessary equation is the unstripped expression
\[
 F=\operatorname{Res}_q(C_2,\operatorname{Res}_h(G,C_1))=0.
\]
There is no need to compute all large coefficients of \(F\).
Specialize \(l=3\) modulo 101. The two \(h\)-degrees stay two,
so the inner resultant specializes exactly.
The first \(q\)-degree stays four. If the second \(q\)-degree
drops, the full specialized outer resultant is its direct
computation multiplied by a power of
\(\operatorname{lc}_q(C_2)\). This follows from the
Sylvester determinant, or the product over the four roots
of \(C_2\), since its leading coefficient does not vanish
identically. Direct computation gives degrees 11 in \(q\)
for the inner result and 85 in \(k\) for the outer;
the outer is coprime to the specialized \(E\) (their \(k\)-resultant
is \(-24\)). The \(q\)-leading coefficient of \(C_2\) is also
coprime to this specialized \(E\). Finally \(E\) retains its
full \(k\)-degree 42, so whatever the generic \(k\)-degree of
\(F\), these identities certify
\(\operatorname{Res}_k(E,F)\not\equiv0\) over characteristic zero.

Hence \(l,k\) have a fixed finite menu. The quartic argument
now gives finitely many \(q\), and the quadratic field relation
gives finitely many \(h\), hence \(a,b\). The score has the
same cubeclass as \(H=k(a/b)^2\), proving the claimed menu.

[Exact certificate with modular witness](../experiments/even_degree_nine_linear_reciprocal_a_denominator.py).
This is a cut for this selected identity, not an assertion
that such an identity is forced in all mixed charts.
