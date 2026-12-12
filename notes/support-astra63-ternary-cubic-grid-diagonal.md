# A diagonal-size eighth moment for the genuine ternary cubic coefficient grid

**Proved for a different, full coefficient moment; the scalar theorem is OPEN.** Fix an integral cubic \(f\) and let \(X\subset[-H,H]^3\cap\mathbb Z^3\), \(H\ge2\), \(n=|X|\). Put
\[
 B=H^3,\quad \ell_x(\mathbf Z)=x\cdot\mathbf Z,\quad
 \mathcal P_x=a\ell_x^3+b Z_1\ell_x^2+cZ_1^2\ell_x+dZ_1^3
\]
and write \(c_x\in\mathbb Z^{10}\) for the coefficients of this true ternary cubic. With \(L=H^{o(1)}\) we have
\[
  \int_{\mathbb T^{10}}\left|\sum_{x\in X} e(c_x\cdot\theta)\right|^8
                 \ll_f L n^2 B^2 .                                  \tag{1}
\]
In particular this is \(L n^4\) on a dense true raw coordinate cube. This is unweighted: sparse and very nonrectangular inputs are allowed, but (1) is not a weighted \(\Lambda_8\) assertion. In contrast to the [binary cubic coefficient lemma](support-astra63-binary-cubic-grid-factor-sieve.md), we use only one actual difference at the eighth-moment step; a second true direction occurs inside a projected sixth moment. There is no signed phase replacement.

## 1. The true two-level factor census

For any fixed nonzero coefficient difference \(\Lambda\), if \(\mathcal P_y-\mathcal P_x=\Lambda\), then \(\ell_{y-x}\) divides \(\Lambda\) over \(\mathbb Z[\mathbf Z]\). The original degree is three: each integral linear divisor is a signed content divisor times one of at most three primitive rational factors by Gauss's lemma. Their number is \(L\) when coefficients have polynomial height. With a fixed nonzero \(h=y-x\), the equation for \(\ell_x\) over \(\mathbb Q(\mathbf Z)\) is quadratic with leading coefficient \(3a\ell_h\), so at most two possibilities. At a zero difference the map has at most three in each fibre, by the original cubic equation over the same field.

These facts also apply after quotienting by any one or two of the true directions. For one primitive integer \(h\), restrict forms to \(\ell_h=0\) and project \(x\) to \(\pi_h(x)\in\mathbb Z^3/\mathbb Z h\). One can use a unimodular completion of \(h\) of polynomial height: choose an integer linear form \(l\) with \(l(h)=1\) by successive Bézout identities, and a basis of its rank-two kernel lattice with size polynomial in its covolume \(\|l\|\) (the first minimum is at least one). In the resulting quotient coordinates all coefficients are of polynomial height; the fixed \(Z_1\) becomes an integer linear form, which does not change the arguments above. For two actual independent directions \(h,k\), restriction to \(\ell_h=\ell_k=0\) is equivalent to evaluation at an actual primitive normal \(\omega\) to their real plane \(E\); this gives the integer cubic \(a z^3+b\omega_1z^2+c\omega_1^2z+d\omega_1^3\) in the true integer \(z=x\cdot\omega\).

This supplies the following fourth-moment fact in each system, including the quotients:
\[
               T_4(\mathcal S;w)\ll_f L\Big(\sum w_i^2\Big)^2.       \tag{2}
\]
Indeed for a nonzero target the difference has \(L\) pairs and weighted Cauchy applies; each zero-score fibre has at most three, so the zero difference weight is at most \(3\sum w_i^2\). At a quotient the weights are actual projection multiplicities, not new independent roots.

Use primitive directions and normals up to sign. Set
\[
 m_h=O(1+H/|h|),\qquad m_E=\frac{C H^2}{|\omega|}
\]
as upper bounds for the number of actual roots on one translate of the line or plane. We use the plane bound only when \(E\) contains two independent actual difference vectors of lengths \(O(H)\). It follows from counting the lattice \(E\cap\mathbb Z^3\) in a ball of radius \(O(H)\) with its two successive minima at most \(O(H)\); its covolume is exactly \(|\omega|\) and comparable to their product. It is enough throughout to take the direction bank to be all primitive \(h\) of height \(O(H)\).

Write \(T_j^{(h)}\) for the moment after the first restriction, with the **actual multiplicities** as weights. By writing the sixth moment as fourth times second, the true zero difference costs \(O_f(Ln^3m_h^3)\), by (2) and \(\sum w_i^2\le n m_h\). For any nonzero target the contributing weighted pairs cost at most \(L m_h^2\), and their nonzero projected difference is an actual second direction. It gives a plane \(E\) containing \(h\) and another true short difference. The original four true labels then obey the scalar projection equation on \(E^\perp\); (2) pays \(L n^2 m_E^2\). Thus
\[
 T_6^{(h)}\ll_f L\left(n^3m_h^3+n^2m_h^2\sum_{E\ni h}m_E^2\right). \tag{3}
\]
All planes in (3) are witnessed by the original true roots. This does not presume the existence of a second direction for an arbitrary coefficient difference without a projected pair witness.

For the full coefficient sixth moment, the same one-difference expansion and the fourth bound after projection give \(T_6\ll_f L(n^3+n^2\sum_h m_h^2)\ll_f L n^2 B\). For the original eighth moment in this coefficient model, expand sixth times second. Its actual zero difference costs at most \(3n T_6\); every contributing nonzero target of six labels has an actual first direction and the original pair cost is at most \(L\). Consequently
\[
                   T_8\ll_f L\left(n^3B+\sum_h T_6^{(h)}\right).   \tag{4}
\]
No second van der Corput diagonal term is introduced.

## 2. Actual plane-line inventory

It is immediate by dyadic shells that \(\sum_{|h|\ll H}m_h^3\ll L B\). The quantitative geometric step is
\[
                       \sum_{h,E\ni h}m_h^2 m_E^2\ll L H^6.        \tag{5}
\]
For a fixed witnessed plane, below its second lattice minimum the primitive vectors lie in one line, contributing at most \(O((H/\lambda_1(E))^2)\); at every larger dyadic scale \(R\), their number is \(O(R^2/|\omega|)\). Hence
\[
         \sum_{h\subset E} m_h^2 \ll L H^2/|\omega|+(H/\lambda_1(E))^2 .
\]
Multiplying the first term by \(m_E^2\) and summing primitive normals \(|\omega|\ll H^2\) wins \(L H^6\), since the weight is \(|\omega|^{-3}\) in three dimensions.

For the short-axis term choose a specific primitive shortest \(h_0\) on each actual plane. After division by \(H^6\), its cost is bounded by
\[
 \sum_{0<|h_0|\ll H}\frac{1}{|h_0|^2}
        \sum_{\substack{\omega\cdot h_0=0\\0<|\omega|\ll H^2}}
                       \frac1{|\omega|^2} .                         \tag{6}
\]
Here and in the suffix below one may overcount primitive signs. The inner sum is \(O(L/|h_0|+\mu_1(h_0)^{-2})\), using the two-dimensional lattice \(h_0^\perp\cap\mathbb Z^3\) of covolume \(|h_0|\) and shortest nonzero vector length \(\mu_1(h_0)\). The first part costs \(L\) by a three-dimensional shell sum. For the remaining term group \(h_0\) by one chosen primitive shortest vector \(\omega_0\) in this perpendicular lattice. Minkowski gives \(|\omega_0|^2\ll |h_0|\). Conversely the larger lattice minimum of \(\omega_0^\perp\cap\mathbb Z^3\) is \(O(|\omega_0|)\), because its determinant is \(|\omega_0|\) and its smaller minimum is at least one. Thus in shells \(R\asymp |h_0|\gtrsim|\omega_0|^2\) the number of such \(h_0\) is \(O(R^2/|\omega_0|)\), allowing an absolute adjustment for bounded \(|\omega_0|\). It follows that the weight \(\sum |h_0|^{-2}\) per \(\omega_0\) is at most \(L/|\omega_0|\). Multiplying by \(|\omega_0|^{-2}\) and summing primitive \(\omega_0\) again uses the three-dimensional harmonic shell sum. This proves (5).

Substitute these bounds into (3)–(4), using \(n\lesssim B\), to prove (1). In particular the diagonal exponent is not obtained by projecting all three coordinates separately and assuming the other six actual binary constraints. It is a count of genuine factorizable targets in the supplied coefficient problem.

## 3. A scalar example and the missing interface

For genuine roots \(x=u+Dv+D^4w\), \((u,v,w)\in X\), \(D>2H\), the projection is injective. Evaluating \(\mathcal P_{(u,v,w)}(1,D,D^4)\) gives exactly \(f(x)\), not a trace asserted to have the same moment. Each monomial \(S^{3-i-j}T^i R^j\) has a distinct base-\(D\) place \(i+4j\) since \(i+j\le3\). For an actual prescribed integer scalar defect, each introduced coefficient except the highest has at most \(O_f(1+H^3/D)\) choices by successive residues; the highest is determined. Thus for this centered raw three-digit grid, the scalar upper is
\[
                        T_8(A)\ll_f L n^2 B^2(1+H^3/D)^9 .
\]
In particular a sufficiently separated grid \(D\gtrsim H^3\) has the diagonal-size bound at polynomial height. This does **not** give the corresponding bound for arbitrary raw height, typical pitch, or original sparse roots with no such supplied address; the true missing interface is exactly that implication or some other way of disposing of the scalar carry book.

The [finite GitHub regression](../experiments/check_astra63_ternary_cubic_grid_diagonal.py) enumerates actual raw coefficient moments, valid primitive planes and both exact projection fibres, including nonpure cubics. This is a check of the mathematical bookkeeping, not an asymptotic numerical acceptance test.


## 4. A shorter plane census that also covers every fixed dimension \(r\ge3\)

Let \(X\subset[-H,H]^r\cap\mathbb Z^r\), \(B=H^r\), and use the full homogeneous coefficient vector of \(\mathcal P_x\) in \(r\) indeterminates. Then
\[
 \int_{\mathbb T^{\binom{r+2}{3}}}
          \left|\sum_{x\in X} e(c_x\cdot\theta)\right|^8
            \ll_{f,r,\epsilon} H^\epsilon n^2 B^2 .                \tag{7}
\]
Here each projected system can be kept integral at polynomial height by eliminating one or two variables with a nonzero pivot minor, then multiplying the restricted forms by the cube of that minor. The induced integer linear maps have precisely the original line or plane as raw kernel. In the last quotient we apply (2) over its rational function field; when \(r>3\) it need not be a scalar one-variable polynomial. The factor-count proof of (2)–(4) is unchanged. Also \(\sum_h m_h^3\ll_{r,\epsilon}H^\epsilon B\) since \(r\ge3\); no additional primitive-line saving is required beyond the ordinary shell count.

For a direct proof of (5) in this setting, use both minima \(d\le e\) of the rank-two plane lattice in the induced **sup norm**. These minima are at most \(O(H)\) because the plane is witnessed by actual short directions. Choose a shortest primitive \(h_0\) and a second independent vector \(k\) at the second minimum. In a coordinate \(i\) of \(h_0\) of maximum modulus, reduce \(k\) by an integer multiple of \(h_0\) so that \(|k_i|\le d/2\); all the other coordinates then have magnitude \(O(e)\). The two resulting vectors still determine the same plane. For each fixed dyadic \(d,e\) there are therefore \(O_r(d^{r+1}e^{r-1})\) planes: \(O_r(d^r)\) choices for \(h_0\), then \(O_r(d e^{r-1})\) reduced \(k\). No count of arbitrary lattice bases or probabilities of good primes is needed.

On that plane \(m_E\ll H^2/(de)\), and the primitive line inventory is
\[
             \sum_{h\subset E} m_h^2\ll L H^2/(de)+O(H^2/d^2).
\]
Indeed the rank-two lattice count above the second minimum is \(O(R^2/(de))\) in the intrinsic plane body, and below it there is just its shortest primitive line. Rank-two counting in this norm is equivalent, with absolute constants by a planar John ellipse, to the Euclidean two-minima count. This justifies the estimates independent of the orientation of the plane inside the ambient cube. The two dyadic contributions of the plane and its primitive sublines are at most
\[
              L H^6 d^{r-2} e^{r-4} \quad\text{and}\quad
                   H^6 d^{r-3} e^{r-3}.
\]
For \(r=3\) the first uses \(d/e\le1\); for \(r\ge4\) use \(d,e\ll H\) in its nonnegative exponents. Both are bounded by \(L H^{2r}\), and dyadic summation gives the desired higher-dimensional (5). This replaces the perpendicular short-axis count in §2, which remains an independent check in three dimensions.

Only the first-difference factor and the bound on the number (at most the degree less one) of roots of its quotient equation were needed for (7). Thus the same statement holds for the full homogeneous coefficient family of any fixed degree at least two, with the dimension of its coefficient torus adjusted to that degree. Its relation to a one-frequency physical moment still requires genuine extra integer readings.
