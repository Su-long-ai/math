# A genuinely mixed quadratic-gap carrier has generic positive-genus slices

Support only. This excludes the remaining **genus-zero** case for a global quadratic-in-\(K\) carrier on the actual two-boundary Walsh setup. It does not settle higher-genus slices or arbitrary higher-degree carriers.

Use \(J=x-y,\ G=f(x)-f(y)\), \(K\) the opposite actual chord gap, and exact nonzero \(t\) on the original one-sign tail. Suppose the nonzero carrier
\[
        F(J,K,G)=a_0(J,G)+a_1(J,G)K+a_2(J,G)K^2
\]
has at least two physically possible slopes in \([0,1]\) at \(G=t\). After removing any dead common factor \(G-t\), this forces \(m_0=1,\ m_1=m_2=0\), where \(m_i=v_{G-t}(a_i)\): for three coefficients, two finite lower Newton ties must occur at \(m_1-m_2\) and \(m_0-m_1\), both integral, so they can only be \(0,1\) in that order. In particular \(a_1(J,t)\not\equiv0\).

Work over the algebraic closure in the actual upper raw plane \((x,y)\), pulling back \(J,G\) as above. The pulled-back discriminator \(\Delta=a_1^2-4a_0a_2\) is not identically zero. Write it as a scalar times a square times its squarefree polynomial part \(D(x,y)\). The actual signed endpoint reversal \((x,y)\mapsto(-y,-x)\) preserves \(J,G\), hence preserves \(D\) up to a nonzero constant. Therefore
\[
                         \deg_x D=\deg_y D=m.
\]
Outside \(O(D_0^{O(1)})\) possible signed head specializations, where \(D_0=\deg F\), the nonconstant \(\Delta\)-squarefree part of the actual fixed-head curve has degree \(m\) in the other raw root, with squarefree specialization. For this, discard zeroes of the univariate leading coefficients, the fixed-parameter content, and the nonzero discriminants/resultants of the primitive distinct factors over the head function field. Their degrees under the cubic substitution and elimination are polynomial in \(D_0\). Such exceptional fixed actual heads cost \(L D_0^{O(1)} n\) true rows. The same mode of reasoning applies if \(m=0\), where the geometric factors are rational graphs; a factor with enough true rational points descends by low-degree interpolation.

For generic \(m=1\) the normalized slice would be genus zero with one pole over the unbounded raw variable. We show this case is impossible on a genuinely mixed carrier. The exact plane cubic
\[
 E_t:\quad X^3-Y^3+\kappa(X-Y)Z^2=t Z^3
\]
is smooth except for finitely many \(t\): a singular finite point must use two critical points of \(f\), while infinity has no singular points. At an exceptional exact \(t\), the entire original comparison contribution is at most \(Ln^4\) since a choice of the first physical chord fixes the nonzero score of the other up to the usual divisor bound, and the original \(p\mid t\ne0\) attaches divisor-many times.

On smooth \(E_t\), the pulled-back \(\Delta=a_1(J,t)^2\ne0\) is a square in its function field: \(J\) is nonconstant and \(a_1(J,t)\) not identically zero. Consequently \(D\) is a square there as well; any removed square polynomial factor is nonzero on this curve, because the displayed \(\Delta\) is not identically zero on it.

If \(m=1\), \(D(x,y)\) is a nonconstant bilinear plane polynomial. If its \(xy\) term vanishes, a nonconstant linear function has a simple pole at one of the three distinct infinity points of \(E_t\), precluding a square. If \(xy\) occurs, both \(x,y\) have a simple pole at each of those infinity points, and \(D\) has exactly a double pole at each. A square root \(A\) must have poles at most the hyperplane section at infinity, so \(A\in L(H_\infty)=\operatorname{span}(1,x,y)\) by genus-one Riemann–Roch. Then \(D-A^2\) is a polynomial of degree \(\le2\) vanishing on the irreducible degree-three plane cubic, hence a polynomial identity. This contradicts the nonconstant squarefree \(D\). Thus \(m=1\) is excluded.

If \(m=0\), the fixed-head geometric factors are rational graphs; the [actual graph receiver](support-native-mixed-slope-rational-graph-cut.md) pays them, with the simultaneous two-head handling of any horizontal lines. If \(m=2\), the generic normalized slice is genus zero with two distinct geometric poles of the true raw coordinate \(J=x-y\) at infinity, so the [uniform two-pole receiver](support-native-rational-two-pole-mixed-slice.md) pays it regardless of its boundary coefficient-height. For \(m\ge3\) the generic quadratic cover has positive genus. This last case is not treated by the argument.

All the paid terms are \(L D_0^{O(1)} n\) per relevant exact layer, sufficient for the logarithmic Walsh-degree regime. No bound for all positive-genus slices, no fresh-prime supplier, and no original scalar-eighth closure follows.
