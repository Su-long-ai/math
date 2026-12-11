undefined

## 4. In the old hard CRT box the all-recut \(S_6\) condition in fact has relative density one

The preceding argument needs only one good-prime witness per class and recut. An iterated limit proves more on the ordinary interval **conditional on the fixed hard boxes**. It uses no growing-modulus circle-method estimate.

For any sufficiently large \(p\equiv2\bmod3\), work first at \(c=1\) as in §2. For conjugacy class \(\mathcal C\) write \(\delta_{\mathcal C}=|\mathcal C|/720\). There are at least \(\delta_{\mathcal C}p^3/2\) points \(r\) of the desired type, and for each at least \(p^3/2\) choices of \(P\) in the good secant open. The map \((r,P)\mapsto(P,Q)\) is injective there: the distinct finite third point is read back from the ordered pair. Cubing permutes \(\mathbf F_p^\times\), so dilation by the unique cube root of \(c\) transports these boxes to **every** nonzero level \(c\bmod p\), preserving the line-field cycle type. These residue pairs carry eight unit original slots and have a nonzero derivative. Hence the number \(g_{p,\mathcal C}\) of good full eight-slot residues is at least \(\delta_{\mathcal C} p^7/8\), using \(p-1\ge p/2\). For an actual lift at any of these levels, lift its nonzero residue cube root by Hensel and use the same unramified transfer as in §2.

Compute the denominator as well as the numerator. Cubing is a permutation of **all** of \(\mathbf F_p\), so the signed eight-variable cubic has exactly \(p^7\) residue solutions. All but the all-zero tuple are nonsingular. If \(N_j\) counts its solutions modulo \(p^j\) and \(\sigma_j=p^{-7j}N_j\), the all-zero residue part is \(p^{16}N_{j-3}\) for \(j\ge3\): write the eight slots \(p y_i\), then each \(y_i\bmod p^{j-3}\) has two free additional digits. The rest is \((p^7-1)p^{7(j-1)}\). Therefore
\[
 \sigma_j=1-p^{-7}+p^{-5}\sigma_{j-3},\qquad
 \sigma_p=\lim_{j\to\infty}\sigma_j=(1-p^{-7})/(1-p^{-5})<2 .
\]
The relative mass of the all-zero residue class is \(p^{-5}\). Each nonsingular good residue contributes \(p^{-7}\) to the limiting density. Thus the conditional local probability of success is
\[
         \frac{g_{p,\mathcal C}}{p^7\sigma_p}
                \ \ge\ \delta_{\mathcal C}/16.
\]
This charges *all* other residues as misses, not just units. For classes \((5,1),(2,1^4)\) and optionally \((6)\), one may take a common \(\kappa=1/768\): the respective class proportions are \(1/5,1/48,1/6\).

For each cut and each required class take \(K\) different sufficiently large good primes, disjoint across all cuts, classes and the old hard primes. Hold these finitely many primes fixed as \(H\to\infty\). The same two-limit eighth-moment argument of §3 gives the circle-method asymptotic for every finite union of residue boxes in the resulting modulus, by expanding the finite projectors and comparing their limiting factors. At a new prime the cube map is bijective even at residue zero; at an old squared prime the prescribed original residues are all units. Thus the CRT cube projector remains exact even for the miss complement, which includes nonunits at the new primes. For any one cut and class the limiting fraction with no witness is the product of the miss local fractions, at most \((1-\kappa)^K\); the hard local factors and the real density cancel. A union bound over the finitely many cuts and two classes, followed by \(K\to\infty\) **after** taking the \(H\)-limit, gives relative \(1-o(1)\) full \(S_6\) in the old hard CRT box. In particular the hard \(e=3,f=2\) certificate can remain imposed at every cut. Without the hard boxes, the same conclusion on an ordinary proper real box follows by also requiring a good-prime \(6\)-cycle, which supplies transitivity. No analogous density assertion is made for adversarial sparse alphabets.
