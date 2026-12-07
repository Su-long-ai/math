# Fresh-prime modular rank-two fits: exact lattice saturation and divisor certificates

**Unrestricted scalar \(E_8\) open.** Extend the [fresh-prime moving one-direction test](https://github.com/Su-long-ai/math/blob/b4260ba2/checkpoints/original-fresh-prime-progression-test-on-true-octets.md) to two given width scales, allowing both modular generators and the shift to move with the complete physical octet and with the fresh prime. The even octets are exactly those of the original scalar count. The fresh sampling prime below is not a physical native divisor of a cubic lag, and no large-amplitude implication of modular fit is used.

Write \(n=|A|\), scores \(z_0,\ldots,z_7=f(x_i)\) on one true ordered octet, and \(d_j=z_j-z_0\) for \(1\le j\le7\). Take integer widths \(K\ge B\ge1\) and a fresh prime bank \(q\asymp H\), all of polynomial height in \(M\). A modular fit means
\[
                         d=s i+t j\pmod q,\qquad
      i,j\in\mathbb Z^7,\quad \|i\|_\infty\le K,\ \|j\|_\infty\le B.              \tag{1}
\]
Every fit in a translated two-generator modular GAP with nonnegative index intervals of those widths gives (1) after anchoring its actual first point. Neither the two exponents nor the modular shift are prescribed. Two modular generators with one zero or linearly dependent index vectors are allowed; we explicitly treat the rank drop.

## 1. Exact rational steps reduce to integral steps with the same two widths

Suppose the true integer vector admits \(d=\lambda i+\mu j\) over \(\mathbb Q\) with \(\|i\|_\infty\le K,\|j\|_\infty\le B\); the common denominator of \(\lambda,\mu\) may be large. Set
\[
        \Lambda=\{(I,J)\in\mathbb Z^2:\lambda I+\mu J\in\mathbb Z\}.
\]
It is a full-rank lattice, and all seven true index pairs belong to it. Scale its coordinates by \((1/K,1/B)\) and choose a Euclidean Gauss-reduced basis. For clarity: take a shortest nonzero vector \(v_1\), which is primitive as a lattice element; extend it to a basis, and add a multiple of \(v_1\) to the other generator \(v_2\) until the parallel projection is at most \(|v_1|/2\). Then \(|v_2|\ge|v_1|\) and the sine of their angle is at least \(\sqrt3/2\). The smaller norm is at least \(1/K\), since the unscaled lattice lies in \(\mathbb Z^2\). Two independent vectors cannot both have zero unscaled second coordinate, so \(|v_2|\ge1/B\). Every scaled lattice point of the original rectangle thus has integral basis coefficients of sizes \(O(K),O(B)\), by solving in the two vectors with the stated angle bound.

On unscaling, each basis vector is in \(\Lambda\), so its score under \(\lambda I+\mu J\) is an **integer**. These are two integral GAP steps on the true scores with index widths \(O(K),O(B)\). In particular no modulus power or determinant height appears in the physical widths. A basis step zero, or a true one-dimensional representation, is permitted in the existing integer receiver. By [the actual moving rank-two count](https://github.com/Su-long-ai/math/blob/c847cbc1/checkpoints/original-moving-rank-two-output-progressions.md), all such exact rational fits taken together cost
\[
                           L n^4 K^{1/3}B^5,                       \tag{2}
\]
with its separate [joint slice improvement](https://github.com/Su-long-ai/math/blob/7edc4956eb2fff24bc135f5b0a321cad14192f50/notes/support-rank-two-joint-archimedean-padics-slice-length.md) on the proper noncollinear component. This is on the original scores, with no auxiliary copy of the octet.

## 2. Completely moving modular fits: no rank-drop exception at a large K

For any fixed nontrivial true \(d\) outside the exact-lift branch, the number of fitted prime names is at most
\[
                         L\big(K^2+(KB)^3\big).                    \tag{3}
\]
For zero modular index rank in (1), all scores agree mod \(q\), so a fixed actual nonzero \(d_j\) pays its divisors. For modular rank one, choose a nonzero modular index vector \(v\) among \(i,j\). Every \(2\)-by-\(2\) minor of \([d,v]\) is zero mod \(q\). If all were zero over the integers, \(d\) would exactly be in the rational span of \(v\), already paid in (2). Otherwise one nonzero minor pays this actual \(q\), and over all possible choices of its two index entries there are \(O(K^2)\) integer expressions. There is no assumption \(q>K\): the selected vector is always nonzero as an actual vector and mod \(q\).

For modular rank two, every \(3\)-by-\(3\) minor of \([d,i,j]\) is zero mod \(q\). The two index vectors have rational rank two; if all those minors were zero exactly, §1 would apply. Otherwise at least one nonzero minor pays \(q\). Three entries from each bounded index vector give at most \(O(K^3B^3)\) possible integer expressions, and every nonzero one has \(L\) prime divisors. Hence (3). If the modular rank is lower than the rational index rank, it is still covered by the modular rank-zero/one cases; no need to exclude all divisors of unknown index minors. The true constant-score octets are trivially in (2).

Consequently, if the original physical positive stock has total mass \(T\) and each physical ordered record has weight at most one, then its mean fitted mass at \(q\asymp H\) is bounded by (2) plus
\[
                            L T\big(K^2+(KB)^3\big)/H.             \tag{4}
\]
The estimate is equally valid with a larger positive stock containing the original retained subset: the modular divisor charge uses each original record and its fixed true scores before summing, not independent root sampling.

## 3. Legitimate earlier menus and higher-dimensional relation exception

If a menu of \(J\) step pairs of polynomial-height rationals is supplied before \(q\) (possibly varying with the exact record, but not with the fitted prime), the second term in (4) improves to \(LTJ KB/H\). For each prescribed pair, outside the exact branch there is some actual \(d_j\) for which no exact equality of the allowed form is possible, since otherwise the coordinatewise exact choices already give §1. Thus each fitted \(q\) divides one of \(O(KB)\) nonzero polynomial-height numerators. Denominator exceptions contribute only \(LJ\) prime names per record. It is not legal to recover a rational representative of a modular step after \(q\) and then call it such a menu.

If only **one** step is predeclared, and the other remains modular and completely moving, the bound is instead \(LTJ(KB)^2/H\): subtract the known step times its own short index in each actual score difference. The remaining vector is a scalar multiple of the other index vector mod \(q\). The nonzero \(2\)-by-\(2\) certificate contains only two entries of each index vector. If the other vector vanishes mod \(q\) use one nonzero residual coordinate, or pay an exact one-direction fit if all residuals are literally zero. If it does not vanish mod \(q\) and all minors vanish literally, the residual is a true rational multiple of that other vector and §1 applies. Denominator primes are as above.

As an alternative to the brute minor count, project to any specified \(t\ge3\) entries of \(d\). Let the dimension of the real space spanned by true integer relations \(a\cdot d=0\) with \(\|a\|_\infty\le U\) in those entries be at most \(u\le t-3\). If
\[
                            U^{t-u-2}>C_t K B,
\]
any rank-two modular fit (1) supplies one nonzero real integer \(a\cdot d\) divisible by \(q\), with \(\|a\|_\infty\le U\). Indeed map \(v\in\{0,\ldots,U\}^t\) to the pair of **exact integers** \((v\cdot i,v\cdot j)\). There are \(O_t(KBU^2)\) outputs. If every same-output difference were in the true relation span, each fibre would have size at most \((U+1)^u\), by injective projection onto \(u\) independent coordinate functionals. Thus some difference is not a true relation but annihilates both supplied modular index vectors, and pays \(q\). This proves the alternative at most \(L(2U+1)^t\) names, with no modular step enumeration and no claim of short relations on all real records. For \(t=6,u=0\) the resulting error is \(LT(KB)^{3/2}/H\), up to subpower constants, on the genuine low-short-relation class. Additional exact small relations outside this class still need a real coefficient menu/receiver; the [early score hyperplane result](https://github.com/Su-long-ai/math/blob/0cd131e9d2684b7912d7f101373b004effdaae62/notes/support-original-early-score-hyperplane-thue-price.md) is such a receiver only at its stated early-information scope.

[Exact fresh-prime and saturation regression](../experiments/check_fresh_prime_rank_two_gap_saturation.js): 20 genuine disjoint cubic octets, 700 congruence lattices and 9,086 exact lattice-point basis lifts, 63,195 modular nonzero certificates including rank drops, and 20 deliberately exact rational two-direction lifts on the same true scores.
