# Moving modular lines and algebraic tags on actual defects

This note gives two unconditional **average** bounds, including cases where the auxiliary coefficients need not be fixed across test moduli. Both keep the actual primary scalar equality, not just a modular proxy. Neither produces a covering of all the generic long primitive collisions.

Use the setup of [the two-anchor separable cut](two-anchor-separable-polynomial-cut.md), with \(m=6\) or \(8\), and fix the exact primary value \(\sum_i P_i(x_i)=V\). All degree and polynomial-height exponents below are fixed. Let \(W\) be the total unfiltered mass of actual tuples; the scalar fourth moment and Hölder give \(W\ll_\eta M^\eta n^{m-2}\). In the \(m=6\) application, all data can first be chosen after two actual outer roots.

## 1. Arbitrary moving lines modulo many composite moduli

Give each actual tuple a fixed integer label \(\mathbf h=(H_1,\ldots,H_r)\in\mathbb Z^r\), for fixed \(r\ge2\), where
\[
                     H_j=\sum_i Q_{ji}(x_i).
\]
Assume no nonzero rational linear combination of these \(r\) coefficient systems is redundant relative to the primary system in the sense of [the separable cut](two-anchor-separable-polynomial-cut.md). For example, for the ordinary signs and a fixed cubic primary, take \(r=2\) and let \(\mathbf h\) be the ordinary and square defects. This rank condition implies that every rational affine hyperplane with polynomial-height coefficients has actual mass \(\ll_\eta M^\eta n^{m-3}=L\). Include the zero label as part of this mass.

Let \(\mathcal D\) be any set of distinct integer moduli. At each \(q\in\mathcal D\) choose **any** vector \(\mathbf u_q\) that is primitive modulo \(q\), i.e. \(\gcd(q,u_{q,1},\ldots,u_{q,r})=1\). Write \(W_q\) for the actual mass obeying
\[
                   \mathbf u_q\cdot\mathbf h\equiv B_q\pmod q .
\]
In the homogeneous case \(B_q=0\) for every \(q\), set \(s=r\); otherwise set \(s=r+1\), allowing arbitrary moving affine offsets. Then
\[
   \boxed{\displaystyle \frac1{|\mathcal D|}\sum_{q\in\mathcal D}W_q
       \ll_\eta L+M^\eta W|\mathcal D|^{-1/s}.}
\tag{1}
\]
In particular \(|\mathcal D|\ge n^{s}\) up to logarithms is enough to obtain the target \(M^\eta n^{m-3}\) on this average.

**Proof.** If \(W_q\ge 2L\), choose \(s\) actual labels successively from its selected tuples. In the homogeneous case insist on linear independence, and in the affine case on affine independence. At each step the already spanned lower-dimensional real plane lies in an integer hyperplane of polynomial height: use a nonzero cofactor or solve the fixed-size linear system on the previously chosen polynomial-height labels. Its actual mass is at most \(L\). Thus at least \((W_q/2)^s\) ordered choices, counted with the true label multiplicities, yield a nonzero determinant. For the affine case use the determinant of the \(r\) differences from the first label. At each prime power dividing \(q\), one coefficient of \(\mathbf u_q\) is a unit, possibly a different coefficient at different primes. It expresses one column in terms of the others in the determinant modulo that prime power. Accordingly \(q\) divides the nonzero determinant. The affine offsets cancel in the differences. A specified tuple of such labels gives a fixed nonzero integer of polynomial height, so it appears for only \(O_\eta(M^\eta)\) moduli, by the divisor bound. Sum over all actual label tuples (total mass at most \(W^s\)), and use Hölder on the remaining \(W_q\)'s. This gives (1), also when several different actual root tuples have exactly the same label.

At \(r=2\), use all distinct products of two primes \(p_1,p_2\asymp n\) for the homogeneous test, or products of three for arbitrary moving offsets; the required cardinalities follow up to logarithms. No hypothesis that a slope chosen modulo \(p_1p_2\) depends on each prime separately is needed. Using only one prime gives the weaker \(n^{7/2}\) (homogeneous) or \(n^{11/3}\) (affine) at \(m=6\); the composite family supplies exactly the additional number of tests for (1). An imprimitive normal can erase a factor of the modulus and cannot be counted at the original cardinality without controlling those repetitions.

## 2. Tags chosen as roots of a fixed auxiliary polynomial

There is a different route that needs only \(\gg n/\log n\) test primes \(p\asymp n\) when \(n\ge M^\kappa\), \(\kappa>0\) fixed. Let \(R(Y)\in\mathbb Z[Y]\) be a nonzero fixed-degree polynomial of positive degree, and let \(Q_i(Y;X)\), \(B(Y)\) be integer polynomials of bounded degrees. The data may vary with \(M,A,V\) and with two exposed actual anchors, but not with \(p\) once that anchor pair is fixed. At a test prime \(p\) allow **any** selected tag \(y_p\) with \(R(y_p)\equiv0\bmod p\), and impose the necessary filter
\[
                \sum_i Q_i(y_p;x_i)=B(y_p)\pmod p .
\tag{2}
\]
The tag may vary arbitrarily among the roots modulo each prime. The same bound holds if (2) is interpreted as the existence of such a tag, not one common tag for all tuples at that prime.

Assume for every complex root \(\rho\) of \(R\) that the system \(Q_i(\rho;X)\) is nonredundant relative to the \(P_i\)'s (no one proportionality over \(\mathbb C\) for all nonconstant coefficients). One can also allow a redundant root if its implied auxiliary value at the exact primary level differs from \(B(\rho)\), making its zero-resultant branch empty. Then the number of actual tuples in (2), averaged over the test primes, is \(O_\eta(M^\eta n^{m-3})\).

Indeed for an actual tuple let \(D_{\mathbf x}(Y)=\sum_i Q_i(Y;x_i)-B(Y)\). A common root modulo \(p\) forces
\[
                    p\mid \operatorname{Res}_Y(R,D_{\mathbf x}).
\]
The implication is integral and also holds when a leading coefficient vanishes modulo \(p\), by the resultant Bézout identity (or the Sylvester matrix). The nonzero-resultant tuples have only \(O_\kappa(1)\) relevant primes by polynomial height, yielding \(O_\kappa(W/|\mathcal P|)\) averaged. If the resultant vanishes, there is an exact common algebraic root (the identically zero \(D_{\mathbf x}\) can be treated this way as well). For each root \(\rho\) use the power basis of \(\mathbb Q(\rho)\). The primitive irreducible factor of \(R\) that gives the minimal equation has polynomial-height coefficients: its leading coefficient divides that of the primitive part of \(R\), and the elementary root bound and bounded degree control all other coefficients. Reducing the bounded-degree \(Q_i,B\) modulo its monic rational form therefore gives rational coordinate polynomials of polynomial height. If every rational coordinate system were redundant, their combination would make \(Q_i(\rho;X)\) redundant over \(\mathbb Q(\rho)\), contrary to the stated condition. Apply the separable cut to one nonredundant coordinate after clearing denominators. It bounds actual tuples on that branch by \(O_\eta(M^\eta n^{m-3})\), with a bounded number of algebraic roots. A coefficient-redundant and offset-consistent root is a genuine exception and must not be included unconditionally.

For example, \(R(Y)=Y^2-D\) and a tag-selected linear projection \(H_2+y_p H_1\equiv B_0+B_1y_p\bmod p\) give the invariant \((H_2-B_0)^2-D(H_1-B_1)^2\). A general fixed algebraic family can give several exact rational component equations rather than an integer square condition.

## 3. Why these estimates do not prove the signed sieve

The first bound controls absolute counts whenever a real part of a calculation is known to impose an exact scalar equality and a primitive moving low-dimensional defect filter. The second allows a stronger form of adaptivity than merely fixed slopes, for algebraic tags. Neither bounds unrestricted character weights of the composite-modulus [signed square sieve](signed-sieve-kernel.md). In both estimates the underlying label map is fixed across the tested moduli once the allowed true anchors are fixed. Also, turning an upper bound on a prime or composite **average** into an upper bound on the entire long primitive residual requires a separate coverage argument. Having just one modulus per true tuple is generally insufficient. In particular the main \(M^\eta n^5\) estimate remains open.
