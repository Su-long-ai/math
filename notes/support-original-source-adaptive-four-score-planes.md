# Source-adaptive affine four-score forecasts with no common dictionary

**The unrestricted cubic eighth moment remains open.** These are uniform integer **fibre** bounds on true source-opposite quartets; the affine directions and intercepts may be reselected after each true source, or after one additional true target head in the stated cases. They do not bound octets not covered by such forecasts. Unlike [the unmarked common-dictionary argument](../checkpoints/original-native-linear-quartet-words-and-growing-sixteen-root-lattice.md#4-an-unconditional-counting-consequence-on-the-original-unmarked-octets), no finite family is needed for the fibre bounds.

## Physical setting and statements

Use a palette \(A\) of \(n\) actual roots of height \(M\), on an injective positive-score monotone tail of the fixed depressed integral cubic \(f(x)=x^3+\kappa x\). The fixed leading-coefficient version follows by clearing fixed denominators in the same arguments. Remove the usual repeated-root degeneracies before applying these statements. A target quartet has four distinct actual roots \(x_i\in A\). Write \(\sigma=(1,-1,-1,1)\), \(X_i=\sigma_i f(x_i)\), and the true level \(C=X_1+X_2+X_3+X_4\). A real affine score forecast on this true level is
\[
 k_1X_1+k_2X_2+k_3X_3+k_4X_4=b,\qquad k_i\in\mathbb R.
\]
For an ordinary score normal \(c_i\), the normalized slope here is \(k_i=c_i/\sigma_i\). The forecast excludes the redundant all-equal slopes. Use \(L=M^{o(1)}\); all coefficient heights used in integer arithmetic below are polynomial in \(M\), independent of the caller's real coefficient sizes.

1. For a pure depressed cubic, the fibre is \(\ll Ln\) for **every** real direction and intercept. This is still true if one true target head is read first, and the real forecast can then be chosen afresh, provided it is not redundant on the remaining three-score plane.
2. For any fixed cubic, a forecast with at most three distinct normalized slopes has fibre \(\ll Ln\). The same bound holds when four distinct slopes contain a three-term arithmetic progression. With one true target head read first, the same price holds for a nonredundant two-slope forecast on the remaining three scores, or when those three distinct slopes form an arithmetic progression.
3. Another genuine nonpure case after that true head is read: a remaining three-score affine line whose two nonconstant coordinate projections satisfy a homogeneous linear relation. This includes a line through the origin. Rational singular and large common-divisor binary branches are also paid below.

Each statement gives \(Ln^5\) original octets by multiplying by at most \(n^4\) true source quartets. Forecasts can be chosen with completely different directions for every source (and every observed target head when allowed). For \(K\) such forecasts reselected at each history, direct union costs \(LKn^5\); the old fixed-dictionary theorem is sometimes stronger for large \(K\). The exclusion of redundant forecasts after the head is essential.

## 1. Uniform two-variable pure cubic divisor bound

For nonzero integers \(a,b,D\) of polynomial height, the number of actual integer pairs \(|x|,|y|\le M\) with \(a x^3+b y^3=D\) is \(L\), uniformly even as \(a,b\) vary. If \(a^2 b\) is not a rational cube, \(\eta=\sqrt[3]{a^2 b}\) generates a cubic field \(K\) with one real place and a complex pair. The element \(u=a x+\eta y\) is an algebraic integer with
\[
 N_{K/\mathbb Q}(u)=a^2D.
\]
Its nonzero principal ideal has fixed norm \(|a^2D|\); there are at most \(\tau(|a^2D|)^3\) ideals of that norm, because each rational prime has at most three prime-ideal factors even when ramified. In each embedding, \(|u|\) is at most a polynomial height \(H=M^{O(1)}\); since its nonzero norm is integral, each is at least \(H^{-2}\). Two generators of the same principal ideal differ by a unit. For each sign of their real embedding, sort their absolute values. A ratio \(\varepsilon>1\) between consecutive such values is the positive real embedding of an algebraic unit, whose other two embedded absolute values equal \(\varepsilon^{-1/2}\). There is an absolute separation of such \(\varepsilon\) from 1: for \(1<\varepsilon\le2\), all conjugates have absolute value at most 2, so the possible monic integer minimal polynomials of degrees at most three lie in a finite coefficient list. Thus per ideal there are \(O(\log H)\) possible generators of either sign in these boxes, independent of the field or its unit generator. The representation \(a x+\eta y\) is injective. No class number, regulator or fixed-field constant is needed.

If \(a^2 b\) is a rational cube, write \(b/a=(s/t)^3\) with coprime nonzero integers \(s,t\) of polynomial height. Then
\[
 (t x+s y)((t x)^2-(t x)(s y)+(s y)^2)=t^3D/a.
\]
When there is an integer solution the right hand side is a nonzero integer. Enumerate its signed divisors as the first factor. The remaining positive definite quadratic on the fixed nontrivial line gives at most two real solutions, still \(L\). This argument does not apply at \(D=0\), when proportional roots can occur on an entire line.

For the fixed depressed cubic, the unit-coefficient binary equations \(f(x)\pm f(y)=D\) with \(D\ne0\) also cost \(L\), by
\[
 f(x)-f(y)=(x-y)(x^2+xy+y^2+\kappa),\qquad f(x)+f(y)=f(x)-f(-y).
\]
At \(D=0\) no such equation is compatible with the distinct physical roots and positive-score injective tail in the equal-absolute-coefficient cases used here. For a fixed raw gap from a nonzero divisor there is only a quadratic for the unknown head.

## 2. After one actual target head: the pure line argument

Fix the true head \(x_j\). The remaining three signed scores satisfy \(\sum_{i\ne j}X_i=C-X_j=:D_0\), and the chosen affine forecast intersects this plane in a line, unless the intersection is empty or the forecast is redundant. With fewer than two actual integral score points the answer is immediate. Otherwise two such points give the entire line, with an actual integer base point and direction of height \(O(M^3)\), regardless of the original real coefficients. Its equations in any two nonconstant projections therefore have integral coefficients and right hand side of polynomial height.

If one direction coordinate is zero, it fixes the corresponding true root. The other two satisfy a true signed unit binary equation on the original level, whose value is nonzero whenever a proper solution exists; the bound is \(L\). There cannot be two zero direction coordinates since the sum of the direction coordinates is zero.

If all three coordinates of the direction are nonzero and the line does not pass through the origin, some coordinate pair must have a nonzero binary intercept. Otherwise the ratios of base point to direction agree on all three coordinates, and the line passes through the origin. For the chosen pair the condition is \(a x^3+b y^3=D\) with all \(a,b,D\ne0\) (absorbing the signs \(\sigma_i\)). Section 1 gives \(L\); the last signed score and actual root are read from \(D_0\). The remaining possibility, the line through the origin, requires \(D_0=0\); by injectivity \(X_j=C\) can hold for at most one actual observed head in each true source. There one may simply choose one of the nonconstant actual roots in \(n\) ways and read all the rest. Summed over the real observed heads the price is \(Ln\). This explicitly handles the zero-intercept exception without applying a false uniform Thue bound at zero.

## 3. Four-score slope partitions for all cubics

Group the normalized slopes that agree as exact real numbers. With two distinct slopes the native sum and forecast determine the total signed score in each group. A \(2|2\) partition therefore costs \(L\). In a \(3|1\) partition the singleton is read, and choosing one root in the triple costs \(n\) before applying the true unit binary divisor bound to the remaining pair. With three distinct slopes the pattern is \(2|1|1\); choose one singleton root, and solve for the second singleton and the score of the double group, again at \(Ln\). These bounds do not rationalize real coefficients because only the exact grouped score totals are read. A pair of equal-slope remaining coordinates after one true head is already covered by the two-slope version of this argument.

If distinct slopes \(k_i,k_m,k_l\) form an arithmetic progression with mean \(k_m\), freeze the fourth true head and eliminate the \(m\)-coordinate. The other two coefficients, \(k_i-k_m\) and \(k_l-k_m\), are opposite, so the equation reads \(X_i-X_l\) exactly. This is a true signed unit binary divisor problem, with the nonzero condition supplied by properness. The last root is then read from the native score level. This costs \(L\) per frozen head even if the AP forecast was chosen only after that very head was observed. Before the head is fixed it costs \(Ln\). Four different normalized slopes with an AP are genuinely outside the repeated-slope case.

## 4. Additional nonpure mixed binary cases

Suppose \(f=x^3+\kappa x\) with fixed nonzero \(\kappa\), and \(a,b\) are nonzero integer coefficients of polynomial height. The homogeneous mixed equation
\[
 a f(x)+b f(y)=0
\]
has \(\ll L\) proper solutions on the tail. Only \(|a|\ne|b|\) needs proof. Write \(x=g u,\ y=g v\) with \(g>0\) and coprime \(u,v\), \(P=a u^3+b v^3,\ Q=a u+b v\). Then \(g^2P=-\kappa Q\). The case \(P=0\) would give \(Q=0\), impossible for nontrivial coprime \(u,v\) when \(|a|\ne|b|\). The two identities
\[
 Q^3-a^2P=b(b^2-a^2)v^3+3abuvQ,\qquad
 Q^3-b^2P=a(a^2-b^2)u^3+3abuvQ
\]
show that \(P\) divides each of \(\kappa b(b^2-a^2)v^3,\ \kappa a(a^2-b^2)u^3\). Coprimality implies \(P\mid \kappa ab(a^2-b^2)\) (check each prime using whichever of \(u,v\) is a unit). This fixed nonzero integer has polynomial height, so enumerate its signed divisors and apply §1 to each **nonzero** \(P\). Then \(g^2\) is read. In §2's affine line setting this pays any nonpure two-coordinate projection through the origin with both directions nonzero, even when the entire three-coordinate line does not pass through the origin.

There is also a paid singular family with nonzero intercept. Assume \(s^2=t^2=-\kappa/3\) with rational real \(s,t\), and take \(D=a f(s)+b f(t)\). Here \(s,t\) are fixed integers when \(\kappa\) is integral; or clear their fixed denominators. Translate \(x=s+X,\ y=t+Y\) and, aside from the single translated zero, write \(X=g u,\ Y=g v\) with coprime \(u,v\). The equation is \(gP=-Q_2\), where \(P=a u^3+b v^3\) and \(Q_2=3as u^2+3bt v^2\). If \(|a|\ne|b|\), the two homogeneous forms have no common projective zero: a shared ratio \(r=u/v\) would obey \(a r^3=-b,\ as r^2=-bt\), hence \(r=s/t=\pm1\), forcing \(|a|=|b|\). Neither axis is a common zero. One can read the divisor explicitly rather than appeal to a varying resultant. Write \(\epsilon=t/s\), \(G=3s\), \(Q_2=G(a u^2+\epsilon b v^2)\). Since \(P\mid Q_2\), it divides \(G(a^3u^6+\epsilon b^3v^6)\) by factoring the sum of cubes as a multiple of \(a u^2+\epsilon b v^2\). Also \(P\mid(a^2u^6-b^2v^6)\). Combining gives \(P\mid G b^2(a+\epsilon b)v^6\), and symmetrically \(P\mid G a^2(b+\epsilon a)u^6\). Coprimality therefore gives \(P\mid G a^2b^2(a+\epsilon b)\). Again §1 prices the nonzero divisors and \(g\) is read; \(P=0\) would force a common zero, excluded. The equal-absolute-coefficient cases were already unit binary fibres. The intercept here is the designated critical value, not an arbitrary nonzero RHS.

Finally for general nonzero \(D\), there is a uniform high-common-divisor branch. Use the original \(g=\gcd(x,y)>0\), so \(g\mid D\). With \(P=a u^3+b v^3\), one has
\[
 |P-D/g^3|\le |\kappa|(|a|+|b|)M/g^3.
\]
If \(g^3\ge c\,|\kappa|(|a|+|b|)M\) for a sufficiently large fixed \(c\), each actual divisor \(g\) allows \(O(1)\) integral \(P\). For \(P\ne0\) use §1. For \(P=0\) a nonzero rational ratio \(u/v\) is fixed by \(-b/a\), giving at most two coprime pairs, and the normalizing signs/linear constraint can be checked directly. This prices only that high-gcd substock. None of these special cases establishes \(L\) for a general smooth mixed nonpure binary cubic with arbitrary nonzero intercept, or \(Ln\) for every four-distinct-slope nonpure forecast.

## 5. Arbitrary nonpure intercepts with a large effective coefficient modulus

There is a further all-height payment which does not require the small-intercept geometry, singularity, or a large common divisor of the unknown roots. In a true binary equation \(a f(x)+b f(y)=D\), divide out \(\gcd(a,b)\): if it does not divide \(D\) there is no actual solution. Thus take \(\gcd(a,b)=1\). Every solution satisfies the monic-up-to-a-unit cubic congruence \(g(y)=b f(y)-D\equiv0\bmod |a|\).

For \(p^k\mid |a|\), set \(e=\lceil k/3\rceil\). At most three classes mod \(p^e\) contain any actual roots mod \(p^k\). Otherwise choose representatives \(y_1,\ldots,y_4\), from four such distinct classes, with \(p^k\mid g(y_i)\). Lagrange interpolation on these four distinct integers gives
\[
 b=\sum_i\frac{g(y_i)}{\prod_{j\ne i}(y_i-y_j)} .
\]
Each term has \(p\)-adic valuation at least \(k-3(e-1)>0\), a contradiction since \(b\) is a unit. This proof includes the primes 2 and 3 and singular polynomials. It gives a guaranteed effective modulus
\[
 R(a)=\prod_{p^k\Vert |a|}p^{\lceil k/3\rceil}\ge\max(\operatorname{rad}(|a|),\,|a|^{1/3}).
\]
There is a stronger optional exponent when the cubic discriminant \(\Delta(g)\ne0\). For \(k>2d\), \(d=v_p(\Delta(g))\), the resultant identity for \(g,g'\) implies \(v_p(g'(y))\le d\) at any genuine root modulo \(p^k\) (the leading \(b\) is a \(p\)-unit). Quantitative Hensel then puts \(y\) within a residue class modulo \(p^{k-d}\) of one of the at most three roots in \(\mathbb Z_p\). Indeed a Newton step has valuation at least \(k-v_p(g')>v_p(g')\), keeps that derivative valuation, and converges to a root in that initial residue class. For each prime use the larger of this available exponent and the interpolation exponent. A prime good for the discriminant therefore contributes its entire power. Call the resulting integer \(R_{\rm eff}\).

Chinese remaindering shows that possible \(y\)'s lie in at most \(3^{\omega(a)}\) classes mod \(R_{\rm eff}\). For each \(y\) the true \(x\) is read by injectivity. This gives the symmetric bound
\[
 L\min\left(1+\frac{M}{R_{\rm eff}(a;\,b,D)},\ 1+\frac{M}{R_{\rm eff}(b;\,a,D)}\right)
\]
when the raw interval has length \(O(M)\); more precisely one can replace \(1+M/R_{\rm eff}\) by the actual largest palette occupancy in one residue class of that modulus. The conclusion is \(L\) when either effective modulus is as large as the raw interval. No restriction on the intercept or the mixed binary smoothness is needed.

Directly on the three-score affine line after the real head was observed, there is an especially simple way to obtain the moduli without trusting the caller's real coefficients. From two integer score points obtain a primitive integer direction \(v\). Every true integer point on this line has the form \(X=X^{(0)}+t v\) with \(t\in\mathbb Z\), since the components of \(v\) have gcd one. Thus each nonconstant true score satisfies \(f(x_i)\equiv \sigma_i X_i^{(0)}\bmod |v_i|\), and determining \(x_i\) determines the other two. In fact the nonzero components are pairwise coprime, since they sum to zero. The same effective-modulus receiver, now with leading coefficient one, costs \(L\) whenever any one such component has sufficiently large usable modulus. This includes many smooth four-distinct-slope cases at arbitrary height, but is not a guarantee that all such lines have a large component.

## Regression scope

The exact integer checks exercise the real-score line rationalization via true integral pairs, the zero-intercept criterion separately from the generic pure proper line, repeated and AP normalized slopes, the mixed norm identity, and nonpure homogeneous, singular, high-gcd and large effective-modulus arithmetic. Finite searches do not establish the asymptotic count or the unrestricted eighth moment.
