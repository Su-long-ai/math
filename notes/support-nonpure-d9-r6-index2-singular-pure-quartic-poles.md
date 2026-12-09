# A quartic pure boundary pays its entire nonpure D9 shape components

**Unrestricted scalar theorem OPEN.** In the fixed-head raw D9, degree-six-sum, index-two shape, the four geometric limits at the unscaled singular pivot \(\Delta=12d+\eta=0\) with \(k=0\) form one exact quartic closed point. They are genuine smooth curve endpoints with \(k\) vanishing to order two and \(l\) a unit. Every fixed characteristic-zero component **meeting this point** has the absolute \(M^{o(1)}n^4\) price on the original eight roots, whatever its genus. This does not assert that all remaining components meet it.

## 1. Work in the genuine unscaled degree-nine equations

Use the [unscaled singular-pivot normalization](https://github.com/Su-long-ai/math/blob/d12112afbb0dda588bc616da08e7fb7bf8e1c72e/notes/support-nonpure-degree-nine-r6-index2-singular-pivot.md). Put
\[
 r=s^3+ps+q,\quad Z=(-3r+B)s+C_0(s^2+2p/3)-\eta r/4,\quad
 X^3+kX-l=\operatorname{Res}_s(r,X-(Z\bmod r)).
\]
The true identity is
\[
 (s-d)Q_4(s)^2=\frac{4(l-Z^3-kZ)-r^3-4kr}{108r}. \tag{1}
\]
After solving the top four coefficients of \(Q_4\) by monicity, call the remaining five coefficients \(F_i\). At \(\Delta=0\), put \(\eta=-12d\), solve \(F_4\) for \(p\) and \(F_3\) for \(q\); both are affine with nonzero constant coefficient in the indicated order. In \(\mathbb Q[B,C_0,d]\) the three remaining polynomial numerators and the actual specialized numerator of \(k\) generate exactly
\[
 \big(C_0,\ d,\ J(B)\big),\qquad
 J=15116544 B^4-933120 B^3+38880 B^2+432 B+1.             \tag{2}
\]
This is verified by the exact Gröbner basis, not an elimination containing spurious roots from denominator or leading-rank collapse. The rational quartic \(J\) is irreducible. At these points \(\eta=0,\ p=0,\ q=(3888B^2-216B-1)/432\) and \(l=-B^3q\), coprime to \(J\). Thus no rational point occurs on this pure closed point itself, and none is a \(k=l=0\) endpoint.

## 2. These are actual poles and they belong to full smooth branches

In the five **full** equations before setting \(\Delta=0\), the Jacobian in \((p,q,B,C_0,\eta)\) has determinant a unit modulo \(J\); \(d\) is a local parameter on the full one-dimensional residual locus at each centre. Its five first derivatives in \(d\), holding the five other coordinates fixed at the boundary, all vanish. Therefore the solved coefficients have zero first jet, \(\Delta=12d+O(d^2)\), and the second jet of \(k\) computed by the same Jacobian elimination is
\[
 [d^2]\,k=-\frac{(36B+1)^2(252B+1)}{13824}\quad (\bmod J).
\]
It is a unit. All four branches therefore leave both the singular pivot and \(k=0\), and the exact physical ratio \(\rho=l^2/k^3\) has pole order six at each. Its poles are genuine on the reduced one-dimensional shape locus, not a consequence of a singular coordinate denominator. If some nonzero sublocus is additionally cut out by the original stock, the statement below only prices those records actually lying on these components. It does not infer positive supply from four boundary germs.

## 3. Absolute physical price for any component with this end

The [fixed rational-shape family](https://github.com/Su-long-ai/math/blob/7c28c877604cd5e1918ad9d3a120aafdf914c1b3/notes/support-nonpure-d9-r6-fixed-rational-shape-curve.md) has dimension at most one on the genuine smooth physical open locus. It consists of finitely many fixed curves. A \(\mathbb Q\)-irreducible but geometrically reducible component has only finitely many rational points, since all such points lie on intersections of its conjugate geometric components. Otherwise the geometrically integral component is defined over \(\mathbb Q\), and if it contains one of the smooth endpoints in (2), it contains all four distinct Galois conjugates. Each is a pole of the same pulled-back physical ratio.

For positive genus, the standard fixed-Jacobian height argument gives subpower rational points of polynomial \(\rho\)-height: use the finite \(\rho\)-map and an Abel–Jacobi embedding after choosing a rational point if one exists, and count the ball of canonical height \(O(\log M)\) in the fixed Mordell–Weil lattice. If the component is rational, its rational normalization is \(\mathbb P^1\) once it has a rational point. Write the fixed map \(\rho=A(u,v)/D(u,v)\) on primitive integer \((u,v)\) of polynomial height (the \(\rho\)-map is finite and of fixed degree), with homogeneous rational-coefficient polynomials cleared to coprime integer forms of the same degree. The original physical equality is \(\rho=\ell^2/\kappa^3\) with actual integer \(\kappa\ne0,\ell\). The cross-multiplication and the resultant bound on \(\gcd(A(u,v),D(u,v))\) give
\[
 |D(u,v)|\mid |\kappa|^3\,K_0
\]
for a fixed nonzero integer \(K_0\) depending only on this fixed map. The four distinct quartic-conjugate poles lie in the zero divisor of a fixed irreducible degree-four factor of \(D\): no rational coordinate pole can be any of them. That factor evaluated at \((u,v)\) is, up to fixed integer content, the norm of a fixed linear form in \((u,v)\) in its quartic number field. For each of the subpower divisor values, enumerate ideal divisors of the norm and units in a logarithmic ball, as in the [fixed binary norm ledger](https://github.com/Su-long-ai/math/blob/7c28c877604cd5e1918ad9d3a120aafdf914c1b3/notes/support-nonpure-d9-r6-fixed-rational-shape-curve.md). The resultant and heights in this argument are fixed; even polynomial-height drifting physical \(\kappa\) does not change the exponent. Four poles are stronger than the two distinct geometric poles sufficient for this argument.

Consequently these components give only \(M^{o(1)}\) true integer \(\ell\)'s for every polynomial-height \(\kappa\). For each choose the true head and another root, use the nonzero binary score divisor bound on the two remaining roots, then choose and complete the opposite shore at its fixed actual score. With the inherited root/exact-score removals this is \(M^{o(1)}n^4\) genuine octets, not a signed upper or a new weight normalization.

## 4. Exact scope at \(m=\infty\)

In the other chart \(m=1/\Delta\). At an infinite \(m\)-place where a shape coefficient grows strictly faster in its natural weight than \(m\), the largest weighted scale yields a vanishing rescaled \(m\) and \(\delta\); the [polar zero-scale calculation](https://github.com/Su-long-ai/math/blob/5d05cd6c8276ee81618f375e46822f6fb52bc6e1/notes/support-nonpure-d9-r6-index2-polar-zero-scale-no-level-pole.md) uses only those two vanishing properties and excludes a \(\rho\)-pole. Otherwise scale by \(m\) itself, returning to finite coefficients satisfying (1) at \(\Delta=0\). A pole of \(\rho\) then requires \(k=0\), so (2) applies. This proves that any Q-defined geometrically integral component with a pole of \(\rho\) above \(m=\infty\) is paid. The possibility that a surviving component has only **finite**-\(m\) poles is not ruled out. Finite-\(m\) pure limits, the distinct index-one chart, and the original unrestricted theorem are not settled here.

**Exact characteristic-zero coefficient certificate:** [Python/SymPy](../experiments/check_support_d9_r6_index2_singular_pure_quartic_poles.py).
