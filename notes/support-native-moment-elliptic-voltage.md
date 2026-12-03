# Rooted native voltage on the exact-moment elliptic slice: two nonprincipal modes

**Proved:** on a genuine live small-prime moment slice the original directed graph voltage is a degree-seven rooted elliptic map with geometrically irreducible off-diagonal fibre product. Its image misses a fixed fraction of the field. Together with the unchanged literal quotient this gives a joint nonprincipal additive-and-multiplicative \(L^2\) lower on actual positive row weights. No lower on the original root-scale prime characters, no assertion that arbitrary chart trimming preserves a positive share, and no scalar-eighth upper.

## 1. The actual roots parametrized on a smooth \((2,2)\)

Write \(P(Z)=aZ^3+bZ^2+cZ+d\). Keep old ordered records \((x,u;y,v)\) on the old nonzero exact level \(t=P(x)+P(u)-P(y)-P(v)\), with its original \(p\mid t\), true independent \(q\)-score grouping, and original atom weights. Choose a different prime \(r>7\) with \(a\) a unit. Tag the signed sums of first and second powers \(L,U\) modulo \(r\); this costs at most \(r^2\) bins at any fixed old group. Then the signed third power sum \(V\) is fixed because \(aV+bU+cL=t\bmod r\). We use \(L\ne0\). Exact old inclusions, or the absence of a cross-term after an unrelated prior deletion, do not follow from this co-binning.

Put \(j=x-y,\ \ell=u-y,\ D=L^2/4,\ X=j-L/2,\ Y=\ell-L/2\). Both the score invariant \(K\) and the reconstruction use actual root slots:
\[
\begin{split}
 K&=(x-y)(x-v)(u-y)(u-v)=j(j-L)\ell(\ell-L),\\
 y&=\frac{U}{2L}-\frac L2+\frac{(\ell-L)(j-L)}{L},
 \qquad x=y+j,\quad u=y+\ell,\quad v=y+\ell-L+j .
\end{split}
\]
Newton elimination gives \(12K=L^4+3U^2-4LV\); this also follows by substituting the four displayed expressions into \(V\) and then factoring. In particular the actual residue roots are a subset of
\[
 E:\quad (X^2-D)(Y^2-D)=K .
\]
Conversely every affine point reconstructs the four ordered residue roots on the stated moment slice, even though most need not come from any true old record. With \(LK(K-D^2)\ne0\), its closure in \(\mathbf P^1\times\mathbf P^1\) is smooth: in the affine part the gradient vanishes only possibly at \((0,0)\) (excluded by \(K\ne D^2\)), and the four boundary points \(X=\infty,Y=\pm L/2\) or \(Y=\infty,X=\pm L/2\) are smooth, with the finite coordinate serving as the dependent variable. It is geometrically irreducible: in the projection to \(X\), the function \(D+K/(X^2-D)\) has simple poles at \(X=\pm L/2\), so it is not a square. Thus \(E\) is a genus-one smooth projective curve, with square-root point count uniform in the surviving coefficients.

The actual first chord score on the slice simplifies to
\[
 G(X,Y)=P(x)-P(y)=aX^3+C_0X+C_1+C_2(X^2-D)Y,\quad
 C_2=(6a z+2b)/L,\qquad z=U/(2L).                            \tag{1}
\]
For example the chord midpoint is \(z+(j-L)(\ell-L/2)/L\), and substitution in the usual cubic midpoint formula gives \(C_0=3az^2+2bz+c+3aK/L^2\), \(C_1=aL^3/8+(3az^2+2bz+c-3aK/L^2)L/2\). The literal graph voltage for a fixed source point \(S=(x_0,y_0)\in E\) becomes
\[
 H_S(X,Y)=-\frac{G(X,Y)-G(S)}{X-x_0}(Y-y_0).                 \tag{2}
\]
To check (2) without changing old orientations, in the two-port formula of [the fixed-plane audit](support-switched-prime-two-plane-literal-fibres.md) call the four increments of \((x,u;y,v)\) \((A,C;B,D_1)\). The same \(L\) gives \(A+C=B+D_1\), and the voltage bracket is \(1-A/(A-B)-C/(C-D_1)=(C-B)/(A-B)=(\ell_{\rm new}-\ell_{\rm old})/(j_{\rm new}-j_{\rm old})\). This is (2). There is no substituted additive score frequency.

## 2. All poles and uniform noncoverage

Assume for this rooted statement \(C_2 y_0\ne0\) and \(G(S)\ne G(\pm L/2,0)\); at \(X=\pm L/2\) the coefficient of \(Y\) in (1) is zero, so the latter values are the \(Y\)-infinity limits. The complete pole list of (2) on the algebraic closure is:
- At \(X=\infty, Y=\pm L/2\), the leading term is \(-a(\pm L/2-y_0)X^2\), with nonzero coefficient since \(y_0^2-D\ne0\). Both poles have order two.
- At \(Y=\infty,X=\pm L/2\), \(X^2-D=K/(Y^2-D)\), so \(G\to G(\pm L/2,0)\), and \(X-x_0\) is a unit because \(x_0^2-D\ne0\). The two poles are simple.
- At \(X=x_0\) there are exactly two distinct points \(S\) and \(S'=(x_0,-y_0)\); \(X-x_0\) is a simple local parameter because \(2y_0(x_0^2-D)\ne0\). At \(S\) both numerator factors vanish and the quotient extends with value zero. At \(S'\), they are \(-2C_2(x_0^2-D)y_0\) and \(-2y_0\), respectively, so this is one simple pole.
There are no remaining affine denominators, and the boundary enumeration is exhaustive. Thus the nonconstant rational function extends to a degree-seven morphism with no rational-map basepoint on the normalized projective curve. It is separable since \(r>7\).

Over \(\overline{\mathbf F_r}\), the geometric monodromy on seven letters is transitive. Inertia over infinity has cycle type \((2,2,1,1,1)\), by the listed tame orders. The affine alternative of [Burnside's prime-degree theorem, in Müller's explicit affine form](https://arxiv.org/pdf/math/0310200) is impossible: no nonidentity map of the prime affine line fixes three points. Consequently the geometric group is doubly transitive. Over the unbranched target open set, the action on distinct ordered pairs is transitive, so the corresponding off-diagonal fibre product is geometrically irreducible; the ordered-pair cover is defined over \(\mathbf F_r\). Its normalization has degree \(7\cdot6=42\), tame (the Galois group is a subgroup of \(S_7\) and \(r>7\)). Riemann–Hurwitz for the original genus-one degree-seven map gives at most 14 branch values. For the ordered-pair cover the same branch set and degree bound give \(2g-2\le -84+14\cdot42\). Uniform Hasse–Weil on that normalization, with only a bounded number of points removed to reach the affine open, therefore yields \(r+O(\sqrt r)\) ordered distinct pairs in equal fibres. The constants here are absolute.

Let \(m_c\) count the complete affine rational points mapping to a finite value \(c\). Then \(\sum m_c\le r+O(\sqrt r)\), \(\sum m_c(m_c-1)=r+O(\sqrt r)\), and \(m_c\le7\). Subtract \(\sum_{m_c>0}(m_c-1)\ge\frac17\sum m_c(m_c-1)\) from the first bound to get
\[
 |\{H_S(X,Y)\in\mathbf F_r:(X,Y)\in E(\mathbf F_r)\}|
       \le 6r/7+O(\sqrt r).                                 \tag{3}
\]
Removing any finite chart restrictions, or passing to only actual roots, cannot enlarge the image. Formula (3) is about ordinary rooted output values, not an assumed lower on the probability that two genuine records are in the same label.

## 3. Preserve the actual quotient and both centered axes

On the live two-port chart let \(Q_S(X,Y)\) denote the same directed literal B09 phase as in the original rational formula, now reduced at the independent small prime \(r\). On a generic surviving fixed source it is a nonzero rational function on \(E\). One way to see this without changing quotient is to examine the smooth actual source on the curve with derivative vector the barycentric kernel of the three moments. The direct [literal first-jet expansion](support-literal-native-barycentric-first-jet.md) gives a nonzero leading product with the actual gauge, after its explicit source coefficient exclusions. The additional individual port live conditions likewise have nonzero leading factors there. Hence the exceptional target residues per generic row are bounded in number by the fixed degrees. This merely bounds the number of residue points and does not price the total weight of true roots over those points.

For any surviving fixed source, let \(B(H,Q)\ge0\) be the mass of **actual** live partners, with unchanged physical weights, collected by its two literal labels. Put \(L_S=\sum B\). There are at most \(r+O(\sqrt r)\) occupied labels, because each residue point determines the unique ordered residue quartet and its labels; repeated integer lifts only change the masses. Each \(H\) supports at most seven \(Q\)'s (the morphism degree), and (3) bounds the number of possible \(H\)'s overall. If \(P_H\) and \(P_Q\) are the orthogonal projections to constants in their respective variables (for each value of the other variable), then
\[
\begin{split}
 \|P_H^\perp P_Q^\perp B\|_2^2
 &\ge \|B\|_2^2-\|P_H B\|_2^2-\|P_Q B\|_2^2\\
 &\ge \bigl(1/7-O(r^{-1/2})-7/(r-1)\bigr)\|B\|_2^2
 \ \gg\ L_S^2/r.                                          \tag{4}
\end{split}
\]
Here Cauchy on the two supports bounds the respective projections by \((6/7+O(r^{-1/2}))\|B\|^2\) and \(7/(r-1)\|B\|^2\). By the exact additive and Mellin Plancherel identities, (4) is
\[
 \frac{1}{r(r-1)}
 \sum_{\xi\ne0,\ \chi\ne1}
   \left|\sum_{\text{live actual } s}
         b_s\,e_r(\xi H_{S,s})\chi(Q_{S,s})\right|^2
   \gg L_S^2/r .
\]
Multiplying by \(b_S\) and summing gives a weighted deterministic-vector action lower on the same positive marked records. Neither a rank-one positive scalar test of \(\xi,\chi\) nor an original-\(p,q\) phase comparison is inferred.

For a complementary complete matrix estimate on \(H\) alone, let \(P\ne P'\) be two different affine source points. At \(X=\infty,Y=\pm L/2\), \(H_P-H_{P'}\) has a pole of order two if their source \(Y\)'s differ; otherwise its order-one coefficient is \(-a(\pm L/2-y_0)(x_0-x_0')\), nonzero. The terms with \(C_2\) contributing at order one cancel when source \(Y\)'s agree. Therefore \(H_P-H_{P'}\) is not Artin–Schreier for \(r>7\), and has bounded pole degrees. The complete additive curve Weil bound gives \(O(\sqrt r)\) row correlations for \(\xi\ne0\); cutting a bounded number of targets per source changes this by \(O(1)\). With \(O(r)\) source and target points this gives Schatten-fourth to the fourth power \(O(r^3)\), and operator norm \(O(r^{3/4})\) on the residue points. This spectral upper and (4) by themselves do not yield a strict gain over the original positive weights.

## 4. The early source exclusions are priced, the late pair chart is not

Conditions \(L K(K-D^2) C_2 y_0 [G(S)-G(L/2,0)][G(S)-G(-L/2,0)]\ne0\), and the source unit clauses of the literal first jet, are bounded polynomial numerators on the four real source roots after clearing fixed denominators. They are nonzero polynomials for each fixed cubic: the pure sample \((1,2,4,7)\) modulo 13 satisfies them, and common root scaling makes the pure leading coefficients the leading terms also for fixed lower coefficients. Their actual exact-zero part therefore has \(O(n^3)\) source quadruples by the finite Cartesian polynomial zero bound. For each, its old \(t\ne0\) attaches divisor-many \(p\)'s, its actual same-\(t\) partners are at most \(n^{2+o(1)}\) by the exact binary cubic sum multiplicity, and their original nonzero transverse shift attaches divisor-many \(q\)'s. This is a fifth-scale budget on the original paired measure. For every other source each primitive numerator has polynomial height, so has \(O(\log M/\log r)\) bad primes \(r\) at this size. One can take a polylogarithmic bank \(r\asymp(\log n)^C\) for fixed \(C>2\) when \(M=n^{O(1)}\); average the bad source exclusions on the original positive pairs **before** the extra moment grouping. The two moment tags and the eventual loss \(1/r\) in (4) are then subpower. The pair-specific chart deletions after grouping are a distinct issue: actual weights can concentrate in boundedly many target residue classes, so the result is stated for the surviving live mass, not asserted automatically on all new positive weight.

[Regression](../experiments/check_support_native_moment_elliptic_voltage.js) checks 129 rooted finite curves, maximum fibre seven and the literal root reconstruction before phase aggregation, with 95,848 tested live target residue comparisons. For instance one sample over \(\mathbf F_{1013}\) has 996 affine points, 625 attained voltage labels and 996 ordered off-diagonal collisions. The regression also constructs twelve actual private integer roots on three exact-equal-\(t\) records at fixed original \(p=101,q=107\), with the same \(F_1,F_2,F_3\bmod109\) and live native phases, without coalescing to the same root residues modulo 109.

**Next interface:** cover or pay the exceptional small-prime pair chart while retaining the actual old weights, and compare this new truly centered deterministic action with an old-prime outer estimate in the *same* signed form. Merely noting both computations concern the same eight integer roots does not identify their Fourier variables.
