# Exact crossed norm–subtotal cuts without supplying either label

These are upper bounds on supplied geometric or primitive-direction strata, not a claim of containment of the generic prime-aligned tuples. Work on the positive injective tail of the fixed depressed cubic \(f(x)=x^3+kx\) on the genuine root set of size \(n\), with polynomial height \(M^{O(1)}\). Retain eight distinct roots and use the crossed roles
\[
 \begin{gathered}
 h_i=x_i-y_i,\quad S_i=x_i+y_i,\quad C_i=(h_i^2+3S_i^2)/4+k>0,\quad V_i=h_iC_i,\\
 D=V_1+V_s=V_2+V_4,\quad L=h_1,\quad H=h_2,\quad C=C_1+C_s,\\
 U=D-HC,\qquad W=LH\ne0,\qquad N=U^2+W^2 .
 \end{gathered}
\]
All complexity, degree and coefficient-height exponents below are fixed. Standard scalar binary score and cofactor norm rows are divisor-sized at nonzero score, and the total scalar equal-score pair count is \(O_\eta(M^\eta n^2)\). A fixed signed subtotal of two actual chord scores (sum or difference) has \(O_\eta(M^\eta n^2)\) representations: pick one chord and lift the nonzero score of the other; if the other score is zero use the bound on the prescribed score of the first, or the equal-score count when the subtotal itself is zero.

## 1. Arbitrary norm–subtotal curves chosen after the second chord

**Claim.** After observing only the true chord \(2\), assign at most \(J\) nonzero bounded-degree polynomial-height curves \(F(N,D)=0\). Their total number of genuine tuples is \(O_\eta(M^\eta Jn^4)\), with neither \(N\) nor \(D\) fixed. More generally allow \(F(N,D,W)\), provided that, when viewed as a polynomial in \(N,D\), its coefficient polynomials in \(W\) have no nonconstant common factor (so it does not contain a separate vertical \(W\)-condition).

Fix true \(2\), and write the boundary values at a given true \(1\) as
\[
 D_0=V_1=LC_1,\qquad U_0=(L-H)C_1,\qquad N_0=U_0^2+W^2.
\]
Because \(D=D_0+h_s C_s\) and \(U=U_0+(h_s-H)C_s\), the actual nonzero integer \(C_s\) divides the denominator-cleared value \(F(N_0,D_0,W)\). When this boundary value is nonzero, its polynomial height gives divisor-many actual \(C_s\), then divisor-many genuine \(s\) in the definite cofactor norm row. The nonzero score \(V_4=D-V_2\) completes the count.

For \(F(N,D)\), the boundary map \((L,C_1)\mapsto(N_0,D_0)\) is dominant: \(D_0,L\) are independent generically, and
\[
 N_0=(1-H/L)^2D_0^2+H^2L^2
\]
is nonconstant in \(L\) over \(\mathbb Q(D_0)\), since \(H\ne0\). The map from endpoint variables to \((L,C_1)\) is dominant as well (use the independent sum and gap coordinates). Consequently \(F(N_0,D_0)=0\) is a nonzero polynomial condition on the actual first endpoints; its number of points on the genuine \(A\times A\) is \(O_{\deg}(n)\). At each such first chord, the map from the variables of chord \(s\) to \((D,U)\) is dominant: recover
\[
 C_s=(D-U)/H-C_1,\qquad h_s=(D-V_1)/C_s,
\]
and \(h_s,C_s\) are themselves independent generically. Squaring \(U\) and adding fixed \(W^2\) preserves dominance onto the \((N,D)\)-plane. Thus the assigned condition is a nonzero polynomial on the two actual endpoints of \(s\), with \(O_{\deg}(n)\) lifts. The fourth score again lifts in divisor-many ways. Summing both branches over the \(n^2\) choices for actual chord \(2\) proves the claim.

For the three-label extension the only new universal boundary component is
\[
 G_H(N,D,W)=W^2(N-W^2)-(W-H^2)^2D^2 .
\]
Indeed \(D_0,W\) are independent generically and \(N_0=W^2+(W-H^2)^2 D_0^2/W^2\). The linear polynomial in \(N\) given by \(G_H\) is primitive over \(\mathbb Q[D,W]\) (the gcd of its coefficient \(W^2\) and constant part is 1 since \(H\ne0\)). Polynomial division over \(\mathbb Q(W)[D,N]\), then Gauss's lemma, show that a polynomial vanishes identically on the boundary only if \(G_H\) divides it. Strip every \(G_H\) factor and count the branch \(G_H=0\) separately below. The remaining polynomial has nonzero boundary, so at most \(O_{\deg}(n)\) first chords are exceptional. It is still primitive as a polynomial in \(N,D\) over \(\mathbb Q[W]\), so at a fixed genuine rational \(W\) it does not become the zero polynomial. The preceding second grid bound for \(s\) applies unchanged. Stripping factors preserves polynomial coefficient height: multiplication by a bounded-degree power of \(G_H\), whose coefficients have polynomial height, is a finite injective coefficient system of bounded size, and the quotient coefficients are determined by a nonzero minor.

On the removed branch \(G_H=0\) one has \(U=\pm(1-H/L)D\). The plus sign implies \(D=LC\), hence \(h_s=L\). This same-gap sum branch costs fourth scale globally: fix chords \(2,4\) and their \(D\), which cannot be zero here; \(L\mid D\) fixes divisor-many \(L\), and then
\[
 3(S_1^2+S_s^2)=4D/L-2L^2-8k
\]
has divisor-many solutions. For the minus sign one has
\[
 \bigl((2L-H)h_s-HL\bigr) C_s=2L(H-L)C_1 .
\]
If \(H\ne L\), at fixed genuine \(1,2\) the nonzero RHS gives divisor-many \(C_s\), then divisor-many actual \(s\) and \(4\). If \(H=L\) this branch reduces to the same-gap sum already counted. This handles \(G_H=0\) even if it was a common factor in every assigned polynomial. A supplied adaptive condition only on \(W\) is outside the three-label statement; such a condition could become identically true on an entire \((N,D)\)-plane.

As a separate, weaker marking with a different exposure rule: after **first** chord only, any bounded list of curves \(F(N,D)=0\) costs \(O_\eta(M^\eta Jn^5)\). Choose genuine \(s\); \(D,C\) are then known and \(N(H)\) is a nonconstant quadratic with leading coefficient \(C^2+L^2>0\). A nonzero specialization \(F(X,D)\) fixes boundedly many \(H\), then at most \(n\) second chords. The identically zero specializations involve finitely many \(D\), so their \(s\)-scores are prescribed and they are fourth scale even with arbitrary second chords.

## 2. Arbitrary affine offsets after both first and second chords

After the actual chords \(1,2\), instead supply at most \(J\) quadratic graphs
\[
                         N=\lambda D^2+\mu D+\nu .
\]
The fourth-scale upper still holds when \(\mu,\nu\) vary adaptively at polynomial rational height and \(\lambda\) is any fixed rational coefficient from a fixed finite set. In addition, \(\lambda\) itself may vary adaptively if it is nonsquare over \(\mathbb Q\).

For \(\lambda\ne0\),
\[
 (2\lambda D+\mu)^2-4\lambda U^2=\mu^2-4\lambda(\nu-W^2).
\]
At nonzero RHS, the polynomial-height solutions \((D,U)\) are divisor-sized by the uniform binary norm bound after clearing denominators. For nonsquare discriminant this bound follows by passing to a squarefree quadratic field: the resulting algebraic integer divides its nonzero integer norm, each rational prime has at most two prime ideals, and the polynomial-height associates differ by at most \(O(\log M)\) units. This unit bound is uniform in real quadratic fields because distinct positive units have multiplicative separation by the golden ratio (integer trace and norm \(\pm1\)); imaginary quadratic unit counts are uniformly bounded. For square discriminant the nonzero norm factors. Once \(D,U\) are known, \(C_s=(D-U)/H-C_1\) and both remaining scores are determined.

At zero RHS and nonsquare \(\lambda\) there is only the point \(2\lambda D+\mu=U=0\). At zero RHS and \(\lambda=\rho^2>0\) fixed rational square, \(U=aD+c\) for \(a=\pm\rho\) and a known rational \(c\). If \(a=1\), it fixes \(C_s\) directly. Otherwise,
\[
 ((1-a)h_s-H)C_s=(H-(1-a)L)C_1+c.
\]
A nonzero right side gives the usual divisor lift. If zero, \(H=(1-a)h_s\) on this branch, a fixed nonzero rational gap ratio independent of the choice of \(1,2\). Below this is fourth-scale for every fixed ratio. This step is why the square \(\lambda\)'s may be drawn from a *fixed* list, unlike nonsquare \(\lambda\)'s.

When \(\lambda=0,\ \mu\ne0\), \(C_s\mid N_0-\mu D_0-\nu\) after clearing denominators. If this fixed value vanishes, put \(r=h_s-H\); expanding gives
\[
                  r^2C_s=(\mu-2U_0)r+\mu H .
\]
Here \(r\ne0\) and divides a fixed nonzero denominator-cleared multiple of \(\mu H\), after which \(C_s\) is fixed. When \(\lambda=\mu=0\), \(U^2=\nu-W^2\) has at most two options. For each option the row \((h_s-H)C_s=U-U_0\) is divisor-sized if nonzero, or else fixes the ratio \(H=h_s\).

**Fixed gap ratio.** For any fixed nonzero rational \(\gamma\), the branch \(H=\gamma h_s\) costs \(O_\eta(M^\eta n^4)\) globally. Write \(g=h_s\) and \(t=V_2-V_s=V_1-V_4\). Then
\[
 4t=g\bigl[(\gamma^3-1)g^2+3(\gamma S_2^2-S_s^2)+4k(\gamma-1)\bigr].
\]
At \(t\ne0\), choose true \(1,4\) and let \(g\) divide a fixed nonzero denominator-cleared multiple of \(t\). For each such \(g\) the nonzero centered norm \(S_s^2-\gamma S_2^2\) gives divisor-many lifts. A zero centered norm is impossible with positive centers unless \(\gamma\) is a positive square. On that exceptional branch change exposures: choose true \(s\) first, giving \(h_2=\gamma h_s\) and \(S_2=S_s/\sqrt\gamma\), hence at most one actual \(2\). Then \(t\) is fixed and there are \(O_\eta(M^\eta n^2)\) choices of \(1,4\). When \(t=0\), choose actual \(s\); the prescribed gap and score \(V_2=V_s\) give boundedly many actual \(2\), and the equal-score pair of \(1,4\) costs fourth-moment scale. This covers all cases.

In particular \(N=D^2+E\) with \(E\) adaptively supplied is fourth-scale per label. The exact identity \(H\mid N-D^2\) allows an adaptive interval of width \(O(n)\) in \((N-D^2)/H\), equivalently width \(O(n|H|)\) in the original residual, at fifth-scale cost. The same applies to \(N-(D-A)^2\) when the supplied integer \(A\) is a multiple of actual \(H\). These are selected-window cuts, not evidence that the generic tuples have such a window.

## 3. Primitive direction prunings

Set \(g_0=\gcd(U,W)\), \(a=|U|/g_0\), \(m=|W|/g_0\). These are exact, prime-independent labels. The branch \(m\le K\) costs \(O_\eta(M^\eta K n^5)\): each fixed \(m\) satisfies \(H\mid mU\), hence \(H\mid mD\), so \(H\mid mV_4\). Choose true \(4\), then a divisor candidate \(H\mid mV_4\), actual \(2\) at its fixed gap in at most \(n\) ways, true \(1\), and lift the nonzero exact \(s\)-score. In particular if a scaled obstruction has \(U=U_*G^3\) and \(W=W_*G^2\) for fixed nonzero constants and integer \(G\), its \(m\) is at most \(|W_*|\) and lies entirely in this trimmed branch.

For every fixed \(a>0\) there is a fourth-scale upper. After actual \(1,2\), \(W\) is nonzero and fixed, so \(U\) has at most divisor-many possibilities because \(|U|=a g_0\) with \(g_0\mid W\). Then \((h_s-H)C_s=U-U_0\) is a divisor row off \(h_s=H\), and that fixed gap ratio is fourth-scale globally as above. The same argument covers \(a=0\), or a polynomial-height value \(a^2+m^2\) supplied adaptively after actual \(1,2\): the sum-of-two-squares bound first fixes divisor-many \((a,m)\), and \(m\) recovers \(g_0=|W|/m\) and then \(U\) up to sign. A list of \(J\) such values costs \(O_\eta(M^\eta(J+1)n^4)\).

At \(T\ge n^{5+\delta}\) and \(M\le n^{O(1)}\), polynomial-height nonzero \(N\) gives boundedly many prime labels per actual tuple in a positive-power prime band. Thus after a norm extraction of size \(\gg T/\log n\), one may discard \(m\le n^\theta\) and \(a\le n^{1+\theta}\) for any fixed \(\theta<\delta\), choosing \(\eta\) smaller than the margin. This retains actual large primitive directions, but supplies no finite list of curves containing the generic survivors.
