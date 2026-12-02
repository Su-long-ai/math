# Only two relative squareclasses across the two true blocks: virtual midpoint and cross-resultant

**All fixed cubics, all heights; raw scalar eighth.** For two ordered four-blocks on the same nonzero scalar level \(t\), no ordinary defect need be supplied. A small menu after the first true block of just TWO relative multiplicative squareclasses costs fourth scale per menu item. One class is computed from the full resultant of the two positive roots against the two negative roots in each block (four cross differences, not two). The other is the midpoint field of a *virtual* pure-cubic chord, defined from the actual \(t\) and the actual ordinary defect of each block. For pure cubics it is the original midpoint discriminant; for a nonpure cubic we explicitly do **not** identify the virtual field with the physical nonpure midpoint field.

Use integral transformed roots as in the [two chord-gap norms](support-projected-gap-squareclass-two-norms.md). Write \(f(x)=x^3+\kappa x\) and for the block of positive slots \(x,v\), negative slots \(y,u\) set
\[
 t=f(x)+f(v)-f(y)-f(u),\quad h=x+v-y-u,\quad Q=x^2+v^2-y^2-u^2,
 \quad K=(x-y)(x-u)(v-y)(v-u).
\]
Our \(K\) agrees exactly with the [peer cross-difference resultant](https://github.com/CGandGameEngineLearner/goldbach-proofs/discussions/7400), not a product of four newly appended gaps or its approximate size. Eliminate shared or zero cross differences separately as below. Set \(C_0=h(4t-h^3)\), \(C_\kappa=h(4t-h^3-4\kappa h)\). The checked Hadamard identity is
\[
                         9Q^2-36K=3C_\kappa.                       \tag{1}
\]

**1. The variable \(h\) has a genuinely multiplicative decoder.** For any exact nonzero integer \(t\) and any fixed signed squarefree \(D\), there are \(M^{o(1)}\) possible actual integers \(h\) of height \(M^{O(1)}\) with \(C_0\ne0,\operatorname{sf}(C_0)=D\). This assertion does not mention \(\kappa\). Let \(d=\gcd(|h|,|4t-h^3|)\mid4|t|\) and write \(h=d A r^2,\ 4t-h^3=d B s^2\) with coprime signed squarefree \(A,B\), so \(AB=D\). The divisors \(d,A,B\) cost \(M^{o(1)}\). Writing \(L=d A\), obtain the nonzero integral quadratic norm
\[
               (L^2 r^3)^2 + D(d s)^2=4tL.                       \tag{2}
\]
The uniform split/imaginary/real quadratic bound of the previous note recovers both norm coordinates up to \(M^{o(1)}\), then \(r^3\), hence \(h\). In particular a possible true rational pure-cube chord of gap \(h\) and score \(t\) has its midpoint square root in the field cut out by \(3C_0\); the factor 3 is fixed and cancels in relative field products.

**2. After \(h\), just the squareclass of the full resultant suffices.** If \(C_\kappa\ne0\), put \(K=E m^2\) with \(E=\operatorname{sf}(K)\ne0\). Formula (1) is another nonzero integral quadratic norm \((3Q)^2-E(6m)^2=3C_\kappa\), so \(K\) has only \(M^{o(1)}\) possibilities and polynomial height. For fixed exact \(K,t\) one can now use the peer's elementary joint fibre, or verify it directly: fix the three differences \((x-y),(x-u),(v-y)\) as divisors of \(K\). Relative positions of all four roots are then known; a common translation changes the scalar defect by a polynomial of degree at most two. Its quadratic coefficient is \(3h\), nonzero on this branch, so each candidate has at most two translations. This proves the same bound on actual blocks, without relying on an unchecked external Lean file. Alternatively use the Hadamard sum and both signed gap-product recuts. No unit-circle restriction nor a fixed first prime is required.

**3. The exceptional blocks are globally fourth-scale.** Restrict for now to four distinct cross slots and nonzero gaps \(g=x-y,\ g'=u-v\). For any fixed \(t\) there are \(\ll n^2 M^{o(1)}\) such blocks, by choosing \(x,y\) and recovering the other chord by the exact difference/divisor estimate. Nonzero-gap zero-score chords satisfy the fixed positive-definite conic \(x^2+xy+y^2=-\kappa\) and cause no loss. Thus \(t=0\) costs \(O(n^4M^{o(1)})\) in the eighth. For \(h=0,t\ne0\), write \(S=x+y,V=u+v\); then \(g=g'\) and \(4t=3g(S-V)(S+V)\), at most divisor-many blocks per such \(t\). Pair their uniform bound with the first moment \(O(n^4)\) of all other blocks over \(t\).

For \(h\ne0\), either remaining exceptional case is \(4t=h^3+4c h\) with \(c=0\) or \(c=\kappa\). Expanding the two chord scores gives
\[
 3g S^2-3g'V^2=-3hgg'+4(c-\kappa)h .
\]
Hence \(g'\mid g(3S^2-4(c-\kappa))\). If the right hand side is nonzero, choose \(x,y\) in \(n^2\) ways, then \(g'\) by divisors, and \(V\) by its square. If it vanishes then \(S\) has \(O_P(1)\) values: choose \(x,u\), hence \(y\), and solve \(4t-h^3-4c h=0\) as a polynomial in the remaining \(v\); its leading coefficient is \(3\), so at most three \(v\) occur. Altogether only \(n^2 M^{o(1)}\) such exceptional four-blocks exist across all scalar levels, regardless of height and sign of the roots. Paired with the other fixed-\(t\) fibre they cost \(n^4 M^{o(1)}\) in total. On the full raw scalar eighth any opposite-sign shared root across the eight slots can be cancelled, contributing at most \(O(nE_6)\ll M^{o(1)}n^5\); the fourth-scale claim here, as stated, concerns the actual nonzero-cross-difference part, in particular the eight-distinct branch.

**4. Result on complete genuine records.** For the two scalar-equal blocks set, after those exceptions,
\[
    \mathfrak c=\operatorname{sf}(C_{0,1} C_{0,2}),\qquad
    \mathfrak k=\operatorname{sf}(K_1 K_2).
\]
Given the first true block, a proposed pair \((\mathfrak c,\mathfrak k)\) determines \(\operatorname{sf}(C_{0,2})=\operatorname{sf}(\mathfrak c C_{0,1})\) and \(\operatorname{sf}(K_2)=\operatorname{sf}(\mathfrak k K_1)\). Applying (2) then (1) pays \(M^{o(1)}\) genuine partner records per pair. A first-block-dependent menu of \(J\) such **relative** pairs therefore accounts for at most \(M^{o(1)}n^4(1+J)\) collisions, including the globally paid zero cases. In particular a true \(n^{5+\delta}\) excess needs at least \(n^{1+\delta-o(1)}\) global multiplicative label pairs in every admissible fixed four-block arrangement in the fixed-power regime. This statement is not obtained by fixing two integers in advance or identifying the two ordinary defects: they can differ even when both relative squareclasses are trivial.

The first-prime mark contains a real but insufficient link to this invariant. For every odd prime \(p\mid t\) not dividing \(h_1h_2\), \(C_{0,i}\equiv-h_i^4\bmod p\); thus \(\mathfrak c\) is a nonzero quadratic residue at that actual marked prime. This local sign does not fix its signed integer squareclass. Summing the many distinct classes under the original row weights remains open. Likewise \(C_0\ne C_\kappa\) when \(\kappa h\ne0\); no unconditional bound for the number of \(h\) in the **physical nonpure** field alone follows from (2). The actual nonpure reduced/singular cases require their own proof.

[Exact regression](../experiments/check_support_virtual_chord_two_squareclasses.js) checks both the virtual norm and the actual Hadamard identity on three integer cubics. For \(f=z^3-z\), the two root-disjoint actual blocks \((x,y,u,v)=(2,8,12,13)\) and \((5,3,7,6)\) have the same \(t=-30\) and the same two absolute squareclasses \((-1,3)\) but different ordinary defects \(-5,1\). Thus losing the literal defect in the code is not a disguised equality of the two values of \(h\).
