# Two genuine four-root replacement fans do not by themselves fill the crossed five-root ternary

This is an **actual integer obstruction** to a particular local inference, not a counterexample to the scalar eighth-moment bound, not a construction satisfying all 70 four-root cuts, and not a contradiction to the [simultaneous calibrated raw replacement theorem](https://github.com/Su-long-ai/math/blob/ec6b54614aaade4d4c6b2fc7b509563c360ad8fc/notes/original-simultaneous-five-raw-chord-phase-calibration.md). There are two complementary results:

1. Three explicit true cubic octets at the same good superlinear-sized prime in a finite fixture, with the **same exact nonidentity phase** of prime order, permit two privately disjoint four-root replacements whose crossed five physical roots have no integer completion even in the full containing interval.
2. On one fixed nonpure cubic, two polynomially large genuine four-root replacement fans can be kept on one actual prime-order stock at one superlinear prime. **Every** cross between their replacements has no ternary completion inside the true integer stock. The common phase order, not the exact phase value, is shared by the scalable fans.

The remaining task is to exploit the full all-cut hereditary stock or a new conditioned exact relation. It is not legitimate to silently insert the missing corner using only two different raw replacement directions, even if they share a good prime and primitive phase.

## 1. True same-prime, same-exact-phase missing corner

Use \(f(x)=x^3+x\) and physical signs \((+,-,-,+,-,+,+,-)\). The actual octets are
\[
\begin{array}{c|rrrrrrrr}
 X_0&2&3&1&6&12&13&4&9\\
 X_1&22&15&17&6&16&13&4&9\\
 X_2&29&44&40&50&12&13&4&9 .
\end{array}
\]
The stock is \([1,50]\setminus\{45,48\}\), with all score and raw residues ambient isolated up to sign at \(q=359\). The scalar equation holds exactly on all three octets. Pair consecutive positions to make the four directed scores \(a,b,c,d\), so \(a+d=b+c\) exactly. Choose positive, well-separated, polynomial-height common offsets with residues \((2,5,11,17,22)\) at 359, with the first sufficiently large compared to root scores and the others much larger than the first (see regression). Then
\[
      V=\frac{\rho(a)\rho(d)}{\rho(b)\rho(c)}=182\bmod359,\qquad
      \rho(x)=\prod_j(K_j+x)/(K_j-x)
\]
for every octet, with all four signed scores private and all phase factors units. This value has order 179, a prime. The literal exact rounding separator is also valid on each octet; these are not synthetic finite-field edges.

The \(X_0\to X_1\) replacement keeps positions \((4,6,7,8)\); the \(X_0\to X_2\) replacement keeps \((5,6,7,8)\). The two changed four-root sets are mutually disjoint and avoid the original central roots. When the changed fifth position from the first move and the changed fourth position from the second are used together, the fixed five positions \((4,5,6,7,8)\) become \((50,16,13,4,9)\). Their true single scalar equation would require the missing roots to satisfy
\[
                f(x_1)-f(x_2)-f(x_3)=-122478.
\]
An exact enumeration of all \(50^3\) triples, **including repeats and the two excluded stock values**, finds none. Thus there cannot be a phase-matched missing corner, or even an unmarked true corner at those five positions.

## 2. Two scalable true disjoint replacement fans with no crossed fill

The following uses a single fixed \(f(x)=x^3+\kappa x\), \(\kappa=7075436090766011>0\). Its size is immaterial; both the chart and the coefficient are fixed across all stock sizes. The inspiration for using a balanced affine family is the [community's open tool PR #8113](https://github.com/CGandGameEngineLearner/goldbach-proofs/pull/8113), which exhibits a distinct scalar counterexample to a fixed four-root slice hypothesis. It does not claim or supply our two-family construction.

Let \(L_0=5147\). Let the central raw coordinates
\[
(p,b,B,C,D,Z,L_1,L_2)
         =L_0(124,580,1337,1092,1095,15000,10000,10001)
\]
have physical signs \((+,+,+,-,-,+,-,-)\). Before scaling, their signed linear sum is \(-5147\) and signed cubic sum is \(1374671865313\). Taking \(\kappa=5147\cdot1374671865313\) makes the central signed \(f\)-sum exactly zero. There are two actual affine families:

* keep \(p,Z,L_1,L_2\) and move the other four \((b,B,C,D)\) by \(L_0 s(11,16,11,16)\);
* keep \(b,Z,L_1,L_2\) and move \((p,B,C,D)\) by \(L_0 t(1,2,1,2)\).

Their scalar sums remain zero **for all integer parameters**. For a pair-balanced displacement \((A,B;C,D)+t(\alpha,\beta,\alpha,\beta)\), the new quadratic coefficient is \(3[\alpha^2(A-C)+\beta^2(B-D)]\); if \((A+C)/(B+D)=\alpha/\beta\), the linear coefficient of the cubic sum is a multiple of the same bracket. The top cubic and the extra linear-term coefficients cancel. For \(A=b\) the ratio is \(11/16\) and the bracket vanishes, and for \(A=p\) it is \(1/2\) and likewise vanishes. These are two different literal 2+2 complement families, not free raw permutations. One way to find the shared coordinates is the rational conic \(x^2+xy+y^2+x+y=1\) for two possible values \(x=A/C,y=A'/C\); here they are \(31/273,145/273\).

Choose \(m\) parameters \(s=49+10007i\) and \(m\) parameters \(t=1+10007i\), \(0\le i<m\), and take \(A_m\) to be the union of the actual roots in the central octet and these two families. Its size is \(\asymp m\), maximum height \(O(m)\) with fixed constants, and all roots are positive on the globally monotone chart. Put \(\ell=10007\). The actual residues \(f(A_m)\bmod\ell\) are contained in the fixed set obtained from the central roots and \(s=49,t=1\); the set has 16 elements. Any crossed five-root prefix holds \(p(t),b(s),Z,L_1,L_2\), hence its missing actual coordinates would have to satisfy
\[
             f(B')-f(C')-f(D')=6346 \pmod{10007}.
\]
None of the \(16^3\) residue triples has that signed combination. This exclusion includes repeats, and is independent of any measuring prime or phase choice. Finite coincidences of raw endpoints within a family or with the central unknowns can be discarded: the moving values are distinct nonconstant affine functions in its parameter, so there are only \(O(1)\) forbidden parameters for each fixed raw alias. The between-fan stock already has no crossed completions before any such deletion.

## 3. Keeping the two fans and the centre on a common true superlinear prime mark

Fix \(0<\nu<1/4\), and use a broad prime pool \(q\asymp Q=m^{1+\nu}\) with a prime divisor \(P(q)>Q^{0.60}\) of \(q-1\). The [elementary large-divisor shifted-prime estimate used by the main source](https://github.com/Su-long-ai/math/blob/2e11cdc6693f4903b2235c7a618839060a48489b/notes/original-large-order-hereditary-field-dispersion.md) gives \(\gg Q/\log Q\) such primes. A given true physical root forbids only \(O(m)\) broad primes where its raw or \(f\)-score residue is not ambient isolated up to sign, by the nonzero exact differences with the \(O(m)\) other roots. Averaging over the broad pool, some actual \(q\) keeps the centre and \(m-o(m)\) candidates in each fan. Bad fixed polynomial coefficient primes are also omitted.

For the phase ordering take
\[
 a=f(p)-f(C),\quad b_{\mathrm{score}}=f(D)-f(b),\quad
 c=f(L_1)-f(B),\quad d=f(Z)-f(L_2).
\]
Here \(a+d=b_{\mathrm{score}}+c\) is the actual scalar equality, and \(d\) is fixed. At the centre the four signed score classes are nonzero and distinct, so this also holds modulo all but \(O(1)\) broad primes. In the first family the three other scores are nonconstant cubics with distinct leading coefficients up to sign: in units of \(L_0^3\), they are \(-11^3,16^3-11^3,-16^3\). In the second family the first is a nonconstant quadratic; the other two are cubics with leading coefficients \(\pm 2^3 L_0^3\), whose sum has a nonzero quadratic coefficient because \(B\ne D\). Thus all variable signed score differences required for internal privacy are nonzero polynomials. Per good prime, discard \(O(1)\) exceptional parameter values and centre-class conflicts, and any remaining variable \(\pm\)-score class occurs in \(O(1)\) records of either individual fan by the degree bound. Our parameter sequences are injective modulo \(q\) since \(q>m\) and \(q\nmid10007\).

Now choose one common tuple of \(r\ge5\) independent, polynomial-height positive offsets from long integer intervals, reserving a suitably separated first offset for exact rounding. At this *actual chosen* \(q\) let
\(\pi_0=(P(q)-1)/(q-1)\gg q^{-0.40}\), the density of order exactly \(P(q)\). Write the order indicator as the subgroup indicator minus the identity indicator; its total absolute multiplicative Fourier coefficient mass is at most 2. For the centre and one candidate, and for the centre and any conflict-free pair of candidates **within the same fan**, every record has a private variable signed score class. Thus for any nonprincipal vector of characters the rational function of one offset has a private valuation not divisible by the character order. With unit deletions the normalized Weil error is \(O(q^{-1/2})\), and with the independent offsets it is \(O_r(q^{-r/2})\). This is the same private-divisor calculation as in the calibrated five-root fibres; known shared scores do not supply the independence. Consequently the joint probability for \(j=1,2,3\) such marked records is
\[
          \pi_0^j(1+O_r(1/q))+O_r(q^{-r/2}).
\]
The error from the near-uniform interval residues of each offset is absorbed by length a sufficiently large fixed power of \(m\).

Condition on a genuine centre mark (probability \(\asymp\pi_0\)). Each fan's conditional mean number of marks is \((1+o(1))m\pi_0\). Only \(O(m)\) within-fan pairs fail variable-profile independence, and each such pair costs \(O(\pi_0)\) in the conditional second moment, by its single-row bound. The relative conditional variance is
\[
       O_r((m\pi_0)^{-1}+q^{-1}+q^{-r/2}/\pi_0^3)=o(1).
\]
Since two fans are being tested conditionally on the same actual centre, the union bound gives one common offset tuple with plentiful marks in both. Also require the offsets mutually distinct up to sign and nonzero mod \(q\), an event whose conditional failure probability is \(O_r(1/(q\pi_0))=o(1)\). Thus all the phase marks are genuine on the same common word and real prime. As each moving coordinate is affine with nonzero slope, every fixed physical root occurs in only \(O(1)\) candidates of each fan. Greedy selection therefore leaves \(\gg mP(q)/q\) pairwise raw-disjoint petals in each fan, disjoint also from the other fan's chosen changed roots and the centre's changed roots. This is a power of \(n\asymp m\), not merely two finite examples.

Every pair of privately changed \(p(t),b(s)\) still has the same integer obstruction modulo 10007 to filling the crossed five roots. Their alternate edges and the central edge share the genuine order and prime, not necessarily the exact value mod \(q\). The finite fixture in §1 establishes that a literal common value doesn't remedy even the single local missing-corner inference.

This scalable stock lives at height \(O(n)\), and its elementary scalar lower is of fifth scale (Cauchy on at most \(O(n^3)\) distinct four-sums gives \(\gg n^5\)). It is not presented as fixed-power excess, and its two line families are themselves algebraic predictions which the genuine global curve exclusions are intended to price. Their presence warns against treating a pair of rich raw fans **alone** as enough to fill a common crossed score or raw prefix. It leaves open a stronger structured relation using exact weighted source data at more than these two cuts.

[Exact regression](../experiments/support_two_raw_switches_missing_corner.js) verifies the q359 original phases and exhaustive crossed ternary check, 128 exact members of each fixed-cubic affine family, and all \(16^3\) residue combinations for the scalable obstruction. It does not replace the given analytic large-prime marking argument.
