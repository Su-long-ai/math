# Centered full-cross squareclass pencils without pair-center resonances

**Proved original-count bound for the centered formal-square family, with a finite frozen witness outside the known growing example.** The [growing full-cross squareclass obstruction](support-full-cross-squareclass-obstruction.md) has its unknown positive pair sum exactly equal to the known negative pair sum. It therefore does not meet the extra frozen predicate forbidding equal ordinary sums of opposite-sign pairs. The present calculation finds the other algebraic possibility in that same centered linear profile, and pays it uniformly while allowing its rational slope to vary. It is not a general upper on arbitrary true eight-root quadruples tagged by the whole cross product.

Use \(f(x)=x^3+\kappa x\). The known positive and negative pairs are \((U,V),(R,S)\). In the centered unknown profile let the positive pair be \(A+T,A-T\), the negative pair \(B+rT,B-rT\), with positive centers, nonzero slopes, and \(A\ne B\). A nonconstant centered linear profile on which the exact scalar score is constant necessarily has \(A=r^2 B\), by comparing the quadratic term. Reordering and interchanging the two complete sign sides if needed gives \(r>1\); the slope \(r\) is rational whenever a genuine four-distinct integral member exists, since it is the ratio of the two signed same-side gaps. All centers are half-integers on the literal support. Require
\[
                            U+V\ne 2B,\qquad R+S\ne 2A .
\]
These are implied by the full opposite-pair ordinary-sum exclusion; the rest of the frozen predicates are not needed for the upper.

For noncoincident roots write \(K_{16}(T)\) for the product of all sixteen positive–negative ordinary differences. Call a complete centered profile formally squareclass-constant if its class in \(\mathbb Q(T)^\times/\mathbb Q(T)^{\times2}\) has a constant representative. We prove that **all** literal eight-root scalar collisions on such profiles, on an arbitrary \(n\)-set in \([1,M]\), number
\[
                            O_{\eta,\kappa}(M^{1+\eta}n).
\]
This is \(n^{3+o(1)}\) at the critical height \(M\asymp n^2\), even without fixing a first block in advance. For \(\kappa\ne0\) and fixed \(r\), there are only finitely many possible positive centers and first blocks, independent of height. There still can be finite genuinely frozen same-class aliases, as shown below.

## 1. Exact parity cancellation in the profile parameter

The four internal positive–negative factors of the varying block amount to
\[
 [ (A-B)^2-(r-1)^2T^2 ]\,[ (A-B)^2-(r+1)^2T^2 ] .
\]
Their two nonzero absolute parameter-root magnitudes are \(B(r-1)\) and \(B(r+1)\), once each in this list of quadratic factors. The other four \(T\)-dependent quadratic factors have magnitudes
\[
           |U-B|/r,\quad |V-B|/r,\qquad |R-A|,\quad |S-A| .
\]
The fixed known internal factor in \(K_{16}\) is harmless. If either pair of magnitudes on the same side were equal, distinct known roots on that side would force \(U+V=2B\) or \(R+S=2A\). Thus the two external magnitudes on each side are distinct. A zero magnitude is already formally square and may be treated separately.

Consequently each internal nonzero magnitude must occur exactly once in the four external slots. The remaining two slots are equal in magnitude, possibly both zero. They must occur one on each side (otherwise the same-side resonance reappears). Up to choosing which of the two internal magnitudes occurs on each side, and ordering the known pairs, this forces
\[
\begin{gathered}
 U=B U_0,\quad V=B+rc,\qquad R=B R_0,\quad S=r^2B+e c,\\
 U_0=1+i\,r(r+\epsilon),\qquad R_0=r^2+j(r-\epsilon),\qquad
             i,j,e,\epsilon\in\{-1,1\}.
\end{gathered}
\]
Here \(c\) is a signed version of the common absolute external magnitude, so both possibilities for its sign are already included. The remaining opposite-role score requirement is not just parity; it determines a plane cubic for \(B,c\).

## 2. The exact center curve is smooth in the non-pure case

Using \((B+rc)^3-(r^2B+ec)^3=(r^3-e)(c^3-3erB^2c)-(r^6-1)B^3\), the total eight-score becomes
\[
                   \mathcal C_r(B,c)+\kappa \mathcal L_r(B,c)=0,
\]
where, with \(N=r^3-e\ne0\),
\[
\begin{aligned}
 Q_0&=U_0^3-R_0^3+r^6-1,\\
 \mathcal C_r(B,c)&=Q_0 B^3+N(c^3-3erB^2c),\\
 F&=i r(r+\epsilon)-j(r-\epsilon),\\
 \mathcal L_r(B,c)&=F B+(r-e)c .
\end{aligned}
\]
The linear terms of \(f\) are exactly this \(\mathcal L_r\), including the varying quartet's \(2(A-B)\). Conversely, the relation is independent of the genuine variable \(T\).

The homogeneous cubic has simple roots over the algebraic closure. In the \(c/B\)-chart its discriminant is \(27N^2(4er^3N^2-Q_0^2)\), and \([B:c]=[0:1]\) is not a root. If \(e=-1\), the displayed discriminant is nonzero for real \(r>1\). If \(e=1\), its vanishing at a rational \(r>1\) would require \(r=u^2\) with \(u\in\mathbb Q,\ u>1\), and \(Q_0(u^2)=\pm2u^3(u^6-1)\). But \(Q_0(r)\) has leading coefficient \(i=\pm1\) and constant \(j\epsilon=\pm1\). Both polynomials \(Q_0(u^2)\mp2u^3(u^6-1)\) therefore have leading and constant coefficients \(\pm1\), leaving no rational root \(u>1\).

Also \(\mathcal C_r,\mathcal L_r\) have no common projective root. Their only possible shared direction for rational \(r>1\) would come from \(c/B=-F/(r-e)\). After clearing this denominator and the nonzero factor \(r-e\), the test is
\[
 J(r)=Q_0(r-e)^2+(r^2+er+1)\big[-F^3+3erF(r-e)^2\big].
\]
For the sixteen signs, dividing by \(24\) and by its maximal power of \(r\) gives the following nonzero polynomials. The order of rows for each \(e\) is \((\epsilon,i,j)=(-,-,-),(-,-,+),(-,+,-),(-,+,+),(+,-,-),(+,-,+),(+,+,-),(+,+,+)\).
\[
\begin{array}{c|c}
 e=-1 & e=+1\\ \hline
 -1-r+r^2 & -1-r+r^2\\
 -1-r-r^2 & 1\\
 -1 & -1+r-r^2\\
 -1-r-r^3 & 1+r^2-r^3\\
 1 & 1-r+r^2\\
 -1+r+r^2 & -1+r+r^2\\
 1+r^2+r^3 & 1-r-r^3\\
 1+r+r^2 & -1
\end{array}
\]
All have integral coefficients and leading and constant coefficient \(\pm1\), so again none vanishes at a rational \(r>1\). The exact table is reproduced symbolically in the regression.

When \(\kappa\ne0\), a possible finite singular point of \(\mathcal C_r+\kappa\mathcal L_r=0\) must, by the homogeneous Euler identity and the equation itself, satisfy \(\mathcal C_r=\mathcal L_r=0\). No such nonzero affine point exists, and at the origin the nonzero linear form prevents singularity. At infinity the simple directions of \(\mathcal C_r=0\) forbid singularity. Thus the projective model is a smooth geometrically irreducible plane cubic. For *fixed* \(r,\kappa\ne0\), [Siegel's theorem on affine integral points](https://doi.org/10.1007/978-88-7642-520-2) gives finitely many choices of \(2B,2c\), which are integers even when the centers are half-integral. This finiteness alone is not taken uniform in \(r\).

## 3. The actual ambient budget, including moving slopes

Write \(r=a/b>1\) primitively, \(a,b>0\). Since \(2A,2B\) are positive integers and \(A/B=a^2/b^2\), set
\[
           B=b^2 m/2,\qquad A=a^2 m/2,\quad m\in\mathbb Z_{>0}.
\]
The known roots \(V=B+rc,S=A+ec\) are integral, so \(2c\) and \(2rc\) are both integers and \(c=b\ell/2\) for an integer \(\ell\). Hence \(a\ll\sqrt M,\ m\ll M/a^2,\ |\ell|\ll M/b\). The bounds on \(c\) come directly from actual \(A,S\). For each \(r\) and the fixed finite signs, the full first block is determined by \(m,\ell\).

For \(\kappa\ne0\) the smooth cubic remains irreducible after this rational substitution and clearing denominators, and its \(\ell^3\) monomial has nonzero coefficient. The [lopsided Bombieri–Pila theorem, Chow–Dietmann Theorem 2.2](https://wrap.warwick.ac.uk/167876/1/WRAP-Towards-van-der-Waerdens-conjecture-Chow-22.pdf#page=6) therefore gives \(O_\eta(M^\eta(M/a^2)^{1/3})\) choices of \((m,\ell)\). In the exponent, use the cube of the \(\ell\)-width in the monomial maximum, regardless of the other monomials. Sum over at most \(a\) choices of \(b<a\) to get \(O_\eta(M^{1+\eta})\) possible whole centered profiles. For \(\kappa=0\) the homogeneous cubic gives at most three slopes \(c/B\), hence \(O(M/a^2)\) choices per \(r\), and the sum is \(O(M\log(2M))\). In either case once the profile is fixed, an actual first varying positive root from the \(n\)-set determines \(T\), giving the claimed raw \(O_\eta(M^{1+\eta}n)\) bound. The estimate counts genuine records before any prime weighting; no transfer to normalized row factors is asserted.

There is a useful separate criterion for a supplied centered pencil. If its full-cross polynomial is not formally squareclass-constant, then a fixed literal squareclass on a parameter interval of length \(L\) supports at most \(O_\eta(M^\eta(1+L)^{1/2})\) integer or half-integer parameter values. Indeed the equation \(Dk^2=K_{16}(T)\), on clearing fixed denominators and translating the \(2T\)-coordinate, is absolutely irreducible (some factor of the full-cross polynomial has odd order). The \(k^2\) monomial and \(k\) of polynomial height give the claimed unequal-box bound. All actual frozen records have \(K_{16}\ne0\). This criterion is portable only for a *supplied* pencil, not a claim that varying actual records lie in a short list of pencils.

## 4. A finite genuinely frozen collision pencil without the center alias

For \(f(x)=x^3+144x\), take
\[
 (U,V)=(76,116),\quad (R,S)=(156,60),\quad
 (A+T,A-T)=(100+T,100-T),\quad (B+rT,B-rT)=(16+5T/2,16-5T/2).
\]
Here \(r=5/2\). At \(T=2,4,6\) all eight physical roots are positive and distinct, their total ordinary defect is \(144\), and their total exact scalar is zero. Each satisfies the actual opposite-sign pair tests: no equal pair ordinary sum, square sum, or cubic-polynomial score sum. None of its four three-positive-root score sums is a single physical \(f(z)\), \(1\le z\le156\). The whole cross-product class is the same as that of the fixed known block, namely \(7\), while the three unknown internal squareclasses are \(12441,273,465\). In particular a finite true alias satisfying the additional opposite-pair tests is possible, although the growing earlier example is not under those tests. This finite fixture neither supplies a growing fixed-\(\kappa\) family nor asserts the required native/secondary prime marks. The quantitative bound above covers the entire centered formally squareclass-constant mechanism under the stated nonresonance, not only this example.

## 5. The other affine-in-parameter profiles are the already paid old terminal

Suppose the unknown quartet is any nonstatic affine profile in one parameter (not necessarily centered), with fixed exact \(t,h\) and genuine four-distinct roots at the candidates. The multisets of its positive and negative slopes have equal sum (because \(h\) is fixed) and equal cube sum (the leading coefficient of the exact level). If the common slope sum is zero, each pair consists of opposite slopes: this is the centered branch above. Positivity makes either both same-side slopes nonzero or the profile static, from the quadratic coefficient equality.

If the common sum is nonzero, equality of cube sums at that fixed common sum forces the two products to agree, hence the two slope multisets coincide. Order opposite roles along equal slopes \(p,q\); their physical gaps \(g,g'\) are now exact nonzero constants. Let \(S_0,V_0\) be their chord sums at parameter zero, so the actual sums are \(S=2pT+S_0,\ V_0'=2qT+V_0\). The zero quadratic and linear coefficients of the exact scalar defect give
\[
              gp^2=g'q^2,\qquad gpS_0=g'qV_0 .
\]
If one slope is zero so is the other; otherwise \(S=(p/q)V_0'\) for the entire actual line. Thus \(gS^2=g'(V_0')^2\) is exactly the previous [old two-gap terminal norm-zero locus](support-projected-gap-squareclass-two-norms.md#the-terminal-zero-is-real-but-globally-inexpensive), which costs \(n^4M^{o(1)}\) on raw eight-root collisions without any tag. Therefore the \(O_\eta(M^{1+\eta}n)\) bound above, plus this already paid \(n^4M^{o(1)}\) part, covers **all** nonstatic formally squareclass-constant affine pencils with fixed ordinary defect under the given pair-center exclusions. This classification does not predict a covering by affine pencils from arbitrary repeated whole squareclasses.

[Exact BigInt regression](../experiments/check_support_full_cross_centered_no_go.js) verifies the sixteen polynomial possibilities and the three genuine frozen arithmetic instances.
