# One adaptive separable equation after two actual anchors

This is an unconditional target-scale cut for the unrestricted cubic residual. It does not supply a universal extra relation. It differs from the [two-horizontal-cut theorem](two-independent-horizontal-cuts.md): **one** extra equation suffices after two anchors, its univariate polynomials may vary by slot, and it need not have any independent column pairs.

Let \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\), and write \(e(t)=\exp(2\pi i t)\). All polynomial degrees and all exponents in the coefficient height bound \(M^{O(1)}\) are fixed. Signs can be included in the polynomials. Given primary polynomials \(P_i\in\mathbb Z[X]\) of degree at least two and auxiliary polynomials \(Q_i\in\mathbb Z[X]\) (constants are allowed), count actual ordered tuples in \(A^m\) for
\[
                 \sum_i P_i(x_i)=V,\qquad \sum_i Q_i(x_i)=B .
\tag{1}
\]
Call the second equation **redundant at the coefficient level** if there is one rational \(c\) with \(Q_i-cP_i\) constant for every slot. With the single redundancy exception, the bounds are
\[
\boxed{\quad m=6:\ O_\eta(M^\eta n^3),\qquad
             m=8:\ O_\eta(M^\eta n^5).\quad}
\tag{2}
\]
The exponents apply uniformly to heterogeneous cubics as well as to copies of one fixed cubic. In particular, for an original eight-root collision, first fix any two actual roots, then choose **all six** \(Q_i\)'s and \(B\) using those values and \(A\). If the choice is nonredundant for the six unknowns, its contribution is \(O_\eta(M^\eta n^5)\) after summing over the anchors. A subpower-size list is also harmless. No assertion is made about an adaptively chosen equation that still depends on an unexposed root.

## 1. Two constituent estimates

For a primary polynomial \(P\) of degree at least two set \(f_P(\alpha)=\sum_{x\in A}e(\alpha P(x))\). The binary difference count is uniform: when \(P(x)-P(y)=t\ne0\), nonzero \(x-y\mid t\), and each signed gap gives an equation of degree exactly \(\deg P-1\) in \(y\). At \(t=0\) there are \(O(n)\) pairs. Thus
\[
 \int |f_P|^4\ll_\eta M^\eta n^2,\qquad
 \int |f_P|^j\ll_\eta M^\eta n^{j-2}\quad(j\ge4).
\tag{3}
\]
If \(Q-cP\) is nonconstant for every rational \(c\), the two-phase Wronskian is nonzero. The uniform weighted two-phase sixth estimate established in [the defect-plane note](uniform-moment-defect-plane.md#1-a-coefficient-uniform-weighted-sixth-moment-for-two-independent-phases) gives
\[
 \int_{\mathbb T^2}\left|\sum_{x\in A}e(\alpha P(x)+\beta Q(x))\right|^6
    \ll_\eta M^\eta n^3 .
\tag{4}
\]
That note explains why the proof of [Wooley, Theorem 11.1 and Section 12](https://arxiv.org/pdf/1708.01220) has the required uniformity for polynomials of polynomial coefficient height. A vanishing Wronskian is equivalent to \(Q=cP+\text{constant}\): apply the quotient rule in \(\mathbb Q(X)\) to \(Q'/P'\).

## 2. Proof with parallel directions and a genuine outlier

Use orthogonality for (1), then discard the unit modulation and take the absolute value of each factor. A slot with phases \((P_i,Q_i)\) is independent if it satisfies (4); otherwise call its rational slope \(c_i\), with \(Q_i=c_iP_i+\text{constant}\). One may make all the parallel slopes integers by multiplying the entire auxiliary equation by one integer. Indeed their reduced denominators divide respective nonzero coefficients of the \(P_i\)'s; the product is still of polynomial height. This operation preserves the exact condition and the uniformity of (4). Constants do not affect absolute values.

Group the parallel slots by common slope, and keep each independent slot in its own group. Inside a parallel group of multiplicity \(r\), weighted arithmetic--geometric mean bounds the product of its possibly different absolute factors by the average of their \(r\)th powers. Thus it suffices to choose a single representative \(G_j\) for each group and integrate \(\prod_j |G_j|^{r_j}\), with \(\sum r_j=m\).

Suppose every parallel group has multiplicity at most \(m-2\). Consider the polytope of nonnegative real exponents of sum \(m\), with upper bound \(m-2\) on each parallel group and \(m\) on each independent group. At a vertex there cannot be two components strictly between their endpoints, since one can transfer a small amount between them. Hence each vertex is either all \(m\) units on one independent group, or \(m-2\) on one parallel group and \(2\) on another group. (For \(m=6,8\), two parallel upper bounds already exceed \(m\).) Another weighted arithmetic--geometric mean reduces the integrals to these vertices.

* In the first vertex type, (4) and the supremum bound \(n\) give \(O_\eta(M^\eta n^{m-3})\), valid also at \(m=6\).
* In the second type translate \(\alpha\) by the chosen parallel slope \(c\beta\), then integrate the squared outlying factor in \(\beta\) at fixed new \(\alpha\). Its auxiliary polynomial is now \(Q_j-cP_j\), which is nonconstant, so its exact equality of two values has \(O(n)\) actual pairs. The unit primary phases do not increase this bound. The remaining factor is the scalar \((m-2)\)th moment of the representative \(P_i\). By (3) the product costs \(O_\eta(M^\eta n^{m-3})\).

If exactly \(m-1\) slots have one parallel slope \(c\), subtract \(c\) times the primary equation from the auxiliary equation. It is an exact prescribed value of the outlying nonconstant polynomial \(Q_j-cP_j\), hence fixes its actual root up to bounded multiplicity. For each such root the remaining original equation has \(m-1\) factors. Hölder with equal exponent \(m-1\), followed by (3) for each scalar factor, costs \(O_\eta(M^\eta n^{m-3})\). If all \(m\) slots share one parallel slope, the auxiliary equation is impossible or imposes no extra condition, exactly the stated exception. This proves (2).

## 3. Genuine nonlinear cuts with two interacting anchors

The six-variable result avoids an extra hypothesis when the auxiliary relation is a single fixed polynomial in all eight actual roots with interactions confined to two anchors. For \(U=(x_1,x_2)\), consider
\[
 R(U,x_3,\ldots,x_8)=R_0(U)+\sum_{i=3}^8 R_i(U;x_i),\qquad
 R_i(U;0)=0,\qquad R=B.
\tag{5}
\]
In particular a mixed monomial may involve either or both anchors and **one** other slot, with arbitrary powers of bounded total degree. There may also be univariate terms on any unknown root. Write \(\widetilde P_i=P_i-P_i(0)\), \(p\) for the concatenation of the six nonconstant coefficient vectors of the \(\widetilde P_i\), padded with zeros, and \(r(U)\) for the corresponding coefficients of (5).

If some \(2\times2\) minor of \((p;r(U))\) is a nonzero polynomial in \(U\), it has at most \(O(n)\) zeros in \(A^2\). For example, fix one anchor, use the univariate degree bound in the other, and separately count the bounded number of anchor values where every coefficient vanishes. Thus only \(O(n)\) anchor pairs have redundant coefficients. Off those anchor pairs apply the six-root bound. At the exceptional pairs use the unrestricted scalar six-root bound \(O_\eta(M^\eta n^4)\) from Hölder and (3). The total is \(O_\eta(M^\eta n^5)\).

Otherwise all minors vanish identically and \(r(U)=c(U)p\) for a rational-coefficient polynomial \(c\), found by dividing the corresponding entry by one nonzero constant coefficient of \(p\). Substituting the primary equation gives
\[
 R_0(U)-B+c(U)\Bigl(V-P_1(x_1)-P_2(x_2)-\sum_{i=3}^8P_i(0)\Bigr)=0 .
\tag{6}
\]
A nonzero polynomial in (6) again restricts to \(O(n)\) anchor pairs, with the same scalar-sixth bound there. If (6) is identically zero, the relation is formally implied by the primary equation, so it supplies no cut. This covers every case of (5).

For example one can prescribe a combination of six different shifted square labels with shift and coefficients determined by two actual roots, plus additional cubic and higher univariate labels. Or use any fixed nonlinear weighted square test whose weights are polynomials in two exposed anchors. A generic polynomial relation with a mixed term between two still unexposed roots is not covered. The result supplies an arithmetic budget if a new structural argument forces a subpower list of such relations; it does not say that long primitive equalities concentrate on them.

## 4. Adaptive binary norms of two separable labels

There is an extension allowing mixed terms between still unknown roots, when they arise through just two separable labels. After two actual anchors choose
\[
 S=\sum_{i=3}^8 Q_i(x_i),\qquad T=\sum_{i=3}^8 R_i(x_i)
\]
and a binary quadratic relation \(a S^2+b ST+c T^2+d S+e T=f\) with polynomial-height coefficients. Suppose \(b^2-4ac\ne0\). Assume at least one of \(S,T\) is nonredundant across the six slots. If the translated homogeneous norm has **nonzero** level, there are only \(O_\eta(M^\eta)\) boxed integer label pairs \((S,T)\). Applying (2) to one nonredundant label and summing over the two anchors proves the same \(O_\eta(M^\eta n^5)\) target-scale cut. This applies with arbitrary signs, singular primes, and varying discriminants.

Indeed complete the square over \(\mathbb Q\) via the nonsingular two-by-two symmetric matrix of the quadratic form, and clear all denominators. The transformation and label sizes remain polynomial height. If \(a=0\), use one of the coordinate directions or their sum to expose a nonzero square coefficient before completing the one-dimensional square. A further integer completion then embeds the solutions in \(U^2-DW^2=E\) with \(DE\ne0\), by an injective linear or affine map over \(\mathbb Q\). Use the [uniform nonzero binary-norm estimate](pair-sum-norm-bands.md#why-the-norm-estimate-is-uniform), including the split discriminant and indefinite field cases. If the completed level is zero and the discriminant does not split over \(\mathbb Q\), the only possible rational pair is the center. If it splits, the relation consists of two rational affine lines in \((S,T)\); apply (2) to each of their linear combinations of the labels **provided that combination is nonredundant** for the unknown slots. A redundant line component is not bounded by this argument. Degenerate quadratic forms with a transverse linear term, such as \(T=S^2\), need a separate estimate.

The [finite identity checks](../experiments/separable_polynomial_cut_checks.py) test the second-moment shift in the parallel-vertex branch, the exceptional anchor minors and the binary-completion identity. They do not test the analytic asymptotics in (4).

## 5. One auxiliary prime-power congruence, with actual occupancy

There is a genuinely congruential version of (2), not a sum over the possible integer lifts of the auxiliary offset. Keep the primary equation exact, and replace the second equation by \(\sum_i Q_i(x_i)\equiv B_0\pmod {p^b}\). Here \(p>2\), \(b\) is sufficiently large in terms of the requested small exponent, and \(p^b\) has polynomial height in \(M\). Assume the coefficient-level nonredundancy as before. Require the following prime **regularity on the retained root slots**:

* For every independent slot, \(p\) does not divide the actual two-phase Wronskian at its root.
* Clear all parallel slope denominators by a factor prime to \(p\). For every outlying slot \(i\) and every parallel slope \(c\) different from its own slope (all parallel slopes if \(i\) is independent), the derivative of \(Q_i-cP_i\) at its root is nonzero modulo \(p\), using the scaled labels.

Let \(K=\max_r\#\{x\in A:x\equiv r\pmod {p^{\lceil b/2\rceil}}\}\). Then the respective bounds are \(O_\eta(M^\eta K^3 n^3)\) and \(O_\eta(M^\eta K^3n^5)\). Thus a modulus of order \(n^2\) rather than \(M^2\) can suffice if the **actual** population at its half exponent is subpower and \(b\) is in the valid range. Both the prime and the equation may be selected after the two anchors, with the same uniform bounds.

Here is the occupancy modification of the independent sixth moment. In [Wooley's proof, (11.9) and the paragraph immediately after it](https://arxiv.org/pdf/1708.01220#page=46), the terminal normalized squared sum on a class modulo \(p^{\lceil b/2\rceil}\) is bounded by the count of its nonzero coefficients by Cauchy--Schwarz. Use this actual count \(K_r\), not the count of a full interval in the class. In (3.8) the weights of these terminal classes are the corresponding squared coefficient masses; with indicator coefficients, both the inner weighting and the outer weighting in (11.9) combine to give
\[
 \frac{1}{n_{\!*}}\sum_r K_r^4
\]
in place of the ambient population factor cubed in the normalized sixth-moment estimate, where \(n_{\!*}\) is the size of the actual retained set in the chosen slot. Here \(K_r\) are the class sizes for that set. The powers \(p^{O(\eta)b}\) in the argument are absorbed by rescaling the internal exponent. Removing normalization gives an upper bound \(O_\eta(M^\eta n_{\!*}^2\sum_r K_r^4)\), at most \(O_\eta(M^\eta K^3 n^3)\). This applies to the two-phase congruence moment; the mixed exact-primary, congruence-secondary sixth moment is smaller, since its actual nonnegative expansion imposes the stronger exact primary equation.

Now do the same exponent-polytope proof on \(\mathbb T\times(\mathbb Z/p^b\mathbb Z)\), with one separate indicator set of regular roots per slot. For a parallel representative the translation of \(\alpha\) is for each finite \(\beta\) and needs no distribution assumption. The conditional squared norm of an outlier now tests equality modulo \(p^b\) of \(Q_i-cP_i\). Any value has boundedly many simple roots modulo \(p\), each with a unique lift modulo \(p^b\) by Hensel. Each lift has at most \(K\) actual roots, so the bound is \(O(nK)\). The same root count applies after directly subtracting the two equations in the \(m-1\) parallel outlier case. No nonregular roots are treated as simple lifts. At a fixed global prime and fixed nonzero reduced rank/derivative polynomials one may remove singular root classes at \(o(T)\) in the [affine extremal model](extremal-affine-long-primitive-reduction.md#2-local-height-gain-and-ordinary-length-bands) if \(p\) has polynomial size, via localization on a bounded number of residue classes. This last observation does **not** prove the same removal for an arbitrary prime or form chosen using the two actual anchors.

In particular this is not a two-digit result at a growing prime \(p\asymp n\): one cannot silently set \(b=2\) in the sufficiently-deep efficient congruencing input. Nor does simple occupancy alone force a useful auxiliary congruence for the general long collision.

## 6. Averaging genuinely shallow moduli, with moving offsets

When the coefficients are fixed **across primes**, there is a separate argument at the shallow modulus. Suppose \(n\ge M^\kappa\) with fixed \(\kappa>0\), and take a set \(\mathcal P\) of \(\gg n/\log n\) primes \(p\asymp n\). For each prime, use an arbitrary \(q_p=p^{b_p}\) with \(b_p\ge1\) as auxiliary modulus, and an arbitrary auxiliary offset \(B_p\). Keep the primary equation exact. If \(q_p\gg M\) throughout, the number of solutions, averaged over \(\mathcal P\), is bounded by (2), with **no** \(K\)-loss, depth hypothesis, or regularity assumption. In particular it applies to moving offsets modulo \(p^2\) at \(M\asymp n^2\). If \(B_p\) is independent of \(p\), the lower bound on \(q_p\) may be dropped. The forms and offsets may be chosen after the two anchors; the forms for that anchor pair must then be the same across its primes.

Use the same orthogonality, AM--GM vertices and integer slope normalization (multiplying an auxiliary congruence only enlarges its solution set if the multiplier is not a unit). In an independent vertex the mixed sixth norm on \(\mathbb T\times\mathbb Z/q_p\mathbb Z\) is the exact equality of two triples for \(P_i\) and the congruence for \(Q_i\). Its contribution at zero exact \(Q_i\)-defect is the proven joint sixth moment (4). Each nonzero \(Q_i\)-defect has polynomial height and hence has only \(O_\kappa(1)\) prime divisors of size \(n\). The total number of exact primary triple equalities before the auxiliary test is \(O_\eta(M^\eta n^4)\) by (3). Dividing by \(|\mathcal P|\) gives \(O_\eta(M^\eta n^3)\) for the average mixed sixth norm. This does not use efficient congruencing at the shallow modulus.

In the parallel-\((m-2)\) vertex, for each prime take the uniform conditional second moment bound \(\#\{x,y\in A:Q_j(x)-cP_j(x)\equiv Q_j(y)-cP_j(y)\bmod q_p\}\) on the outlying factor. The nonconstant polynomial \(Q_j-cP_j\) has \(O(n)\) exact pairs, and a nonzero difference is divisible by only \(O_\kappa(1)\) primes. Thus this second moment budget averages \(O_\eta(M^\eta n)\). The remaining moment for the parallel group is unchanged and gives the desired product.

Finally in the \(m-1\) parallel case, the outlying coordinate has a prescribed congruence modulo \(q_p\) on a fixed nonconstant polynomial \(R\). If the offset is fixed after subtraction of the known primary value, every nonzero defect \(R(x)-B'\) occurs for boundedly many primes, while the exact level has boundedly many roots. This yields the required average \(O_\eta(M^\eta)\) choices, irrespective of \(q_p\). For moving offsets and \(q_p\gg M\), the regular roots have bounded multiplicity for each \(p\) by Hensel lifting modulo \(q_p\). At the \(O(1)\) actual integer zeros of \(R'\) allow every prime. Every other actual root is singular at only \(O_\kappa(1)\) primes, by factoring \(R'(x)\), so the mean number of singular roots is also \(O_\eta(M^\eta)\), even if occasional primes make the polynomial constant modulo \(p\). Complete the remaining \(m-1\) roots by (3) as before.

If the form coefficients are fixed polynomials in the test prime \(p\), exact primary equality can first remove any common proportional lower coefficients. More precisely, let \(r\) be the lowest power of \(p\) for which the auxiliary coefficient system is nonredundant relative to the primary, after discarding constant terms. Lower coefficients are common rational multiples of the primary and yield a known polynomial in \(p\) on the primary level. Clear all fixed denominators, subtract it, and divide the congruence by \(p^r\) when \(b_p>r\). Reduction modulo \(p\) then leaves the fixed \(r\)th coefficient system. The proved average bound applies to this necessary congruence even with moving offsets if that fixed system has **no** parallel group of size \(m-1\) (the two vertex arguments only need a modulus \(p\)). With a larger parallel group and moving offsets, one cannot use the Hensel argument unless the reduced condition still fixes that outlier independently modulo a modulus \(\gg M\). In particular the next, tuple-dependent digit cannot simply be ignored while retaining the stronger root count.

These are mean bounds over one actual input. They do not supply uniformity at a specifically chosen exceptional prime. To use them to upper-bound a family of true collisions, one needs prescribed congruence conditions covering each retained true tuple at a subpower-density fraction of the primes, or a separate way to charge the uncovered tuples. A condition occurring at just one prime per tuple does not suffice.
