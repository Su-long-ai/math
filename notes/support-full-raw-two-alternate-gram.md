# Whole-raw joint Gram for both literal alternate additive words

**Unrestricted scalar theorem OPEN.** On the actual old crossed exact score/prime box this improves the [previous two-alternate bound](https://github.com/Su-long-ai/math/blob/5b902bff8f055e81e56893b732028465c33441eb/notes/support-native-two-alternate-additives.md) from \(p^{7/4}\) to \(p^{3/2}\), including the opposite-frequency resonance. It extends the [one-alternate whole-raw proof](https://github.com/Su-long-ai/math/blob/fd9353da1f56376ac39fb269b38b005b8df93d61/notes/support-full-alternate-raw-gram-square-root.md); §4 below states the genuine limitation on transferring a lower bound.

## 1. Same chart and claim

Write \(f(z)=z^3+\kappa z\), \(a,b=a-C\), with \(abC\ne0\bmod p\), and let both shores be the complete product \(C_a\times C_b\), \(C_a:f(x)-f(y)=a\). On its actual live chart the source \(E=(x,y;X,Y)\), target \(F=(u,v;U,V)\), \(d_1=x-X,d_2=y-Y\), \(S_E=f(x)-f(X)\), \(T_F=f(U)-f(u)\) give
\[
\begin{split}
 H'_E&=(S_E+T_F)\left[(x-u)/(U-u+d_1)+(y-v)/(V-v+d_2)-1\right],\\
 H''_E&=(S_E-T_F-C)\left[(x+v)/(d_1+v-V)+(y+u)/(d_2+u-U)-1\right].
\end{split}
\]
Use the same literal old Jacobi companion \(\chi(1-AB)\), \(A=(X-Y)/(x-y), B=(U-V)/(u-v)\), after the crossed-unary gauges proved in the one-alternate note. For every \((\alpha,\beta)\ne(0,0)\) the counting-measure operator of
\[
 e_p(\alpha H'_E+\beta H''_E)\,\chi(1-AB)
\]
has norm \(O(p^{3/2})\), arbitrary \(\chi\), independently of the good characteristic and the score. As before, complete the ungauged target first, keeping finite holes only where the active denominators or this Kummer expression are undefined, or at optional bounded singular raw chord sites. The original unilateral guards and all crossed-unary phases can be applied to the complete operator; no pair-dependent extra mask is justified. Finite small primes can be paid with a fixed constant.

For the Gram write \(\Delta\) for subtraction of the second source, \(\Phi=\alpha\Delta H'+\beta\Delta H''\), and \(\Theta=(1-AB)/(1-A_*B)\). Cases with one inactive alternate are the previous whole-raw result (the second also follows by swapping/negating the first target chord, and replacing the active score accordingly; alternatively the proof below sets one coefficient to zero). A finite set of source projective ratios, or any fixed nonzero bounded-degree condition on the source surface, has \(O(p)\) states. Such rows, and similarly bounded singular target chord sites, cost \(O(p^{3/2})\) by Frobenius. A bounded-degree proper exceptional relation between two sources has \(O(p)\) mates per row after first excluding \(O(p)\) source states (dimension of fibres). Below we verify that all required generic conditions are genuinely proper for each allowed fixed data and frequency.

## 2. Ordinary infinity charts

Take the same normalized chord compactification. At an infinity branch \(v=\lambda u+O(u^{-1})\), \(V=\mu U+O(U^{-1})\), \(\lambda^3=\mu^3=1\); at a branch with multiplier 1 the raw gap is of order \(-2\), with leading \(a/3\) or \(b/3\) in \(1/u\) or \(1/U\). Blow up paired infinity corners with \(\tau=1/u,\ k=U/u\). Away from \(k=1,\eta=\lambda/\mu\), and from the one resonant configuration in §3, the pole is order two with leading function
\[
\begin{split}
F_2(k)=(k^3-1)\big[&
(\alpha\Delta x+\beta\Delta y)/(k-1)+(\alpha\Delta d_1+\beta\Delta d_2)/(k-1)^2\\
&+(\alpha\Delta y+\beta\Delta x)/(\mu k-\lambda)
+\lambda(\alpha\Delta d_2+\beta\Delta d_1)/(\mu k-\lambda)^2\big].
\end{split} \tag{1}
\]
This is the coefficient obtained by expanding the source-relative reciprocal brackets to first order; source scores enter only at lower order. At single infinity on \(u\) (resp. \(U\)) the leading coefficient is \(F_2(0)\) (resp. leading coefficient of \(k^2\) at infinity). These are nonzero linear functions of raw differences except respectively \((\lambda,\beta/\alpha)=(1,-1)\) or \((\mu,\beta/\alpha)=(1,-1)\), handled below. At the transverse first-exceptional corners the denominators, after factoring off \(u\) or \(U\), are units. Thus the leading local monomials are \(k^{-2}\sigma^{-2}\) at \(k=0,\sigma=1/U\), and \(h^{-2}\tau^{-2}\) at \(h=1/k=0\), times a unit, with resonant reductions below.

At \(k=1\) blow up with \(s=U-u\). The order-three coefficient is
\[
-3s\left\{
\alpha\left[\Delta(s+d_1)^{-1}+{\bf1}_{\lambda=\mu}\Delta(s+d_2/\lambda)^{-1}\right]
+\beta\left[\Delta(d_2-s)^{-1}+{\bf1}_{\lambda=\mu}\Delta(d_1/\lambda-s)^{-1}\right]
\right\}. \tag{2}
\]
If \(\eta\ne1\), blow up there with \(s=\mu U-\lambda u\), giving \(-3s[\alpha\Delta(s+d_2)^{-1}+\beta\Delta(d_1-s)^{-1}]\). The factor \(-3\) is the same since \(\eta^2\lambda/\mu=1\). The denominator sites are distinct across active poles generically. At one of these poles the actual denominator is a transverse local parameter (its leading derivative in \(s\) is a unit) and the phase is a monomial with a unit. Elsewhere the zeros are generically simple. One verification is to treat the four shifts \(d_1,d_2,d_{1*},d_{2*}\) as independent, possible since the difference map of two nonlinear plane cubics to the two raw gaps is dominant. A generically repeated root at \(s\ne0,\infty\) would give zero of *all* parameter derivatives (use the separable bounded-degree root extension). A term using a shift in only one pole has nowhere-zero derivative there. When a shift occurs twice, its derivative is a nonzero combination of two reciprocal squares with distinct poles as functions of that shift divided by \(s\); the two pole sites are distinct because \(\lambda\ne-1\). Simultaneous vanishing for two independent shifts would force their ratio algebraic over the coefficient field. At 0 and infinity the next coefficients from (2) are visibly nonzero as functions of the independent shifts unless \(\lambda=\mu=1,\ \beta=-\alpha\). Thus at the first/second-exceptional crossing \(l=k-1,\ r=\tau/l\) (or \(k-\eta\)), the exact local phase is \(l^{-3}r^{-2}\) times a unit in the nonresonant cases, by the same denominator factorization as for one alternate.

For (1), the full four raw differences are also dominant, by the independent difference maps on the two chord curves. If \(\alpha^2\ne\beta^2\), the linear coefficients at the two poles allow independent forms; the resulting numerator pencil after removing the remaining fixed cube-root zero has no base point off the centers, and generic zeros are simple. For \(\alpha=\pm\beta\ne0\) and coincident centers \(\lambda=\mu\), (1) is \((k^2+k+1)(L+D/(k-1))\) with independent \(L,D\) unless fully resonant. For distinct centers put \(e=\beta/\alpha=\pm1\). The two remaining pencil polynomials are
\[
(k-1)(k-\eta)\big[(k-\eta)+(e/\mu)(k-1)\big],\qquad
(k-\eta)^2+(e\lambda/\mu^2)(k-1)^2
\]
with respective independent coefficients \(L,D\). Apart from the cube-root site previously removed, their only possible common sites are 0 when \((\lambda,e)=(1,-1)\) and infinity when \((\mu,e)=(1,-1)\). They are simple base sites there, as seen from the first polynomial (homogenized to degree three). The nonconstant reduced pencil is separable in sufficiently large characteristic, so the other roots are generically simple and avoid the fixed cube-root site.

Mellin bookkeeping is unchanged. On the first exceptional, \(B=(1-\mu)k/(1-\lambda)\) when both multipliers are primitive, \(B=(b/a)k^{-2}\) when both are 1, and \(B=0,\infty\) in the mixed cases. At each derived exceptional the limiting finite \(B\) is the value at its center. Remove the finitely many source ratios whose reciprocal corresponds to those centers or the fixed cube-root zeros, as well as source pairs with \(A=A_*\). All remaining Mellin sites are transverse, and avoid zeros of (1) generically: for fixed applicable \(k\), its nontrivial linear source evaluation is nonconstant on \(C_a\times C_b\). The condition for the other source's Mellin site follows by swapping the pair in this proper-relation argument. Near first-exceptional corners and single infinity, \(B\) goes to 0 or infinity and the Kummer quotient is a unit. Finite optional punctures in the other chord meet single infinity transversally.

## 3. Opposite frequencies, including a third blowup

Rescale to \((\alpha,\beta)=(1,-1)\). At a single trivial infinity on \(u\) with \(U,V\) finite, the surviving order-one coefficient is
\[
2\Delta(Xd_1+Yd_2)-(U-V)\Delta(d_1-d_2-X+Y).
\]
At a trivial infinity on \(U\) with \(u,v\) finite it is
\[
(u-v)\Delta(x+d_1-y-d_2)-2\Delta(xd_1+yd_2).
\]
Both have simple zero sites generically because the finite raw gap map has a bounded branch set. Both avoid any optional finite puncture sites generically. For example the quadratic function \(xd_1+yd_2=x^2+y^2-xX-yY\) cannot belong modulo constants to the span of raw linear functions: vary both factors independently and use that each chord curve spans its plane, so its nonzero bilinear part does not vanish. The other expression follows by swapping factors. This also ensures neither leading function disappears generically.

In a mixed corner with \(\lambda=1,\mu\ne1,\ k=0\), the regular function \(\tau^2\Phi\), in coordinates \(k,\sigma=1/U\), vanishes identically at \(k=0\): this follows from the order drop on the single-infinity branch for finite \(U,V\), then by regularity. By the simple zero of (1) at 0, its quotient by \(k\) is a unit. Thus the exact local monomial is \(k^{-1}\sigma^{-2}\); the mirror statement holds at infinity. This argument does not assume an order of approach to the two boundaries.

At \(\lambda=\mu=1\) the whole first coefficient vanishes identically. The next coefficient is
\[
\Phi=\tau^{-1}F_1(k)+O(1),\qquad
F_1=-2(k^3-1)\left[
\Delta(xd_1+yd_2)/(k-1)^2+\Delta(d_1^2+d_2^2)/(k-1)^3\right]. \tag{3}
\]
The two features are linearly independent modulo constants on the true source surface. Canceling their mixed term leaves a multiple of the difference of the two squared Euclidean raw norms, nonconstant because an irreducible plane cubic is not in a quadric. The moving zero of (3) is therefore simple and avoids the fixed zeros, centers and all Mellin sites generically, by the same fixed-\(k\) argument. In each paired end corner \(\tau^2\Phi=k\sigma\) times a unit: dividing by each coordinate is justified by the previous single-infinity drop and the identical order-two cancellation along the first exceptional. The respective residual coefficient of (3) there is generically nonzero.

At the sole second exceptional \(s=U-u\), (2) becomes
\[
 -6s^2\Delta\big[(s^2-d_1^2)^{-1}+(s^2-d_2^2)^{-1}\big]. \tag{4}
\]
Its nonzero finite zeros are simple by the same private derivative argument, now applied after removing \(s^2\). Its four active signed pole sites for either source are transverse, all mutually distinct generically. At \(s=\infty\) it has a double zero, while (3) has a double pole at \(k=1\). The first/second exceptional crossing is exactly \(l^{-3}r^{-1}\) times a unit. Indeed in coordinates \(l,r\), multiply by \(l^3r^2\) using the normalized denominators; the resulting regular function is zero on \(r=0\) by cancellation of (1), and its \(r\)-coefficient is a unit at \(l=r=0\) by the leading \(s^{-2}\) in (4).

At \(s=0\) make the new third blowup with \(z=s/\tau\). The actual leading coefficient of order one is
\[
Q(z)=6z^2\Delta(d_1^{-2}+d_2^{-2})
+6z\Delta(x/d_1+y/d_2)
+\Delta[(C-2S_E)(d_1^{-1}+d_2^{-1})]. \tag{5}
\]
The term \(-1\) in the linear coefficient for either single source cancels in \(\Delta\). Derive this by substituting \(U=u+z/u,\ f(U)-f(u)=3zu+O(u^{-1})\) and using \(v-u,V-U=O(u^{-2})\): the latter errors in the brackets are \(O(u^{-1})\), hence cannot change the order-one coefficient of the product. \(Q\) has simple roots generically. To check its discriminant is not identically zero on the true source pair, approach the divisor \(d_{1*}=0\) at a smooth generic point, where \(S_*=0,\ d_{2*}\ne0\) (because \(C\ne0\)); \(d_{1*}\) is a local parameter at its generic point. The discriminant has nonzero order-three term \(-24C/(d_{1*})^3\), while the square of the linear coefficient has order at most two. The quadratic leading coefficient is generically nonzero as well. Mellin misses the center and third exceptional since its limiting \(B=b/a\) has already been excluded for each source ratio.

At the second/third exceptional crossing use \(\tau=sr\). The exact local monomial is \(s^{-1}r^{-3}\) times a unit: the order-three coefficient (4) is divisible by \(s^2\), and the order-two coefficient vanishes at \(s=0\) because when \(U=u\) exactly the unreduced phase has at most order one. All active denominators are units near this center before the substitution. These divisibilities give exactly \(s^2\) after multiplying by \(\tau^3\), with nonzero coefficient at \(s=r=0\) from (4). This checks the corner without treating the double zero as a simple one.

## 4. Complete Gram and exact scope

All infinity charts now have the monomial-pole or simple-zero normal forms in §3 of the one-alternate note. Kummer or finite puncture divisors at monomial charts are transverse, and do not cross the simple zeros. Apply the same étale translation proof to the sheaf extended **by zero across finite holes** before comparing with its proper extension: clean infinity gives only middle compact cohomology by Artin affine vanishing and comparison. Uniform bounded-rank/bounded-degree Betti control and weights give \(O(p)\) for the two-dimensional complete Gram entry on good source pairs, even for characters of growing order (no full Kummer cover degree counted). The generic conditions above have bounded algebraic complexity in the exact coefficients even across characteristic; degree, separability and nonvanishing arguments were made for each sufficiently large characteristic and allowed frequency/score. Hence there are \(O(p)\) exceptional source rows and \(O(p)\) exceptional mates per remaining row. Bad Gram entries cost \(O(p^2)\); Schur gives \(O(p^3)\) for the Gram and \(O(p^{3/2})\) for the matrix, restoring first the Frobenius-budget rows/columns and then imposing unary cuts. The companion script checks the jets (1), (3), both single-trivial charts and (5) in exact symbolic arithmetic.

For a genuine CRT product this replaces \(p^{-1/4}\) by \(p^{-1/2}\) at each **whole-raw** active factor relative to trivial size \(p^2\); it does not replace the curve-restricted estimate by projecting a surface matrix. In particular the [true-head-conditioned phase variance](https://github.com/Su-long-ai/math/blob/5b902bff8f055e81e56893b732028465c33441eb/notes/support-true-head-conditioned-phase-variance-scale.md) allows a source phase depending on the target head. That is not a crossed-unary weight in this operator (even though it is a legal gauge on each individually frozen head). One cannot insert that adapted lower unchanged in this global norm. No positive excess beyond a legitimate fifth-scale conditional null is asserted.
