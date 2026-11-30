# A divisor-sized true chord bank cuts all moving-slope parabolas

This gives an actual target-scale upper for two-root square-norm marks, and in particular removes the entire moving-slope parabolic family used in the [depth-six pointwise open-path obstruction](low-depth-line-free-coherent-open-path.md). No fixed \(r,s\), fixed level, residue densities, or parametrization height bounds are required for the parabolic upper. It does not show that generic coherent open paths have such a norm mark.

## 1. A nondegenerate quadratic square condition is a sparse actual chord bank

Let \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\), and let
\[
   Q(X,Y)=aX^2+bXY+cY^2
\]
be a specified rational homogeneous quadratic with \(b^2-4ac\ne0\) and at least one of \(a,c\) nonzero. Suppose the coefficients have polynomial height in \(M\) with a fixed exponent. Let \(\mathcal B\) consist of the ordered distinct actual pairs \((x,y)\in A^2\) for which \(Q(x,y)\) is a rational square. Then for every \(\eta>0\),
\[
                  |\mathcal B|\ll_\eta M^\eta n .
\]
The implied constant may depend on the fixed height exponent. Indeed swap \(X,Y\) if necessary to arrange \(c\ne0\). Multiply \(Q\) by a rational square to clear coefficients so that it has integral coefficients \(a',b',c'\); a rational square root of an integer is an integer. Once \(x\ne0\) is exposed, the square equation \(z^2=a'x^2+b'xy+c'y^2\) becomes
\[
            (2c'y+b'x)^2-4c'z^2=(b'^2-4a'c')x^2\ne0.
\]
The [uniform nonzero binary norm bound](pair-sum-norm-bands.md#why-the-norm-estimate-is-uniform) gives divisor-many lifts in the polynomial-height box, including split and indefinite cases. The new first coordinate determines \(y\). This handles \(Q(x,y)=0\) as well. The nonzero square-coefficient assumption matters in general: \(Q(X,Y)=XY\) can be a square on every pair of a set of squares.

## 2. Genuine exact four-root counts and mixed consequences

Use any fixed cross-sign pairing of an actual all-distinct four-root block at scalar score \(d=x_1^3+x_2^3-y_1^3-y_2^3\). Requiring **one** marked pair from a bank of cardinality \(W\) gives
\[
      \sum_d R_{\mathcal B}(d)\le W n^2,\qquad
      \sup_d R_{\mathcal B}(d)\ll_\eta M^\eta W,\qquad
      \sum_d R_{\mathcal B}(d)^2\ll_\eta M^\eta W^2 n^2.
\]
For the pointwise bound choose the actual marked pair and complete the exact cube difference of the other pair by its nonzero divisor bound. A required complementary zero score gives no actual all-distinct tuples. If **both** cross pairs are in such banks of cardinalities \(\ll M^\eta n\), their total count is \(\ll M^\eta n^2\), their pointwise count \(\ll M^\eta n\), and their squared profile \(\ll M^\eta n^3\). Shared or independently chosen rational normalization data are immaterial. Different pairings cost at most an absolute factor. The same one-pair \(L^1\), pointwise, and square-mean bounds hold for a bank on two **same-sign** slots: after exposing that marked actual pair, the other two roots have a prescribed sum of positive cubes, which has divisor-many lifts by factoring their ordinary sum. This permits an actual signed-pair reinterpretation if the parameter normal form negates one coordinate; the corresponding homogeneous mark is \(Q(X,-Y)\), still a nondegenerate quadratic square mark.

For a nonzero-level mixed comparison against the unrestricted outer score profile, Cauchy gives \(O_\eta(M^\eta n^2\sqrt T)\) with one marked pair, or \(O_\eta(M^\eta n^{3/2}\sqrt T)\) with two, where \(T=\int|F_A|^8\). The same inequalities hold with the actual coherent path restrictions and labels: actual nonzero gap divisors give boundedly many \(p,q\)'s in polynomial bands, and at most divisor-many \(m\)'s from the nonzero exact \(d\). At \(T\ge n^{5+\delta}\), the one-pair bound is already negligible in the balanced [coherent forced normalization](coherent-third-modulus-crt-path.md) \(T/(P_0R_0^2)\), up to logarithms: \(P_0=n^{1/2+\delta/8}\), \(R_0=n^\kappa\), and the ratio is \(\ll M^\eta n^{2\kappa-3\delta/8}\). The strict assumption there is \(2\kappa<3\delta/8\). This argument only uses the fourth-moment profile of actual marked four-root blocks, not a finite-field square test. In the original unmarked eighth moment, collisions with one such sparse true chord also have the elementary absolute \(O_\eta(M^\eta n^5)\) bound by choosing its endpoints, four other roots, and completing the last nonzero difference.

## 3. Application to all moving-slope parabolas and a depth limitation

Consider the genuine rational chart
\[
 X_1=r u+u^2/K-Kr^2,\quad Y_1=r u-u^2/K+Kr^2,\qquad
 X_2=s u+Ks^2-u^2/K,\quad Y_2=s u-Ks^2+u^2/K
\]
with \(K\ne0\) and any rational \(r,s,u,K\) giving all-distinct actual positive integer roots. There is no need to prescribe \(r,s\) or the dilation across levels. Write \(g=(X_1+Y_1)/2,\ h=(X_2+Y_2)/2,\ \alpha=(X_1-Y_1)/2,\ \beta=(X_2-Y_2)/2,\ c=u^2/K\). The positivity of the centers forces \(u\ne0\). Then
\[
       \alpha=c-g^2/c,\qquad \beta=h^2/c-c .
\]
Thus \(\alpha^2+4g^2\) and \(\beta^2+4h^2\) are rational squares, as seen by \((2c-\alpha)^2\) and \((2c+\beta)^2\). Each of the two actual cross pairs obeys the same fixed norm condition
\[
      (x-y)^2+4(x+y)^2=z^2
      \quad\Longrightarrow\quad
      (5y+3x)^2-5z^2=-16x^2 .
\]
In particular the two-bank \(M^\eta n^3\) square-mean bound applies to the **whole** moving-slope family, and actually to any true blocks obeying both norm conditions without satisfying the common-parameter chart. The identical argument works for any fixed rational nonzero \(\lambda\) in place of \(1\) in the offset formulas \(\alpha=c-\lambda g^2/c,\ \beta=\lambda h^2/c-c\), using \(Q=(X-Y)^2+4\lambda(X+Y)^2\) (for \(\lambda=-1/4\), this \(Q\) is strictly negative on the positive domain, hence the bank is empty).

There is also a simple obstruction to pushing the fixed-slope homothetic **inner** parabola below depth six while keeping its actual \(p\)-unit roots. Suppose \(p>3\) is a unit for the fixed \(r,s,s^6-r^6\) and the exact \(d=2K^3(s^6-r^6)\) is \(p\)-divisible. Then \(e=v_p(K)>0\). Let \(k=v_p(u)\). If \(k\ge e\), all coordinate terms have positive valuation, impossible for actual units. If \(k<e\), the term \(u^2/K\) in each coordinate has strictly smaller valuation than the other terms, so unit roots force \(2k-e=0\). Thus \(e\) is positive even and \(v_p(d)=3e\ge6\). Allowing moving slopes \(r,s\) with \(p\mid s^6-r^6\) can evade this depth limitation, but those blocks are still included in the actual square-norm upper above. Neither argument covers arbitrary affine or nonlinear fixed-level points without a true square-norm pair condition.

[Short exact regression](../experiments/parabolic_chord_norm_checks.py) checks the signed Pell marks and the nonzero norm identity on actual rational-parameter parabolic tuples.

See the [uniform constant-ordinary-defect classification](constant-ordinary-defect-parabolic-square-mean.md) for the stronger cut with no prescribed curve or leading direction.
