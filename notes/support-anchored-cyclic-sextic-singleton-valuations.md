# The cyclic one-pole sextic forces true singleton divisibility

**Unrestricted scalar eighth moment OPEN.** This is the complementary \(\gamma=0\) case of the [oblique one-pole elliptic sextic analysis](./support-anchored-oblique-one-pole-elliptic-sextics.md). It does not claim a uniform rank bound on sextic CM twists. It gives exact arithmetic restrictions on the healthy true roots of any supplied cyclic carrier. In particular its cubeclass cannot use an arbitrary set of cheap prime names.

On the genuine affine chart
\[
 a=U+V,\quad b=U-V,\quad z=Z,\qquad
 b=B(a)=\alpha a^2+\beta a+\delta,\qquad
 4z^3=-g(a),\quad g(a)=a^3+3aB(a)^2-4K,
 \tag{1}
\]
assume \(K\in\mathbb Z\setminus\{0\}\), \(\alpha\ne0\), genus one, and \(a,b,z\) are actual integers with \(z\ne0\). The sole puncture is already in the carrier hypothesis. Here \(z\) means the single stationary slot in the infinity direction, not an extra variable chosen from a different row.

The degree-five polynomial \(g\) ramifies the cyclic cubic over \(\overline{\mathbb Q}\) at infinity and at roots of multiplicity nonzero modulo 3. Riemann--Hurwitz forces exactly two such finite roots; the multiplicity patterns are \(3+1+1\) and \(4+1\). The unique root of multiplicity at least 3 is rational, say \(\rho\ne0\). Write \(\sigma=B(\rho)/\rho\). The equations \(g(\rho)=g'(\rho)=g''(\rho)=0\) give \(\sigma\ne0\) and
\[
 \epsilon=1+3\sigma^2,\qquad
 4K=\rho^3\epsilon,\quad
 B'(\rho)=-\frac{1+\sigma^2}{2\sigma},\quad
 \alpha\rho=\frac{(3\sigma^2+1)(\sigma^2-1)}{8\sigma^3}.
 \tag{2}
\]
The normalized third derivative \(g'''(\rho)/6\) is
\((3\sigma^2+1)(5\sigma^4+3)/(8\sigma^4)>0\), so the quadruple case cannot occur. All quantities in (1)--(2) are the actual characteristic-zero carrier data.

## 1. Exact valuation gates

Let \(p>5\) and \(t=v_p(K)>0\) with \(3\nmid t\). Put \(r=v_p(\rho)\).

**If \(v_p(\sigma)=-s<0\)**, then \(t=3r-2s\) and \(r>0\). In \(B(a)\), the constant, linear, and quadratic coefficients have valuations respectively at least \(r-s,-s,-r-s\), with equality in the quadratic coefficient. If \(a\) were a unit its quadratic term would be the unique negative-valuation term, contradicting integrality of \(b\). Hence \(p\mid a\), and (1) forces \(p\mid z\), at split as well as inert primes.

**If \(\sigma\) is \(p\)-integral**, (2) forces \(s_0=v_p(\epsilon)>0\), \(\sigma\) a unit, and \(p\) split in \(\mathbb Q(\sqrt{-3})\). Factor
\[
 \frac{g(\rho X)}{\rho^3}=(X-1)^3 H_\sigma(X).
\]
One has \(H_\sigma/\epsilon\) integral with residue \(3X+1\). This follows by expanding \(B(\rho X)/\rho=(\alpha\rho)(X-1)^2+B'(\rho)(X-1)+\sigma\); equivalently
\[
\frac{H_\sigma(X)}{\epsilon}
=\frac{
 (9\sigma^6-15\sigma^4+3\sigma^2+3)X^2+
 (-33\sigma^6+15\sigma^4+21\sigma^2-3)X+64\sigma^6
}{64\sigma^6}.
\]
If \(r<0\), the true \(X=a/\rho\) lies in \(p\mathbb Z_p\), giving \(3v_p(z)=3r+s_0=t\), a contradiction. Thus \(r\ge0\). If \(z\) is a unit, (1) forces \(a\) a unit. The other two coefficients of \(B\) are integral, so \(b\) integral forces \(s_0\ge r\) from the leading coefficient \(v_p(\alpha)=s_0-r\). If \(s_0>r\), the residue of \(B(a)\) is \(\sigma a\): \(\alpha\equiv0,\ \beta\equiv\sigma,\ \delta\equiv0\), using (2) (also when \(r=0\)). Equation (1) would give \(z\equiv0\) because \(1+3\sigma^2\equiv0\). Consequently, if \(p\nmid z\), one must have
\[
 p\text{ split in }\mathbb Q(\sqrt{-3}),\qquad
             s_0=r\ge1,\qquad t=4r.                         \tag{3}
\]
In particular every prime \(p>5\) with \(v_p(K)\in\{1,2\}\) divides the **true** singleton \(z\).

**A stronger inert gate.** Suppose \(p\equiv2\bmod3\) and \((5/p)=+1\). We are necessarily in the denominator case \(\sigma=p^{-s}\times\text{unit}\). Now \(H_\sigma/\sigma^2\) is integral and has residue
\[
 \frac3{64}(9X^2-33X+64),
\]
as follows from \(64-X(3X^2-10X+15)^2=-(X-1)^3(9X^2-33X+64)\). Its discriminant is \(-1215=-15\cdot81\), a nonsquare at the given primes. If \(d=v_p(a)\ge r\), this quadratic is a unit at \(X=a/\rho\), and (1) would give \(3v_p(z)=t+3v_p(X-1)\), impossible. The literal \(X=1\) yields \(z=0\), already excluded. Thus \(d<r\), and put \(k=r-d\ge1\). The leading term of \(B(a)\) has strictly smallest valuation \(2d-r-s\); \(b\) integral gives \(r-s\ge2k\). Its contribution \(3ab^2\) in (1) has strictly smaller valuation than either \(a^3\) or \(4K\), so
\[
 3v_p(z)=t-5k,\qquad s+k\equiv0\bmod3,\qquad
 t=s+3(r-s)\ge s+6k\ge 8.                                  \tag{4}
\]
This last bound is locally sharp: \(p=11,\sigma=p^{-2},\rho=p^4,a=p^3\) makes \(b\) a unit and \(v_p(-g(a)/4)=3\), with a cube root in \(\mathbb Z_{11}\) (unit cubes are bijective modulo 11 and lift). This is a **local** example, not an asserted tuple of actual global integers. The product of such restricted inert primes with \(3\nmid v_p(K)\) is at most \(|K|^{1/8}\ll M^{3/8}\) at original height \(M\), and divides actual \(z\). No statement about primes on the different exact layer \(C\) is substituted for it.

## 2. A true fourth-power residual after the singleton

By (3), for every actual nonzero \(z\) the allowed levels have a factorization
\[
 K=d\,m^3\,P^4 Q^8,\qquad d\mid (30|z|)^2,                 \tag{5}
\]
where \(P,Q\) are coprime positive squarefree integers, formed only from split primes greater than 5 outside \(z\). Indeed for every prime, remove its exponent modulo 3 into the cubeclass; off \(30z\) any remaining prime has valuation \(4r\), so the least exponent with that residue is 4 or 8. The bounded small-prime exceptions have exponent at most two in \(d\). With \(|K|\ll M^3\), fixing the true \(z\) leaves \(O(LM)\) possible integers \(K\), \(L=M^{o(1)}\). If \(PQ\ge R\), the same bound is \(O(LMR^{-1/3})\) by summing the absolutely convergent tails of \(\sum P^{-4/3}Q^{-8/3}\), using the divisor bound for \(d\). This counts *potential* levels, not the paired original energy.

For the genuine original eight-root sum there is a separate direct price for any \(J\)-menu of allowed \((P,Q)\) per **actual singleton \(z\)**, fixed before the other true coordinates are exposed. The attained cubeclasses in (5) form a \(JL\)-menu given \(z\). Fix that \(z\) and one other true root \(u\) of the triple. For each prescribed representative \(c\), the last real root \(v\) satisfies
\[
 c m^3-v^3=z^3+u^3 .
\]
If the right side is nonzero, there are \(L\) values of \(v\) at polynomial height: factor the difference for a rational cube class, or use the degree-three norm of \(m\sqrt[3]{c}-v\) for a noncube class. Ideals divide the exact rational norm and the units in fixed degree have polynomial logarithmic range, uniformly in the field. If the two actual known slots cancel, their original global \(Ln^5\) term is already paid. Sum \(O(LJ n^2)\) genuine triples over \(n\) actual heads, each paired with at most \(O(Ln^2)\) real opposite rows; this gives
\[
                         I \ll LJn^5.
\]
Original weights in \([0,1]\) only decrease the count. In particular if \(T\ge n^{5+\delta}\), one may delete \(PQ\le n^{\delta-\eta}\) for any fixed \(0<\eta<\delta\) at a vanishing power loss (there are \(R^{1+o(1)}\) such names, and \(M\) is polynomial in \(n\)). The surviving stock would therefore require a true large fourth-power factor from split primes outside the actual singleton. There is no claim that the names of all these factors can already be paid, or that an original \(C\)-mark manufactures a required mark in the anchored \(K\).

The [symbolic and local regression](../experiments/check_support_anchored_cyclic_sextic_valuations.py) checks the two polynomial reductions and the three local branches over 3253 admissible padic samples, including the sharp valuation-eight gate. The multipole case and the general signed-to-positive splice remain open.
