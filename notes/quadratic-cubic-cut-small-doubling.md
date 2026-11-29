# A weighted quadratic–cubic moment with a small translation set

Let \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\), \(K=|A+A|/n\), and let \(P,Q\) be integral polynomials of degrees three and two respectively, with coefficients of polynomial height. Then
\[
 \int_{\mathbb T^2}\left|\sum_{x\in A}e(\alpha P(x)+\beta Q(x))\right|^8
 \ \ll_\eta\ M^\eta K^{10} n^4.
\tag{1}
\]
The implied constant is uniform for bounded degree and a fixed coefficient-height exponent. Consequently an eight-root cubic constraint together with **one weighted quadratic constraint** \(\sum_i c_i Q_i(z_i)=B\) has the same bound if each \(c_i\ne0\) and each \(Q_i\) is such a quadratic. The weight and shift can vary without changing the argument. For \(K=M^{o(1)}\) this is a sharp fourth-power count; a union of as many as \(n/K^{10}\) specified quadratic offsets still meets the \(n^5\) target. The bound does not control the unrestricted number of quadratic offsets.

The method adapts [Wooley's translation-invariance argument, §3](https://arxiv.org/pdf/1404.7161) to **actual sparse memberships**. It does not replace the translated sparse roots by the whole ambient interval. The expense is explicit dependence on the size of their sumset and ordinary-difference support.

## 1. The fourth moment of the shift kernel is arithmetic

Let \(H\subset\mathbb Z\setminus\{0\}\), \(Z\subset\mathbb Z\) have polynomial height, and
\[
 G(\boldsymbol\alpha)=\sum_{h\in H,\,z\in Z} e(h\alpha_1+hz\alpha_2+hz^2\alpha_3).
\]
Then
\[
 \int_{\mathbb T^3}|G|^4\ll_\eta M^\eta(|H|^2|Z|^2+|H|^3|Z|).
\tag{2}
\]
For a pair of parameters \((h_1,z_1),(h_2,z_2)\) write \(S=h_1+h_2\), \(B_1=h_1z_1+h_2z_2\), \(C_1=h_1z_1^2+h_2z_2^2\). A matching second pair must have the same \(S,B_1,C_1\). If \(S\ne0\), then
\[
 SC_1-B_1^2=h_1h_2(z_1-z_2)^2=h_3h_4(z_3-z_4)^2.
\]
When this integer is nonzero, choose the first pair in \(|H|^2|Z|^2\) ways. Each of \(h_3,h_4\) is a signed divisor of that integer, and the square difference and weighted sum determine \(z_3,z_4\) up to at most two choices. If the integer is zero, both pairs have a common repeated \(z\); because \(S\ne0\) and \(B_1=S z\), all four \(z\)'s equal. This costs at most \(|Z||H|^3\). If \(S=0\), then \(h_2=-h_1\), \(h_4=-h_3\). At nonzero \(B_1=h_1(z_1-z_2)\), the second pair's \(h_3\) divides \(B_1\) and its sum \(z_3+z_4=C_1/B_1\) is determined. At \(B_1=0\), each pair internally repeats its \(z\), and choosing \(h_1,h_3,z_1,z_3\) costs at most \(|H|^2|Z|^2\). This proves (2), uniformly for any sparse \(H,Z\). The assumption \(0\notin H\) is used throughout.

## 2. Shift the roots into one genuinely small set

For an ordered eighth-moment tuple write \(D_j=\sum_{i=1}^4(x_i^j-y_i^j)\), and put \(h=D_1\). Since the two prescribed polynomial differences are zero, eliminating their leading coefficients gives \(D_2=\lambda h\), \(D_3=\mu h\) for rationals \(\lambda,\mu\) depending only on \(P,Q\). With \(h=0\) all three moments vanish, and weighted cubic Vinogradov mean values give \(O_\eta(M^\eta n^4)\).

For the other tuples choose any nonempty shift set \(Z\) of polynomial height, with \(A+Z\) denoted by \(B_0\). Shift all eight roots by the same \(z\in Z\). Their moments become
\[
 h,\qquad \lambda h+2zh,\qquad \mu h+3\lambda hz+3hz^2 .
\]
Every shifted root belongs to the **same** \(B_0\). Choose \(H\) containing the possible nonzero \(h\)'s (for example \((4A-4A)\setminus\{0\}\)); keep only \(h\)'s for which \(\lambda h,\mu h\) are integers. Exact orthogonality and positivity of the resulting coefficient counts, with every \(z\) included, give
\[
 T_{\mathrm{nonzero}\ h}
 \le |Z|^{-1}\int_{\mathbb T^3}
       |F_{B_0}(\boldsymbol\alpha)|^8 \widetilde G(-\boldsymbol\alpha)\,d\boldsymbol\alpha .
\tag{3}
\]
Here \(F_{B_0}=\sum_{x\in B_0}e(\alpha_1 x+\alpha_2 x^2+\alpha_3 x^3)\) is the full-moment extension on the actual sumset. The kernel \(\widetilde G\) has phases given by the displayed three shift coordinates. This replaces the input **after counting the exact coefficients**, rather than asserting a pointwise comparison of exponential sums. Its fourth moment equals that of \(G\) in (2), since its frequency vectors are obtained by an invertible rational triangular map from \((h,hz,hz^2)\); integer frequency equalities are equivalent in both coordinates.

By Hölder with exponents \(2,4,4\), the integral in (3) is at most
\[
 \left(\int |F_{B_0}|^{10}\right)^{1/2}
 \left(\int |F_{B_0}|^{12}\right)^{1/4}
 \left(\int |\widetilde G|^4\right)^{1/4}.
\]
The weighted [Bourgain–Demeter–Guth Vinogradov mean-value estimates, Theorem 4.1](https://annals.math.princeton.edu/wp-content/uploads/annals-v184-n2-p07-p.pdf) bound the first two factors together by \(M^\eta |B_0|^4\); polynomial height merely rescales the arbitrarily small exponent. Thus the nonzero-\(h\) term is
\[
 \ll_\eta M^\eta |A+Z|^4
       \left((|H|/|Z|)^{1/2}+(|H|/|Z|)^{3/4}\right).
\tag{4}
\]
In particular take \(Z=A\); the Plünnecke–Ruzsa inequality gives \(|4A-4A|\le K^8 n\). Substitution of \(|A+A|=K n\) into (4) proves (1). The exact bound (4) can be better if a smaller set of true \(h\)'s or a more efficient family of allowable translates is known.

For the weighted scalar cut, orthogonality gives an integral of eight factors \(F_{A,P,Q_i}(\epsilon_i\alpha,c_i\beta)\) and unit-modulus offsets. Drop phases and use Hölder with eight equal exponents. The torus maps by each nonzero \(c_i\) preserve Haar, so every eighth-moment factor is covered by (1). This applies to a cubic offset as well, including a fixed nonzero one, without having to extend the shift-kernel argument to nonzero quadratic defects internally.

## What is still missing

This is a uniform weighted bound with an **added quadratic equation**. It neither proves the scalar cubic moment nor supplies such an equation on arbitrary separated off-diagonals. If one tries to run the same translation argument without it, the kernel must have a free square-defect coordinate \(r\), resulting in points \((h,r+2zh,3zr+3z^2h)\). Even \(h,z\) of order \(n\) and \(r\) of order \(n^2\) create \(\asymp n^4\) weights in an \(O(n^6)\) volume box, so their fourth moment is at least \(\gg n^{10}\) by the sumset lower bound, not the \(n^8\) needed for a direct sharp scalar conclusion. A proof must keep further arithmetic of the actual square defects or a different architecture, rather than filling the entire coordinate box.

## 3. An actual nonlinear moment law in the ordinary defect

The same conclusion \(O_\eta(M^\eta K^{10}n^4)\) holds when the eight roots obey a nonlinear law
\[
 D_2=f_2(h),\qquad D_3=f_3(h),\qquad h=D_1,
\tag{5}
\]
where \(f_2,f_3\in\mathbb Q[X]\) have polynomial-height rational coefficients, degrees at most \(2,3\), and vanish at zero. In particular, for a fixed scalar cubic equality \(D_3+aD_2+b h=0\), it suffices to impose \(D_2=\rho h^2+\sigma h\), even though the actual \(h\) may vary over all \(4A-4A\). This is not the sum of a bound over possible \(h\)'s.

Here is the additional shift-kernel argument. For \(h\ne0\), shift by \(z\), and put
\[
 w=z+\frac{f_2(h)}{2h},\qquad
 T(h)=\frac{f_3(h)}3-\frac{f_2(h)^2}{4h}.
\]
Up to invertible coordinate rescaling in the frequency vectors, the actual shifted moments are
\[
 (h,\ hw,\ hw^2+T(h)).
\]
The denominators of all \(w\)'s have a single polynomial-height common denominator because \(f_2(h)/h\) is a fixed affine polynomial; \(T(h)=t_3h^3+t_2h^2+t_1h\). The vector frequencies before rescaling are integral on the genuine support of \(H\), exactly as in (3), so one can still count their fourth moment by exact equalities.

For two pairs in this fourth moment let their common sum coordinates be \(S,B_1,C_1\). If \(S\ne0\), the common invariant is now
\[
 S C_1-B_1^2-S T(S)
   = h_i h_j\bigl((w_i-w_j)^2-S(3t_3 S+2t_2)\bigr)
\tag{6}
\]
for either pair. This follows by expanding \(T(h_i)+T(h_j)=T(S)-(3t_3 S+2t_2)h_i h_j\). Clear the single common polynomial-height denominator. If the invariant is nonzero, the two other \(h\)'s divide its cleared value, and the weighted sum of their \(w\)'s and the square difference determine the two \(w\)'s up to at most two choices. If it is zero, the square difference is fixed once \(S\) is chosen. Choose the first pair's two \(h\)'s and one \(z\), and the other pair's first \(h\); then \(S\) forces its remaining \(h\), the first square difference determines the first pair, and \(B_1\) and the second square difference determine the second. This costs \(O(|H|^3|Z|)\), not an unrestricted choice of all four shifts.

For \(S=0\), we have \(B_1=h_i(w_i-w_j)\). When \(B_1\ne0\), its cleared value fixes divisor-many \(h\)'s for the second pair; then its third coordinate, after subtracting \(T(h)+T(-h)\), determines \(w_i+w_j\) by division by \(B_1\). At \(B_1=0\), both pairs internally have equal \(w\); each is specified by its first shift and its \(h\) (the second shift may differ, but is determined). This costs \(O(|H|^2|Z|^2)\). All cases therefore satisfy the same fourth-moment bound (2), and (3)–(4) apply verbatim. The requirement \(f_2(0)=0\) matters: an arbitrary constant term gives a denominator depending on \(h\) and would not justify the divisor step in (6).
