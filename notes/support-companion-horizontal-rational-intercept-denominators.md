# A true denominator receiver for the zero-raw-sum intercept of a rational companion line

This is a different aperture from [the primitive direction height](support-nonpure-rational-companion-lines-norm-quotient.md). A line of very large primitive direction height may have an integral intercept in the chart below. The receiver uses a menu of **ordinary reduced denominators**, selectable after the exact true gap, not after the full vertex. It does not assume that original excess octets supply a menu or even a companion line.

Work in the integral depressed chart \(f(X)=X^3+\kappa X\) and put the two negative-side slots into signed coordinates. Thus actual \(x\) belongs to four prescribed signed copies of the same original set of at most \(n\) integers, each of height \(O(M)\), and the exact gap is \(c=\sum_i f(x_i)\ne0\). Discard repeated physical roots and same-shore centered pairs by the usual properness ledger. Put \(L=M^{o(1)}\).

Suppose \(x+\mathbb Q u\) lies on the score fibre of \(c\), with primitive integer nonzero \(u\) and \(\sigma=\sum_i u_i\ne0\). Let \(b=\sum_i x_i\). The unique intersection of the line with the zero-raw-sum section is
\[
      y=x-(b/\sigma)u,\qquad \sum_i y_i=0,\qquad \sum_i y_i^3=c .
\]
Its least positive ordinary common denominator is
\[
             R(y)=\frac{|\sigma|}{\gcd(|\sigma|,|b|)} .\tag{1}
\]
This follows from the primitivity of the whole \(u\), not from any individual direction coordinate being invertible. Directions with \(\sigma=0\) are already paid at the fifth scale by the three rational Fermat lines (the preceding note).

**Receiver.** For each exact \(c\), give any list of at most \(J\) positive integers. The number of original octets with one physical vertex on any of these affine lines and with \(R(y)\) in its list is \(L(1+J)n^5\); lists can have arbitrary entries, and there is no imposed height bound on \(u\) or its rational motion parameter. In particular \(R(y)=1\), an arbitrary one-value function of the exact \(c\), or \(R(y)\mid |c|\) each costs \(Ln^5\). The same proof bounds each retained nonexceptional four-root fibre by \(LJ n\).

## 1. An exact intercept has at most six affine score lines

For a rational \(y\) with zero raw sum and nonzero cubic score, every pair sum is nonzero: a zero pair sum forces the other pair sum zero and hence all cubes cancel. Directions \(v\in\mathbb P^3\) of lines through \(y\) in its true score fibre must solve
\[
  \sum_i v_i^3=0,\qquad
  \sum_i (3y_i^2+\kappa)v_i=0,\qquad
  \sum_i y_i v_i^2=0. \tag{2}
\]
The middle condition defines a plane: if the vector of coefficients is zero, all \(y_i^2\) are equal and zero raw sum forces zero cubic score. The plane cannot contain any of the three rational Fermat lines. Indeed, for the rational line pairing \(\{i,j\},\{k,l\}\) it would have \(y_i^2=y_j^2,\ y_k^2=y_l^2\). The nonzero pair sums force \(y_i=y_j,\ y_k=y_l\); zero raw sum then forces \(y_i=-y_k\), yielding score zero. The rational-line catalogue is the one checked in the preceding note.

So the section of the Fermat cubic by this plane has no rational linear factor, and hence is irreducible over \(\mathbb Q\). This does not assert absolute irreducibility; it suffices as follows. If the section and the restricted rational quadratic in (2) shared any geometric component, its Galois orbit would give a rational common factor of degree at most two. That contradicts rational irreducibility of the cubic. The restricted quadratic is not zero: at least three \(y_i\ne0\), since one or two nonzero entries with sum zero give cube sum zero. Thus its diagonal quadratic form has rank at least three and cannot be divisible by the linear equation of the plane (a product of two linear forms has rank at most two). Bézout on the plane gives at most six geometric, in particular rational, directions.

## 2. Integral physical vertices automatically bound the relevant denominator

This ensures the divisor factors below are genuinely subpower in \(M\), even if the supplied menu lists arbitrarily large integers. For the original proper integer \(x\), the middle form in (2) with \(y\) replaced by \(x\) likewise defines a plane and the restricted quadratic is nonzero; distinct physical roots allow at most one zero raw slot (before taking signs), so the rank is at least three. A rational direction line contained in this plane again requires two paired absolute-value equalities. Same-shore matching is impossible by properness. A cross-shore matching can only put each actual raw root opposite to its paired original root on the other shore, since raw equality is excluded. There are only \(O(n^2)\) physical vertices in the union of the two such patterns, regardless of \(c\), and their partners are at most \(Ln^2\). Pay that exceptional union directly by \(Ln^4\).

For any other \(x\), its direction plane has no rational Fermat line. The same rational irreducibility/rank argument gives a zero-dimensional intersection of degree at most six. Moreover its equations have coefficients \(O(M^2)\). For an elementary height bound on each rational \(v\), use an affine chart \(v_i=1\) and eliminate another coordinate from the linear equation (a nonzero coefficient in another slot exists since the chart has a solution). This gives two polynomials of degree at most three and two in two variables with integral coefficients of size \(M^{O(1)}\) after clearing the fixed-degree powers of the eliminated coefficient. Their zero set is finite. For either variable eliminate the other by the resultant. The resultant is nonzero, since there is no common curve; when a polynomial has degree zero in the eliminated variable the ordinary resultant is just the appropriate power, and both cannot be independent of that variable and have a common root. Its fixed degree and determinant size give coefficient height \(M^{O(1)}\). The rational root theorem (after removing a possible factor of the variable for a nonzero rational root) bounds the numerators and denominators of the two surviving coordinates by \(M^{O(1)}\). Reconstruct the eliminated coordinate, and make the direction vector primitive integral. Thus every rational direction at every nonexceptional physical \(x\) has height \(M^{O(1)}\); consequently (1) supplies the same bound on \(R\). This argument **does not** give the much smaller height required by the \(H^{4/3}\) receiver.

## 3. Pay the actual gap populations, not all possible gaps

At fixed permitted \(c,R\), set \(z=Ry\in\mathbb Z^4\). Then \(\sum z_i=0\) and
\[
          -3(z_1+z_2)(z_1+z_3)(z_2+z_3)=R^3 c .
\]
The RHS is nonzero of polynomial height by §2. Each ordered triple of linear factors is determined among \(L\) signed divisor triples; the map to \((z_1,z_2,z_3)\) is invertible over \(\mathbb Q\) and \(z_4\) is fixed by its sum. Thus there are at most \(L\) candidate \(y\), each with at most six lines by §1. On an affine line select any slot of nonzero velocity; at most \(n\) true roots occur in that slot, and the remaining slots are uniquely determined. This bounds the whole actual unmarked vertex union by \(LJ n\) at fixed exact \(c\). If \(q_c\) is the physical opposing population, summing \(LJn q_c\) gives \(LJ n^5\) since \(\sum_c q_c\le n^4\). The directly paid crossed exceptions and the \(\sigma=0\) directions give the stated optional \(+1\). Either orientation of the physical octet only doubles the bound.

A check on nonpure genuinely off-diagonal behavior uses \(\kappa=-666\) and signed \(x=(1,21,-25,-10)\), \(u=(1,12,-9,-10)\) from the preceding note. The old actual \(c\) is \(1295\), \(b=-13,\ \sigma=-6\), so the least denominator is \(6\), not a divisor of \(c\). Explicitly \(6y=(-7,-30,-33,70)\); the three factors are \(-37,-40,-63\) and the displayed product equals \(6^3c\). Thus divisibility \(R\mid |c|\) is a **receiver condition**, not a formal identity. The example has true positive original roots and preserves the exact old gap for all rational points on the line.
