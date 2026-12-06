# No bounded-branch cancellation in the true opposite D0 S-fold

This strengthens the bounded-mate part of [the actual S-fold full V/all-four-H chart](https://github.com/Su-long-ai/math/blob/b62a1840f325ae87693311fccbba9bbc2ab741b4/notes/support-growing-native-literal-v-and-h.md), §§2,5. There one can use \(p\equiv3\bmod4\) to keep a sum of source derivative squares nonzero. The genuine two bounded branches cannot have constant score sum for **any characteristic \(>13\)** under the same actual nonzero source gaps and derivative units. This does not remove congruence requirements imposed for other purposes (e.g. an inert cubic dictionary or Gaussian multiplicative packet) and is not a new signed lower.

## 1. Exact quartic discriminator for the bounded D branch

For a given actual compared source chord \((a,b)\), a target chord \((z,w)\) with structural \(D_0=0\) satisfies
\[
 c(a,z)=c(b,w),\qquad c(x,y)=y+2x+\frac{A_x}{y-x},\qquad A_x=3x^2+\kappa .
\]
In the comparison the target mate tending to \(b\) at \(z=\infty\) has \(w-b=A_b/z+O(z^{-2})\), and therefore
\[
 f(w)=f(b)+A_b^2/z+O(z^{-2}).
\]
Its other quadratic conjugate grows like \(z\), so its score has a pole; in particular the bounded score generates the same nontrivial quadratic extension of \(K=\overline{\mathbb F_p}(z)\). The same arguments hold in characteristic zero. If two such bounded mates have constant score sum, the two quadratic extensions must be equal: otherwise the first score lies in their intersection \(K\), a contradiction. This reduces the problem to exact comparison of two squareclasses, not of arbitrary signs of real valuations.

For \((a,b)\) write \(U=a-3b\). The monic quartic discriminant numerator of this quadratic is
\[
 \Delta_{a,b}(z)=[z^2+Uz+2a^2-aU+\kappa]^2-4A_b(z-a)^2.
\]
The cleared denominator \((z-a)^2\) is a square. No factor of this expression is contributed just by a pole at \(z=a\), because \(A_a\ne0\). Its four roots are the two inverse pairs of the distinct critical values \(3b\pm2\sqrt{A_b}\) under \(c(a,z)\). For \(a\ne b\) at most one of these values is a critical value of \(c(a,z)\), because the pair \(3a\pm2\sqrt{A_a}\) has a different center from the pair \(3b\pm2\sqrt{A_b}\). Thus the only branch patterns are squarefree quartic or one double root with a squarefree residual quadratic.

## 2. Comparing actual source anchors

If both quartics are squarefree, equality of squareclasses forces equality of the two monic quartics. The \(z^3\) term reads \(U=U'\), and for \(a\ne a'\) the \(z^2\) term reads \(a+a'=-U/4\). Comparing the remaining coefficients gives
\[
 16aa'=7U^2+48\kappa,\qquad U\left(\frac98 U^2+6\kappa\right)=0 .
\]
For \(U=0\), these force \(a'=-a,\ a^2=-3\kappa,\ b=a/3\), hence \(A_b=0\). Otherwise they force \(\kappa=-3U^2/16\) and \(\{a,a'\}=\{U/4,-U/2\}\), so one head derivative is zero. These violate the stated actual unit screen. Identical source anchors instead have coefficient \(2A_b^2\ne0\) in their two-score sum at order \(1/z\). A squarefree quartic and a residual quadratic cannot make the same squareclass.

In the repeated case the common critical value of \(a,b\) must be \(-(a+b)/2\): subtract their critical polynomials \(k^2-6a k-3a^2-4\kappa\) and its \(b\)-version. Substitution gives the exact criterion
\[
                 a^2+14ab+b^2=16\kappa .
\]
The residual monic quadratic then comes from the *other* critical value \((a+13b)/2\) of \(c(b,w)\), giving
\[
 z^2+\tfrac12(a-13b)z+\tfrac12(3a^2+13ab)+\kappa .
\]
Equality of squareclasses requires equality of these squarefree monic quadratics. Put \(v=a-13b=a'-13b'\). If \(b\ne b'\), the common conic condition and common constant respectively give
\[
 352(b+b')+40v=0,\qquad 676(b+b')+91v=0 .
\]
The determinant is \(4992=2^7\cdot3\cdot13\); hence \(v=0,\ b'=-b\). Then \(A_{b'}=A_b\), and again the \(1/z\) coefficient of the sum is \(2A_b^2\ne0\). If \(b=b'\), the source anchors are identical and the same conclusion holds. This exhausts the possible equality of the true quadratic extensions, proving that the two bounded scores cannot sum to a constant.

## 3. Consequence for the physical folded receiver

In the original two matching S-fold argument, after using the actual common target raw slot \(z\), the positive-dimensional candidate with any large mate was already ruled out by its nonzero leading cubic, and the remaining two bounded mates must both be on literal D0 zeroes. Apply the result here to those actual source chords. The source gap and derivative-unit conditions are the original ones, so the exceptional-count conclusion \(O(1)\) in that S-fold holds without the negative quadratic character of \(-1\). Its use in the original CRT/cell-weight estimates is unchanged. No replacement of physical orientation, positive sampling or accepted literal phase was made.

The [finite symbolic/regression check](../experiments/check_support_folded_d_branch_discriminants.js) compares all 7,982 permitted source anchor pairs in the chosen finite examples, 252 repeated-branch cases, and the two distinct same-squareclass cases; neither can cancel. The proof is the above exact coefficient and extension argument, not an extrapolation from those checks.
