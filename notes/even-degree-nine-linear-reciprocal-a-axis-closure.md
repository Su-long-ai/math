# Finite score cubeclasses for the opposite affine reciprocal axis

In the [canonical noncube quotient](even-degree-nine-noncube-quotient-and-cyclic-shapes.md),
assume \(A_0=0,\ B_0\ne0\), and suppose \(W^{-1}\bmod V\)
has degree exactly one for the true coprime squarefree contact cubics.
The unsheared case is
[empty over the reals](even-degree-nine-linear-reciprocal-pure-axis.md);
the sheared case has a fixed finite menu of actual rational score
cubeclasses. All such pairs have absolute
\(O_\eta(M^\eta n^3)\) mass, without prime-square or height
restriction on the chart. Together with the
[opposite axis](even-degree-nine-linear-reciprocal-b-axis-closure.md),
this pays for all genuinely affine reciprocals with \(A_0B_0=0\).

Use the affine reciprocal normal form, and rescale \(u=dx\)
with \(d=[u^2](W-V)/3\ne0\) to make the new \(d=1\).
With renamed normalized variables the true monic polynomial is
\[
 R=x^3-h,\quad T=ax^2,\quad h=B_0^3 L^2/d^3,\quad K=1/(4d^3),
 \qquad
 P=((x+l)^3+K)R^2+3(x+l)^2RT+3(x+l)T^2+
                     \operatorname{quo}_x(T^3,R).
\]
Here \(a\ne0,\ h\ne0\), and we assume \(l\ne0\).
The upper coefficients fix
\[
 Q=x^2+q x+a+1+(q-l)q,\qquad
 J=x^3+l x^2+(a+1)x+j,
\]
where \(j\) is determined linearly by degree six in
\(P=J^3-3Q^2J+2Q^3\).
Write \(f_i=[x^i](P-J^3+3Q^2J-2Q^3)\).
In \(U=K+h\), degree five forces the exact expression
\[
 U=\frac{3a+3l^2-12lq+4l+9q^2-6q+6}{2l}.
\]
In all following coefficients this value of \(U\) is substituted.

Let \(a_*=l^2-1\) and put
\[
 \begin{split}
 C(l,q)={}&4l^3q-4l^3-7l^2q^2+10l^2q-l^2\\
          &+4lq^3-8lq^2+3q^2-2q+1,\\
 h_1={}&(2a+l^2-8lq+4l+6q^2-4q+3)/(2l).
 \end{split}
\]
Then \(f_4\) is linear in \(h\), with coefficient \(3(a-a_*)\).
At \(a=a_*\) its value is \(3C/(2l)\).
For \(a\ne a_*\), its vanishing is precisely
\[
 h=h_0:=h_1-C/(2l(a-a_*)).
\]
There are three exact algebraic subcases.

* **\(C\ne0\).** Then \(a\ne a_*\).
  Let \(E_0,E_1,E_2,E_3\) be the respective reduced
  numerators of \(f_3,f_2,f_1,f_0\) after substituting \(h_0\).
  Take the fixed polynomials
  \[
    R_1=\frac{\operatorname{Res}_a(E_0,E_1)}{-864l^2C},
    \qquad
    R_2=\frac{\operatorname{Res}_a(E_0,E_3)}{-128l^7C^2}.
  \]
  The divisions are exact and each is primitive in \(q\)
  over \(\mathbb Q[l]\). At a true point both vanish.
  The \(q\)-degrees \(17,24\) are unchanged at \(l=3\)
  modulo 101, where the \(q\)-resultant is \(25\).
  Thus \(l\) lies in a fixed finite set and primitivity gives
  finitely many \(q\) over each. The \(a\)-degree of \(E_1\)
  is four with leading coefficient 6, so \(a\) and \(h=h_0\)
  also lie on fixed finite menus.

* **\(C=0,\ a\ne a_*\).** Now \(h=h_1\).
  Let \(S_1\) be the \(a\)-resultant of the reduced numerators
  of \(f_3,f_2\) evaluated at \(h=h_1\). The \(q\)-resultant
  of \(C,S_1\) specializes at \(l=3\) modulo 101 to \(-22\),
  keeping both \(q\)-degrees \(3,12\). So \(l\) is on a fixed
  finite menu, and \(C(l,q)\) has degree three for every \(l\ne0\).
  As before \(E_1\) gives finitely many \(a\):
  its expression via \(h_0\) is also valid in this subcase.
  Then \(h=h_1\) is one of finitely many values.

* **\(a=a_*\).** We must have \(C=0\). Take the \(h\)-resultant
  \(S_2\) of the reduced numerators of \(f_3,f_2\) evaluated at
  \(a=a_*\); each numerator is linear in \(h\).
  The \(q\)-resultant of \(C,S_2\) at \(l=3\) modulo 101
  is \(-9\), with degrees \(3,5\) unchanged. As above this
  gives finite \(l,q\). The two coefficients of \(h\) are
  \[
     8l^2(-l^3+3q-2),\qquad 12l(l-1)(-l+2q-1).
  \]
  If both vanish, either \(l=1\) (then \(a_*=0\), excluded)
  or \(q=(l+1)/2\) and
  \(0=2l^3-3l+1=(l-1)(2l^2+2l-1)\).
  The quadratic has no rational root. Hence at least one
  equation pins \(h\) for each admissible \(l,q\).

The coefficient calculations, resultant certificates and denominator
exceptions are reproduced by the
[exact checker](../experiments/even_degree_nine_linear_reciprocal_a_axis.py).
Since \(h=(B_0/d)^3L^2\), finitely many rational \(h\) yield finitely
many rational score cubeclasses: squaring is invertible on the cubeclass
group. The
[binary cubic norm count](even-degree-nine-linear-reciprocal-b-axis-closure.md)
then bounds actual source triples by \(O_\eta(M^\eta n^2)\), and the
remaining actual mate by \(O_\eta(M^\eta n)\). This proof does not
assert finiteness for \(A_0 B_0\ne0\).
