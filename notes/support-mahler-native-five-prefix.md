# A genuine private three-root petal book over five exact roots at critical height

Five actual raw roots plus a native measuring prime \(q\) and the **order** \(P\) of the calibrated original phase do not determine a subpower number of physical completions. There is a genuine pure-cubic fixed-five-prefix example, with \(M\asymp n^2\) and all eight raw endpoints of order \(M\), where the same old \(q\asymp n^{1.01}\) and its prime \(P>q^{0.60}\) support \(\gg n^{0.096}\) fully private true completions. Even more strongly the lower is the natural sampling size \(\Omega((P/q)n^{1/2})\). The calibration's small exact \((q,V)\)-fibre is not contradicted; distinct torsion values were not given. No excess \(E_8\) assumption, common 70-core, degree-free curve escape, or global lower is asserted.

## Explicit true prefix and primitive three petals

For an integer \(m\to\infty,\ 3\mid m\), put \(h=m^4,\ b=h/9\). The [Mahler identity (1936), equation (2')](https://carmamaths.org/resources/mahler/docs/040.pdf#page=3), homogenizing (2), gives for every integer \(w\)
\[
 X_w=9w^4,\quad Y_w=h-9mw^3,\quad Z_w=3m^3w-9w^4,\qquad
 X_w^3+Y_w^3+Z_w^3=m^{12}.
\]
The first coefficient in the scan of (2') is normalized here using (2), and the resulting polynomial identity can also be checked directly. For \(w_0=m/3\), the triple equals \((b,6b,8b)\). The identity \(1^3+12^3=9^3+10^3\) gives the ordered scalar solutions
\[
 X_w^3+Y_w^3+Z_w^3+(12b)^3=(9b)^3+(10b)^3+(6b)^3+(8b)^3,\qquad m/10\le w\le m/5. \tag{1}
\]
So the true five-prefix is \((+12b;-9b,-10b,-6b,-8b)\). The ranges divided by \(h\) of the three moving coordinates are contained respectively in \([0.0009,0.0144]\), \([0.928,0.991]\), \([0.2991,0.5856]\), mutually disjoint and disjoint from the fixed roots. Each moving coordinate is strictly monotone in \(w\) on that interval (the three derivatives have signs \(+,-,+\)). Hence the \(\asymp m\) triples are wholly raw-disjoint from one another and from this fixed prefix. All eight roots are \(\asymp h\), in a fixed absolute constant-size multiplicative band. If primitive exact root gcd is desired, taking \(m=3\ell,\ \ell>3\) prime guarantees the raw root gcd of each octet is bounded (the common divisor of the five fixed roots divides \(b\), and \(X_w=9w^4\) has \(\ell\)-valuation zero, and \(v_3(b)=2\)). This is not a claim of a hereditary affine normalization on a global energy counterexample.

Take \(A\) to contain these genuine roots and, for the critical height example, also \(m^2\) points \(2h+m^2 j\), \(1\le j\le m^2\), disjoint from all octet roots. Then \(n\asymp m^2\), \(M=3h\asymp n^2\), \(R_0\asymp n^{1/2}\) private completions of this one prefix. Without the padding the example has \(R_0\asymp n\) at \(M\asymp n^4\).

In the original grouping \(a+e=c+d\) use
\[
 a=X_w^3-(9b)^3,\qquad e=Y_w^3-(10b)^3,\qquad
 c=(6b)^3-Z_w^3,\qquad d=(8b)^3-(12b)^3 .
\]
This is a single fixed physical orientation for every \(w\), with no synthetic scores. Each nonconstant score is a polynomial of degree at most 12 in \(w\). Any signed sum/difference of two distinct scores is nonconstant, except that comparisons with the constant \(d\) are just a nonconstant polynomial plus a constant. In detail, the only two moving cubic-score polynomials of equal degree 12 are built from \(X_w^3,Z_w^3\); their potentially cancelling leading terms leave the cubic of \(Y_w\) up to a constant by the Mahler identity. That latter polynomial has degree 9, not zero. Thus exact score aliases can remove \(O(1)\) values of \(w\) before the prime is measured. Each score is nonzero (alternatively the separate value ranges enforce this).

## Choosing one native prime before the calibration

Use the truly large-order shifted-prime construction from [the original large-order note](https://github.com/Su-long-ai/math/blob/2e11cdc6693f4903b2235c7a618839060a48489b/notes/original-large-order-hereditary-field-dispersion.md): for \(Q=n^{1.01}\) there are \(\gg Q/\log Q\) actual \(q\asymp Q\) with a prime \(P>Q^{0.60}\) dividing \(q-1\). Only this prime fact is used, not a complete-product lower applied to a singleton row. For each actual octet from (1), any failure of global \(A\)-score uniqueness of one of its raw endpoints at \(q\) attaches \(q\) to one of \(O(n)\) nonzero cube-score differences. Each difference (of polynomial integer height in \(n\)) has \(O(1)\) such broad prime divisors. Likewise every nonexact \(\pm\)-score alias or fixed \(K_0\)-unit failure attaches to one of \(O(1)\) nonzero polynomial-height integers for the octet. Summing over all candidates gives a choice of one actual \(q,P\) at which \(1-o(1)\) of the \(R_0\) genuine physical completions have each of these properties. The padding is included in the raw uniqueness test.

For that specified \(q,P\), choose the same literal phase
\[
 V(w)=\prod_{j=0}^r
 \frac{\rho_{K_j}(a)\rho_{K_j}(e)}{\rho_{K_j}(c)\rho_{K_j}(d)},
 \qquad \rho_K(x)=(K+x)/(K-x)
\]
as in the [five-raw calibration](https://github.com/Su-long-ai/math/blob/ec6b54614aaade4d4c6b2fc7b509563c360ad8fc/notes/original-simultaneous-five-raw-chord-phase-calibration.md). The fixed old \(K_0\) is large, and the other offsets are independent draws from the same kind of far polynomial-height intervals. For every live fixed completion, its individual \(\rho\)-ratio as a function of \(K\) has eight distinct simple divisor points. Expand the exact order-\(P\) indicator as the difference of subgroup indicators \(\mu_P\) and \(\{1\}\), with character coefficient \(\ell^1\) at most two; the zero extension imposes the unit gate. The character Weil bound and independence give each completion success probability
\[
 \frac{P-1}{q-1}+O_r(q^{-1}+(Cq^{-1/2})^r+q/n^{B_0}),
\]
where \(n^{B_0}\) is a lower bound on the interval lengths. The \(O_r(q^{-1})\) includes omitted singular points of the principal summand. Thus some *single global draw* keeps \(\gg R_0P/q\) genuine leaves. Indeed one can require in addition the simultaneous upper calibration in the 70-cut note (with any fixed requested slack): all its union-bound failures have arbitrarily small fixed-polynomial probability, contribute at most \(R_0\) each, and hence cannot account for this expected mass. This proves the claimed size, since \(P/q\gg Q^{-0.40}\), \(n^{1/2}Q^{-0.40}=n^{0.096}\). At no point are the prime, specialized offsets, or five-root anchor allowed to depend on the individual accepted completion.

The extra exact additive root sum, if supplied, does split this particular family: \(X_w+Y_w+Z_w=h+3m^3w-9mw^3\) strictly increases on the chosen interval, and its value mod \(q\) has at most three \(w\) residues because its cubic leading coefficient is nonzero mod \(q\) and the integer parameter runs over fewer than \(q\) values. Nor is this a high-degree carrier obstruction: the examples lie on Mahler's fixed-degree polynomial parametric curve. The point is that a pointwise receiver from **only** the five roots, original prime and order is necessarily insufficient even at critical height; an additional label must be literally supplied and paid. The distinct [five-scale all-70-cut construction](https://github.com/Su-long-ai/math/blob/e8f27784d65f4f88b1b1a64f6c76c69c4f3b80c6/notes/support-smooth-fifth-scale-all-seventy-cuts.md) concerns global stock, not this one prefix.

The [exact integer and field check](../experiments/support-mahler-native-five-prefix.js) verifies disjointness, full padded score isolation, all signed score classes and exact subgroup order on a single actual prime. At \(m=60\), \(n=3626,\ M=38880000,\ q=18059,\ P=9029\), three private completions of the same five roots have actual \(V=11653,503,1219\bmod q\), with the same offsets. The finite sample illustrates the data flow, not the exponent or the analytic calibration proof.
