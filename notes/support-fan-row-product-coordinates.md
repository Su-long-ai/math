# Resultant coordinates on one row of a true horizontal fan

This is a smaller conditional alternative to the [twelve-product grid gate](support-two-colour-grid-product-rank.md). A horizontal fan has three fixed actual base chords and many actual rows; the argument here neither constructs the fan nor forces its rows into a small modular product menu.

Fix the three oriented base chords \((X_i,Y_i)\), \(i=0,1,2\), on an actual cubic, with all six endpoints distinct. Write \(s_i=P(X_i)-P(Y_i)\). A row consists of three actual chords \((x_i,y_i)\) whose scores are \(s_i+U\) for one true shift \(U\). The row variety over the algebraic closure has dimension four (the common shift and one physical parameter per chord). Let
\[
 V_i=K_{(X_i,Y_i),(x_i,y_i)},\qquad
 H_{ij}=K_{(x_i,y_i),(x_j,y_j)}
\]
be the actual vertical and horizontal four-gap products, in the definitions of the grid note.

## 1. Four products at a fixed base, or three at a fixed extra endpoint

**Claim.** For every fixed base with six distinct endpoints, the four functions \(V_0,V_1,V_2,H_{ij}\) for any two distinct indices \(i,j\) are algebraically independent on the ambient row variety over characteristic zero. Supplying generic values of those four products makes the possible shift values lie in a finite set. All coefficients in the resulting fixed-degree eliminant have polynomial height if the base points and cubic do.

Here is a uniform rank proof, not just a computation at a generic base. Test along the section \(y_i=Y_i\). It is an **ambient algebraic** test, not a permitted frozen row. There \(V_i=0\) and
\[
 \frac{\partial V_i}{\partial y_i}
     =(X_i-Y_i)(X_i-x_i)(Y_i-x_i),\qquad
 \frac{\partial V_i}{\partial U}=0,\qquad
 \frac{\partial V_i}{\partial y_j}=0\quad(j\ne i).
\]
The first quantity is nonzero at generic \(U\). These formulas use \(U,y_0,y_1,y_2\) as local coordinates away from \(P'(x_i)=0\); derivatives of \(x_i\) multiplied by the vanishing factor contribute nothing. Along the same section \(P(x_i)=P(X_i)+U\). As \(U\) tends to infinity choose different cubic leading branches for \(x_i,x_j\); write \(x_i\sim c U^{1/3}\), \(x_j\sim \zeta c U^{1/3}\), where \(c^3\) is reciprocal to the leading coefficient of \(P\) and \(\zeta\ne1,\ \zeta^3=1\). Then
\[
 H_{ij}=(x_i-Y_i)(x_i-x_j)(Y_j-Y_i)(Y_j-x_j)
       \sim -\zeta(1-\zeta)c^3(Y_j-Y_i)U.
\]
Since \(Y_j\ne Y_i\), the horizontal product is nonconstant along the section and its \(U\)-derivative is nonzero generically in characteristic zero. This proves the rank-four claim. The nonvanishing is open; distinctness of full endpoint slots and nonzero products can be imposed at generic algebraic points, but no literal integer density follows.

If one specified slot in the row is a **fixed true endpoint** shared across fan rows, the remaining row variety has dimension three. Use the two vertical products on the two *unanchored* columns and the horizontal product of those same columns. The unanchored section proof is identical, while the anchored chord's other endpoint is algebraic over \(U\) by its cubic score equation. Thus three products suffice there. If the anchored column is between the two unanchored ones in the available matching, the needed horizontal product is that of the two unanchored true chords; it should be added to the observed data, not replaced by some already recorded product silently.

For the effective conditional gate, after making the chord equations monic (solve for the tail of each unanchored chord, and for the unstipulated endpoint of the anchored chord), the coordinate ring is finite free over four, respectively three, parameters. A bounded-degree linear dependence among the monomials of low total degree in the product coordinates together with \(U\) gives a polynomial relation. Independence of the products guarantees it really involves \(U\). Specialising the product coordinates yields a nonzero polynomial in \(U\) **off its fixed exceptional coefficient loci**. This is an eliminant at a fixed physical base, not a global small menu of coefficients for the score sieve. Numerical denominators must be units when transferring such an identity to a composite modulus.

An exact finite cross-check is available from the [grid rank regression](../experiments/check_support_two_colour_grid_product_rank.js): in its second displayed row, select the second-row two horizontal edges and its three vertical edges, and columns \(dc_1,dy_4,dy_5,dy_6\). The resulting matrix modulo 97 is
\[
 \begin{pmatrix}
 44&16&7&0\\17&40&0&71\\6&6&0&0\\82&0&48&0\\52&0&0&92
 \end{pmatrix}.
\]
It has rank four; deleting the \(dy_4\) column to fix the first head leaves rank three. This is only a finite check of the derivative convention; the section at infinity supplied the general argument.

## 2. Why exact vertical product menus cannot be supplied by a large fan

In genuine integer coordinates a specified nonzero exact \(V_i\), together with the true base chord, already confines the new column chord to a divisor-size menu. Its cross factors \(X_i-x_i\) and \(y_i-Y_i\) must each divide \(V_i\), so signed divisors recover both endpoints. Its true binary score then fixes \(U\) for the whole row. Every nonzero score on each other column has divisor-size physical multiplicity. Thus for a true fan with \(L\) distinct row scores, the number of distinct **exact** values of each vertical product is at least \(L M^{-o(1)}\); no fixed small exact menu results from merely having a common base. This is a genuine integer count, unlike the generic algebraic rank.

Conversely, retaining a freely varying row shift and supplying none of the products gives no algebraic score restriction even in the shared-endpoint type: for any prescribed \(U\) the anchored chord is chosen by its single cubic equation for the other root, and the two remaining chords vary on their ordinary chord curves. This bare observation does not rule out stronger physical mechanisms such as true congruence carries tied to both primes. Those, or information coupling the **varying** products, are needed before the conditional gate can close a branch of the main problem.
