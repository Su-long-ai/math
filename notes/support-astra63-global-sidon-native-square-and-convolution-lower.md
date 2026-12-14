# A global integer Sidon countermodel with native cubic compatibility

**Exact obstruction to an abstract inference, not a cubic counterexample.** The integer score alphabet constructed below has strictly bounded binary representation, fifth-and-higher fixed-fold small growth, and a near-sixth true eighth moment. Its labels are actual distinct integers in critical height; the scores agree with their pure cubes modulo a prespecified native square, or modulo the product of two independent native primes. The integer scoring rule itself differs on almost every letter from any one genuine fixed cubic, even after a common translation. Section 4 also separates a true fifth-scale integral from a near-sixth native grid on the same roots. This strengthens the separate [factorized Sidon digit construction](support-astra63-sidon-digit-projected-spectrum-countermodel.md): there is no claim of a product formula for the new return law.

## 1. A low-growth score chart whose binary readouts are globally Sidon

Let \(\ell\) be an odd prime, \(\ell\to\infty\), take \(r=\lfloor \ell^2/(\log\ell)^2\rfloor\), and put \(N=\ell^r\). Fix any basis of \(\mathbb F_{\ell^r}\) over \(\mathbb F_\ell\). For \(z\in\mathbb F_{\ell^r}\), denote by \(u_i(z),v_i(z)\in[0,\ell-1]\) the ordinary representatives of the coordinates of \(z,z^2\). Set
\[
        Z_i(z)=2\ell u_i(z)+v_i(z)\in[0,2\ell^2).
\]
Choose a power of two \(B\) between \(64\ell^2\log\ell\) and \(128\ell^2\log\ell\). The actual score is
\[
         Y(z)=b_0+\sum_{i=1}^r C_i Z_i(z),\qquad
         C_i=H B^{i-1}+a_i,\quad 0\le a_i<H,
\]
where \(H\) and the integer offset \(b_0\) are chosen below. Since \(C_{i+1}/C_i\ge B/2\), a nonzero relation with each coefficient of size \(O(k\ell^2)\), for any fixed \(k\), cannot vanish: its highest nonzero term dominates all lower ones. This also holds uniformly for \(k\le\log\ell\) with, for example, coefficient bound \(16k\ell^2\). The range only needs to cover fixed \(k\); the growing-order entropy bound below does not use any injectivity of the readout. In particular \(B^r=N^{2+o(1)}\). This is a true integer statement, not something imposed only modulo a prime.

In a two-sum or a two-difference equality the inner radix \(2\ell\) separately recovers the lower digit equality and the higher digit equality: the difference of two lower two-sums (or differences) has absolute value at most \(2\ell-2\). Reducing the two recovered lists of digits modulo \(\ell\) gives respectively equal field sums and squares, or equal field differences and square differences. The field sum and square sum determine the unordered pair, because the characteristic is odd. A nonzero field difference and the square difference determine the ordered pair. If the field difference is zero then the two labels are identical, so their whole integer score gap is zero as well. Thus each true integer two-sum has at most two ordered representations, and each nonzero integer difference has at most one.

For every subset of \(n\asymp N\) retained labels, its score alphabet \(S\) therefore obeys
\[
 T_4\le2n^2,\quad |kS-k'S|\le (O_{k,k'}(\ell^2))^r=n^{2+o(1)}
       \quad(k+k'\ge1\text{ fixed}),\quad
 n^{6-o(1)}\le T_8\le2n^6.
\]
The lower eighth moment is Cauchy on \(4S\); the upper is the fourth moment times the fourth power of the maximum of the exponential sum. Distinctness follows already from the \(z\) coordinates.

## 2. Exactly the same native square, or two independent native primes

Choose any prespecified inert prime \(p\in[N,2N]\) with \(p\equiv2\bmod3\). Set \(D=p^2\), \(H=p\). In the two-prime variant take any two distinct prespecified primes \(p,Q\in[N,2N]\), both \(2\bmod3\), and set \(D=H=pQ\). Take all \(a_i\) independently uniform modulo \(H\). For any two distinct labels, their digit difference vector is nonzero modulo each prime in use: its entries have absolute value \(<2\ell^2\), and \(p,Q>2\ell^2\) eventually. The actual difference \(Y(z)-Y(z')\) modulo a prime \(q\) being used is the corresponding linear form in these independent coefficients. Its probability of vanishing is exactly \(1/q\). Accordingly one may fix the coefficients with \(O(N)\) unordered collision edges in total, even taking the union of the two different prime tests. No average over the choice of the primes is needed.

For any fixed score choose \(b_0\bmod D\) uniformly. Its residue modulo \(D\) is then uniform. On the units, cubing is a permutation in both cases (three is coprime to the order of the unit group). Give every unit score its unique cube root \(x\) with \(1\le x<D\). The unit scores whose cube roots satisfy \(x\ge D/10\) form an absolute positive fraction in expectation. Fix a single \(b_0\) retaining \(\gg N\) such labels. The score differences, and hence the prebounded collision edges, did not change. Turán's elementary independence bound leaves \(n\gg N\) labels sharing no collision edge. Their raw and score residues are injective modulo \(p\), and modulo \(Q\) individually in the second case. In particular the raw labels are distinct and the whole compatibility
\[
                         Y(z)\equiv x(z)^3\pmod D
\]
holds on the same entire retained alphabet. The height of the raw labels is at most \(D\asymp n^2\).

The score width \(\mathcal W=\max Y-\min Y\) is at most \(H B^r O(\ell^2)\), so it is \(n^{3+o(1)}\) in the one-prime-square version and \(n^{4+o(1)}\) in the two-prime version. Here \(r=(2+o(1))\log n/\log\log n\); in particular the score height is also below the usual cubic height. On \(x\ge D/10\) the derivative of any fixed genuine cubic \(f\) has absolute value \(\gg_f D^2\) for large \(n\) and fixed sign. For any one real offset \(c\) and error radius \(A_0\), this gives
\[
 \#\{z: |f(x(z))+c-Y(z)|\le A_0\}
              \ll_f 1+\frac{\mathcal W+A_0}{D^2}.
\]
Thus even the best common affine offset in the score origin cannot turn this construction into genuine cubic scoring on a full-exponent subset. In the one-prime case an exact common-offset match allows at most one root eventually; in the two-prime case it allows at most \(n^{o(1)}\). More generally \(A_0\le n^{5-\eta}\), fixed \(\eta>0\), still allows at most \(n^{1-\min(\eta,1)+o(1)}\). This is a genuine obstruction from physical curvature, not just an arbitrary constant added to all scores. It does not provide a general inverse theorem forcing actual cubic scores into this chart.

## 3. A growing-order lower bound without coordinate independence

For any probability law \(\mu\) on true integer lag scores, let \(W(t)=\widehat\mu(t)\). Suppose the lag has an integer-vector lift \(L_0\in\mathbb Z^r\) with a common homomorphic readout and covariance matrix \(\Sigma\). For \(j\) independent lifts let \(Z=L_1+\cdots+L_j\). Add an independent continuous uniform vector on \([-1/2,1/2]^r\); its translates by integer points are disjoint up to null boundaries, so the differential entropy of the smoothed vector is precisely the discrete Shannon entropy of \(Z\). The Gaussian entropy upper bound and monotonicity of discrete entropy under the readout, followed by Jensen for the collision of the readout, give
\[
 \int |W(t)|^{2j}\,dt
 \ge \left[(2\pi e)^r\det(j\Sigma+I/12)\right]^{-1/2}.
\]
This does not use properness or independence of the coordinates; independence is only between the \(j\) repetitions.

For the law of the physical \(2+2\) score lag on the actual matching octets of this artificial model, use the same coordinate word \(Z_i(z_1)+Z_i(z_2)-Z_i(z_3)-Z_i(z_4)\). Each variance is \(O(\ell^4)\). Hadamard thus yields
\[
 \int |W|^{2j}\gg \exp(-O(r))\,n^{-2} j^{-r/2}.
\]
At \(j=(\log n)^\alpha\) this is \(n^{-2-\alpha-o(1)}\); it does not conflict with a conditional \(n^{-2-c\alpha}\) upper with a small \(c\). In particular fixed-fold low growth is not a growing-order lower of \(n^{-2-o(1)}\). On a genuinely cubic ledger a lift with sufficiently smaller effective log-determinant would supply just the missing lower at the actual growing order, but such a lift is not produced here.

The [finite regression](../experiments/support_astra63_global_sidon_native_hash.py) checks exact field arithmetic, integer Sidon sums and differences, each native modulus and all processed root residues. It is not evidence that an actual cubic obeys the synthetic integer score rule or that the unrestricted moment is resolved.

## 4. The same native moduli can hide a proved true-vs-modular gap

The two variants can be strengthened: for an actual retained \(X\) we can have
\[
 \boxed{\quad T_8(x^3;X)\le n^{5+o(1)},\qquad
 T_8(Y;X)\ge n^{6-o(1)},\qquad
 \frac1D\sum_{a\bmod D}|F_{x^3;X}(a/D)|^8\ge n^{6-o(1)}.\quad}
\]
The left is the true integral; the right is only the listed native grid. This is not a true counterexample to the cubic conjecture. It shows that the native congruences, even with literal pair-Sidon artificial scores and no residue collisions, do not prove true integer conservation.

Use the same field-coordinate labels, but hash all \(2r\) coordinates independently. Let \(A\) be an integer of order \(\ell\log\ell\), take \(B\) of order \(\ell^2(\log\ell)^2\), and \(J\) of order \(r\ell\log\ell\), choosing large fixed constants. Define
\[
 Y(z)=D J\sum_{i=1}^r B^{i-1}(A u_i(z)+v_i(z))
      +\sum_{i=1}^r (a_i u_i(z)+d_i v_i(z))+b_0,
 \qquad a_i,d_i,b_0\bmod D\text{ independent uniform}.
\]
In a fixed word the entire hash part cannot erase a nonzero integer multiple of \(DJ\). The two nested main radices distinguish every fixed signed coordinate sum. Conversely identical coordinate sums and the same number of signed terms give the same actual score even including the hash. As before this gives exact global Sidon behaviour and fixed-fold growth \(n^{2+o(1)}\). The width is \(n^{4+o(1)}\). Most random residue labels are units with cube roots in \(x\ge D/10\), in the quantitative sense that a large but fixed fraction of the draws has at least \(N/2\) such roots. Collision edges modulo the native prime(s) have expectation \(O(N)\).

We bound the expected number of true score equalities with eight distinct raw roots before pruning. Put \(P(z)=(1,u_1(z),v_1(z),\ldots,u_r(z),v_r(z))\). For a fixed ordered eight-label word, write \(k\) for the rank over \(\mathbb Q\) of these eight vectors. Each minor of size at most eight has size \(\ell^{O(1)}\ll p,Q\), so the rank is unchanged over either native field, and any \(k\) rationally independent anchor scores are jointly uniform modulo \(D\). Indeed the corresponding integer minor is a unit modulo \(D\), including in the prime-square case. A dependent label need not be unit; it is ignored unless it has its actual unit cube root. Conditioning on independent score residues never changes the genuine modular cube roots to arbitrary integer lifts.

If the rank \(k_\ell\) over \(\mathbb F_\ell\) is at most five, choose a basis of at most five original anchors. All other vectors lie in its \(\mathbb F_\ell\)-span, with \(\ell^{O(1)}\) choices, so altogether there are \(N^{5+o(1)}\) such words. The only remaining case with \(k\le6\) is \(k=k_\ell=6\). Choose six anchors independent also over \(\mathbb F_\ell\), and choose one of the two remaining labels. Its Cramer coefficients \(c_i\) have numerators and a common denominator of size \(\ell^{O(1)}\), with the denominator chosen to be an \(\ell\)-unit. There are only \(\ell^{O(1)}\) coefficient lists for the two remaining labels. For the first dependent label, the field coordinate identities imply a quadratic equation, in the six anchor values in \(\mathbb F_{\ell^r}\):
\[
          (\textstyle\sum_i c_i z_i)^2-\sum_i c_i z_i^2=0,
      \qquad c_i\text{ reduced modulo }\ell,\quad \sum_i c_i=1 .
\]
This polynomial is not identically zero: a zero polynomial would make all off-diagonal products \(c_i c_j\) zero in odd characteristic, leaving just one coefficient, equal to one, and hence a repeated label. Schwartz--Zippel gives \(O(N^5)\) anchor choices for every coefficient list. Thus rank at most six costs \(N^{5+o(1)}\) even without an expectation.

For rank seven there is just one dependent label among the eight. Fix the values of six independent anchors and keep the one remaining independent anchor and the dependent label as the last pair. A genuine integer equality forces a prescribed true signed binary cube score for this pair. For positive raw roots each such nondegenerate sum or difference has \(N^{o(1)}\) possible pairs by \(x^3\pm y^3=(x\pm y)(x^2\mp xy+y^2)\) and the divisor bound. A zero sum is impossible, and a zero difference repeats a raw root. The free independent score is uniform modulo \(D\), and an actual raw root determines its score residue; thus the conditional probability is at most \(N^{o(1)}/D\). There are \(N^{7+o(1)}\) words of rank seven: choose their seven anchors and the dependent rational coefficient list. Their expected true contribution is therefore \(N^{5+o(1)}\). Rank eight is easier: fix six roots and leave two independent native scores, paying \(N^{o(1)}/D^2\) against at most \(N^8\) words. This gives \(N^{4+o(1)}\).

Markov lets us fix the same hash with \(O(N)\) collision edges, at least \(N/2\) unit high-shell roots, and \(N^{5+o(1)}\) true proper words. Indeed the expected lost proportion from the high shell and nonunits is at most \(1/10+o(1)\); the other two Markov failures can be made arbitrarily small constants. Take an independent set of size \(\gg N\) in the collision graph. Repeated raw roots of this retained set contribute at most \(O(n T_6(x^3;X))=n^{5+o(1)}\): for a cross-shore repetition cancel a common root, and for a same-shore repetition use the multiplier \(F_{x^3}(2\theta)\) bounded by \(n\); the usual true binary sum divisor bound gives \(T_6\le n^{4+o(1)}\). The modulus \(D\) preserves every one of the artificial score equalities on this same alphabet, irrespective of whether it conserves true integers. This proves the displayed separation.
