# A true three-cube has only boundedly many four-cube continuations on every good prime

**A strengthened conditional obstruction, not the unrestricted eighth-moment theorem.** This uses the [rigid second-digit lift theorem](../checkpoints/original-rigid-second-digit-lifts-and-cube-exclusion.md) on the genuine near-six lowfold core. The source already gets a four-cube veto using a small integer resultant when \(\beta>12/13\) and \(2\) is a nonsquare. Here for every \(4/5<\beta<1\), without any squareclass filter, every fixed ordered genuine nonzero-step three-cube has only \(O(1)\) additional nonzero-step continuations in its own monochromatic modular class. The resulting \(7/8\) difference-size exponent holds for all the good prime classes. We do not assert the absence of each individual four-cube.

Let \(f(x)=a x^3+b x^2+c x+e\) be the fixed cubic, \(a\ne0\). Use the source theorem's good prime \(p\), good raw residue \(r\), same-color class, \(x=r+pt\), \(u=t\bmod p\), and \(H=1+M/p^2\). Set \(B_r=3ar+b\), a unit mod \(p\). We need only \(H^2=o(p)\), valid for \(\beta>4/5\). The source exact lifts apply to all the three-dimensional face differences in what follows, including repeated vertices.

## 1. A fixed true trunk and an integer line of possible extension slopes

Fix an actual \(3\)-cube in the \(u\)-alphabet with specified anchor and three nonzero ordered steps. The integer lift \(t\) on its Boolean points has degree at most two, as does the true score:
\[
 T(z)=t_0+\sum_{i=1}^3 A_i z_i+p\sum_{i<j\le3}c_{ij}z_i z_j,
 \qquad A_i\not\equiv0\bmod p,\qquad |c_{ij}|\ll H .
\]
Any true fourth extension has one lift
\[
 t(z,z_4)=T(z)+z_4\left(A+p\sum_{i=1}^3 C_i z_i\right).
\]
Here \(A\bmod p\) is the fourth step, nonzero, and \(|C_i|\ll H\). The true score on all sixteen Boolean vertices again has degree at most two.

Write \(X_{ij}=c_{ij}/(A_iA_j)\in\mathbb F_p\) for \(1\le i<j\le3\), and \(X_{i4}=C_i/(A_iA)\). From the actual triple and fourth coefficients (equations (8)–(10) of the source), opposite edges must be equal:
\[
 X_{14}=X_{23}=x,\quad X_{24}=X_{13}=y,\quad X_{34}=X_{12}=z,\qquad
 x+y+z=-3a/B_r,\quad x^2+y^2+z^2=2(x+y+z)^2.                   \tag{1}
\]
At most one of \(x,y,z\) can vanish. If no extension exists there is nothing to do. Otherwise choose one true extension. By (1) every other slope vector \((C_1,C_2,C_3)\) is proportional to its slope vector modulo \(p\), with a nonzero scalar. The \(2\)-by-\(2\) minors of any two such **integer** slope vectors have size \(O(H^2)=o(p)\), so all these minors vanish exactly. All true extensions can thus be written
\[
            (C_1,C_2,C_3)=k(v_1,v_2,v_3),\qquad k\in\mathbb Z,
\]
in one fixed primitive integer direction \(v\). Here \(k\ne0\) mod \(p\) and each nonzero \(v_i\) is a unit. In particular
\(v_1\propto A_1 x,\ v_2\propto A_2 y,\ v_3\propto A_3 z\bmod p\), with the **same** nonzero scalar. The symbol \(A_2\) in this tuple denotes the second trunk linear coefficient, not \(B_r\).

## 2. Exact pair-face cubics in the two unknowns

Discard the affine part of \(f(r+pt)\) and divide by its nonzero leading cubic coefficient; for each alternating face this permits use of the monic \(\Psi(t)=t^3+\mu t^2\), \(\mu=B_r/(ap)\). For each \(1\le i<j\le3\), set the other trunk coordinate to zero and let \(V(z)=A+pk\sum v_i z_i\). Every true continuation must satisfy the exact equation
\[
 E_{ij}(A,k):=\Delta_i\Delta_j[\Psi(T+V)-\Psi(T)]=0.
\]
These are polynomials of total degree at most three, each written
\[
 E_{ij}(A,k)=3p c_{ij}A^2+P_{ij}(k)A+Q_{ij}(k),\qquad
 \deg P_{ij}\le2,\quad \deg Q_{ij}\le3.                          \tag{2}
\]
The leading homogeneous degree-three part comes entirely from \(V^3\); it is
\[
       3p^2k^2v_iv_j\, [2A+pk(v_i+v_j)].                        \tag{3}
\]
The coefficient of \(A^2\) in (2), with no \(k\)-dependence, follows by taking the pair-face difference of \(3(T+pk\sum v_i z_i)+\mu\).

### All three trunk edges nonzero

Equation (1) excludes equality of all three squares \(x^2,y^2,z^2\) at every sufficiently large prime: if all equal a nonzero \(w^2\), their sum is \(3w^2\) and \((x+y+z)^2\) is \(w^2\) or \(9w^2\), contradicting (1) for \(p>5\). For the three pairs, the ratios \(v_i v_j/c_{ij}\) modulo \(p\) are one common nonzero factor times \(xyz/X_{ij}^2\). Thus two of these ratios differ already over the integers.

Divide the two corresponding equations (2) by \(c_{ij}\) and subtract. The \(A^2\) term disappears, and the \(k^2A\) coefficient is nonzero. Away from at most two exceptional \(k\)'s this writes \(A(k)\) as a rational function with numerator degree at most three and denominator degree two. In particular \(A(k)=w k+B+O(k^{-1})\) as real \(k\to+\infty\), for constants \(w,B\). At the exceptional finite \(k\)'s a nonzero \(A^2\) coefficient still leaves at most two continuations.

Suppose every \(E_{ij}(A(k),k)\) vanished identically. Taking the leading part (3) gives \(2w+p(v_i+v_j)=0\) for all pairs, since all \(v_i\) are nonzero. Therefore all \(v_i\) are equal to some \(v\ne0\), and \(A(k)=-pvk+B+O(k^{-1})\). On any pair face the shifts \(V\) at the two diagonal corners \(00,11\) are \(B\mp pvk+O(k^{-1})\); at \(10,01\) they are \(B+O(k^{-1})\). The coefficient at scale \(k^2\) now forces
\[
 3(T_{00}+T_{11}+2B)+2\mu=0
 \quad\text{for every pair face}.
\]
Hence \(A_i+A_j+pc_{ij}\) is the same across all pairs, so \(A_1,A_2,A_3\) are equal mod \(p\). Together with the identical \(v_i\), their congruences from §1 force \(x,y,z\) equal, contradicting (1). Thus at least one substituted polynomial is nonzero after denominators are cleared, of bounded degree. There are only \(O(1)\) remaining \(k\)'s, each with its determined \(A(k)\).

### Exactly one trunk edge zero

Relabel so \(c_{23}=0\), \(v_1=0\), and \(c_{12},c_{13},v_2,v_3\ne0\); zero mod \(p\) for the small quadratic coefficients means actual zero. Now \(E_{23}(A,k)\) is linear in \(A\), with nonzero \(k^2A\) coefficient by (3). It gives the same rational-function conclusion for \(A(k)\), with \(w=-p(v_2+v_3)/2\) if substituted equations vanish identically. The at most two exceptional \(k\)'s are handled by \(c_{12}\ne0\).

On the \(12\) face, compare the two actual \(z_1\)-increments with \(z_2\) set to \(1\) and \(0\). They have true lengths \(A_1+pc_{12}\) and \(A_1\), respectively, while the leading shifts in their arguments are \((w+p v_2)k\) and \(w k\). A fixed increment \(\Delta\) of a monic cubic has leading quadratic coefficient \(3\Delta\). The \(k^2\) comparison therefore gives
\[
 (A_1+pc_{12})(w+pv_2)^2=A_1 w^2,\qquad
 pc_{12}(v_2-v_3)^2=4 A_1 v_2 v_3 .
\]
This is impossible mod \(p\). Hence again some substituted equation is a nonzero bounded-degree polynomial. These cases exhaust (1). The \(O(1)\) continuation count is uniform, and an actual modular step follows from \(A\bmod p\).

## 3. The hereditary exponent for all typical primes

Let \(W\) be any true subset of a monochromatic \(u\)-alphabet, \(D=|W-W|\), and \(C_j(W)\) the number of ordered actual \(j\)-cubes, allowing zero steps. For each fixed list of \(j\) steps, pairs of compatible bases give the \((j+1)\)-cubes with those first directions. Hence
\[
 C_{j+1}(W)\ge C_j(W)^2/D^j,\qquad C_1(W)=|W|^2.
\]
The bounded continuation theorem gives \(C_4(W)\ll C_3(W)\): for nonzero first three directions use the theorem, and a cube with a zero direction can be reordered to put a zero last, costing a bounded factor times \(C_3(W)\). Thus \(C_3(W)\ll D^3\), whereas \(C_3(W)\ge |W|^8/D^4\). Therefore
\[
                         |W|\ll |W-W|^{7/8}.
\]
This needs only the original exact lifts at \(4/5<\beta<1\), not the small resultant or a nonsquare \(2\). It still does not supply a sufficiently low-difference modular class from the actual eighth moment; sparse classes without many cubes are fully consistent with the estimate.
