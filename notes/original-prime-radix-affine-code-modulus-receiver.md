# A cubic-modulus receiver for wide prime-radix affine digit codes

**Proved conditional arithmetic receiver; the unrestricted scalar eighth moment remains OPEN.** An efficiently sized affine subspace in the prime digit alphabet is enough: dependent digits need not be fixed, nor be affine as unreduced integers. The result supplies a cheap single cube modulus even when all active digits lie in high physical positions. It does not show that the [true near-unit digit graph](original-dyadic-address-tree-near-unit-receiver.md#4-a-prime-radix-version-that-tolerates-actual-carries-but-gives-only-a-graph) has an affine model.

Let \(L=\log n\), \(q\asymp L^A\) be prime, and \(R=O(L/\log q)\). Take the physical reading \(\pi(z)=\sum_{i=0}^{R-1}z_iq^i\). Let \(V\le\mathbb F_q^R\) have dimension \(m\), and let
\[
 P=\{\pi(z):z\in[-2q,2q]^R\cap\mathbb Z^R,\ z\bmod q\in V\}
\]
count distinct integer readings. For fixed \(\epsilon>0\) set \(k=\lceil m/3+\epsilon L/\log q\rceil\). If \(A\) is sufficiently large, some \(d=(1+o(1))q^k\) has
\[
                         |P\cap d^3\mathbb Z|
                             \le\exp(O_\epsilon(k\log(2k))).
\]
Constants may depend on the fixed upper coefficient in \(R=O(L/\log q)\). In particular \(q^m\le n^{2+o(1)}\) gives \(d\le n^{2/3+\epsilon+o(1)}\) and at most \(n^{O_\epsilon(1/A)}\) readings.

## 1. Full code rank with a small-coefficient modulus polynomial

Regard \(V\) as polynomials in a formal \(X\) of degree \(<R\). Put \(j=\lceil m/3\rceil<k\). Dimension zero is immediate from \(|P|\le O(1)^R\). We find
\[
                 g(X)=X^k+\sum_{i<j}c_iX^i,\qquad 0\le c_i\ll_\epsilon k,
\]
such that reduction mod \(g^3\) is injective on \(V\) over \(\mathbb F_q\).

Echelon-reduce a basis to distinct leading degrees \(a_1<\ldots<a_m\). Use \(j\) symbolic evaluation points \(\alpha_i\) and derivatives \(0,\ldots,m_i-1\) at point \(i\), where \(1\le m_i\le3\), \(\sum m_i=m\). The square determinant's lexicographically largest \(\alpha\)-multidegree assigns the largest \(m_1\) leading degrees to the first root, the next \(m_2\) to the second, etc. These subsets are unique; the derivative orders subtract only fixed integers in each block. Lower monomials of a column cannot raise the multidegree. The coefficient is, up to a sign and leading coefficients, the product of the corresponding falling-factorial Vandermonde determinants, nonzero modulo \(q\) since \(q>R\). Multiply by the distinct-root Vandermonde in the \(\alpha_i\); its total degree remains \(O(mR+j^2)<q\). Schwartz--Zippel gives distinct roots over \(\mathbb F_q\) with full confluent-evaluation rank. For \(G(X)=\prod_i(X-\alpha_i)\), the witness \(g=X^k-(X^k\bmod G)\) has the required rank: a multiple of its cube vanishes to all tested orders at each root. This witness only claims full rank, not small coefficients.

Now keep the \(c_i\) formal. Reduction by \(g^3\) lowers the degree of each replaced monomial by at least \(k-j+1\), since its nonleading terms have degree at most \(2k+j-1\). The reduction depth at degrees \(<R\) is \(O_\epsilon(1)\), giving remainder entries of degree \(O_\epsilon(1)\) in the \(c_i\)'s. A full-rank minor is a nonzero polynomial mod \(q\) by the witness. Its degree is \(O_\epsilon(k)\), so Schwartz--Zippel on the grid \([0,C_\epsilon k]_{\mathbb Z}\), with \(C_\epsilon\) sufficiently large and \(q>C_\epsilon k\), gives actual small nonnegative integer coefficients.

## 2. Integer evaluation and bounded carries

Use \(d=g(q)\); the leading term dominates since \(k-j\gg_\epsilon L/\log q\). For \(t=T(q)\) with \(T(X)=\sum_i z_iX^i\) as above, divide the integer polynomial by the monic \(g^3\), with remainder \(U\) of degree \(<3k\). The bounded reduction depth and polynomial \(\ell^1\)-size of \(g^3\) bound \(|U_i|\le qk^{O_\epsilon(1)}\).

If \(d^3\mid T(q)\), then \(U(q)=b d^3\), where \(|b|\le k^{O_\epsilon(1)}\). The integer polynomial \(S=U-bg^3\) vanishes at the actual integer \(q\); its coefficients are bounded by \(qk^{O_\epsilon(1)}\). Start its base-\(q\) carry sequence at zero. At each digit, divide coefficient plus incoming carry by \(q\); exact divisibility follows inductively from \(S(q)=0\). Every carry has magnitude \(k^{O_\epsilon(1)}\). Fixing \(b\) and the carry sequence fixes \(U\bmod q\), and there are at most \(\exp(O_\epsilon(k\log(2k)))\) choices. By §1 this fixes the digit vector mod \(q\) inside \(V\); each digit has \(O(1)\) permitted representatives. Counting distinct readings only improves the bound. No step interprets integer divisibility of \(T(q)\) as polynomial divisibility of \(T(X)\).

## 3. Consequence for actual pair palettes

Suppose \(M\le n^{O(1)}\) and a true pair score set \(B\subset2f(X)\), \(|B|\ge n^{2-o(1)}\), has every genuine base-\(q\) digit vector in one affine subspace of dimension \(m\) with \(q^m\le n^{2+o(1)}\). Integer translation before extracting digits is harmless. Choose one genuine ordered pair per distinct score, then fix its second root on a largest section, retaining \(n^{1-o(1)}\) distinct first roots. Subtract one true address. Their address differences are in the box above and the full lattice \(\Gamma=\{z:z\bmod q\in V\}\); their physical score differences are unchanged.

Apply the [one-modulus Hermite occupancy theorem](https://github.com/Su-long-ai/math/blob/main/checkpoints/original-cubic-occupancy-hermite-physical-kernel.md) with the \(d\) above. Its ambient rank is \(R=O(L/\log L)\), not necessarily \(m\); the entropy loss is \(n^{o(1)}\). Since \(M\ge(n-1)/2\), \(d\le M\) for small fixed \(\epsilon\). First taking \(\epsilon\) small and then \(A\) large bounds the retained roots by \(n^{2/3+\epsilon+O_\epsilon(1/A)+o(1)}\), a contradiction. A genuine large affine code at the required radix remains an input, not a conclusion of the digit-graph theorem.

The [finite regression](../experiments/original-prime-radix-affine-code-modulus-receiver.py) tests a non-coordinate code with nontrivial reductions above degree \(3k\), and exact signed carry reconstruction at the physical base. No asymptotic conclusion is inferred from the fixture.
