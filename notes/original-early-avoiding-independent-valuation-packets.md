# Positive integer supply: large disjoint divisor packets on every actual crossing port

This is a deterministic and arithmetic consequence of [squareclass forecast scarcity on the original excess](https://github.com/Su-long-ai/math/blob/d57a1a139818fea9b5e6755c1995a5d806e269f5/notes/original-rational-squareclass-independence-on-the-eight-roots.md). Names of the supplied integers are *not* treated as free. Write the two true shores \(Y=(x_1,\ldots,x_4)\) (known) and \(Z=(z_1,\ldots,z_4)\), sharing an exact signed cubic subtotal. Assume \(T\ge n^{5+\delta}\), \(f(x)=x^3+\kappa x,\ M\le n^C\). Let \(D(Y)\) be any nonzero, polynomial-height integer prescribed from \(Y\) (it may include old primes prescribed by its subtotal). All assertions have \(O(Tn^{-c})\) exceptional original mass for some \(c>0\); reducing the exponents by fixed constants is harmless.

**Actual supply.** For each of the 16 pairs \((z_j,x_i)\), take the four integer quantities
\[
 z_j-x_i,\qquad z_j+x_i,\qquad
 z_j^2+z_j x_i+x_i^2+\kappa,\qquad
 z_j^2-z_j x_i+x_i^2+\kappa .
\]
The last two are the *true* cubic difference and sum cofactors after the raw linear factor is removed. All 64 are nonzero on the retained chart. There are simultaneously **64 pairwise coprime, squarefree positive integers**, one for each of these quantities, each at least \(n^{c'}\), coprime to \(D(Y)\), and dividing its assigned physical quantity to an odd valuation at each of its primes. The same statement holds for all 88 non-known-shore original ports, taking the further 24 internal unknown-shore ports; any invertible binary change of parity basis that retains polynomial-height actual integer factors can be used. For the 112 unanchored ports allow an arbitrary fixed polynomial-height \(D\); use a crossing cut for each nonzero monomial in the proof.

### Why a genuine prime supply follows

For a list of \(m\) ports (64, 88 or 112 here), consider each nonzero parity monomial and its signed squarefree kernel after discarding primes of \(D\). Outside a power-small exception this remaining kernel has absolute value at least \(R=n^{c_0}\). Otherwise the full signed class lies in the early list
\[
 \{[\pm a d]:1\le a\le R,\quad d\mid |D|\},
\]
which has at most \(2R\tau(|D|)=n^{c_0+o(1)}\) entries. Choose \(c_0\) below the proven menu exponent, then apply the squareclass theorem and union over the fixed \(2^m-1\) monomials. A cofactor differs in parity from the raw cubic-value port by its raw linear factor; the triangular change of basis is invertible. Hence this reasoning works for the indicated **literal integer cofactors**, not only for the products before cancellation. It also works after dividing by any bounded-height nonzero unary rational gauge known to the predicting shore; the primes of its numerator and denominator can be added to the early exclusion if needed.

Write \(v_\ell\in\mathbb F_2^m\) for the parity valuation vector at each prime \(\ell\nmid D\), and give that prime weight \(\log\ell\). We have proved the exact lower
\[
               \sum_{\ell:v_\ell\cdot w=1}\log\ell\ \ge\ \log R
                  \quad\text{for every }w\ne0. \tag{1}
\]
In particular these actual prime valuations span in full rank, and the actual port words are multiplicatively independent even modulo signs and \(D\)-units: divide a hypothetical relation of integer exponents by their common power of two before using (1).

There are two useful ways to group the primes.

*Parity-coherent packets:* group the primes with equal nonzero \(v_\ell=v\) into a squarefree product \(P_v\). The \(v\)'s with \(P_v\ge R^{1/2^m}\) span: otherwise a nonzero \(w\) orthogonal to those vectors would have product \(< R\) over the at most \(2^{m-1}\) remaining relevant directions, contradicting (1). Take a basis. Its parity matrix has a nonzero determinant, hence admits a permutation with a \(1\) in every assigned position. This gives \(m\) large, pairwise coprime packets with an explicit full-rank parity incidence pattern. The other ports need not be coprime to any given packet.

*Larger packets when only disjoint assignment is required:* one can improve the size to \(R^{1/(4m)}\), without insisting all its primes have the same valuation vector. Put \(h=\log(R)/(4m)\); call primes of weight at least \(h\) large. Make a bipartite graph joining a port \(i\) to prime \(\ell\) when \((v_\ell)_i=1\). Maintain an ordinary matching to the large primes on the remaining ports, and freeze a port whenever it is instead assigned a packet of still free small primes of total weight in \([h,2h)\). For one unmatched port, augment the large-prime matching if possible. If impossible, let \(S\) be the ports reachable from it along alternating paths. All large neighbors are matched back inside \(S\), so fewer than \(|S|\) of them occur. There exists a nonzero \(w\) supported in \(S\) annihilating their vectors. By (1), the small primes touching \(S\) have total weight at least \(\log R\). Previously assigned small packets consume less than \(2mh\), so some reachable port has remaining small weight greater than \(h\). Switch along its alternating path to make that port unmatched, assign it a greedy small packet of weight in \([h,2h)\), and freeze it. This assigns one more port at every step. Large singleton primes and assigned small packets are pairwise disjoint. This gives the claimed positive exponent for **all actual ports at once**.

### Physical meaning when the four early roots are known

Each \(z_j\) now has 16 independently coprime modulus packets, eight prescribing linear congruences \(z_j=\pm x_i\) and eight prescribing a literal monic quadratic congruence. At every prime dividing a quadratic packet there are at most two raw-root residues. Given the *actual packet names*, CRT allows at most \(2^{\omega(P_j)}=M^{o(1)}\) possible residues of \(z_j\) modulo the product \(P_j\) of its 16 assigned packets; \(P_j\ge R^{16/(4m)}\). Each \(P_j\) divides a product of physical factors of polynomial height and the four \(P_j\) are mutually coprime. The underlying four unknown integer roots have not been newly chosen or independently sampled.

For pure \(f=x^3\), include \(6\prod_i x_i\) in \(D(Y)\) on the nonzero chart. Every prime of a \(z_j^2+z_jx_i+x_i^2\) packet then reads a **primitive cube-root** ratio \(z_j/x_i\), and every prime of a \(z_j^2-z_jx_i+x_i^2\) packet reads a ratio of exact order six. In particular these primes split modulo \(3\); the packets are real arithmetic witnesses and not freely chosen calibrating offsets. For \(\kappa\ne0\) the two monic quadratics, rather than primitive roots of unity, are the exact statement.

Removing a further bounded number \(k\) of arbitrary *late* prime names can destroy at most \(k\) of these pairwise disjoint packets, not necessarily none. A late arbitrary integer with many different divisors is not covered by this observation. The product of the primes in a packet has polynomial lower bound, not each single prime. The moduli are record-dependent and are not proved to exceed integer reconstruction height, nor is there a price for naming them sufficient for the unrestricted scalar \(n^5\) bound. In particular this does not recover an old prime that was preassigned to divide a specific subtotal. [Independent exact valuation and matching check](../experiments/original-valuation-rank-and-disjoint-quartet-packets.py).