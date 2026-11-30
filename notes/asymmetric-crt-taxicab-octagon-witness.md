# Asymmetric CRT octagons survive the square-prime root deletion

This is an actual-integer nonemptiness result for the [weighted CRT inverse](crt-weighted-psd-simple-octagons.md), including its large-prime \(p^2\) root pruning. It is not a lower bound remotely as large as the inverse forces, and not an eighth-moment counterexample.

Fix \(5/6<a<1\) and \(0<b<1-a\). Let \(N\to\infty\), \(M=N^2\), \(p\asymp N^a\) with \(p\equiv11\bmod12\), and \(q\asymp N^b\) with \(q\equiv2\bmod3\). Use sufficiently large primes, excluding \(q=353\). There is **one** \(A\subset[1,M]\), \(n=|A|\asymp N\), containing \(\gg N^{1-a-b}\) mutually endpoint-disjoint cubic-zero simple residue octagons per pair of primes in those two dyadic ranges. Each has:

* precisely four distinct \(p\)-rows and four distinct \(q\)-columns;
* every one of its eight roots unique mod \(p^2\) in the *entire* \(A\), for its designated prime \(p\);
* all ordinary gaps at its \(p\)-turns and \(q\)-turns macroscopic, of respective exact \(p\)- and \(q\)-adic valuation one;
* a whole signed ordinary defect \(H\ne0\), with \(|H|\asymp M\) and \(v_p(H)=v_q(H)=1\).

The same \(A\) has degree caps \(O(N/p),O(N/q)\) and cell caps \(O(N/(pq))\) for all pairs. It has the required modular fourth-moment bound \(E_{4,pq}(A)\ll N^4/(pq)\), since both primes are inert and the cell bound suffices. We do not require or claim injectivity mod \(p^2\) of the whole \(A\) for every \(p\): each designated octagon survives the deletion of multiply occupied \(p^2\) classes.

## 1. The integer family for one ordered prime pair

Write \(R=pq\). Use the symmetric centers \((12L,L;9L,10L)\) with \(L=Rs\) and the two roots \(12L\pm\alpha,L\pm\beta\) on the plus side, \(9L\pm\gamma,10L\pm\delta\) on the minus side. The choice of signed offsets satisfies
\[
 Q(z)=12\alpha^2+\beta^2-9\gamma^2-10\delta^2=0.
\]
Indeed \(12^3+1^3=9^3+10^3\), and the sum of cubes of a symmetric pair at center \(X\) and offset \(u\) is \(2X^3+6Xu^2\). Hence the signed cubic equality is exact. The signed ordinary defect is \(2(12+1-9-10)L=-12L\).

Take \(w=(88,94,106,8)\), an integral zero of \(Q\). Let \(B\) be the associated symmetric bilinear form, so \(Q(z)=B(z,z)\). Pick \(r^2=3\bmod p\), possible for \(p\equiv11\bmod12\), choosing its sign so \(102r+14\ne0\bmod p\). Use the projective quadric points
\[
 z_p=(r,1,r,1),\qquad z_q=(2,1,1,-2)
\]
in their respective residue fields. The polar pairings are \(B(w,z_p)=102r+14\), \(B(w,z_q)=1412=4\cdot353\), both nonzero by choice. For any two nonzero multipliers \(\lambda_p,\lambda_q\), choose a centered integer CRT vector \(v\) componentwise with \(v\equiv\lambda_p z_p\bmod p\), \(v\equiv\lambda_q z_q\bmod q\). Set
\[
 z=Q(v)w-2B(w,v)v.
\]
Then \(Q(z)=0\) by the polarization identity, and \(z\) reduces to \(-2\lambda_p^2 B(w,z_p)z_p\) and \(-2\lambda_q^2 B(w,z_q)z_q\) at the indicated primes. All its offsets have size \(O(R^2)=o(M)\) uniformly in the multipliers.

Order the four roots on each side by the two signs within each displayed center. The \(p\) matching is the identity in this order, since the ordered residues are both proportional to \((r,-r,1,-1)\). The \(q\) matching between the same four plus and minus slots is the permutation \((3,2,0,1)\) in zero-based image notation, since those residue lists are proportional to \((2,-2,1,-1)\) and \((1,-1,-2,2)\). This permutation is a four-cycle. The two matchings therefore give one alternating eight-cycle, with all four rows and all four columns distinct. Take \(L\in[M/50,M/30]\). All actual roots are positive, less than \(M\), and every cross-sign root difference is \(\gg M\) because the four distinct centers have macroscopic separation and the offsets are \(o(M)\).

For each of the four \(p\)-matched root pairs its difference is divisible by \(p\). Dividing by \(p\), that difference is an affine function of \(s\) with \(p\)-unit leading coefficient (a nonzero center-slope difference times \(q\)). Thus one excludes at most four classes \(s\bmod p\) to make their valuations exactly one, and one further class \(s=0\bmod p\) for \(H\). The same argument modulo \(q\) excludes at most five classes. Distinct \(p\)-rows plus these four \(p^2\) inequalities make the eight roots injective modulo \(p^2\).


One can also require that no two \(p\)-turn cube scores, oriented from plus to minus, cancel. Two turns from the same center pairing have a nonzero leading coefficient in \(L^3\). For the cross pairs the coefficient of \(L^2/3\) reduces mod \(p\), after dividing by the common nonzero scalar of \(z_p\), to \(\pm 63r\pm99\). None vanishes at the large chosen primes: \(63^2\cdot3-99^2=2106=2\cdot3^4\cdot13\). Thus no two-turn score sum is identically zero and only \(O(1)\) additional values of \(s\) need to be excluded per packed witness.

## 2. Pack all prime pairs into one actual set

Take \(K=\lfloor cN/(P Q)\rfloor\) copies for every pair from the dyadic prime ranges \([P,2P],[Q,2Q]\) with \(P\asymp N^a,Q\asymp N^b\), for a sufficiently small fixed \(c>0\). The total number of chosen witness roots is at most \(N/4\) (the crude bound \(O(PQ)\) on the number of prime pairs suffices). Each old chosen root is reserved at the large prime of its own witness: no other root may coincide modulo the square of this prime. The integer parameter interval for any new \(s\) has length \(T\asymp N^2/R\gg N\).

Let \(S\le N/4\) be the number of old roots. First choose \(\lambda_p\) uniformly among those for which the four current \(p\)-rows meet at most \(O(1+S/p)\) old roots in total. At least half the nonzero multipliers qualify for a sufficiently large absolute implicit constant, by Markov: each old root's residue occurs in the four rows for at most eight nonzero \(\lambda_p\). Independently choose \(\lambda_q\) uniformly nonzero. Having fixed the resulting offsets, the following deletions of \(s\) do not empty the interval:

1. Preserve exact valuations of the current turns and \(H\): exclude the at most five classes at each prime just described.
2. Ensure each new root is unique mod its own \(p^2\) among all old roots: only the \(O(1+S/p)\) old roots in the four rows matter. Each excludes at most eight additional classes \(s\bmod p\), since dividing its difference with any candidate matching root by \(p\) leaves a nonzero slope mod \(p\).
3. At every old root reserved for a prime \(p'\ne p\), avoid any new root equaling it mod \(p'^2\). Because the center-slope multiples of \(R\) are units mod \(p'\), each such requirement excludes one class mod \(p'^2\), with at most \(T/p'^2+1\) integers in the interval. The total excluded fraction in this part is \(O(S/P^2+S/T)=o(1)\). Reservations at \(p'=p\) were already covered by step 2.

The fraction excluded in the first two parts is also \(o(1)\), since \(S/p^2\), \(1/q\) and \((1+S/p)/T\) tend to zero. Choose \(s\) uniformly among the integers left, numbering at least half the interval for large \(N\). This protects all previous and new reservations and makes all actual roots in the shared witness set distinct.

Here is a simultaneous degree and cell cap argument, included because merely packing \(o(N)\) roots gives no individual cap by itself. At every random step, condition on the complete previous witness set. Fix any test modulus \(m\in\{p',q',p'q'\}\) from the original ranges. For every one of the eight new roots the probability of hitting any specified class modulo \(m\) is \(O(1/m)\). In detail, for each prime factor shared by \(m\) and \(R\), the specified residue determines at most two allowed multipliers in that prime field (the residue is a fixed nonzero multiple of \(\lambda^2\)). The allowed \(p\)-multiplier pool has size at least \((p-1)/2\), and the \(q\)-multiplier is independent. For the remaining factor or factors of \(m\), once the offsets are chosen the specified residue is one class of \(s\) modulo their product, by invertibility of the center coefficient and \(R\). Since \(T\gg m\) and the allowed \(s\)-pool has size at least \(T/2\), this has probability \(O(1)\) divided by that product, irrespective of the dependent deletions. These statements multiply in the specified order.

For any one class, the probability that a batch adds at least one root to it is consequently \(O(1/m)\), even conditioned on the previous batches. The sum of the batch indicators satisfies the usual exponential tail bound by iterating the conditional moment-generating function; explicitly its exponential moment at one is at most \(\exp(O(N/m))\). Since each batch has only eight roots, the probability that the final class load exceeds a sufficiently large constant times \(N/m\) is \(\exp(-\Omega(N/m))\). There are only polynomially many classes and \(N/m\gg N^{1-a-b}\) uniformly, so a union bound gives at least one realization respecting all caps.

Finally add \(N\) integers from \([1,2N]\) avoiding the reserved \(p^2\)-residue of each witness root at its own \(p\). Since \(2N<p^2\) for all large \(p\), each reservation forbids at most one such integer. There are at most \(N/4\) reservations, so padding is possible. The new roots do not intersect the macroscopic witnesses, and the interval adds only \(O(N/m)\) to any degree or cell cap. At each pair the cube map permutes residues modulo \(R=pq\) (inert primes), so modular fourth energy is at most \(R^3\) times the fourth power of the cell bound, namely \(O(N^4/R)\). The \(K\) witnesses for each pair are pairwise disjoint and each survives its designated prime-square deletion irrespective of what happens to the other witnesses.

This construction only gives \(K\asymp N^{1-a-b}\) disjoint witnesses per pair. The inverse lower scale \(N^{6-3(a+b)-O(\delta)}\) is far greater. In particular neither the shared input nor the macroscopic ordinary defects in the construction settle the generic count.

Run [the exact finite regression](../experiments/asymmetric_crt_taxicab_octagons.py) with \(\texttt{python experiments/asymmetric_crt_taxicab_octagons.py}\). It verifies the simultaneous reservations, divisibility, cycle type, exact score and capped interval padding; it does not simulate the asymptotic moment hypothesis.

The default run verifies 36 disjoint witnesses across 9 pairs (4 per pair); `--seed 20261130 --copies 12` verifies 108 across the same pairs. The minimum adjacent gap is above 0.039 times the ambient bound in both finite runs.
