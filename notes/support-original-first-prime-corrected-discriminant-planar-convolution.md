# A square-root planar convolution on the original first prime: the actual corrected quartic sign at unequal raw scores

**Proved, with the old large prime and old row weights.** The previous [raw Jacobi sieve](support-raw-endpoint-chaos-offset-jacobi-sieve.md) works on one fixed target score and handles the literal resultant \(K\); on a shifted score plane the true lifted quartic instead has \(K^\dagger=K+hL/3\). Here the genuine corrected discriminant sign is a translation kernel on the full two-dimensional ordinary-moment plane. Its additive Fourier coefficients are \(O(p)\) on a plane of \(p^2\) points. Neither the source nor the target has to be in any fixed raw-score plane. This yields a power saving in every thick old first-prime fixed-level **Cartesian** cell, on the actual prime that already carries the first row, with no new tag or random shift. It is not an upper for entrywise multiplication by the entire old \(H,Q\) phase, or a proof that that phase forces a large value of this particular sign.

## 1. The original physical observable

Use \(f(X)=X^3+\kappa X\) in the true affine-depressed coordinates. For the two genuine upper pairs \((x,u)\), \((a,b)\) of old ordered records set
\[
 m_1=(x+u,x^2+u^2),\qquad m_2=(a+b,a^2+b^2),\qquad (L,U)=m_1-m_2 .
\]
Let \(h=f(x)+f(u)-f(a)-f(b)\) and \(K=(x-a)(x-b)(u-a)(u-b)\). The [exact quartic identity](support-native-rainbow-nonpure-j-disc-holonomy.md) gives
\[
 \Lambda=(L^2+2\kappa)^2+3U^2=12(K+hL/3)+4\kappa^2 .
\]
Thus the splitting/discriminant sign of the lifted smooth quartic is \(\chi(-(\Lambda-4\kappa^2))\), on the original root-scale prime even when \(h\not\equiv0\). If \(\kappa\ne0\) the other factor in the squareclass of \(j\) is \(3\Lambda-16\kappa^2\); the two **individual** factors have the same Fourier bound below. No bound for their entrywise product is inferred by multiplying operator norms. The pure case \(j=1728\) still has a nonconstant discriminant/twist sign. The lower binary side of the same two old records has the same statements with its own moments.

## 2. Complete planar estimate, with all additive frequencies and degeneracies

For an odd prime \(p>3\), let \(\chi\) be its quadratic character extended by zero. Put
\[
 K_c(l,y)=\chi((l^2+2\kappa)^2+3y^2-c).
\]
For every \(c\in\mathbf F_p^\times\), and also for \(c=\kappa=0\),
\[
 \boxed{\quad \max_{\xi,\eta\in\mathbf F_p}
 \left|\sum_{l,y}K_c(l,y)e_p(\xi l+\eta y)\right|\le 9p. \quad}                 \tag{1}
\]
In particular take \(c=4\kappa^2\) or \(16\kappa^2/3\). When \(\kappa\) reduces to zero, both specialize to the pure case. The argument does not need the separate case \(c=0,\kappa\ne0\).

Write \(g(l)=(l^2+2\kappa)^2-c\). At \(\eta=0\) the \(y\)-sum is \(-\chi(3)\) if \(g(l)\ne0\) and \((p-1)\chi(3)\) otherwise. At most four exceptional \(l\)'s give (1), including \(\xi=0\). For \(\eta\ne0\), expand the quadratic character by the quadratic Gauss sum and perform the \(y\)-sum by completing the square. The two Gauss constants cancel:
\[
 \widehat K_c(\xi,\eta)
 =\chi(3)\sum_{v\ne0,\ l\in\mathbf F_p}
 e_p\!\left(vg(l)+\xi l-\eta^2/(12v)\right).
\]
The \(l=0\) line costs at most \(p-1\). For \(v,l\ne0\) apply [Denef–Loeser, *Weights of exponential sums, intersection cohomology, and Newton polyhedra*, Theorem 1.3(a,b) and §1.4](https://webusers.imj-prg.fr/~francois.loeser/inv91.pdf). Their normalized volume gives the sole potentially nonzero compactly supported cohomology dimension; the weights are \(\le2\). The stronger purity assertion requiring the origin in the interior is **not** used.

In coordinates (power of \(v\), power of \(l\)), the exponents are \((1,4),(1,2),(1,0),(0,1),(-1,0)\) when their coefficients are present; take their convex hull together with zero. The polygon has full dimension and normalized area at most eight. The \((0,1)\) term, if present, is inside: removing it at \(\xi=0\) creates no new bad face. One non-origin side joins \((-1,0)\) to \((1,4)\) and has a nonvanishing logarithmic \(l\)-derivative \(4 v l^4\). The other possible non-origin side on \(v\)-exponent 1 is \(v g(l)\) (with absent zero leading/lower coefficients suppressed). Its log gradients cannot simultaneously vanish: for \(c\ne0\) all nonzero roots of \(g\) are simple, and for \(c=\kappa=0\) it is a monomial. The horizontal bottom, if present, contains the origin. Every other side not yet listed contains the origin; nonorigin vertices are single nonconstant monomials with some exponent prime to \(p\). This checks nondegeneracy at infinity for the precise parameter ranges in (1). The torus sum is \(\le8p\), proving (1).

Consequently convolution by this actual kernel on \(\ell^2(\mathbf F_p^2)\), with unnormalized counting, has norm at most \(9p\), by Fourier diagonalization. Smooth-live tests deleting any fixed bounded menu of \(\Lambda\) values preserve \(O(p)\): each level-set kernel has at most \(2p\) nonzero entries on the translation plane, and its \(\ell^1\)-bound suffices. Thus the smooth observable itself, not just an arbitrary extension across singular quartics, is available. The constant \(9\) is only for the untrimmed kernel.

There is also a uniform \(O(p)\) proof for **every** \(c\), including \(c=0,\kappa\ne0\), if that shift is useful. After the same Gauss calculation let \(b=-\eta^2/12\ne0\). On \(g(l)\ne0\) the \(v\)-sum is, up to trace sign, the rank-two Kloosterman trace at \(bg(l)\). Use [Katz, *Gauss sums, Kloosterman sums, and monodromy groups*, Thm 4.1.1 and local monodromy](https://web.math.princeton.edu/~nmk/Katz-GKM.pdf): the unnormalized sheaf is pure of weight one, tame at zero, with two slopes \(1/2\) at infinity. The degree-four polynomial pullback has tame ramification of index four at infinity (\(p>3\)); its two slopes there become 2. Twisting by \(e_p(\xi l)\), which has slope at most 1 there, leaves these slopes unchanged, gives Swan conductor 4 and no geometric coinvariants, hence no compactly supported degree-two term. At the \(m\le4\) distinct geometric zeros of \(g\), there is only tame ramification. The Euler characteristic formula on the affine line with those points removed bounds the compactly supported degree-one dimension by \(2(m-1)+4\le10\); the weights are at most two. At each omitted rational zero the \(v\)-sum is exactly \(-1\). Thus the absolute bound is \(10p+4\) uniformly. This extension does not assert joint planar bounds for arbitrary products of shifted kernels.

## 3. Pullback to the actual fixed-\(p,t\) cell

Use a true fixed first-prime old mask from the [original native corpus](support-native-target-voltage-rainbow-transverse-trace.md) and a fixed exact vertical level \(t\). For every actual four-root record \(i\) take the upper pair-moment residue \(m_i\) at that very prime \(p\). The two moments recover an unordered residue pair, so original raw-root injectivity reads both physical integer roots. Their numerical upper score and \(t\) fix the lower score. On the genuine live nonzero binary-score chart the lower pair then has only \(D=M^{o(1)}\) true lifts. Ordered roles cost at most a fixed factor, hence there are \(O(D)\) genuine old vertices per \(m_i\), and analogously on a second shore or if using lower pairs. Do not infer this on an unrestricted exact zero-score opposite lane.

For arbitrary positive original vertex weights let \(B_S=\max_m\sum_{i:m_i=m} b_i,\ B_T=\max_m\sum_{v:m_v=m}b_v\). For the actual Cartesian matrix
\[
 M_{iv}=\sqrt{b_i b_v}\,K_c(m_i-m_v)
\]
the fold operators have norms at most \(\sqrt{B_S},\sqrt{B_T}\). Thus for every input and output, not merely for a Fourier test or for complete raw support,
\[
 \|M\|_{\rm op}\ll p\sqrt{B_S B_T}.
\]
On the original pad with individually comparable \(b_i=n^{-3+o(1)}\), this is at most \(p n^{-3+o(1)}\). A thick shore size \(N_t\ge n^{1+\alpha}\) at \(p\asymp n\) has unsigned scale \(N_t n^{-3+o(1)}\), giving a genuine \(n^{-\alpha+o(1)}\) gain on comparable shores. In the symmetric case \(\|M\|_{S_4}^4\le \|M\|_{\rm op}^2\|M\|_{\rm HS}^2\ll p^2 B_S B_T W_S W_T\), where \(W_S=\sum_i b_i\), \(W_T=\sum_v b_v\). In particular the two signs of a smooth tested discriminant are balanced to power accuracy against vertex-separable positive weights on such a full cell (discard its zeros as above).

The usual fixed-degree \(O(nD)\) conflicts per row **and** per column may also be deleted at the above pad without changing the exponent: apply the Schur bound to their absolute difference, of norm \(\ll nD\max_i b_i\). For example a shared literal root costs one free root for its paired endpoint and a fixed opposite binary score, and \(p\mid h\) costs the \(O(nD)\) same upper score-residue targets at this prime. A more general coupled mask must itself prove such degrees, or prove another suitable operator bound. In particular the union of selected second-prime edges, the least-prime assignment, or the product of this kernel with an arbitrary entrywise old relative \(H,Q\) is not licensed by this result. This is a direct \(p\)-native calculation on a genuine first-stage corpus; separate positive-to-signed transfer is still required for a main contradiction.

## 4. Additional true one-target-score sieve, now for corrected signs

At a nonzero fixed **raw target** score \(D\), its ordinary sum \(s=a+b\ne0\) determines the actual unordered binary pair if present, with square sum \(T_D(s)=(s^2-2\kappa+2D/s)/3\). For an arbitrary raw source with upper moments \((S,A)\), put
\[
 B_A(s)=s^3-(3A+2\kappa)s+2D,\qquad
 P_{S,A,c}(s)=B_A(s)^2+3s^2[((S-s)^2+2\kappa)^2-c].
\]
This is exactly \(3s^2(\Lambda-c)\) at the true target. Its leading coefficient is \(4\), a square, and constant term \(4D^2\ne0\). Any fixed bounded nonempty product over distinct \(c\)'s can use the weighted even-moment conclusion (1) of the [raw-endpoint chaos note](support-raw-endpoint-chaos-offset-jacobi-sieve.md), uniformly in the number of different source scores. Here is why squareclass fibre multiplicities remain bounded even though the old raw-cubic factorization need not hold.

For a geometric nonzero odd branch root \(\alpha\) of a row, a candidate source lies on one of the boundedly many curves
\[
 3(A-T_D(\alpha))^2+((S-\alpha)^2+2\kappa)^2-c=0
\]
in \((S,A)\). For \(c\ne0\) it is geometrically irreducible: the two distinct shifted quadratics \((S-\alpha)^2+2\kappa\pm\sqrt c\) have disjoint roots, at least one with simple roots. For \(c=0\) these curves split into two distinct parabolic graphs. Curves for distinct \(\alpha,\beta\), with arbitrary \(c,c'\), share no component: irreducible quartics are distinguished by their \(S^3\) coefficients; in the split cases compare the quadratic and linear coefficients of the parabolas. A nontrivial class of a row of even degree with square leading coefficient has at least two distinct finite odd roots. Bézout at any two such roots gives boundedly many possible source moments and hence actual residue pairs.

For the trivial class first consider one \(c\). A polynomial square would have a root \(W(s)\) with leading term \(2s^3\), and
\[
 (W-B_A)(W+B_A)=3s^2[((S-s)^2+2\kappa)^2-c].
\]
Both factors are cubics with leading coefficients 1 and 3, respectively, and one has nonzero constant term \(\pm4D\). Its three roots are selected with repetition from \(S+d_j\), where the \(d_j\) are at most four fixed constants depending only on \(\kappa,c\). Thus a bounded list of monic cubics in \(S\), each prescribed a fixed nonzero constant up to known scalar, gives \(O(1)\) candidate \(S\). At each \(S\) the finite factorizations with fixed leading coefficients read \(B_A\) and thus \(A\). This accounts also for \(S=0\) and collisions among branch points. For multiple distinct \(c\)'s the individual row polynomials differ by a nonzero scalar times \(s^2\) and have nonzero constants; hence they are pairwise coprime. A square product requires each to be a square, already bounded. This proves the needed class multiplicity, including trivial rows. With normalized monic row polynomials the Walsh/Weil proof applies verbatim. For \(\kappa\ne0\), e.g., the two factors of the numerical \(j\) squareclass can **jointly** be tested on this one-target-score subdomain; this is not the planar convolution theorem for their product.

[Exact replay](../experiments/check_support_corrected_moment_fourier.js) checks 2,327,392 actual endpoint quartet/level evaluations (2,240,008 have unequal raw scores) and the Gauss reduction at all 16,725 frequency configurations sampled, across nine primes including split/inert and pure/nonpure cases. The observed maximum Fourier magnitude divided by \(p\) was \(4.684\), below the proved bound nine; the unshifted bare sign and corrected sign disagree on many genuine offset tuples. The finite ranges do not substitute for the toric proof. No unrestricted scalar proof is claimed.
