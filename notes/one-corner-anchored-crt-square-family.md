# Many positive CRT-square completions with one actual corner and exact outer level fixed

For pure cubes, there is a fixed-scale family with
\[
             \gg \frac{M^{1/4}}{pq}
\]
genuine four-root square completions at the same nonzero exact level, at the same two prescribed opposite residue matchings, and with the same first actual corner. All the root residue cells can be prescribed in advance. The level comes from one fixed genuine outer four-root block. Both residue patterns have distinct **unit** rows, every cross gap is long, and the full eight-root equalities can obey the public distinctness and cross-pair exclusions. The example refutes a uniform divisor-size one-corner completion claim. It neither exceeds a putative \(M^\eta n\) completion bound per outer block nor challenges the \(M^\eta n^5\) target.

## 1. A fixed cubic triple with two different CRT pairings

Let \(Q\) be a large power of two, \(L=Q^4\), and \(u=i/Q\in[59/100,3/5]\) with integer \(i\). Put
\[
 b(i)=9i^3Q-Q^4,\qquad
 c(i)=9i^4,\qquad
 d(i)=3iQ^3-9i^4 .
\]
The identity is
\[
 \left(9u^4\right)^3+\left(3u-9u^4\right)^3
                       -\left(9u^3-1\right)^3=1,
 \quad\text{so}\quad c(i)^3+d(i)^3-b(i)^3=L^3.        \tag{1}
\]
For instance the first two cubes expand to \(27u^3-243u^6+729u^9\), which is \(1+(9u^3-1)^3\). On the chosen interval the three size bands are disjoint:
\[
 .848L<b(i)<.945L,\qquad 1.090L<c(i)<1.167L,\qquad
 .633L<d(i)<.680L .
\]
In particular none equals \(L\), and all mutual differences among \(b,c,d\) are of order \(L\).

Take distinct odd primes \(p,q>31\) with roots \(u_p,u_q\) of
\[
                  3u_p^2=1\bmod p,\qquad
             9u_q^4-9u_q^3+1=0\bmod q .
\]
For any fixed \(\alpha,\beta>0\) with \(2(\alpha+\beta)<1\), one can take
\(p\asymp Q^{2\alpha}, q\asymp Q^{2\beta}\): use primes splitting completely in the fixed joint splitting field of these two polynomials, and the [Chebotarev prime asymptotic, quantitative form in Serre §3.2.3](https://www.college-de-france.fr/media/jean-pierre-serre/UPL9140953003901187132_14___Lectures_on_N_X.pdf). At these growing primes discard the finite bad set. Splitting completely is stronger than required; the finite check below only uses the displayed roots. Impose \(i\equiv Q u_p\bmod p\) and \(i\equiv Q u_q\bmod q\), a single CRT class modulo \(pq\). There are \(\gg Q/(pq)\) such \(i\) in the chosen interval.

At \(p\), \(c/L=1\) and \(b/L=d/L=3u_p-1\), a unit different from \(1\) for \(p>3\). At \(q\), \(b=c\), and (1) gives \((d/L)^3\equiv1\bmod q\). Also \(b=c\) is a unit because \(u_q\ne0\). If all three normalized roots coincided at \(w\), then \(w^3=1\) and \(3u_q=2w\), hence \(w=9u_q^4=16w/9\), impossible at \(q>31\). Thus the opposite matchings have distinct unit rows at both primes.

## 2. Fix the actual corner and a genuine outer block

Take one integer \(T\in[10L,11L]\) such that \(a=12T\) is congruent to \(L\bmod p\), to \(d(i)\bmod q\), and \(T\equiv L\bmod31\). These labels depend only on the designated \(i\bmod pq\), not on the individual \(i\). They are consistent by CRT. The four-point block \((a,b(i);c(i),d(i))\) has exact nonzero level
\[
                    \ell=a^3-L^3,
\]
and the fixed outer block \((9T,10T;T,L)\) has this same level since \(9^3+10^3-1=12^3\). Thus the actual ordered CRT square has \(p\mid (a-c),(b-d)\), \(q\mid(a-d),(b-c)\), with no overlap of the two residue rows at either prime. All four of these cross gaps have absolute size comparable to \(L\).

One can also require \(v_p(\ell)=v_q(\ell)=1\). At both primes \(a^3\equiv L^3\) and the derivative in \(T\) is a unit. Avoid its unique bad lift modulo each squared prime while choosing \(T\); the interval still contains an admissible value because \(31(pq)^2=o(L)\). For the variable \(i\), each matched cross gap that vanishes at a prime has nonzero derivative there:
* At \(p\) the normalized gap derivatives for \(a-c\) and \(b-d\) are \(-36u_p^3\) and \(6+12u_p\). The latter would vanish only at \(u_p=-1/2\), inconsistent with \(3u_p^2=1\) for \(p>3\).
* At \(q\) the derivatives for \(a-d\) and \(b-c\) are \(36u_q^3-3\) and \(9u_q^2(3-4u_q)\). If the first vanished, the quartic relation would give \(u_q=-1/3\) and then \(q\mid13\). For the second, \(u_q=0\) is not a root and \(u_q=3/4\) makes the quartic \(13/256\).

Passing from \(u\) to \(i\) and multiplying by \(Q^4\) preserves nonzero derivatives at \(p,q\). Hence at most two lifts of \(i\bmod p\) to \(p^2\), and at most two lifts of \(i\bmod q\) to \(q^2\), must be avoided. In the progression \(i=i_0+(pq)j\) this deletes \(O(N/p+N/q+1)\) of its \(N\gg Q/(pq)\) integers. The retained cross gaps have valuation exactly one at their matched primes and are units at the unmatched prime. In particular the actual resultant \(\mathcal R\) has precisely \(v_p(\mathcal R)=v_q(\mathcal R)=2\). The exact level has no hidden higher lift at either prime.

## 3. The exact public branch and the scope of the obstruction

Orient the full equality with positive roots \((a,b(i),T,L)\) and negative roots \((c(i),d(i),9T,10T)\). All eight roots are distinct by their bands. Its ordinary defect is
\[
                   -6T+(9u^3-3u)L\ne0 .
\]
Constant cross pair-sum comparisons only compare \(19T\) with \(13T,12T+L,T+L\), none equal. Any moving positive pair sum has degree three in \(i\), and a moving negative pair sum has degree four, except \(c+d=3iQ^3\), which has degree one. Thus every nonconstant cross comparison is a nonzero polynomial equation of bounded degree. For square sums the corresponding moving degrees are six on the positive side and eight on the negative side (the squared leading terms cannot cancel). The fixed square-pair comparisons against \(181T^2\) likewise never agree, because the positive possibilities are \(145T^2,144T^2+L^2,T^2+L^2\). Discard \(O(1)\) parameters for all such coincidences.

Use \((a,T,L)\) as the distinguished positive triple. Its cubic score is \(1729T^3+L^3\equiv25L^3\bmod31\) since \(T\equiv L\). The residue \(25\) is not a cube modulo \(31\) (for example \(25^{10}\not\equiv1\bmod31\)), and \(31\nmid L\). No integer cube, including a cube of a root outside the input set, represents its score.

The four-point resultant is a degree-16 polynomial of \(i\) with leading coefficient \(9^4\), so the surviving family has \(\gg Q/(pq)\) **distinct actual resultants**. The ordinary defect of the square is also strictly increasing in \(i\) on this interval, since it is \(a+(9u^3-1-3u)L\). Thus the class obstruction persists after fixing \(a,\ell,p,q\), the full residue cells, and both simple resultant valuations. Of course, fixing any one additional role actually determines \(i\) within this particular family. In general fixing two actual square corners already gives divisor-many others at fixed \(\ell\), by the sum- or difference-of-two-cubes factorization, so this is only a **one-corner** obstruction.

Every root lies in \([1,M]\) with \(M=132L\). The variable and anchor roots use \(O(Q/(pq)+1)\) elements. One may add an ordinary Sidon set of size \(\asymp Q^2\) within \([1,M]\) to obtain \(n\asymp Q^2\asymp\sqrt M\) with large ordinary expansion: for an odd prime \(r\in[Q^2,2Q^2]\) use \(1+2ri+(i^2\bmod r)\) for \(0\le i<r\), whose pair sums are distinct up to order. Indeed equality gives equal index sums after reducing the remainder by its \(<2r\) bound, and mod \(r\) then gives equal sums of squares, hence equal products and unordered index pairs. The Sidon set fits in \([1,8L]\). Thus the powers of the two primes can be taken as \(p\asymp n^\alpha,q\asymp n^\beta\). All counts claimed here use only the explicitly constructed tuples, not any additional collisions from padding.

[Exact finite checks](../experiments/one_corner_anchored_crt_square_checks.py) verify the unit rows, valuations, exact level, and exclusions. The asymptotic construction does not rely on numerical search.
