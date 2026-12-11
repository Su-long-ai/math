# Actual third secants: owner-adaptive menus and two large-denominator obstructions

An original octet is a pair of integer quartets \(P,Q\) at the exact same signed cubic level. The affine third point is \(R=(1-\tau)P+\tau Q\); no modular or surrogate intersections are substituted.

* Earlier [fixed-parameter/denominator cuts](secant-third-denominator-lifting.md) and [five-anchor rational moving cuts](moving-secants-five-anchor-degree-two.md) already give fifth scale on labels supplied after two full paired chords and one further endpoint. A menu supplied after **one whole actual quartet** is a different information order. Below it costs \(M^{o(1)}(n^5+Jn^5M^{1/6})\) for at most \(J\) entries, for any fixed integral cubic. In particular it pays a power-small share of a critical excess \(T=n^{5+\delta-o(1)}\) if \(J\ll n^{\delta-1/3-\epsilon}\).
* The affine denominator can actually be \(\asymp M^3\) simultaneously for **all** balanced cuts and matchings, on \(\Omega(n^2)\) proper octets of the **same** sparse alphabet, \(M\asymp n^2\). This is the natural maximum denominator scale, not an obstruction with only a single tuple.
* On one exact level \(c=2\), another true construction has \(\Omega(n^{4/3})\) different ratios at critical ambient size, \(\Omega(n^{2/3})\) possible ratios after some whole \(P\) is given, and common affine denominators \(\asymp M\). This roster is not superlinear in \(n\): it does not rule out a small menu on a genuine excess corpus.

## 1. The late owner menu is a smooth sextic-curve receiver

Fix \(f(x)=a x^3+b x^2+c_1x+e\in\mathbb Z[x]\), \(a\ne0\), and \(A\subset[1,M]\), \(|A|=n\). Depress by the fixed integral affine change \(z=3ax+b\) and scale the score; the depressed form is \(z^3+\kappa z\) with \(\kappa=9ac_1-3b^2\), up to an additive constant. Absorb the two negative signs into the respective coordinates of **both** quartets, so \(F(X)=\sum_i(X_i^3+\kappa X_i)\), with prescribed signed coordinate sets of size \(n\) and height \(O_f(M)\). The common exact signed level is \(F(P)=F(Q)=c\), in these units, and the parameter \(\tau\) is unchanged.

Discard sources \(P\) with some \(P_i=0\), with \(|P_i|=|P_j|\) for some \(i\ne j\), or with \(\sum P_i^3=0\). The first two occur for \(O(n^3)\) source quartets. The last occurs for \(M^{o(1)}n^2\) via the signed pure fourth moment on the transformed raw set. In detail, cube-difference representations at a nonzero gap are divisor-thin, and the zero gap costs only \(n\) representations. Every fixed source has at most \(M^{o(1)}n^2\) scalar partners, by Cauchy on the convolution of two actual signed difference histograms; the same factorization is valid for fixed cubic differences, with at most \(O_f(n)\) zero-value pairs. Thus all exceptions cost \(M^{o(1)}n^5\), **once** for the entire menu. For a surviving \(P\), no nonempty subset of its four signed cubes sums to zero: singletons and pairs use the exclusion, triples use Fermat at exponent three, and the four-element subset uses the last exclusion. These are rational/integer exclusions, not an assertion that the sections lack complex points.

Now fix this whole \(P\) and a candidate \(\tau\notin\{0,1\}\), with \(r=1-\tau\). The genuine conditions \(F(Q)=c\) and \(F(rP+\tau Q)=c\) imply
\[
 F(Q)-c=0,\qquad
 G(Q)=\frac{F(rP+\tau Q)-c-\tau^3(F(Q)-c)}{3r\tau^2}=0 .
\]
The quadratic homogeneous part of \(G\) is **exactly** \(\sum_i P_i Q_i^2\), independent of \(\kappa,\tau,c\). The projective intersection of their homogenizations in \(\mathbb P^4\) therefore has at infinity
\[
              \sum_i X_i^3=\sum_i P_i X_i^2=0 .
\tag{1}
\]
This infinity curve is smooth. Dependence of the two gradient rows would force \(X_i=\lambda P_i\) on the nonzero support of \(X\), since both gradients are nonzero; then the first equation in (1) gives a forbidden nonempty subset sum. In particular (1) is a complete intersection. The full surface is a complete intersection of degrees 2 and 3 as well: any component of dimension at least three must meet infinity in dimension at least two, contradicting (1). It is smooth along infinity, by independence of the gradients there in the four \(X\) coordinates alone. Consequently its projective singular locus is finite, since every positive-dimensional projective closed subset meets the infinity hyperplane.

Pin \(Q_1=u\) at any actual coordinate in its prescribed \(n\)-element set. The resulting slice is a projective (2,3) curve in \(\mathbb P^3\). At infinity it has the **same six simple points for every \(u\)**, by running the gradient check in \(X_2,X_3,X_4\) (all their nonempty subset sums are nonzero). In particular no component of the slice has dimension two and it is smooth along infinity. Its affine singularity condition is the original two equations and vanishing of the \(2\times2\) minors of the Jacobian restricted to the other three columns. This algebraic set in the unpinned \(\mathbb A^4\) has a uniformly bounded number of irreducible components by bounded-degree Bézout. Each component lies on a single \(Q_1\)-value: on the smooth locus of the ambient surface, the minors condition says \(dQ_1\) vanishes on the tangent plane, so \(Q_1\) restricts to a constant on a dense open of any such irreducible component in characteristic zero. Components inside the singular locus are isolated. Thus there are **only \(O(1)\) bad pins**, uniformly even in the arbitrary late choice of \(P,\tau\).

For other pins the complete-intersection curve is smooth and connected over \(\mathbb C\), hence geometrically integral of degree six. Connectedness here is the standard complete-intersection connectedness in projective space, or follows by taking \(H^0\) in the Koszul resolution of two equations in \(\mathbb P^3\). Its affine part in \(\mathbb A^3\) remains degree six. [Binyamini–Cluckers–Novikov, Theorem 2, exactly (27)](https://arxiv.org/pdf/2302.04209#page=7) counts at most \(O_f(M^{1/6}(\log M)^{O(1)})\) actual integer triples at each good pin, uniformly in the equation coefficients. Do not use the exponent \(2/6\) from the distinct rational-projective bound (26). A bad pin costs only \(O(n)\): on each of the at most six geometric curve components choose a nonconstant original coordinate; each of its \(n\) allowed values intersects the component in at most its degree. Affine zero-dimensional pieces, if set-theoretically retained, are uniformly bounded.

It follows that for every surviving \(P\) and every single \(\tau\notin\{0,1\}\),
\[
        \#\{Q\in A^4:F(Q)=F(P),\ F((1-\tau)P+\tau Q)=F(P)\}
           \ll_f n M^{1/6}(\log M)^{O(1)} .
\tag{2}
\]
Because this is a true per-\(P\) fibre estimate, the input menu \(S(P,c)\) of size at most \(J\) can be chosen after \(P\), after its exact level and after all of \(A\) are known. Its entries may depend on all those data without a geometric height penalty. What is not covered is a separate choice based on the **unknown companion** \(Q\) itself except through a single size-bounded menu for the whole \(P\)-roster. The genuine tangent cases \(\tau=0,1\) and the branch at infinity are already globally paid by the [fixed coefficient cuts](algebraic-secant-coefficient-cuts.md); a line contained in the cubic score surface has \(C=0\) as well. No new tangent bound is asserted.

Sum (2) over the at most \(n^4\) true sources. More locally at an exact \(c\) the bound on good sources is \(M^{o(1)}N_c\min(N_c,J nM^{1/6})\), where \(N_c\) is the actual row count. When \(M\asymp n^2\), the new loss is \(n^{1/3}\), and the whole claim is a late exact-menu receiver, not a new unrestricted eighth-moment estimate.

## 2. Near-maximal affine denominators on every recut of the same octet

Use the two-parameter identity from the [all-recut field witness](https://github.com/Su-long-ai/math/blob/a3e914f046087baa387d1ec7f8cdaf94d3628baf/notes/support-all-recuts-disparate-gap-fields.md). The actual positive plus and minus rows are
\[
 (10v-w,21v+6w,22v+8w,24v+3w),\qquad
 (13v+5w,31v+8w,v+5w,14v-2w).
\]
Their cube sums agree identically, with value \(34733v^3+24438v^2w+7170vw^2+754w^3\). For any of the 72 unoriented balanced recuts/matchings, put signs into the two coordinates on each negative shore. Write \(D=Q-P\), \(C=\sum D_i^3\), \(N=3\sum P_i^2 D_i\). The true secant factorization is \(s(s-1)(Cs-N)\), hence \(\tau=N/C\) when \(C\ne0\). \(C,N\) are now binary homogeneous cubics in \(v,w\).

The accompanying exact certificate lists the recuts by choosing two plus coordinates containing the first plus, choosing two minus coordinates for the same actual quartet, and making the two independent cross matchings. For **all 72**, \(C(1,0)\ne0\) and the homogeneous Sylvester determinant of \(C,N\) is nonzero. For the first recut the coefficients, ordered in \(v^3,v^2w,vw^2,w^3\), are
\[
 C=(-1458,288,-2034,-198),\quad N=(3657,6264,-252,-111),
\]
with determinant \(14053948174360760472\) in the certificate convention. Nonzero homogeneous resultant means the two cubics have no common projective zero. In the two affine charts their Bézout identities imply that on every **primitive** integer \((v,w)\) the common divisor \(\gcd(C(v,w),N(v,w))\) divides the fixed absolute determinant (the reciprocal chart has the same determinant up to sign). For each prime use the chart in which the corresponding parameter is a unit; this bounds the full valuation, not just the radical. Likewise \(g=\gcd_i D_i\) divides that common divisor, since \(g^3\mid C\) and \(g\mid N\). Writing \(\tau=a_0/b_0\) in lowest terms, \(b_0>0\), gives
\[
 b_0=\frac{|C|}{\gcd(C,N)},\qquad
 \operatorname{den}_{\rm aff}(R)=\frac{b_0}{\gcd(b_0,g)} .
\tag{3}
\]
The second is the common reduced denominator of \(P+(a_0/b_0)D\), not the product of separate coordinate denominators.

Take \(v\asymp H\) and \(w/v\) in a fixed small positive interval. Shrink that interval so all 72 \(C\)'s stay macroscopic and avoid every root of any proper subsum or repeated-root polynomial. The latter finitely many polynomials are nonzero, as checked in the original identity and verified on actual parameters in the certificate. Then both denominators in (3) are \(\asymp H^3\) for **every** such primitive pair and every recut. This matches the upper order from the scalar numerator and cubic denominator. No small-denominator recut is forced on this actual set of records.

There are \(\gg H^2\) primitive pairs in that fixed angular strip at \(H\le v\le 2H\), by the elementary Möbius coprimality count. Partition into squares of side \(\asymp\sqrt H\); some square contains \(\gg H\) good pairs. Put every physical root value from that square's good pairs into the same alphabet \(A\). Each of the eight linear forms takes \(O(\sqrt H)\) integer values, and two linearly independent forms recover the actual parameter pair. Thus \(n\asymp\sqrt H\) and these give \(\Omega(n^2)\) distinct genuine proper octets at \(M\asymp H\). The strong all-recut geometric statement is not a claim that these octets carry fifth-scale mass.

## 3. Many different secant labels at the very same exact level

Take the true \(c=2\) fixed-level rows from the [quadratic gap-field receiver](https://github.com/Su-long-ai/math/blob/27e7e5f2775fbbc62790c5a0114255b381895e9a/notes/support-fixed-c-quadratic-gap-field-receivers.md), here ordered as
\[
   P(s)=(21s^3+1,\,9s^2;\,21s^3-1,\,15s^2).
\]
The first opposite chord scores \(2646s^6+2\), and the other is \(-2646s^6\). Match coordinatewise with \(Q=P(v)\), at that **same** original \(c=2\). The cubic-growth gaps of the two opposite slots coincide, so their contributions to \(C\) cancel exactly. Calculation gives
\[
 C=-2646(v^2-s^2)^3,\qquad
 N=2646s^3(v-s)^2(2v+s),\qquad
 \tau=-\frac{s^3(2v+s)}{(v-s)(v+s)^3}.
\tag{4}
\]
For \(v/s>1\), this is a strictly increasing function of \(v/s\) (differentiate the log of its negative). On \(m\le s\le 2m,\ 3m\le v\le4m,\ \gcd(s,v)=1\), the ratios \(v/s\) are all distinct. In (4) the numerator is prime to \(v+s\); its gcd with \(v-s\) is at most 3. Hence \(b_0\asymp m^4\). The actual common gap gcd is \(3|v-s|\gcd(7(v^2+vs+s^2),v+s)\), between \(3|v-s|\) and \(21|v-s|\), and \(|v-s|/\gcd(3,|v-s|)\) divides \(b_0\). By (3), \(\operatorname{den}_{\rm aff}(R)\asymp m^3\).

Only \(O(m)\) parameter pairs can fail properness or full privacy. Each possible repetition is a nonzero polynomial. A nonempty proper signed subset of a *single* row has nonconstant score: either its leading \(s^9\) remains, or its \(s^6\) coefficient is nonzero (the three possible contributions \(2646,729,-3375\) cancel only together). For a two-row signed subset, independent variables \(s,v\) force both partial row polynomials to be constant if their difference is identically zero. This can only happen for two empty rows or two full rows. The fixed-degree Cartesian zero bound now verifies the \(O(m)\) exception count. The true \(\Omega(m^2)\) pairs therefore give that many distinct labels, and averaging over \(s\) gives some actual whole \(P(s)\) with \(\Omega(m)\) proper companions of distinct labels. The unpadded alphabet uses \(\asymp m\) actual roots and height \(\asymp m^3\); pad it by arbitrary extra unused values (including 1) to cardinal \(n\asymp m^{3/2}\) without increasing the height scale. The original witness records are unchanged. This gives actual powers, but does not make these particular level-\(2\) rows a deep excessive roster.

## 4. Exact finite check and limits

The [BigInt certificate](../experiments/support-original-secants-owner-menu.js) tests the 72 resultant determinants, 10,008 actual recuts with exact \(c\), both exact secant equations and common affine reduction, and independent proper raw subsums. The first fixture's common affine denominator runs from 193,009,163 to 41,081,984,898 at \(400\le v<440\); a separate fixed nonpure \(x^3-748x\) collision at \(c=2448\) gives \(\tau=-395/188\) and common denominator 94. Another independent actual \(c=2\) roster tests formula (4), distinct ratios and affine denominator bounds: all 362 rational labels are different and proper, with up to 24 for one whole owner. [Actions PASS at the exact tested code commit](https://github.com/Su-long-ai/math/actions/runs/48874940206/job/150301025647). All computations are finite regression evidence for the specified identities, not estimates of relative frequencies on a hypothetical excess input.
