# Support — a true-integer CRT false-carry population at critical height

**PROVED limitation of local data, not a counterexample to the scalar eighth.** Positive root supports at critical physical height can have a super-fifth total of false octuples satisfying full first-prime cleanliness, the small-prime positional matching, and a genuine divided Taylor jet. Even broad escape from a short nonflat spectral menu can coexist with these false octuples. The literal equality of carries is not present, and it is the hypothesis that a successful proof must use.

## 1. Physical model and statement

Fix an integer \(k\ge1\), a fixed \(0<\rho<1/6\) and the single fixed pure cubic \(P(X)=X^3\). Take arbitrarily large primes \(p\equiv2\bmod3\), and choose a prime \(q\equiv2\bmod3\) of size \(p^{\rho/k}\) (dyadic primes in the fixed progression suffice). Put \(n=p,\ r=q^k\asymp n^\rho,\ B=p r^2\), and \(J=\lfloor n/r^2\rfloor\). For each of the \(p\) residues \(a\bmod p\), independently choose \(z_a\bmod r^2\) uniformly, and let \(b_a\in[1,B]\cap\mathbb Z\) be its unique Chinese-remainder representative with \(b_a\equiv a\bmod p,\ b_a\equiv z_a\bmod r^2\). Independently choose \(j_a\) uniformly in \(\{J,\ldots,2J-1\}\) and use the actual root \(x_a=b_a+B j_a\). Thus
\[
 A=\{x_a:a\bmod p\},\qquad |A|=n,\quad x_a\asymp M,\quad M\asymp n^2 .
\]
No two physical roots have the same \(p\)-class.

For a four-root block let \(t=\sum_i\varepsilon_i x_i^3\), with sign pattern \(+--+\). There is a realization with \(\gg n^6/r^6\) actual ordered pairs of blocks having all the following properties:
1. The eight raw roots and their scores are pairwise distinct even up to sign modulo \(p\); both block carries vanish modulo \(p\).
2. At \(q\) each block separately has four nonzero, pairwise distinct score classes up to sign, and nonzero derivatives. One may require its two \((T,\Phi)\) shore Jacobians to be units as well (for cubes this is implied by the individual nonzero and raw-distinct requirements).
3. In the four corresponding positions \(x_i'\equiv x_i\bmod r\). Both carries vanish modulo \(r\), and they **agree modulo \(r^2\)**. Consequently
   \[
     \sum_i\varepsilon_i\,3 x_i^2 (x_i'-x_i)/r\equiv0\bmod r
   \]
   is a genuine divided first-order jet.
4. Both literal carries are nonzero and they are **unequal**. With any fixed sufficiently small \(\eta>0\), one may require all pairwise raw gaps to be \(\gg M n^{-\eta}\), and any fixed bounded menu of nonzero real-scalar forms of the eight cubes to have magnitudes \(\gg M^3 n^{-\eta}\). Each such form has a nonzero fixed integer coefficient at some labeled position; it is not a form chosen to fit the unknown octuple. Taking the two carries and their difference in this menu in particular forces long real carries and a long discrepancy.

Since \(n^6/r^6=n^{6-6\rho+o(1)}\) exceeds \(n^5\), this is an actual physical obstruction to a fifth-scale upper for the local-only count.

## 2. Count and exactly where literal equality fails

Cubes permute \(\mathbb F_p\). Specify three free modular **scores** on each of the two blocks and determine the last by its signed sum zero. There are \(p^6\) choices before deleting \(O(p^5)\): equality or opposite signs of any two scores, and vanishing of any score, are proper linear equations on the six free scores. Thus there are \(\gg p^6\) clean potential ordered pairs. Their eight labels at \(p\) are different, so the eight random CRT digits are independent.

For each such fixed pair the \(r\)-low parts of its corresponding positions agree with probability exactly \(r^{-4}\). The four shared lows give \(t\equiv0\bmod r\) and unit/sign-clean \(q\)-scores with probability \(\gg r^{-1}\): cubes permute the units modulo \(q^k\) because \(q\equiv2\bmod3\), three free unit scores determine the fourth, and \(O(q^2)\) of the \(q^3\) triples modulo \(q\) fail an individual unit or cleanliness test. Each admissible triple lifts freely in its three low positions, with the fourth root determined. If an additional conventional finite menu of smooth secant degeneracies is to be excluded, it costs \(O(q^2)\) residue profiles by the usual bounded complementary-projection argument; it does not change the probability exponent. This statement concerns fixed prescribed feature menus, not arbitrary low-degree conditions containing the entire score variety.

Given those lows, the eight next \(r\)-digits are still independent and uniform. In the congruence \(t'-t\equiv0\bmod r^2\), division by \(r\) produces one linear equation in them with at least one unit coefficient modulo \(r\), because the small-prime derivatives are units. Its conditional probability is exactly \(1/r\). Thus the expected modular count before choosing the larger \(j_a\) is \(\gg p^6/r^6\).

After these residue choices, the \(j_a\) remain independent. For each marked pair, fix seven of its eight large digits: literal \(t=t'\) can hold for at most one last digit, since the cube of that positive root strictly increases. Thus the conditional exceptional fraction is at most \(1/J\). For a fixed coefficient of any nonzero scalar form in property 4, changing that last digit changes the form by at least \(c M^2 B\asymp M^3/J\). Its conditional probability of falling in the proposed short interval is \(O(n^{-\eta}+1/J)\); the same proof with linear growth handles an ordinary raw gap. The union of the bounded menu of failures is negligible. This shows a realization with the claimed number of true **false** octuples, without needing to assume any scalar eighth theorem on the random support. It does not construct a scalar counterexample or an extremal support.

## 3. Additional dispersion that does not recover literal equality

At \(p\), the native three-code \((C,A_1,A_2)\) has at most \(36\) states per code because its upper and lower actual root-pair residue fibres are each at most six and each raw residue has exactly one representative in this model. Its full raw modular count \(f_p\) has mass \(\le p^3\) and \(\|f_p\|_2^2\ll p^3\), for any chosen subset after masks. Refining by other deterministic actual **single-record** observables does not increase this last square. For any prediction set in the difference group with density \(O(1/p)\) and unnormalized nonprincipal Fourier kernel \(O(p)\), the positive pair count in the full native parent is therefore \(O(p^5)\). This follows directly by the same finite Fourier identity as the [physical projective-direction bound](support-asymmetric-native-prime-projective-directions.md), and includes its nondegenerate projective curves, as well as the fixed degree spectral graph cases with their stated hypotheses.

The small-prime residue supplies at most \(r\) local cells \(\omega=t\bmod r^2\) with \(\omega\equiv0\bmod r\); within a fake pair the two values of \(\omega\) agree. Even if the menu of \(L\) such predictions depends on the realized \(A\) and on this common **local** cell, their total captured fake count is at most \(O(L\,r\,p^5)\), by bounding in the native parent for each menu separately. Thus for \(\rho<1/7\) one may simultaneously escape \(L\le n^{1-7\rho-\zeta}\) such predictions per local cell, for any fixed \(\zeta>0\). This is a worst-case bound for menus made after the sample, but a curve chosen anew for each ordered pair is not a menu in this sense. The common local cell is not a **literal** \(p,q,t\) label: this obstruction does not justify substituting a \(t\)-dependent coefficient between the two actual different carries. It illustrates precisely why local dispersion on these coordinates is not a stand-alone completion of the scalar result.

## Regression

Run [support-crt-local-false-carry.js](../experiments/support-crt-local-false-carry.js). It uses \(p=47,r=q=17\) and actual roots \((199,62,1375,1350)\), \((1287,351,1664,4835)\) in the interval of length \(p r^2=13583\). All first-prime labels and second-prime matched/regular data, including the divided jet, are verified. Nevertheless their literal carries are \(-131592104\) and \(110509943283\), with difference \(8145589\,p r^2\). This exact small fixture checks the local/equality distinction; the asymptotic obstruction is the positive CRT construction above.
