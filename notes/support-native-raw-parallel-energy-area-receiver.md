# Parallel raw displacements in a true matching are quadratic; a signed area has an early receiver

**Main arbitrary-set cubic eighth moment OPEN.** The new early signed-area and missing-ratio receivers are in §§2–3. The [earlier exact projective-direction result](https://github.com/Su-long-ai/math/blob/8ea1a8c45357c26bf10cf24eb7334168f45b7b2a/notes/support-matching-lag-projective-direction.md) already pays unweighted equal directions and, more generally, short exact direction menus, and bounds the actual degenerate direction graph's row and column degrees. Section 1 below gives a direct arbitrary-complex-weight proof for equal directions, using an independent two-line summation of its zero-norm terms. It isolates a physical part of the [actual high-energy matching](https://github.com/Su-long-ai/math/blob/64c4642e5ed0d193cc16105c533583b1e0b3253f/notes/support-native-matching-pair-quotient-energy.md) with no covering hypothesis. Neither a modular parallelism nor a determinant supplied only by its late divisor names is the exact hypothesis. All symbols in the receiver are differences of real integer roots.

Let \(f(x)=x^3+\kappa x\) for fixed integral \(\kappa\), \(S(x,y)=f(x)+f(y)\), and \(L=M^{o(1)}\). Work on the actual positive score-injective raw tail with all roots and actual integer scores of polynomial height in \(M\). Here \(m\) denotes the number of actual matching edges; \(n\) denotes the original root palette size. A physical matching means that no two different matching edges share a first endpoint or share a second endpoint.

## 1. An unconditional quadratic cut of the entire true matching

For four actual matching pairs \(E,E',F,F'\), impose the original score relation and one **exact** geometric restriction:
\[
 S(E')-S(E)=S(F')-S(F),\qquad
                  \det(E'-E,F'-F)=0.                         \tag{1}
\]
The whole weighted count of (1), with absolute values on arbitrary complex physical edge weights \(w_E\), is at most
\[
                         L\left(\sum_E |w_E|^2\right)^2.       \tag{2}
\]
There is no exterior factor or sum over directions lost. In particular the contribution of all such pairs in every actual \(D,s\) matching quotient can be paid with the same exterior \(D\): the affine quotient and score give exactly the same lag equality, and the existing \(\sum_{D,s}m_{D,s}^2\ll n^{4+o(1)}\) price remains valid. The parallel part of the selected energy therefore costs \(n^{5+\gamma+o(1)}\) for the usual \(D\le n^{1+\gamma+o(1)}\).

The zero lag is harmless. Each exact positive binary score has at most \(L\) pairs by the factor \(x+y\) and its quadratic cofactor. The squared weighted mass of the whole zero-lag sector is at most \(L^2(\sum |w_E|^2)^2\), even before imposing the area restriction. For nonzero lag \(t\), choose the primitive direction \(d=(a,b)\), normalized by \(a>0\), of the first raw displacement. Both \(a,b\) are nonzero because this is a matching. Every actual ordered pair in this direction has
\[
               (x',y')=(x+ka,y+kb),\qquad 0\ne k\in\mathbb Z .
\]
The exact score lag implies \(k\mid t\); more explicitly,
\[
 3\{a(x+x')^2+b(y+y')^2\}
                =\frac{4t}{k}-k^2(a^3+b^3)-4\kappa(a+b).      \tag{3}
\]
Thus the nonzero right-hand-side branch of (3) admits at most \(L\) possible actual ordered pairs at fixed \(d,t\). Indeed for each divisor \(k\) this is an integral binary quadratic norm with nonzero polynomial-height level, uniformly \(L\) solutions at the actual height, including split or indefinite forms. To see the uniformity, write \(a X^2+bY^2=T\) as \((aX)^2-(-ab)Y^2=aT\). In the split case use two integer factors of the fixed nonzero norm. Otherwise the ideal of \(aX+\sqrt{-ab}Y\) in a quadratic field divides the principal ideal of that integer, giving \(L\) choices; with an ideal fixed the units of admissible height contribute only \(L\), by the [bounded-degree ideal/unit bound](https://github.com/Su-long-ai/math/blob/24dbedc9135016ea032844ee4a8f01cd23b57eb3/notes/original-rational-matching-score-energy.md#2-multiple-boundary-places-cost-l-points-even-when-not-rational). The two centers and the fixed displacement determine the raw pairs, including parity. Weighted Cauchy inside each generic \(d,t\) pays \(L\sum_{E,E'}|w_Ew_{E'}|^2\) when summing since every actual ordered pair has only one such \(d,t\).

The **zero norm** in (3) is not a generic divisor fibre. Because both actual centers are positive, it is possible only for opposite signs, and primitivity then gives \(a=r^2,\ b=-s^2\), with positive coprime \(r,s\). The sign of the centered equation is fixed:
\[
                    r(x+x')=s(y+y').
\]
At fixed \(d,t\ne0\) only three possible \(k\)'s can be exceptional, since \(4t=(a^3+b^3)k^3+4\kappa(a+b)k\) is not the zero polynomial; in the case \(a+b=0\) it has no such solutions. The first and second actual matching edges of every exceptional \((d,k)\) lie respectively on
\[
 \ell^-_{d,k}:rx-sy=-k(r^3+s^3)/2,\qquad
 \ell^+_{d,k}:rx-sy= k(r^3+s^3)/2.                              \tag{4}
\]
Each of the two maps \((d,k)\mapsto \ell^\pm_{d,k}\) is injective, because the primitive normal determines \(r,s\), and the intercept determines \(k\). For that type \(E\mapsto E'\) is a translation and hence one-to-one.

To bound the squared mass of an exceptional type, separate the repeated ordered pair \(E=F,\ E'=F'\) in its square; these terms sum to at most \(\sum_{E,E'}|w_Ew_{E'}|^2\), since the ordered pair determines its exceptional type if any. On distinct ordered pairs use
\[
 |w_E w_F w_{E'}w_{F'}|
              \le (|w_Ew_F|^2+|w_{E'}w_{F'}|^2)/2.
\]
Two distinct actual source pairs \(E,F\) as points in the raw plane lie on at most one affine line; by (4) their weight occurs at most once in this sum. The same is true of their two distinct targets. This proves a genuinely uniform quadratic weighted bound for the zero-norm branches too; one must not attempt to count the individual exceptional direction-lag fibre by \(L\). Combining the at most three \(k\)'s for each \(d,t\), then the generic and exceptional sums, proves (2).

## 2. A signed determinant forecast can depend on all five genuine visible roots

On the original scalar octets write the same lag equality as (1) without assuming the determinant zero or requiring a modular matching restriction. The four original roots in \(E,E'\) determine
\[
 (A,B)=E'-E,\qquad t=S(E')-S(E).
\]
Restrict to \(B\ne0,\ t\ne0\); use only proper raw records with the corresponding target tail change \(Z\ne0\). These gates hold on the signed-private nonzero-lag matching sector. Reveal just the first head \(u\) of \(F=(u,v)\) as the fifth genuine raw root. Put \(F'=(u+W,v+Z)\). Suppose a menu of at most \(J\) integer determinant values \(c=AZ-BW\), of polynomial height, is given per these five roots. The number of true octets hitting these menus is
\[
                                \ll L n^5(J+1).               \tag{5}
\]
The forecast can change arbitrarily with \(u\). Nothing is supplied about factorization of \(c\), nor about any modulus.

In fact \(Z\mid t-f(u+W)+f(u)\) from the physical tail chord, and \(BW\equiv-c\bmod Z\). Multiplying out the cubic gives the exact divisor receipt
\[
       Z\mid I(u,c):=B^3t+c(3u^2B^2-3u Bc+c^2+\kappa B^2).    \tag{6}
\]
When the right-hand side is nonzero there are \(L\) possible \(Z\)'s. Recover \(W\) exactly from the determinant equation using \(B\ne0\); then \(f(v+Z)-f(v)=t-f(u+W)+f(u)\) is a genuine quadratic in \(v\), with at most two true completions.

If \(I=0\), neither \(c=0\) nor \(B^3t=0\) is possible. In particular \(c\mid B^3t\). For each of these \(L\) possible \(c\)'s the vanishing equation is nonzero quadratic in \(u\), with leading coefficient \(3cB^2\). Thus the number of **all** exceptional \((u,c)\) at fixed first four roots is \(L\), even for an adversarial fifth-dependent forecast. Choose the actual next head \(u+W\) in at most \(n\) ways; the determinant reads \(Z\) from \(A\ne0\) (as on the proper stock). If \(A=0\) on a nonmatching variant, choose one actual tail \(v\) instead, use the now fixed \(W=-c/B\), and solve the remaining cubic for its next actual tail. This costs \(Ln\) at fixed first four roots in either case. This separate all-exception charge, not just a generic quadratic argument, gives (5).

More generally, at fixed first four roots an arbitrary bounded-degree curve \(F(W,Z)=0\) chosen **before** the fifth root costs \(L n\) true completions. A bounded menu costs the corresponding factor. Here is the exact distinction from (5): for arbitrary curves there is no asserted \(u\)-adaptive exceptional control.

* Replace its complex coefficients by a nonzero integral polynomial of the same bounded degree on its actual integral outputs, using integer evaluation minors in the bounded-height raw displacements. No original coefficient-height assumption is needed.
* Remove horizontal components \(Z=z_0\) on which \(Z\) is an integer, each paid by exposing one tail \(v\), then the forced exact head binary difference at cost \(L\). Values \(Z=0\) were already excluded. A binary score difference of zero at nonzero gap, if relevant for another fixed cubic tail, is also \(L\) from its definite quadratic cofactor.
* For the residual \(F\), \(F(W,0)\) is nonzero as a polynomial. At fixed fifth root \(u\), \(Z\) divides the integer resultant of \(F(W,0)\) and \(t-f(u+W)+f(u)\) in the variable \(W\). This follows by the integer polynomial Bézout identity and the simultaneous root \(W\bmod Z\). The resultant is nonzero as a polynomial in \(u\): a root \(W=0\) does not kill \(t\ne0\); every other fixed root of \(F(W,0)\) gives a genuine quadratic in \(u\). A nonzero constant \(F(W,0)\) works as well. It has only boundedly many exceptional \(u\)'s.
* At an ordinary \(u\), the divisor \(Z\) has \(L\) possibilities, and \(F(W,Z)\) now reads boundedly many \(W\)'s, since all horizontal components at integer \(Z\) were removed; then the same physical quadratic reads \(v\). At exceptional \(u\), choose the actual next head in \(n\) ways, then read the forced exact tail score difference at divisor cost. Summing \(u\) costs \(Ln\) per source four roots.

This is a source-adaptive curve in the **two target chord displacements**, not a bound on arbitrary late determinant moduli or a projection onto global odd moments.


## 3. Four true heads and a short ratio menu cost the fourth power

There is a stronger and different projection when one predicts the **ratio of the two missing tail displacements** rather than their signed area. Expose the four genuine head roots \(x,x',u,u'\) of \(E,E',F,F'\). They determine \(A=x'-x,\ W=u'-u\), and the signed head score difference
\[
                     K=f(u')-f(u)-f(x')+f(x).
\]
Let \(B=y'-y,\ Z=v'-v\) be the two missing tail displacements. On physical octets the exact tail score difference is \(K\). Require all eight actual roots distinct, so in particular \(y\ne v,\ BZAW\ne0\). For an arbitrary menu of at most \(J\) exact rational projective pairs \([B:Z]\) depending only on these four genuine heads, the original octets hitting the menu number
\[
                                     \ll L(J+1)n^4.            \tag{7}
\]
Thus the exact zero signed-area sector \(AZ-BW=0\) already costs \(Ln^4\) in the unrestricted original proper octets: its literal late ratio is the one early ratio \([A:W]\). There is no matching or modulus assumption in (7). This is not the earlier exposed-complete-lag direction menu: the four supplied roots here are the two head chords, and the predicted ratio involves **both wholly unsupplied tail chords**.

If \(K=0\) the two actual head differences are exactly equal, and likewise the two actual tail differences are exactly equal. Each of these two four-root equalities has at most \(Ln^2\) solutions by the fixed nonzero binary score difference divisor receipt, so the original eight-root zero case is \(Ln^4\) before any ratio restriction.

If \(K\ne0\), a named primitive \([B_0:Z_0]\) gives \((B,Z)=g(B_0,Z_0)\) with \(g\mid K\); thus it leaves \(L\) choices for the actual ordinary shifts. Completing squares gives the exact signed quadratic norm
\[
        3\{B(y+y')^2-Z(v+v')^2\}
                        =4K-B^3+Z^3-4\kappa(B-Z).              \tag{8}
\]
At a nonzero right-hand side the same elementary binary norm argument as in §1 reads all remaining roots to subpower ambiguity.

The zero branch of (8) is paid **globally**, independently of either the menus or the first four heads. Its actual positive centers imply \(B=g r^2,\ Z=g s^2\) with \(r,s\) positive coprime, \(g\ne0\). It also gives
\[
                     g(r^3-s^3)=2(sv-ry).
\]
Work at the **two actual tail bases** \(y,v\). Properness \(y\ne v\) implies \(r\ne s\), since \(r=s\) would force \(y=v\). Put \(h=r-s\). Reducing the displayed equation modulo \(h\) gives \(h\mid 2(v-y)\), because \(\gcd(h,s)=1\). For each of these \(L\) choices, the quadratic \(P_h(s)=3s^2+3hs+h^2\) divides \(2((v-y)s-hy)\); the resultant in \(s\) of these two polynomials is \(4h^2(y^2+yv+v^2)\ne0\). Hence \(P_h(s)\) divides a fixed nonzero polynomial-height integer. Its fixed values and the quadratic equation read \(s,r,g\) to \(L\) possibilities. This proves that all these degenerate four-tail records number \(Ln^2\). For each, its actual \(K\) is determined, and the number of four-head records with that signed lag is \(Ln^2\) (expose the two heads of one chord, then the other chord has a fixed binary score difference). Their complete scalar contribution is \(Ln^4\), no matter how the menu was assigned. This proves (7).

In particular even a menu of length \(n^{1+\delta-\epsilon}\) on the correct four-head projection is sufficient to remove its covered proper octets from an excess \(T\ge n^{5+\delta}\) with a genuine power saving. The result **does not** supply such a menu on the unrestricted actual weights.

## 4. What remains in the original weighted argument

The geometric cut (2) plus the exterior \(D\) already excludes every contribution whose two raw displacement directions are exactly parallel, even with all directions varying and no curve cover. A hypothetical original excess must therefore come from genuinely nonparallel raw pairs. The pricing in (5) helps only if the assigned **exact** signed areas come from short early menus on that original stock, or another supplied early curve pays the actual target displacement. Knowing that a measured prime divides the area, or that area lies in a late CRT residue bucket, does not establish this. There is no unrestricted fifth-power upper here.

[Exact regression](../experiments/check_support_native_raw_parallel_area.js) checks the completed squares and the integer divisor receipt on individual genuine differences, the determinant forecast including its exceptional vanishing values, and a true nonzero-lag rank-one physical matching example and a distinct eight-private resonant tail example. It does not treat the finite pattern as superquadratic excess.
