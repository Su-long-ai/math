# A single moving simple fold of the literal alternate/scalar cover

This supplies a geometric transposition for the true two-observable map on the **complete old diffuse native surface**, not an independent phase or a change of old prime. It treats both pure cubes and every fixed nonpure normalized cubic. The passage from this geometry to a Fourier lower requires the separate two-axis primitive witness, and no bound for the unrestricted eighth moment is claimed here.

Use the old physical crossed source \(E=(x,y;X,Y)\) and target \(F=(u,v;U,V)\). Put \(j=x-y,r=X-Y,k=u-v,s=U-V,\ d_1=x-X,d_2=y-Y\), and let the old source scores be \(a=f(x)-f(y), b=f(X)-f(Y)\), with \(C=a-b\ne0\). The complete native target is the product \(E_a\times E_b\) of the two old smooth chord cubics. On its literal live chart the observables are
\[
 H'=(L_E-f(u)+f(U))
     \left(\frac{x-u}{U-u+d_1}+\frac{y-v}{V-v+d_2}-1\right),
 \qquad
 \mathcal A=C(j-r)ks(k-s)(jk-rs),\quad L_E=f(x)-f(X).
\]
The displayed \(H'\) is the compatible orientation of the [old mixed operator](https://github.com/Su-long-ai/math/blob/2d3c8940ea5f940730957b01844f7e974ccd57f6/notes/support-native-hks-alternate-mixed-gram.md). The other permissible orientation is obtained by replacing both genuine lower chords by their negated reversals, preserving their exact scores and gaps. We treat source \(E\) as a parameter; an invertible change of its signed coordinates gives the analogous open for that orientation. Divide the scalar coordinate by the **known nonzero source factor** \(C(j-r)\) for this geometric calculation only; write \(c=\mathcal A/[C(j-r)]\). Scaling by it does not move either axis or turn a simple fold into a horizontal/vertical one.

## 1. Actual generic scalar slice and a finite norm

Write \(z=s/k\) and \(m=u+v,n=U+V,M_1=km,M_2=kn\). The complete target in a fixed scalar fibre, on \(z(z-1)(j-rz)\ne0\), has the exact monic equations
\[
 k^4=\frac{c}{z(1-z)(j-rz)},\qquad
 M_1^2=\frac{4ak-k^4-4\kappa k^2}{3},\qquad
 M_2^2=\frac{4bk/z-z^2k^4-4\kappa k^2}{3}.                    \tag{1}
\]
The quartic extension in \(k\) is geometrically integral, by the simple pole at \(z=0\). For generic \(c\) the two quadratic extensions are independent: at a simple nonzero root \(k_0\) of \(4a-k^3-4\kappa k\), the old scalar equation has three distinct \(s\) solutions for generic \(c\), avoiding the other discriminant's zeros and the origin. Along one such point the first discriminant has a simple zero and the second is a unit. The implicit map to \(k\) is unramified there, because the degree-three polynomial in \(s\) is separable with nonzero derivative at these generic values. Interchange \(k,s\) for the other independence. Smooth old \(E_a,E_b\) with nonzero scores ensure the indicated roots are simple. Thus the generic scalar fibre is a genuine irreducible physical target curve.

For the fibre \(H'=h\), multiply the two literal additive denominators by \(2k\) to obtain
\[
 D_1=2kd_1+M_2-M_1+(z-1)k^2,\qquad
 D_2=2kd_2+M_2-M_1-(z-1)k^2.
\]
The bracket numerator after multiplication by \(D_1D_2\) is
\[
 Z=(2kx-M_1-k^2)D_2+(2ky-M_1+k^2)D_1-D_1D_2.
\]
Also \(6k^2(L_E-f(u)+f(U))\) equals
\[
 S=6k^2(L_E-C/2)
    -(a+2k^3+2\kappa k)M_1+(b/z+2z^2 k^3+2\kappa k)M_2.
\]
Thus the exact cleared equation is \(P=SZ-6k^2hD_1D_2=0\). Reduce it in the free basis \(1,M_1,M_2,M_1M_2\) over the quartic \(k\) algebra of (1). Its two quadratic norms and then its quartic norm give a rational function of \(z\). At ordinary \(z\) the multiplicity of a zero of its numerator counts local zeros **with** multiplicity over the geometric normalized curve. This follows by viewing a norm as the determinant of multiplication in the monic algebra, or, after normalization, by the exact norm valuation formula on each local branch; no factorization at rational points alone is being used.

## 2. Two exact finite certificates

In both cases the characteristic is 43 and \(E=(5,2;9,1)\). The rows below need not be all-private: they are witnesses for the complete geometric map, not positive original octuples. Their actual two additive denominators are units, and omitting aliases from the original target stock only removes possible hits from this complete map.

| \(\kappa\) | \(c\) | \(h\) | witness \(F=(u,v;U,V)\) | \(z\) | \(\partial H'/\partial c\) at fixed \(z\) |
|---|---:|---:|---|---:|---:|
| 0 | 14 | 18 | \((3,5;1,13)\) | 6 | 13 |
| 1 | 36 | 19 | \((4,32;9,1)\) | 12 | 10 |

In each row the actual \(\partial H'/\partial z\) at fixed \(c\) is zero. The midpoint and gap units in (1) make \(z\) an unramified local parameter there. The norm numerator has degree 90, its gcd with its derivative is exactly \(z-z_0\), and it is coprime to the projected norms of \(D_1D_2\). In particular it has just one double root, which the displayed genuine critical point already uses in full; every other affine preimage is simple, including nonrational preimages. [The executable SymPy finite certificate](https://github.com/Su-long-ai/math/blob/89f95c5707918507702b61592426aa5476cc4568/experiments/check_native_alternate_moving_transposition.py) gives the algebraic norm and directly checks the first derivatives, units, gcds, and boundary constants.

There are no additional finite \(h\)-preimages at the excluded \(z\)'s for either witness:

* At \(z=0\) or \(z=\infty\), one target chord grows strictly faster than the other, by (1): the gap with a fractional zero has midpoint with larger pole than the gap with a fractional pole. The bracket tends to \(-1\) or \(1\) and the faster cubic score has a genuine pole.
* At \(z=j/r\), both chords grow with balanced orders and their infinity slopes \(\omega=v/u,\eta=V/U\) are the nontrivial cube roots (the gaps blow up). The ratio \(\rho=U/u=z(1-\omega)/(1-\eta)\) has \(\rho^6\ne1\), since the source \(j/r\) does. Thus the cubic-score factor has a pole and the limiting bracket
\((\omega-\eta\rho^2)/[(\rho-1)(\eta\rho-\omega)]\) is a unit.
* At \(z=1\), \(s-k=O(k^{-3})\). If the two slopes are the same \(\omega\), the expansion \(u=\alpha k+\beta/k+\gamma/k^2+\cdots\) with \(\alpha=1/(1-\omega)\) gives \(\gamma=a/(6\alpha-3)\), and the lower expansion has \(b\) in place of \(a\). Hence \(f(u)-f(U)\to C/(1-\omega^2)\). The bracket has a first-order pole from the coefficient \(1/d_1+\omega/d_2\). Both it and \(L_E-C/(1-\omega^2)\) are nonzero in the two certificates. If the slopes are opposite primitive roots, \(\rho=-\omega\). The common limiting bracket vanishes, but the source-dependent order \(u^{-1}\) coefficient is
\[
 \frac{\rho x-X}{(\rho-1)^2}+
 \frac{\eta\rho y-\omega Y}{(\eta\rho-\omega)^2}.
\]
The target-only correction starts at order \(u^{-2}\), since there are no constant terms in either root's expansion and \(s-k=O(k^{-3})\). The two displayed coefficients are 28 and 14 in \(\mathbb F_{43}\), so \(H'\) again has a pole.

There is also an explicit degree-stability check for the norm, ruling out degree loss in the finite certificate. On the open boundary conditions above, the cleared expression is \(P=6k^2D_1D_2(H'-h)\) with the *scaled* \(D_1,D_2\). Its orders at \(z=0,j/r,\infty\) are respectively \(-23/8,-9/4,9/8\) in the corresponding boundary uniformizer \(z,z-j/r,1/z\), on all 16 branches counted with their ramification. At \(z=0\), for example, \(k^2\sim z^{-1/2}\), \(D_1D_2\sim z^{-5/4}\), and \(H'\sim z^{-9/8}\); at infinity these are \(z^{-3/2},z^{-3/4},z^{9/8}\). At \(z=j/r\) one has \(P\sim k^9\). At \(z=1\) eight equal-slope branches have \(P\sim k^5\), and eight opposite-slope branches have \(P\sim k^8\). The norm therefore has exact pole orders \(46,36,26\) at \(0,j/r,1\), respectively, and a zero of order 18 at infinity. Its numerator degree is exactly 90 on this same open, as in both computations. This rules out extra generic preimages escaping to a chart boundary at the certified fold.

Consequently (1) has at the specified actual image value exactly one simple fold, not a product of several disjoint transpositions. The nonzero derivative with respect to \(c\) makes its local branch neither horizontal nor vertical.

## 3. Generic consequence and the scope of specialization

The checks just made are open along the finite fold incidence: the monic coordinate equations make \(k,M_1,M_2\) étale at the witness, the unique double root gives \(\partial_z^2 H'\ne0\) since the characteristic is not two, the other roots and projected denominators are separated, and the boundary leading units stay nonzero. Equivalently, impose the actual critical equation and retain the nonzero minors, the squared-factor-free quotient of the numerator after wiping its double zero, and the finite boundary guards. The implicit Jacobian for the critical equation in \(z\) is a unit. Hensel lifts the witness to characteristic zero, and the critical-locus projection to the source and \(c\)-parameters is étale on an open containing this witness. Its image contains a nonempty open. A simple critical point of \(H'\) in that open has the tame local model \(H'-h(c)=w^2\) up to a unit; its branch has exactly one two-cycle in generic inertia, since all other preimages at the certificate are unramified. The nonzero \(c\)-derivative persists, so the branch moves in both axes, not just in the scalar parameter.

For fixed \(\kappa=0\) and \(\kappa=1\), this gives a nonzero bounded-degree source guard: choose a nonzero coefficient in \(c\) of a principal open in the above image, along with the usual old smoothness/unit guards. It spreads to all sufficiently large characteristics after excluding finitely many constant obstruction primes (or directly by the same bounded norm/discriminant certificates). Any fixed nonzero \(\kappa\) is reduced to 1 over the geometric field by scaling raw roots by a square root of \(\kappa\); the cubic and the scalar coordinates merely get nonzero scalar factors. One may take the norm of the resulting source guard to define a rational polynomial guard. Thus for generic eligible source \(E\) in every such characteristic the true geometric cover has a single-transposition inertia component moving in **both** directions.

The guard can be imposed before pairing in the complete raw diffuse alternative. A nonzero bounded-degree polynomial in the four source slots can vanish identically on only finitely many whole irreducible exact score threefolds \(V_C\). For the other \(C\), a nonzero polynomial-height remainder (reduce by the monic score equation) has only boundedly many exceptional prime divisors in a bank. At remaining primes the source bad set on \(V_C\) has \(O_D(p^2)\) raw states; raw atoms already have the \(p^{-3}\) scale. This is an actual unilateral cut at the same native prime, not a transfer of a desired signed statistic between populations. The theorem supplies the single moving transposition, not a bound on Fourier mass beyond its natural scale.
