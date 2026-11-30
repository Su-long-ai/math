# Power-class support for true quadratic pair labels

This extends the [signed quadratic pair-label operator](signed-square-pair-label-mixed-operator.md) to a relation that can contain many integer rows and columns. A signed \(m\)-power class is a class in \(\mathbb Q^\times/(\mathbb Q^\times)^m\), for fixed \(m\ge2\); negative signs are retained for even \(m\). Its canonical integral \(m\)-free representative, with positive sign for odd \(m\), is determined by reducing prime valuations modulo \(m\). Any integer in the class is \(D V^m\) with \(V\in\mathbb Z\): since \(D\) is \(m\)-free, the valuation of \(V\) cannot be negative. All points and specified coefficients below have polynomial height in \(M\); for any class with a realized label the canonical \(D\) does too.

## 1. Quadratic-label support with a true pinned root

Let \(B(X,Y)=aX^2+bXY+cY^2\) be a **fixed** integral form with \(c\ne0\) and discriminant \(\Delta=b^2-4ac\ne0\). For finite sets of actual integers of polynomial height, each of cardinality \(\le n\), we have the following.

1. For every nonzero class \(D\) and every fixed nonzero \(X\), at most \(O(M^\eta)\) integers \(Y\) of polynomial height satisfy \(B(X,Y)\in D(\mathbb Q^\times)^m\). The total pair mass in the class is thus \(O(M^\eta n)\), including the at most \(n\) pairs with \(X=0\).
2. For **even** \(m\), the same total bound holds for the nonzero shifted label \(B(X,Y)+k\); the shift \(k\) and coefficients of \(B\) can even vary with polynomial height. The pinned bound holds unless \(\Delta X^2-4ck=0\), which accounts for at most two choices of \(X\).

The statement for the even shifted case includes the first case for \(m=2\) by putting \(k=0\). Its proof is the exact binary norm
\[
 (2cY+bX)^2-4cD W^2=\Delta X^2-4ck,\qquad W=V^{m/2},
\]
if \(B(X,Y)+k=D V^m\). At a fixed \(X\) outside the at most two exceptions, count the integer norm solutions \((2cY+bX,W)\). The [uniform nonzero binary norm estimate](pair-sum-norm-bands.md#why-the-norm-estimate-is-uniform) applies, including when \(4cD\) is a square (difference of squares) or negative (definite norm). Uniformity in the nonsquare coefficient also follows directly: reduce its square part into \(W\), factor the principal ideal in the quadratic maximal order above the nonzero norm, with \(O_\eta(M^\eta)\) possible ideals, and for each ideal count generators with both absolute conjugate values polynomially bounded using an absolute lower bound on the logarithmic spacing of nontrivial real quadratic units. An imaginary quadratic order has at most six units. A fixed \(2cY+bX\) determines \(Y\).

For the homogeneous case and any \(m\ge3\), we use [Evertse–Győry, Theorem 6](https://ir.cwi.nl/pub/1828/1828D.pdf), with \(K=\mathbb Q\) and \(R=\mathbb Z\). Their result applies to a degree \(m\) homogeneous integral binary form with at least three pairwise nonproportional linear factors over a splitting field, not necessarily irreducible; the bound at a nonzero integer right side \(w\) depends on \(m\), the splitting degree (at most \(m!\) here), and a constant to the power \(\omega(|w|)\), independently of the form coefficients. It is \(O_{m,\eta}(M^\eta)\) at polynomial height.

**Split discriminant.** Put \(U=2cY+bX\) and write \(\Delta=t^2>0\). Then
\[
 (U-tX)(U+tX)=4cD V^m .
\]
Neither factor is zero. At a rational prime outside \(2ctXD\), the factors cannot both be divisible by the prime, so their valuations are multiples of \(m\). Thus their individual signed \(m\)-free parts \(d_1,d_2\) have \(O(M^\eta)\) possibilities, supported on primes dividing \(2ctXD\). Write the factors as \(d_i v_i^m\), whose difference equals \(2tX\ne0\). The homogeneous form \(d_2 v_2^m-d_1 v_1^m\) has \(m\) distinct projective linear factors over \(\mathbb C\), so Theorem 6 gives the pinned bound.

**Nonsplit discriminant.** Work in the fixed quadratic field \(K=\mathbb Q(\sqrt{\Delta})\) and its maximal order. Put \(z=U+X\sqrt\Delta\), so \(N(z)=4cD V^m\). Outside rational primes dividing \(2cD X\Delta\), a prime ideal cannot divide both \((z)\) and \((\bar z)\), since \(z-\bar z=2X\sqrt\Delta\). No inert prime ideal there divides \((z)\); at a split prime at most one conjugate prime ideal divides \((z)\), and its valuation is a multiple of \(m\). Hence in
\[
 (z)=\mathfrak r\,\mathfrak a^m,\qquad 0\le v_{\mathfrak p}(\mathfrak r)<m,
\]
the ideal \(\mathfrak r\) belongs to at most \(m^{2\omega(|2cDX\Delta|)}=O_\eta(M^\eta)\) choices. The factor \(m^2\) for a split rational prime allows all possible two remainders, with no local solubility assumption.

For each \(\mathfrak r\), choose one of the finitely many fixed integral ideal-class representatives \(\mathfrak b\) for the class of \(\mathfrak a\), and write \(\mathfrak a=(\alpha)\mathfrak b\). The ideal \(\mathfrak r\mathfrak b^m\) must be principal for a solution, so choose a generator \(\xi\), and allow the finitely many unit classes modulo \(m\)-th powers in \(\xi\). Then \(z=\xi\alpha^m\), since any further unit power is absorbed into \(\alpha\). As \(\mathfrak a\) is integral, \(\alpha\in\mathfrak b^{-1}\). A fixed integer \(H\) therefore lets us write \(\alpha=(u+v\sqrt\Delta)/H\), with \(u,v\in\mathbb Z\), for every chosen \(\mathfrak b\). Extracting the coefficient of \(\sqrt\Delta\) gives the homogeneous binary form equation
\[
 \operatorname{coeff}_{\sqrt\Delta}\!\left(\xi(u+v\sqrt\Delta)^m\right)=H^m X .
\]
The coefficients have a fixed common denominator: \(\xi\) is integral, and the maximal order is contained in a fixed denominator lattice in the basis \(1,\sqrt\Delta\). Clearing that denominator leaves a nonzero polynomial-height right side. Over \(\mathbb C\) the form is, up to a nonzero factor,
\[
 \xi(u+v\sqrt\Delta)^m-\bar\xi(u-v\sqrt\Delta)^m ,
\]
a difference of \(m\)-th powers of independent linear forms with nonzero coefficients, so has \(m\) distinct projective factors. Theorem 6 proves the pinned bound. The use of a *fixed* field is important: its class number need not be bounded uniformly in a varying discriminant. No size bound on the generator \(\xi\) is needed for Theorem 6.

Examples are \(B=X^2+Y^2\), \(B=X^2-Y^2\), and both signs in \(B=X^2\pm XY+Y^2\). A global negative sign is absorbed into the class representative. For an adaptive signed quadratic \(Q\) in the earlier note, apply the result to the affine coordinates \(U=2A_2x+A_1\). The label in question is the **centered** square quantity \(\epsilon_1 U^2+\epsilon_2 V^2\), not the raw \(Q\)-sum when the constant completing the square does not cancel. A transform can have one actual root \(U=0\); the proof counts its pairs by \(O(n)\). Zero labels are not assigned a power class.

## 2. A third operator: the actual cubic cofactor of a pair

Depress the fixed cubic via \(X=3a_P x+b_P\) for \(P(x)=a_Px^3+b_Px^2+c_Px+d_P\), so up to a fixed affine change of scalar score the polynomial is
\(F(X)=X^3+\kappa X\), with fixed integral \(\kappa=9a_Pc_P-3b_P^2\). Score transformations introduce only fixed constants for prescribed signed roles. For signed sum and difference pairs, respectively,
\[
 F(X)\pm F(Y)=(X\pm Y)\,C^\pm(X,Y),\qquad
 C^\pm(X,Y)=X^2\mp XY+Y^2+\kappa .
\]
Use \(C^\pm\) as the pair-row label. (Using the unshifted \(B^\pm=C^\pm-\kappa\) indexes the same rows.) Every individual row has \(O(M^\eta)\) actual pairs, by the definite quadratic norm \(4 B^\pm=(2Y\mp X)^2+3X^2\), with the zero-norm case giving only \(X=Y=0\). If two pairs share a cofactor \(C^\pm\) and have nonzero scalar score difference \(H\), then \(C^\pm\ne0\) and \(C^\pm\mid H\). Therefore even with the cofactor not fixed in advance, only \(O(M^\eta)\) pairs of ordered pairs contribute at a fixed nonzero \(H\). At \(H=0\), a row can contribute its whole \(m_C^2\), but \(\sum_C m_C^2\ll M^\eta n^2\), since each \(m_C\ll M^\eta\). These statements hold with any actual subsets of the rows, and with both original signs negative by global sign reversal.

Thus the estimates \(\sum_C\|F_CF^2\|_2^2\ll M^\eta n^4\), \(\sum_C\|F_CF\|_2^2\ll M^\eta n^3\) and (for fixed \(C\)) \(\|F_CF\|_2^2\ll M^\eta n\) follow as for signed square labels. Here the scalar unmarked \(F\) denotes the Fourier sum over actual roots, whose fourth moment bound is unchanged. An exceptional full cofactor row, chosen after exposing one actual anchor on each side, therefore has total count \(O(M^\eta n^{9/2})\), by pairing it with the other unrestricted triple and summing the \(n^2\) anchors. There is no reflection exception for a definite cofactor row.

## 3. Marked power-class collision cuts by true support

Take one predetermined signed **square or cofactor pair row** in each four-slot group of an exact eight-root scalar collision. The marks may use different row types across the two groups. For any one allowed quotient class or any fixed list of \(J\) quotient classes, require the ratio of the nonzero pair labels \(L,L'\) to belong to the list. For square labels use the centered quantity of §1; for cofactor labels one can use either true \(C^\pm\) for even \(m\), or unshifted \(B^\pm\) for arbitrary \(m\). In particular the true cofactor works for all \(m\) for a pure depressed cubic (\(\kappa=0\)).

Given a left label and one permitted quotient class, the right label is confined to one power class. By §1, there are \(O(M^\eta n)\) *realized* right labels there, since each requires an actual pair. Conversely the same bound holds leftwards. Schur's test bounds the comparison operator by \(O(M^\eta J n)\); the integrated row estimates bound the marked eight collisions by
\[
 O(M^\eta J n^5).
\]
This holds at every density, regardless of the original product/resultant classes of the four-slot groups. At the critical width, one side can instead use an ordinary signed pair label, since a fixed class has \(O(M^{1/m})=O(n)\) possible nonzero ordinary labels at \(n\asymp\sqrt M\).

For the particular zero cofactor \(C^\pm=0\), the finite true row is covered by the fixed row bound, so it need not be put in a class. This remains a marked cut. The scalar collision of two general four-slot groups has not been shown to force such a cofactor or square-label relation.

## 4. Actual score classes and products of heterogeneous pair classes

For the normalized signed pair score \(T=F(X)\pm F(Y)=hC^\pm\ne0\), \(h=X\pm Y\), one has the common-divisor identity
\[
 \gcd(|h|,|C^\pm|)\mid |3X^2+\kappa|
 \quad\text{if }3X^2+\kappa\ne0.
\]
Indeed \(Y\equiv\mp X\pmod h\) gives \(C^\pm\equiv3X^2+\kappa\pmod h\), with either orientation. For a prescribed nonzero score class \(D\), at a rational prime \(p\nmid D(3X^2+\kappa)\) the cofactor valuation is a multiple of \(m\): if it is positive then \(p\nmid h\), and the valuation of \(T\) is divisible by \(m\). Thus after pinning an actual \(X\), the signed class of \(C^\pm\) is in a divisor-size list, with support on \(D(3X^2+\kappa)\). The exceptional derivative roots, \(X=0\), and (in the shifted even proof) the at most two solutions of \(\Delta X^2-4c\kappa=0\) contribute only \(O(n)\) pairs in total. In every other case §1 gives \(O(M^\eta)\) actual \(Y\) over the whole list. We have proved
\[
 \#\{(X,Y)\text{ actual}: T\ne0,\ [T]=D\}\ll M^\eta n
\]
for **all fixed \(m\)** when \(\kappa=0\), and for **even \(m\)** for a general fixed cubic. For an original difference \(P(x)-P(y)\), the fixed rational score scaling just permutes classes. For an original sum, its fixed depression constant must be subtracted before applying the statement. No corresponding pointwise claim is made for the shifted odd-power case. For example, in the [marked grid with prescribed class of one cell](k33-vertical-powerclass-cuts.md#2-a-prescribed-power-class-on-only-one-cell), for pure cubes this sharpens the count to \(O(M^\eta J n^7)\) for \(J\) prescribed classes, since one can choose six outer roots and then a chord from the prescribed list. It does not affect the unconstrained \(n^8\) grid count.

A product of two independent pair classes on each four-root block can also be compared at target scale. Choose a pair factor from any of the applicable classes above on each of two disjoint pairs, with the choice of type fixed before considering a block: a signed square, a cofactor, an ordinary signed gap, or a signed normalized pair score. For an individual pair type write \(f_e(t)\) for the number of its actual pairs with class \(e\) and scalar score \(t\). For the square/cofactor types of §§1–3 the estimate \(m_e\ll M^\eta n\), \(\sum_e m_e\le n^2\), gives \(\sum_e m_e^2\ll M^\eta n^3\). The same is true for the just-proved pointwise score cases. For ordinary gaps use the [co-anchor argument for the class-square sum](cross-gap-powerclass-matching.md#1-actual-co-anchor-count). For the **score** type this co-anchor argument also applies to every fixed \(m\) for general \(P\), even without the improved pointwise count: for a pair sharing one actual root with a second pair and with remaining roots distinct, the difference of their two scores is fixed and nonzero on the monotone tail, hence the common class and two power parts are determined up to divisor-many options; this in turn fixes the shared root's cubic value. Signs of roles are fixed for each pair type.

In all these cases the scalar score fibre is divisor-sized after the standard repeated-root and fixed-head exclusions. Therefore \(\sup_\alpha\sum_e|\widehat f_e(\alpha)|^2\ll M^\eta n^3\) and \(\int\sum_e|\widehat f_e(\alpha)|^2\ll M^\eta n^2\). These are precisely the inputs to the [independent class-character fourth-moment argument](cross-gap-powerclass-matching.md#2-matching-product-comparison-at-the-target-scale), valid also for two different pair types by Hölder. Orthogonality in scalar score and class proves \(O(M^\eta n^5)\) for common exact block score and equal products of the two pair classes; the types and pairing may differ between the two compared blocks, by Cauchy–Schwarz. So may the class products by a prescribed multiplicative twist depending on the common exact score, or by a comparison of operator norm at most \(J\) at each score, in which case the bound is \(O(M^\eta Jn^5)\). These mark conditions do not imply that either of the original resultant classes must agree.
