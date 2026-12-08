# Nearly affine raw windows and an actual fixed-pure close-pair cut

**Unrestricted scalar eighth moment OPEN.** This is an elementary consequence of the joint sixth and tenth estimates; it does **not** use a conjectural sharp joint eighth estimate. It gives a useful local pure-cube price with the fixed polynomial unchanged.

Let \(A\) have cardinality \(n\), integral raw span \(W\), and \(F(X)\) be any integral cubic with nonzero leading coefficient, all of polynomial ambient height \(H\). Write \(L=H^{o(1)}\). Suppose one real affine approximation satisfies \(|F(x)-(\lambda x+\nu)|\le E\) on the actual \(A\), \(\lambda\ne0\). Then
\[
 T_8(A;F)
 \ll L n^4\min(1+W,\ (1+W)^{1/2}(1+E/|\lambda|)).              \tag{1}
\]
The affine approximation need not have integer coefficients. Reality of the original weights is needed only for the ordinary positive comparison.

## Proof and the nonclaimed stronger exponent

Write \(S(\alpha,\beta)=\sum_{x\in A}e(\alpha F(x)+\beta x)\). The exact count \(N_h\) with original score equality and raw difference \(h=\sum_{i=1}^4(x_i-y_i)\) is a Fourier coefficient of \(|S|^8\). Thus \(N_h\le N_0\) by modulus of the phase under the nonnegative integral. The affine approximation imposes \(|h|\le 8E/|\lambda|\) on every true solution; the additive constant \(\nu\) cancels. It remains to control \(N_0\).

For the joint sixth moment, [Hughes–Wooley §2](https://www.math.purdue.edu/~twooley/publ/20210304kdv.pdf) gives the elementary divisor argument on the pure curve. It applies uniformly to this cubic \(F(x)=a x^3+b x^2+c x+d\) by the exact change \(y=3ax+b\): equality of raw first moments and of score moments entails equality of the \(y\) first and third moments. This follows by expanding \(y^3=27a^2 F(x)+(9ab^2-27a^2c)x+(b^3-27a^2d)\). The pure-cubic joint triple identity then factors the product of the three pair sums, with nonzero products read by divisors; at zero one pair on each side cancels and the remaining singleton is read by the first moment. The resulting joint sixth moment is \(Ln^3\), since all evaluated integers have polynomial ambient height, even after this algebraic change.

For the joint tenth moment use [Hughes–Wooley Theorem 3.4 and §§2–3](https://www.math.purdue.edu/~twooley/publ/20210304kdv.pdf), tracking the actual raw length rather than the location of the interval. Split off two positive and two negative slots and foliate their raw difference \(h'\), with only \(O(1+W)\) values. Each slice is bounded by the slice in which the two groups separately have raw difference zero, by integrating \(|S(\alpha,\beta_1)|^4|S(\alpha,\beta_2)|^6\) against the corresponding unit raw characters. In the zero slice, write \(c_2(s),c_3(s)\) for the two signed group counts of exact score \(s\). The nonzero \(c_2(s)\) is \(L\) by the cubic second difference
\[
F(z+a+b)-F(z+a)-F(z+b)+F(z)
    =ab[6A_3 z+3A_3(a+b)+2A_2] ,
\]
where \(A_3,A_2\) are the cubic and quadratic coefficients of \(F\). First fix the two actual raw divisors \(a,b\) of a nonzero \(s\), then read \(z\) from the linear factor. The zero \(c_2(0)\) is \(O(n^2)\) (including the possible affine linear factor-zero branch), and \(c_3(0)\ll Ln^3\) by the sixth argument. Also \(\sum_s c_3(s)\le n^5\) by the exact first moment. This proves \(\int_{\mathbb T^2}|S|^{10}\ll L(1+W)n^5\). Divisor sizes here are controlled by \(H\), not by \(W\); the raw-width factor comes only from the actual \(h'\) support.

Cauchy interpolation of these two joint moments proves
\[
                N_0=\int_{\mathbb T^2}|S|^8\ll L(1+W)^{1/2}n^4.
\]
It would be wrong to put \(Ln^4\) here by using the *one four-slot separately-zero raw sum* in the proof of the ordinary scalar moment. The full eight-slot zero raw sum does not force the two halves independently to have zero raw sum. Standard scalar HW, after a common input translation, gives the other term \(Ln^4(1+W)\) in (1).

## A single genuine remote window, and the global mixed pair price

If the fixed polynomial is \(F(x)=x^3\) and \(A\subset[X,X+W]\) with \(1\le W\ll X\), use \(\lambda=3X^2\) and Taylor's formula. This gives
\[
                  T_8(A;x^3)\ll L n^4(1+W)^{1/2}(1+W^2/X).    \tag{2}
\]
There is no change of polynomial in the original score equality; the auxiliary translated raw coordinates above are used only to bound a joint moment. In particular \(X\asymp n^2\), \(W\le n^{6/5}\) is a fifth-power range for this local problem, beyond the \(W\le n\) threshold from ordinary scalar HW.

There is also a true mixed positive consequence on an arbitrary larger original palette of \(n\) roots, \(T=T_8(A;x^3)\). On a dyadic band \([X,2X]\), \(X>0\), cover actual pairs of raw separation \(\le W\) by overlapping intervals of width \(2W\ll X\). Apply (2) to the genuine subalphabets \(A_j\) of these intervals. The original weighted count with any two specified physical slots in such a common interval is bounded by
\[
 \sum_j \|F_{A_j}\|_8^2 T^{3/4}
 \ll L n\, (1+W)^{1/8}(1+W^2/X)^{1/4} T^{3/4}.                 \tag{3}
\]
Both other signs and previously imposed nonnegative weights at most one are handled by taking the absolute value of the original integral and dropping the weights before Hölder. Each raw root is in at most a bounded number of intervals, yielding \(\sum_j |A_j|\ll n\), not a count of intervals. Thus on any fixed excess \(T\ge n^{5+\delta}\) this deletes a negligible fraction whenever the factor \((1+W)^{1/2}(1+W^2/X)\le n\), e.g. for a remote \(X\asymp n^2\) and near-pairs with \(|x-y|\le n^{6/5}\). It does not prove the stronger affine-height deletion of every near pair on a relative scale \(W_A n^{-c}\) for a fixed pure cube.

[Exact regression](../experiments/check_near_affine_raw_slice.js) checks the true affine residual restriction, the Fourier coefficient domination by the full zero raw slice (not the separately-zero half), and nonzero raw slice examples in five actual palettes. It finds 12,221 score/raw-group comparisons, of which 464 have nonzero raw lag.
