# Joint true-triple raw projection and a subbalanced native late receiver

**Proved on the original integer conservation law.** A simultaneous first-power raw reading of three slots, together with their exact true score, loses almost no triples at a typical prime larger than \(n^{1/2+\eta}\). In the original native single-match setting this strengthens the late-one-target quadratic receiver when a hypothesized exponent excess is \(\delta>2/3\). A single native prime is enough here, but no quadratic or secant-parameter supply is asserted. The unrestricted fifth-scale theorem remains OPEN.

Fix any fixed integral cubic, \(A\subset[1,M]\), \(n=|A|\), \(M\le n^C\) for fixed \(C\); use the usual fixed depressed coordinates \(g(x)=x^3+b x\). Write \(L=M^{o(1)}\) for any arbitrarily small divisor loss allowed to absorb logarithms. Delete a bounded number of raw values so each actual slot alphabet has distinct cubic scores on its positive tail. For signed recuts negate an entire designated raw slot and use the odd depressed score \(g\); the Fourier square identities below are unchanged. The finite deleted roots cost \(Ln^5\) in the unmarked original stock, and can be removed before the native Jensen step.

## 1. Genuine triple collisions, including the diagonal subtraction

For a prime \(p\), put
\[
 N_p=\#\{(x,y)\in A^2:x\ne y,\ x\equiv y\bmod p\},\qquad
 G_p(\theta)=\sum_{r\bmod p}\left|\sum_{\substack{x\in A\\x\equiv r\bmod p}}
                              e(\theta g(x))\right|^2=n+g_p(\theta).
\]
Here \(g_p\) denotes the off-diagonal trigonometric polynomial, not the raw cubic. Its mean is zero because the true cubic scores on the alphabet are injective. Its genuine nonzero Fourier coefficient at \(d\) is at most the fixed true two-root difference representation count \(L\): \(g(x)-g(y)=d\ne0\) fixes \(x-y\) up to divisor-many choices and then a nonconstant quadratic. Consequently
\[
   \|g_p\|_\infty\le N_p,\qquad \int |g_p|^2\le L N_p .
\]
Let \(E_p^{(3)}\) be the number of ordered **distinct true triples** with the same true three-slot (possibly signed) score \(\sigma\) and the same ordered tuple of three raw residues. This is precisely \(\int G_p^3-n^3\); even when some slots have opposite signs, each slot uses \(|F_r(-\theta)|^2=|F_r(\theta)|^2\). Thus
\[
                    E_p^{(3)}\ll L(nN_p+N_p^2).                            \tag{1}
\]
There is no subtraction of other, non-diagonal congruence solutions and no replacement by a modular three-score equality.

For \(p\) in a power-scale bank \(p\asymp P=n^\alpha\), \(\alpha>0\) fixed, any fixed nonzero actual raw difference has \(O_{C,\alpha}(1)\) prime divisors in the bank. Therefore \(\sum_{p\asymp P}N_p\ll n^2\). By the prime number theorem and Markov, outside a power-small fraction of the primes this gives \(N_p\le n^{2+\xi}/P\) with any fixed slack \(\xi>0\), and hence
\[
                       E_p^{(3)}\ll L n^{O(\xi)}
                               (n^3/P+n^4/P^2).                            \tag{2}
\]
Delete every actual triple in a nontrivial fibre of the reading \((\sigma,x_1\bmod p,x_2\bmod p,x_3\bmod p)\). The deleted triples are at most \(E_p^{(3)}\), because a fibre of multiplicity \(m\ge2\) contributes \(m(m-1)\ge m\). In particular if \(\alpha>1/2\), sufficiently small fixed slack makes this a power-small fraction of all \(n^3\) genuine triples. A deleted triple costs at most \(n\) choices of true fourth root and \(Ln^2\) opposite genuine true quartets. Thus at a near-sixth true moment the unrestricted original octet weight removed is power-small. Separately, for \(\alpha<1/2\) the same calculation gives a true joint residue-square inventory \(O(L n^{O(\xi)}n^4/P^2)\); no pointwise equidistribution claim is needed.

## 2. Price the deletion on the **marked** original stock

Let \(T\ge n^{5+\delta}\) for fixed \(2/3<\delta<1\); select
\[
                              1-\delta/2<\alpha<\delta .
\tag{3}
\]
This lies inside the [original generic single-match supplier](https://github.com/Su-long-ai/math/blob/3aa12b2368448e8ac4d7f930f3e6a9335b201269/checkpoints/original-generic-native-single-match-transverse-secants.md) range after choosing its fixed slack sufficiently small. Use its one actual native prime \(p\asymp P\), exact common total \(z\), and source and target two binary residues \(t,s\), where \(t,s\ne0\) and the two genuine binary curves are smooth. Work on its **same** good, raw-capped, original marked roster; the mark is equality modulo \(p\) of the first (and hence second) two-slot score on the two shores. Let the raw class cap after the preliminary pruning be \(B\le L n^{O(\xi)}n/P\). Require nonzero top coefficients modulo \(p\), and nonzero gradient coefficients there if allowing tangent tests. These extra unary deletions can be done before Jensen: the fixed true zero raw values or derivatives cost \(Ln^5\), and nonzero polynomial-height raw or derivative values have only boundedly many prime divisors in this bank. Each preliminary bad-root set is power-small on typical primes. No later reapplication of Jensen is used.

A simple bound for one target quartet already on this marked roster is that the number of genuine opposite sources with its exact \(z\) and binary residue \(t\) is \(O(LnB)\). Choose one of the first two physical source roots, then the fixed residue of the other **score** admits at most three raw residue classes and hence \(O(B)\) actual roots. The remaining true binary score is fixed exactly; since its required residue \(s\) is nonzero, the real binary divisor bound gives at most \(L\) pairs even in a signed recut. Further gates only decrease this count.

Apply §1 to the first three **target** positions, ordering the two physical binary pairs so that the one actually observed raw target \(w\) is in position four. There are only boundedly many permutations of this convention. All original marked octets whose target triple is deleted in §1 thereby cost at most
\[
    O(L n^2 B E_p^{(3)})
        \ \ll\ L n^{O(\xi)} (n^6/P^2+n^7/P^3).                            \tag{4}
\]
The factor \(n^2 B\) is \(n\) actual fourth-root choices times the \(LnB\) **marked** source cap, not the full unmarked \(Ln^2\) cap on a single level. Both terms in (4) are power-small relative to \(T/p\) by (3), even after retaining the actual native angles, orientation and source masks, because (4) is an absolute count. Thus this deletion is legitimate **after** Jensen on the original capped native roster; it is not an assumed new positive lower after arbitrarily thinning the data.

## 3. A single modular source-and-one-target roof at this exact native prime

On the remaining roster, after seeing the true source \(P\) and one actual raw target \(w\), allow a list of \(J\) arbitrary affine lower terms on the genuine quadratic top \(\sum_i P_i Q_i^2\bmod p\). Equivalently a genuine finite nonzero or infinity third-secant reading may be prescribed by such a list, with the ordinary finite gate and the exact Vieta formula; a tangent is also allowed if its nonzero active gradient coefficient is retained. All menu choices may vary after the actual native prime is known.

In a surviving target quartet the true observed \(w\), its assigned source and the mark fix \(g(Y_3)\equiv s-g(w)\bmod p\), hence at most three \(Y_3\) residues. In each such residue, the test on the remaining first two target residues is a nonzero polynomial of degree at most two (or a nonzero line for a tangent). Its leading quadratic is nonzero by the fixed unary gates. The first matched binary curve \(g(Y_1)+g(Y_2)=t\bmod p\) is a smooth absolutely irreducible plane cubic. They have at most six intersections over the algebraic closure by Bézout. Thus at most 18 ordered target residue triples can pass each test. For each residue triple the earlier true projection pruning left **at most one physical ordered triple at the fixed exact score \(\sigma=z-g(w)\)**. Do not pay three independent raw-lift caps here. Therefore over the original **uncut** marked roster the passing count is
\[
             N_p(J)\ll J n^5+L n^{O(\xi)}(n^6/P^2+n^7/P^3).               \tag{5}
\]
As \(\alpha<\delta\), this is power-small relative to \(T/p\) for \(J=n^{o(1)}\). Even an allowed \(J=n^\theta\) with fixed \(\theta<\delta-\alpha\) is harmless up to the stated fixed slack. The result remains valid when the original signed stock has mass \(T/(p n^{o(1)})\) and all discarded records are charged by absolute mass; it does not produce that signed stock independently or convert it into a roof.

This statement uses the same native prime, true integer conservation, actual observed raw root, and ordinary raw-cap Jensen bookkeeping. There is no averaging of a putative quadratic menu over independent moduli. It cannot cover the arbitrary-\(\delta\) sparse question: in particular, when \(\alpha\ge\delta\), many native owner/observed-root cells may already have only one target, and an arbitrary late one-item menu is not structural there. What remains missing even at \(\delta>2/3\) is a genuine source of the one modular quadratic/parameter on a sufficiently large portion of the **same** native excess.

**Branch regression.** [Run 49000559256, job 150716027140](https://github.com/Su-long-ai/math/actions/runs/49000559256/job/150716027140) passed the joint raw-residue/exact-score collision identity, source degree and quadratic-section checks on \(f\(x\)=x^3\) and \(x^3+2x\) for \(p=5,11,17,23\); it retained a genuine proper pure-cubic octet on the same marked ledgers at \(p=17,23\). This is a finite regression, not a numerical verification of the asymptotic supplier.
