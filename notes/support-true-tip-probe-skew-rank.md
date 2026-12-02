# Skew root-probe rank and a mixed-parity obstruction on a true five-root fan

These are exact constraints on [the native five-root field fan](support-native-five-root-field-flags.md), complementary to the tall Paley probe estimate. They do not assume a completed rectangle with a rear tip put in a different front role. In particular the new probe coordinates are genuine roots in the actual fan, **not** five original fixed anchors, and no all-split book at those five anchors is deleted by this alone.

Keep the same literal front \((x_1,x_2,x_3,x_4,y)\), true switched prime \(q\), and their exact \(S,L\) as in the cited note. Select actual rear triples \((z_j,v_j,w_j)\) with nonzero \(D_j=S-f(z_j)\) and distinct attached native primes \(p_j\mid D_j\). Each of the three root roles has divisor-sized literal multiplicity, so one can keep mutually private triples by paying only a divisor-sized greedy degree. A probe \(e=z_k\) taken from one such triple is an actual integer root. It is not a claim that \(e\) itself is a replacement front anchor compatible with all the same literal completions.

## 1. Linear binary rank at one skew prime

Fix a genuine native prime \(p\equiv3\bmod4\). On a subfamily of \(d\) actual tips with distinct \(f(z_j)\bmod p\), remove the at most one retained tip with \(D_j\equiv0\bmod p\). Use the same remaining \(d\) physical tips for both rows and columns, dropping the equal-index comparisons. The bit \(\beta_{ij}\in\mathbb F_2\) records sign \(-1\) of
\[
 C_{ij}=\chi_p\left(\frac{f(z_j)-f(z_i)}{S-f(z_i)}\right),
 \qquad i\ne j.
\]
Any bit matrix \(B\) that predicts these off-diagonal signs **exactly**, with arbitrary values on the fictitious diagonal, satisfies
\[
                          \operatorname{rank}_{\mathbb F_2}(B)
                             \ \ge\ (d-1)/2-1.
\]
Indeed remove the denominator by adding a matrix constant down each row, of rank at most one; call the new bit matrix \(B'\). The numerator arguments at \((i,j)\) and \((j,i)\) differ by \(-1\), and \(\chi_p(-1)=-1\), so in \(\mathbb F_2\),
\[
 B'+(B')^{\mathsf T}=J-I
\]
where \(J\) is all ones. This holds on the diagonal regardless of its arbitrary fill. The right hand side has rank \(d\) for even \(d\) and \(d-1\) for odd \(d\); rank subadditivity proves the claim. There is **no** threshold \(d^2\gg p\) and no spectral norm input. The inference depends on the two coordinate lists being the same real tips, not just different lists with comparable cardinalities. It is an exact off-diagonal rank statement, not a robust Hamming approximation guarantee. When primitive symbols are evaluated on signed rational classes rather than Legendre at p, applying the real sign character has the same antisymmetry and needs no congruence class assumption on p.

For a typical large attached prime in a positive-polynomial size fan, the distinct residue subfamily can be taken of subpower-comparable size by the usual true-score collision argument: \(\sum_i\sum_r m_i(r)^2\ll d_0^2\) over \(d_0\) distinct attached primes and \(d_0\) distinct exact tip scores of polynomial height, since unequal exact score differences attach only \(O(1)\) labels. This is a statement about the specified skew-prime subbank only where that subbank itself has enough of the same true fan's labels. It does not assert a mixed prime congruence class after an arbitrary prior extraction.

## 2. A simultaneous inter-prime real rank-one obstruction

Suppose a selected collection of at least five labels is pairwise residue-clean in all their prime rows: \(f(z_j)\) are distinct mod each \(p_i\), so \(D_j\ne0\bmod p_i\) when \(j\ne i\). For each actual tip probe \(k\), form the square sign matrix on **prime rows \(i\ne k\)** and **tip columns \(j\ne k\)**:
\[
 M^{(k)}_{ij}=\chi_{p_i}\left(\frac{D_k-D_j}{D_k}\right).
\]
The signs are nonzero, including \(M^{(k)}_{ii}=+1\). Set \(\epsilon_i=\chi_{p_i}(-1)\) and \(A_{ij}=\chi_{p_i}(D_j)\) for \(i\ne j\). Across any three distinct labels \(i,j,k\), the exact six-sign identity is
\[
 (M^{(k)}_{ij}M^{(k)}_{ji})
 (M^{(j)}_{ik}M^{(j)}_{ki})
 (M^{(i)}_{jk}M^{(i)}_{kj})
  =\epsilon_i\epsilon_j\epsilon_k
    (A_{ij}A_{ji})(A_{ik}A_{ki})(A_{jk}A_{kj}).
\]
Pair the terms in a fixed prime row, e.g.
\(M^{(k)}_{ij}M^{(j)}_{ik}=\epsilon_i A_{ij}A_{ik}\),
and then multiply over the three prime rows. In particular, if every \(M^{(k)}\) were symmetric, on any four labels multiply their four triple identities; every pair contribution squares out, and each \(\epsilon_i\) appears three times. Thus the product of the four \(\epsilon_i\)'s would have to be \(+1\) on **every** four-subset. With at least five labels this forces all \(\epsilon_i\) to be equal: compare two four-subsets sharing three other labels.

If the actual selected primes have mixed parity modulo 4, at least one of these actual tip probes has a nonsymmetric matrix \(M^{(k)}\), so it cannot be a real rank-one sign matrix: a rank-one matrix of signs with diagonal \(+1\) is an outer product \(v v^{\mathsf T}\) for signs \(v_i\). Same parity alone gives no contradiction: it merely stipulates that the undirected reciprocal sign graph on edges \(A_{ij}A_{ji}\) has constant triangle product \(\epsilon_i\), balanced when \(+1\) and antibalanced when \(-1\). This is not an inter-prime lower bound on general \(\mathbb F_2\) prediction rank; that stronger model can have rank one without real rank one of the sign matrix. It also does not prove that mixed parity occurs in every original weighted fan.

For a fixed bounded number of labels, the extra cross-row residue cleanliness is not an independent density assumption if selected from a large pool with sufficiently many labels of each parity: for distinct tips \(j,k\) the exact nonzero difference \(f(z_j)-f(z_k)\) attaches only \(O(1)\) of the distinct large prime labels \(i\). The forbidden oriented triples therefore number \(O(d_0^2)\). A random bounded-size sample with both parity populations positive proportion disregards them with probability \(1-O(1/d_0)\). This supplies the stated finite pattern, rather than a whole globally residue-distinct polynomial size subfan.

## 3. Exact physical scope of the finite test

The [regression](../experiments/support_true_tip_probe_skew_rank.js) uses the \(f(X)=X^3+X\) five-root prefix \((5,37,46,57,1)\) from the field note, with its true \(q=3109\), \(S=-50558,L=37310\), and extends to five mutually private true rear triples:
\[
 (8,47,52),\ (10,62,65),\ (43,70,67),\ (49,59,50),\ (217,305,263).
\]
Their distinct native labels are \(8513,293,2957,239,439\), respectively. The actual input is the union of the five front roots and the 15 rear roots. On this specific input the whole score and derivative residue sets are distinct at all six marks. The fixed skew-prime rank test uses \(p=239\) and omits the true tip \(49\); the mixed-parity test uses all five exact rows. These primes are not claimed to be asymptotic balanced banks. The test verifies real signs and both algebraic constraints, not an upper bound on the original eight-root count. To use these constraints for a deletion one still needs a compatible exact low-rank **prediction on these same pairs of actual tips**, or a transfer from the fixed five original anchors. No such supply is asserted.


## 4. Exact all-split old anchors coexist with a skew prime

The distinction between rear probes and the actual five original anchors is not merely formal. A second actual \(f(x)=x^3+x\) fixture has front
\[
 (x_1,x_2,x_3,x_4,y)=(73,153,3,49,146),
 \qquad (S,L)=(-80358,37310),\qquad q=661.
\]
Its two genuinely private rear triples and attached native marks are
\[
 (43,70,67;\ 5711),\qquad (500,560,370;\ 113093).
\]
Their actual \(u=-3074972\ne0\) is divisible by q and not by either p; the true native levels \(-159908,-125080858\) are nonzero, are divisible by their indicated p, and do not vanish mod q. All 11 actual roots have distinct literal score and derivative residues at these three marks. All five original-anchor ratios of each of these **two** true tips have square Legendre symbols at **both** p's. Nevertheless the ten signed rational squareclasses have exact binary rank 10, checked by factoring the real numerator and denominator and working with their signed valuations, with 29 rational prime columns plus the sign slot. Thus both primes split in the entire generated degree-\(2^{10}\) multiquadratic field, even though one is a skew prime \(5711\equiv3\bmod4\). The skew-probe rank concerns different actual root pairs, so there is no conflict. This is only a finite two-leaf non-vacuity example, not a positive proportion of an excessive source or asymptotic lower bound.
