# A one-sided zero-curvature boundary cuts some true two-axis surfaces

Fix an actual exact level \(t\ne0\), \(f(x)=x^3+\kappa x\), a real palette \(A\subset[-M,M]\) of size \(n\), and a genuine row \((x,y;z,w)\). On the original open chart write
\[
 j=x-y,\quad k=z-w,\quad G=f(x)-f(y),\quad
 U=G/j,\quad V=(G-t)/k,\quad jU-kV=t.
\]
All four factors \(j,k,U,V\) are nonzero integers of polynomial height. Suppose fixed \(G\ne0,G-t\ne0\) each have the standard \(L=M^{o(1)}\) true binary lifts. These are the integral quadratic chord coefficients; they are not \(G/j^2\).

This note removes an additional exact family from the [two-boundary surface residual](https://github.com/Su-long-ai/math/blob/87ef0e9a400e6a7d7adb272e151809976e7f37df/notes/original-every-quadric-gap-gap-score-surface.md). It neither places an arbitrary sampled hypersurface in this family nor closes the isotropic clone gate.

## 1. One zero-curvature restriction, even with arbitrary remaining degree

**Claim.** Let an exact relation, after dividing any nonzero common powers of \(U\) and clearing rational constants/Laurent units, be
\[
 F(J,K,U,V)=K^b A_0(J)+(KV+t)B(J,K,V)+U C(J,K,U,V).                 \tag{1}
\]
Assume \(A_0\in\mathbb Z[J]\setminus\{0\}\) is of bounded degree and coefficient height \(M^{O(1)}\). Here \(b\) is an arbitrary nonnegative integer; \(B,C\) are any integer polynomials. More generally it suffices that this identity holds in the Laurent ring localized in \(K,V\) and, if needed, \(J\), with a separate argument below when a \(J\) power is introduced. The number of true rows with \(F=0\) on the fixed level is \(Ln\), independently of degrees and heights in \(B,C\). In particular, an arbitrary original \(P(J,K,G)\) with \(P(J,K,0)=K^b A_0(J)\) has this bound. Interchanging upper and lower true chords, including \(t\mapsto-t\), gives the opposite zero-curvature version.

In fact (1) gives \(U\mid k^b A_0(j)\), because \(kV+t=jU\). Since \(\gcd(U,k)\) and \(\gcd(U,V)\) both divide \(t\), the coprime-to-\(t\) part of \(U\) divides \(A_0(j)\). Localizing \(K,V\) does not affect this conclusion prime by prime away from \(t\). If clearing \(J\) Laurent denominators introduces a **fixed** power \(J^d\), include it in \(A_0\); or simply include primes dividing \(j\) at the cost explained next.

Expose one actual upper head \(x\). Since \(U=Q_x(j)=j^2-3xj+3x^2+\kappa\), let \(R_x=\operatorname{Res}_J(Q_x,A_0)\). It is polynomial height and nonzero except for \(O(\deg A_0)\) possible true heads \(x\): every root \(\alpha\) of \(A_0\) gives a genuine quadratic \(Q_x(\alpha)\) in \(x\) with leading coefficient \(3\). If unknown-depth clearing of a \(J\) monomial was used, for \(x\) with \(3x^2+\kappa\ne0\) all additional common primes of \(U,j\) divide \(3x^2+\kappa\); there are at most two further exceptional heads. At every good head the prime support of the polynomial-height integer \(U\) lies in the fixed integer \(t R_x(3x^2+\kappa)\), omitting the last factor if it was not needed. This follows from the integral Bézout identity or reduction modulo the relevant prime. The number of such \(U\)'s is \(L\); each yields at most two actual \(j\)'s by \(Q_x(j)=U\), fixes the true \(y\), and leaves only the fixed nonzero complementary score, with \(L\) lifts. On each of the boundedly many exceptional heads, choose the true \(y\) directly at cost \(n\), then read the complementary exact score. The same proof works if the lowest-\(U\) coefficient reduces to \(K^b A_0(J)\) only after imposing \(KV=-t\) in the Laurent ring; the remaining terms are exactly of the type (1).

For the \(S\)-unit estimate used here, if \(\mathcal P\) is the prime-divisor set of a nonzero polynomial-height integer \(N\), the count of integers \(d\le M^C\) supported on \(\mathcal P\) is at most \(M^{C\varepsilon}\prod_{\ell\in\mathcal P}(1-\ell^{-\varepsilon})^{-1}\). The last factor is \(M^{o(1)}\) for every fixed \(\varepsilon>0\): split at \((\log M)^{1/2}\), use the trivial number bound below the split, and \(|\mathcal P|\ll\log M\) above it. Taking \(\varepsilon\) arbitrarily small proves the assertion. Signed rational \(S\)-units of polynomial height are bounded identically by separately counting numerator and denominator.

## 2. Laurent binomials in the original four factors

Independently, every exact relation
\[
 U^m V^n=C_0 j^a k^b,\qquad C_0\in\mathbb Q^\times
\]
has \(Ln\) rows, if the exponents are fixed signed integers, \(C_0\) has polynomial height, and at least one of \(m,n\) is nonzero. Suppose \(m\ne0\); otherwise swap the shores. Take a prime \(\ell\nmid t\,\operatorname{num}(C_0)\operatorname{den}(C_0)\). If it divides \(j\) or \(U\), then both \(k,V\) are units since \(jU-kV=t\). Hence \(m v_\ell(U)=a v_\ell(j)\), including either valuation zero. If it divides neither, the same equality is automatic. Thus \(U^m/j^a\) is a polynomial-height rational \(S\)-unit in a fixed support, with \(L\) possible values. At fixed actual \(x\), \(Q_x(j)^m/j^a\) is a nonconstant rational function of bounded degree except possibly when \(Q_x(J)\) is a monomial; the nonzero linear term excludes that for \(x\ne0\). The single exceptional head \(0\) costs \(Ln\) directly. For each other head there are only boundedly many \(j\) per prescribed value, and the complementary exact score pays the rest. Negative exponents are cleared using the actual nonzero factors, not by adding a boundary branch.

This includes \(G(G-t)=C_0J^{a+1}K^{b+1}\) when the exponents give a polynomial of mixed bidegrees containing both original boundary lines. It is not restricted to an exact curve in \((U,V)\).

## 3. Genuine mixed-degree witness and remaining boundary

For \(f(X)=X^3\), use the true row \((3,6;8,1)\), with \((j,k,G,t,U,V)=(-3,7,-189,-700,63,73)\). Then
\[
 P(J,K,G)=G(G-t)+JKG-490J^3K
\]
vanishes on the row, contains both lines \(K=0,G=t\) and \(J=0,G=0\), and has \(P(J,K,0)=-490J^3K\), as in §1. It is irreducible over \(\mathbb Q\): as a degree-one polynomial in \(K\) its coefficient \(J(G-490J^2)\) is coprime to \(G(G-t)\). This is a genuine mixed-bidegree example, not a single \((U,V)\)-curve in different notation. In this row the prime-to-\(t\) part of \(U\) is \(9\), and lies in the \(J\)-quadratic resultant support, not just the coefficient support.

What remains for general two-axis surfaces is a genuinely multivariable lowest-curvature boundary, e.g. \(A(J,K,V)\) restricted to \(KV=-t\) whose dependence on \(K\) cannot be removed by a monomial. The evaluated gcd then need not be supported on a fixed exact integer after exposing \(x\). A high-degree one-variable boundary with large coefficient height likewise does not automatically give a subpower-size resultant support. The two claims above do not dispose of these cases.


## 4. A separate real-size criterion and an exact first post-boundary quotient

Let a characteristic-zero irreducible integer surface \(F(J,K,G)\) genuinely contain both original lines \(J=G=0\) and \(K=0,G=t\), with \(t\ne0\). Write
\[
 F=J B(J,K)+G C(J,K,G),
 \qquad B(J,K)=F(J,K,0)/J.
\]
On the physical nonzero-score chart \(B\not\equiv0\): otherwise irreducibility would give \(F=G\). Every actual row has the **integer** quotient
\[
                        c=B(j,k)/U=-C(j,k,G).                       \tag{4}
\]
No gcd loss from the extra \(J\) is needed; substitute \(G=jU\) into the exact identity before dividing by \(j\).

Suppose the actual values of \(c\) lie in a menu of size \(T_0\), without regard to how many possible \(j,k\) remain. If \(c=0\), the actual gap pair is on \(B(J,K)=0\). For any nonzero gap-plane equation, remove powers of \(K\) and apply the [one-boundary physical estimate](https://github.com/Su-long-ai/math/blob/20228363936d405a50e5ac5240575d23d4200ac0/notes/original-two-chord-surface-boundaries.md). If \(c\ne0\), substitute \(G=J B(J,K)/c\) in \(F\), obtaining a nonzero plane polynomial: otherwise \(F\) would have the irreducible factor \(cG-JB\), which does **not** contain \(K=0,G=t\), as is seen at \(J=0\) on that line. Handle this gap curve the same way. Thus the physical row count at fixed \(t\) is \(M^{o(1)}n T_0\) at fixed degree. In particular on a true macro positive tail \(U\asymp M^2\), if \(B(j,k)\) is uniformly \(M^{o(1)}M^2\), this is another \(Ln\) cut independent of valuation-slope multiplicity.

There is an exact refinement if the first coefficient along \(K=0\) is small. The second original axis yields \(J B(J,0)+t C(J,0,t)\equiv0\). Consequently \(B(J,0)=t B_0(J)\) for \(B_0\in\mathbb Z[J]\). Write \(B=tB_0+KB_1\). Since the true \(G\equiv t\bmod k\), (4) gives \(c\equiv j B_0(j)\bmod k\) (the identity \(C(J,0,t)=-J B_0(J)\) is exact). Thus
\[
        s_0=\frac{c-jB_0(j)}k\in\mathbb Z,
        \qquad s_0U=B_1(j,k)-B_0(j)V,                              \tag{5}
\]
where the last identity uses the unchanged \(jU-kV=t\). In particular, if all coefficients of \(B(J,0)\) are smaller in magnitude than \(|t|\), then \(B_0=0\), and \(U\mid B_1(j,k)\) exactly. For a cubic surface \(B_1\) has degree at most one. On a macro true tail, \(B_1\) with coefficients \(o(M)\) then forces the nonzero genuine gap-plane equation \(B_1(j,k)=0\) for every row; this is stronger than needing the whole face \(B\) to have subpower-degree coefficient height. Interchanging the actual upper and lower pairs gives the opposite versions.

These are conditional **real-height** cuts. They do not follow for an arbitrary interpolated Walsh surface of degree or logarithmic coefficient height growing with \(M\); nor does the integrality of (4) imply its values lie in a small menu without the stated real bound.
