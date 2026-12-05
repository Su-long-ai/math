# Fixed native tangent modes really can split on both singular multisloped axes

This is an exact carrier test for the derivative discriminant in the general sparse-horizontal chain geometry, not an example of a physical super-fifth dataset or a counterexample to a generic-in-\(h\) theorem. It rules out asserting geometric nonsquareness at **any preassigned \(h\)** from the boundary singularity/multislope hypotheses alone.

For a carrier given by an algebraic relation between \(P=JK\) and \(G\), with local \(G=G(P)\), set \(A=JG_J\), \(B=KG_K\). Then \(A=B=P\,dG/dP\), and the tangent discriminant is
\[
 \Delta_h=(A+B-h)^2-4AB=h^2-4h\,P\,dG/dP.
\]
Thus for \(h=1\) any rational parameter law
\[
 P=P(v),\quad Q=Q(v),\qquad
 G'(v)=\tfrac14(1-Q(v)^2)\,P'(v)/P(v)
\]
with rational primitive \(G(v)\) and \(Q(v)\) yields \(\Delta_1=Q(v)^2\) in the function field (provided \(Q\) is in that field). We exhibit such primitive rational data for which both distinguished axes are singular, even admitting distinct valuation slopes on each.

## 1. Small exact example with both singular axes

Take
\[
 P=v^3(v-1)^3,\qquad Q=1+v^2(v-1)^2(v+1),
\]
and \(G\) the polynomial integral of the displayed \(G'\) with \(G(0)=0\). Cancellation of the simple poles of \(P'/P\) is exact. The difference \(G(1)-G(0)=29/1120\) follows by integrating the polynomial (and is positive directly by pairing \(v,1-v\)). We have \(\deg P=6,\deg G=10\). If \(\mathbb Q(P,G)\ne\mathbb Q(v)\) the extension degree would be 2, by divisibility by the two map degrees. Its involution fixes the unique pole \(\infty\) of \(P\) and permutes the two zeros \(0,1\), so must be \(v\mapsto1-v\). But it exchanges the two distinct \(G\)-values. Hence the normalization is indeed the rational parameter \(v\).

At both \(P=0\) parameters, \(\operatorname{ord}P=3\) and the order of \(G-G(0)\) or \(G-G(1)\) is 2: \(Q-1\) has order 2 and \(P'/P\) has a simple pole with nonzero residue. Thus the image plane curve is singular at both points (the normalization derivative in both image coordinates vanishes). Its pullback under \(P=JK\) is geometrically integral by the birational chart \((P,K,G)\leftrightarrow (J,K,G)\) on \(K\ne0\), with no extra factor of \(K\). Its two full axes \(J=G=0\) and \(K=0,G=29/1120\) are generically singular. This example has only one slope \(2/3\) on each axis, so by itself does not test the multislope case.

## 2. A fixed-degree exact multislope example

Let \(T(v)=v^2\prod_{j=1}^3(v^2-j^2)^2\), \(Q=1+T\). Choose
\[
 P(v)=v^{m_0}\prod_{j=1}^3(v-j)^{m_{j,+}}(v+j)^{m_{j,-}}
\]
with positive integer exponents. Again \(G'\) is a polynomial, and all \(P=0\) parameters give exact order 2 for their \(G\)-difference from their own value. Because \(1-Q^2\) is even, the paired value differences \(G(i)-G(-i)\), \(i=1,2\), are linear functions of \(\delta_j=m_{j,+}-m_{j,-}\). More precisely their two rows are
\[
 \sum_j \delta_j\,j\int_{-i}^{i}\frac{1-Q(v)^2}{4(v^2-j^2)}\,dv .
\]
The apparent integrand poles cancel. Computing this rational \(2\times3\) kernel gives the primitive integer vector
\[
 (\delta_1,\delta_2,\delta_3)=(-202789769214045,-738870607250592,2048058777844523).
\]
Take \(m_{j,+}=2+\max(\delta_j,0),\ m_{j,-}=2+\max(-\delta_j,0),\ m_0=3\). Specify the integration constant by making \(G(1)=0\). Then exact integration gives
\[
 G(-1)=G(1)=0,\quad G(-2)=G(2)=t=
     2496474280227322987540479/80080\ne0.
\]
The verified degrees \(\deg P=2989719154309175,\ \deg G=28\) are coprime, so again the normalization is the field \(\mathbb Q(v)\). This degree is deliberately reported: the construction is a bounded-degree mathematical counterexample to the local inference but is not claimed inside a particular smaller degree roster, nor to support the four actual head foliations.

Every \(P=0\) parameter has \(P\)-order at least 2 and \(G\)-difference order 2. At \(P=G=0\), the two branches at \(v=\pm1\) have different \(P\)-orders and hence slopes \(2/m_{1,+}\ne2/m_{1,-}\) in \((J,G)\) at generic \(K\ne0\). At \(P=0,G=t\), \(v=\pm2\) gives the corresponding two distinct slopes in \((K,G-t)\) at generic \(J\ne0\). Both axes are generically singular, yet \(\Delta_1=Q^2\) is identically square on the actual algebraic carrier, and remains square on every curve where it is defined. If integral \(h,t\) are desired, multiply \(G,h,t\) by a common clearing integer; the discriminant is multiplied by its square and the slopes are unchanged.

No contradiction to generic choice of \(h\): on an arbitrary eligible surface \(\Delta_h=h^2-2(A+B)h+(A-B)^2\) has two distinct roots as a polynomial in a variable \(h\) when \(AB\ne0\), and they cannot both be constant without forcing \(dG=A\,dJ/J+B\,dK/K\) to be an impossible exact logarithmic differential. The example tests exactly the fixed test-value scope, not a finite bank where other test values can be used.

[Exact polynomial integral/regression](../experiments/check_support_native_square_tangent.js).
