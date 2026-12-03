# Boundedly many exact polynomial translates in the leading-cancellation branch

Status: proved over characteristic zero for every fixed depressed cubic, with no coefficient-height assumption. Applies to supplied exact charts only; does not promote any native modular label equation to a characteristic-zero identity.

Let \(P(X)=X^3+\kappa X\), and fix \(F(T)\) of degree \(n\). Consider representations
\[
 F(T)+c=P(A(T))+P(B(T))
\]
by polynomials, with \(U=A+B\) and \(V=A-B\), for which \(1\le s=\deg U<d=\deg V\). Necessarily \(n=s+2d\), since
\[
 4(F+c)=U^3+4\kappa U+3UV^2 .
 \tag{1}
\]
Then there are only \(O_n(1)\) possible distinct literal constants \(c\), uniformly in \(F\) and \(\kappa\). This excludes bounded-degree exact charts with sufficiently many distinct offset slots all in this leading-cancellation regime, independently of native reduction or of the height of the chart.

## 1. Limit at large score translate

Work over \(\mathbf C\); any characteristic-zero coefficient field in this fixed finite equation embeds in \(\mathbf C\) after restricting to a finitely generated field, and the same constructible-image conclusion is algebraic. If infinitely many \(c\) are possible for fixed \(s,d\), the constructible image of the polynomial coefficient system (1) contains a cofinite set in the \(c\)-line. Choose \(|c|\to\infty\). With \(f_n\) the leading coefficient of \(F\), choose \(u^n=-c/f_n\), so
\[
 F_c^*(T)=\frac{F(uT)+c}{f_n u^n}\longrightarrow T^n-1.
\]
Write \(U=aU_0\), \(U_0\) monic, and use the rescaled monic \(\widetilde U(T)=U_0(uT)/u^s\). It divides \(F_c^*\) exactly. Since \(F_c^*\) tends to a squarefree monic polynomial whose roots all lie on the unit circle, after a subsequence \(\widetilde U\) tends to a monic factor \(U_*\) of \(T^n-1\), and \(R_c=F_c^*/\widetilde U\) tends to the coprime monic complementary factor \(R_*\). Equation (1) gives
\[
 R_c=W_c^2+b_c\widetilde U^2+e_c,
 \qquad
 b_c=\frac{a^3u^{3s}}{4f_nu^n},\qquad
 e_c=\frac{\kappa a u^s}{f_nu^n},
 \tag{2}
\]
where \(W_c\) can be chosen monic of degree \(d\), because \(s<d\). In particular \(e_c^3=(4\kappa^3/f_n^2)b_c\,u^{-2n}\).

Factor \(R_c-e_c=(W_c+\sqrt{-b_c}\widetilde U)(W_c-\sqrt{-b_c}\widetilde U)\) into two monic degree-\(d\) factors. Since the nonconstant coefficients of \(R_c-e_c\) are bounded, every root has modulus \(O_n((1+|e_c|)^{1/(2d)})\), by comparing the leading term with the lower terms outside a sufficiently large circle. The degree-\(s\) coefficient difference of these two factors equals \(2\sqrt{-b_c}\), so bounding it by elementary symmetric sums gives
\[
 |b_c|\ll_n(1+|e_c|)^{1-s/d}.
\]
If \(|b_c|\to\infty\), then \(e_c^3=(4\kappa^3/f_n^2)b_cu^{-2n}\) implies \(|e_c|/|b_c|\to0\), contradicting this inequality. Thus \(b_c\) stays bounded and \(e_c\to0\). The two monic degree-\(d\) factors admit limiting factors \(B_+,B_-\) of \(R_*\), and
\[
 T^n-1=U_*B_+B_-,\qquad B_+-B_-=\lambda U_* .
 \tag{3}
\]
Squarefreeness shows \(B_+\ne B_-\), so \(\lambda\ne0\).

## 2. Reciprocity rules out the limiting factorization

If a monic polynomial \(Q\) of degree \(m\) has all roots on the unit circle, then
\[
 Q^\#(T):=T^m\overline{Q(1/\bar T)}=\overline{Q(0)}Q(T).
\]
Apply the degree-\(d\) reciprocal-conjugation operation to (3)'s difference. The reciprocal-conjugate of its right-hand side is
\[
 \bar\lambda\,\overline{U_*(0)}\,T^{d-s}U_*(T),
\]
hence divisible by \(U_*\). On the left, reduce modulo \(U_*\) and use \(B_+=B_-\bmod U_*\); the result is
\[
 \bigl(\overline{B_+(0)}-\overline{B_-(0)}\bigr)B_-(T)\equiv0\bmod U_*.
\]
The scalar is \(\bar\lambda\,\overline{U_*(0)}\ne0\). This contradicts \(\deg U_*=s\ge1\) and the pairwise coprimality of the factors of \(T^n-1\). Thus the constructible set of \(c\)'s is finite.

The uniform \(O_n(1)\) bound follows by bounding the number of irreducible components of the coefficient variety (1): use coefficients of \(U,V\), the constant \(c\), and an auxiliary variable making the product of the two specified leading coefficients invertible. The number of variables/equations and their degrees are bounded solely in terms of \(n\). Each irreducible component has only one value of \(c\), since the total image is finite. Sum over the finitely many possible \(s,d\) if needed.

## 3. Sharp elementary low-\(s\) bound, and surviving regimes

When \(s=1\), write \(U=a(T-\alpha)\), \(c=-F(\alpha)\), and let \(X=T-\alpha\). If \(d\ge3\), the monic-at-infinity polynomial part of the square root of
\[
 R_\alpha(X)=4\frac{F(\alpha+X)-F(\alpha)}{X}
\]
must equal \(\sqrt{3a}V(\alpha+X)\) up to sign, because the difference between \(R_\alpha\) and that square is \(a^3X^2+4\kappa a\) of degree \(2<d\). Consequently its squared coefficient of \(X\) equals the coefficient of \(X\) in \(R_\alpha\). This is a polynomial equation in \(\alpha\) of degree at most \(2d-1\): the constant and linear terms of the polynomial square root have degrees at most \(d\) and \(d-1\) in \(\alpha\), by taking the formal expansion at infinity.

Its leading coefficient is nonzero. To calculate it, keep just the highest term \(f_n T^n\) and scale \(X=\alpha x\). The polynomial part of the square root of \(((1+x)^{2d+1}-1)/x\) is the polynomial part of \(x^d(1+1/x)^{d+1/2}\). Its constant is \(b=\binom{d+1/2}{d}\) and its linear coefficient is \((2d/3)b\); the scaled linear coefficient of the original polynomial is \(d(2d+1)\). Agreement would give \(b^2=3(2d+1)/4\). Since \(b=(2d+1)\binom{2d}{d}/4^d\), this would make the odd \(2d+1\ge7\) divide \(3\cdot16^d\), impossible. Thus there are at most \(2d-1\) possible \(\alpha\)'s and translates here, for any \(\kappa\).

The argument deliberately leaves the regimes \(\deg U=\deg V\) and constant \(U\) outside its scope. Indeed for the pure cubic the noncancellation class has infinite families of exact polynomial translates:
\[
 U=T^2-a^2,\quad V=aT,\qquad
 \frac{U^3+3UV^2}{4}=\frac{T^6-a^6}{4}.
\]
This is a literal obstruction to an unrestricted algebraic translate bound, not a genuine native-root counterexample to the main estimate. For example on an inert raw-injective \(p\)-row, equal sixth-power residues force the \(a\)'s equal up to sign and give the same unordered pair of root residues. A supplied chart on the genuine same \(p\)-row has the stronger separate [raw p-reduction test](support-native-p-special-fibre-rational-low-genus-cut.md).
