# Critical light stride: an isolated prime-power barrier at depths five and six

This concerns an auxiliary **modular** upper for the actual scalar stride bank in [the fifth-scale reduction](target-scale-prime-stride-inverse.md). It does not refute the prospective **integer** energy upper or its average on one fixed input. The construction uses actual positive roots at critical ambient height, not an arbitrary finite-field chord cloud. It keeps exact own-prime valuation one, and its actual directed ordinary differences are Sidon-scale within each residue class.

## 1. All light unit rows, with a freely compressed cubic digit

Fix a prime \(p>5\), set \(M=p^4\), and for each \(r\in\{1,\ldots,p-1\}\) define
\[
 f_r(u)=\frac{(r+pu)^3-r^3}{p}=3r^2u+3pru^2+p^2u^3.
\]
The polynomial is a permutation modulo \(p^3\): modulo \(p\) it is linear with unit coefficient, and every solution has a unique lift at each next digit because \(f'_r(u)\equiv3r^2\pmod p\). For each \(0\le j<p\), take its unique least residue \(u_r(j)\bmod p^3\) with \(f_r(u_r(j))\equiv j\pmod{p^3}\). Use the *same* actual set for all counts at this designated prime:
\[
 A_p=\{r+p u_r(j):1\le r<p,\ 0\le j<p\}\subset[1,p^4].
\]
Thus \(n=p(p-1)\asymp\sqrt M\), every nonempty root class modulo \(p\) has exactly \(p\) roots, and all roots are \(p\)-units. In a given row the \(p\) indices exhaust all residues modulo \(p\), so \(A_p\) is injective modulo \(p^2\). Every true nonzero \(p\)-stride in this set has length and cube score of exact valuation one, since \(x^2+xy+y^2\equiv3r^2\not\equiv0\pmod p\) for its two endpoints. Their total ordered count is \(W=p(p-1)^2\asymp p^3\).

The normalized true score \((x^3-y^3)/p\) of such a chord has residue \(j-j'\bmod p^3\). Hence the normalized true two-chord sum occupies at most \(4p\) residues modulo \(p^3\), all in the reduction of the integer interval \([-2p+2,2p-2]\). For \(k\ge3\), let \(\mathcal E_{\bmod p^k}\) be the additive energy of these **actual normalized chord scores** with equality replaced by congruence modulo \(p^k\), always counted with true endpoint weights. There are at most \(4p^{k-2}\) residues of the sum, so Cauchy gives
\[
 \mathcal E_{\bmod p^k}\ \gg\ W^4/p^{k-2}\ \asymp\ p^{14-k}.
\]
In particular at \(k=5\) it is \(\gg p^9\), and at \(k=6\) it is \(\gg p^8\). The desired isolated scale would be \(W^{7/3}\asymp p^7\), which the modular count exceeds by a factor \(p^2\) or \(p\) respectively. Here \(k\) measures digits of the **normalized** score; the corresponding modulus on the original score is \(p^{k+1}\). For comparison, with no compression whatsoever Cauchy already gives \(\mathcal E_{\bmod p^k}\ge W^4/p^k\), so a direct use of just \(k\le4\) cannot reach \(p^7\) even for equidistributed scores. The new barrier here reaches past that elementary size obstruction.

## 2. The actual ordinary rows are dispersed

**No four points in a short progressional window.** Consider any four distinct roots of one row of the form \(x_i=y+ph t_i\), with \(p\nmid h\) and the distinct integer \(t_i\) in an interval of diameter \(K\). Subtract an integer from the \(t_i\) to put them in \([0,K]\). This does not change the leading cubic coefficient \(p^2 h^3\) of \(((y+ph t)^3-r^3)/p\). The determinant with columns \(1,t,t^2,((y+ph t)^3-r^3)/p\) is exactly
\(p^2h^3\prod_{i<j}(t_j-t_i)\). Replace its last column by the representatives \(j_i\in[0,p-1]\) of the compressed digits. The determinant remains congruent modulo \(p^3\), but is \(O(pK^3)\) by cofactor expansion (each cofactor is a three-point Vandermonde). When \(K<c p^{1/3}\) for a sufficiently small absolute \(c\), it has absolute value less than \(p^2\), whereas its target residue is a nonzero multiple of \(p^2\) because the \(t_i\) are distinct modulo \(p\). This is impossible. In particular the ordinary row cannot contain a four-term arithmetic progression of step with \(p\)-valuation one for large \(p\); an AP of step divisible by \(p^2\) is already excluded by the actual injection. This determinant also holds for an arbitrary interval of \(O(p)\) consecutive compressed digits with a row-dependent offset: subtracting the common offset from the last column does not change the determinant.

**Uniformly few true lifts of each ordinary difference.** By expansion, the inverse is
\[
 u_r(j)\equiv \frac{j}{3r^2}-\frac{p j^2}{9r^5}+\frac{5p^2j^3}{81r^8}\pmod{p^3}.
\]
All denominators are interpreted as units modulo \(p^3\); the identity also follows by direct substitution in \(f_r\). Given a nonzero actual index difference \(H=u_r(j+\Delta)-u_r(j)\) in one row, reduction modulo \(p\) fixes \(\Delta\bmod p\) and it is nonzero. There are at most two possible exact differences \(\Delta\) of digits in \([0,p-1]\). For any one of them reduction modulo \(p^2\) gives a linear congruence in \(j\bmod p\) with unit coefficient after dividing out \(p\), because \(-2\Delta/(9r^5)\) is a unit. Hence there are at most two actual ordered representations at each specified nonzero \(H\). In particular the ordinary additive energy of each actual row has order \(p^2\), including its zero difference. This is an exact integer statement, not a modular root-energy heuristic.

A genuinely independent local congruence does cut these dispersed rows: for every prime \(q\ne p\) with \(q\asymp p\), in one fixed row there are \(O(p^{3/2}\log p)\) ordered distinct pairs also congruent modulo \(q\). To see this, fix the exact nonzero \(\Delta\). If the pair is congruent modulo \(q\), then its exact index difference lies among the signed multiples \(q m\) with \(|m|\le p^3/q\). Equivalently for a necessary modular test, \(\bar q(u_r(j+\Delta)-u_r(j))\bmod p^3\) lies in two end intervals of relative length \(O(1/q)\), where \(\bar q\) is the inverse of \(q\bmod p^3\). As a function of \(j\) divided by \(p^3\), its phase is quadratic with leading coefficient a unit divided by \(p\), by the displayed inverse formula and \(p>5\). The same is true after any harmonic \(1\le h<p\). On an interval of \(j\)'s of length at most \(p\), each such exponential sum is \(O(\sqrt p\log p)\), even with an arbitrary linear term: expand the periodic quadratic phase in its \(p\) finite Fourier modes (complete Gauss sums of magnitude \(\sqrt p\)) and bound the translated geometric progressions. A Fejér kernel at bandwidth a sufficiently small constant times \(p\) majorizes each end interval after division by its height; this gives \(O(\sqrt p\log p)\) admissible \(j\) per \(\Delta\). Summing the \(O(p)\) choices proves the claim. This saves on actual joint-pair multiplicity, not on the full mixed scalar energy, where the two primes can use entirely different pairs.

## 3. Limits of the witness and of the first averaging test

* The set is chosen separately for each \(p\). The construction also has the special *global* compression \(x^3\bmod p^4\in[0,2p^3]\), because \(x^3\equiv r^3+pj\bmod p^4\). This extra common-bin feature is not required for the proof of modular energy from short arbitrary row-dependent bins. A fixed-\(A\) reciprocal-phase derivative average of the type used in [the fixed-set bin exclusion](stride-cross-residue-averages.md#3-true-many-modulus-exclusion-of-one-common-cube-bin), with denominator \(m^4\) in place of \(m^3\), can exclude this common bin on most moduli at critical density. It does not dispose of arbitrary independent offsets on the rows.
* Only true *congruences* are numerous in §1. The remaining high digits of the true normalized values, whose full range can have order \(p^{11}\), still have to agree as integers. Neither the modular lower bound nor the exact ordinary-difference dispersion yields a large integer fourth-energy example. No statement is made that the desired averaged exact energy over one \(A\) fails.

[Deterministic checks](../experiments/critical_stride_hensel_depth_checks.py) verify the inverse formula, cubic residues, true horizontal lift bounds, selected CRT pair counts, and the exact-versus-modular distinction at small primes.
