# Strict Sidon genuine endpoints with no short PTE differences

These are **integer counterexamples to fixed short arities**, not to the open supplier in the [parent checkpoint](../checkpoints/original-all-sublog-rank-and-fixed-near-unit-width.md#3-a-separate-consequence-on-arbitrary-low-folds-and-the-gap), where the arity can depend on the polynomial-height exponent. They do not provide a near-sixth cubic score example or refute a scalar moment bound.

Let \(H\) be a genuine integer raw set. An arity-\(l\) Prouhet–Tarry–Escott difference means \(\sum_i(x_i^3-y_i^3)\) for two true ordered \(l\)-tuples in \(H\) with equal first and equal second moments, with repetitions permitted. The constructions below force the tuples to be permutations for certain arities.

## 1. At strict critical height, arity three always gives zero on this family

For any prime \(p>5\), take \(i=1,\ldots,\lfloor p/4\rfloor\), let \(r_i\) be the least nonnegative residue of \(i^2\bmod p\), and put \(x_i=4pi+r_i\). The cardinality is \(\asymp p\) and the height \(\asymp p^2\). It is strict Sidon: true first-moment equality of two two-tuples yields equality of the index sums and separately of the sums of \(r_i\) (no base-\(4p\) carry); modulo \(p\) this fixes the first two index power sums, hence their elementary symmetric functions and unordered pair.

Now consider equal true first and second moments of two three-tuples of \(x_i\). With \(P_j\) the \(j\)-th power sum of their respective indices, and \(e_j\) their elementary symmetric functions in \(\mathbf F_p\), the first equality fixes \(P_1\) and \(P_2\) modulo \(p\), by the same no-carry argument. The second equality modulo \(p\) fixes \(P_4\). Newton's identities give
\[
    P_3=e_1P_2-e_2P_1+3e_3,\qquad
    P_4=e_1P_3-e_2P_2+e_3P_1.
\]
Thus \(P_4\), with \(e_1,e_2\) already fixed, determines \(4e_1e_3\). Since \(0<\sum i< p\) on each true tuple, \(e_1\ne0\) modulo \(p\). All \(e_j\) agree and the multisets of indices agree over the field, hence as actual integers in \([1,p/4]\). The arity-three difference set is exactly \(\{0\}\), as are the smaller arities by padding with the same actual root.

## 2. At height cubic in cardinality, even arity five can be zero

Take \(i=1,\ldots,\lfloor p/6\rfloor\), let \(r_i=i^3\bmod p\) in \([0,p)\), and put \(x_i=B i+r_i\) with \(B=20p^2\). True first-moment equality at arity at most five fixes \(\sum i\) and \(\sum r_i\) separately. From the expansion
\[
                       x_i^2=B^2i^2+2B i r_i+r_i^2
\]
the true second-moment equality first fixes \(\sum r_i^2\) by reducing modulo \(B\) (signed difference smaller than \(B\)). Dividing by \(B\) then fixes \(\sum i r_i\) and \(\sum i^2\) separately for the same reason. In particular the set is strict Sidon, already from \(P_1,P_3\) on two-tuples and the formula \(P_3=P_1^3-3P_1e_2\), with \(P_1\ne0\) modulo \(p\).

For the five-tuples the same exact digit equations give \(P_1,P_2,P_3,P_4,P_6\) modulo \(p\). Newton first fixes \(e_1,\ldots,e_4\). Since \(e_6=0\) and \(P_5=e_1P_4-e_2P_3+e_3P_2-e_4P_1+5e_5\), the coefficient of \(e_5\) in \(P_6\) is \(6e_1\ne0\), the other terms fixed. This determines the whole true multiset as before. Hence every bounded difference up to arity five is zero on this family. The height is \(\asymp p^3\).

Neither construction gives bounded difference counts for every fixed arity at its stated height. In particular the moment of order four at the critical-height family and orders above five in the second family are not covered by these arguments.

## 3. Scope relative to existent methods, and finite checks

[Croot, Mao, and Yip, arXiv:2609.05061](https://arxiv.org/abs/2609.05061), Theorems 1.1–1.2, give affirmative Wright-type PTE suppliers under explicit raw small-difference-set or density hypotheses. Their hypotheses do not follow from the polynomial-height condition or from strict Sidon structure; the fixed-arity examples here concern the opposite raw regime. No counterexample to their results is claimed.

The [finite fixture](../experiments/astra63_strict_sidon_short_pte_endpoints.py) passed [GitHub Actions #49004151045 / job #150727636726](https://github.com/Su-long-ai/math/actions/runs/49004151045/job/150727636726) at `4e3f9d6cddae8e6eb844803cd5d70fcc8ad73cff`. It exhaustively checked the proven arity-three range through 32 roots and the proven arity-five range through 16 roots, including every true equality of first and second moments and the ordinary strict Sidon condition. Further searches at arity four through 99 roots and arity six through 35 roots found no nonzero differences; these larger orders remain **finite observations only**.


## 4. An infinite critical-height strict-Sidon family with a proper order-four defect

The absence of order-three defects is not inherited by order four, even within the same quadratic-digit mechanism. There are infinitely many strict-Sidon alphabets \(H_p\), \(|H_p|\asymp p\), \(\max H_p\asymp p^2\), having \(D_3(H_p)=\{0\}\) but a nonzero exact order-four defect on **eight distinct actual roots**.

### 4.1 A fixed large signed seed, then a genuine quadratic change of coordinates

Find arbitrarily large integers \(L,m>0\) with \(L^2+17=338m^2\). For example, start from \(1+3\sqrt2\) of norm \(-17\) and multiply successively by \(3+2\sqrt2\). After five steps the coefficients are \(L_0=17631\), \(x_0=12467=13\cdot959\). The unit matrix is invertible modulo \(13\), so passing to its finite period preserves \(13\mid x\) along an infinite increasing subsequence; take \(m=x/13\).

Use the two centered integer quartets
\[
 U=(24m,10m,-10m,-24m),\qquad V=(L+5,L-5,-L+3,-L-3).
\]
For sufficiently large \(m\) their eight entries are all distinct. Both sums vanish; their square sums are \(4\cdot338m^2\), since \(L^2+17=338m^2\). Define \(\Delta_j=\sum_{z\in U}z^j-\sum_{z\in V}z^j\). Direct expansion gives
\[
 \Delta_3=-96L,\qquad
 \Delta_4=8(28322m^4-11492m^2+546)>0.
\]
Set \(B=-\Delta_4/(2\Delta_3)=A/D\) in lowest terms with \(A,D>0\).
Then \(B\asymp m^3\), so \(B>4(\max_{U\cup V}|z|)^2\) if \(m\) is sufficiently large. Fix any such seed, and put \(X(z)=Dz^2+Az\). The true first and second sums of \(X\) agree on these two quartets:
\[
 \Delta_1(X)=D(\Delta_2+B\Delta_1)=0,\quad
 \Delta_2(X)=D^2(\Delta_4+2B\Delta_3+B^2\Delta_2)=0.
\]
The cube difference is
\(D^3(\Delta_6+3B\Delta_5-5B^3\Delta_3)\ne0\) for large \(m\): the last term has magnitude \(\asymp m^{10}\), and the other two have magnitude \(O(m^8)\). In particular this is an exact physical seed, even though some centered coordinates before translation are signed.

### 4.2 Put the fixed seed into every alphabet in a prime progression

Write \(\tau=24m+1\) so \(i=\tau+z>0\) for the eight selected indices. The linear coefficient in \((i-\tau)^2+B(i-\tau)\) is \(b=B-2\tau\). Write the negative rational number \(-3b/2=c/d\) in lowest terms with \(d\ge1\). If \(d>1\), choose the prime residue \(p\equiv c\bmod d\); this is reduced and makes the residue of \(-3b/2\) equal to \((c+(d-1)p)/d\) for large \(p\). If \(d=1\), the residue is \(p+c\) for large \(p\) without any condition. In either case it exceeds \(3p/8\) for large \(p\).

Choose a positive reduced residue \(r_0\bmod A\) compatible with the condition just specified modulo \(d\), and take large primes in the joint reduced residue class modulo \({\rm lcm}(A,d)\), using Dirichlet. Put
\[
  \lambda=D(1-4r_0/A),\qquad
  r_i=\overline{\lambda((i-\tau)^2+B(i-\tau))}\bmod p
       \quad(0\le r_i<p),\qquad
  H_p=\{4pi+r_i:1\le i\le\lfloor p/8\rfloor\}.
\]
Omit the finite primes dividing a rational denominator or the nonzero numerator of \(\lambda\); \(\lambda\ne0\) since \(A>4\) and \(r_0\) is reduced. All eight selected indices are in the range for large \(p\). Let \(t=1+4(p-r_0)/A\in\mathbb Z\). For \(i=\tau+z\) in the selected set,
\[
  4p\tau+tX(z)-4pi
       =\frac{4}{B}\,p z^2+\lambda(z^2+Bz).
\]
The right side is the integer remainder in \([0,p)\) for sufficiently large \(p\), since its coefficient \(4z^2/B\) lies strictly between zero and one. It reduces to the prescribed quadratic expression modulo \(p\). Thus the eight actual roots are exactly \(4p\tau+tX(z)\). Affine translation and common positive scaling preserve equal first and second moments and multiply the nonzero cubic defect by \(t^3\). They are distinct because the digit map is strictly increasing in the eight distinct indices.

Finally, any equal first moment of two- or three-tuples in \(H_p\) fixes the index sum and residue sum separately, since three canonical digits sum to less than \(4p\). Reducing modulo \(p\) fixes the index \(P_2\). This gives strict Sidon for pairs. Equal second raw moments of triples further give \(P_4+2bP_3\) modulo \(p\), by reducing the squares of the quadratic digits and dropping the terms of degree at most two. Newton shows that its coefficient of the missing \(e_3\) is \(4e_1+6b\). The actual index sum \(3\le e_1\le3p/8\) cannot be the chosen residue of \(-3b/2\). Thus the index triples are identical multisets, proving \(D_3=\{0\}\).

The elementary family proves a strict **three-versus-four** boundary only. It does not prove an order-four supplier for arbitrary critical-height Sidon sets. Separately, the direct tuned small-prime search found a concrete disjoint witness at \(p=101\): \((7051,23241,32522,46554)\) and \((4674,25634,37225,41835)\), on the digit alphabet with pitch \(23p\), quadratic digit \(i^2+49i+27\) and \(1\le i\le25\). The higher power-sum difference is \(6450028822656\), with the lower two equal. The finite existence of this witness was checked on [GitHub Actions #49007785746 / job #150739358019](https://github.com/Su-long-ai/math/actions/runs/49007785746/job/150739358019). These are genuine integer endpoints, not modular aliases or near-sixth moment examples.

The Pell and digit identities of the infinite construction were also independently exercised on [GitHub Actions #49008255998 / job #150740894590](https://github.com/Su-long-ai/math/actions/runs/49008255998/job/150740894590), with \(m=959\), \(L=17631\), and the actual 64-bit-range prime \(p=782783100632563319\) from the reduced progression. The job checks the eight exact roots and the Newton residue gate, not a brute-force enumeration of that alphabet.
