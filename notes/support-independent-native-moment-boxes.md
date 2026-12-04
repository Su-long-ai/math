# Independent original marks on the crossed five-root flower: positive weighted box transfer

Use the immutable [original crossed five-root flower](native-prime-dispersion-crossed-five-root-prefix.md) and its [mixed integer measurements](original-crossed-petal-projective-measurements.md). At one **actual** prefix \(Z\), each leaf has three original unread roots, the true common exact scalar on its two quartets, and its own original mark \(p_E\asymp n\). The actual recipient integer product point \(P(I)=(q_1(I),q_2(I))\) is unchanged. Let \(0\le b_E\le b_*\) be the original weights, \(W=\sum b_E\), and \(\varepsilon=L b_*/W\), \(L=M^{o(1)}\). By the fixed-prefix receiver, the total old weight with any one root in any unread slot, any pinned level, or any one original prime is at most \(L b_*\) after absorbing fixed constants and the old exceptional deletions.

There are two results here. First, **if** a moving native curve has a supplied hit fraction, this positive old law supplies many *independent* measuring primes on the same actual recipients, with the privacy loss paid before taking the pivot power. Second, a wide prefix supplies genuinely generic integer interpolation tuples that stay full-rank at other independent original primes. Neither result asserts that the original scalar has supplied the native hit fraction to begin with.

## 1. An exact complete bipartite lower, using only original marks

For each actual pivot \(E\), permit at most \(B\) nonzero polynomials of degree \(\le d\) (\(d=1,2\), or any fixed degree when only the CRT conclusion is desired) over its own \(\mathbb F_{p_E}\). They may depend on the entire pivot and the prefix, **not** on the recipients later drawn. Test the actual \(P(I)\bmod p_E\). Partition overlaps once: let \(m_{E,j}\) denote the original recipient mass assigned to that pivot's \(j\)-th polynomial. Let
\[
                \alpha=W^{-2}\sum_E b_E\sum_j m_{E,j}.
\]
Select \(s\) recipients independently with old normalized law \(b_I/W\). With \(I=(I_1,\ldots,I_s)\), define \(A(I)\) to be the old weight of pivots for which the \(s\) recipients have all been assigned to the **same** one of the pivot's polynomials. There is no choice of a different polynomial per recipient in this definition. Then by exact expansion followed by convexity,
\[
 \mathbb E_I[A(I)/W]
     =\frac1W\sum_E b_E\sum_j(m_{E,j}/W)^s
     \ \ge\ B^{1-s}\alpha^s .                                  \tag{1}
\]

Remove recipient tuples with any unread root shared, with a repeated original mark, or with a repeated exact level. Their product-law mass is \(O_s(\varepsilon)\). For each remaining fixed recipient tuple, draw \(r\) genuine pivots, sequentially from its shared-pivot set in (1). At each selection enforce disjoint unread roots, distinct exact levels and distinct original primes, among all selected pivots and against the already fixed recipients. The available old weight at every step is at least \( (A(I)-O_{r,s}(L b_*))_+\), by the same individual-root/level/mark fibre costs at this **same** prefix. Induction on the remaining draws gives this lower bound to the \(r\)-th power for their ordered product weight. Only then average over recipients and apply convexity. After dividing by \(W^{r+s}\), the genuinely private complete bipartite product weight is at least
\[
            \boxed{\ [\,B^{1-s}\alpha^s-O_{r,s}(\varepsilon)\,]_+^r.\ }           \tag{2}
\]
This placement of the subtraction matters: subtracting a collision union from the already exponentiated moment would require \(B^{-r(s-1)}\alpha^{rs}\gg\varepsilon\), needlessly weakening the actual independent-mark threshold. Formula (2) requires only the first shared-pivot mass \(B^{1-s}\alpha^s\) to dominate the normalized fibre cost.

In every produced box the \(r\) marks are distinct original primes, each attached to its original pivot, the \(s\) recipients are the **same** physical leaves for all these measurements, and for each individual pivot all their incidences hold at that pivot's own original mark. It is *not* needed or asserted that \(p_E\mid t_I\) for a recipient, that the varying native polynomial is the reduction of a preselected rational one, or that the unweighted support has an independent extra mark. The lower is on an \(r+s\)-copy positive expansion of the original conditional law, not on a centered signed trace or on one unexpanded eight-root record.

## 2. The exact integer object actually produced by the simultaneous marks

Let \(J=\binom{d+2}{2}\) and assume \(s\ge J\). Put the \(J\) integer monomials of total degree \(\le d\) in \(P(I_i)\) into the evaluation matrix. At every pivot mark, their rank is \(<J\) because the \(s\) points satisfy its one nonzero assigned polynomial. Thus **each** \(J\)-by-\(J\) integer minor vanishes modulo all \(r\) distinct primes. Its height is
\[
           O_d\!\left(M^{2d(d+1)(d+2)/3}\right)
\]
by column scaling, since \(q_1,q_2=O(M^2)\) and the sum of all monomial degrees in this matrix is \(d(d+1)(d+2)/3\). The relevant exponents are \(4,16,40\) for lines, conics, and cubics, respectively. Choose fixed \(r\) so that the product of \(r\) distinct eligible primes exceeds the entire bound (possible for \(M\le n^A\) after taking \(r\) depending on \(A,d\)). Then every minor vanishes **over the integers**. The same \(s\) pure physical product points therefore lie on a nonzero rational polynomial of degree at most \(d\); its coefficient height is polynomial via bounded-size integer minors. It may degenerate to lower degree or rational components, which is allowed by the [line](support-integer-affine-moment-lines.md) and [conic](support-integer-moment-conics.md) terminals. No general-position premise about the first \(J-1\) points was used.

If \(T_d\) bounds the old weight on every such exact integer polynomial at \(Z\), then the normalized recipient product mass of all such rank-deficient \(s\)-tuples is at most
\[
                       C_s (T_d/W)^{s-J+1}.
\]
Indeed select a maximal set of \(k\le J-1\) independent rows. Every other row lies in that span, and hence on one nonzero rational polynomial selected once after the \(k\) rows. Sum over the bounded number of possible basis slots; conditioning on the basis, every further draw pays \(T_d/W\). The coefficient matrix of any selected basis has bounded height. This also provides an upper on (2), without converting any signed principal mass into unsigned hits.

For the actual globally pooled prefix law \(Z\) of weight \(W_Z/S\), take convexity in \(Z\) after (2). The normalized true conditional box fraction is at least
\[
              [\,B^{1-s}\bar\alpha^s-O_{r,s}(L n^5/S)\,]_+^r ,
              \qquad \bar\alpha=\mathbb E_Z\alpha_Z ,
\]
since \(\sum_Z b_{*,Z}\le n^5\). Each admissible box stays over **one** actual prefix. This lower does not alternate independently chosen prefixes.

## 3. Opposite positive supply: genuine full rank at outside marks

There is also an unconditional positive statement on prefixes wide compared with the exact terminal. Take \(m\ge J+1\) independent old leaf draws over the same actual prefix. Except for normalized mass
\[
                             O_{m,d}(T_d/W+L b_*/W),
\]
their unread roots, marks and levels are private, every \(J\) of their integer rows are linearly independent, and every such minor is a unit at **each outside mark** among the other sampled records. For integer nonsingularity expose the chosen rows sequentially: at the first linear dependence the next row is in a proper rational span, so pays \(T_d/W\) by the same exact polynomial receiver. For modular nonsingularity at an outside mark, condition on the \(J\) recipient rows first. Any nonzero exact minor has \(O(\log M/\log n)\) eligible prime divisors. An independently drawn outside actual record lands on them with weight \(O(L b_*)\). Union bounds over the bounded role choices and real privacy conflicts prove the result. No analogous outside-prime independence is asserted for a mark attached to one of its own \(J\) determinant rows.

For \(d=1,2\) on the retained sector, \(T_d\ll L b_* M^{1/6}(\log(2M))^C\). Thus this genuinely positive wide-prefix conclusion holds above the \(M^{1/6}\) polylog threshold. It is a genericity lower, **not** an automatic positive conic incidence. The two statements play different roles: (2) uses a supplied hit fraction, while this one only uses the exact integer receiver and actual dispersed prime fibres.

## 4. Finite original seven-petal witness

For pure cubes take the actual fixed prefix \((a,b,x;c,d)=(22,55,1;90,34)\) and \(F=845424\). The seven actual signed-private disjoint petals \((y,u,v;p)\) are
\[
 (2,124,102;229),(99,5,50;359),(103,14,63;107),(132,30,114;547),
 (45,92,29;839),(104,58,78;509),(83,69,38;1213).
\]
Each attached prime really divides its original nonzero \(t=f(a)-f(b)-f(x)+f(y)\); the root and score lists at that mark are signed-injective, and all unread roots, exact levels and marks are distinct. In every leave-one-out sextuple the exact quadratic evaluation determinant is nonzero and so is its residue at the omitted record's mark. In this fixture no original pivot can automatically put **all six** other actual petals on a native conic. This is a finite same-prefix obstruction to individual algebraic forcing, not an asymptotic statement about a large hit fraction or a contradiction to the scalar conjecture.

[Executable regression](../experiments/check_support_independent_native_moment_boxes.js) checks the original exact score and actual prime/roots of all seven petals, the exact and outside-prime determinants, and a rational weighted-box toy ledger distinguishing conditional greedy subtraction from subtraction after taking the pivot power.
