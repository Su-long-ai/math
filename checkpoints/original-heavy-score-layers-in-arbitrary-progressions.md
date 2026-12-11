# A target-scale upper for true thick four-score layers carried by arithmetic progressions

**This counts original eight-root words, not pointwise field types.** Let \(A\) be any \(n\) distinct original integers of absolute value \(\le M\), \(r(s)=\#\{X\in A^4:\sum f(x_i)=s\}\) with ordered quartets, and \(L=M^{o(1)}\). Let \(S\) be *any* set of actual integer scores with \(R\le r(s)<2R\), \(m=|S|>0\). Suppose \(S\) is contained in a union of \(J\) ordinary integer progressions with a total of at most \(Km\) terms. No common step, equal length, fixed position or a priori choice of these progressions is required. For \(f(x)=x^3\) (also after any fixed integral raw affine change and fixed score scaling/translation) **the periods may be arbitrary, including highly powerful**. For any fixed integral cubic, it is enough in this proof that the nontrivial progressions have squarefree periods. Then
\[
              T(S):=\sum_{s\in S} r(s)^2
                  \ll L n^5\big(J+\sqrt J\,K\big).
\]
In particular any single genuinely dense, possibly very long-period progression of *actual four-root scores* contributes only \(Ln^5\). The claim is not one about the raw alphabet being a progression or its cube image being contained in one. The graph-of-rich-scores result [here](https://github.com/Su-long-ai/math/blob/4e1502d27ff1d7c6770f08244b7c1728e48a938f/notes/support-heavy-four-score-actual-root-link-graph.md) provides energy and nearby real score layers, not a supply of such rank-one covers at arbitrary excess.

## Binary score window bound

For any one integer progression \(I=b+q[1,W]\), with positive integer \(q,W\) (singletons allowed), under the above hypotheses
\[
                 \#\{(x,y)\in A^2: f(x)+f(y)\in I\}
                         \ll L\big(n+W^{2/3}\big).
\]
Both \(b\) and \(q\) can be different for every application. If a progression meets the possible score range at most once, the statement follows from the binary cubic divisor estimate for nonzero depressed score and \(O_f(n)\) at the fixed exceptional central value. Otherwise \(q\ll_f(1+M)^3\), so a divisor budget in \(q\) is legitimate; one may also truncate the progression to its actual score range.

For a squarefree \(q\) and fixed cubic, fix the smaller raw coordinate by magnitude, say \(|x|\le |y|\asymp D\). The congruence \(f(y)=b-f(x)\pmod q\) restricts \(y\) to \(O_f(3^{\omega(q)})\) classes modulo \(q\), ignoring the fixed content primes at the cost of a constant. At bounded \(D=O_f(1)\) price directly. At larger dyadic \(D\), split the signs of \(y\); on such a monotone shell \(|f'(y)|\gg_f D^2\). The allowable real \(y\)-interval has length \(\ll_f\min(D,qW/D^2)\). Counting \(x\) by \(|x|\le D\) and also by membership in \(A\), the dyad costs
\[
        L\big[n+\min(D^2/q,W/D)\big]
           \le L\big[n+W^{2/3}q^{-1/3}\big].
\]
Sum the \(O(\log(2+M))\) shells. The method uses real size and actual congruence on the same pairs; the real progression diameter \(qW\) alone would lose its period.

For pure cubes there is no squarefreeness restriction. Apart from the at most \(2n\) pairs with a zero original root, for each \(p^h\Vert q\) remove the common dilation
\[
 v_p(d)=\min(v_p(x),v_p(y),\lceil h/3\rceil).
\]
There are \(L\) possibilities for \(d\). Put \(X=x/d,Y=y/d\). Intersect the initial progression with multiples of \(d^3\), then divide scores by \(d^3\). The result, if nonempty, is again a progression, of length \(W'\le W\) and step \(q'=q/(q,d^3)\). At each \(p\mid q'\), at least one of the remaining roots \(X,Y\) is a unit. Use the reduced actual alphabet (of cardinality at most \(n\)) and relabel \(q',W'\) as \(q_0,W_0\) for this chart; its new offset is denoted \(b_0\).

Arrange \(|X|\le |Y|\asymp D\). Fix the following additional \(L\)-cost chart indexed by \(e_p=\min(v_p(Y),\lceil h/3\rceil)\) for \(p^h\Vert q_0\). Put
\[
       g=\prod_{p^h\Vert q_0} p^{\min(3e_p,h)},\qquad
       U=\prod_{p^h\Vert q_0}p^{h-\min(3e_p,h)+e_p}.
\]
Whenever \(p\mid g\), \(X\) is a unit and \(X^3\equiv b_0\bmod p^{\min(3e_p,h)}\). Thus the outer \(X\)'s lie in \(L\) classes modulo \(g\): a unit cube has at most three unit cube roots modulo a prime power, including \(p=3\). For any fixed such \(X\), \(Y\) lies in \(L\) classes modulo \(U\). For \(3e_p<h\) divide out \(p^{3e_p}\), lift a unit cube root modulo \(p^{h-3e_p}\), and restore \(p^{e_p}\); for \(3e_p\ge h\) only the divisor \(p^{e_p}\mid Y\) is needed. The product satisfies \(gU\ge q_0\). If \(D<g\), there are only \(L\) possible outer roots in this shell range \(|X|\le 2D\), so price all possible \(Y\)'s by \(Ln\). If \(D\ge g\), the outer count is at most \(L D/g\), and is also at most \(n\). For each of these outer roots use the real monotone window \(\ll\min(D,q_0W_0/D^2)\) and the \(U\)-classes. The contribution of the unit term is \(Ln\), and that of the real length is
\[
    \ll L\min(D^2/(gU),q_0 W_0/(DgU))
      \le L\min(D^2/q_0,W_0/D)
      \le L W_0^{2/3}q_0^{-1/3}.
\]
Summing the charts and dyads proves the unconditional pure-cube binary bound. This specifically accounts for opposite orientations of the unit at different prime powers of one composite period.

## Return to the original eight roots

The elementary binary cubic bound gives \(r(s)\ll L n^2\) even at the central score (fix a first pair, and charge the exceptional second-pair center using its own first-pair count). Also \(\sum_s r(s)=n^4\). Fix the first two physical roots of a quartet whose score lies in \(S\). The last two must have their sum in a translate of the supplied union, so the binary bound and \(\sum W_j^{2/3}\le J^{1/3}(Km)^{2/3}\) give
\[
         Rm\ \le\ L n^2\{Jn+J^{1/3}(Km)^{2/3}\}.
\]
If the first term dominates, \(T(S)\ll R^2m\ll Ln^3RJ\ll Ln^5J\). Otherwise rearrangement gives \(T(S)\ll L n^6JK^2/R\); combining it with the independent \(T(S)\ll n^4R\) by geometric mean gives \(T(S)\ll Ln^5\sqrt{J}K\). These bounds do not require \(R\) close to its maximum. A full dyadic decomposition costs only logarithmic factors if every material level set has such a cover. There is not yet an unconditional theorem putting those actual high score sets in subpower-density, bounded-sheet progressions.
