# All straight physical line degeneracies: fourth scale in the native same-plane self-count

This strengthens the [native exact pitch cuts](support-native-exact-pitch-direction-cuts.md) on the original record count of [the two private fans](support-native-two-private-same-carry-matching-fans.md). The line here is between two **complete** four-root records at equal exact scalar, not the two single-record pitches between its shores.

For an actual first four-record with four distinct roots on the sufficiently far fixed positive monotonicity tail, at most six complex projective directions of straight affine lines through those roots lie entirely in its exact scalar level. For every other prescribed exact direction, there are at most two possible nontrivial partners at that same scalar. At \(M\ll n^2\) and \(p\asymp n\), **all** ordered physical pairs in these exceptional lines in the native self-count \((p,t,C)\) together cost only \(M^{o(1)}n^4\), even if no menu of directions is supplied. More generally the exceptional same-plane bound proved below is \(M^{o(1)}(n^4+n^2M)\), with the independent full-corpus cap \(M^{o(1)}n^5\) at polynomial height. The wide-row proof is counted after all true label attachments.

## 1. At most six entire lines through a fixed genuine anchor

Depress and divide the fixed polynomial to \(Z^3+\ell Z+\text{constant}\); denote the four actual depressed anchor coordinates by \(z_i>0\), and the original two plus and two minus signs by \(\epsilon_i\). The fixed initial tail can be lengthened to make the nonzero derivative and the strict monotonicity used below hold. For a putative nonzero direction \(v\), the three coefficients of change in scalar along the line are proportional to
\[
 L(v)=\sum_i\epsilon_i(3z_i^2+\ell)v_i,\quad
 Q(v)=\sum_i\epsilon_i z_i v_i^2,\quad
 B(v)=\sum_i\epsilon_i v_i^3 .
\]
An entire line requires \(L=Q=B=0\) in \(\mathbb P^3\); a line not entirely contained has at most two additional points at the anchor's scalar, by the actual scalar cubic having a known root at the anchor.

The restriction \(Q|_{L=0}\) has rank at least two: the ambient quadratic form is nondegenerate, and the radical of its restriction to a hyperplane has dimension at most one. If it is the union of projective lines over \(\mathbb C\), no such line is shared by \(B\). Indeed on a projective line in \(B=0\), the four coordinates restrict to four binary linear forms; the cubes of up to four pairwise nonproportional nonzero binary forms are linearly independent (Vandermonde for the degree-three Veronese map, with its infinity chart). Since the four forms span at least two directions, the only way their signed cubes can cancel is two clusters of two proportional forms. In each cluster \(v_j=\zeta v_i\) with \(\zeta^3=-\epsilon_i/\epsilon_j\), so \(|\zeta|=1\). To vanish also in \(Q\) the same pair must satisfy \(\epsilon_i z_i+\epsilon_j z_j\zeta^2=0\), forcing \(z_i=z_j\) on the positive tail, contrary to actual distinct roots.

If \(Q|_L\) is a smooth conic, its being a component of \(B|_L\) would give \(B=L A+Q R\), where \(A\) is quadratic and \(R\) linear. Rescale \(v_i=((3z_i^2+\ell)/z_i)u_i\), so \(L=\sum s_i u_i\), \(Q=\sum s_i u_i^2\), \(B=\sum s_i\mu_i u_i^3\), with
\[
 s_i=\epsilon_i(3z_i^2+\ell)^2/z_i,\qquad
 \mu_i=3+\ell/z_i^2.
\]
The absolute values of the \(s_i\)'s are pairwise distinct because \((3z^2+\ell)^2/z\) is strictly increasing on the fixed sufficiently far tail. Write \(R=\sum m_i u_i\). Setting all except \(u_i,u_j\) to zero, and imposing \(L=0\), gives
\[
 \frac{m_i}{s_i}-\frac{m_j}{s_j}
 =
 \frac{s_j\mu_i/s_i-s_i\mu_j/s_j}{s_i+s_j}
 =
 \frac{\mu_i}{s_i}-\frac{\mu_j}{s_j}
 -\frac{\mu_i-\mu_j}{s_i+s_j}.
\]
Cycling through three indices and multiplying by the three nonzero denominators shows that their three \((s_i^2,\mu_i)\) are collinear. For \(\ell\ne0\), set \(w=1/z_i^2>0\). Then \(\mu_i=3+\ell w\) and \(s_i^2=(3+\ell w)^4/w^3\), whose second derivative is \(108(3+\ell w)^2/w^5\). This function is strictly convex (the second derivative is positive except possibly at one point), precluding three distinct collinear points. If \(\ell=0\), the pair identity instead gives \(R\equiv 3\sum_i u_i\pmod L\). On three coordinates \(i,j,k\), the ordinary cubic Newton identity gives
\[
 B-3\Big(\sum u_i\Big)Q=3u_i u_j u_k(s_i+s_j+s_k)\qquad (L=0).
\]
Vanishing for every triple would force every three-index sum of \(s_i\)'s to be zero, impossible for four nonzero weights. This excludes the smooth-conic common component too. Bézout in the projective tangent plane gives the asserted at most six complex directions.

This proof is for **exact characteristic-zero directions of true integer records**. The convex step shall not be read as a nonpure finite-field statement.

## 2. Counting the exceptional lines without prescribing them

Let \(v\) be a primitive nonzero integer direction, \(H=\|v\|_\infty\). The number of directions of height at most \(2H\) that solve \(B(v)=0\) is \(H^{2+o(1)}\): for nonzero common score, sums of two integer cubes have a divisor-sized representation since their ordinary sum divides that score, and at zero the two cancellation lines cost \(O(H^2)\). This works with arbitrary signs of the integer direction coordinates.

For each fixed such direction \(v\), there are \(O(n^2)\) possible actual anchors satisfying both tangency equations \(Q=L=0\). Choose two indices \(i,j\) with both slopes nonzero and \(\epsilon_i v_i^3+\epsilon_j v_j^3\ne0\). These exist with at least three nonzero coordinates; if only two nonzero coordinates cancel as cubics, then \(|v_i|=|v_j|\) and \(Q=0\) would require \(z_i=z_j\) or opposite depressions, both excluded. One nonzero coordinate cannot solve \(B=0\). Fix the other two roots in \(n^2\) ways, solve \(Q=0\) linearly for \(z_j\), and substitute in \(L=0\). Its quadratic coefficient is \(3\epsilon_i v_i(1+(\epsilon_i/\epsilon_j)(v_i/v_j)^3)\ne0\), so there are at most two completions.

Consider a native same-plane self pair \((p,t,C)\), both records in the same actual noncentral binary pair-score plane at this prime. Choose its anchor; the native \(p\) has bounded choices as a divisor of the anchor's **nonzero** \(t\). Any actual partner on a line with direction \(v\) has integer displacement \(jv\) by primitivity, \(|j|\le M/H\). The direction remains nonzero mod \(p\), so at least one of the two shores is a nonconstant affine line in its two physical coordinates. Along it the binary cubic score cannot be identically equal to a noncentral value \(C\): comparing cubic and quadratic coefficients in depressed coordinates, a constant restriction with both variable slopes nonzero would have centered form \((u,mu)\) with \(m^3=-1\), and then its constant is exactly twice the depressed constant term of \(P\); a single nonzero slope cannot be constant. Thus there are at most three possibilities for \(j\bmod p\). For \(p\asymp n\) this is \(O(1+M/(nH))\) true partners per direction.

Summing over dyadic \(H\le n\) using the number of \(v\)'s and the \(n^2\) anchor bound gives \(M^{o(1)}(n^4+n^2M)\). For \(H>n\), instead use the at-most-six theorem at each of the \(n^4\) anchors and the same per-direction \(O(1+M/n^2)\) true partners. The same bound follows. The exceptional central \(C\) costs at most fourth scale without prescribing any geometry: for every prime, \(\sum_t a_C(t)^2\le D d_C^3\ll M^{o(1)}n^3\), summed over \(O(n)\) primes. Diagonal identical records are at most fourth scale directly. This proves the stated total on all exceptional lines, at arbitrary \(M=n^{O(1)}\); in particular it reaches fourth scale when \(M\ll n^2\).

The full original equal-\(t\) corpus, allowing different planes, has the independent exceptional cap \(M^{o(1)}n^5\) because there are at most six entire straight lines through the first record and at most \(n\) partners each. Thus an adaptive menu of \(J\) exact rational four-coordinate displacement directions per anchor, with its prescribed native prime and level, costs \(M^{o(1)}(n^4+n^2M+Jn^4)\) in the same-plane count, and \(M^{o(1)}(n^5+Jn^4)\) in the full original scalar count.

## 3. Exact carry of the physical transpose is *not* the prime attachment

Use the [true transposed lists](support-native-common-shift-complete-private-score-graph.md) \(g=(p,C,D_0,h)\), and vertex \(e=(U,V)\) satisfying the **same integer cross-plane shift** \(T(U)-T(V)=h\ne0\), with \(p\nmid h\). The entire-line proof holds on this exact \(h\)-level as well. Given a pair of actual vertices \(e,e'\), it is the generally different switching value \(\tau=T(U)-T(U')\ne0\) that has \(p\) as divisor. Hence all transposed pairs on these exceptional lines also cost \(M^{o(1)}n^5\) at arbitrary polynomial height: choose the true anchor, one of its at most six entire directions, its at most \(n\) partners, then the bounded genuine \(p\)-attachments from \(\tau\). An optional second genuine bank \(q\mid h\) contributes bounded multiplicity once the true \(h\) is supplied.

For a supplied menu of \(J\) nonexceptional exact directions that can depend on \(p\) and the full actual rooted tuple, the bound is \(O(J n^{5+o(1)})\): there may be \(O(n)\) initial choices of \(p\) for each anchor, before the menu is available. If the same menu is instead prescribed without using \(p\) (it can depend on \(h\), on the physical anchor and a genuine \(q\mid h\)), then every target is known to at most two choices per direction before selecting \(p\) by the true nonzero \(\tau\), so the sharper \(O(J n^{4+o(1)})\) holds for its nonexceptional part. It would be incorrect to use \(p\mid h\) to obtain this latter improvement for a \(p\)-dependent menu.

[Exact line coefficient regression](../experiments/check_support_native_affine_line_cuts.js) verifies the scalar line coefficients on a small box of primitive directions for pure and nonpure anchors and includes an entire true nonzero-carry straight line with 29 physical four-distinct companions. Its noncentral native-plane restriction cuts to one parameter residue mod \(7\). The finite test illustrates the exceptional geometry but does not certify the characteristic-zero Bézout argument by enumeration.
