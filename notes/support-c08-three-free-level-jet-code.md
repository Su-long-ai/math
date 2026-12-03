# Three genuine B04 graph edges have a generically finite germ code with free levels

This addresses the **algebraic** free-level objection recorded in [C08's retraction for fixed-\(H\) multi-level paths](https://github.com/Su-long-ai/math/blob/research/c08-closure-verifier/checkpoints/c08-fixed-h-private-theta-germ-rainbow.md). The six-jet theorem with three separately fixed \(t_i\)'s does not apply there. Instead nine carefully chosen composite Laurent coefficients give a finite code with all three exact levels free, outside one explicit algebraic critical locus. The pullback critical polynomial is nonzero for **each prescribed ordered pair of actual graph boundary roots** and for every fixed depressed cubic, not just for almost all boundary pairs. Whether this critical locus can be paid on the **actual** C06 root-private fixed-voltage books (not Cartesian supports) remains OPEN.

The genuine graph additive coordinate of this computation is the one in the [native graph replacement](support-c08-graph-voltage-native-fibres.md), with the graph vertex order \((D_{\rm v},C_{\rm v},A_{\rm v},B_{\rm v})=(x,a,v,y)\). It is not the CP44 chord-recut voltage. No old reciprocal-row weights or first prime are relabelled by this result.

## 1. Use three free analytic parameters per edge

Take \(f(X)=X^3+\kappa X\), in literal depressed root coordinates. For a graph switch from \(W\) to \(W+\Delta\), let the actual affine companion slopes be \(L\) and \(L+\alpha\). Set
\[
 B=\alpha-1,\quad A_1=(L+\alpha)^2-L^2-1,\quad
 A_2=(L+\alpha)^3-L^3-1.
\]
The signed physical scalar level is \(t\ne0\) (this is the edge's own actual crossed level, not the original covariance level \(t_0\)). On \(B\ne0\) divide the exact dilation equation by \(3B\), and use the three free rational parameters
\[
 U=A_1/B,\qquad V=A_2/(3B),\qquad T=t/(3B).
\]
Use the unit-output branch at infinity; its increment is determined by
\[
 W^2\Delta+\kappa\Delta/3+U W\Delta^2+V\Delta^3=T,\qquad
 \Delta=T W^{-2}+O(W^{-4}).
\tag{1}
\]
In these literal coordinates \(T=W_{\rm gr}/3\) for the true switch. In particular choosing a common first-order **modular** graph voltage for a three-edge arm does not fix its individual \(T_i\)'s.

For an ordered triple of such switches compose their unit branches in the actual path order and write its output \(\mathcal J(W)=W+\sum_{m\ge2} c_m W^{-m}\). Define
\[
 \mathcal F_\kappa((U_i,V_i,T_i)_{i=1}^3)
     =(c_2,c_5,c_8,c_{11},c_{14},c_{17},c_{20},c_{23},c_{26}).
\]
This is a polynomial map of nine variables with fixed rational coefficients depending on \(\kappa\): recursively, the coefficient of \(W^{2-m}\) in (1) determines the new coefficient \(c_m\) for each edge with coefficient 1, and composition uses ordinary integral binomial expansion. The selected nine rows are useful in the pure specialization even though non-pure maps can have additional nonzero Laurent coefficients. Let \(\mathfrak D_\kappa=\det(D\mathcal F_\kappa)\).

## 2. A single exact certificate that also works at every true boundary pair

At \(\kappa=0\), use the following rational **physical leading witness**:
\[
 (w_0,w_1,w_2,w_3)=(0,2,5,0),\qquad
 (v_i,y_i)=(8,3),(13,4),(11,7).
\]
Here \(\Delta_i=w_i-w_{i-1}\), \(\alpha_i=(v_i-y_i)/\Delta_i\), \(L_i=(y_i-w_{i-1})/\Delta_i\), and \(t_i=f(v_i)-f(y_i)-f(w_i)+f(w_{i-1})\). The two zero boundary values are only used to make the leading witness work for any **fixed** later endpoints; no actual closed-path or root-repetition claim is made about this witness. Its slopes, signed levels, and \(B_i\)'s are nondegenerate modulo 1009. Compute the nine parameters, then the formal coefficients and their nine dual derivatives in \(\mathbb F_{1009}\). The exact residue certificate is
\[
 (U_i,V_i,T_i)=(513,770,106),(6,8,336),(964,431,915),
 \qquad \mathfrak D_0=550\pmod{1009}.
\]
The checked nine composite jets modulo 1009 are \(348,851,901,95,944,560,83,748,162\). Denominators here are units; the modular certificate proves the exact rational determinant is nonzero. The regression contains the formal recurrence, binomial composition and elimination; it is not a numerical differential approximation.

To transfer this to every fixed rational \(\kappa\) and every fixed actual ordered boundary pair \((a,b)\), scale the eight internal/companion variables by an integer \(R\to\infty\) according to this witness, while holding the actual endpoints \(a,b\) fixed (thus \(w_1=2R,w_2=5R\) and each displayed companion is multiplied by \(R\)). After dividing all roots by \(R\), the endpoints tend to zero, the internal roots and companions approach the chosen witness, and \(\kappa/R^2\to0\). The normalized \((U_i,V_i,T_i/R^3)\) converge to the rational witness parameters since every required chart denominator stays nonzero. The exact homogeneity from substituting \(W=R W_0\) in (1) is
\[
 c_m(\kappa,\boldsymbol U,\boldsymbol V,\boldsymbol T)
 =
 R^{m+1}
 c_m(\kappa/R^2,\boldsymbol U,\boldsymbol V,\boldsymbol T/R^3).
\]
Taking derivatives, the nine row factors contribute \(R^{3+6+\cdots+27}=R^{135}\), and the three \(T\)-columns contribute \(R^{-9}\). Thus \(\mathfrak D_\kappa/R^{126}\) converges to the nonzero witness determinant. After clearing actual chart denominators, its pullback is a nonzero bounded-degree polynomial in the eight internal literal coordinates at **each fixed** \(\kappa,a,b\). This witnesses that the critical locus is proper even for an older book with prescribed boundary; it is not a probability statement about that book's physical supports.

## 3. From a good exact jet to actual physical paths

At a noncritical parameter tuple the prescribed nine polynomial jet equations have an isolated solution, so the total number of noncritical parameter tuples for any prescribed exact jet is bounded by an absolute degree-product constant over an algebraic closure. This is the bound on isolated points in a polynomial system; components entirely in the critical locus are not bounded this way.

Recover literal edge shape from its \((U,V,T)\) without another hypothesis. Put \(m=2L+\alpha\). Then \(A_1=\alpha m-1,\ A_2=\alpha(3m^2+\alpha^2)/4-1\), and hence \(m=U+(1-U)/\alpha\). The actual \(\alpha\ne0,1\) satisfies the **monic** quartic
\[
 \alpha^4+3(U\alpha+1-U)^2-4\alpha-12V\alpha(\alpha-1)=0.
\]
Thus at most four possibilities for \(\alpha\), then \(L=(m-\alpha)/2\) and the actual \(t=3(\alpha-1)T\) are fixed. Given the true starting root, (1) is a nonzero cubic in the next graph gap (constant coefficient \(-T\ne0\)); it gives at most three true successor choices. The companion roots follow from the recovered affine slopes. Iteration gives only a fixed number of physical three-edge paths for a prescribed good jet and given literal start, or \(M^{o(1)}\) after any original decorated record provenance at fixed \(t_0\). The endpoint need not be prescribed for this local inverse; fixing it only thins the choices.

Consequently if an actual root-private C06 book is known to have substantial old mass on this **noncritical** locus, it has a genuine germ-rainbow subbook after the same local code thinning, with no separate fixed level triple and with the real graph voltage. This is precisely the formerly missing generic algebraic ingredient; it is not a license to assert that arbitrary sparse actual path banks avoid this polynomial. The remaining task is to pay the critical sector in the original concentrated positive walk/word ledger, or prove a uniform fibre bound there using its critical geometric structure. A nonzero polynomial on the full eight-dimensional physical coordinate space may vanish on an entire sparse fixed-\(H\) root-private theta.

[Exact regression](../experiments/support_c08_three_free_level_jets.js) proves the pure finite-field certificate, checks the order-26 recurrence and exact edge decoder, and gives a nonpure finite-field witness with three genuinely unequal raw levels. It is not a weighted avoidance theorem.
