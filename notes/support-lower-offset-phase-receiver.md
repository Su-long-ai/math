# The genuine checkerboard lower ratio is nonconstant on every fixed gap-difference fibre

This is a downstream **conditional** advance on the [unchanged balanced colored K4](support-balanced-k4-five-root.md), not a positive source of lower marks. The same supplied \(D_*\) yields the complete exact multiplicative word up to divisor-many choices. Once the four actual upper chords are read, its known upper horizontal ratio divides off, leaving the literal ratio of the four lower chords. If the three lower gap differences are also fixed by the actual carrier, that exact ratio reads the remaining lower variable at bounded cost. No extra auxiliary phase is attached to \(D_*\); the three offsets are a separate **hypothesis**, not something already recoverable from the upper-only witnesses. The unrestricted scalar eighth remains open.

## 1. Physical hypotheses and the finite rational cover

Write \(f(x)=x^3+\kappa x\). The four literal lower chords \(a_1,a_2,a_3,a_4\) have eight distinct actual endpoints in a single positive dyadic sector \([X,2X]\) and four distinct nonzero raw gaps of **one common sign**. Let the three known exact relative scores be \(\Delta_i=g(a_i)-g(a_1)\), \(g(x,y)=f(x)-f(y)\), including \(\Delta_1=0\). These \(\Delta_i\) are known from the upper chords because all four actual rows have the same true \(t\). The true ratio of the lower horizontal factors is
\[
       \mathcal R=\frac{\phi(a_1,a_4)\phi(a_2,a_3)}
                        {\phi(a_4,a_3)\phi(a_1,a_2)}
\]
with the actual \(N,D\) and \(\phi\) of the original B09 word, all factors live. Use positive-gap coordinates, swapping the two endpoints of **all four** chords just in the parameterization if the original common sign is negative. In that case the known \(\Delta_i\) acquire a minus sign. The actual ratio remains the old literal one, as treated below. Expose the larger endpoint \(a\) of \(a_1\), let \(z\) be its unknown positive raw gap and \(c_i=k_i-z\) be the given exact lower gap offsets (\(c_1=0\)). Then the endpoint sums are
\[
 S_1=2a-z,\qquad
 S_i^2=(2a+c_i-z)^2+\frac{\lambda_i}{z+c_i},
 \qquad
 \lambda_i=\frac43\,\{\Delta_i+f(a)-f(a+c_i)\}\quad(i=2,3,4).
\]
These are the midpoint-square score identities at exactly the same relative scores; no weights are substituted. A true point has \(a-z\ge X\), and \(a+c_i=(a-z)+k_i>0\). If \(\lambda_i=0\), the only positive chord at this score and gap is \((a+c_i,a-z)\), which shares the actual lower tail of \(a_1\), forbidden. Thus all three \(\lambda_i\ne0\). They are polynomial-height rational constants, but no height factor will be needed in the finite degree step.

The three squareclasses of \(S_i^2\) are independent over \(\mathbb C(z)\). In fact at the distinct marked places \(z=-c_i\) the i-th function has a genuine simple pole. Each other numerator
\[
             F_m(z)=(z+c_m)(2a+c_m-z)^2+\lambda_m
\]
can vanish at **at most one** of these other marked places. To see this, fix the actual positive gap values \(k_i\in(0,X]\) and the actual smallest endpoint \(y=a-z_{\rm true}\ge X\) of \(a_1\). At \(z=-c_i\), the parameter \(u=c_m-c_i=k_m-k_i\) is at most \(k_m\). The polynomial \(u(A-u)^2\), \(A=2(a+c_m)=2(y+k_m)\), has strictly positive derivative \((A-u)(A-3u)\) throughout the real range \(u\le k_m\) used here. It therefore takes a prescribed value at at most one of those offsets.

If a nonempty product of the three squareclasses were trivial, each marked pole in its subset would need an odd zero supplied by another chosen factor. By the preceding outdegree cap, the subset would form a directed 2- or 3-cycle. For an edge \(c\to d\), the necessary value is \(\lambda=-(c-d)(2a+c+d)^2\). After division of \(F_c\) by \(z+d\) the monic quadratic is
\[
 B(c,d)=z^2-(4a+c+d)z+4a^2+4ad-c^2+cd+d^2.
\]
Its discriminant \((c-d)(8a+5c+3d)\ne0\): with the actual lower gaps \(8a+5c+3d=8y+5k_c+3k_d>0\). For a 2-cycle \(B(c,d)-B(d,c)=-2(c-d)(2a+c+d)\ne0\); hence these two separable quadratics share no zero and do not give a square. For a 3-cycle the three monic separable quadratics are distinct by their linear coefficients. A square product would force one shared root for each pair. The sums of their two roots would then give, for \(B(c,d)\), precisely roots \(2a+c,2a+d\). Its actual constant term differs from their product by \((d-c)(2a+c+d)\ne0\). This excludes every square dependency. Consequently the adjoining of the three square roots gives an irreducible degree-eight cover, with an independent sign automorphism for each root.

## 2. Genuine first jet of the original four-edge ratio

At the private pole \(z=-c_i\), \(r=z+c_i\to0\), \(s=S_i\to\infty\) and \(r=O(s^{-2})\). All other sums tend to finite values on every branch, since their poles are at different offsets. For an incident finite chord with nonzero gap \(j\) and midpoint sum \(S\), the original B09 formula gives, orienting the argument pair with the finite chord first,
\[
            \phi(\text{finite},a_i)
           =-\frac{3}{16}s^3\{1-S/s+O(s^{-2})\}.
\]
Indeed \(N\) and \(D\) give the quadratic leading-power ratio; the finite chord sum enters as the \(s^{-1}\) coefficient of the denominator, and the head-score difference is \(s^3/8+O(s)\) at this pole. Equivalently this is the \(r\to0\) form of [the verified complete first jet](original-fixed-orientation-whole-record-mixed-operator.md). Reversing the order of the two arguments gives a constant minus sign by antisymmetry. If positive-gap coordinates were obtained by swapping both endpoints, \(N\) and \(D\) both change sign, and the only remaining correction uses the former head rather than tail in the leading head-score difference. Here \(f(\text{head})-f(\text{tail})=O(1)\) on the unbounded chord (its gap is \(O(s^{-2})\)), as well as on the bounded chord. This multiplies the expansion by \(1+O(s^{-3})\), without changing the first coefficient of the actual physical ratio.

At a vertex i the affected incident quotient therefore has coefficient equal up to sign to the difference of the two finite neighbour sums at order \(s^{-1}\). Under its independent sign automorphism \(s\mapsto-s\) the nonincident factors cancel **exactly**, even if they themselves branch or have valuation at the test place. The incident quotient cannot be invariant if the two neighbour squares are distinct there. Check \(i=2,4\), each with neighbours \(1,3\). At \(z=-c\), equality of those two squares would require
\[
           \lambda_3=-(c_3-c)c_3(4a+2c+c_3).
\]
The necessary values for \(c=c_2,c_4\) differ by
\[
                c_3(c_4-c_2)(4a+2c_2+2c_4-c_3)\ne0.
\]
The last factor is \(4y+k_1+2k_2+2k_4-k_3\ge3X\) on the true macro sector. Thus at least one of the two actual sign automorphisms changes the four-edge ratio. It is not a constant on the cover. This conclusion does not require the other sums to be unramified or nonzero at the selected pole; equality of their squares has already been ruled out for at least one test.

For any given exact ratio value, the norm of its nonzero difference from \(\mathcal R\) down to \(\mathbb C(z)\) is a nonzero rational function with a uniform bounded numerator and denominator degree. This follows by the fixed-degree chord formulas and the degree-eight Kummer basis, or by Bézout on the same bounded-degree cover. Hence there are only \(O(1)\) possible z, and per z at most eight choices of the actual sums. Then the true lower \(t\) is known. In the original D* packet this gives the same upper affine-lattice cost (up to L possible factor triples of \(D_*\)) for the three upper roots plus this fourth exposed lower endpoint **only where** the three offset constraints already hold as known exact quantities. There is no three-offset menu claimed on the ordinary packet, and no cosmetic repackaging of the offsets into one label.

[Reproducible physical and symbolic check](../experiments/support-lower-offset-phase-receiver.py): four actual original rows at \(t=117\), with all sixteen physical roots in \([100,200]\), four positive distinct lower gaps, actual offsets \((0,55,6,19)\), and one rational exact lower ratio. The test reads the unique real lower completion in this fixture and independently verifies the quadratic and first-jet identities. The fixture does not supply the offsets through the upper-only marked graph.
