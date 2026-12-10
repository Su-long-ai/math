# Global price of rational-lined and singular two-coordinate pair-shift fibres

Write the fixed cubic in the integral centered chart \(F(x)=x^3+\kappa x\), with actual centered raw alphabet \(A\) of size \(n\) and height \(O(M)\). This includes any fixed integral cubic after a fixed affine raw change and a constant score rescaling (with its additive score constant cancelled in the signed equality). The pure case below means \(\kappa=0\), including a translated/scaled pure cube. Let \(L=M^{o(1)}\), and consider the original pair-shift lift
\[
 {\cal S}_{h,t}:\quad
 x_1+x_2-x_3-x_4=h,\qquad
 F(x_1)+F(x_2)-F(x_3)-F(x_4)=t.
\]
For the usual \(4+4\) eighth moment, one may take \((x_1,x_2)\) from two positive positions and \((x_3,x_4)\) from two negative positions; the other four original roots give a second pair shift with the same \(t\) after relabelling. No raw total is prescribed on the second shift. Throughout the term *rational affine line* excludes any projective line entirely at infinity.

**Global bounds.**
1. For any fixed \(\kappa\), the original octets whose first exact \((h,t)\) fibre is projectively singular cost \(\ll L n^5\).
2. For \(\kappa=0\), the original octets whose first exact \((h,t)\) fibre contains **any** rational affine line cost \(\ll L n^5\). The line need not pass through one of the four actual roots' joint point, or through any integral point at all. All the rows on that fibre are paid. This includes all quartets on a rational plane's residual conic about a rational affine line on that fibre.
3. In either pure or nonpure case, among proper quartets the locus of points **on** actual affine lines of these fibres has only \(Ln^2\) physical four-rows over all \(h,t\), hence costs \(Ln^4\) when attached to the original match. Even a complex affine line through the true point is allowed in this point-on-line assertion.

There is no forecast, small menu of nearby \(h\), or compact raw assumption in these statements. They do not bound the unrestricted eighth moment. The distinction from the older pure Fano projection is that the raw-linear equation has already been imposed: we price a whole family of actual \((h,t)\) fibres, not only points on surfaces from parabolic sections of a score threefold. The proof uses two explicit cubic-twist equations rather than Uniform Mordell–Lang or an Albanese line catalogue.

## 1. The original cardinality ledger for a fixed actual h and t

Without changing the final \(Ln^5\) scale we can first delete any original octet with a centered root zero, or two original centered raw roots equal up to sign. A specified pair of such roots has \(O(n)\) lifts and fixes the residual exact six-score sum, costing \(\ll n T_6\ll L n^2\sqrt T\ll L n^5\). A center root costs \(O(T_7)\ll L n^5\). Here \(T_4\ll L n^2\) follows from the binary factor \(F(x)-F(y)=(x-y)(x^2+xy+y^2+\kappa)\) and the oddness of \(F\), together with \(O(n)\) roots on the zero binary fibre. The inequalities \(T_6\le(T_4T)^{1/2}\), \(T_7\le T_4^{1/4}T^{3/4}\), and \(T\le n^4T_4\) are immediate Fourier Hölder/supremum estimates. The entire \(t=0\) tranche of original octets costs \(T_4^2\ll Ln^4\) without any other restriction.

At fixed \(h,t\) expose one true \(x_1\). The other three signed raw scores \(u=x_2,v=-x_3,w=-x_4\) have a fixed sum \(S\) and a fixed cubic sum \(Q=t-F(x_1)-\kappa S\). Consequently
\[
                         S^3-Q=3(u+v)(v+w)(w+u).
\]
All three factors are nonzero on the retained proper quartet. The left side has polynomial height, so factorization reads at most \(L\) ordered triples of factors, each decoding the three raw roots by an invertible rational linear map. Thus \({\cal S}_{h,t}\) has at most \(Ln\) physical proper rows. The unsplit same-\(t\) four-root count \(R(t)\) is \(\ll Ln^2\): expose two roots, apply the binary divisor bound on the remaining two when their score difference is nonzero; the exceptional zero residual leaves \(O(n)\) mates but only \(Ln\) appropriate exposed pairs, and \(t=0\) is bounded by \(T_4\). Also \(\sum_tR(t)=n^4\).

It suffices to prove that for each true nonzero \(t\), the chosen whole-fibre property allows at most \(L\) true values of \(h\). The original eight-root count of those properties then is
\[
                       \ll Ln\sum_t R(t)\ll Ln^5,
\]
after including the harmless absolute deletions above. This is not a count of labelled pairs of four-root fibres: the other shifted quartet has its full original weight at the given \(t\).

## 2. Two scalar square gates from an affine line, with no height assumption on the line

Let \(D=(a,b,c,d)\) be the rational direction of a line in \({\cal S}_{h,t}\). The leading conditions are
\[
                            a+b=c+d,\qquad a^3+b^3=c^3+d^3.
\]
If the common slope sum is nonzero, then \(ab=cd\); after swapping the negative pair if necessary we have \(D=(a,b,a,b)\). Put \(j=x_1-x_3\), \(k=x_2-x_4\), \(P=x_1+x_3\) and \(Q=x_2+x_4\). The gaps \(j,k\) are constant, and \(j+k=h\). When \(ab\ne0\), the quadratic and linear terms along the line force \(a^2j+b^2k=0\) and \(ajP+bkQ=0\) at any chosen basepoint. If one gap is zero then both are zero and \(t=0\); otherwise one obtains \(P/a=Q/b\). Translate to the point where both cross sums are zero. Writing \(t'=t-\kappa h\), one now has \(4t'=j^3+k^3\). At \(t\ne0\) this forces \(h\ne0\), since \(h=0\) also makes \(t'=0\). The explicit square is
\[
                           (j-k)^2=\frac{16t'-h^3}{3h}.             \tag{1}
\]
If exactly one of \(a,b\) is zero, the corresponding physically moving opposite roots coincide along the line, and the other fixed opposite pair has gap \(h\) and some rational sum \(p_0\). Necessarily \(h\ne0\) and
\[
                           p_0^2=\frac{4t'-h^3}{3h}.                \tag{2}
\]

If the common slope sum is zero, the direction is \((a,-a,c,-c)\). The raw within-pair sums \(s=x_1+x_2\) and \(r=x_3+x_4\) are constant, so \(s-r=h\). When \(ac\ne0\), quadratic cancellation gives \(a^2s=c^2r\); if either constant sum is zero both are zero and \(t=0\). Otherwise the linear equation along the line permits shifting the within-pair gaps simultaneously to zero, and \(4t'=s^3-r^3\). Now \((s+r)^2\) equals the right side of (1). Again \(h=0\) would imply \(t=0\). If either \(a,c\) is zero, the moving pair has raw sum zero and contributes zero score. The remaining fixed pair has raw sum \(\pm h\); its fixed gap squared equals the right side of (2).

Thus (1) or (2) is necessary for a rational affine line, with rational square root, including when the line has no integer basepoint. Nonintegral intercepts cannot be replaced by the false geometric implication \(h\mid4t\). In the pure case, set \(A_0=16t\) or \(4t\), let \(w^2=(A_0-h^3)/(3h)\), and put \(x=1/h,\ y=w/h\). Then \(3y^2=A_0 x^3-1\). The integral model
\[
 X=3A_0x,\qquad Y=9A_0y,\qquad Y^2=X^3-27A_0^2
\]
is nonsingular for \(t\ne0\). It has a point of exact order \(3\) over the single fixed field \(\mathbb Q(\sqrt{-3})\), namely \((0,3A_0\sqrt{-3})\), as its horizontal tangent meets the cubic triply. The model and the \(X\)-coordinate of every true \(h\ne0\) have polynomial height in \(M\). [Marta Dujella, Corollary 1.3](https://arxiv.org/pdf/2312.03655) bounds the number of such coordinate lifts over this **fixed** field by \(\exp(O(\log M/\log\log M))\). Since \(X=3A_0/h\) is injective in \(h\), this proves the claimed whole-fibre line price. This application does not need any separate bound on the height of line directions or intercepts. For \(\kappa\ne0\) the same square gates give elliptic models with a nonzero quadratic coefficient, whose just-displayed point is no longer a flex in general; we do not claim the same whole-fibre price from those gates.

For the stronger actual point-on-line price, if the moving-pair case \((a,b,a,b)\) has both slopes active, its linear conditions imply \(jP^2=-kQ^2\) on the true point. On proper real quartets all quantities here are nonzero (otherwise an equal or antipodal raw pair occurs). A nonzero value of \((x-y)(x+y)^2\) has only \(L\) physical ordered raw lifts, exposing the square divisor \(x+y\) and the other divisor \(x-y\). Thus choose one raw pair (\(n^2\) choices) and decode the other. The case \((a,-a,c,-c)\) similarly gives \(s(x_1-x_2)^2=r(x_3-x_4)^2\), also a nonzero integer divisor decoder. The single-moving cases force an equal or antipodal pair and are not proper. This proves \(Ln^2\) globally over all \(h,t\), and the same equations apply to a complex direction since the true evaluated quantities are real and integral. Appending at most \(Ln^2\) same-\(t\) mates gives the stated \(Ln^4\).

## 3. Singular fibres for every fixed centered cubic

The projective closure is the cubic hyperplane section
\[
 \sum_i \sigma_i X_i^3=t' Z^3,\qquad
 \sum_i \sigma_i X_i=hZ,\qquad \sigma=(1,1,-1,-1).
\]
A singular point requires proportional gradients. At infinity \(Z=0\), if \(h\ne0\) the proportionality constant vanishes and then all \(X_i=0\), impossible. If \(h=0\) the point with all \(X_i=1,Z=0\) is singular. At \(Z=1\) the four squared coordinates must be equal. If \(h\ne0\), their common square is \(a^2\ne0\); writing \(X_i=\varepsilon_i a\), the constraints are \(h=ma,\ t'=ma^3\) with \(m=\sum_i\sigma_i\varepsilon_i\) in \(\{-4,-2,2,4\}\). Conversely these give proportional gradients. Hence the singular set of profiles is
\[
                   h=0,\qquad t-\kappa h=h^3/4,\qquad
                   t-\kappa h=h^3/16
\]
(with “or” between the three entries). For each fixed nonzero \(t\) this is at most seven \(h\)'s. Use §1 to pay the complete singular-fibre tranche. Thus in the pure case any remaining energy excess may be assumed to live on smooth two-coordinate fibres with **no rational affine line**, though geometric lines or rational lines entirely at infinity may of course exist. A uniform upper on the remaining aggregate is open.

## 4. Relation to prior estimates

[McGrath's original asymmetric additive-energy paper, Theorem 1.1 and the strengthened cubic exponent after it](https://arxiv.org/pdf/2207.03595) prices a fixed nonzero **score-only** lag in a full positive box of diameter \(M\), not a sparse arbitrary input expressed in \(n=|A|\). At \(M\asymp n^2\) its diameter bound does not imply the above line-bearing profile count or the \(n^5\) target. [Mudgal's original diameter-free two-polynomial theorem (Theorems 1.1 and 12.2)](https://arxiv.org/pdf/2008.09247) does retain the second additive equation globally and gives roughly \(n^{5.25}\) for arbitrary real input at the fourth energy, but the scalar target here only matches the score lag and may allow different raw lags on the two original four-root halves. Our restriction in this note is instead a geometric property of an actual marked **one-side** fibre. Neither source supplies a global upper for the remaining scalar residual.


## 5. Exact physical regression and saturation

[GitHub Actions run 48631253494, job 149455487120](https://github.com/Su-long-ai/math/actions/runs/48631253494/job/149455487120) passed the [exact fixture at b1e13d9d](https://github.com/Su-long-ai/math/blob/b1e13d9d8f790ab312bfbb03176300e0196ec0e0/experiments/support-original-four-weighted-spectral-chords.js). It checked 54 doubly moving lines, nine singly moving lines, six singular witnesses, and 3,300 proper raw-balanced divisor identities at 804 actual score labels. The line examples and singular witnesses include both pure and fixed nonpure charts.

One genuine proper original octet is built from \(P=(1,10;4,16)\) and \(Q=(3,15;18,9)\), both at \((h,t)=(-9,-3159)\) on \(F=x^3\). Both fail all three necessary true point-on-line identities; nevertheless \((6,w;15,w)\) is an affine rational line on that **same exact fibre**. Thus the whole-fibre charge genuinely covers original rows not on a line.

The fixture also found an actually inhabited fractional-intercept profile: the proper quartet \((15,20;1,2)\) has \(h=32,t=11366\). Its actual same fibre contains the rational line \((87/4,w;-41/4,w)\), which has no integral points. Here \(4t\not\equiv0\bmod h\). This verifies the need for the rational square gate instead of inserting an integer-intercept divisor assumption.

Finally, for all integers \(501\le w\le601\), the raw quartets
\[
                   500\,(w+4,\ 2w-1;\ w-4,\ 2w+1)
\]
are distinct and proper and lie on the one affine line with \(h=3000,\ t=126\cdot500^3\). Their union has 211 distinct actual roots (101 quartets), and largest absolute raw value 601,500. The construction scales with the parameter: it gives a linear-in-\(n\) *pointwise* fibre even at polynomial near-quadratic raw height. A uniform sublinear two-coordinate pointwise bound before removing affine-line cases is therefore false. This is not an eighth-moment counterexample or numerical evidence of an asymptotic excess.


## 6. All-recut endpoint obstruction, with critical physical height

The geometry gate above is not an automatic covering, even through **all** four-of-eight signed recuts of a true original octet. For the full pure input \(I=[1,N]\) there are \(\gg N^5\) proper original octets for which **each** of the seventy four-slot signed subtractions has \(t\ne0\) and yields a nonsingular \({\cal S}_{h,t}\) with no rational affine line. The strength here is a critical-exponent genuine family, not just one exceptional octet.

Indeed, any nonzero line-bearing profile in the true ranges \(|h|\ll N, |t|\ll N^3\) satisfies a gate \(w^2=(D t-h^3)/(3h)\), \(D=4\) or \(16\). If \(w=a/b\) in lowest terms then \(b^2\mid3|h|\). Write \(3|h|=d v^2\) with \(d\) positive squarefree. Thus every \(w\) is on the \(1/v\) grid, with \(|w|\ll N^{3/2}/\sqrt{|h|}\), and for a given \(h\) there are \(O(1+N^{3/2}/\sqrt d)\) candidates. For a given \(d\) the number of possible \(h\)'s is \(O(\sqrt{N/d})\). Summing gives only \(O(N^2\log(2N))\) possible line-bearing \((h,t)\). With \(Ln\) proper rows per profile from §1, the entire line-bearing four-root tranche on \([1,N]\) is \(O(N^{3+o(1)})\).

For any fixed signed choice of four remaining slots, a nonzero \(t\) has \(O_\epsilon(N^{17/9+\epsilon})\) representations by four pure cubics in the complete box. This is the strengthened cubic exponent following [McGrath's primary Theorem 1.2](https://arxiv.org/pdf/2207.03595): take the two-variable polynomial to be a signed sum of two cubes, and factor the signed sum on the other side as a nonzero multiple of \(x\pm y\) times its coprime quadratic. Both leading binary forms are squarefree, and a nonzero signed binary-cube fibre has no affine line (substitute \(y=bx+c\), compare the quadratic coefficient to get \(c=0\), then the constant term requires the fibre value zero). This checks the hypotheses for all finitely many sign patterns rather than using a same-sign estimate for an opposite-sign cut. Hence octets assigned a line-bearing first side by one cut cost \(O(N^{44/9+\epsilon})=o(N^5)\).

For \(h=0,t\ne0\) there is the stronger \(L\) row bound: with \(s=x_1+x_2=x_3+x_4\), one has \(t=3s(x_1-x_3)(x_1-x_4)\), a nonzero product that determines all four roots from its three divisors. This costs \(N^{4+o(1)}\) octets after appending all same-\(t\) mates. Every other singular profile is on one of the two cubic arcs in §3, hence there are \(O(N)\) profiles and \(O(N^{35/9+\epsilon})\) octets. The exact \(t=0\) cost is \(N^{4+o(1)}\). Finally the raw-overlap cost is \(N^{9/2+\epsilon}\) by the sixth/eighth interpolation in §1 and the complete cubic eighth-moment upper (Hua's lemma; see also [Wooley's use of the complete cubic eighth moment](https://www.math.purdue.edu/~twooley/publ/20140428pde.pdf#page=30)). Conversely Cauchy gives \(T(I)\gg N^5\) because the four-cube sumset has size \(O(N^3)\). Taking the union of the absolute errors over all seventy cuts still leaves \(\gg N^5\) physical octets. A mixed-sign cut is converted into the displayed chart by negating the appropriate individual raw coordinates, an invertible rational change preserving all affine-line and singularity conditions.

This gives an endpoint at **the critical polynomial height** with a primitive actual alphabet. Take \(m\asymp N\) and \(A=mI\cup(m+1)I\). Then \(n\asymp N,\ M\asymp n^2\), and the integer gcd of the alphabet is one. The original eighth moment is \(\asymp n^{5+o(1)}\), by the complete interval estimate on each scale and Minkowski (overlap does not increase the norm beyond the sum of the two positive-coefficient majorants). The \(\gg N^5\) proper all-recut survivors on \(mI\) remain valid actual octets. Each chart is simply rescaled \((h,t)\mapsto(mh,m^3t)\), by an affine isomorphism of fibres. Thus even at critical physical height and with no common raw scale, a finite-recut covering by line-bearing or singular fibres is not an automatic property of the genuine ordinary energy. This obstruction is at power \(n^5\), not an assumed or exhibited counterexample above it.

[GitHub Actions run 48631942003, job 149457905420](https://github.com/Su-long-ai/math/actions/runs/48631942003/job/149457905420) passed the [all-cut fixture at 2836033d](https://github.com/Su-long-ai/math/blob/2836033d13e1324552940ee7f4a66c26a493ba4a/experiments/support-original-four-weighted-spectral-chords.js). It found 25 real examples after scanning 454 proper original eight-root records in the finite input \(I=[1,32]\), and for each of the 25 it checked all seventy cuts against both exact square gates and both singular tests. For example \((2,4,19,27;\,1,3,13,29)\) is an exact original octet at level \(26614\), with all 70 cuts surviving. The finite receipt does not claim an asymptotic percentage; the aggregate argument above is separate.

## 7. Why no polynomial affine rational trajectory remains on a line-free fibre

At \(h\ne0\) take the three Hadamard readings of the *signed raw* four-vector \(x_1,x_2,-x_3,-x_4\), and denote these three readings by \(u,v,w\), with raw total \(h\). The identity
\[
 16(t-\kappa h)=h^3+3h(u^2+v^2+w^2)+6uvw
\]
gives the affine Markoff chart \(X=-2u/h,\ Y=-2v/h,\ Z=-2w/h\):
\[
 X^2+Y^2+Z^2-XYZ=K,\qquad K=\tfrac43(16(t-\kappa h)/h^3-1).
\]
A nonconstant polynomial trajectory over \(\mathbb Q\) forces a rational affine line somewhere on this fibre. To see this, permute the degrees so \(d_1\le d_2\le d_3\). If all are positive then the equation forces \(d_3=d_1+d_2>d_2\); otherwise either the largest square or the product dominates alone. The polynomial automorphism \(Z\mapsto XY-Z=Z'\) gives \(ZZ'=X^2+Y^2-K\), hence \(Z'\) is zero or has degree at most \(2d_2-d_3<d_3\). Iterate until one coordinate \(X=c\) is constant. The two others remain a nonconstant trajectory because all used transformations are invertible. If \(c^2\ne4\), factor \(Y^2+Z^2-cYZ\) into two distinct linear forms: when the constant \(K-c^2\) is nonzero these polynomial factors would both be constant, a contradiction. If it is zero, one factor vanishes identically; the slope is rational because the two nonconstant polynomials have rational coefficients. This gives a rational affine line on the fibre. If \(c^2=4\), \(Y\mp Z\) is rational constant and similarly gives a line. Thus a fibre without a rational affine line admits no nonconstant regular map from \(\mathbb A^1_{\mathbb Q}\). This does not use Vieta moves to preserve an integer raw alphabet; generally they need not. It is a saturation obstruction to polynomial parametrized constructions, not a bound on arbitrary rational trajectories with poles or on the remaining original octets.
