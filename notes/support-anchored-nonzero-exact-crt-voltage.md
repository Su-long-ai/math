# Support — a genuine anchored CRT cycle whose common integer voltage is nonzero

**Finite logical separation, not a large-set estimate.** The exact common integer
\(L_{\rm cyc}\) in the [anchored singleton-CRT cycle theorem](support-crt-anchored-dual-rainbow-carry-cycles.md)
need not vanish. There is a single \(P(X)=X^3\) array with modulus primes \(p=101,q=107\),
22 distinct positive integer roots jointly raw and cube-injective up to sign at both primes, and four genuine strict rectangles through one fixed true corner. Their interior graph is a four-cycle, doubly rainbow, all its matching arms are physically private, and \(L_{\rm cyc}\) is a nonzero multiple of \(101\cdot107\). Each strict rectangle is also off the **ordinary-sum diagonal in both fields**, not just over the integers. This rules out a universal exact gauge or telescoping identity for these cycles. It does not force a nonzero cycle on the asymptotic supplier and has no claimed density, height efficiency or eighth-moment consequence.

## A. Produce the four strict rectangles without a local-to-global assumption

Fix a positive rational anchor pair \(v+e,v-e\), and a positive rational interior
pair for each of four edges \((x_i,y_j)\) given by \(u+g,u-g\). They share the same
two \(x_i\)'s and the same two \(y_j\)'s across the four edges. For the edge in
question put
\[
\Lambda=\frac{g^2-e^2}{u+v},\qquad m=-u-\Lambda,\qquad k=v-\Lambda .
\]
Construct row and column arms of the form \((u+r+U,u+r-U)\) and
\((v-r+V,v-r-V)\), respectively. The two equations
\[
 U^2=g^2+mr,\qquad V^2=e^2+kr
\]
are sufficient for exact equality of the two four-root cube totals: expanding the
centred-pair cube sum, their difference is
\[
 6\left[u(U^2-g^2)+v(V^2-e^2)+r(U^2-V^2+u^2-v^2)+(u+v)r^2\right]=0.
\]
Indeed \(m-k=-(u+v)\) and \(um+vk=-(g^2-e^2+u^2-v^2)\).
A line \(V=e+s(U-g)\) on the conic \(m(V^2-e^2)=k(U^2-g^2)\) gives the exact rational formulas
\[
 z=U-g=\frac{2(kg-me s)}{m s^2-k},\quad
 V=e+sz,\quad r=(U^2-g^2)/m.
\]
These are one explicit family, not an appeal to weak approximation on a general cubic.
At the real parameter \(s=kg/(me)\), all four arm roots approach the known positive
interior and anchor roots. The denominators there are nonzero when the conic is
nondegenerate and the indicated units hold. With a denominator \(D\equiv1\bmod pq\),
an arbitrarily close rational parameter can simultaneously have prescribed residues
at the two primes. The parameters are independent across the four fixed interior edges.

In edge order \((1,1),(1,2),(2,1),(2,2)\), use the following complete initial charts.
The six base residues are in order anchor pair then \(x_1,x_2,y_1,y_2\); take the
positive standard CRT representatives for them.

| native prime | six base residues | four secant parameter residues |
| --- | --- | --- |
| 101 | \(39,21,54,46,56,48\) | \(46,42,73,98\) |
| 107 | \(38,92,95,17,71,84\) | \(5,17,19,56\) |

In the \(p\)-field the row arm has the interior score; in the \(q\)-field it has the
anchor score. The column arm has the complementary two residues. These are
equalities of cubic pair scores, not identities of endpoints. Each interior
pair's score is distinct from the anchor and from all the other interior edge
scores at each prime. All these assertions are checked by exact residue
arithmetic in the linked regression.

## B. Remove both modular ordinary coincidences without breaking either score axis

The first construction keeps the ordinary sum across each strict rectangle.
Here is a second independent, rational stage that goes off this diagonal at
both primes, while keeping all 13 required score cells.

For any \(D\in\mathbb Q^4\) with \(\sum D_i^3=0\) and a positive rational arm
quadruple \(Z\), the other finite point on the line in direction \(D\) on the
same constant-sum-of-cubes threefold is
\[
 I_D(Z)=Z-\frac{\sum Z_i^2D_i}{\sum Z_iD_i^2}\,D.
\]
The expression is an involution on its domain: the denominator is unchanged
on that line because \(\sum D_i^3=0\), while the numerator changes sign after
the indicated substitution. The exact cube total is preserved. Take
\(D_0=(12,1,-9,-10)\), and take \(D\) to be a suitable permutation of \(D_0\).
With the same permutation applied to \(U_*=(1,-144-81w,w,0)\),
one has \(\sum D_i^2 U_{*i}=0\). Thus
\[
 E=D-\frac{3\sum D_i U_{*i}^2}{\sum U_{*i}^3}U_*
 \quad\text{satisfies}\quad \sum E_i^3=0 .
\]
The numerator before permutation is \(6552w^2+23328w+20748\). Choosing \(w\)
near its root \(-1.730062036858501\) makes \(E\) close to \(D\) over the reals,
and \(I_EI_D(Z)\) near \(Z\). The real interpolation therefore need not leave
the positive orthant. Choosing \(w\bmod p,q\) is independent, and a finite
search supplies the following chart choices; every denominator, original arm
cube sum modulo each prime, changed ordinary sum, and each requested
noncollision is tested exactly. Permutations are written in zero-based order.

| edge | permutation of \(D_0\) | \(w\bmod 101\) | \(w\bmod 107\) |
| --- | --- | --- | --- |
| (1,1) | (1,2,3,0) | 92 | 42 |
| (1,2) | (0,1,3,2) | 86 | 69 |
| (2,1) | (0,3,1,2) | 35 | 99 |
| (2,2) | (1,0,2,3) | 19 | 101 |

In particular the **two individual arm scores** stay in the same intended CRT
cells, although their exact integer lifts can change. The ordinary sum over the
four arm roots changes nontrivially modulo both primes. Clearing all rational
denominators by one positive integer prime to \(pq\) preserves both kinds of
assertion and the exact cubic balance. A different denominator clearance for
different edges would not in general preserve the common true anchor or the
shared true interior vertices.

## C. Verification on the singleton selector and native exact carries

The [reproducible BigInt regression](../experiments/check_support_anchored_nonzero_crt_cycle.js)
checks positivity, all 22 physical roots, both signed raw and signed cube
injectivities, 13 distinct designated CRT cells, four strict literal carry
identities, four nonzero ordinary defects modulo each prime, and the two
divisor axes with the complementary units. To realize the singleton array,
select the designated true pair in each of these 13 cells and any one true pair
in every other occupied cell. No other pair in the support can cause a conflict
with this choice of only one selected pair per cell.

Write \(A_{ij},B_{ij}\) for the two exact arm scores after the common
denominator clearance. Then the cycle's voltage is
\[
 L_{\rm cyc}=A_{11}-A_{12}-A_{21}+A_{22}
 =-(B_{11}-B_{12}-B_{21}+B_{22})\ne0 .
\]
The program verifies \(pq\mid L_{\rm cyc}\) without reducing the integer
identity, and the two alternations exactly; it reports a negative 2309-digit
voltage with \(L_{\rm cyc}/(pq)\equiv216659594408\bmod10^{12}\).
This proves nonidentity on genuine complete diagrams, including after the
two ordinary-diagonal trims. It supplies neither a positive-density
nonzero-voltage subgraph nor a contradiction for exactly flat components of
an arbitrary actual super-fifth carrier.
