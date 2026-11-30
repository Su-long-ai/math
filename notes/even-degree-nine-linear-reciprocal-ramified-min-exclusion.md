# The shear cannot be of minimum depth at an integral ramified prime

Work in the [unique integral ramified reduction](even-degree-nine-linear-reciprocal-ramified-reduction.md)
and the [jet depth lemma](even-degree-nine-linear-reciprocal-ramified-jet-depth.md).
For every prime \(p>3\), if the normalized affine chart is integral
and the actual scoreclass \(H_{\rm score}=k(a/b)^2\) has
\(v_p(H_{\rm score})\not\equiv0\pmod3\), then
\[
 v_p(l-1)>
    \min\{v_p(a),v_p(b),v_p(k),v_p(h),v_p(l-1),v_p(q-1),v_p(K-2)\}.
\]
In particular the quantitative doubled-depth sector of the previous
jet lemma is in fact impossible at a ramified prime. Denominator
primes and the other minimum directions are not covered by this
local exclusion.

Assume to the contrary that \(t=l-1\) has minimum finite valuation
\(m\ge1\). The prior depth conclusion gives \(v_p(a)=m\) and
\(b=t^2 B,\ k=t^2 C,\ h=t^2 H_0\) with \(B,C,H_0\in\mathbb Z_p\).
Use the same scalar coefficient residuals \(f_i\) for
\(P-(J^3-3Q_{\rm pol}^2J+2Q_{\rm pol}^3)\).
The top-three Jacobian in \(a,\ q-1,\ K-2\) is
\[
 \begin{pmatrix}3&0&-2\\0&0&-2\\6&-6&-2\end{pmatrix}
\]
at the unique reduction (determinant \(-36\)).
Thus with \(B,C,H_0\) as integral formal parameters the three
upper equations recursively fix the lower jets in \(t\) for
these three variables. In characteristic zero the first terms
are \(2t,2t,0\), respectively. The recursion coefficients have
denominators supported only on \(2,3\). Every exact local
solution agrees with each recursively found jet modulo the
next power of \(t\): subtract two jets and compare the
first differing coefficient using the same invertible
Jacobian modulo \(t\). This is the usual formal implicit
argument over \(\mathbb Z_p\), not use of a mod-\(p\) solution
as an exact rational one.

For \(f_1\) the first coefficient at degree four in \(t\) is
\(9H_0\), so \(H_0=tD_0\) with \(D_0\in\mathbb Z_p\).
The next \(f_1\) grade and the first \(f_2\) grade give,
modulo \(t\) and hence modulo \(p\),
\[
 C=\frac{9B^2-6B-23}{36},\qquad
 D_0=-\frac{3B^2+18BC-26B-18C+3}{18}.
\]
The original field equation is \(g=a^2k^2+abh+kb^2=0\).
After \(H_0=tD_0\), the coefficients of \(g/t^6\) and
\(f_0/t^6\) modulo \(t\) are
\[
 \begin{split}
 &B^2C+4C^2+2BD_0,\\
 &(12B^3-81B^2+72BC+18B+432C^2-24C-1)/12+(9B+7)D_0.
 \end{split}
\]
The [standalone exact weighted checker](../experiments/even_degree_nine_linear_reciprocal_ramified_min_check.py)
reconstructs these identities from the full polynomial
factorization, using the upper equations through degree six.

Substituting the two forced residue values for \(C,D_0\)
now requires
\[
             657B^2-246B+529=3B^2+142B+123=0
                        \qquad\text{in }\mathbb F_p .
\]
Their nonzero resultant has absolute value
\(2^6 3^4\cdot19\cdot73\cdot2251\). The only candidate
primes \(p>3\) are therefore \(19,73,2251\). Exact checking
at these primes gives the sole respective possible pairs
\((B,C)=(6,10),(25,46),(2168,735)\) modulo \(p\).
In each case both are units. Thus \(v_p(k)=v_p(b)=2m\)
and \(v_p(H_{\rm score})=2m+2m-4m=0\), which also
contradicts ramification. This treats all \(p>3\), without
assuming the special primes are unramified in the original
score field.
