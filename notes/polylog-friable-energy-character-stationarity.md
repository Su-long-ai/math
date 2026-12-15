# Prime-power signed kernel with genuine multiplicative characters

2026-12-15 UTC. **Complete arithmetic only.**
Pairing positive smooth factors is genuine, but the resulting sparse
multiplicative Fourier sums cannot be completed in one or two
coordinates and then summed absolutely to reach the target.

Let \(D\in\{1,2,3,4\}\) be the number of completed
signed coordinates; hold the other \(4-D\) physical
coordinates fixed and unit. Write \(H=h_0+\sum_{i\le D}z_i\),
\(P=P_0\prod_{i\le D}z_i\). Put \(A=t+k/P+\ell P\),
\(B=-k/P+\ell P\), \(C=k/P+\ell P\).
At \(q=p^2,\ p\ge7\), let \(\chi_i\) be any multiplicative
characters modulo \(q\), with high slopes
\(\chi_i(1+pu)=e_p(\lambda_i u)\).
If \(t^2-4k\ell\) is nonsquare modulo \(p\), the
normalized completed kernel
\[
    q^{-D}\sum_{z_i\in U_q}
                 e_q(HA(P))\prod_{i\le D}\chi_i(z_i)
\]
is \(O_D(q^{-D/2})\), uniformly in the fixed genuine
coordinates and characters. This is the complete
common-twist analogue of the [additive kernel](polylog-friable-energy-signed-product-kernel.md).

High-digit summation forces
\[
   A z_i+HB+\lambda_i=0,\qquad
   (A+D B)H=A h_0-\sum_i\lambda_i .
\]
Here \(A\ne0\) at every \(P\). If \(D_0=A+DB\ne0\),
solve for \(H\) and then the \(z_i\) as rational functions
of \(P\). Each \(z_i\) has numerator and denominator
of degree at most four, and has finite limit
\(-h_0/(D+1)\) at infinity. Thus
\(P_0\prod_i z_i=P\) is a nonzero univariate equation
of degree at most \(4D+1\), regardless of the slopes.
If \(D_0=0\), there are at most two possible \(P\)'s.
Then \(B\ne0\) and the product equation in \(H\) has
degree \(D\) with nonzero leading coefficient.
There are at most \(6D+1\) base stationary points;
each contributes at most \(p^D\) raw.

At higher depth \(q=p^j\), the same bound holds off
\(O_D(p^{D-1})\) exceptional vectors of high slopes
modulo \(p\). Indeed the local multiplicative logarithm
has derivative \(1/z_i\). The Hessian after diagonal
scaling is
\[
  B(z{\bf1}^{\mathsf T}+{\bf1}z^{\mathsf T})
       +HC{\bf1}{\bf1}^{\mathsf T}
       +A\operatorname{diag}(z)
\]
at a critical point, by the stationary equation.
Its determinant as a rational function of \(z\) is not
identically zero: specialize every completed \(z_i=v\).
The leading high-\(v\) transverse eigenvalue is
\(v\ell P\) and the leading longitudinal eigenvalue
is \(v\ell P(D+1)^2\), nonzero since \(p>D+1\).
After clearing bounded-degree denominators the
Schwartz–Zippel bound gives \(O_D(p^{D-1})\)
singular base points, and each gives only one
exceptional slope vector. In the complement, the
rank-\(D\) p-adic stationary phase is as in the signed
kernel note. This is not a uniform estimate on exceptional
high-slope Fourier coefficients.

## Physical limits that remain

Multiplicative convolution of a fixed positive Cartesian
pair of actual factor stocks multiplies its character
coefficients exactly. Such an enlargement can be made
without inventing roots: the first smooth prime-factor
prefix crossing \(X^\alpha\) is in
\([X^\alpha,yX^\alpha]\), and its complement has the
matching height; divisor counts cover multiplicity.
With phase coupled to actual real product \(HP\) the
factor weights need no longer separate. Even absent
this coupling, probability stock \(\mu\) supported on
at most \(N\) actual roots has
\(\|\widehat\mu\|_1\ge\max(1,\varphi(q)/N)\) by inversion.
Thus using only separate Fourier \(\ell^1\) bounds
and the displayed completed kernel does not give a
better optimal absolute budget than \(N^{4-D/2}\).
For \(D\le3\) this is above the target scale
\(N^{9/4+o(1)}\). Completing all four coordinates can
have a favorable formal scale, but only with an
independent matching residue and real-angle transfer.

There is a literal obstruction to factorability alone.
At \(q=19^2,\ k=\ell=1,\ t=0\), take the actual positive
Cartesian stock
\(2^{10000}\{10000+361j:0\le j\le3\}\{20000,20361\}\).
All eight products are distinct, even, unit modulo 19,
and in \((X/2,X]\) for \(X\) its maximum. They are
\(y=(\log X)^{3/2}\)-smooth because all prime factors
are at most 20361. All products are the same class
modulo \(q\). Every fixed second factor gives a
four-distinct physical equality by indices \(0+3=1+2\).
Their modular carrier is 1, even after an exact true
real-window read. Independently completing the factors
into uniform units instead recovers the pure complete
kernel, which is zero. This is a finite check against
unjustified completion, not against transfer using the
whole genuine smooth palette and extra analytic structure.

[Exact branch replay](https://github.com/Su-long-ai/math/actions/runs/49635335631/job/152867315655) passed five direct cyclotomic comparisons, mixed multiplicative slopes and the eight-root equality stock.
