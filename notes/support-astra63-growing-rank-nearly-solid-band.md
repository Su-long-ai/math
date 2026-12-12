# Slow growing rank and a nonconstant solid-band fifth-scale bound

**Proved extension of the fixed-rank occupancy and fixed-fraction high band. The unrestricted scalar eighth moment is not proved.** All readings, roots and convolutions below are physical. As \(M\to\infty\), write \(L_0=\log\log M\). The [fixed-rank proof](https://github.com/Su-long-ai/math/blob/fbc55d1844ebd407a1808a5ff4a0fb121d6ac577/checkpoints/original-sharp-cubic-occupancy-every-fixed-rank.md) remains valid with a **growing rank \(r=o(L_0)\)** and main loss \(M^{o(1)}\). As a consequence, suppose on a real symmetric band \(\Omega\) of measure \(\mu\) one has
\[
 |F(\theta)|\ge n/L\quad(\theta\in\Omega),\qquad
 \mu n^8\ge T_8(A)/L,\qquad
 \log L=o(L_0^{1/4}).
\]
Then \(T_8(A)\le M^{o(1)}n^5\). The amplitude and mass fractions may therefore genuinely tend to zero (e.g. \(L=\exp((\log\log M)^{1/5})\)); this is not a replacement for arbitrary subpower fractions, still less for middle power amplitudes.

## 1. Uniform raw short relation at a slowly changing coefficient exponent

Fix a small absolute \(c\in(0,1/2)\). Take \(\eta=C_c/L_0\) and use at most \(s\le(\log M)^c\) distinct true roots. Explicitly the fixed proof gives column-basis and pairing-dual constants \(\exp(O(s))\): the Gram--Schmidt lengths weaken by at most \((2/\sqrt3)^s\) and the size-reduced triangular inverse has entries bounded by \((3/2)^s\) up to a polynomial factor. Every \(d_i\) is at least \(\exp(-O(s))\), and \(\det\Lambda\le s^{3/2}M^3\). If all short vectors of length at most \(M^\eta\) kill the cubic, the argument leaves at most \(4/\eta\) dual labels: if there are \(J\), then \(\det\Lambda\ge M^{\eta J}\exp(-O(s^2))\), and \(s^2=o(\log M)\). Those labels differ from true real quadratic evaluations in sup norm at most \(M^{-\eta/2}\), because \(\exp(O(s))\ll M^{\eta/2}\).

For the greedy integer determinant, let \(j\) denote the total powers of the labels in a monomial. There are at most \(3\binom{\lceil 4/\eta\rceil+\lceil 12/\eta\rceil+2}{\lceil4/\eta\rceil}\le\exp(O(1/\eta))\) eligible monomials with \(x\)-degree at most 2 and \(j\le12/\eta+1\). Choose \(s\) beyond twice this bound, which still satisfies \(s\le(\log M)^c\) by taking \(C_c\) sufficiently large. All other retained columns have entries \(\le M^{2-\eta j/2}\le M^{-4}\) after replacing labels by their errors; the small-degree ones are at worst \(M^2\). Hadamard then contradicts the nonzero integer determinant even with \(s^{s/2}\) dimension factor. Thus each \(s\) distinct raw roots give the genuine nonzero cubic reading with coefficient size \(M^\eta\), and total coefficient cost at most \(M^{O(1/L_0)}\). In particular the sieve may still command a nonzero multiple of every \(d^3\) with \(d\le m/s\).

## 2. Variable-rank distinct-reading sieve

In ambient dimension \(r=o(L_0)\) all packing inequalities of the fixed-rank proof still hold literally. Choose
\[
 \gamma=((r+1)L_0)^{-1/2},\qquad P=M^\gamma .
\]
Then \(\gamma\log M\gg r+\log\log M\), while \((3r+1)\gamma=o(1)\). At one multiplicative iteration, the short-direction packing threshold is \(\exp(O(r))M^{3r\gamma}\). A nonzero polynomial-height reading has only \(O(1/\gamma)\) divisors in the prime dyad, much fewer than the number of primes there. The reduction \(B_{dp}\le9^r B_d/p^3\) is by at least \(M^{2\gamma}\). There are \(O(1/\gamma)\) iterations because the readings have polynomial height, and their product costs at most \(\exp(O(r/\gamma))B^{1/3}=M^{o(1)}B^{1/3}\). The final prime of size \(\asymp M^{(3r+1)\gamma}\) avoids all nonzero remaining integers: even after multiplying the remaining count by \(O(1/\gamma)\) possible band divisors, the extra factor \(M^\gamma\) beats all dimension and logarithmic losses. All constants in the packing/sieve are explicit here, not left implicit as functions of an unbounded dimension.

The height cut of the original proof bounds all reads of the enlarged norm ball by \(M^{O_f(1)}\), even if its real strides are very large. Its growth factor \((1+8sM^\eta)^r=\exp(O(r\log s))M^{\eta r}=M^{o(1)}\) because \(r=o(L_0)\). Combine the genuine \(d^3\)-reading supply and the missing modulus exactly as before. Thus occupancy \(m\le M^{o(1)}B^{1/3}\) holds for dimension \(r=o(L_0)\), and in particular for arbitrary real strides in a progression of such rank and volume \(W\). The same reasoning permits the efficient dominant spectral progression from §5 of the fixed proof to have rank \(o(L_0)\): product Fejér constants and doubling of the index box cost \(\exp(O(r))=M^{o(1)}\).

## 3. Supply from a quantitatively almost-solid real band

Apply the [actual fixed-solid-band construction](https://github.com/Su-long-ai/math/blob/fbc55d1844ebd407a1808a5ff4a0fb121d6ac577/checkpoints/original-solid-high-band-constant-rank-and-true-anchors.md), retaining its polynomial dependence on \(L\) before invoking Freiman. If \(n\) itself is subpower the conclusion is immediate from the trivial moment; otherwise the zero-difference count, at most \(3n\), does not swamp the \(L^{-2}n^2\) true correlation. The positive vocabulary cutoff is \(c_*=1/(2L^2)\), and total real occurrences \(m\gg n^2/L^2\). For the normalized vocabulary distribution \(P\), one has \(a_2=\|P*P\|_2^2\ll L^9\mu\) and \(a_8=\|P^{*8}\|_2^2\ge\mu c_*^{16}\) by the same exact energy and Jensen bounds. Truncating \(P^{*4}\) below \(\rho\mu\) with \(\rho\) a sufficiently small power multiple of \(L^{-32}\) gives a set \(X\) of size between \(\mu^{-1}L^{-O(1)}\) and \(\mu^{-1}L^{O(1)}\) and additive energy \(\ge|X|^3/L^{O(1)}\). Polynomial Balog--Szemerédi--Gowers supplies \(B\subset X\), \(|B|\ge \mu^{-1}L^{-O(1)}\), \(|B+B|\le K|B|\) with \(K=L^{O(1)}\). Every point of \(B\) is still above the original \(\rho\mu\) height, a key distinction from an unweighted occurrence choice after taking a progression.

Use [Sanders, torsion-free Theorem 11.3](https://msp.org/apde/2012/5-3/apde-v5-n3-p05-p.pdf#page=24). In \(\mathbb Z\), it gives a proper symmetric GAP \(Q\subset 2B-2B\) of rank \(O(\log^4(2K))\) with size \(\ge|B|\exp[-O(\log^4(2K)\log(2\log(2K)))]\). A maximal pairwise disjoint collection \(b+Q\), \(b\in B\), has at most \(|B+Q|/|Q|\) elements, and covers \(B\) using the corresponding \(b+2Q\). Because \(B+Q\subset3B-2B\), Plünnecke--Ruzsa bounds that count by \(\exp[O(\log^4(2K)\log(2\log(2K)))]\). One of the covering translates thus catches a subset \(B_1\) with \(|B_1|\ge\mu^{-1}/M^{o(1)}\); properness and rank bound give coefficient volume of \(2Q\le 2^rK^4|B|\le M^{o(1)}/\mu\). The rank \(O(\log^4(2K))=o(L_0)\), precisely by the hypothesis. There is no need to assert that *all* \(B\) fits in one small-rank progression.

Since \(B_1\subset X\) stays above the normalized convolution height, \(P^{*4}(B_1)\ge M^{-o(1)}\). The same convolution average gives an ordinary translate carrying \(P\)-mass \(M^{-o(1)}\). Its original true chord occurrences give a genuine anchor with \(n/M^{o(1)}\) physical neighbours whose scores all lie in a translate of \(2Q\). Apply variable-rank root occupancy:
\[
 n/M^{o(1)}\le M^{o(1)}(\mu^{-1}M^{o(1)})^{1/3}.
\]
Therefore \(\mu\le M^{o(1)}n^{-3}\), and \(T_8\le L\mu n^8\le M^{o(1)}n^5\). This uses only actual original score occurrences, not a finite-group surrogate. No claim is made that an arbitrary dominant band is nearly solid in the strong quantitative sense stated here.
