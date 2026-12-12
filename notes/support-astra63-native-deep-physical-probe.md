# Phases on the same physical native ledger at every fixed prime-power depth

**PROVED, conditional on the same raw-capped ledger; this is a probe estimate, not a bound on the supplied central displacement.** Extend the [two-digit receiver](support-astra63-physical-deep-anchor-words.md) to any fixed \(k\ge2\), in particular the same physical \(p^3\) resolution as [the true three-reading decoder](https://github.com/Su-long-ai/math/blob/33d6dd238a8fc659914014103a040966234daad2/notes/astra63-unramified-prime-power-secant-decoder.md). The proof never replaces a true root by all points in its Hensel class. A mixed character at depth \(k\) reduces exactly to the first *actual* differing depth of matched target scores.

## 1. Anchor and receiver

Use the original proper marked native ledger of the preceding note, with actual unsigned scores \(g_i,h_i\), \(i=1,\dots,4\), old balanced owner \(U\), and one fixed old prime \(p>3\). In writing a paired difference use \(x_i\) and \(y_i\) for the target score in slot \(i\) of the two records with the same owner; the sign indicating which end of \(g_i-h_i\) is in the owner is fixed. Retain the true distinct eight-score residues and the same noncentral exact binary mates. Let \(B_j\), \(1\le j\le k\), cap the occupancy of an actual score residue mod \(p^j\). Specifying a single target score mod \(p^j\) at any owner costs at most \(L B_1 B_j\) true target records: its binary mate is then known mod \(p\), and after these two true lifts the other exact binary sum has the divisor bound. Specifying the full vector mod \(p^j\) costs \(L B_j^2\), by reading a whole true binary pair first.

Before choosing the final prime draw \(k\) genuine directed score differences \(v_0,\dots,v_{k-1}\) independently from the fixed actual raw alphabet, and take \(\zeta=\sum_{j<k}p^jv_j\). The same true roots choose the whole anchor; it is not a fictitious uniform p-adic integer. Let \(\pi_{p,k}\) be its law mod \(p^k\), and \(\sigma_p\) the law of one true raw difference mod \(p\). Two independent copies can collide only if each successive digit agrees; conditional on all previously drawn letters, the next agreement costs at most \(\|\sigma_p\|_2^2\), by Cauchy on two independent translates. Thus
\[
              p^k\|\pi_{p,k}\|_2^2
                 \le (p\|\sigma_p\|_2^2)^k .
\]
The ordinary raw divisor averaging controls the right-hand side for fixed \(k\). Conditioning away repeated anchor letters after averaging costs at most \(O(k^2/n)\) in probability. The holes still depend only on the first actual digit.

On p-adic units put \(\Lambda_p(z)=\log(z^{p-1})\in p\mathbb Z_p\). It is an additive homomorphism on the multiplicative units. In particular for \(u\in p\mathbb Z_p\),
\(\Lambda_p(z(1+u))-\Lambda_p(z)=(p-1)\log(1+u)\). Reduction mod \(p^k\) is well-defined on \((\mathbb Z/p^k)^\times\); the word uses \(\Lambda_p/p\) evaluated at the four actual ratios \((g_i-\zeta)/(h_i-\zeta)\), with true nonunit holes omitted.

Choose a vector of coefficients with each **effective target coefficient** \(b_i\in\{0,\dots,p-1\}\), at least one nonzero, and an arbitrary \(c\bmod p^k\). Here the effective coefficient includes the fixed sign from whether the target replaces the numerator or denominator in a slot. Choose the word character accordingly. These may depend on the real owner and old prime but not on the anchors. The restriction on the coefficients is used: equality of two used residues modulo \(p\) must give equality of the actual coefficient, so the argument does not claim uniformity over arbitrary characters of the entire deep word space. Let \(S_U\) be the normalized sum over the \(d_U\) true target records, with any predeclared weights of modulus \(\le1\), testing the character of this word and the ordinary phase
\[
                e\left(\frac{c\zeta(g_j-h_j)}{p^k}\right).
\]
The weights can contain the actual supplied physical central phase \(e(d(g_j-h_j))\), unchanged and on the same records. The second phase is an ordinary true physical perturbation and is not identified with a multiplicative reading.

## 2. Top and intermediate genuine digit cancellation

Pair two actual targets in \(|S_U|^2\), letting \(D\) be the difference of their actual \(j\)th chords. After absorbing a fixed sign into each effective \(b_i\), the owner factors cancel exactly. The pair exponent is
\[
  \Psi(z)=\sum_{i\ {\rm active}} b_i
        [\Lambda_p(x_i-z)-\Lambda_p(y_i-z)]+cDz
                  \pmod {p^k} .
\]
All active score residues at each target are distinct. Omit their bounded number of actual holes. Pair the active shallow poles by equal residues and coefficients only when all such poles agree on the two sides. Otherwise, changing \(z\) by \(p^{k-1}u\) makes the exponent change by \(p^{k-1}u\) times a nonzero rational function of \(\alpha=z\bmod p\): it is a fixed sum of simple poles with the nonzero unmatched signed coefficients, plus the constant \(cD\bmod p\). The modulus \(p\) determines the coefficient; the full sum over this top digit vanishes unless \(\alpha\) is one of its \(O_k(1)\) roots. The same conclusion holds if the poles match but \(p\nmid cD\), by the constant term alone. 

Now suppose that active shallow poles are paired with genuinely equal coefficients and \(p\mid cD\). Reorder the paired terms in the difference. Let
\[
     s=\min\left(k,\ \min_{i\ {\rm active}}v_p(x_i-y_i),\
                       v_p(cD)\right) .
\]
If \(1\le s\le k-2\), set \(m=k-s-1\ge1\). When \(z\) is replaced by \(z+p^m u\), the ratio of the new quotient \((x_i-z-p^m u)/(y_i-z-p^m u)\) to the old quotient differs from one by exactly
\[
       \frac{p^m u(x_i-y_i)}
       {(x_i-z)(y_i-z)(1-p^m u/(y_i-z))}.
\]
Reducing its logarithm mod \(p^k\), the corresponding change in the whole exponent is
\[
    p^{k-1}u\left((p-1)\sum_i
          \frac{b_i (x_i-y_i)/p^s}{(r_i-\alpha)^2}
                         +\frac{cD}{p^s}\right) \pmod{p^k},
\]
where \(r_i=x_i\bmod p=y_i\bmod p\) for the paired pole. This formula works when a paired depth discrepancy vanishes: it contributes zero to the displayed coefficient. Distinct poles and the definition of \(s\) guarantee a nonzero rational function. Thus the sum over the **actual probe digit** at place \(m\) again vanishes off boundedly many first digits. In particular at \(k=3,s=1\) this removes the complete middle probe digit by an explicitly nonzero second-order pole. No actual target is completed over its missing digits.

If \(s=k-1\), all higher digits of \(z\) are irrelevant and the reduced exponent is an ordinary additive character of a sum of simple poles in \(\alpha\), together with the linear term \(cD\alpha/p^s\). At least one of these terms is nonzero. A simple finite pole or a simple pole at infinity prevents Artin–Schreier degeneracy, so the complete one-variable sum is \(O_k(\sqrt p)\) by the additive Weil bound. Finally if \(s=k\), the test is constant. In these last two cases each fixed first target has at most \(O(L B_1 B_{k-1})\) and \(O(L B_1 B_k)\) possible second targets respectively, by reading a single paired actual score at the indicated depth. Consequently
\[
 \mathbb E_{\zeta\ {\rm uniform}\bmod p^k}|S_U(\zeta)|^2
 \ll_k p^{-1}+
   \frac{L}{d_U}\left(p^{-1/2}B_1B_{k-1}+B_1B_k\right).
\]
Cauchy with the true anchor law followed by Jensen over the genuine owners transfers the bound with a square root and the factor \((p\|\sigma_p\|_2^2)^{k/2}\). For a purely additive unit-\(c\) test there is direct exact orthogonality, with no \(p^{-1}\) or square-root-pole contribution, and the budget is \(L B_1 B_k/d_U\). For nonunit \(c\ne0\bmod p^k\), use \(B_{k-v_p(c)}\) instead. All such bounds have predeclared weights and do not change the true prime or underlying pair population.

## 3. A deep word collision and the boundary

For full ordered words, two actual same-owner targets differing at one shallow slot prescribe at most one top probe digit, conditional on all lower actual letters, to make the corresponding score word agree. If the shallow scores agree coordinatewise, then a difference at any depth at most \(k\) in some slot prevents a word collision for every probe away from the holes: on a single residue class \(z_0+p\mathbb Z_p\), \(\Lambda_p\) is bijective onto \(p\mathbb Z_p\) at every finite depth. Only the pairs with identical whole target vector mod \(p^k\) remain, with true cost at most \(L B_k^2\) per reference. For \(r\) independent such genuine anchor blocks the expected collisions at an owner are \(\ll d_U^2(L/p)^{r/2}+LB_k^2d_U\), at a typical p where \(p\|\sigma_p\|_2^2\le L\). The per-owner menu bound follows just as for the two-digit case. These are supplied exact readings, not predicted labels.

A probe divisible by \(p^{k-1}\) is a genuine old \(1/p\) lift of the physical angle and preserves the old marked two-slot phase. General depth-\(k\) probes need not preserve it; (as at depth two) no claim of a principal positive phase on an arbitrary new probe is made. An original chosen primitive central \(a/p^3\) with sparse nonperiodic high digits remains unbounded by this argument, even if almost all data-dependent tested lifts have small signed value. The unrestricted eighth-moment inequality is still open.
