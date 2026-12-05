# Every supplied native gap curve in the original exact-T principal graph

The [old-prime affine/axis-contact principal count](support-b09-exact-T-principal-gap-lines.md) extends to **any** supplied native plane curve in the two target raw-gap residues. For each real first transition \(E\), one can prescribe an arbitrary union of curves of total degree \(D\), and any fixed nonzero principal value \(H_*\) for that row. On the original clean root-scale prime \(p\asymp n\), at most \(O(LDp)\) true targets remain, with the same exact integer transition increment \(T\ne0\), actual four roots on each side, and uncopied original weights. The constants are independent of the curve coefficients, and the dependence on total degree is linear. This is not a claim that unrestricted principal neighbors necessarily concentrate on such curves.

## 1. Retained data and a universal pole test

Keep the real chart (and notation) of [the affine note, §1](support-b09-exact-T-principal-gap-lines.md): \(E=(a,b)\), \(a=(x,y),b=(u,v)\), \(F=(c,e)\), \(c=(z,w),e=(Z,W)\), \(r=z-w,s=Z-W\), with midpoints \(t,m\) and unchanged cubic increment \(T\). The prescribed graph equation is the genuine
\[
      H(E,F)=\frac{\varphi(a,b)\varphi(c,e)}
                        {\varphi(a,c)\varphi(b,e)}=H_*\in\mathbf F_p^\times,\qquad
      \varphi=UN/B .
\]
The native signed raw/score injection and static physical masks are as in the original graph; arbitrary pairwise Schur modification is not used. Transposition of both legs is the literal symmetry of this \(H\) and replaces \(T\) by \(-T\). All finite unary screens apply symmetrically to the two source heads. Primes \(p\le13\) may be bounded trivially (the raw-injective input then has bounded size). It suffices to treat irreducible geometric components \(\Gamma(r,s)\), discarding \(rs=0\); a constant gap on either side has the already proved \(O(Ln)\) exact-score bound.

Lift \(\Gamma\) to the original carry surface, whose equation over \(k(\Gamma)(t)\), \(k=\overline{\mathbf F}_p\), is
\[
 m^2=(r/s)t^2 +
         \{T-(s^3-r^3)/4-\kappa(s-r)\}/(3s).
\]
If the quadratic splits, the constant term must vanish, so \(\Gamma\) is a component of \((s-r)(s^2+sr+r^2+4\kappa)=4T\). For \(T\ne0\bmod p\) each nonvertical component meets \(s=0,r\ne0\): the polynomial is monic up to sign in \(r\), so each such component is finite and surjective over the \(s\)-line and all points above \(s=0\) have \(r\ne0\). For \(T=0\bmod p\), \(s=r\) is dead in the literal numerator; the nonpure conic has a finite transverse axis contact; and the pure remaining proportional lines are the signed score aliases excluded in the affine note. Thus every possible split component is already paid by the affine note's finite axis-contact or alias analysis. Also pay all remaining nonsplit curves with either such finite axis contact by that same argument.

For every other case the carry surface is integral on its open live gap chart. To prove \(H\) is not identically the prescribed finite nonzero value, specialize \(z=\alpha\), where \(\alpha\) is one of the three distinct geometric roots of \(P(\alpha)=P(x)\). Those roots are distinct after derivative-critical and \(-3x^2-4\kappa=0\) unary deletion; this is a cost \(O(Ln)\) actual source vertices as before. Then \(\varphi(a,c)=0\) generically as a function along \(z=\alpha\) (its true head numerator vanishes and the other factors are not identically problematic). It is enough to make \(\varphi(c,e)\) and \(\varphi(b,e)\) generically finite and nonzero on one lifted germ. This is only an algebraic boundary test, not the insertion of a fake physical root. In particular, after clearing denominators, a finite geometric point with the other factors units cannot satisfy the identically constant equation.

For future use, with \(Q_\alpha(r)=Q(\alpha,\alpha-r)\) and \(G_\alpha(r)=rQ_\alpha(r)\), the exact determinants on this boundary are
\[
 N_{ce}=\frac{r^2-s^2}{s}\,Q_\alpha(r)+\frac{rT}{s},
 \qquad
 N_{be}=\frac{k_b(G_\alpha(r)+T)}{s}-s Q_b,                  \tag{1}
\]
where \(k_b\ne0\) and \(Q_b=Q(u,v)\ne0\) on the clean actual source. For distinct \(\alpha,\beta\), \(G_\alpha-G_\beta=3r(\alpha-\beta)(\alpha+\beta-r)\) is never identically zero when \(r\) varies. Moreover if \(h_x=Z-\alpha,\ h_y=W-(\alpha-r)\), and \(U=P(Z)-P(\alpha)\), actual \(G_e-G_c=T\) gives the exact denominator identity
\[
           B_{ce}
    =\frac{(h_x^2-h_y^2)U-h_x^2 T}{h_xh_y},\qquad h_x-h_y=s-r.       \tag{2}
\]
It follows just by writing \(Q(Z,\alpha)=U/h_x\) and \(Q(W,\alpha-r)=(U-T)/h_y\), not by substituting a score in the literal \(N\).

## 2. An unequal pole order, and a common pole away from ratio \(1\)

Work at any pole of \(r\) or \(s\) on the normalization of the projective completion of \(\Gamma\). Formal leading orders are over \(k\) at that place, with a quadratic extension allowed for \(m\). If their orders differ, transpose if necessary so that \(s\) has the larger positive pole order, i.e. \(r=o(s)\) there. Then \(G_e=G_\alpha(r)+T=o(s^3)\), so \(Z/s,W/s\) have leading constants \(A,B\) satisfying \(A-B=1,\ A^3=B^3\). They are both nonzero. Both moving head factors have cubic growth in \(s\); both denominators have nonzero cubic leading coefficient \(-AB\) in \(s\), since \(r=o(s)\) and the fixed source gap \(k_b=o(s)\). The first determinant in (1) is dominated by \(-sQ_\alpha(r)\) if \(r\) grows; if \(r\) is finite, choose one of the three \(\alpha\)'s for which \(Q_\alpha(r_0)\ne0\) at its limit (quadratic in \(\alpha\)). In the finite case the second determinant is dominated by \(-sQ_b\). In the growing case **do not assume** this latter dominance: \(r^3/s\) may match or exceed \(s\). Instead (1) shows \(N_{be}\) can be identically zero for at most one \(\alpha\), since their score differences are different exact functions of \(r\). Thus we can choose \(\alpha\) making every factor live generically.

At a common pole of equal order write \(s/r\to\lambda\ne0\). If \(\lambda^3\ne1\), use the already verified two leading branches \(Z/r\to A,\ W/r\to B\), where \(A-B=\lambda,\ A^3-B^3=1\). Then both \(A,B\ne0\), \(B_{be}/r^3\to-\lambda AB\), and some branch has \(B_{ce}/r^3\to A[1-\lambda-(2+\lambda)B]\ne0\). These expressions depend only on \(\lambda\), not on lower-order gap coefficients or \(\alpha\). The double leading case \(\lambda^3=4\) has nonzero bracket \(1+\lambda^2/2\), as proved in the affine note. Here \(N_{be}\) has nonzero quadratic lead \(k_b r^2/\lambda\). If the first determinant in (1) does not have a nonzero cubic lead (possible at \(\lambda=-1\)), choose \(\alpha\) avoiding its identically zero value, possible for at most one \(\alpha\) unless \(r^2=s^2\) identically. In that last case it is either constant nonzero (\(T\ne0\bmod p\)) or the dead numerator case already removed.

If \(\lambda^3=1,\lambda\ne1\), choose the branch \(Z\sim\lambda r,\ W=o(r)\), admissible since the surface is integral. Both head factors and the two determinants remain nonzero (now \(1/\lambda-\lambda\ne0\)), and the leading \(B_{ce}\) coefficient is \(\lambda(1-\lambda)\ne0\). Put \(\delta=s-\lambda r=o(r)\). If \(\delta\) has a pole, then \(W\sim-\delta\); if \(\delta\) has finite limit \(\delta_0\), then \(W\to-\lambda\alpha-\delta_0\). To see both claims, write \(Z=\lambda(r-\alpha)+u_0\), \(u_0=o(r)\). In the score equation the high root contributes \(3\lambda^2 r^2u_0\) up to lower order; the change from scaling the linear term is \(O(r)\). If \(u_0\) fails \(o(\delta)\) when \(\delta\) grows, the high-root term dominates both \(O(r)\) and the tail terms of order \(O((1+|u_0-\delta|)^3)\), impossible. If \(\delta\) stays bounded, the same comparison forces \(u_0\to0\). This argument compares pole orders, not real sizes. Thus \(B_{be}\) is nonzero generically: if \(W\) has a pole it has leading \(-\lambda^2 r^2W\), and otherwise one can choose \(\alpha\) to avoid the sole possible \(W\)-limit equal to the fixed source tail \(v\). There is no tuned finite-tail assertion about an omitted branch that would be needed for a split surface.

## 3. Common pole with ratio \(1\): the two coupled exceptional coefficients

It remains to take \(s/r\to1\) and use the branch \(Z\sim r,\ W=o(r)\). Write \(\delta=s-r=o(r)\). Both head factors and \(N_{be}\sim k_b r^2\) are nonzero. The same order comparison as in §2 (now no \(O(r)\) scaling error) shows \(W\sim-\delta\) if \(\delta\) grows, and \(W\to-\alpha-\delta_0\) if \(\delta\) is finite. Thus \(B_{be}\) rules out at most one \(\alpha\). At \(T=0\bmod p\), (1) and (2) give nonzero \(N_{ce},B_{ce}\) on the nondead \(s\not\equiv r\) curve, since \(h_x,h_y\sim r\) and \(P(Z)-P(\alpha)\sim r^3\).

For \(T\ne0\bmod p\), (1) and (2) give respective leading terms \(T-2\delta r^2\) and \(2\delta r^2-T\); either can vanish identically only if \(\delta r^2\to T/2\). In this tuned case put \(Z=r-\alpha+u_0\), \(W=-\alpha+u_0-\delta\). The score equation and \(\delta=O(r^{-2})\) give \(u_0=O(r^{-2})\) (the high-root linear coefficient is \(3r^2+O(r)\), while the tail is bounded). Direct expansion in (1),(2) then gives
\[
\begin{split}
 B_{ce}&=2\delta r^2-T-2\alpha\delta r+O(r^{-2}),\\
 N_{ce}&=T-2\delta r^2+6\alpha\delta r+O(r^{-2}).
\end{split}                                                        \tag{3}
\]
The term \(2\delta r^2-T\), including any fractional lower orders on the normalized curve, is the **same** function for all \(\alpha\). Either of the two identity failures would require \(r(2\delta r^2-T)\) to have finite limit. If that limit exists, the two bad values would have to satisfy \(\alpha_B=3\alpha_N\); each identity can remove at most one root separately. If these are two distinct cubic preimages of \(P(x)\), the third is \(-4\alpha_N\) and Vieta gives \(\kappa=-13\alpha_N^2\). Away from the finitely paid small primes, this forces \(P(x)\) into a globally finite set, independent of \(\Gamma,p\)'s other coordinates, or the chosen target level. Remove those finitely many head residues (again \(O(Ln)\) actual transitions, applied also on the transposed side). Then the joint \(N_{ce},B_{ce}\) failures affect at most one of the three \(\alpha\)'s altogether. The separate \(B_{be}\) failure can affect at most one more. The remaining \(\alpha\) makes the literal head-zero test work. No claim was made that either of the two moving cofactors never cancels individually on this tuned germ.

## 4. Final degree and actual weight budget

The cases exhaust a common or unequal pole of the two nonconstant functions on the projective curve, and the finite contact and split components were already disposed of. Thus every surviving surface component is cut to dimension at most one by the cleared fixed-degree \(H=H_*\) equation on the live chart. Intersect the degree-\(D\) gap polynomial with the fixed-degree carry and principal equations. After discarding components entirely off the live chart, the total degree of the contributing curve/point components is \(O(D)\) by the degree Bézout bound. For each geometric affine curve component take a raw coordinate nonconstant on that component; at each of its \(p\) base-field values there are at most its degree many points. Isolated points have the same degree budget. This gives \(O(Dp)\) on the complete native graph before the physical lifts, without \(D<p\). The original native root injection reads each coordinate and existing word lifts cost at most \(L\). Constant-gap components were paid directly at \(O(Ln)\) each.

Therefore the true positive product-weight mass on per-source menus of total degree at most \(D\) is
\[
                  \ll L(n+Dp)b_* S
\]
for original maximum and total weights \(b_*,S\) on each side. This includes all finite source screens, is on the *same* old exact-\(T\) principal graph, and applies for power-growing total degree if the indicated budget is useful. It does not produce these curve menus from an arbitrary principal roster. In particular the [six independent external outer leaves](https://github.com/Su-long-ai/math/commit/02cbc07d5d634aec6fb03f202c1d9fac2a191050) constrain differently indexed common-head center rank-drop polynomials and do not themselves place the exact-\(T\) principal neighbors into this gap-plane menu. The main proof and the unrestricted tensor estimate remain open.

[Regression](../experiments/check_support_b09_exact_T_all_gap_curves.js) checks literal simultaneous tuned \(B,N\) expansions by finite Laurent convolution (not by the proof's rearranged expression), their \(2D-\alpha T\) versus \(3\alpha T-2D\) coefficients, and the exact cubic-fibre unary exception.
