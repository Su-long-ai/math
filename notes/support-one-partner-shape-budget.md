# A one-partner physical shape forecast costs fifth scale

This is an exact integer budget complementary to the [score-elimination gate](support-offdiagonal-resultant-score-gate.md). It does not require the second resultant or a quotient of resultants to be predicted. It does not construct a forecasting menu on the unrestricted corpus.

An actual ordered first block of an eight-root equality on \(A\subset[1,M]\) determines the signed true subtotal \(t\). Write the partner as \((x,z;y,w)\), so \(P(x)+P(z)-P(y)-P(w)=t\) for a fixed cubic \(P\), with the actual integer labels \(l=x-y\ne0,\ m=w-z,\ S=x+y,\ V=w+z\). A normalized shape has parameters
\[
                   r=m/l,\qquad e=(S-V)/l.
\]

**Exact forecast.** For each actual first block, furnish at most \(J\) exact rational shapes \((r,e)\), independently of the unknown partner. On \(t\ne0\), the corresponding true eight-root subcount is \(O(Jn^5)\), \(n=|A|\). Fix the first block in \(n^4\) ways; choose \(x\in A\). A proposed shape gives the four partner endpoints in the order \(x,z;y,w\) as
\[
 x,\quad x-\frac{1+e+r}{2}l;\qquad
 x-l,\quad x-\frac{1+e-r}{2}l.
\]
The subtotal in these four expressions is a polynomial in \(l\) of degree at most three. At \(l=0\) it is zero, so the equation with true \(t\ne0\) is nonidentical and gives at most three candidate \(l\). Here every physical forecast may depend on the full first block, not merely its resultant, and no slot is permitted to be filled from an ambient box instead of the actual set.

**Modular forecast with a height budget.** Each menu entry may instead provide genuine congruences \(m/l\equiv r,\ (S-V)/l\equiv e\bmod s\), with \(s\ge1\) and the relevant denominators units (one may use the cross-multiplied version without \(l\) a unit). Write \(r=r_1/r_0,\ e=e_1/e_0\) in reduced form with \(r_0,e_0>0\). Let \(H_r=\max(|r_1|,r_0)\), \(H_e=\max(|e_1|,e_0)\), and assume
\[
     \tfrac14 r\big(e^2-(1-r)^2\big)\ne0.                 \tag{1}
\]
If the terms are prescribed only modulo \(s\), then the exact carries are
\[
    r_0 m-r_1 l\in s\mathbb Z,\qquad
    e_0(S-V)-e_1 l\in s\mathbb Z .
\]
Their ranges are \(O(MH_r),O(MH_e)\); hence each menu entry costs at most
\[
 O\!\left(n(1+MH_r/s)(1+MH_e/s)\right)                   \tag{2}
\]
partners per actual first block. In particular if the sum of the parenthesized products over entries is at most \(B\), uniformly over all actual first blocks, the associated eight-root count is \(O(n^5B)\). This is an absolute count with exact integer equality, not a bound for all modular solutions.

For proof of (2), fix the two carries. The four endpoints are affine in the two variables \(x,l\), with the same slopes of \(l\) as before and constants depending on the carries. To guarantee a nonconstant cubic **uniformly in the carries and \(t\)**, one is allowed to choose a different anchor slot depending solely on \(r,e\). Let the four slopes relative to \(x\) be \(v_i\), two with each sign. The product of the four opposite-signed slope differences is (1). When the actual anchor is the slot of slope \(\sigma\), the leading coefficient of the true cubic in \(l\), divided by the leading coefficient of \(P\), is
\[
                   C(\sigma)=\sum_i\varepsilon_i(v_i-\sigma)^3.
\]
This is a polynomial in \(\sigma\) of degree at most two. If there are at least three distinct slope values and all are zeros, the first three signed slope moments vanish. Already the first two imply the two unordered pairs of slopes coincide (equal sums and products), contrary to (1). If there are only two distinct slope values, (1) forces one same-side pair on each value, and anchoring either value gives a nonzero \(C(\sigma)\). Thus a suitable anchor exists, independently of lower coefficients or carry values. Choose that actual root in at most \(n\) ways, then solve the nonconstant cubic for at most three \(l\). The counts multiply to (2). Signs, ordering and the treatment of any repeated physical roots are exactly as chosen in the actual scalar equality.

For example \(r=1,e=-2\) is a nonzero-product profile for which the original \(x\) anchor need not have a cubic leading term: the slope lists are \((0,0;-1,1)\), so \(C(0)=0\), but \(C(-1)=-6\). For modulus \(7\), the genuine block \((40,33;35,45)\) has \(l=5,\ m=12,\ S-V=-3\), both cross-multiplied carries \(7\), no coincident roots, and a nonzero subtotal for \(P(X)=X^3\). Executing **node experiments/check_support_one_partner_shape_budget.js** verifies the caps and this anchor switch with nonzero genuine carries. The asymptotic budget comes from the proof, not the finite example.

The short forecast route is useful when \(s\) is on the physical scale relative to the actual coefficient heights, or when the allotted carries for each entry are themselves known to be few. Neither CRT alignment nor modular normalized shapes of arbitrary height presently provides such a menu on the whole scalar eighth problem.
