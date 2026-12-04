# Common true gap curves give an affordable receiver on the nonzero squared-product branch

This is a **conditional curve-menu cut** for the genuine source with \(q^2\mid jk-rs\) in the [literal pole alternative](https://github.com/Su-long-ai/math/blob/4274097de0cd3c1d445f2112aa7b50444ea34853/notes/original-two-phase-poles-or-square-matching-product.md). It does not obtain the menu from the scalar excess. The unsupplied menu is allowed to vary with the actual exact-level roster, but the generic aggregate statement does not allow a separately chosen exceptional tangent curve for every row.

Let \(j,k\) be the actual first nonzero gaps and \(r,s\) the true target nonzero gaps, all of size \(O(M)\), where the genuine mark \(q\asymp X\) satisfies
\[
 r=j+qa,\qquad s=k+qb,\qquad a,b\ne0,\qquad
 q^2\mid jk-rs,\qquad q\nmid jk.
\]
Assume \(X^2\gg M\) with a margin above the physical gap width. This holds at \(M\asymp n^2\) on the stated superlinear \(q\) bank. The exact case \(jk=rs\) is already divisor-affordable. The original old prime labels still attach to nonzero polynomial-height integers, with subpower multiplicity \(L=M^{o(1)}\). At fixed actual \(t\ne0\) use the existing norm-resonance trimming \(\le Ln\) per genuine hard roster; after this, every actual ordered gap pair has only \(L\) actual physical lifts.

## 1. One supplied transverse curve reads the true prime name from the visible first row

Suppose a genuine target lies on \(F(r,s)=0\), where \(F\in\mathbb Z[x,y]\) has degree \(d\) and coefficients of logarithmic size \(O(d^3\log M)\). On this curve compare the visible gap point with the multiplicative tangent:
\[
             W_F(j,k)=jF_x(j,k)-kF_y(j,k).
\]
If \(F(j,k)\ne0\), then the actual \(q\) divides the nonzero integer \(F(j,k)\). If \(F(j,k)=0\), expand the exact target equation modulo \(q^2\):
\[
             aF_x(j,k)+bF_y(j,k)=0\bmod q.
\]
The genuine squared-product relation adds \(ka+jb=0\bmod q\). Because the two true horizontal gap differences are nonzero and \(q^2\) exceeds the physical gap width, neither cofactor can be divisible by \(q\). In particular the two linear equations have a nonzero kernel, which forces \(q\mid W_F(j,k)\). Whenever \(W_F(j,k)\ne0\) this again reads the mark from a nonzero known polynomial-height integer. More quantitatively each such \(F(j,k)\) or \(W_F(j,k)\) has \(O(d^3)\) prime factors in the band, since its logarithmic size is \(O(d^3\log M)\) and each prime has logarithm \(\gg\log M\) in the stated polynomial-height superlinear regime. Ordinary divisor bounds on extremely large \(F(j,k)\) are not required.

Now enumerate only these marked \(q\). For each, \(r\equiv j\bmod q\) gives \(O(1+M/X)\) actual integer gap candidates; the true squared contact forces
\[
                           s\equiv jk/r\pmod{q^2}.
\]
Since \(q\nmid r\), the height margin gives at most one exact signed integer \(s\). The exact cubic norm fibre supplies \(L\) genuine physical targets. Thus one supplied transverse curve costs \(O(Ld^3(1+M/X))\) recipients per fully visible first row, including the \(q\) names. This bound can also be used with a curve adapted to the first row, **provided** \(F(j,k)\) and \(W_F(j,k)\) are not both zero. There is no claim that a given row-dependent tangent curve has only a few such rows.

## 2. Paying all nontransverse rows for actual common curves

For a fixed geometrically irreducible curve, either \(F\) and \(W_F=xF_x-yF_y\) intersect at \(O(d^2)\) affine points, or \(F\mid W_F\). In the latter case \(W_F=cF\) since \(\deg W_F\le\deg F\), including \(W_F=0\). The monomial support lies on one integer weight \(\alpha-\beta\). Factoring off any common powers of \(x,y\), the remaining polynomial is a univariate polynomial in \(xy\); over \(\mathbb C\) its irreducible non-axis component is exactly \(xy=c_0\). The axes contain no live gap pair. If a product curve contains the visible first pair and a target, then \(rs=jk\) is exactly the already paid branch. Otherwise the first case of §1 applies there.

At fixed \(t\), the \(O(d^2)\) point exceptions of a genuinely non-product curve give at most \(Ld^2\) actual first rows after the original norm trim. Pairing even with all \(U\) genuine target rows and attaching the actual \(q\) to \(j-r\ne0\) afterwards costs \(Ld^2U\). Thus for \(J\) genuinely common curves of degree at most \(D\) on one actual exact-level hard roster of size \(U\) on each shore, the whole contribution costs
\[
                    O\!\left(LJD^3\,U(1+M/X)\right).                 \tag{1}
\]
For bounded \(D\) at the critical height, it pays even polynomially many common curves: at \(X=n^{1+\theta}\) and \(U\ge n^{1+\delta-o(1)}\), a menu \(J\le n^{\delta+\theta-\eta}\) is power-affordable. The same formula with two different shores uses the maximum actual shore size for \(U\). All primes are either bounded from visible data, or attached to an already counted nonzero actual pair; none is made a free random conditioning variable.

No integral-height assumption on initially proposed common algebraic curves is needed. A geometrically irreducible complex curve of degree \(d\) containing more than \(d^2\) distinct actual integral gap points has a defining rational polynomial: the degree-\(\le d\) polynomials vanishing on those rational points are precisely its scalar multiples, by Bézout. A rational basis and Cramer's rule on the monomial evaluation rows give a primitive integral representative with coefficient logarithms \(O(d^3\log M)\). With at most \(d^2\) actual targets its direct cost is already \(Ld^2U\), with the prime attached afterwards. Treat separate geometric irreducible components separately if a menu is reducible. In particular the statement applies to genuine bounded-degree one-dimensional target-root loci after algebraic projection to the actual gap plane, or immediately to a point projection, but **not** to a projected dense surface.

This cut is compatible with the [sharp gap-only projection example](support-squared-product-gap-only-sharp.md): the hypotheses there do not provide any short common target-curve menu. It supplies a concrete intermediate sufficient condition, not a signed mode or a proof of the unrestricted scalar eighth.

An [integer regression](../experiments/support-upper-gap-single-horizontal-pole.py) uses the genuine nonzero \(t=-3489101\), \((j,k,r,s)=(-178,-119,-63,134)\), and true transverse \(q=23\), with 8 signed raw/score-private roots and either the genuine curvature marks \(257,1114943\) or the alternative genuine ordinary marks \(59,197\). One has \(jk-rs=29624=56q^2\ne0\) and \(ka+jb=-2553=-111q\ne0\). Its literal full \(\mathcal H\) is \(q\)-integral and nonzero. The line \(F(x,y)=11(x-j)-5(y-k)\) contains both actual gap pairs and gives \(W_F(j,k)=-2553\ne0\). A different, intentionally adapted irreducible quadratic graph through both points is tangent at the first, showing that the adaptive exception is real and cannot be counted by a fixed common-curve bound. This is a finite illustration of the genuine remaining branch, not an asymptotic excess.
