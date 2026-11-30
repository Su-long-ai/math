# Trivial or torsion diagonal class: an absolute even-chart cut

For the true rational even-\(t\) degree-nine branch at a nonzero
noncube exact score \(L\), suppose the actual diagonal contact class
\(D_V-H_0\) is torsion in the rational group
\(\operatorname{Pic}^0({\cal D}_0)(\mathbb Q)\). Then the entire
shared regular \(q^2\)-contact sector costs \(O(M^\eta n^3)\)
at \(M\asymp n^2,\ q\asymp Q\gg M^{1/4}\).
In particular this applies whenever the diagonal Jacobian has
rational rank zero, with no separate assumption about its
rational torsion or the native chart's \(j\).

The true diagonal \(s^3+4z^3=4Lw^3\) is equivalent to
\(z^3+2(s/2)^3=Lw^3\). Its Jacobian has short model
\[
                  E_L:\quad Y^2=X^3-1728 L^2.
\]
Use the usual diagonal specialization of the ternary-cubic
Jacobian construction (see
[Fisher, The invariants of a genus one curve, Theorem 4.4](https://arxiv.org/abs/math/0610318)):
for \(aX^3+bY^3+cZ^3\), the model has constant term
\(-432(abc)^2\). This also follows by comparing with the
Fermat model \(y^2=x^3-432\) over cube roots of the diagonal
coefficients: the invariant \(c_4=0\), and the weight-six
\(c_6\) is multiplied by the sixth power of the determinant
of the diagonal coordinate scaling, namely \((abc)^2\).

At a good prime \(p\equiv2\bmod3\), cubing permutes
\(\mathbb F_p\), so \(|E_L(\mathbb F_p)|=p+1\).
For any torsion prime \(\ell\ge5\), choose such a good
\(p\ne\ell\) with \(p\equiv1\bmod\ell\), possible by CRT
and Dirichlet; prime-to-\(p\) torsion injects under reduction
and \(\ell\nmid p+1\). Thus only 2 and 3 can occur.
Taking \(p\equiv2\bmod9\) at good reduction also shows that
the entire rational 3-primary torsion subgroup has order
at most three. Rational 2-torsion would give
\(X^3=1728L^2=12^3 L^2\), forcing \(L\) to be a rational
cube, contrary to the actual branch.

The 3-division polynomial of a short cubic
\(Y^2=X^3+B\) is \(3X(X^3+4B)\).
The possibility \(X=0\) would have \(Y^2=-1728L^2<0\).
Thus nontrivial rational 3-torsion requires
\(X^3=6912 L^2=2^8 3^3 L^2\). At 2 this forces
\(v_2(L)\equiv2\bmod3\), and every other prime exponent of
\(L\) is \(0\bmod3\). Equivalently the score lies in the
fixed rational cubeclass of 4. This whole score class is
already an absolute \(O(M^\eta n^3)\) cut by the
[binary cubeclass norm completion](pure-secant-conics-cubic-score-class-closure.md#2-exact-ideal-norm-completion),
independently of any chart.

For every other noncube score the rational torsion
subgroup of the diagonal Jacobian is zero. Therefore the
stated torsion mark implies \(D_V\sim H_0\), and both
actual degree-three contact divisors are line sections by
the [diagonal line argument](even-degree-nine-diagonal-contact-line-cut.md).
Its \(z\)-parallel case is already paid, while its
\(s\)-parallel case has the full
[cyclic square-contact closure](even-degree-nine-cyclic-coupled-spacing-closure.md).
This proves the claimed torsion and rank-zero branches.
It does not imply that the actual class is torsion when
the diagonal Jacobian has positive rank.
