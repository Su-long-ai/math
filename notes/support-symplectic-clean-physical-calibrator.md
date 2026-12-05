# Symplectic clean-hyperplane moments for actual scalar calibrator octets

**Improves the physical calibration regime, not the main scalar theorem.** For the [actual-octet unmasked mixing](https://github.com/Su-long-ai/math/commit/776f95364d42bc160b6d749c1d55bf85362d43cb), if the calibrator stock is itself scalar and has distinct absolute raw-score residues, the size threshold improves from \(q^4\) to \(q^{7/2}\). The saving uses the exact calibration hyperplane and removal of genuine absolute pair coincidences. The low-rank contribution really survives this removal, but a high tester moment pays it by the restricted multiplicity of low-pole tuples. None of this supplies an old nonprincipal lower. The unrestricted scalar theorem is OPEN.

## 1. The reflection-dual Fourier sheaf has full symplectic group

Take a prime \(q\), an order-\(d\) character \(\chi\) with \(d>8\) prime, and \(m\) different nonzero absolute field classes \(s_j\), with respective nonzero exponents \(a_j\bmod d\). Put
\[
     G(z)=\chi\left(\prod_{j=1}^m
            \left(\frac{z+s_j}{z-s_j}\right)^{a_j}\right),
 \qquad r=2m .
\]
Take \(q>r\), and in uniform estimates take \(q\) large relative to the fixed moment orders; \(r\) is bounded independently of \(q\). Extend \(G\) by zero at its poles and zeros. It satisfies \(G(-z)=\overline{G(z)}\). Let \(\mathcal L\) be the rank-one Kummer sheaf on \(U=\mathbb A^1-\{\pm s_j\}\). The local character is nontrivial tame at every finite deleted point and the sheaf is unramified at infinity. Thus its finite-point extension by zero is its ordinary middle extension. We use the standard [Fourier–Deligne middle-extension facts, §4(3)](https://arxiv.org/pdf/1210.0851) and [conductor and geometric stalk bounds, §14](https://numdam.org/item/10.5802/afst.1671.pdf), the Grothendieck–Ogg–Shafarevich formula and Poincaré duality. Here the stalk and local-monodromy checks can be made directly; no Sidon hypothesis on the set of poles is needed.

The normalized Fourier transform is geometrically simple (Fourier equivalence applied to the geometrically simple middle-extension perverse Kummer sheaf), with full support since its nonzero-frequency fibres are nonzero. Its lisse fibre at \(t\ne0\) is \(H_c^1(U,\mathcal L\otimes\mathcal L_{\psi(tz)})\) after a half Tate twist. The additive twist contributes Swan conductor one at infinity at \(t\ne0\), and zero at \(t=0\). There is no \(H_c^0\) or \(H_c^2\): for the latter use geometric nontriviality. The fibre dimension is \(r\) at nonzero \(t\), and the middle-extension stalk dimension is exactly \(r-1\) at zero. Thus no nonzero \(t\) is singular, and inertia at \(0\) has fixed hyperplane of codimension one.

Reflection \(z\mapsto-z\) identifies the rank-one input with its dual, and this identification is symmetric under reflecting twice. One construction uses the Kummer torsor \((z,u)\mapsto(-z,u^{-1})\), and the additive torsor with its second coordinate negated. At each \(t\ne0\), all boundary inertia invariants of the twisted rank-one sheaf vanish; ordinary and compact middle cohomology agree. The Poincaré pairing, using reflection on the second class, is therefore nondegenerate. Swapping the two degree-one classes introduces the sign \(-1\); reflection itself preserves the top trace and the rank-one identification is symmetric. Hence the form is alternating, and after the half Tate twist the arithmetic, hence geometric, monodromy lies in \(\mathrm{Sp}_r\).

We give the remaining monodromy argument explicitly. Inertia at zero fixes a hyperplane pointwise in a symplectic space and is nontrivial, so each nonidentity element is a transvection in the same direction \((V^{I_0})^\perp\). Consider all geometric conjugate directions of one such nontrivial transvection. They span \(V\) by irreducibility. Join directions when their symplectic pairing is nonzero. The different connected components give an orthogonal decomposition of \(V\) into nondegenerate spans: their total span is \(V\), and a vector in a component radical would be orthogonal to every component. The geometric group permutes these subspaces transitively. At zero inertia fixes every component, because every inertia element is a transvection in the original line. Wild inertia at infinity is pro-\(q\) and cannot have a nontrivial image in this permutation quotient (it permutes at most \(r\) spaces and \(q>r\)). Thus the putative connected transitive cover is unramified at zero and tame at infinity, with no other branch points. Riemann–Hurwitz on \(\mathbb P^1\) forbids such a cover of degree \(>1\): the single possible tame branch fibre can contribute at most degree minus one. Hence the direction graph is connected.

The Lie algebra of the subgroup generated algebraically by the conjugate transvections contains \(v^2\) for every direction \(v\) in the identification \(\mathfrak{sp}(V)\simeq\operatorname{Sym}^2 V\), by Zariski density of the powers in a one-parameter unipotent subgroup. For nonorthogonal \(v,w\), their bracket supplies a nonzero multiple of \(vw\). Start from one direction and add a connected finite spanning family along the graph. If \(\operatorname{Sym}^2 U_0\) has already been obtained and a new direction \(w\) pairs nontrivially with \(u_0\in U_0\), then for each \(u\in U_0\) one gets \(uw\) by a bracket if the pairing is nonzero, and otherwise by subtracting \(u_0w\) from \((u+u_0)w\). This proves that the Lie algebra is all of \(\mathfrak{sp}(V)\). The symplectic group is connected, so the geometric and arithmetic monodromy groups are \(\mathrm{Sp}_r\).

## 2. Clean hyperplane sums and the actual low-rank main terms

Write \(H_q=\{(z_1,\ldots,z_8):\sum z_i=0,\ z_i\ne0,\ z_i\ne\pm z_j\ (i\ne j)\}\). It has size \(q^7+O(q^6)\). We may also exclude \(O(1)\) specified field points in any given coordinate, for example extra unit poles of inactive tester factors. By purity, the trace formula and the bounded conductor, the normalized Fourier trace has even moments
\[
 q^{-1}\sum_t\left(q^{-1/2}\sum_z G(z)\psi(tz)\right)^{2j}
       =C_j(\mathrm{Sp}_r)+O_r(q^{-1/2}) \qquad(j\le4).
\]
The sign of the normalized Fourier trace is immaterial for even moments. Here \(C_j\) is the invariant dimension of \((\mathrm{Std})^{\otimes 2j}\), \(C_0=1\). In the stable range \(r\ge 2j\), this is the number \((2j-1)!!\) of symplectic pairings. For \(r=2\) the values are Catalan numbers; the small intermediate ranks follow, for example, by the even-column partition formula for the symplectic tensor invariant dimensions. For clarity the sequences through \(j=4\) are
\[
\begin{array}{c|rrrrr}
r& C_0&C_1&C_2&C_3&C_4\\ \hline
2&1&1&2&5&14\\
4&1&1&3&14&84\\
6&1&1&3&15&104\\
\ge8&1&1&3&15&105 .
\end{array}
\]
For \(j=3\) the even-column partitions contribute \(5,9,1\) dimensions at lengths \(2,4,6\); for \(j=4\) they contribute \(14,56,14,20,1\) at lengths \(2,4,4,6,8\), respectively. This specifies the table without any Gaussian heuristic.

The full hyperplane sum of \(2j\) factors \(G\), by additive orthogonality, is \(C_j q^j+O(q^{j-1/2})\), with the empty hyperplane contributing \(1\). To clean the eight-dimensional sum apply inclusion–exclusion to the signed equalities \(z_i=\pm z_j\) and to zero or other specified coordinate values. In any connected equality component the coordinates are a signed common value \(z\), or are fixed (inconsistent signs force zero). Its additive weight in the hyperplane Fourier transform is \(\psi(t\Delta z)\), and its multiplicative weight is \(G(z)^\Delta\) on units, where \(\Delta\) is the sum of the component's signs. If \(\Delta\ne0\), use the ordinary one-coordinate Weil bound \(O_r(\sqrt q)\), valid because \(0<|\Delta|\le8<d\) and \(d\) is prime. A balanced component costs \(q+O(1)\). A fixed component costs at most \(1\). Relative to the exponent \(\#\mathrm{vertices}/2\), every fixed component gives at least a half-power saving, and every component other than a singleton or an opposite pair gives at least a half-power saving. This argument also handles a common nonunit-mask list of \(O(1)\) additional field points; individual forbidden values can simply be included as coordinate-fixing events.

Only matchings of \(k\) disjoint opposite pairs contribute at order \(q^4\). Such a matching gives \(k\) independent factors \(q+O(1)\) and the full remaining \(8-2k\) hyperplane moment, hence contributes \(C_{4-k}q^4+O_r(q^{7/2})\). The matching counts are \(1,28,210,420,105\) for \(k=0,\ldots,4\). Thus on the actually cleaned complete hyperplane
\[
 \sum_{\mathbf z\in H_q}\prod_{j=1}^{8}G(z_j)
   = \left(C_4-28C_3+210C_2-420C_1+105C_0\right)q^4+O_r(q^{7/2}).
 \tag{1}
\]
The main coefficient is \(-21,7,-1,0\) at ranks \(2,4,6,\ge8\), respectively. In particular deleting opposite pairs does **not** give a square-root saving for the single-port complete mode; the true loss is not merely the usual visual diagonal. For sufficiently many active absolute classes the stable symplectic main term does cancel exactly.

## 3. Improved actual-to-actual normalization

Use the actual testing stock \(\mathcal A\) of ordered private scalar octets, size \(A_0\ge n^{5+\delta}\), with the canonical 127 distinct absolute cut residues, and any fixed nonzero quotient mode. In the conflict graph of the [physical calibration estimate](https://github.com/Su-long-ai/math/commit/776f95364d42bc160b6d749c1d55bf85362d43cb), color by shared active absolute cut values. Its maximum degree is \(O(Ln^5)\): a fixed named residue is read after five true roots and followed by the last exact binary divisor equation. A color with \(a\) testers uses pairwise disjoint active supports. Each tester is weighted by an arbitrary predetermined \(w_E\) of modulus at most one. All stock and weights are fixed before the calibrator is evaluated.

In a \(2k\)-moment of that one color, after expansion each index tuple supplies a product \(\prod_{j=1}^8 G(z_j)\) of a **single** rank-one function in the calibration coordinate, with aggregate exponents across the chosen testers and their conjugates. Unit gates on all involved tester cut points can still be enforced, by (1)'s finite-hole allowance. A tester appearing exactly once has at least one active absolute class which survives in the aggregate Kummer function. Therefore:
* if no tester appears just once, there are \(O_k(a^k)\) terms and the normalized complete \(H_q\) bound \(1\) is enough;
* if at least one singleton appears but the aggregate pole count is less than eight, there are at most three singleton testers. There are then at most \(k+1\) different tester indices. Bound each term by \(O_k(q^{-3})\), referring to (1) divided by \(|H_q|\);
* all remaining once-appearing terms have at least eight poles and cost \(O_k(q^{-7/2})\).

Consequently the complete \(2k\)-moment of the unnormalized class sum is
\[
 O_k(a^k+q^{-3}a^{k+1}+q^{-7/2}a^{2k}).
\]
Minkowski over the \(O(Ln^5)\) classes, divided by \(A_0\), gives
\[
 {\mathbb E}_{\mathbf z\in H_q}
 \left|\frac1{A_0}\sum_{E\in\mathcal A} w_E W_m(E,\mathbf z)\right|^{2k}
 \ll_k (Ln^5/A_0)^k+q^{-3}(Ln^5/A_0)^{k-1}+q^{-7/2}.
 \tag{2}
\]

Now assume the calibration corpus \(\mathcal B\) is itself made of actual scalar octets for the same signed score convention, with q-injective absolute raw labels after the standard cleaning, and cardinality \(B_0\). Its eight signed scores inject it into \(H_q\); in particular one may not substitute a nonscalar corpus or introduce a false seventh-dimensional source. For a preselected scalar corpus, absolute raw isolation costs \(O_C(n)\) primes per record on the one-sign chart (nonzero sums and differences), and can be paid by the same superlinear prime-bank averaging. Cutting a postselected stock instead requires its actual q-clean count. Restrict the **nonnegative** moment (2) to its actual rows, paying at most \(O(q^7/B_0)\) in normalization, to obtain
\[
 \frac1{B_0}\sum_{F\in\mathcal B}
 \left|\frac1{A_0}\sum_{E\in\mathcal A} w_E W_m(E,F)\right|^{2k}
 \ll_k \frac{q^7}{B_0}
   \left[(Ln^5/A_0)^k+q^{-3}(Ln^5/A_0)^{k-1}+q^{-7/2}\right]. \tag{3}
\]
There are no additional independently sampled fields or outer replacements in (3). Thus a physical scalar calibration corpus \(B_0\ge n^{7/2+\gamma}\) works at \(q\asymp n^{1+\mu}\) with \(7\mu/2<\gamma\), \(k\) sufficiently large. For polynomially few fixed weights or the quotient-mode family with sufficiently small exponent \(\alpha\), use the same union and Markov bounds as in the earlier physical estimate. No post-sign trimming, or converse from small signed sum to baseline scalar count, is claimed.

The analogous extension to a fixed number \(b\) of actual scalar calibrations can be obtained by the same restriction of a **nonnegative** complete moment on \(H_q^b\). For a centered conditional pattern in a five-prefix class, an individual singleton contributes a nonprincipal port, so the complete high-pole error is \(q^{-7b/2}\), and the low-pole error \(q^{-3b}\) occurs only at most \(a^{k+1}\) terms; the no-singleton principal term is still \(\sum_{j\le k}(p a)^j\) for pattern probability \(p\). After dividing by the required local power \((pR)^{2k}\) and restricting the actual density, choose \(b/k\) small in terms of the rich-prefix exponent, and then the color and accuracy exponents small enough relative to \((\log_q B_0-7/2)b/k\). This is a valid parameter regime, not an assertion of free conditioning on a particular old thin book.

## 4. Reproducible finite checks

The [regression](https://github.com/Su-long-ai/math/blob/96515d3f75398fa42b31de3a314c61d9000d0a6f/experiments/support-symplectic-clean-calibrator-moments.js) calculates the complete Fourier moments and the actual **absolute-residue-distinct** hyperplane sum via the eighth elementary symmetric polynomial of the signed-pair Fourier terms. In the rank-two case at \(q=3917,d=11\) the normalized cleaned sum divided by \(q^4\) is about \(-21.423\), consistent with the nonzero \(-21\) coefficient. The same script checks four genuine signed singleton ports of the private original cube record \((32,7,29,40,2,9,11,42)\), and the exact normalized second moments by Parseval. These numerical checks are not used for the monodromy or asymptotic conclusion.


## 5. Shared three physical roots: use only the five other calibrator offsets

The same symplectic computation is simpler for a genuine **odd affine offset fibre**. For a bounded integer \(b\ge2\) and an exact prescribed calibration sum \(\tau\), first sum over the complete field affine fibre \(\sum_{j=1}^b z_j=\bar\tau\). For nontrivial aggregate \(G\) of §1, additive orthogonality gives \(q^{b/2-1}\sum_t \widehat G(t)^b\psi(-\bar\tau\,t)\), with the normalized Fourier trace. If \(b\) is odd, the \(-1\) central element of \(\mathrm{Sp}_r\) excludes geometric invariants of this tensor power. If \(\bar\tau\ne0\), there is no geometrically trivial component after this additive twist even when \(b\) is even: any such component would give a nontrivial rank-one Artin–Schreier character in a tensor power of the same \(\mathrm{Sp}_r\) representation, but this connected semisimple group has no nontrivial characters. Deligne therefore gives \(O_r(q^{(b-1)/2})\) in either case, also absorbing the bounded Fourier trace at zero. This assertion for \(\tau\ne0\) concerns \(\bar\tau\ne0\) in the actual field, not just a nonzero integer \(\tau\).

Clean the field fibre exactly as in §2. Disjoint opposite-pair matchings remove two variables at a time and preserve the prescribed sum. Their residual odd dimension or nonzero field \(\bar\tau\) gives the same square-root bound; the residual empty sum is zero if \(\bar\tau\ne0\). For nonmatching terms, use the reduction by at least one half power from an unbalanced equal-pair, a larger component, or a fixed forbidden coordinate. This proves the square-root bound on the **clean** affine hyperplane for every nontrivial aggregate \(G\), even the rank-two case, when \(b\) is odd or \(\bar\tau\ne0\). For even \(b\) and zero sum the same holds in stable symplectic rank \(r\ge b\) by Wick cancellation, with actual low-rank exceptions as in (1).

In particular fix three actual calibration roots. Use the **other five** signed physical scores as offsets; their exact total is determined by the original scalar equation on the complete octet. Their clean affine field fibre has size \(q^4+O(q^3)\). Fixed offsets which are already known and unconditionally good can be folded into predetermined tester weights if desired. But if the tester and calibrator have three genuine shared anchors, their signed singleton cuts immediately collide with those shared offsets. Do **not** feed the three common roots back in as unshifted calibration offsets: the same physical roots supply anchors, not free units.

Even for the lowest nonprincipal mode, a once-appearing tester in a conflict-free class now gives \(O(q^{-2})\) on the cleaned affine five-offset fibre. Thus its complete \(2k\)-moment is \(O(a^k+q^{-2}a^{2k})\), by the same ideal-to-physical expansion in §3. For a tester stock of cardinality \(A_0\) with cut-residue conflict-degree bound \(J\), and a true calibration stock of size \(B_0\) with these fixed three actual roots, restriction of the nonnegative moment gives
\[
 \frac1{B_0}\sum_F
   \left|\frac1{A_0}\sum_E w_E\,W_m(E,F;\text{only five actual offsets})\right|^{2k}
 \ll_k \frac{q^4}{B_0}
      \big[(J/A_0)^k+q^{-2}\big].
 \tag{4}
\]
Here each calibration record is q-injective by its own remaining five signed score coordinates, and visibly occupies the same clean affine hyperplane; independence of the five physical roots is not used. The B-stock threshold for (4) is \(q^2\).

A concrete same-anchor application uses the original positive scalar stock with \(T>n^{5+\delta}\). Iteratively delete any cell at any prescribed three-root positional projection whose current physical degree is \(<n^{2+\delta/2}\), charging at most \(O(n^3 n^{2+\delta/2})=o(T)\) per projection (there are only 56). After the usual q-isolation and original cutoff, write \(\Omega_P\) for a live true scalar cell of degree \(R_P\) at a fixed three-root anchor \(P\). Use \(\Omega_P\) on **both** sides of (4). A positional cut is fixed if all five unknown positions lie on one side; then its character is only a calibrator-variable gauge because its signed exact subtotal is already read from \(P\). For any variable cut and any prescribed residue, expose **two more actual roots** to leave a \(1|2\) split of the remaining unknown positions. Read the lone value and close the last binary equation. Hence \(J\ll Ln^2\) in each cell for the variable modes. With \(A_0=B_0=R_P\) and \(q\asymp n^{1+\mu}\), \(2\mu<\delta/2\),
\[
        (q^4/R_P)\big[(Ln^2/R_P)^k+q^{-2}\big]=n^{-c+o(1)}
\]
for a sufficiently large fixed \(k\) and some \(c>0\), uniformly over those true anchor cells. The five private residues can also be chosen raw-disjoint between generic tester and calibrator completions: for a fixed tester any one extra raw overlap, or any of its 127 unit-pole coincidences with one of the five calibrator values, costs \(O(Ln^2)\) allowed calibrator completions. This is an actual same-anchor two-stock average, not an independently introduced reference of eight roots. It supports the nonprincipal modes that vary in that cell; a wholly fixed mode is merely a gauge and gets no such claim. In particular this estimate alone does not turn an old same-anchor positive count into a large signed sum.

The [shared-anchor exact regression](https://github.com/Su-long-ai/math/blob/4e5c33a5a109b9ca929440e324a49b6def31a63f/experiments/support-shared-three-affine-calibrator.js) uses the physical shared triple \((32,7,29)\), with disjoint five-root completions \((10,35,44,26,41)\) and \((12,21,1,2,8)\) and the same true signed affine sum \(-8036\). A cyclotomic histogram for the literal five-offset affine fibre is checked by independent ordered enumeration and a symmetric generating-function count. The actual comparison of the two five-tuples has all 25 reciprocal factors live at \(q=2003\): the product is 448 and its order-11 quotient value is 1407, not 1. Thus even this honest common-anchor pair is not automatically principal. Also the unary-twisted five-root sum at an anchor is an unbalanced exact Fourier coefficient, not a nonnegative even moment. With four anchors and a balanced residual four-tuple the automatic nonnegative case has *exact* remaining score zero; both original physical four-tuples then have score zero, and this sector costs at most \(E_4^2\ll Ln^4\), below a hypothetical fixed-power excess. A nonzero integer score divisible by \(q\) is not the exact zero needed for that positivity.
