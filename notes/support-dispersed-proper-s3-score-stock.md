# Dispersed proper \(S_3\) quartet scores at two growing primes

This is an obstruction to a **direct** inference from the modular three-way law to capture by a short progression of true four-root scores. It gives \(n^{3-o(1)}\) distinguished original proper words, not an eighth-moment excess. In contrast to the [old same-score independent clique](https://github.com/Su-long-ai/math/blob/fb25bfb5284999732ed3ff2332bf21949e5ee8ed/notes/support-positive-s3-clique-polynomial-height-witness.md), the new records have many different actual scores, and the same marked stock has the full **two-growing-prime** product law. There is also a literal sixteen-root test with two different integer scores. No implication about an alleged \(n^{5+\delta}\) mass that actually uses its excess is refuted.

**Statement.** For the fixed pure cubic there are actual alphabets \(A\) of cardinality \(n\) and height \(\asymp n^2\), and marked sets \(\Omega\) of at least \(c n^3/\log n\) original proper positive eight-root words, with the following properties.

1. Every word is genuinely \(S_3\) over \(\mathbb Q\), with no repeated raw root and no proper zero signed subsum.
2. For essentially every ordered pair of different primes from any power-size dyad \(P\asymp n^\alpha\) with \(0<\alpha<1/2\), the actual differences on these same marked words have joint Frobenius type distribution \((1/6,1/2,1/3)^{\otimes2}+o(1)\), for split, linear times irreducible quadratic, and irreducible cubic. More generally one may use two different such scales with product \(pq=o(n)\) by a power.
3. Every integer AP of length at most \(n^2\) and arbitrary step captures at most \(L n^{5/2}\) **occurrences** of those marked words' true common scores, \(L=n^{o(1)}\). In particular no such progression, or union of \(n^{1/2-\epsilon}\) such progressions, retains a fixed positive fraction of this stock. The [actual whole-moment AP upper](../checkpoints/original-heavy-score-layers-in-arbitrary-progressions.md) is not contradicted: it is an upper on all words, whereas this is an explicit smaller distinguished family.

## 1. Exact reflection on a rational isotropic quadratic lattice

Use
\[
 a=(1,12,-9,-10),\qquad b^0=(19,12,11,10),\qquad
 Q(b)=\sum_i a_i b_i^2,\qquad L_0=\sum_i a_i^2 b_i^0=3638.
\]
Then \(Q(a)=1+1728-729-1000=0\), \(Q(b^0)=0\), and the associated bilinear pairing of \(a,b^0\) is \(L_0\ne0\). Two explicit integral vectors orthogonal to both are
\[
 e_1=(180,-12,8,9),\qquad e_2=(0,5,80,-72),\qquad
 Q(k e_1+\ell e_2)=L_0(9k^2-30\ell^2).
\]
Let \(m\) run over primes in \([N,2N]\) with \(m\equiv1\bmod 9240\), where \(9240=120\cdot77\). At these primes \(30\) is a quadratic residue, so \(9k^2-30\ell^2\equiv0\bmod m\) contains a genuine line. For any fixed small \(\eta>0\) it contains \(\gg_\eta m\) distinct integer vectors in the box \(|k|,|\ell|\le\eta m\): put representatives of its \(m\) points into \(O_\eta(1)\) square cells and subtract one anchor from all points in the largest cell. This is a true lattice lower, no unproved equidistribution in a two-dimensional box.

Set
\[
 w=154(k e_1+\ell e_2),\quad v=-Q(w)/(2mL_0),
 \qquad b=m b^0+v a+w .
\]
The recorded \(v\) is an actual integer multiple of \(77\), since \(m\mid 9k^2-30\ell^2\) and \(154^2/2\) is an integer multiple of \(77\). Orthogonality gives \(Q(b)=0\) and two useful **true** identities:
\[
              b\equiv b^0\bmod77,\qquad \sum_i a_i^2 b_i=mL_0 .
\]
With fixed sufficiently small \(\eta\), \(b\) is as close to \(m b^0\) in relative sup norm as desired: \(w=O(\eta m)\) and \(v=O(\eta^2m)\) with fixed constants. Distinct lattice points give distinct \(b\)'s because the orthogonal projection onto the \(e_1,e_2\) plane recovers them; distinct \(m\)'s are distinguished by the last displayed exact linear reading. The prime number theorem for the one fixed progression yields \(\gg N^2/\log N\) actual centers, at most \(O(N)\) per \(m\).

Choose integer \(u>0\) in a fixed interval \([\gamma m,2\gamma m]\) with \(\gamma\) small and \(u\equiv3\bmod77\). Set
\[
 X=b+u a,\qquad Y=b-u a,\qquad s=\sum_i b_i^3+3mL_0 u^2.
\]
Both four-root scores really equal \(s\): the odd terms of the reflected cubic totals are \(3uQ(b)+u^3\sum a_i^3=0\). All eight roots are positive and distinct, since different indices have separated \(b_i/m\) near the four distinct \(b_i^0\), and the two members of the same index differ by \(2u a_i\ne0\). The coefficient \([Z^3](P_X-P_Y)=12u\) does not vanish as an integer. The raw data recover \((b,u)\), so different constructions do not merely give multiple codings of one ordered word.

For a candidate proper signed zero subsum, the coefficient of \(u^3\) is \(\sum_i m_i a_i^3\), where \(m_i\in\{0,1,2\}\) counts selected slots of either side at index \(i\). If this vanishes then all \(m_i\) are equal: reduction modulo 9 gives \(m_1=m_4\), and division of the remaining identity by 27 gives \(64m_2=27m_3+37m_4\), forcing all equal in this range. Empty and whole words are excluded, so the only case is \(m_i=1\) for all \(i\). Its constant term is a sum of the four \(b_i^3\) with signs, nonzero since \(b_1^3>\sum_{i>1}b_i^3\) in the chosen real neighborhood. Thus each proper signed subword excludes at most three \(u\)'s per true \(b\). After this constant loss there are \(\gg N^3/\log N\) proper marked words. All raw roots are \(O(N)\); take \(N=\lfloor c_1 n\rfloor\) with fixed small \(c_1\) and put them in \([1,n-1]\subset A=[1,n-1]\cup\{n^2\}\). The proof makes no claim about unmarked words on this padded alphabet.

## 2. The same words and the same primes

For fixed actual \(b\), the monic normalization of the genuine difference cubic is
\[
        \frac{P_X(Z)-P_Y(Z)}{12u}=g_b(Z)+u^2 h_b(Z).
\]
The coefficients have fixed denominators, \(g_b\) is monic cubic and \(h_b\) is linear of leading coefficient \(-157\). At \(b=b^0\) this is
\[
 Z^3-46 Z^2+(677-157u^2)Z+3200(u^2-1).
\]
At \(u=3\) modulo 7 it factors into a linear and irreducible quadratic, and modulo 11 it is irreducible. These are the types of each of the actual words since \(b\equiv b^0,u\equiv3\bmod77\) and \(12u\) is a unit at both these primes. Thus the actual rational difference cubic is irreducible and its nonzero discriminant is nonsquare, proving genuine \(S_3\).

The parameter-\(u\) family has the stronger geometric condition uniformly outside the divisors of fixed-height data. At \(b=b^0\) modulo 11 the root of \(h_b\) is \(7\), with \(g_b(7)=2\), so the resultant remains nonzero for **every actual center**. At \(b=b^0\) modulo 7 the discriminant at \(u=0\) is \(5\), so it also stays nonzero for every center. At all remaining primes after excluding these two nonzero integers and the fixed constants, \(-g_b/h_b\) has a simple pole over the algebraic closure. This makes \(g_b+u^2h_b\) irreducible as a quadratic in \(u\) over the rational function field in \(Z\); coprimality and its being monic in \(Z\) give geometric irreducibility as a cubic in \(Z\) over the function field in \(u\). Its discriminant is a genuine cubic in \(u^2\) (fixed leading \(4\cdot157^3\)), with nonzero constant. Hence it has an odd-multiplicity nonzero root in the \(u^2\) variable; its lift to \(u\) makes it geometrically nonsquare. The geometric splitting group is therefore \(S_3\). The excluded integers have polynomial height uniformly in the true \(b\).

For each such good prime apply the ordinary finite-field Chebotarev theorem to this six-sheeted splitting curve. It gives type counts \(p(1/6,1/2,1/3)+O(\sqrt p)\) in \(u\bmod p\): the branch locus is contained in the roots of the degree-six discriminant and infinity, and \(p>3\), so tame Riemann–Hurwitz bounds the genus uniformly. See e.g. [Ferraguti–Micheli, Theorem 2.2](https://arxiv.org/pdf/1805.03097#page=5#page=5), in the geometric-constant-field case. At two good distinct primes the real \(u\) interval restricted to its fixed class modulo 77 is equidistributed modulo \(pq\) up to aggregate relative \(O(pq/N)\). The \(O(1)\) deleted properness exceptions per \(b\) cost \(O(1/N)\) there. For a fixed true \(b\) the forbidden polynomial-height nonzero integers meet only \(O(1)\) primes in a fixed power dyad; averaging their actual weight over the prime bank and Markov gives the asserted typical-pair result. This is a statement on the same marked words, not comparing a separately chosen modular or integer sample.

## 3. Uniform short progression obstruction on true scores

Fix an arbitrary AP of length \(W\le n^2\), offset \(B\) and integer step \(q>0\) (reverse a negative step). Marked scores are \(O(n^3)\), so if \(q\) exceeds that total range the AP can contain at most one true marked score. For each fixed \(b\), \(u\mapsto \sum b_i^3+3mL_0 u^2\) is strictly increasing on its actual interval, so this case costs at most the \(O(n^2)\) centers.

Otherwise \(q=O(n^3)\). Only \(O(1)\) different actual prime names \(m\asymp n\) divide \(q\). Take all their words at a cost \(O(n^2)\), by the \(O(n)\) centers for each \(m\) and \(O(n)\) heads for each center. For every other \(m\) the gcd of \(3mL_0\) and \(q\) is bounded by the fixed \(3L_0\). For a fixed \(b\) the necessary congruence reduces to one quadratic-root target \(u^2\equiv c\bmod Q'\) with \(Q'\gg_f q\). The roots lie in \(L\) classes of precision at least \(\sqrt{Q'}\): at each prime power either a zero target gives the single class divisible by the ceiling half-power, or a nonzero target has even valuation \(2e\) and the remaining unit square root gives at most four classes of modulus \(p^{h-e}\). This accounts for all prime-power and singular residues. On the real interval \(|\partial s/\partial u|=6mL_0 u\gg n^2\), so the AP's real span limits \(u\) to an interval of length \(O(\min(n,qW/n^2))\). Thus each center supplies at most
\[
         L(1+\min(n,q)/\sqrt q)\ll L\sqrt n
\]
marked words in the AP. Summing over true centers, and adding the \(O(n^2)\) exceptional prime-name marks, proves \(Ln^{5/2}\) on the actual marked score occurrences. No perfect balance or approximate count of generic polynomial scores is required.

[Independent GitHub regression](../experiments/support-dispersed-proper-s3-score-stock.mjs) builds nonzero lattice corrections, checks 16 mutually private positive integer roots at **two unequal** exact scores, verifies absence of every proper zero subsum, the true S3 prime certificates, and two complete finite CRT type comparisons. This is a genuine counterexample to extracting short AP capture from the field/type law alone, not to extracting it from a fixed-power excess using additional true moment information.

## 4. A genuine total receiver for overlapping longer tagged progressions

The following is a positive, checkable interface, distinct from inferring score concentration from the type law. On any original alphabet and actual positive stock of total mass \(T_*\), let \(\Pi\) be a dyad of true primes \(\asymp P=n^\alpha\). At each \(p\), allow a library of \(J\) authentic progressions in the true integer common score, of length at most \(W\), **each step divisible by \(p\)**. The rest of each step, the offsets and the lists may be arbitrary and may differ from prime to prime. A word may additionally have to pass any specified actual type test at \(p\). Suppose the bank-averaged accepted fraction is \(\rho\); no unproved probability model for the type test is imposed. For every fixed \(k\ge2\) with \(\rho|\Pi|\) sufficiently large,
\[
                  T_*\ll_{k,\alpha,C}
                          L\,\frac{J^k n^5}{\rho^k}
                      \left(1+\frac W{P^{k-1}n^2}\right).
\]
For \(k=2\), genuine two-prime supplied windows may have **\(P n^2\) terms**, beyond the one-window fifth-scale \(n^2\) budget. Subpower \(J,\rho^{-1}\) give the full fifth-scale conclusion on that stock. This can also be used when the actual prime condition is chosen for each original word and the score capture is certified afterwards within the one list per prime. It does not replace the need to certify a positive capture fraction.

To prove it, for each true accepted word \(\omega\) and each of its \(h_\omega\) accepting primes fix one witnessing progression. Every nontrivial relevant step has polynomial height from its two true feasible levels; if a progression has at most one feasible level it can be replaced by a singleton with step \(p\). Thus a chosen step is divisible by at most \(O_{\alpha,C}(1)\) *other* dyad primes. For this fixed physical word, the number of ordered distinct \(k\)-tuples of accepting primes that have even one such directed cross-divisibility is \(O_k(h_\omega^{k-1})\), because there are only \(O(h_\omega)\) directed bad edges. The same price covers repeated primes. Restrict to \(h_\omega\ge\rho|\Pi|/2\), which retains at least half of the total actual prime incidences; Jensen gives \(\gg_k T_*(\rho|\Pi|)^k\) good \(k\)-incidences on that stock. We never count all individually possible prime labels as independent if they have been selected at the same word.

In any good tuple of chosen progressions with steps \(d_i\), the intersection has step \(\operatorname{lcm}(d_i)\), and \(\operatorname{lcm}(d_i)/d_i\) is divisible by the product of the other \(k-1\) physical primes, by the excluded cross-divisibility. Inside its defined finite interval the intersection therefore has at most \(1+O_k(W/P^{k-1})\) terms. For a fixed ordered prime tuple there are at most \(J^k\) such choices; by the [whole original score progression bound](../checkpoints/original-heavy-score-layers-in-arbitrary-progressions.md#stronger-whole-quartet-bound-n2-consecutive-score-labels-at-any-step-already-cost-only-ln5), their combined full true mass is at most \(LJ^k n^5(1+W/(P^{k-1}n^2))\). The optional type constraints only delete actual words from this upper. Sum over prime tuples and compare the two incidence counts. This argument handles steps chosen independently with unrelated arithmetic factors; it is not an intersection of hypothetical progressions containing surrogate score labels.

The dispersed family in §§1–3 is also a warning at the longer two-prime width: keeping \(W\) in the real window estimate there gives
\[
       \#\{\omega\in\Omega:s_\omega\in I\}
         \ll L n^2\left(1+\sqrt{W/n}\right)
          \qquad(1\le W\le n^3).
\]
Indeed \(\min(n,qW/n^2)/\sqrt q\le\sqrt{W/n}\); prime names dividing the step still cost \(O(n^2)\). Thus with \(W\le n^{3-\epsilon}\) even arbitrary steps and a subpower library capture only a power-small fraction of that mark set, despite its full growing-prime modular type law. The total receiver above must use an actual score-window supply or further information from the fixed-power moment excess; the type proportions alone do not provide either.

[GitHub Actions passed](https://github.com/Su-long-ai/math/actions/runs/48835114687/job/150159657110). The log includes both independent lattice corrections, all sixteen actual roots and both distinct common scores, checks all nontrivial proper signed subwords, and verifies two complete \(101\times103\) CRT type histograms after the fixed 77-class. The finite comparisons are not a numerical proof of geometric monodromy, Chebotarev, or AP occupancy.
