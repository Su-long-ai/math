# Generic joint-square-sum folds surviving three physical p-adic digits

**Proved exact integer obstruction to a finite-digit shortcut, not to the original fixed exact level.** For the fixed cubic \(f(X)=X^3+X\), at the real root scale \(p\asymp n\), \(M\asymp n^2\), there are \(\gg p\) ordered original diagonal records with all literal roots and scores globally private, joint square sums \((1,2)\bmod p\), distinct original chord rows \(g\ne0\), and
\[
 t=f(x)+f(w)-f(y)-f(z)\equiv pK\pmod {p^3}
\]
for one common \(K\not\equiv0\bmod p\). Each record's original reciprocal pad is \(\asymp p^{-3}\). In particular this **nonzero, unequal** joint-square-sum cell has real weight \(\gg p^{-2}\) after imposing not just the first-prime test but also its next two physical digits. It lies on the generic genus-thirteen chart, not the removable \((0,0)\) split chart. The construction does not fix the integer \(t\), and the finite witnesses all have distinct exact \(t\).

## 1. Generic native matching with fixed joint square sums

For \(Q\ne0\), the upper conic \(x^2+w^2=Q\) maps to its pair score \(C=f(x)+f(w)\) via
\[
 C=(-S^3+(3Q+2)S)/2,\qquad S=x+w,\qquad (x-w)^2=2Q-S^2 .
\]
Its finite branch values have squares \((Q+2/3)^3\) and \(Q(Q+2)^2/2\). The cubic stage contributes two points with index two over each of its two critical values; the conic stage contributes one point with index two over each of its other two critical values. At infinity there are two points of index three. For \(Q=1,2\) the four squares are
\[
 125/27,\quad 9/2,\qquad 512/27,\quad16 .
\]
They are nonzero and distinct over good primes; the finitely many excluded characteristic and collision primes are immaterial.

Over the algebraic closure the Galois closures (groups contained in \(C_2\wr S_3\)) are tame and have disjoint finite branch sets. Their intersection is tame and at most branched over infinity, hence trivial by Riemann--Hurwitz. Thus the two conics' fiber product over \(C\) is geometrically integral of degree \(36\) over \(C\). On its normalization the finite ramification defect is \(36\) for each of the two original shores; infinity is \(12\) points of index \(3\), defect \(24\). Riemann--Hurwitz therefore gives genus \(13\), so Hasse--Weil gives \(p+O(\sqrt p)\) smooth projective rational points. The finitely many affine-chart exceptions cost \(O(1)\). These are the same native raw roots and genuine raw score level \(0\bmod p\) as in the [source-sextic and joint-fold audit](support-true-joint-square-sum-native-fold.md).

Delete a fixed bounded number of points where a root or its derivative \(3a^2+1\) vanishes, or any two roots or scores within the row coincide. For the last claim note that scores within one shore differ as functions: the shore swap fixes \(C\) and interchanges them, and their leading ratio at a pole is \(\pm i\ne1\). Equality of scores across shores would place the common function in the intersection of the two shore fields, namely the score base field; the shore swap again contradicts this. Thus each exclusion is a genuine polynomial equality on this geometrically integral curve, and Bézout gives the uniform \(O(1)\). (Distinct scores already imply distinct roots.)

Any one raw root value fixes its same-shore mate up to sign and fixes the opposite score, with at most six opposite-shore possibilities. Each score value in a specified slot fixes at most three raw roots. Thus any raw residue or score occurs in \(O(1)\) live rows. The original \(g=f(x)-f(y)\pmod p\) is never zero, and at fixed \((Q_+,Q_-,g)\) the native bound is at most \(36\) by the referenced audit. Greedy deletion gives \(\gg p\) rows with all their roots, scores and \(g\)'s distinct simultaneously. This is only the initial modular matching; no exact level or digit has been asserted here.

## 2. Two further physical p-adic digits at only one free digit per root

For each of the four residue representatives \(a_i\in[0,p-1]\) of one selected row, choose an actual positive lift
\[
 X_i=p^2+a_i+p u_i,\qquad 0\le u_i<p .
\]
These all lie in a single physical interval \([p^2,2p^2)\). Put \(\epsilon=(+1,+1,-1,-1)\), and let \(t_0\) be the original exact signed score of the four baseline lifts \(u_i=0\). It is divisible by \(p\). Exact expansion modulo \(p^3\) gives
\[
 t/p\equiv t_0/p+\sum_{i=1}^4
 \epsilon_i\left[(3a_i^2+1)u_i+3p a_i u_i^2\right]\pmod{p^2}.       \tag{1}
\]
Indeed the derivative at \(p^2+a_i\) differs from \(3a_i^2+1\) by a multiple of \(p^2\), and the cubic term in \(u_i\) occurs first at \(p^3\) before dividing by \(p\).

For one row let \(L(K)\) count the \(p^4\) digit tuples in (1) at \(K\bmod p^2\); its mean is \(p^2\). At a nonzero frequency divisible by \(p\), each single-coordinate Fourier sum vanishes because \(3a_i^2+1\not\equiv0\bmod p\). At a primitive frequency \(b\bmod p^2\), each sum has the form
\[
 \sum_{u=0}^{p-1}e_p(cu^2)\,e_{p^2}(du),\qquad c\ne0\bmod p .
\]
The normalized Fourier coefficients of the linear factor on the \(p\)-point domain have \(\ell^1\)-norm \(O(\log p)\) by the geometric sum bound, including the coefficient nearest \(d/p\bmod p\). Ordinary complete quadratic Gauss sums therefore give \(O(\sqrt p\log p)\). Parseval, with the full normalization of \(\mathbf Z/p^2\), gives
\[
 \sum_{K\bmod p^2}|L(K)-p^2|^2
   =p^{-2}\sum_{b\ne0}\prod_{i=1}^4 |G_i(b)|^2
   \ll p^4\log^8p .
\]
Thus only \(O(\log^8p)\) residues \(K\) per row have \(L(K)<p^2/2\). By double counting, all but \(O(\log^8p)\) common \(K\)'s serve at least half the \(\gg p\) rows. Choose any such \(K\not\equiv0\bmod p\), and an actual solution in each served row. Global disjointness of the original root and score residues permits these choices at once in one true dictionary, without allowing any root to assume two different lifts. The advertised congruence holds on all selected actual rows, and \(K\not\equiv0\bmod p\) ensures nonzero exact \(t\).

## 3. Padding to the exact original conditional denominators

Take the actually lifted roots and, for each unused score in the image \(B=f(\mathbf F_p)\), choose one raw representative lift with that score in the same physical macrointerval. This yields one genuine root set, score-injective and raw-injective, with \(n=|B|\). The collision equality off the diagonal is
\(f(a)=f(b)\iff a^2+ab+b^2=-1\); this smooth conic gives \(p+O(1)\) ordered collisions. Since cubic fibres with exactly two distinct roots come only from \(O(1)\) critical scores, the number of three-element fibres is \(p/6+O(1)\), and hence \(|B|=2p/3+O(1)\). For every nonzero \(g\), the exact original chord residue row has
\[
 N_g=|B\cap(B+g)|,\qquad 2|B|-p\le N_g\le |B|.
\]
The real selected records are therefore all in healthy rows with \(N_g\asymp p\). Full pads \(1/(n^2N_g)\), not the number of artificial residue lifts, give the lower bound on the total cell weight. These are the original physical scores in one dictionary, with exact \(t\) divisible by the original \(p\), and with the two further digits (1) genuinely realized.

[Deterministic integer replay](../experiments/verify_support_joint_square_three_digit_obstruction.js) constructs the joint residues and checks (1) through actual four-root cubes with BigInts. For \(p=1009\) the dictionary has \(673\) roots, all \(49\) mutually private rows have \(N_g\ge427\), and the tested \(K=1\) and \(K=1011\) both admit \(49\) genuine rows, in independently chosen dictionaries. Each of those regressions has \(49\) distinct exact \(t\)'s. This excludes a subpower fold bound deduced solely from the joint residues, one matching, healthy denominators, and up to three native digits. It does not exclude an argument using the actual equality of \(t\), the high-ratio amplitude supplier, or other original signed/covariance information.
