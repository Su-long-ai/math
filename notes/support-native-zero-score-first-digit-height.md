# The critical physical height forces active first digits on old zero-score primes

This is a native fixed-class cut, not an independent prime supplier. It quantifies one reason the [exact progression obstruction](https://github.com/Su-long-ai/math/blob/5519ba11d8245d28f2327cf064a4748d1e10111c/notes/support-full-conductor-signed-native-progression-obstruction.md) cannot be imported at \(M\asymp n^2\). It also gives a modest actual second-moment refund for the large inert zero-residue branch of the original matching.

Take \(f(x)=x^3\) and the original squarefree conductor matching at \((D,s)\), with the actual root units and score isolation, and \(S_i=x_i^3+y_i^3=s_0+D q_i\). Let \(D_0\) be the product of primes \(p\mid D\) with \(p\equiv2\bmod3\), \(p>3\), and \(p\mid s\). For every such prime \(y_i\equiv-x_i\) by the cube permutation, and the true cofactor \(x_i^2-x_i y_i+y_i^2\equiv3x_i^2\) is a unit. Consequently, writing \(h_i=x_i+y_i\), one has the exact assertion
\[
      v_p(S_i)=v_p(h_i)\ge1\qquad(p\mid D_0).
\]
In particular \(D_0 Q_i\mid h_i\), where \(Q_i\) is the product of the p in \(D_0\) of valuation at least two on the actual score \(S_i\). Since \(0<h_i\le2M\), the product of the actual first-digit-active old primes is at least
\[
     \prod_{\substack{p\mid D_0\\v_p(S_i)=1}} p
                  =D_0/Q_i\ \ge D_0^2/(2M).
\]
Similarly all products of higher valuation layers must fit inside the same physical h. For example if \(M\le n^{2+o(1)}\) and \(D_0\ge n^{1+\theta}\), an actual edge has a product \(n^{2\theta-o(1)}\) of such primes. This is a statement on literal scores, not a particular residue representative \(s_0\) of the quotient.

Because \(k=\omega(D)=O(\sqrt{\log n})\), one can partition an original weighted or unweighted matching by the entire valuation vector capped at 2 at these primes, with \(n^{o(1)}\) classes. If its exact fourth-norm energy ratio \(\|\sum w_i e(\alpha q_i)\|_4^4/(\sum |w_i|^2)^2\) is superquadratic by a fixed power, some actual class has essentially the same power by the fourth-norm triangle inequality and Cauchy. Within that class every surviving edge shares the same actual first-active product; no modular relative-independence is assumed. For fixed p in it the first quotient digit satisfies the genuine norm readout
\[
             S_i/p \equiv 3x_i^2(h_i/p)\pmod p,
\]
with both sides units; thus a quadratic-character equality compares the true linear digit of \(q_i\) with \(h_i/p\) on the actual edges. This is not a contradiction on its own; a subpower number of quadratic bins can still support artificial score progressions.

## A real second-moment refund

For a threshold \(H>0\), the unweighted second moment over the actual conductor dictionary family in the branch \(D_0\ge H\) is bounded by
\[
 \sum_{\substack{D,s\\D_0\ge H}} m_{D,s}^2
        \ \ll L\left(\frac{M}{H} E_2(A)+n^2\,\#\{D\}\right),
\]
where \(E_2(A)\) is the ordinary additive energy of the physical root alphabet. To prove this expose both true pairs. A nonzero difference of their actual scores leaves only \(L\) possible D names by the true divisor count. Their two true pair sums h,h' must have \(\gcd(h,h')\ge H\). On \(1\le h,h'\le2M\) this symmetric relation has degree \(O(LM/H)\) at each h: sum \(\lfloor 2M/g\rfloor\) over divisors \(g\mid h,\ g\ge H\). Its sum against the true raw score multiplicities \(r_{A+A}(h)r_{A+A}(h')\) is therefore at most \(O(LM/H)\sum_h r_{A+A}(h)^2\) by Schur, even before restricting the two true palettes. Equal exact cubic sum scores use the elementary divisor bound and total \(L n^2\) per D. This proves the actual count and retains the original exterior multiplier D if one subsequently multiplies by its known maximum.

With the [verified hereditary raw diffusion](https://github.com/Su-long-ai/math/blob/363f40dfd45da8c95f867a9afa810f33eb312f84/notes/original-hereditary-raw-energy-diffusion.md), \(M\le n^{2+o(1)}\), \(H=n^{1+\theta}\), the first term is \(O(L n^{4-\theta-2\delta/11})\) on the scalar-optimizing set with excess exponent \(\delta\), rather than the unrestricted \(n^4\). The statement does not bound the whole fourth matching moment by its second moment, nor assert that the actual forced matching is in this branch. In particular unit score residue classes are outside this cut; the full scalar theorem remains open.
