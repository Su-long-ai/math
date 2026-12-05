# The very same old B09 phase has a full-Haar lift; why a Haar estimate still cannot be specialized

This is a same-record comparison, not an unrestricted eighth moment bound. It uses the original **moment secant**, not an independent random coloring. It applies to one literal unreversed old checkerboard, not only to a product of four orientations.

On an actual nonzero exact cubic level \(t\), take \(E=(a,v;b,u)\),
\(d_E=a+v-b-u\ne0,\ Q_E=a^2+v^2-b^2-u^2,\ \rho_E=Q_E/d_E\). Work on genuine private ordered pairs with \(d_E\ne d_F\); the ordinary equal-defect branch has its usual global fifth-power payment. Define
\[
 S(E,F)=\frac{\rho_E-\rho_F}{d_E-d_F}.
\]
For every fixed true \(E,t\) and exact rational \(s\) that can so occur, at most \(L=M^{o(1)}\) physical \(F\) have \(S(E,F)=s\). This is the [proved affine-line moment receiver](original-true-moment-secant-projectors.md). The colour is symmetric, so the same bound holds backwards. The angle is a genuine ratio of the complete scalar projectors: \(1+X S=(C+XD)/C\) in the linked note's notation, \(C=d_Ed_F(d_E-d_F), D=Q_Ed_F-Q_Fd_E\). In particular it is not an arbitrary nonphysical per-edge label.

Let \(W(E,F)\in\mathbb Q^\times\) be any actual, polynomial-height, nonzero edge word on the physical graph in question. Important choices are the exact [complete unreversed B09 word](original-four-native-recuts-and-denominator.md), its rational products, or the constant \(1\) for the control below. Fix a moment \(2k\), a minimum native prime scale \(p\ge n^\sigma\) with \(\sigma>0\), and \(M\le n^{C_0}\). On this *same* \(t\)-layer there is one positive integer \(X_t=M^{O_{k,C_0,\sigma,W}(1)}\), independent of which old prime is measured and of all individual edges, for which
\[
                  R_t(E,F)=W(E,F)\bigl(1+X_t S(E,F)\bigr)
\]
has all the following properties **at once**.

1. At every prime \(p\ge n^\sigma,\ p\mid t\), the extra factor is a unit congruent to 1. All old angular multiplicative characters therefore give **exactly the old value of \(W\)** on each edge. On an originally live unit chart this is the literal ordinary finite-field character \(\chi_p(W\bmod p)\), not just equality after removing a separately fitted gauge. With any unchanged additive factor \(e_p(\xi H)\) it is exactly the original mixed entry too.
2. For one ordinary full rational multiplicative Haar character \(\omega\) on positive rationals, and the actual nonnegative row atoms \(b_E\), set \(B=\sum b_E,\ \beta=\max b_E\). For **any predetermined** original weights, static graph, and complex coefficients \(|u(E,F)|\le1\), including a prescribed native additive test, the matrix \(K_\omega(E,F)={\bf1}_G\sqrt{b_Eb_F}\,u(E,F)\omega(|R_t(E,F)|)\) obeys
\[
        {\mathbb E}_\omega\|K_\omega\|_{S_{2k}}^{2k}
               \ll_k L B^{k+1}\beta^{k-1}.
\]
The signed group \(\mathbb Q^\times\) works as well. This is an average over *full rational characters*, not over the old characters.
3. In the physical control \(W=1,u=1\), **all** the old nonprincipal character specializations of the signed rational word give the principal matrix on this graph, identically. The full rational Haar bound in item 2 is unchanged. Thus even identical native entries on the actual (not mock) roster and a near-random full-Haar upper for a single bounded-degree, polynomial-height rational lift do not in general imply a corresponding upper, or a Haar-typical lower, at those specializations. For actual \(W=V\) the result does **not** assert its native entries are principal. For real mixed words the additive phase is independently retained, not falsely made principal by this control.

**Construction and height.** Take an integer \(B_0\ge2\) bounding the absolute reduced numerators and denominators of \(W,S\) on all compared edges, of polynomial height. Choose an integer \(e\) so \(p^e>4\max|d_Ed_F(d_E-d_F)|\) for all \(p\ge n^\sigma\), possible with a fixed \(e\). For example take
\[
            X_t=|t|^e(8B_0+1)^{8k+1}.
\]
The \(p\)-valuation of \(X_t S\) is strictly positive, even when \(d_E-d_F=0\bmod p\) (the integer difference is nonzero). This proves item 1 simultaneously for all eligible divisors of \(t\), without choosing one witness prime after seeing the opposite row. A signed native character extends to a character of \(\mathbb Q^\times\) by taking the \(p\)-adic unit part. A positive-rational Haar character tests absolute values; we use the signed rational word, not its absolute value, for item 1 when \(\chi_p(-1)\ne1\).

**The full-Haar calculation.** In any alternating \(2k\)-edge term with nonzero entries, positive-rational Haar survival requires equality of the two absolute products. Form the two polynomials
\[
 P_\pm(X)=\prod_{\text{one half of the word}} W(E_i,F_i)(1+X S(E_i,F_i)).
\]
Then \(P_+(X_t)=\pm P_-(X_t)\). After clearing denominators, each coefficient of either difference is bounded by \((8B_0)^{8k}\): for instance each edge factor is a degree-one integer polynomial of coefficient size at most \(B_0^2\) divided by an integer at most \(B_0^2\), and there are \(k\) factors on each side. The integer-root bound forces the whole polynomial identity. The individual evaluations are nonzero by the same bound. Constant terms give equality of the absolute products of the original \(W\)'s; factorization gives equality of the two **multisets of actual secants** including zero (its multiplicity is read from degree and word length). Conversely those two conditions ensure positive-Haar survival. This proof uses the same large-specialization principle as the [single complete projector sufficient for full-character upper control](https://github.com/Su-long-ai/math/blob/c81d0c9ac2c2f5b5ba211cdd10e8cd7eae3e4439/notes/support-one-large-label-complete-projector.md), but the native comparison is different: the integer word at an *attached divisor of that integer* is not a unit; our explicit factor is 1 at the genuinely old \(p\mid t\).

On a surviving closed word at most \(k\) distinct secants occur. Start from one physical vertex, cost \(B\). When a traversal first meets a colour it can choose the next vertex at cost at most \(B\); for an already seen colour it has at most \(L\) choices at weight at most \(\beta\). The final vertex closes with no new weight. In the \(2k-1\) nonclosing steps there are at most \(k\) free choices; sum the finitely many colour patterns to get item 2. Absolute values of the fixed extra coefficients only decrease this upper. No matrix-norm comparison for arbitrary Schur masks is used.

**How strong is the control?** On a true weighted dyad for which the indicated graph has mass \(\sum_{G} b_E b_F\ge c B^2\), every native specialization of the control has norm at least \(cB\) by testing the vector \((\sqrt{b_E})_E\). The Haar root-mean scale from item 2 is at most \(L\sqrt{B\beta}(B/\beta)^{1/(2k)}\). For large effective support these genuinely differ by a power. This is a logical obstruction on such a corpus, not a construction of an input violating the open scalar bound. It gives a more discriminating next test: a valid transfer must use something specific about the **given** primitive old phase/positive source that forbids precisely this native-invisible perturbation, or work entirely in a matched native measure. An appeal to abstract representability of the old matrix by a rational word is unnecessary; by itself it proves no transfer.

[Exact regression](../experiments/original-native-invisible-moment-secant.js) takes four real rows at \(t=-43992485\) and tests native unit components at \(5,293,30029\), labeling small-prime nonunits separately. At \(30029\) the four displayed actual unreversed entries are \(1216,24878,12432,18197\) before and after the lift. All 816 actual four/six-step alternating words in this fixture obey the precise Haar survival criterion; the finite fixture is not a proof by extrapolation.