# Weighted cubic gap-lift fourth moment and a proper-octet conic forecast receiver

**Unrestricted scalar eighth moment OPEN.** This is an audit of the weighted fourth moment for the actual cubic score plus an adaptive upper for pairs of true directed chords. The conic receiver is a forecast price, not a proof that the whole high-weight population fits in a conic or that its eighth moment is bounded by the target.

Take a fixed \(f(x)=x^3+\kappa x\) with \(\kappa\in\mathbb Z\), true roots of absolute value \(\le M\), and use \(L=M^{o(1)}\) uniformly at fixed degree and \(\kappa\). A general fixed integral cubic depresses via \(X=3a x+b\), \(27a^2 f(x)=X^3+(9ac-3b^2)X+\mathrm{constant}\), retaining both polynomial height and a true integer raw alphabet. In the depressed variables a real oriented chord with distinct endpoints \(x,y\) has
\[
 j=x-y\ne0,\quad X=x+y,\quad d=f(x)-f(y),\qquad
               4d=j^3+3jX^2+4\kappa j .
\]
Its score is allowed to be zero in this support note: the nontrivial zero-score chords solve \(x^2+xy+y^2=-\kappa\), so there are only \(O_\kappa(1)\) at fixed \(\kappa\). Any fixed nonzero score has \(O(L)\) chords by exposing a divisor \(j\) of \(d\) and then solving the quadratic in \(X\).

## The exact fourth moment

For **any real** \(\alpha\), take the true lift \((d,g(j))\) with \(g(j)=j^3+\alpha j\). For arbitrary complex weights \(a_{xy}\), write \(A_0=\sum |a_{xy}|^2\). Then the Bohr mean, or equivalently the exact collision sum, satisfies
\[
 \operatorname{mean}_{\theta,\psi}
    \left|\sum_{(x,y):x\ne y}a_{xy}e(d\theta+g(j)\psi)\right|^4
                         \ll L A_0^2 .                               \tag{1}
\]
For rational \(\alpha\) clear its denominator in the lift and use normalized Haar on \(\mathbb T^2\); for irrational \(\alpha\) use independent integer coordinates \((d,j^3,j)\) on \(\mathbb T^3\), which has exactly the same four-term equalities. This is not a uniform short-real-interval assertion when \(\alpha\) approaches a resonant rational.

Given a pair output \((u,G)\), put \(J=j+k\) and \(K=j^2-jk+k^2\), so \(G=J(K+\alpha)\). If \(G\ne0\) there is no \(J=0\). If \(J\) is unique then \(jk=(J^3+\alpha J-G)/(3J)\) is fixed and gives at most two ordered gaps. If two different \(J\)'s occur, exact equality identifies \(\alpha\) as a rational with denominator \(\ll M\) and numerator \(\ll M^3\) after reduction: subtract two equations \(G=j^3+k^3+\alpha J\). Thus nonzero integer \(bG\) has polynomial height, where \(b\) is the reduced denominator, and every \(J\) divides \(bG\); there are \(O(L)\). This also handles huge external rationals without applying a divisor bound at their unwarranted heights. If \(G=0\) and \(J\ne0\), the positive definite Eisenstein norm \(K=-\alpha>0\) is fixed, giving \(O(L)\) gaps. If \(G=0,\ J=0,\ u\ne0\), \(k=-j\) and \(j\mid 4u\), again giving \(O(L)\).

Split the ordered chord-pair coefficients of the moment into four parts, and use the elementary squared triangle inequality for four vectors of coefficients.
* On \(u=0\), every first actual chord has at most \(O(L)\) possible second chords (the fixed opposite score). The total absolute product, even before output subdivision, is \(O(L)A_0\) by the bounded-degree symmetric graph and \(2|ab|\le |a|^2+|b|^2\).
* For \(u\ne0\) and \(B=(4u-j^3-k^3-4\kappa J)/3\ne0\), each of the \(O(L)\) gap choices leaves \(jX^2+kY^2=B\). Multiply by \(j\), use the fixed nonzero norm of \(jX+\sqrt{-jk}\,Y\), and count \(O(L)\) midpoint pairs uniformly. If the discriminant is a rational square, factor the difference of squares. Otherwise, bounded-degree ideal divisors of the fixed rational norm have only \(O(L)\) choices, and representatives in the same ideal differ by a unit with logarithmic embedding in an \(O(\log M)\) box. Relative unit separation in bounded degree gives \(O(L)\) choices. Thus each output has \(O(L)\) generic chord pairs and Cauchy at outputs pays their (1) contribution.
* For \(u\ne0,\ B=0,\ X,Y\ne0\), the **entire** degeneracy graph at every output together has bounded degree: given a first raw chord, \(k\mid jX^2\ne0\); for each \(k\), at most two \(Y\). The estimate is symmetric. One may therefore bound the sum of all absolute pair products by \(O(L)A_0\) before taking the \(\ell^2\) norm on outputs. A per-output degree statement alone would not suffice.
* The remaining \(B=0\) case is \(X=Y=0\), because \(j,k\ne0\); these are the genuine reflections \(x=-y\). The score becomes \(2f(x)\). Forgetting the \(G\) subdivision only increases the squared norm of the absolute pair coefficients. The resulting weighted one-dimensional fourth moment has the same bound: nonzero two-score sums for \(f\) have divisor-many roots of \(f(x)+f(y)=(x+y)(x^2-xy+y^2+\kappa)\), and zero has bounded degree by solving \(f(y)=-f(x)\) for fixed \(x\).

The same proof also works for \(g(j)=j^2+\alpha j\), and for \(g(j)=j^m+\alpha j\), any fixed odd \(m\ge3\). For the quadratic, either \(J\) is unique or \(\alpha=a/b\) is again small-height by two distinct \(J\)'s; then \((2bj+a)^2+(2bk+a)^2=4b^2G+2a^2\), with the norm-zero case giving one pair. For odd \(m\), the nonzero \(G\) argument uses \(J\mid bG\) and the nonconstant polynomial \(j^m+(J-j)^m\) at fixed \(J\ne0\). For \(G=0,J\ne0\), the fixed positive integer \(-\alpha=(j^m+k^m)/(j+k)\) has as a factor the homogeneous cyclotomic norm \(\Phi_{2\ell}(j,k)\) for any odd prime \(\ell\mid m\); use divisor-many values and the same bounded-degree norm/ideal argument. For \(J=0\), oddness and the true cubic score relation still give \(j\mid4u\).

## Arbitrary real conics after four old roots and one true new root

For this separate receiver keep only **proper** octets, in particular with no true zero signed two-root subsum. Fix a right nonzero score sum \(u=d_1+d_2\) coming from the four already exposed left roots and fix **any one right true raw root** in a specified slot. Define
\[
                J=j+k,\qquad R_0=j^3+k^3=J K .
\]
Then the number of actual right four-root completions with \((J,R_0)\) on **any given nonzero real conic equation**, of total degree at most two, is \(O(L)\). Its arbitrary real coefficients may depend on the exposed five actual roots; it need not be irreducible, nonvertical, or chosen independently of the full catalogue.

We use three elementary receivers. At fixed ordered \(j,k\), the exposed root fixes one midpoint and \(jX^2+kY^2=B\) fixes the other up to sign, even at \(B=0\). At fixed \(K>0\), its Eisenstein norm fixes \(O(L)\) ordered \(j,k\). At fixed \(J\), sign the depressed roots so their sum is \(J\) (two plus, two minus), leave out the known signed root \(a\), and put \(S=J-a\) for the sum of the remaining signed roots \(z_1,z_2,z_3\). Then the original score \(u\) fixes their sum of cubes to \(u-a^3-\kappa J\), hence fixes \((z_1+z_2)(z_2+z_3)(z_3+z_1)\). If it is zero, two of their scores cancel, excluded on the true proper stock. Otherwise the three integer factors, and then the three actual roots, have only \(O(L)\) choices. Finally \(J=0\) is already payable by \(j\mid4u\).

The actual hit points are polynomial-height integers. Their six-component evaluation rows \((R_0^2,JR_0,J^2,R_0,J,1)\) have rank below six over \(\mathbb R\) and hence over \(\mathbb Q\), since a nonzero real conic vanishes on them. Pick a basis of at most five actual rows, and a nonzero integer null vector of polynomial height by minors. Its conic covers all the same points (possibly others); it is enough to price this small-height conic, without recovering the original real coefficients. Write it as
\[
 AR_0^2+B JR_0+CJ^2+D R_0+EJ+F=0 .
\]
* If \(F\ne0\), use \(R_0=JK\) to obtain \(J\mid F\), then the fixed-\(J\) receiver.
* If \(F=0\), know \(J\ne0\) and divide by \(J\), giving \(J\,a(K)+b(K)=0\), where \(a(K)=AK^2+BK+C\) and \(b(K)=DK+E\). If either polynomial is identically zero, the other is not, and only finitely many \(K\)'s solve the equation. If both are nonzero, first handle the roots of their primitive polynomial gcd (finitely many \(K\)); elsewhere cancel it, leaving \(\widetilde a,\widetilde b\in\mathbb Z[K]\) coprime over \(\mathbb Q\). Their coefficients still have polynomial height (bounded degrees). Now \(\widetilde a(K)\mid\widetilde b(K)\), so if \(\widetilde a\) is nonconstant, it divides a fixed nonzero polynomial-height integer given by clearing denominators in the Bézout identity. Thus \(O(L)\) values of \(K\). If \(\widetilde a\) is constant, \(J\) is affine in \(K\). A constant \(J\) was already paid; otherwise \(K=cJ+d\) with small-height rationals \(c,d\). From \(4K=J^2+3(j-k)^2\) one gets
\[
                    (J-2c)^2+3(j-k)^2=4(d+c^2).
\]
Clear denominators and use a fixed positive-definite quadratic norm (or one zero pair) to price \(O(L)\) gaps.

Thus any menu of \(H\) such conics per actually exposed five-prefix costs \(O(Ln^5H)\) in the full proper exact eighth ledger, before spectral or prime marking. This also covers arbitrary axis-aligned lines, e.g. a fixed \(J\) forecast, once properness is imposed. The original **nonvertical straight-line** receiver does not need properness: the first gap-count argument for \(G=R_0+\alpha J\) plus its first true root works on all nonzero-\(u\) input. The \(u=0\) whole layer has \(O(Ln^4)\) eight-root configuration count, by its fixed opposite-score graph. The use of properness in the conic theorem is genuine; a horizontal on a zero triple-factor family would not have the stated divisor price.

## Exact independent test

[GitHub Actions 48552652728](https://github.com/Su-long-ai/math/actions/runs/48552652728) on [d79fb895059b3a56dc778eaedc4e7d76852afb98](https://github.com/Su-long-ai/math/tree/d79fb895059b3a56dc778eaedc4e7d76852afb98) exhausts 272 real directed nonzero-gap chords and 73,984 ordered chord pairs for each pure \(x^3\) and nonpure \(x^3-7x\) run. It uses true positive and negative real/imaginary weights, tests all four degeneracy classes (including 12 actual nonzero-gap zero-score chords on the nonpure fixture), and verifies ordering by the exact right-head fibre. It checks \(\alpha=0,-7,\sqrt{2}\) and an 81-digit rational whose exact partition equals the irrational partition, and four independent no-alias two-dimensional Fourier grids for \(\alpha=0,5/3\) reproduce the exact complex-weight collision energy with relative error below \(3\cdot10^{-14}\). The finite checks do not address uniform estimates for nearly colliding real frequencies on short circles.
