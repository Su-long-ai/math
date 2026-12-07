# A common-origin pole for the original relative mixed label and a shallow fourth moment

**Unrestricted cubic scalar theorem OPEN.** On the same ordinary \(p\)-score product and unreversed \((H',I)\) as [the uniform absolute fibre theorem](https://github.com/Su-long-ai/math/blob/1642bdb0d716a0694c4c12a43508aaf6ee38e299/checkpoints/original-literal-mixed-uniform-two-way-fibres.md), a fixed true target ray now has bounded fibres for the **difference of two source additive phases**, including if the two initial sources are radial modulo \(p\). The method uses the origin of the target gap ray, not the independent support-branch Laurent analysis at infinity. It gives the literal shallow joint fourth moment without a separate radial-pair count.

Use the actual fixed-level notation and preserve the old \(p\mid t\) mark. Write \(a,d=a-C\) for the two common score residues, \(j,r,A,B\) for the source gaps and midpoints, and \(k,s,m,n\) for the target gaps and midpoints. The midpoint form of the unmodified reciprocal bracket is
\[
  R_E=\frac{D_E L_E-\rho_E\sigma_E/4}{D_E^2-\rho_E^2/4},\quad
  D_E=A-B-m+n,\quad L_E=A+B-m-n,\quad
  \rho_E=j-r-k+s,\quad\sigma_E=j+r-k-s .
\]
Thus \(H'_E=(c_E+c_F)R_E\), with
\[
    c_F=n^3+(3s^2/4+\kappa)n-m^3-(3k^2/4+\kappa)m.
\]
Here \(c_E\) is the source-only summand of the original \(C'\). It is not a gauge on the full rational word.

## 1. Two genuine unary flags

At a fixed true target ray \(k=\lambda s\), \(\lambda\ne0\), put
\[
 M(s)=\frac{4a-\lambda^3s^3-4\kappa\lambda s}{12\lambda s},\qquad
 N(s)=\frac{4d-s^3-4\kappa s}{12s};
 \qquad m^2=M(s),\ n^2=N(s).
\]
Use \(ad\ne0\) and the ordinary score-discriminant flags (the two numerator cubics are separable). Impose, on each actual row before using it on either shore,
\[
           \lambda^3\ne a/d,\qquad
           \lambda^3\ne(a/d)^3 \quad (k/s=\lambda).
 \tag{1}
\]
These are genuine unary conditions \(k^3d-s^3a\ne0\) and \(k^3d^3-s^3a^3\ne0\) using the actual directed scores. Their exact-zero cases have total original paired weight \(Ln^5\): each is a fixed nonzero polynomial in four actual roots over characteristic zero, with \(O(n^3)\) zero rows on the Cartesian input alphabet and at most \(Ln^2\) opposite rows at each true \(C\). E.g. \(a=k(3m^2+k^2/4+\kappa), d=s(3n^2+s^2/4+\kappa)\) show the polynomials are nonzero directly; in the second one exact equality of cubes would give \(kd=sa\). The same reasoning applies to the unary discriminants. Any nonzero value of any of these fixed-height polynomials can exclude its actual row at only \(O(1)\) primes in the superlinear bank. They can therefore be included in the **early unary prime-average culls**, on the same stock, with no new power loss, before choosing the common prime and before tests or separate source/target copying. This does not assert that these signs survive an arbitrary previously fixed winning prime without checking.

The first condition in (1) guarantees the two separable cubics have different root sets: proportionality forces their constant-to-cubic coefficient ratio to give \(a/d=\lambda^3\). Each quadratic cover has an odd pole at \(s=0\), and their ratio is nonsquare by a private simple finite root. Their joint cover is geometrically integral, finite over the \(s\)-line on the open domain \(s\ne0\). At \(s=0\) the normalization carries both choices \(m/n\sim\pm\sqrt{a/(\lambda d)}\) on this **same** curve (the ratio is the square root of a local unit). This is precisely where a proportional-cover assumption would make the proof fail.

## 2. Relative difference has a pole without using nonradiality of the sources

Use a uniformizer \(u=\sqrt s\) at either of the two places over zero. Write \(m=\mu/u+O(u)\), \(n=\nu/u+O(u)\), with \(\mu^2=a/(3\lambda)\), \(\nu^2=d/3\), and either sign of \(\mu/\nu\). The second condition in (1) gives \(\mu^3\ne\nu^3\) on both places; in particular \(\mu\ne\nu\) and \(c_F=(\nu^3-\mu^3)u^{-3}+O(u^{-1})\). The bracket \(R_E\) is bounded at both places. Write \(\Delta\) for the difference of the two fixed sources. Since \(\rho,\sigma\) are bounded,
\[
 \Delta R=\frac{2(\nu\Delta A-\mu\Delta B)}{(\nu-\mu)^2}u+O(u^2).
\]
This follows by expanding \(L_E/D_E\); the remaining terms of the bracket start at order \(u^2\). If the two midpoint pairs differ, one of the two places has a nonzero coefficient, so the relative literal \(H'\)-difference has a pole.

If \(A=A'\) and \(B=B'\), the expression \(L_E/D_E\) cancels *exactly* in the relative bracket. Expand
\[
 R_E=L_E/D_E+(L_E\rho_E^2-\rho_E\sigma_E D_E)/(4D_E^3)+O(u^4);
\]
comparison of the \(u^2\) coefficient gives a nonzero common factor times
\[
                  -\nu\Delta[j(j-r)]+\mu\Delta[r(j-r)] .
\]
The two bracketed differences cannot both vanish for distinct raw sources with \(j-r\ne0\). Otherwise \((j-r)(j,r)=(j'-r')(j',r')\) forces the two gap vectors equal or negatives. Equal gaps and equal midpoints give the same rows; negative gaps and the same midpoints negate the original nonzero directed scores \(a,d\), impossible at \(p>3\). Thus one of the two places again gives a nonzero coefficient of \(u^2\), and a pole from \(c_F\Delta R\). No first-source direction inequality was used, and the bounded source terms \(c_E R_E-c_{E'}R_{E'}\) cannot cancel these poles.

For any prescribed difference value, clearing the two genuine denominators in the relative \(H'\)-equation gives degree at most seven in \((s,m,n)\). The two midpoint equations have degree three, so at most \(3\cdot3\cdot7=63\) points occur on the true domain, by affine Bézout. Poles proved nonconstancy on the irreducible open component; excluded poles or boundary artefacts do not add to the isolated-point count. Global signed-residue injectivity on the actual native roster ensures finite raw state counts are physical row counts and distinct physical sources are distinct raw states. This does not imply that the actual quartic set never contains repeated \emph{direction} residues.

## 3. Genuine shallow four-walk budget, and the useful deep relative normalization

In a closed four-walk \(E,E';F,F'\) the two multiplicative products for \(I\) are equal modulo \(p\) precisely when the determinant-difference of the two gap pairs vanishes. Its unary factors cancel and the elementary rank-two determinant identity gives
\[
                         (j r'-r j')(k s'-s k')=0 .
\]
Thus one shore is radial at this original prime. If the targets are radial, fix the actual \(E,E',F\): \(F\) already supplies its true ray \(k/s\), and additive Haar prescribes the one relative \(H'\) value for \(F'\). Section 2 gives at most 63 completions. If the sources are radial, swap the shores. The literal \(H'\) changes sign: \(C'\) is antisymmetric and the reciprocal bracket symmetric under the physical exchange. The same row flags were imposed on both shores, and the determinant curl is symmetric modulo its cancelling unary pieces. Repeated vertices cost \(O(m^3)\) trivially. Therefore actual joint Haar on \(e_p(\alpha H')\chi_b(I)\) has fourth Schatten trace \(O(m^3)\) on an \(m\)-cardinality physical box, also with arbitrary fixed bounded edge masks/weights. The corresponding dyadic separated-gauge size is \(LW/R^{1/4}\) in \(L^4\), since \(m\ll LR\) and \(\sum m\ll NU\) as in the [actual simultaneous stock](https://github.com/Su-long-ai/math/blob/b1543e186c5df147b1c57661ea078a47e5b16686/checkpoints/original-diffuse-secondary-score-atom-and-priced-old-operator.md). This is a genuinely shallow upper; it is not the stronger deep six-walk exponent, nor a sufficient high-moment contradiction.

One may also use these same fibres with **the literal** Mellin ratio at a partially deeper conductor. Write \(z=j/r,\ z'=j'/r'\), \(y=s/k\), and \(U=(j-r)r/[(j'-r')r']\), known at the two sources. Then
\[
                 \frac{I(E,F)}{U I(E',F)}=1+\frac{z-z'}{z'-y}.
\]
For distinct \emph{exact} true \(z,z'\), let \(v=v_p(z-z')\), bounded by physical projective determinant height at the selected superlinear \(p\). With actual \(I\) units, the normalized relative value modulo \(p^{v+1}\) reads \(y\bmod p\) through a nonzero one-variable Möbius observation. This resolves the radial degeneracy for the already deeper **same** original relative receiver, using \(\Delta H'\bmod p\) next. No added labels or false depth on \(t\) are used; exact equal-slope source mates still have the usual \(L\) physical fibre. It does not give a count of every radially congruent pair on the purely shallow stock.

In particular the two-view four-walk projection is real and uniform after the indicated unary bank screens, while a generic four-by-four simple eight-walk need not force either shore radial by a rank-two identity. Its original fully mixed high-moment population remains unpriced.