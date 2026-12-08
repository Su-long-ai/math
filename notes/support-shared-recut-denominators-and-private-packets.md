# Common denominators of the true recuts: global collision prices and private-packet obstruction

**Unrestricted scalar eighth moment OPEN.** These are global positive subcounts over actual physical roots. Neither simultaneous reuse of denominator primes nor a short menu of private primes is supplied by the results below.

Write \(f(X)=X^3+\kappa X\), with fixed \(\kappa\in\mathbb Z\), \(A\subset[-M,M]\cap\mathbb Z\), \(n=|A|\), \(F(\alpha)=\sum_{x\in A}e(\alpha f(x))\), \(T=\int_{\mathbb T}|F|^8\), and \(L=M^{o(1)}\). Work on an injective palette, or discard the bounded set of roots at which this fixed cubic is not injective. For the signed case below the actual four roots lie on one sign shore; thus reflecting just one of them does not create a repeated raw root. The opposite four roots need not be reflected. Rows always have the original true nonzero level
\[
t=f(a)+f(b)-f(c)-f(d),\qquad E=(a,b;c,d),
\]
and the four indicated roots are distinct. Count each actual ordered octet with any original weight in \([0,1]\). If a bookkeeping label produces repeated copies, the assertion concerns the original octets, not copies with unbounded total weight. All estimates are unchanged by permuting the slots a bounded number of ways.

If one discards a bounded set of root values, its original octets cost \(L n^{1/2}T^{3/4}\), by \(\int|F|^7\le(\int|F|^4)^{1/4}T^{3/4}\). Here and below the [Hughes–Wooley Theorem 4.1](https://www.math.purdue.edu/~twooley/publ/20210304kdv.pdf) fourth/eighth estimates can be used with polynomial-height coefficients after a raw arithmetic-progression substitution, taking the divisor loss in the **original** height \(M\). Indeed the zero fourth-moment summand is \(O(m^2)\); the nonzero difference is read from a signed divisor and a quadratic. In their eighth argument the ordinary-sum foliation costs \(O(1+N)\) for a length-\(N\) input interval, the zero ordinary plus zero score fibre is \(O(m^2)\), and the nonzero ordinary-zero score fibre is read from the three factors of the second finite difference. The fact that the nonzero integers being divided are \(M^{O(1)}\), rather than \(N^{O(1)}\), only changes the divisor loss to \(L\).

## 1. True two-recut common modulus before seeing the other two roots

Set \(Q(x,y)=x^2+xy+y^2+\kappa\), \(\operatorname{den}\) the positive reduced denominator, and
\[
v_h=\operatorname{den}\frac{(a-d)(b-c)}{Q(a,c)Q(b,d)},\qquad
v_v=\operatorname{den}\frac{(a-c)(b-d)}{Q(a,d)Q(b,c)}.
\]
These are the literal reduced denominators of the crossed-gap/cofactor ratios, with the constant \(-12\) removed. Keeping that constant only shrinks these denominators. The elementary argument in this section works with the divided difference of any integral cubic, without smoothness or a leading-unit assumption.

If \(p^e\mid\gcd(v_h,v_v)\), some cofactor of each of the two matchings has \(p\)-valuation at least \(\lceil e/2\rceil\). The two actual selected edges share exactly one vertex. Hence three **different physical roots** have equal scores modulo \(p^{\lceil e/2\rceil}\). For \(d_+=f(a)-f(b)\), this gives \(p^{\lceil e/2\rceil}\mid d_+\), \(t+d_+\), or \(t-d_+\): when both positive roots are present it is the first case, and otherwise inserting the triple into the original scalar \(t\) gives one of the other two. With \(d_-=f(c)-f(d)\) the same statement holds. In particular
\[
   \gcd(v_h,v_v)\mid [d_\pm(t^2-d_\pm^2)]^2.                 \tag{1}
\]
This remains a divisibility identity if the right side vanishes, but is then not a menu. On the injective palette \(d_\pm=0\) is impossible in a private row. At a fixed nonzero \(t\), either \(d_\pm=\pm t\) costs \(Ln\) such rows: a nonzero exact cubic difference has at most \(L\) root pairs (divisor of the score and quadratic recovery); the remaining signed pair has a fixed sum, with at most \(L\) pairs unless the sum is zero, when there are at most \(O(n)\). Fixed \(t\) is read from the complete true opposite quartet, not from a prime. Thus (1) preprices only the **common divisor** once a same-sign pair and that opposite quartet are visible; it cannot be applied to a prime known to occur on just one matching.

## 2. Original positive count without enumerating names

Let \(B_{p,r}=\{x\in A:f(x)=r\bmod p\}\), \(m_{p,r}=|B_{p,r}|\). Summing over all primes at once,
\[
                  \sum_{p,r}m_{p,r}(m_{p,r}-1)\ll L n^2,        \tag{2}
\]
since every actual pair of distinct roots supplies only divisors of its nonzero score difference. The same bound holds on the signed palette \(A\cup(-A)\), after excluding the bounded noninjectivity exceptions. Use \(m^2\ll m(m-1)\) only on cells with at least two roots.

**Light cells.** All actual octets for which the triple in §1 has a witness in a cell of size at most \(J\) cost \(\ll LJ n^5\), over **all** late-chosen witnessing primes. Choose two of the three indicated target roots and name a prime among the divisors of their score difference, then the third in its \(J\)-cell and the fourth in \(A\). There are \(\ll LJn^3\) target quartets. For any exact \(t\ne0\), the number of opposite quartets is \(\ll Ln^2\): fix the upper chord of non-exceptional score, use the nonzero signed binary difference receipt on the lower chord, and if the lower score is zero fix instead the upper chord of score \(t\). These are true same-level counts.

**Four slots in one class.** For \(p\ge P\), write \(N_P=1+M/P\). A \(B_{p,r}\) is the union of at most three raw progressions modulo \(p\). The same is true for \(p=2,3\) by the cardinality of the field. By Theorem 4.1 and Minkowski on these three progressions,
\[
           \|F_{p,r}\|_8\ll L N_P^{1/8} m_{p,r}^{1/2}.          \tag{3}
\]
After a bounded slot partition, the total original weight with all four target slots in one class is bounded by
\[
          \sum_{p,r}\|F_{p,r}\|_8^4\|F\|_8^4
             \ll L N_P^{1/2} n^2\sqrt T.                       \tag{4}
\]
Only classes with four distinct actual roots are included. Hölder is valid for **any** sign assignment of the four restricted sums; integrating the correct signed product first counts the octets by positivity. In particular if the prime of §1 divides \(t\), the fourth true score automatically joins its triple. Equation (4) is then a uniform no-name price even though \(p\) depends on the full physical record. It costs \(Ln^{5/2}\sqrt T\) when \(M\asymp n^2,P\gtrsim n\).

The same proof works over **all squarefree** conductors \(D\ge P\) selected after seeing the record, whenever four actual scores agree modulo their *same* \(D\). In (2) each ordered pair now supplies all squarefree divisors of one nonzero difference, still only \(L\). The number of raw classes for (3) is at most \(3^{\omega(D)}=L\) by exact CRT. Prime-power conductors also work with \(N_P=1+M/P^{1/3}\): the roots of the monic cubic \(f(X)-r\) in \(\overline{\mathbb Q}_p\) show each integer solution modulo \(p^e\) lies in one of at most three raw classes of pitch \(p^{\lceil e/3\rceil}\). Indeed at least one of the three root distances has valuation at least \(e/3\); two integers in that ball lie in the same class. When all selected residues arise at simple roots, the pitch is the full modulus instead. Neither statement pools different physical patterns into a single large modulus without checking the pattern.

For an arbitrary remaining triple cell of size \(>J\), Hölder with exactly three restricted slots also gives the unconditional mixed bound
\[
      W_{\rm heavy,3}\ll L N_P^{3/8}n^2 J^{-1/2}T^{5/8},        \tag{5}
\]
because \(\sum_{m>J}m^{3/2}\ll L n^2J^{-1/2}\). Combined with the light branch this is not effective at every fixed excess. Even in the coefficient-uniform least-height setup, the direct comparison is only \(W_{\rm heavy,3}/T\ll L(n/J)^{1/8} P^{-3\eta/8}\), from the \(\sum m^{15/8}\) exponent. Neither (1) nor (5) eliminates the heavy \(p\nmid t\) branch for just two recuts.

## 3. Three literal signed matchings: all common root-scale primes paid

For odd \(f\) the signed reflection recut is the true \((a,-c;-b,d)\), still at the same exact \(t\). One of its matchings gives
\[
          v_o=\operatorname{den}\frac{(a-d)(b-c)}
                                      {Q(a,-b)Q(c,-d)}.
\]
For any **same odd prime** \(p\mid v_h,v_v,v_o\), let the §1 triple have common score \(r\). One of the two same-sign original pairs has opposite scores modulo \(p\), by \(Q(a,-b)\) or \(Q(c,-d)\). If this pair is inside the triple, \(r=0\). If not, the missing physical root has score \(-r\) and \(t=\pm2r\bmod p\). Equivalently this proof only needs a third same-sign pair with zero sum modulo the same \(p\), not its whole denominator.

* In the missing-root case, **reflect that physical root only** in the restricted target row (swap its original sign in the scalar integral). The four genuine signed roots now all have the same score modulo \(p\). They are distinct on a one-sign original target shore. Use (4) on the signed palette, still with the original \(F,T\) for the opposite four slots. Do not replace the original global energy by that of the signed enlargement.
* For \(r=0\), after discarding the bounded actual zero-score roots, \(\sum_p m_{p,0}\ll L n\): each actual \(f(x)\ne0\) supplies only its divisors. Also \(m_{p,0}\ll N_P\) for \(p\ge P\). Exactly three restricted slots, all others original, therefore cost
\[
W_0\ll L N_P^{3/8}\left(\sum_{p\ge P}m_{p,0}^{3/2}\right)T^{5/8}
      \ll L n N_P^{7/8}T^{5/8}.                                \tag{6}
\]
The same proof of (6) works for squarefree conductors over all \(D\ge P\), using their \(L\) raw classes. Any fixed original pattern across the entire modulus has the indicated cost.

Thus for \(M\asymp n^2\), **every third-recut reuse witness \(p\gtrsim n\)** costs
\[
                   L\left(n^{5/2}\sqrt T+n^{15/8}T^{5/8}\right)
\]
over the full original octets; this is power-small compared with \(T\ge n^{5+\delta}\) for each fixed \(\delta>0\). There is no assumption \(p\mid t\), no prime enumeration charge, and no transfer from unweighted spectral data. The condition is not *automatic*: the three denominators can have unrelated prime supports. Even if they are separately large, their common conductor need not be large.

## 4. Why nine private oversized packets alone cannot force an integer impossibility

This is a genuine infinite test of the opposite branch, not a counterexample to the main theorem, not an abundance assertion for one fixed palette, and not an assertion that an assigned old lag prime hits the construction.

Take \(f(X)=X^3\), \(u\) a positive integer, and
\[
X=20u+100,\quad a=5u+5,\quad b=10u+20,\quad c=11u+19,\quad d=2u+8.
\]
The rotation \((c,d)=(3a+4b,-4a+3b)/5\) gives \(a^2+b^2=c^2+d^2\). The true sign shores \(X\pm a,X\pm b\) and \(X\pm c,X\pm d\) have equal sums of four cubes. For the two physical rows \((X\pm a;X\pm c)\) and \((X\pm d;X\pm b)\), the exact level is the same nonzero integer \(6X(a^2-c^2)\). All eight roots have size and mutual separations \(\asymp u\); no microscopic input interval contains them. Write the eight affine functions as \(l_i(u)=A_i u+B_i\).

For all 28 undirected actual root pairs, \(Q_{ij}=l_i^2+l_i l_j+l_j^2\) has discriminant \(-3(A_iB_j-A_j B_i)^2\ne0\) and is irreducible over \(\mathbb Q\). The 28 primitive coefficient vectors are pairwise distinct; this uses only the listed affine functions and is exhaustively checked by the exact regression. Thus different \(Q_{ij}\) have nonzero resultants, and each \(Q_{ij}\) has nonzero resultant with every raw gap \(l_k-l_l\), including its own. Include these finitely many bad primes, \(2,3\), and any primes dividing \(\operatorname{Res}(l_i,l_j)\) or leading coefficients in one fixed set \(\mathcal S\). Outside \(\mathcal S\), any prime of \(Q_{ij}(u)\) lies on **only its own** true score gap, is not a raw alias, and is smooth in both raw variables. For smoothness, \(Q_{ij}=0\) and a zero partial force both raw roots zero when \(p\ne3\), forbidden by the affine resultant. For each \(p\in\mathcal S\), impose \(u\equiv0\bmod p^{1+\max_{ij}v_p(Q_{ij}(0))}\). All discarded valuations are then bounded constants. The full prime-power packet outside \(\mathcal S\) on **each of the 28 edges at once** has size \(\asymp u^2\), and the packets are pairwise coprime and kill none of the other 27 true score gaps. In particular the nine packets on any \(K_{3,3}\) satisfy a literal lower \(Y_e n^\tau\) at any fixed \(\tau<1\), by padding a true palette to \(n\asymp u^{1/2}\) while retaining \(M\asymp u\) and \(Y_e\asymp u\). No separately named residues, sign changes on the actual octet, or fake scalars are used.

For a finite strengthening check only, the regression also finds actual octets on which the **valuation-one** packets on *all* 28 gaps already exceed the stricter displayed numeric thresholds. Squarefreeness is not required for the infinite obstruction. Distinguish these separate private packets from the same-prime reuse paid in §§2–3.

[Exact regression](../experiments/check_shared_recut_denominators_and_private_packets.js): 42,834 genuine four-root rows, 32,944 common-prime cases, 8,918 powers, 17,200 four-collisions, 4,204 signed zero-score cases, 3,212 signed half-level cases, and 17,358 rows with two nontrivial coprime denominators. It verifies the 28 irreducibles and exhausts 1,991 actual nonzero-level octets of the affine family; 10 even have the indicated valuation-one test on all 28 edges. The first is \(u=693\), level \(-3883051952640\), smallest such packet \(325999\).

**Remain:** a genuine same-stock supplier of a reused conductor, or a bound on the original paired-roster count when the relevant large cofactors instead carry private prime-power packets. The private packet condition by itself does not serialize the missing names, and the heavy two-matching \(p\nmid t\) branch is not contained in the three-matching result.

## 5. Two genuinely different primes can jointly price one actual triple

This is a separate **five-root positive receiver**, not a claim that differently named denominator primes use the same physical triple. Suppose that one fixed set of three actual target roots has congruent scores up to sign, at each \(p^e\) of a record-dependent conductor \(D\ge P\). The pattern of signs, and which vertex is the middle of the two cofactor edges, may vary with \(p\). The only fixed object is the three actual physical slots. For squarefree \(D\), or when the selected raw roots are simple at every relevant component, all such octets cost
\[
                           \ll L n^5 (1+M/P).                  \tag{7}
\]
For general prime powers the same assertion holds with \(1+M/P^{1/3}\). In particular at \(M\asymp n^2\), **two different root-scale primes** \(p,q\gtrsim n\) each witnessing a signed cofactor triple on the same three slots give the absolute \(\ll Ln^5\) price. Neither prime name nor the true target level is given in advance.

Choose two of the actual three slots whose exact scores \(s,s'\) are neither equal nor opposite. This is always possible on an injective palette: among three different values at most one pair can be exactly opposite. Since at each prime power these two values agree up to sign, the complete conductor divides the one known nonzero integer \((s-s')(s+s')\). Its whole unknown name therefore costs \(L\), even if the sign per prime differs and the choice of conductor was made after seeing all eight roots. Read **three actual roots of the opposite quartet** as the other early inputs; the outside unread slot can be chosen to have original sign opposite to the fourth (nontriple) target slot. This is possible because the outside physical quartet has two signs of each kind. There are only \(O(n^5)\) early prefixes, and a bounded number of choices of these physical roles.

For each candidate \(D\), at each prime power choose the sign for the still unknown triple score relative to the one first true score. Across \(D\) this costs \(2^{\omega(D)}=L\), not one separate exponential cost in the raw height. CRT gives its score residue class, and the monic cubic root-ball argument of §2 gives \(L\) raw classes of full pitch \(D\) in the squarefree/simple cases, or total pitch \(\ge D^{1/3}\) in general. Hence there are \(L(1+M/P)\), respectively \(L(1+M/P^{1/3})\), candidates for that third true root. The last two actual slots have opposite signs, so the original exact scalar equality gives their literal nonzero signed binary score difference. Injectivity and eight-distinctness ensure it is nonzero; ordinary difference divisors complete the proof.

This is not a CRT for **different** physical triples. If \(p\) constrains one otherwise hidden root and \(q\) another, multiplying the moduli does not produce a longer period on either unknown. The earlier near-root-scale three-matching theorem applies to a common *single* prime; this second route pays distinct primes only when they have the same actual triple support.

The actual pure-cube fixture \((2731,1031;2447,1315)\), with true opposite \((1243,2519;1951,1811)\) and exact level \(4538597184\), has triple \((a,b,c)\) with scores \((1,1,1)\bmod7\) and \((1,-1,1)\bmod13\). The three literal denominators are all divisible by 7 and the first/signed-third by 13, while the second is not divisible by 13. This verifies that the signs really can vary among the primes of one conductor.

There is also a genuine **different-triple obstruction**: \((194650,112690;194054,113286)\), opposite \((132733,174607;173415,133925)\), exact level \(44711464226880\). For the respective primes \(31,13,19\) only the first/second, first/third, and second/third literal denominators are divisible. The respective signed up-to-sign triple supports are \(\{a,b,c\},\{a,c,d\},\{b,c,d\}\). In each case the fourth score is not congruent to either sign of the triple's common value. Thus pairwise overlap of all three literal denominators does not algebraically force a repeated physical triple. These finite fixtures test the true support and signs, not a critical-height distribution claim.
