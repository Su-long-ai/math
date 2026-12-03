# Non-pure two-companion divisor recovery and true simple square marks

This is a second exact continuation of [the non-pure three-companion estimate](support-b10-nonpure-three-companion-interpolation.md). It concerns the **same actual** B10 two-line rows, and records a stronger two-companion conditional cut at shallow sizes. It does not assert that all primitive directions have its square mark.

Keep the true notation \(u,v,d_1,d_2,Z,W,T_0,C_0,A,L\) from that note. Assume \(abA\ne0\), \(\kappa\ne0\), and \(\gcd(a,b)=1\). The hidden primitive axes have height \(\le H\), and \(D=\operatorname{sf}(-ab)\) is their true switched class. Define the two explicit polynomials
\[
  F_+(X)=T_0X^6+3\kappa X^4+C_0X^3+Z^2,\qquad
  F_-(X)=T_0X^6+3\kappa X^4-C_0X^3+Z^2.
\]

## 1. Actual divisibility gives a square-root inventory

The exact identity \(T_0 A^2-C_0 A+Z^2+3\kappa A L=9abK^2\) gives
\[
                             a\mid F_+(b),\qquad b\mid F_-(a).
\]
The quantities and every coefficient have polynomial height in the actual corpus. Write \(a=A_0s^2\), \(b=B_0t^2\), with signed squarefree \(A_0,B_0\) and \(|A_0B_0|=|D|\). Splitting the signed classes takes divisor-many choices. Enumerate the axis with the larger squarefree coefficient, say \(b\) (the other orientation is symmetric). It has \(O(\sqrt{H/|B_0|})\) choices. Whenever \(F_+(b)\ne0\), the other primitive axis divides this actual nonzero integer, so goes at divisor cost.

There are at most six values of \(b\) with \(F_+(b)=0\). At each such \(b\), the corrected exact equation with \(a=A_0s^2\) makes a plane double cover
\[
 -D w^2=T_0 (a^3-b^3)^2+(3\kappa(a-b)-C_0)(a^3-b^3)+Z^2 .
\]
This polynomial in \(s\) is not a square times a constant even over \(\overline{\mathbb Q}\). Otherwise \(w=c(a^3-b^3)+R(s)\) with \(c\ne0\) and \(\deg R\le2\) by comparing leading degrees \(12,8\). The equation after subtracting the leading square would force the polynomial multiplying \(a^3-b^3\) to vanish because its degree is six, greater than \(\deg R^2\le4\). Then \(R^2\) is constant, incompatible with the nonconstant \(3\kappa(a-b)\) term. Thus [Chow–Dietmann, Theorem 2.2](https://wrap.warwick.ac.uk/167876/1/WRAP-Towards-van-der-Waerdens-conjecture-Chow-22.pdf#page=6) with the monomial \(w^2\) gives \(M^{o(1)}(1+H/|A_0|)^{1/4}\) choices. This is no larger than \(M^{o(1)}\sqrt H/|D|^{1/4}\) since \(|B_0|\le H\). The congruence and exception estimates therefore give
\[
              M^{o(1)}\frac{\sqrt H}{|D|^{1/4}}
\]
primitive directions at the fixed true two-companion exposure, or \(M^{o(1)}\sqrt H\,Y^{3/4}\) over a menu of at most \(Y\) different signed \(D\)'s. Known directions still recover both actual base coordinates by the nonzero quadratic coefficient \(-aA/b^3\) from \(B,C\), exactly as in the three-companion proof. This alone does not beat the worst balanced three-companion threshold.

## 2. Simple roots at the actual hidden square marks

Suppose the target has a squarefree \(q\mid s\), so \(q^2\mid a\). Fix an odd \(p>3\) dividing \(q\). In particular \(p\nmid b\). For the actual hidden opposite-slot endpoints \(y_0=y,\ y_1=y+b u,\ y_2=y+b v\), direct evaluation of the real coefficients modulo \(p\) gives
\[
       F_+'(b)\equiv
       3 b^3\bigl(\kappa-3(y_0y_1+y_0y_2+y_1y_2)\bigr)\pmod p .
\]
Indeed \(A\equiv-b^3,\ B\equiv-3b^2y,\ C\equiv-3by^2-\kappa b\), and the \(b^3\) coefficient after inserting \(Z=B+A(u+v),W=C-Auv\) is \(-3uv\). The symmetric formula for \(F_-'(a)\) at \(p\mid b\) involves the three literal \(x_i\)'s. In particular this tests the actual root of the congruence; one does **not** need an entire discriminant to be a unit.

If all these derivative tests are nonzero on a selected \(q\), and \(q\) is prime to six, then \(t\) is a simple root of \(F_+(B_0T^2)\) modulo every \(p\mid q\), since \(p\nmid B_0t\). Each prime has at most twelve simple roots, each lifting uniquely to \(p^2\). At the fixed exposure, for \(|t|\le T_b=\sqrt{H/|B_0|}\) the count over all squarefree \(q\) in \([Q_1,Q_2]\) is
\[
            \ll M^{o(1)}(T_b/Q_1+Q_2);
\]
this follows by summing \(12^{\omega(q)}(1+T_b/q^2)\); no assumption is made that a typical residue has a representative in the true interval. For each such \(b\) with \(F_+(b)\ne0\), read \(a\) by divisors as before. If \(F_+(b)=0\), use the actual double-cover exception of §1, with cost \(M^{o(1)}H^{1/4}\) irrespective of \(q\). Taking \(Q_1,Q_2\) within a fixed small exponent of \(T_b^{1/2}\) gives a uniform number \(M^{o(1)}H^{1/4+O(\epsilon)}\) of hidden primitive directions per \(D\). This is a real **intermediate square divisor of the primitive axis**, not the common scale \(\gcd(g_1,g_2)\) of the two switched gaps that was first divided out.

The simplicity condition can use the same actual companion pool with changing partner choices. For a fixed true base and the corresponding true lower line, let \(\mu_p\) be the largest fraction of its **qualified actual companions** in any residue \(y_j\bmod p\). Given the first chosen companion, the bad equation in \(y_2\) is linear, with coefficient \(3(y_0+y_1)\). If this is zero then the whole second row can be bad only in the single first-companion class \(y_1=-y_0\). Thus at most \(2\mu_p\) of all ordered true partner pairs are bad at \(p\), apart from the negligible repeated-root deletion. For a fixed squarefree \(q_*\mid s\) of target size, supported away from six, the average logarithm of its bad prime product on this same pool is at most \(2\sum_{p\mid q_*}\mu_p\log p\). If this is \(\le\epsilon^2\log q_*\), Markov leaves at least \(1-\epsilon\) of the actual partner pairs with a clean true subproduct \(q\ge q_*^{1-\epsilon}\). They pay the small \([Q_1,Q_2]\) exponent slack above. This is a weighted logarithmic criterion on the **actual** pool; asking for a fixed good residue set at all primes is unnecessary, but arbitrary concentration cannot be ignored. For example any fixed small upper bound on \(\mu_p\) over the primes used is enough after matching it to \(\epsilon\).

## 3. Insert the two-companion bound in the original U-count

For a path eligible for this cut, require \(\gg R^2\) actual ordered pairs of distinct companions on both same true lines, satisfying the hidden square mark of §2; one line is selected as visible, of primitive height \(P_{\rm vis}\) at least the hidden height. The logarithmic criterion supplies this pair count for that individual original path when it has \(R\) eligible companions with that criterion; it does not substitute total fan size for a true compatible partner count. The original unweighted true-pad reduction is then the same as in [the three-companion note](support-b10-nonpure-three-companion-interpolation.md#3-a-third-genuine-companion-gives-all-coefficients-for-every-fixed-cubic). Expose visible base and first partner with their two true third roots at \(E_6\) cost. The extra visible actual partner costs \(M^{o(1)}(1+M/P_{\rm vis})^{1/3}\) (the same verified lopsided plane bound). Hidden steps divide the true nonzero scores. The new inventory is \(M^{o(1)}Y P_{\rm vis}^{1/4+O(\epsilon)}\), followed by the true hidden start quadratic and original top/hub factor \(nU\). Divide by the actual \(R^2\) pairs, not by \(R^3\). Thus the relative cost at \(M\asymp n^2,E_8\ge n^{5+\delta}\) is at most
\[
 M^{o(1)+O(\epsilon)}\,Y n^{-1/2-\delta/2}
                        P_{\rm vis}^{1/4}(1+M/P_{\rm vis})^{1/3}R^{-2}.
\]
The small visible-pitch regime \(P_{\rm vis}\le B_0=R n^{1/2+\delta/2-\xi}/\sqrt Y\) is already payable by the one-pair primitive inventory in that note. Use here a common absolute menu \(|D|\le Y\) on both lower columns, so that selecting the visible larger pitch and the opposite exposed block never implicitly reveals a hidden target-specific menu. In the remaining visible pitch range \(B_0<P_{\rm vis}\ll M\), the last display is bounded by
\[
             M^{o(1)+O(\epsilon)}\,Y^{25/24}
                    n^{\,1/8-13\delta/24+\xi/12}\, R^{-25/12}.
\]
This pays the compatible cells already at \(R\ge Y^{1/2}n^{(3-13\delta)/50+\eta}\) with any fixed slack \(\eta>0\), also keeping \(R\) a fixed positive power and choosing \(\epsilon,\xi\) small enough. The original root marks and all exact score changes are retained. The hard residual now explicitly includes primitive directions with no suitable intermediate square divisor and true companion concentrations which fail the simple-mark criterion; a small switched product class by itself gives neither.

[Exact regression](../experiments/check_support_b10_nonpure_primitive_square_marks.js) verifies both congruences, both derivative factorizations and simple Hensel lifting on literal roots, including an explicit \(\kappa=1,(a,b)=(225,4)\), \(5^2\mid a\) chart. It is not a source of an asymptotic main-proof claim.
