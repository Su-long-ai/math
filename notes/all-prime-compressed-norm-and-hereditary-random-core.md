# Divisor-thin true compressed chords across all strides, and a hereditary random-core cut

Write \(P(x)=ax^3+bx^2+cx+d\in\mathbb Z[x]\), \(a\ne0\) fixed, and let \(C\subset[1,M]\) have \(N\) actual roots and injective \(P\) on \(C\). For every positive integer \(p\), define
\[
 D_p(C)=\{(P(x)-P(y))/p:x\ne y,\ x,y\in C,\ p\mid x-y\}.
\]
Thus the notation includes actual root congruence and not merely score congruence. For pure cubes at primes \(p\equiv2\bmod3\) these coincide.

## A norm with no fixed-stride assumption

For any fixed nonzero integer \(t\), the total number of triples \((p,x,y)\) contributing \(t\) to the above sets, *summed over all positive integer strides \(p\)*, is \(O_{P,\epsilon}(M^\epsilon)\). No prime restriction or primality averaging is used.

Indeed \(h=(x-y)/p\ne0\) divides \(t\), and by the cubic divided difference identity
\[
 12a\,t/h-(12ac-4b^2)=(3a(x+y)+2b)^2+3(ahp)^2.\tag{1}
\]
For fixed \(t,h\), the right hand side is positive for any actual contribution. The norm has size \(O_P(M^2)\), since \(t/h=(P(x)-P(y))/(x-y)\). For \(U^2+3V^2=L\), write \(U+V\sqrt{-3}\) in the maximal order of \(\mathbb Q(\sqrt{-3})\). Its ideal has norm \(L\), which gives at most \(\tau(L)^2\) possibilities by prime ideal factorization; each has at most six associates. The norm coordinates \(U,V\) fix \(p=V/(ah)\), \(x+y=(U-2b)/(3a)\), and \(x-y=hp\). Summation over the signed divisors \(h\mid t\) proves the assertion, since \(t=O_P(M^3)\).

For \(N\ge M^\nu\) with a fixed \(\nu>0\) and primes \(p\) in a fixed interval comparable to, but bounded away from, \(N\) from below (e.g. \(N/10\le p\le N/5\)), Cauchy--Schwarz gives \(\gg N\) non-diagonal root matches per prime. Consequently \(\left|\bigcup_pD_p(C)\right|\gg_{P,\epsilon,\nu}M^{-\epsilon}N^2\), absorbing the logarithm in the prime count. This is a common **normalized** cardinality, stronger than divisor-thin raw scores \(p t\) at one fixed prime. It does not control \(|2D_p(C)|\) separately, since different blocks have different normalizing multipliers and enter actual folds as \(pD_p(C)\).

## Exact deterministic criterion at one prime

Fix \(p\le N/2\) and pair disjoint actual roots independently inside each root class mod \(p\); this gives a matching of \(m\ge(N-p)/2\ge N/4\) oriented chords, each nonzero in score. Use the multiset of their normalized scores \(T_p\). Let \(B_p(C)\) count ordered quadruples of *arbitrary* p-marked oriented chords with all eight endpoints distinct and normalized equality \(t_1+t_2=t_3+t_4\). This is an ordinary genuine integer equality, not a congruence. Then
\[
 E_+(T_p)\ll_{P,\epsilon}M^\epsilon N^2+B_p(C).
\]
To see this, in the matching a repeated endpoint implies a repeated edge. Any four slots involving at most two distinct edges have \(O(N^2)\) choices. With exactly three distinct edges, one is repeated, and the other two have nonzero coefficients; choosing two edges, the third is fixed at a scalar value and has at most \(M^\epsilon\) lifts. This uses the elementary binary cubic-difference divisor bound (also a consequence of (1)); a zero prescribed scalar has no lift by injectivity. Four distinct matching edges have eight distinct endpoints, hence are covered by \(B_p(C)\). Cauchy and disjoint representative lifting now give, for \(S=P(C)\),
\[
 |3S-2S|\ \ge\ |S\bmod p|\ |2T_p|
 \ \gg_{P,\epsilon}\ |S\bmod p|\,\frac{N^4}{M^\epsilon N^2+B_p(C)}.\tag{2}
\]
For the first inequality use one genuine score per occupied residue and add \(p\) times any element of \(2T_p\). Distinct residue labels or distinct exact scores yield distinct sums.

For most primes \(p\asymp N\), one has \(|S\bmod p|\gg N/\log N\), uniformly for the actual \(C\) and any chosen dyadic scale comparable to \(N\). Indeed score collisions modulo \(p\) sum over the prime range to \(O_{P,\nu}(N^2)\) since each nonzero difference is polynomial-height and has only \(O_{P,\nu}(1)\) such prime divisors. Markov and Cauchy give the stated lower bound on, say, three quarters of the primes, increasing an absolute constant. Thus any small-fold obstruction \(|3S-2S|<N^{3-\delta}\) forces \(B_p(C)\gg N^{2+\delta}/\log N\) on this large fraction, provided the divisor loss is smaller than \(\delta\). This specifies the needed *endpoint-disjoint* residue-stride mean, not the full modular moment including repeated roots.

## This obstruction is impossible for every large subset of a random input

Let \(M\asymp n^2\). Sample \(A\) uniformly without replacement as an \(n\)-subset of an interval of length \(\asymp M\) inside \([1,M]\) on which \(P\) is injective (e.g. \([M/2,M]\) for sufficiently large \(M\)). For every fixed \(\kappa>0,\eta>0\), with probability \(1-o(1)\), **every** \(C\subset A\) with \(N=|C|\ge n^{4/5+\kappa}\) satisfies
\[
 |3P(C)-2P(C)|\gg_{P,\kappa,\eta} M^{-\eta}N^3.\tag{3}
\]
One can take the exceptional probability to decay as a fixed power of \(n\) after shrinking \(\kappa\). This statement is hereditary and so holds for a set that is selected using the sampled roots and all their scores. It is not a result for arbitrary \(A\).

For a fixed \(p\le M\), the number of ambient 8-distinct tuples counted by \(B_p\) is at most \(M^\epsilon(M^2/p)^3\): choose three actual \(p\)-matched chords then complete the fourth true binary nonzero difference by divisors, even allowing nonmatching completions for this upper bound. If its prescribed difference is zero there is no completion on the injective interval. Uniform sampling admits each ordered 8-distinct tuple with probability \((n)_8/(|\mathrm{ambient}|)_8\ll(n/M)^8\). Hence
\[
 \mathbb E[B_p(A)]\ll_{P,\epsilon} M^\epsilon n^4/p^3.\tag{4}
\]
Use \(O(\log n)\) dyadic scales \(R\) and prime intervals \([R/10,R/5]\), with \(R\le N<2R\) and \(R\ge n^{4/5+\kappa}/2\). On each scale (4) is \(\ll M^\epsilon R^2n^{-5\kappa}\). The expectation of the mean over its primes has the same bound. Markov and the logarithmic union bound show that simultaneously for all those scales the mean of \(B_p(A)\) is \(o(R^2)\), except with polynomially small probability, choosing \(\epsilon\) small relative to \(\kappa\). Therefore on most primes \(B_p(C)\le B_p(A)\le R^2\), regardless of how \(C\) was selected. Intersect this prime set with the large-residue-image set for each \(C\), invoke (2), and absorb logarithms in \(M^\eta\). This proves (3), refuting a bounded-fold small core in the same random regime. Establishing any comparable deterministic control of \(B_p(C)\) for arbitrary cores remains open.
