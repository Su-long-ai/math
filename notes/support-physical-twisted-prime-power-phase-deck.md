# Twisted and mildly incomplete physical prime-power phase decks

**The unrestricted scalar cubic eighth moment is OPEN.** This extends the [middle-digit receiver](support-physical-prime-power-middle-digit-cubic-receiver.md) to a genuinely larger unbalanced carrier family: **every nested prime-power axis can have its own unit multiplier**, and a small fixed proportion of the nested tests may be absent. There is no deduction of such a carrier from ordinary low doubling. The arguments apply to the same actual scalar cubic roots and the same physical frequency set.

## 1. Arithmetic extension: nested arcs, not a common digit multiplier

Use \(B=L^2=p^{2m}\), \(R=p^r\mid B\), and replace the digit pattern of the original receiver by tests
\[
                 \left\|\frac{\lambda_i Q(x)}{RB^i}-c_i\right\|
                       \le H/B,\qquad 1\le i\le d,           \tag{1}
\]
with arbitrary independent integer multipliers \(\lambda_i\) prime to \(p\), arbitrary real centers \(c_i\), and \(H\le L^{1+\theta}\) for a sufficiently small fixed \(\theta>0\). A fixed small set of indices may be omitted. Given a lower output prefix modulo \(RB^{i-1}\), each test restricts the new output digit, after multiplication by \(\lambda_i\) and an ordinary translation, to \(O(H+1)\) consecutive residues mod \(B\). Multiplication of an output by a unit and addition of an exact constant simply alter the supplied \(\lambda_i,c_i\). If an output is known to be of the form \(b+p^w z\), all tests above that level are exactly tests on \(z\), at the divided moduli and with new centers \(c_i-\lambda_i b/(RB^i)\). No common unit or compatibility between the different centers is asserted.

Use the same derivative decomposition \(Q'=c_0+p^w R_1\), unit conditions, \(j,\ell,R,s\), and true split \(x=a+RB^j y\) as in the original receiver. If \(y,y'\) are both in the physical low-part bin, for each live original index \(j+i\) with \(1\le i\le j\), subtract the corresponding inequalities in (1) and use Taylor. This gives
\[
              \left\|\frac{\lambda_{j+i}(y-y')Q'(a)}{B^i}\right\|
                         \le 2H/B .                         \tag{2}
\]
This is directly the triangle inequality in the actual circle, and requires neither digit carry independence nor a common multiplier at two different places. Partition \(y\) mod \(p^s\), write the true normalized difference \(y-y'=p^s B^u b\), and subtract the known part \(p^s b c_0\) **after** division by \(B^u\). Divide by \(p^{s+w}\) exactly as before. At every matching active index, \(bR_1(a)\) now has a test at the same mixed modulus \(RB^i\) as \(Q(a)\), but with the genuine inherited multiplier \(\mu_i=\lambda_{j+u+v+i}\), where \(v=(w+s+r)/\log_p B\). The tests with indices beyond the available range are not used.

The true line slope is therefore \((\mu_i/\lambda_i)\,bR'_1(a)/Q'(a)\bmod B\) rather than a common slope. Declare the **base slope** bad if some unit ratio from the supplied multiplier list sends it into the ordinary short-vector bad palette. There are at most \(O(d^2 L^{3\eta})=L^{3\eta+o(1)}\) bad base slopes: for each ratio multiplication is a permutation modulo \(B\). The badness test is fixed before choosing the actual difference, and covers every possible shift \(u\). Since \(R'_1/Q'\) is still an actual unit, the radix tree argument forces one actual nonzero \(h\) good **on all its matching active digits** whenever the \(y\)-bin is rich. This avoids choosing a separate \(h\) adapted to each middle digit.

At a jointly active good digit, the true line in the two multiplied output coordinates meets the width-\(O(H)\) square in \(O(L^{1+3\theta-\eta})\) points by the same determinant-\(B\) row count: there are \(O(L^{2\theta})\) rows and at most \(O(L^{1+\theta-\eta})\) choices per row. At a single active first test the cost is \(O(L^{1+\theta})\), and at an omitted first test use \(B=L^2\). Relative to the proof of (2) in the original note, width expansion thus changes log-base-\(L\) counts by \(O(\theta(j+\ell))\). Omitted tests change them by \(O(D_\mathrm{miss})\), where \(D_\mathrm{miss}\) is the number omitted in the *original* list (it loses at most twice that many matching line tests and at most that many first-only tests). The original power margins \(\gg_\gamma j\) survive when \(\theta\) and \(D_\mathrm{miss}/j\) are sufficiently small in \(\gamma\). A valid rich \(y\)-bin size before the slope step is at most \(L^{(1+\theta)\ell+O(D_\mathrm{miss})}\) by its true first \(\ell\) post-prefix tests, or \(L^{2+(3\eta+o(1))\ell}\) in the entirely bad tree.

All valuation reductions of the original prime-power theorem remain exact for (1), because multiplication by a fixed unit, addition of a true offset, and division by a prescribed \(p\)-power have already been checked directly. In the high-valuation linear branch the residue count at depth \(a=\log_p(p^a)\) is \(M^{o(1)}L^{O(D_\mathrm{miss})}p^{(1+\theta)a/2}\) by the actual unit linear map; its original \(M^{11/25}\) margin absorbs these losses. In the other branches \(d/j=O_{\varepsilon_0,C_0}(1)\), so a sufficiently small **fixed proportion** of missing original tests is allowed. This proves the same \(M^{1/2-c}\) result for (1) at \(q=B^d\ge M^{5/2+\varepsilon_0}\) under the same good-prime hypotheses as before.

The local unit-unit case with \(R=1,w=0\) also works for any square \(B=L^2\), not necessarily a prime power: all normalizations are by whole powers of \(B\), and the slope count uses the gcd, not prime-field uniqueness. It then requires \(\gcd(Q'(x)Q''(x),B)=1\) on the actual counted roots, \(\gcd(\lambda_i,B)=1\), and \(B^d\) larger than \(M^2\) by a fixed power, with the same polynomial upper bound and radix-size range. There is no composite-radix claim for the other valuation strata.

## 2. Genuine physical unbalanced carriers

In the good prime-power range and \(M\asymp n^2\), consider a physical real phase carrier
\[
 \bigcup_{0\le z_i<L_i}
 \left(\beta+\sum_{i\in J}\frac{\lambda_i z_i}{B^i}+I\right),
 \qquad |I|\le B^{-d},\quad L^{1-\theta/2}\le L_i\le B .
\]
Here \(J\subseteq\{1,\ldots,d\}\) omits at most the permitted small proportion. The coefficients are independently chosen units; the underlying box is **proper** because the smallest \(B\)-adic valuation of a difference between two tuples cannot be canceled by the others, and the nonzero factored coefficient difference has absolute value less than \(B\). There is no added p-adic model of the scalar sum: the given phases are actual points on its full circle.

Average over the one common real offset in \(I\). If a fraction \(n^{-o(1)}\) of the nominal (here actual) measure were at amplitude \(n^{1-o(1)}\), positive padded Fourier expansion as in the original phase receiver would retain \(n^{2-o(1)}\) actual pairs with
\(\|\lambda_i(P(x)-P(y))/B^i\|\ll W/L_i\) at every supplied direction. Here \(W=L^{o(1)}\). Fix one actual \(y\); its at least \(n^{1-o(1)}\) actual counterparts satisfy arithmetic condition (1), with \(H\le L^{1+\theta}\), a contradiction. The real formula also allows extra carrier axes: if the full box is proper and a substantial fraction of its average over the indices and the common offset is high, first fix the extra axes at one favorable choice. This changes only the common offset, not the witnesses or the normalized density.

One can further allow basis conductors \(B^i/p^{s_i}\) with \(0\le s_i\le\theta_1\log_p L\), for sufficiently small fixed \(\theta_1\), on a supplied **proper** physical box. Indeed the resulting arc test is a preimage under multiplication by \(p^{s_i}\); it is a union of at most \(p^{s_i}\) arcs at denominator \(B^i\), each of no greater width. There are at most \(L^{\theta_1 d}\le M^{O_{C_0}(\theta_1)}\) combined choices of target arcs, small enough to absorb into the fixed power margin. This is an actual conductor band around the regularly spaced \(p\)-adic scales, not a generic low-doubling inference or proof of an unrestricted carrier theorem.

[Exact regression](../experiments/physical_twisted_prime_power_phase_deck.py) checks the genuine difference with independently varied multipliers, index shift, true mixed-digit affine slopes, and properness of the physical box on an actual integer phase grid.
