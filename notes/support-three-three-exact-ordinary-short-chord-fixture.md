# A critical-height pure-cube 3+3 ordinary subsum with a genuine nonzero short chord

**Negative control, not a moment counterexample.** The three-versus-three ordinary equality in the genuine near-zero projection can coexist with a short but nonzero complementary chord, no one-versus-one or two-versus-two ordinary equality, uniformly bounded gcd on every pair of the eight roots, and macro-size primitive heights. There is a two-parameter integer family and critical-height root pools with \(n^{1-o(1)}\) fully private examples. This does not approach the \(n^{4+\delta}\) projected mass required by a counterexample.

For integral \(T,r>0\), take the following eight forms \(X_i=7644T^2+a_iTr+b_ir^2\):
\[
 \begin{array}{c|rr|c|rr}
  i & a_i&b_i & i&a_i&b_i\\ \hline
  1&-1624&6707&5&-4172&1611\\
  2&1120&3963&6&140&4355\\
  3&-4956&1807&7&-1428&6511\\
  4&-910&784&8&-910&1960
 \end{array}
\]
Put the first four roots on the plus side, the last four on the minus side. The exact identities are
\[
 \sum_{i=1}^4 X_i^3=\sum_{i=5}^8 X_i^3,\qquad
 X_1+X_2+X_3=X_5+X_6+X_7,\qquad d=X_4-X_8=-1176r^2.
\]
All are direct polynomial identities, independently checked in the replay. For an explanation of the construction, take centres
\[
 N=39T^2-\frac{65}{7}Tr+\frac{4159}{196}r^2,\qquad
 Y=39T^2-\frac{65}{14}Tr+7r^2.
\]
The six roots before multiplying by \(196\) are \(N+a_i' Tr+b_i'r^2\) on the upper triple and \(N+c_i' Tr-b_i'r^2\) on the lower, where \(a'=(1,15,-16)\), \(c'=(-12,10,2)\), \(b'=(13,-1,-12)\). Both triples of slopes sum to zero and have product \(-240\), and \((a'+c')\cdot b'=0\). The difference between the offset square sums is \(234T^2r^2\); the difference between the offset cube sums is \(-4680T^2r^4-1170Tr^5+936r^6\). Thus the difference between the full triple cube scores is the latter cubic-moment difference plus \(3N\cdot234T^2r^2\), exactly the cube score of the complementary chord \(Y+3r^2,Y-3r^2\). Multiplication by \(196\) produces the displayed integer forms.

When \(T/r\to\infty\), all eight roots are positive, distinct, and in a narrow dyadic macro. The only identity between proper, equally sized ordinary subsums of different shores is the displayed three-versus-three one; direct coefficient comparison over the finite list verifies this. Every nonidentity on that list is \(cTr+er^2\) with \((c,e)\ne(0,0)\), hence cannot vanish for sufficiently large \(T/r\). Unequal cardinalities cannot match in the narrow macro. In particular the three-versus-three sector is not a reappearance of a one-versus-one or two-versus-two cut.

All 28 pairs of homogeneous binary forms have nonzero projective resultant: the replay checks both dehomogenizations, and at the omitted \(r=0\) infinity both leading \(T^2\) coefficients are \(7644\ne0\). Thus whenever \((T,r)=1\), every pair \((X_i,X_j)\) has bounded gcd, uniformly in \(T,r\). Explicitly the two Bézout identities after homogenizing say that their gcd divides a fixed nonzero constant times a power of \(r\), and also a fixed nonzero constant times a power of \(T\). At each prime one of \(T,r\) is a unit. This gives a fixed bound on the gcd, and hence all primitive pair heights are comparable to \(T^2\). The complementary score difference is nonzero by positivity and \(r\ne0\).

## Actual private pools at \(M\asymp n^2\)

Let \(R\) grow, take \(T\in[R^2,(1+c)R^2]\) with gaps \(C R\) for fixed \(c>0\) small and sufficiently large fixed \(C\), and take \(R\le r\le(1+c)R\) with \((T,r)=1\). Uniform inclusion-exclusion gives \(R^{1-o(1)}\) eligible \(r\)'s for each \(T\): the main term is interval length times \(\varphi(T)/T\ge2^{-\omega(T)}\), and the error is \(O(2^{\omega(T)})=R^{o(1)}\). There are \(\asymp R\) such centres. Different centres have disjoint root ranges for large \(C\), since their leading centres differ by \(\gg C R^3\) while each tuple is within \(O(R^3)\) of its centre. Within one centre all eight root functions are strictly monotone in \(r\) for large \(R\), because none of the eight \(a_i\) is zero and \(T\gg r\). Consequently any literal root occurs in at most eight rows there. Greedy endpoint exclusion keeps \(R^{1-o(1)}\) fully disjoint rows at each centre. The pooled examples number \(R^{2-o(1)}\) with \(O(R^2)\) true roots; pad by actual unused macro roots if necessary to size \(n\asymp R^2\). Then \(M\asymp R^4\asymp n^2\), the short window can be \(J\asymp R^2\asymp n\), each displayed \(|d|\asymp J\), and there are \(R^{1-o(1)}\) distinct literal gaps already in one centre. The padding is only for cardinality and does not assert anything about the remaining collisions.

This establishes a genuine varying-defect obstruction to arguments which would forbid the three-versus-three pattern itself by coprimality, full primitive heights, or the existing proper ordinary two-versus-two thinness. It neither asserts a large contribution after the original Fourier weighting nor exhibits a large native-prime subcorpus. In particular \(R^{2-o(1)}\) is only \(n^{1-o(1)}\), not fifth or projected fourth scale.

[Exact replay](../experiments/check_support_three_three_short_chord_fixture.py) checks all the polynomial identities, all 56 dehomogenized pair resultants and the proper ordinary subsum list, and gives a finite sample of 57 globally endpoint-disjoint literal tuples with four actual short gaps.
