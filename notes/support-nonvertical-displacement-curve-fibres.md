# A fourth-scale inverse bound for any nonvertical algebraic curve of raw displacements

Let two actual ordered four-root quartets have exactly equal depressed scalar, using a fixed signed coordinate at each slot as in the [odd-moment fibre lemma](support-odd-displacement-moment-fibres.md). On the proper part \(d_i=\sigma_i(x_i'-x_i)\ne0\) put
\[
     S=\sum_i d_i,\qquad D=\sum_i d_i^3.
\]
For any complex plane algebraic curve of bounded degree \(e\) **without a vertical component** (vertical means \(S=\mathrm{constant}\)),
\[
    \#\{ \text{actual matching quartets}: (S,D)\in C\}
       \ll_{e,\epsilon}M^\epsilon n^4 . \tag{1}
\]
The curve can be arbitrary, including singular, with no coefficient-height hypothesis. It must be fixed on this census, not selected freely after inspecting the unknown coordinates. This is a theorem about differences of paired roots, not the operator's earlier native block moment-plane curves. It includes every affine tilt \(D=\alpha S+\beta\), even at a resonance. It does **not** claim the same exponent for a vertical line, which would be a different cubic-restriction estimate.

## 1. Reduce to a small integral equation

Split into irreducible complex components. If one supports at most \(e^2\) distinct integral outputs, they cost \(O_e(M^\epsilon n^4)\) by the horizontal-fibre lemma. Otherwise a minimal-degree integral polynomial \(H(S,D)\) vanishing on these outputs is a multiple of the component, by Bézout; the original component equation guarantees a nonzero solution to the rational linear interpolation system of degree at most its degree. Hence at that degree \(H\) defines the component itself. A kernel vector from independent minors has polynomial height, since all the input \((S,D)\) have \(|S|\le4M,\ |D|\le4M^3\). In particular \(H(s,Y)\) is not identically zero for any integer \(s\).

For an unordered pair of slots \(i,j\) write \(c=d_i+d_j,\ C_0=d_i^3+d_j^3\), and the pullback
\[
                B(x,y)=H(x+y,x^3+y^3).
\]
This symmetric polynomial is nonzero: the map \((x,y)\mapsto(x+y,x^3+y^3)\) is dominant (its Jacobian is nonzero off \(x^2=y^2\)). All degrees are bounded uniformly.

## 2. A usable projected pair

For a true row, if some omitted pair \(k,l\) has \(d_kd_l>0\) and the complementary exposed pair \(i,j\) has \(H(c,C_0)\ne0\), expose the four physical roots in that complementary pair, at cost \(n^4\). Put \(s=d_k+d_l\ne0,\ C_1=d_k^3+d_l^3\). Then \(s\mid C_1\), and, from \(0=H(c+s,C_0+C_1)\), we have \(s\mid H(c,C_0)\ne0\). There are \(M^{o(1)}\) choices for \(s\). At each, \(H(c+s,C_0+C_1)=0\) pins \(C_1\) to boundedly many values by nonverticality; knowing \(s,C_1\) recovers \(d_k,d_l\) by their product \((s^3-C_1)/(3s)\). The remaining signed midpoint conic from exact scalar equality is definite because the omitted signs coincide. Thus this entire case costs \(M^{o(1)}n^4\).

It remains to consider actual rows on which \(B(d_i,d_j)=0\) for the complement of *every* same-sign omitted pair. We do not discard these as an unlikely condition.

## 3. The translated-cubic exceptional pullback

If \(B(a,y)\equiv0\) at a displacement \(a\), irreducibility forces the entire curve to be
\[
                D=a^3+(S-a)^3. \tag{2}
\]
The parameter \(a\) is fixed uniquely by the coefficient of \(S^2\); \(a=0\) cannot occur as a true displacement here. By symmetry this also treats a vertical specialization in the other variable. In this section assume such an \(a\) occurs in a true slot; if no actual slot has exceptional value, proceed to §4 even if the equation has some unused exception.

If slot 1 equals \(a\), (2) implies that among the three other actual displacements some pair is exactly opposite, because \((x+y+z)^3-x^3-y^3-z^3=3(x+y)(y+z)(z+x)\). Relabel the slots as displacements \(a,b,-b,c\). The cost of all such actual comparisons is \(O(M^\epsilon n^3)\), as follows. Fix the base actual root of the \(a\)-slot and both actual roots of the \(c\)-slot, at cost \(n^3\). The opposite-shift slots have known combined signed cubic-score displacement \(K\). With centered signed increments \(v=hb,-v\), and central sums \(m_+,m_-\), the exact identity is \(4K=3v(m_+-m_-)(m_++m_-)\). For \(K\ne0\) divisor counting reconstructs the two midpoint coordinates and \(v\) at subpower cost. For \(K=0\), instead choose just the base root in the \(a\)-slot; the \(c\)-slot now has a prescribed binary score difference and hence \(M^{o(1)}\) lifts (also at zero for *nonzero displacement*: \(f(Y')=f(Y),\,Y'\ne Y\) implies \(Y'^2+Y'Y+Y^2=-\kappa\), a definite norm). Choose both roots of the \(+b\)-slot (\(\le n^2\)); the \(-b\)-slot has prescribed displacement and \(m_-=\pm m_+\), hence at most two possibilities. This also handles signed centered reflections without declaring them physically impossible.

## 4. No exceptional specialization in the actual slots

If three displacements have one sign and the fourth the other, call the latter \(a\). Expose both physical roots for \(a\) at cost \(n^2\). For **each** of the other three displacements \(b\) the complementary two have equal signs, hence \(B(a,b)=0\). This fixes all three up to bounded ambiguity. Choose one actual base for one of them in \(n\) ways and recover the remaining two midpoints by the definite conic. Total \(M^{o(1)}n^3\).

If two displacements are positive and two negative, group into \(I,J\) consisting of the two positive and two negative slots, respectively. If all four have the same sign, take any partition into two groups of two. In either case
\(B(d_{I_1},d_{I_2})=B(d_{J_1},d_{J_2})=0\).
Choose both physical roots at *one* slot of \(I\) and *one* of \(J\) (\(n^4\) choices); the other shift within each group is thereby determined up to bounded ambiguity since all actual specializations are nonidentically zero.

When the two missing slots \(r,s\) obey \(v_r m_r^2+v_s m_s^2\ne0\), their conic with this known nonzero right side has \(M^{o(1)}\) integer solutions, whether it is definite, split, or indefinite. In the latter cases use the standard [uniform quadratic norm bound](support-pell-three-resultant-fan-reconstruction.md): an integral ideal divisor of a polynomial-height level and \(O(\log M)\) admissible unit multiples (or divisors in the split case). Sum over the four choices of omitted slots, one from each group. If **none** is nonresonant, write \(E_i=v_i m_i^2\). The four equalities \(E_r+E_s=0\) for all \(r\in I,s\in J\) force \(E_{I_1}=E_{I_2}=-E_{J_1}=-E_{J_2}\). The initially exposed slots and all four shifts now determine the squares of each missing midpoint directly, thus at most four choices remain, including at zero. This proves (1) without assuming genericity of the Pell right side.

## Interpretation

Any fixed bounded-degree nonvertical curve carries \(M^{o(1)}n^4\) true records. An \(n^{5+\delta}\) private counterexample survives deleting a prescribed collection of \(n^{1+\delta-\xi}\) such curves at an absolute power saving; in particular its displacement image cannot be covered by fewer than \(n^{1+\delta-o(1)}\) curves of fixed degree in this family. A finite single-record regression is in [the companion test](../experiments/check_support_displacement_curve_projections.js). This is dispersion of an actual new two-dimensional statistic. Neither an upper bound on the number of possible curves covering arbitrary \(A\), nor a contradiction to the residual power excess, has been proved.
