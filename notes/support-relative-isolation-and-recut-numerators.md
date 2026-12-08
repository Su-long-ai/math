# Relative raw isolation and simultaneous true reduced-numerator lower bounds

**Unrestricted scalar eighth moment OPEN.** These are near-full original positive-weight structural cuts on a hypothetical minimal counterexample. The relative interval argument uses the *stronger coefficient-uniform affine-height* problem, not a fixed nonpure-polynomial height induction under translation. The coupled numerator product statement works on either of the already established minimal regular stocks. No small list of large numerators is asserted.

## 1. Relative interval exclusion on a least affine-height counterexample

For a primitive integral cubic \(F\) and a finite alphabet \(A\) in one actual monotonicity/curvature sector, write \(n=|A|\),
\[
 W=\operatorname{diam}A,\qquad Z=\operatorname{diam}F(A),\qquad H=\max(2,W,Z),
 \qquad T=\left\|\sum_{a\in A}e(\alpha F(a))\right\|_8^8.
\]
Fix \(\eta>0,K\ge1\). If \(T\le K H^\eta n^5\) fails in the coefficient-uniform class, choose a failure of least integer \(H\), as in [the affine-height checkpoint](../checkpoints/original-uniform-general-cubic-critical-denominator-descent.md). All smaller-height alphabets satisfying the same sector conditions obey that same conjectured inequality with the same \(K,\eta\). We do not start a new minimization separately for the clipped intervals or change the polynomial at all. The original weights are nonnegative and at most one on each ordered physical record.

Fix \(0<c<1\). Partition the real raw span by intervals of length \(\ell=W n^{-c}\); use the overlapping doubles \(I_j=[\min A+j\ell,\min A+(j+2)\ell]\). Each real coordinate belongs to at most three such doubles, and any two raw roots within \(\ell\) are together in one. Intersect with \(A\); no other roots are inserted. Denote \(B_j=A\cap I_j\), \(n_j=|B_j|\), \(F_j=\sum_{x\in B_j} e(\alpha F(x))\). On the global raw span the derivative is \(\ll Z/W\): subtract \(F(\min A)\), scale the interval to \([0,1]\), and interpolate the degree-three polynomial at four equally spaced fixed nodes. Monotonicity bounds all four values by \(Z\). This proves
\[
        \max(2,\operatorname{diam}B_j,\operatorname{diam}F(B_j))
            \le \max(2,C H n^{-c})<H
\]
for large \(n\), uniformly even at a real critical endpoint. The bound is \(O(Hn^{-c})\) since \(H\ge n-1\).

Apply minimality, then Hölder for the **one true exact signed integral** with the two indicated slots restricted to \(B_j\) and the other six still in \(A\). Positivity of the Fourier count means arbitrary previously imposed positive substock weights \(\le1\) are bounded by this unmasked integral. The two actual signs affect conjugations only, and its absolute value is at most \(\|F_j\|_8^2 T^{3/4}\). Consequently
\[
 \begin{split}
 W_{\rm close}
 &\le \sum_j \|F_j\|_8^2 T^{3/4}\\
 &\ll K^{1/4}H^{\eta/4}n^{-c\eta/4}T^{3/4}\sum_j n_j^{5/4}
 \ll n^{-c\eta/4}T .
 \end{split}                                                       \tag{1}
\]
The last step is \(\sum_j n_j^{5/4}\le n^{1/4}\sum_j n_j\ll n^{5/4}\), and the strict counterexample lower bound. There is **no factor for the number of intervals**, nor an additional square-root count of possible roots. Apply (1) to the 28 actual slot pairs. On the remaining original near-full stock, every pair has raw separation \(>Wn^{-c}\).

The same gives actual score separation \(\gg Zn^{-3c}\). In fact for any subinterval \(J\) of length \(s>0\) in the source raw span, three-point interpolation of the quadratic \(|F'|\) on \(J\) gives \(\sup_{\rm span}|F'|\ll (W/s)^2\sup_J|F'|\); nonnegativity and the fixed-degree derivative bound on \(J\) give \(\int_J|F'|\gg s\sup_J|F'|\). Thus \(|F(x)-F(y)|\gg Z (|x-y|/W)^3\) on the genuine sector. This is not a lower bound for the recut level, which is a signed sum of score gaps.

For the **fixed pure-cube only** least-height statement, replacing a distant short interval by one near zero changes \(X^3\) after recentering. Equation (1) is not a fixed-pure claim. The argument for the numerator product below does not need it.

## 2. Pay the visible cofactor part at the actual gap, not just the actual root scale

We use the proof of the [blocked actual cofactor cutoff](../checkpoints/original-twelve-isolated-physical-chord-packets.md), preserving its genuine five-root projection. A target chord is \((h,z)\); the opposite named quartet is any actual 2+2 outside it, fixing an exact target level shared by \((h,z)\) and the remaining chord. Read the actual \(h\), leave \(z\) and those two complementary roots unread. The vocabulary may depend on those five genuine visible roots, may include the fixed derivative/critical polynomials at \(h\), and has \(o(\log n)\) primes uniformly. Write \(D_0\) for the **entire** part of \(|Q(h,z)|\) supported on that vocabulary, including all its prime powers.

A useful refinement replaces the old positional upper scale by the actual dyadic raw gap \(\rho\le |h-z|<2\rho\). For a fixed visible \(h\), both signs of the unknown gap leave at most two literal intervals for \(z\), each of length \(O(\rho)\). If only one oriented sign is being counted, use its one actual interval. No same-residue density approximation is involved. The count price is therefore
\[
       D_0\ge \rho n^{-\tau}\quad\Longrightarrow\quad
                  W_{\rm bad}\ll L n^{5+\tau+2u}
\]
on the corresponding regular least-example stock (with the \(L\) dyadic count included). Indeed a polynomial-height \(D_0\) supported on the early vocabulary has only \(L\) possibilities, regardless of its full exponents. The verified one-oriented receiver in the uniform regular case gives \(L\) residue classes of pitch \(\ge D_0/n^u\); in the pure fixed regular case use \(\ge D_0/(3n^{2u})\) as in the blocked-cut checkpoint. Intersecting each class with the actual intervals leaves at most \(L n^{\tau+2u}\) mates. The remaining nonzero exact signed binary score comes with only \(L\) true pairs by the ordinary difference divisor bound. There are only \(n^4\) opposite physical quartets and \(n\) actual exposed heads. Original weights do not increase this count. The derivative regularization itself has the original power-saving price from the stated minimal formulation.

Thus for any fixed finite list of such genuine recuts and vocabularies, if \(\tau+2u<\delta\) on excess \(T\ge n^{5+\delta}\), almost all original weight satisfies
\[
                         D_0<\rho n^{-\tau}\le |h-z|n^{-\tau}.     \tag{2}
\]
This uses only the actual dyadic raw gap for interval length; there is no sign, hidden-root, or label transfer. A zero binary difference is excluded by injectivity and distinctness of the relevant physical roots.

## 3. Both literal reduced recuts, with no extra names

Fix four indicated true roots \((a,b;c,d)\) from the original signed octet (two positive, two negative). Write their two positive absolute raw products and the true cofactor products
\[
 M_0=|(a-c)(b-d)|,\quad M_1=|(a-d)(b-c)|,\quad
 P_0=|Q(a,c)Q(b,d)|,\quad P_1=|Q(a,d)Q(b,c)|.
\]
The literal crossed-gap/cofactor ratios have absolute values \(M_1/P_0\) and \(M_0/P_1\). Let \(u_0,u_1\) be their positive reduced numerators. Constant normalizing factors such as \(-12\) only change harmless fixed constants.

For \(Q(a,c)\), choose its true visible outside quartet to include \(b,d\) plus one remaining positive and one remaining negative slot outside the indicated four. This genuinely leaves \(c\) hidden along with one complementary chord, while the already read \(a\) is the head. If \(p\mid M_1\) and \(p\mid Q(a,c)\) then either \(a=d\bmod p\) or \(b=c\bmod p\). In the first case \(p\mid F(a)-F(d)\); in the second use \(F(a)=F(c)\bmod p\) to get \(p\mid F(a)-F(b)\). **Both nonzero integer score differences are readable at this same true five-root prefix.** Thus the *entire* \(M_1\)-supported part of \(Q(a,c)\) is bounded by the early vocabulary cutoff (2); we do not merely bound its radical. Its value is \(<|a-c|n^{-\tau}\). For \(Q(b,d)\), the analogous visible outside quartet includes \(a,c\), with actual head \(b\); use \(F(b)-F(c)\) and \(F(b)-F(a)\). The same reasoning with the two matchings switched gives both estimates for the other numerator. One takes a finite union of the genuine bad counts before using them simultaneously; no prime on one recut is substituted for another.

Therefore on the common original good stock,
\[
       \gcd(M_1,P_0)\le M_0 n^{-2\tau},\qquad
       \gcd(M_0,P_1)\le M_1 n^{-2\tau},
\]
so
\[
         u_0\gg n^{2\tau}\frac{M_1}{M_0},\qquad
         u_1\gg n^{2\tau}\frac{M_0}{M_1},\qquad
         u_0u_1\gg n^{4\tau}.                                  \tag{3}
\]
The reciprocity is of the two **true raw products** \(M_1/M_0,M_0/M_1\); it does not say the two reduced fractions \(\mu\) are reciprocals, or impose a common prime bank. This proves a polynomial lower bound for at least one reduced numerator in the fixed-pure *or* uniform minimal stock without any relative-scale assumption or leading-term approximation to \(Q\).

In the stronger uniform subclass only, combine (1) and (3). All raw products of two actual differences lie between \(W^2 n^{-2c}\) and \(W^2\) on the same original good stock. Both true recut reduced numerators are then \(\gg n^{2\tau-2c}\), not merely their product. Take \(0<c<\tau\) for a positive power. This excludes genuinely simultaneous small *integer numerator* forecasts, but supplies neither a bound on their name menus nor a signed above-self signal.

A scope distinction with the [Pell local model](support-pell-sector-private-denominator-names.md) is useful. Its displayed \(e\asymp U^4\) family has all absolute gaps \(\gg n^{8/7}\) and passes the pairwise derivative screen, yet the shortest gap is smaller than the global raw span by a fixed power; it is then deleted by (1) for sufficiently small \(c\). The same local construction can instead set \(U=\lfloor e^{1/K_0}\rfloor\) with any large **fixed** \(K_0\): its proof needs \(e\gg U^4\) and polynomial relation, not \(K_0=4\). With critical padding \(n\asymp U^{(K_0+3)/2}\), its ratio is only \(n^{-6/(K_0+3)}\), so any predeclared \(c>0\) can be evaded by choosing \(K_0>6/c-3\), at the cost of shrinking its proved menu exponent to \(2/(K_0+3)\). This observation is about the same local family, not a proposal for a global excess stock.

[Exact physical regression](../experiments/check_visible_raw_numerator_support.js): 6,048 genuine private nonzero-level octets across four primitive cubics, 24,192 early-supported-part implications, 4,944 octets with nontrivial blocked parts, and 6,048 exact product inequalities. The numerical cases check the literal support and reduced-fraction algebra, not minimality, weight transfer, or an asserted proof of E8.
