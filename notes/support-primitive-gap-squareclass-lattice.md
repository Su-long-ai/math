# Primitive two-seed gap lattice: all squareclasses at the critical ratio

This strengthens the [one-seed line cut](support-critical-ratio-square-gap-forecast.md#2-a-critical-native-prime-ratio-genuinely-supplies-the-forecast). No \(n\)-loss is needed on **any** clean squareclass of a critical-modulus genuine ratio. It includes composite native moduli and limited data below critical height. It does not assert that B10 itself supplies the common ratio.

Keep the exact four-root level \(T\ne0\), unit signed raw gaps \(g_1,g_2\) modulo \(q\), and one genuine ratio \(g_1/g_2=\alpha\pmod q\), with \(q\ge2\) of polynomial height. A fixed squareclass \(D=\operatorname{sf}(g_1g_2)\) and the divisor-sized \((s,c_1,c_2)\) decomposition give
\[
 g_1=s c_1 u^2,\quad g_2=s c_2 v^2,\quad
 s=\gcd(|g_1|,|g_2|)\mid |T|,\quad c_1c_2=D,\quad
 \gcd(u,v)=1 .
\]
The unit square root congruence \(u^2/v^2=\alpha c_2/c_1\bmod q\) is a union of at most \(2^{\omega(q)+1}\) classes \(u\equiv r v\pmod q\) by CRT and the prime-power unit square-root counts (at most two for odd primes, at most four at \(2^a\)). Each class is an index-\(q\) lattice. Its actual \((u,v)\) are positive primitive integer vectors in a box of sides \(U,V\), with \(UV\ll_P M/(s\sqrt{|D|})\).

**Critical-box elementary proof.** If all actual vectors are collinear, there is one because they are primitive on the same positive ray. Otherwise choose two noncollinear actual vectors \(u_1,u_2\) in the same lattice. Their two determinants against any actual \(u\) are exact multiples of \(q\), have size \(\le UV\), and determine \(u\) uniquely. This is \(O((1+UV/q)^2)\) choices, hence subpower whenever \(q\ge M/n^{o(1)}\) and \(M\) is polynomial in \(n\); a fixed critical ratio \(q\asymp M\) costs \(O_P(1)\) per decomposition. No denominator choice, line forecast, or ambient gap lattice point has been promoted to an actual root. The improvement over the earlier one-seed argument is using **either complete primitive collinearity or two actual determinant labels**, not charging \(n\) on each affine line.

**All-height linear estimate.** Scale by \(\operatorname{diag}(1/U,1/V)\). The lattice now has covolume \(\Delta=q/(UV)\), with its actual vectors in the positive unit box. Take a shortest nonzero lattice vector \(w\) of length \(\ell\le\sqrt2\) in a nonempty branch. It is primitive in the lattice and extends to an integral basis. If all actual vectors are collinear with \(w\), use actual primitivity as before. Otherwise one actual vector \(v\) has \(\Delta\le|\det(w,v)|\le\sqrt2\ell\). Lines parallel to \(w\) carrying lattice vectors are separated by \(\Delta/\ell\), and points on a line by \(\ell\). Counting lines and points gives
\[
 O((1+\ell/\Delta)(1+1/\ell))=O(1+UV/q).
\]
These are genuine candidate pairs, not a power loss in a shortest-vector height. For each fixed gap pair the two centers solve the exact quadratic norm. If \(K=4T-(g_1^3+g_2^3+4\kappa(g_1+g_2))\ne0\), the [uniform nonzero norm bound](support-projected-gap-squareclass-two-norms.md) costs \(M^{o(1)}\). Thus, in the *same actual* nonzero-norm fibres,
\[
 C^\circ_{T,q,\alpha,D}
 \ll M^{o(1)}\left(1+\frac{M}{q\sqrt{|D|}}\right).             \tag{1}
\]
At \(K=0\), across *all* levels and labels there are only \(M^{o(1)}n^2\) raw four-blocks: choose the actual first chord; if its \(g_1m_1^2\ne0\), the second gap divides it and the second center has two signs. If both centers vanish, choose the two actual first endpoints and their mates are fixed. Thus any original eight-root collisions with a zero-norm block contribute at most \(M^{o(1)}n^4\) by the \(M^{o(1)}n^2\) uniform raw four-block bound per fixed level. On a single fixed \(T\ne0\), zero norm also costs \(M^{o(1)}n\) across all classes and ratios by the signed gap sum divisor argument in the [previous note](support-critical-ratio-square-gap-forecast.md). The exceptional mass need not be silently treated as part of (1).

## Exact matched-filter consequence

Choose a specified modulus \(q=q(T)\) at each exact nonzero level, possibly distinct specified moduli for two endpoint-role banks, and restrict to actual unit gaps in each. At a supplied critical modulus, or on the band of \(|D|\ge D_0\) with effective \(q\sqrt{D_0}\) close to critical, (1) makes the genuine \((\alpha,D)\) multiplicity square sum across all \(T\) at most
\[
 M^{o(1)} n^4(1+M/(q_{\min}\sqrt{D_0})).
\]
This is maximum clean multiplicity times the \(n^4\) *actual* original first mass; one may use the individual level/role dependent factor instead of the worst one. At \(q_{\min}\asymp M\) the factor is bounded irrespective of \(D_0\). Consequently any actual **two-sided** \(J\)-bounded relation, or nonnegative \(\ell^2\)-operator-norm \(J\) relation, acting jointly on the observed \((\alpha,D)\) at each common level costs \(M^{o(1)}Jn^4\) for clean collisions at critical modulus. One example is equality of the native ratio after a fixed-per-level bijection and a list of \(J\) relative squareclasses, both imposed on the actual physical pair. The statement does not hold with independently adaptive outgoing row menus and no incoming bound. Neither does it permit summing a new \(q\) label per first record without any accounting. If both banks are after a common fixed-\(p\) phase test, the original requirement is still the two-sided relation and its weights; the monomial-unitary B09 bound is not such a positive class matching by itself.

This is complementary to the [unmodulated fifth-scale class-energy cut](support-actual-gap-squareclass-energy.md): the latter requires no ratio but charges \(n^5\) per relative-label operator norm. Here an already present ratio at critical modulus improves that cost to \(n^4\); it is not a new source of such a ratio for the uncolored alternating B10 trace.

## Dual square part and an exact center label

The same primitive lattice works in the other factor. Put \(W=suv\), so \(|g_1g_2|=|D|W^2\). For fixed \(W\), recover \(s\mid |T|\), \(u,v\) by division. The pair of coprime signed \(c_1,c_2\) is now in a lattice for the original ratio modulo \(q\), with box area \(O_P(M^2/W^2)\); split into sign regions. Hence its clean fixed-\(W\) fibre at fixed \(T,q,\alpha\) is \(\ll M^{o(1)}(1+M^2/(qW^2))\). In particular at \(q\asymp M\), the entire \(W\gtrsim\sqrt M\) region costs \(M^{2/3+o(1)}\) clean physical pairs even without specifying any particular class: count \(W\) up to \(M^{2/3}\), and above it count \(|D|\ll M^{2/3}\) using (1). This is not a near-linear bound in the \(M\asymp n^2\) regime.

At any exact \(T\ne0\) a different one-label decoder takes the **exact integer** center statistic \(C=g_1m_1^2+g_2m_2^2\ne0\), with neither the squareclass nor modulus needed. If \(\Xi=4T-3C\ne0\), then \(h=g_1+g_2\mid\Xi\) and \(g_1g_2=(h^2+4\kappa-\Xi/h)/3\): recover the ordered gap pair by division and solve the nonzero norm. If \(\Xi=0,h\ne0\), both gaps are \(O_P(1)\) by \(g_1^2-g_1g_2+g_2^2=-4\kappa\); if \(h=0\), factor \(4T=3g_1(m_1-m_2)(m_1+m_2)\). So fixed \((T,C)\) is always divisor-sized away from \(C=0\). For a genuine B10 graph edge \(d\to d'\), take its actual bridge chord plus the canonical chord at \(d'\), whose true total is \(d\). Let \(C_i\) be this label and \(c(d_i)\) the signed gap times squared center of the canonical chord at \(d_i\), while \(a_i,g_i\) are the canonical and bridge gaps. Then
\[
 3(C_i-c(d_i))=\phi(a_i)-\phi(a_{i+1})-\phi(g_i),\qquad
 \phi(g)=g^3+4\kappa g .
\]
Thus the private-prefix deletion can treat each fixed nonzero \(C_i\) as a divisor-sized rooted menu (the whole \(C_i=0\) branch is linear per current \(d_i\)). Its whole-cycle sum leaves the non-coboundary \(-\sum_i\phi(g_i)\), not a quantity already known to have a short menu. No unearned gain in the normalized trace is asserted.

[Literal regression](../experiments/check_support_critical_ratio_square_gap_forecast.js) additionally checks the two-seed determinant recovery and the dual center reconstruction. In particular the nonzero affine carries are genuinely realized at fixed polynomial and score, rather than floating-point or residue-only data.
