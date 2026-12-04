# Two genuine moment coordinates: exact curve cut and native load

This is an exact companion to [the own-quadratic moment decoder](original-repeated-quadratic-marks-projective-decoder.md). Work with true rows \(E=(x,y,u,v)\in A^4\) directed as
\[
 t=f(x)+f(v)-f(y)-f(u)\ne0,\qquad f(X)=X^3+\kappa X,\quad
 d=x+v-y-u,\quad Q=x^2+v^2-y^2-u^2,\quad \rho=Q/d .
\]
Assume pairwise distinct roots, \(d\ne0\), \(A\subset[-M,M]\cap\mathbb Z\), \(\kappa\in\mathbb Z\) of polynomial height, and \(n=|A|\). Signed ordered input factors are harmless. Put \(L_D=M^{o_D(1)}\); at each fixed degree this can instead be read as \(O_{D,\epsilon}(M^\epsilon)\) (with the height exponent for \(\kappa\) fixed).

**Exact prediction cut.** For any fixed \(t\ne0\) and any nonzero bounded-degree algebraic curve equation \(\Gamma(d,\rho)=0\), there are at most \(O_D(nL_D)\) actual rows. The locus may depend arbitrarily on \(t\) and on fixed previously disclosed data, but must be a single equation before enumerating its rows. No prior coefficient-height restriction is needed.

**Native neighbour load.** For a prime \(p>3\), assume that the physical raw roots are \(p\)-isolated in \(A\) on their declared roles. At fixed \(t\), any legitimate residue pair \((d,\rho)\bmod p\), \(d\) a unit, receives at most \(2n\) true ordered rows with distinct raw residues. The pair is genuinely two-dimensional, not two coordinate names for one rational invariant. This can therefore be used as the exact cut/load input to a sampled-curve inverse on a true same-\(p\) double-congruence graph **if such a positive graph is independently supplied**. No such supply, and no full scalar bound, is proved here.

## 1. Shifted product and tangent pivot

Write \(\rho=A_0/B\) primitively, with \(B>0\); let \(g=d/B\in\mathbb Z\setminus\{0\}\). Then \(|g|=\gcd(d,Q)\) and \(|g|\mid 2t\). In fact, let \(s_\pm,p_\pm\) be the sums and products in the positive and negative raw pairs. Modulo \(g\), \(s_+=s_-\) and \(2(p_+-p_-)=0\), using \(Q=s_+^2-s_-^2-2(p_+-p_-)\). Twice the difference of \(s_\pm^3-3s_\pm p_\pm+\kappa s_\pm\) vanishes.

Use the exact norm
\[
 {\cal N}(d,\rho)=\rho^2+d^2/3+4\kappa/3-4t/(3d),\qquad
 R(d,z)=d(d^2+3z^2+4\kappa)-4t .
\]
The shifted pair products coincide:
\[
 (2x-\rho-d)(2v-\rho-d)
    =(2y-\rho+d)(2u-\rho+d)
    ={\cal N}(d,\rho).
\]
For example, putting \(s=s_+\), \(p_+=a\), one has \(p_+-p_-=d(s-(d+\rho)/2)\), and substitution into \(t/d\) gives \(t/d=(3/2)(s-d)(d+\rho)+d^2+\kappa-3a\). Interchanging the signs gives the other product. All four roots are actual, so \({\cal N}\ne0\): if zero, there is a positive root \((\rho+d)/2\) and a negative root \((\rho-d)/2\); the true sum difference \(d\) forces the remaining positive and negative roots to coincide. This argument also applies modulo \(p\) on the native unit chart.

For a fixed actual positive head \(x\), define
\[
 U=B(2x-d)-A_0,\qquad F_x(d)=f(x)-f(x-d)-t .
\]
Thus \(U\ne0\), \(\gcd(U,B)=1\). Multiplying the first shifted product by \(3dB^2\) gives
\[
 3d\,U\,[B(2v-d)-A_0]= B^2 R(d,A_0/B).
\]
Reducing modulo \(|U|\) and cancelling the unit \(B\) proves
\[
 U\mid R(d,2x-d)=4F_x(d).
\]
This computation does not cancel \(d\) or \(3\) modulo \(U\). It is valid also at their nonunit primes.

## 2. A true integer cross-product and a resultant for every exact plane curve

There is an even stronger integral pivot than \(U\). Put
\[
 c=d(2x-d)-Q=-2(v-y)(v-u)\ne0 .
\]
The equality follows by substituting \(2x-d=x-v+y+u\). The first shifted product gives, on substitution of \(\rho=2x-d-c/d\),
\[
   3c(v-d+x)=2F_x(d).
\]
Hence \(c\mid 2F_x(d)\) without reference to the projective denominator. Moreover fixing true \(x,c\) costs just divisor-many actual completions: enumerate the ordered integer factors \(r=v-y,\ s=v-u\) of \(-c/2\); for each pair, \(f(x)+f(v)-f(v-r)-f(v-s)=t\) is a cubic in \(v\) with leading coefficient \(-1\). This directly pays even the exact reciprocal hyperbola from fixing \(x,c\).

If the given \(\Gamma\) has arbitrary height or complex coefficients, use all actual rational signature points on it as rational linear evaluation equations on the degree-\(D\) monomial vector. The rank is smaller than the number of monomials. Clearing the denominators from a maximal independent set and taking integer minors gives a nonzero integer equation of degree at most \(D\), coefficient height \(M^{O_D(1)}\), through all those points. Indeed the homogeneous point is \([dB:A_0:B]=[d^2:Q:d]\) of height \(O(M^2)\). We work with this resulting equation.

The polynomial \(R(d,z)\) is absolutely irreducible when \(t\ne0\): as a quadratic in \(z\) over \(\mathbb C(d)\) its squareclass has a simple pole at \(d=0\), and the polynomial is primitive over \(\mathbb C[d]\). Delete any \(R\)-factor of \(\Gamma\), since it contains no allowable rows (\({\cal N}\ne0\)). This division preserves bounded height; \(R\) is monic in \(d\). We can discard the empty curve if the quotient is constant.

Let \(m=\deg_\rho\Gamma\). The expression \(d^m\Gamma(d,2x-d-c/d)\) is integral polynomial in \(x,d,c\), and vanishes at the actual signature. Its reduction modulo \(c\) is \(d^m\Gamma(d,2x-d)\). It follows that
\[
 c\mid {\cal S}(x),\qquad
 {\cal S}(X)=\operatorname{Res}_{d}\bigl(2F_X(d),d^m\Gamma(d,2X-d)\bigr).
\]
The resultant is nonzero as a polynomial in \(X\). The factor \(d\) does not divide \(F_X(d)\), since \(F_X(0)=-t\). Otherwise a common factor over \(\mathbb C(X)\) would come from the common plane component \(R\) by the invertible shear \(z=2X-d\), already deleted. The first polynomial has nonzero constant leading coefficient in \(d\), so there is no spurious factor depending on \(X\) alone. The Sylvester resultant identity is integral in \(X\), including evaluations where the degree of the second polynomial drops. Both degree and height of the resultant are bounded by constants depending on \(D\) and the original height exponent.

Outside the \(O_D(1)\) actual heads where \({\cal S}(x)=0\), there are divisor-many \(c\)'s and therefore \(O_D(L_D)\) actual completions **per such head**. This per-head calculation also allows an equation chosen adaptively for each given head \(x\) if its corresponding specialization \({\cal S}(x)\) is nonzero and its coefficient heights have a uniform polynomial bound. It does not control adaptively chosen vanishing specializations.

For any exceptional head \(x\), enumerate \(v\) in \(A\). The remaining pair satisfies \(f(y)+f(u)=f(x)+f(v)-t\). For nonzero right side its actual sum divides it by the binary cubic identity; fixing that sum fixes the product, or the right side is zero. There are at most three \(v\) giving the zero right side, each with \(O(n)\) pairs. Thus the exceptional heads also contribute \(O_D(nL_D)\). The \(d=0\) rows are separately \(O(nL)\) per nonzero \(t\): common sum divides \(t\), and choosing the first actual root reads the other sum/product data. No \(t=0\) budget is used.

## 3. Native readout and limitations

Given \(t\) and the residues of \(d,\rho\) with \(d\ne0\), the norm \({\cal N}\) in \(\mathbb F_p\) is determined. It is nonzero for a valid row with pairwise distinct raw residues, by the same two-product argument. For each real \(x\), the first shifted product yields \(v\bmod p\) uniquely; use ambient raw isolation to read its actual value. The negative pair has prescribed sum \(x+v-d\) and square sum \(x^2+v^2-d\rho\); their residues are the roots of a known quadratic, and raw isolation reads the actual pair. This proves the \(2n\) load. The chart is automatic wherever \(\rho\) is unit-denominator and the four raw residues are distinct: if \(d=0\bmod p\), then \(Q=0\) as well, forcing equal unordered pairs.

Conversely, over an algebraic closure a general pair \((d,\rho)\) with \(d\,{\cal N}\ne0\) admits arbitrary \(x\) outside the pivot zero, then \(v\) by the shifted product and \(y,u\) from the quadratic. Their reconstructed score is \(t\) by the reversible cubic identity. Thus the two signatures are algebraically independent on the native score surface; a single prescribed residue \(\rho\) does not prescribe \(d\).

[The regression](../experiments/support-native-moment-signature-curve-cut.js) checks 335,896 smaller exact rows across pure and nonpure \(\kappa\), including signed coordinates, the norm identity, both integer divisor pivots, and direct native decoding. At \(t=11339\), the actual positive pure-cubic rows \(E=(2,165,238,262)\), \(F=(76,81,91,95)\) have \((d,Q)=(-139,-15221),(-1,-41)\), respectively. At the genuine native prime \(23\mid t\), both have \((d,\rho)=(22,18)\) in the field, and all eight roots and their scores are signed-isolated in their common actual ambient set. Both exact signatures differ. This warns against a one-prime identity argument; it asserts nothing about asymptotically positive double-signature mass.

A true old \(p\mid t\) bin can be split by \(\rho\) with its ordinary one-coordinate pigeonhole cost. Splitting simultaneously by \(d\) is a second constraint, not an automatic consequence of own \(\lambda\)-marks, of the same prime, or of isolation. In particular the proof does not replace the original positive source with a completed native surface, and no fifth-power estimate follows from this local cut alone.
