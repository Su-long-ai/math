# Raw-endpoint large sieve with an unrestricted source shore, including truly offset score planes

**Proved.** Let \(q>3\) be a prime and \(f(z)=z^3+\kappa z\) over \(\mathbf F_q\). The source rows may now be **any distinct unordered pairs** \(i=\{x,u\}\) with \(x\ne u\); neither their scores, degrees at one raw endpoint, nor their overlap graph are restricted. The target is any subcollection of actual binary pairs \(\{a,b\}\) with one raw score \(D=f(a)+f(b)\). The phase is the actual four-endpoint resultant sign
\[
 J_i(a,b)=\chi((x-a)(x-b)(u-a)(u-b)),\qquad \chi(0)=0 .
\]
Multiplying all entries by the constant \(\chi(-3)\) has no effect. For nonzero \(D\), the actual target is uniquely parametrized by \(t=a+b\). With arbitrary complex source coefficients \(c_i\) and any fixed \(k\ge1\),
\[
 \sum_{\text{true target sums }t}\left|\sum_i c_i J_i(a,b)\right|^{2k}
 \ll_k q\|c\|_2^{2k}+\sqrt q\|c\|_1^{2k}.                 \tag{1}
\]
This strengthens the [same-score sieve](support-native-single-score-discriminant-jacobi-large-sieve.md): it allows arbitrarily many source scores **in one norm**, not one triangle or Cauchy bound per source score. It applies, in particular, to a genuinely shifted score plane \(C\ne D\) before any shifts are removed. The same estimate holds at \(D=0\), on excluding signed-opposite source pairs, with both target components counted separately. It is a theorem for the literal \(K\) sign, not necessarily for the rational quartic's \(K+hL/3\) sign on unequal raw scores.

## 1. Raw per-endpoint cubics

When \(t\ne0\) the target quadratic has product \(ab=(t^2+\kappa-D/t)/3\). Put
\[
 H_x(t)=f(t-x)+f(x)-D=t^3-3xt^2+(3x^2+\kappa)t-D .
\]
Then \(H_x(t)=3t(x-a)(x-b)\) on the actual target, so
\[
 9t^2 K=H_x(t)H_u(t).                                      \tag{2}
\]
For \(D\ne0\) these monic polynomials have no zero root. A fixed geometric root \(\alpha\) can belong to \(H_x\) for at most two distinct \(x\), by its quadratic equation in \(x\) with leading coefficient \(3\alpha\). Each \(H_x\) has an odd-multiplicity root because it has degree three. For distinct \(x,u\) a common root can only be \(t=x+u\), since their difference is \(3(u-x)t(t-x-u)\); this happens precisely at source score \(C=f(x)+f(u)=D\). Thus \(H_xH_u\) is nonsquare if \(C\ne D\). If \(C=D\), \(S=x+u\ne0\), divide it by \((t-S)^2\): the quotient is the monic quartic
\[
 t^4-St^3+(S^2+3\kappa-D/S)t^2-Dt+D^2/S^2 .
\]
A square would be \((t^2-St/2+D/S)^2\) and hence \(D=S^3/4+\kappa S\), which forces \(x=u\). This proof does not presume distinct roots for the individual cubics.

For each possible nontrivial geometric squareclass of \(H_xH_u\) there are **at most four unordered source pairs**, irrespective of the number of source scores or other pairs sharing \(x\). Indeed choose any odd root of the prescribed class. It gives at most two choices for one endpoint \(x\). For each candidate the residual class equals \([H_u]=[H_xH_u][H_x]\), and is necessarily nontrivial for a true pair. Any one of its odd roots gives at most two possibilities for \(u\). This is not a maximum *overlap degree* for rows (which can now grow with \(q\)).

## 2. Bounded-degree random signs control all square products

Here is the reusable weighted sieve step. For monic polynomials \(P_i\) over \(\mathbf F_q\) of degree \(\le d\), let \(B\) bound the number of rows per squareclass, including the trivial class if present. Let \(\epsilon_\pi\) be independent uniform signs for each monic irreducible factor in this finite family and \(w_i=\prod_{\pi:v_\pi(P_i)\ \mathrm{odd}}\epsilon_\pi\). For every tuple the expectation of its product of \(w_i\)'s is exactly the indicator that the product polynomial is a square; \(\mathbf F_q\) is perfect and the polynomials are monic. The absolute-coefficient square part in the \(2k\)-moment expansion consequently costs at most
\[
 q\,\mathbf E\big|\sum_i |c_i|w_i\big|^{2k}
 \le q(2k-1)^{dk}B^k\|c\|_2^{2k}.
\]
Indeed the Walsh polynomial has degree at most \(d\); use the [Blais–Tan even-moment hypercontractive inequality](https://theoryofcomputing.org/articles/v009a029/) and orthogonality of the distinct characters, grouping at most \(B\) coefficients per class. This gives the estimate for complex input coefficients too because only the majorant of the square part uses positivity. Nonsquare products cost \(O_{d,k}(\sqrt q)\) each by the quadratic Weil bound (including deletion at even repeated roots). Apply the result with \(d=6,B=4\) to (2), completing in \(t\) after taking the even absolute moment. The target points where the actual resultant is zero already have the right character in (2). There is no fictitious diagonal removal.

The transpose on the *unrestricted raw pair plane* is also available. For target coefficients \(b_{\{a,b\}}\) on distinct nonrepeated unordered pairs in a fixed score plane, complete the two independent raw source variables \(x,u\) over \(\mathbf F_q^2\). The expanded sum for a tuple of targets is the square of a single complete character sum of \(\prod_j (X-a_j)(X-b_j)\). For nonsquares its absolute size is \(O_k(q)\); the square part is treated by the same Walsh lemma with \(d=2,B=1\) for distinct unordered nonrepeated target pairs. In fact this transpose does not require a fixed target score. Thus
\[
 \sum_{x,u}\left|\sum_{\{a,b\}} b_{\{a,b\}}\chi((x-a)(x-b)(u-a)(u-b))\right|^{2k}
 \ll_k q^2\|b\|_2^{2k}+q\|b\|_1^{2k}.
\]
For unit-bounded weights this gives power saving for a source collection of \(m>q^{1+\sigma}\) distinct raw pairs and any target collection of \(l>q^\tau\) distinct nonrepeated pairs, for fixed \(\sigma,\tau>0\), taking \(k\) large. At fixed target score, (1) instead gives saving for \(l>q^{1/2+\sigma}\) with merely \(m>q^\tau\). The latter neither fixes nor charges a menu of source scores. The transpose estimate is symmetric if the roles of the unrestricted raw collections are exchanged.

## 3. The two zero-score components

At \(D=0,t\ne0\) cancel \(t^2\) in (2). Then \(9K=G_x(t)G_u(t)\) where \(G_x(t)=t^2-3xt+3x^2+\kappa\). The only endpoints with trivial geometric class are the at most two satisfying \(3x^2+4\kappa=0\). Distinct separable monic quadratics cannot share a squareclass unless they coincide; the linear coefficient recovers \(x\). A distinct nonsigned-opposite source pair therefore gives a nontrivial product class, since two distinct exceptional endpoints would be opposites. The same two-stage reconstruction gives at most four choices: at each known odd root the leading coefficient in the endpoint is \(3\); if the residual class is trivial there are at most two exceptional endpoints instead. The true conic component is injectively parametrized on unordered pairs by \(t\).

At \(t=0\) write \(b=-a\); the raw polynomial is \((a^2-x^2)(a^2-u^2)\). Away from \(x=\pm u\) it is nonsquare, including a possible single zero endpoint; its odd branch set determines the two squared endpoints (with a missing second parameter inserted as zero, if needed). Thus at most four unordered source pairs share a class. Completing in \(a\) covers all true unordered targets on this line at bounded multiplicity. These branches do not assert a subpower *integer* lift of an exact opposite-pair score; actual multiplicity must still be included when pulling back a modular estimate.

## 4. Receiver and open threshold

The [unprojected pair-atom probe](support-joint-large-probe-pair-atom-lower.md) changes actual raw score planes by the known input bias; the offset cannot validly be absorbed by calling a root-coloured function a cubic. Formula (2) evaluates the literal \(K\) without doing this, even if each source has a different raw score. Vertex-separable weights can be folded by their true multiplicities. At an original unbiased \(q\mid h\), the equal-score specialization recovers the extra Jacobian 2-torsion sign; if \(q\nmid h\), use only the raw resultant interpretation unless the corrected invariant is separately addressed. The probe's squared-atom lower is not an above-trivial coherent lower for this phase. A target-dependent prime choice or arbitrary two-variable edge mask is not a separable weight. Both shores can be sub-root-sized in the forced cells. Consequently (1) does not close the original weighted global sum.

[Exact regression](../experiments/check_support_jacobi_score_free_chaos.js): 438 nonzero planes, 113,370 distinct raw-pair/plane cases, 1,505,352 true resultant evaluations of which 1,448,934 have unequal raw scores, plus 56,352 nonzero-parameter and 58,968 opposite-line zero-score tests at nine primes. It factors the raw endpoint cubics to verify the squareclass fibre cap directly (observed largest two, rigorous cap four).
