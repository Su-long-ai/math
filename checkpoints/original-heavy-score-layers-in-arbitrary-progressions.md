# A target-scale upper for true thick four-score layers carried by arithmetic progressions

**This counts original eight-root words, not pointwise field types.** Let \(A\) be any \(n\) distinct original integers of absolute value \(\le M\), \(r(s)=\#\{X\in A^4:\sum f(x_i)=s\}\) with ordered quartets, and \(L=M^{o(1)}\). Let \(S\) be *any* set of actual integer scores with \(R\le r(s)<2R\), \(m=|S|>0\). Suppose \(S\) is contained in a union of \(J\) ordinary integer progressions with a total of at most \(Km\) terms. No common step, equal length, fixed position or a priori choice of these progressions is required. For **every fixed integral cubic** all the periods may be arbitrary, including highly powerful integers. The proof below treats the squarefree, pure, and nondegenerate prime-power cases separately. Then
\[
              T(S):=\sum_{s\in S} r(s)^2
                  \ll L n^5\big(J+\sqrt J\,K\big).
\]
In particular any single genuinely dense, possibly very long-period progression of *actual four-root scores* contributes only \(Ln^5\). The claim is not one about the raw alphabet being a progression or its cube image being contained in one. The graph-of-rich-scores result [here](https://github.com/Su-long-ai/math/blob/4e1502d27ff1d7c6770f08244b7c1728e48a938f/notes/support-heavy-four-score-actual-root-link-graph.md) provides energy and nearby real score layers, not a supply of such rank-one covers at arbitrary excess.

## Binary score window bound

For any one integer progression \(I=b+q[1,W]\), with positive integer \(q,W\) (singletons allowed), for every fixed integral cubic and arbitrary period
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


## Remove the squarefree restriction for **every fixed cubic**

For a nondegenerate depressed cubic the two roots of \(f'\) in \(\overline{\mathbb Q}_p\) are distinct. The following derivative chart works for *all* prime-power factors of any step. In what follows a bound depending on a bad prime is a fixed constant depending only on \(f\), not on the step or the score translate. Thus the preceding theorem now holds for every fixed integral cubic and every period.

Here are the local facts with the dependence explicit enough to multiply them. Write \(f(z)=Az^3+Bz^2+Cz+D_0\), and assume \(B^2-3AC\ne0\). For each \(p\) there exists an integer \(c_p=O_f(1)\), zero whenever \(p\nmid 6A(B^2-3AC)\), with the following two covering properties.

1. The integral solutions \(v_p(f'(y))\ge e\) lie in at most two residue balls of precision \(\max(0,e-c_p)\) (precision \(j\) means one residue class mod \(p^j\)). Indeed the two distinct roots \(\alpha_i\) of \(f'\) have a fixed separation; at most one can be closer to \(y\) than that separation. From \(f'(y)=3A\prod(y-\alpha_i)\) obtain \(\max_i v_p(y-\alpha_i)\ge e-c_p\). Outside the bad primes the derivative roots are integral and separated. Each ball in the algebraic closure intersects \(\mathbb Z_p\) in at most one residue class of the claimed precision.
2. Uniformly in the integral value \(b\), solutions \(f(x)\equiv b\bmod p^\ell\) occupy at most three balls of precision \(\max(0,\lceil\ell/2\rceil-c_p)\). To see the absence of any third-order root cluster uniform in \(b\), let \(\rho_i\) be the three roots of \(f-b\), with multiplicity. Their pairwise differences cannot all have arbitrarily large valuation: their squared differences sum to \(2(B^2-3AC)/A^2\), independent of \(b\). At a good prime at least one pair has mutual valuation \(\le0\), so \(\min_i v_p(x-\rho_i)\le0\); at a bad prime the same quantity is bounded above by a fixed \(O_f(1)\). The product formula for \(f(x)-b\) now gives the claimed closeness to at least one of the three roots. Integer \(x\) exactly on a root already lies in its ball. This argument uses no discriminant bound on the potentially varying cubic \(f-b\).

Fix \(p^h\Vert q\), put \(e=\min(v_p(f'(y)),\lceil h/2\rceil)\), and keep one of the balls from (1) in which \(y\) lies. Within this ball among roots of the stated depth, Taylor expansion at any one chart point implies \(f(y)\) is fixed modulo \(p^\ell\), where
\(\ell=\max(0,\min(h,2e-2c_p))\). The linear term is divisible by \(p^{2e-c_p}\) when \(e\ge c_p\), and the square remainder by \(p^{2e-2c_p}\). Thus (2) forces the **outer** \(x\)'s into at most three classes with precision at least \(e-O(c_p)\); at a good prime the exact precision is \(e\), including odd capped \(h\).

For each fixed \(x\), put \(b'=b-f(x)\) with the progression's offset \(b\). When \(e=\lceil h/2\rceil\), the \(y\)-chart itself gives precision \(e-c_p\ge h-e-c_p\). When \(e<\lceil h/2\rceil\), \(v_p(f'(y))=e\) exactly. Factor \(f-b'=A\prod(z-\rho_i)\). Unless \(f(y)=b'\) exactly, the logarithmic derivative gives
\[
             \sum_i\frac1{y-\rho_i}=\frac{f'(y)}{f(y)-b'}.
\]
The valuation of the right side is at most \(e-h\); at least one \(v_p(y-\rho_i)\) is therefore at least \(h-e\). Exact equalities are already at a root. Thus the \(y\)'s for every actual \(x\) occupy at most three balls of precision at least \(h-e-O(c_p)\). Notice that the orientation of the singular coordinate did not have to agree at different prime factors.

Take CRT of these local charts. The cost of choosing the \(e\)'s, the derivative balls, the possible \(x\)-classes and the \(y\)-classes for fixed \(x\) is bounded by a fixed power of \(\tau(q)\). The resulting outer modulus \(g\) and inner modulus \(U\) satisfy \(gU\gg_f q\), since all losses are confined to fixed primes and fixed exponents. The same dyadic real-window proof above therefore gives \(L(n+W^{2/3}q^{-1/3})\) in the nondegenerate case, for arbitrary \(q\). The \(q^{-1/3}\) refinement is in general not uniform for pure cubics with a common raw dilation, but is not needed for the main progression receiver. Finally if \(B^2-3AC=0\), the integral change \(z=3Ax+B\) makes the score a fixed affine function of \(z^3\); the image of any progression under the corresponding fixed integral score transformation is still a progression. This uses the already proved pure case, completing all cubics.


## Long periods buy density even on a sparse score progression

In the nonpure case \(B^2-3AC\ne0\), the extra \(q^{-1/3}\) in the binary bound survives summation. If the progression steps are \(q_j\), the true layer upper improves to
\[
          T(S)\ll L n^5\left[J+K\left(\sum_{j=1}^J q_j^{-1}\right)^{1/2}\right].
\]
Indeed sum \(W_j^{2/3}q_j^{-1/3}\) by Hölder before the same two-term argument. A single sparse progression can thus still meet the fifth-power target when its occupied-density reciprocal \(K\) is as large as \(\sqrt q\); the raw \(n\) term is unaffected.

For actual pure cubes there is an original **four-root** substitute for part of this gain, even though the unconditioned two-root bound has a common-dilation obstruction. For a score progression \(s=b+q[1,W]\), write \(Q=q/(q,b)\). For any genuine contributing quartet \(Y=(y_1,\dots,y_4)\), there is a choice of two suffix indices \(i<j\) for which the reduced period in the pure binary proof satisfies
\[
       \frac{q}{(q,\gcd(y_i,y_j)^3)}\ \ge\ \sqrt Q .
\]
Indeed, at each \(p^h\Vert q\), write \(t_i=\min(h,3v_p(y_i))\), taking \(v_p(0)=+\infty\). A uniformly chosen unordered pair has \(\mathbb E[h-\min(t_i,t_j)]\ge(h-\min_i t_i)/2\): at least half of all pairs contain one index with the minimum. One can use the index of a minimum directly; the probability is exactly \(1/2\). Since \(p^{\min_i t_i}\) divides \(s\) to this truncated precision, \(h-\min_i t_i\ge h-\min(v_p(b),h)\). Sum after multiplying by \(\log p\) and choose a single winning pair for the entire composite \(q\). In the pure binary proof, its reduced modulus is exactly \(q/(q,\gcd(y_i,y_j)^3)\). The cost of selecting which two among four slots form the suffix is only six; use the strong reduced-period part of the previous bound under that suffix constraint and keep the unrestricted \(Ln\) term. Pairs with a zero root are already within that term.

Consequently for pure cubic scores, with \(Q_j=q_j/(q_j,b_j)\) formed from the **complete quartet score offset**, not from the translated two-root progression after fixing the other two roots,
\[
           T(S)\ll L n^5\left[J+K\left(\sum_j Q_j^{-1/2}\right)^{1/2}\right].
\]
In particular the target allows \(K\lesssim q^{1/4}\) for one progression of coprime offset and period. A central progression \(b=0\) may indeed carry highly dilated raw inputs; no period saving for it follows from this selection rule.

Finally one can price a different cover for each actual pair of early roots, not just a global cover of every score. If \(C\) is the set of actual possible two-suffix sums on that prefix in a given score collection, and its own \(J\)-progression cover has total length \(K|C|\), its full suffix *occurrence* count \(w\ge |C|\) satisfies \(w\le L(Jn+J^{1/3}(Kw)^{2/3})\), hence \(w\ll L J(n+K^2)\). If every prefix has such a cover with common budgets, summing over actual prefixes and using \(r(s)\ll Ln^2\) charges at most \(L n^5 J(1+K^2/n)\) original words. No prefix may predict a shore using the as-yet-unread suffix. The cover may, however, be taken for the whole true suffix population after fixing the prefix, just as in the global energy bound.


**Verification.** The [independent GitHub run](https://github.com/Su-long-ai/math/actions/runs/48827919222/job/150134122704) exhaustively checks 50 finite prime-power derivative charts and unfolds actual ordered quartets on four nonpure cubics and on pure cubes. At step \(231525=3^3 5^2 7^3\), a true pure pair \((175,189)\) has common removed scale \(7\); after that the effective modulus is \(675\), with opposite unit orientations at \(3,5\) and \((g,U)=(27,75)\) (reversed orientation \((25,135)\)). This specifically exercises the composite obstruction that single-prime examples miss. The run checks finite local covers, CRT arithmetic and exact true weights, not a numerical proof of the exponent. An independent symbolic review confirmed the all-prime-power argument, including the odd-depth cap and the logarithmic derivative inequality.


## Stronger whole-quartet bound: \(n^2\) consecutive score labels at *any step* already cost only \(Ln^5\)

For every fixed cubic, every \(I=b+q[1,W]\) with arbitrary period, and every original \(A\),
\[
 \boxed{\quad\sum_{s\in I}r(s)\ll L(n^3+nW),\qquad
             \sum_{s\in I}r(s)^2\ll L(n^5+n^3W).\quad}
\]
These statements do not require a common multiplicity dyad, density relative to the occupied levels, or a preselected interval. In particular the whole original eighth-moment mass on any \(n^2\)-term arithmetic progression costs \(Ln^5\); a union of \(J\) progressions of total length \(W_\mathrm{tot}\) costs \(L n^5(J+W_\mathrm{tot}/n^2)\). A putative \(n^{5+\delta}\) excess is power-small on every such union with \(J<n^{\delta-\epsilon}\) and \(W_\mathrm{tot}<n^{2+\delta-\epsilon}\).

Here the proof must count the two early roots at their *actual scale*, not replace them both by \(n\) at low height. Place a coordinate of maximal absolute value on a dyad \(D\le |y|<2D\), and reserve it for the binary suffix. For nonpure cubics the preceding both-orientation CRT proof on this specific dyad, uniformly in the translated score offset after the early roots, gives
\(L(n+\min(D^2/q,W/D))\) suffix pairs. Both early roots have at most \(O(\min(n,D))\) choices each, hence the \(W/D\) term contributes only \(O(LnW)\). Bounded \(D\) costs a constant. For pure cubes one may first discard the quartets with a zero root at \(O(n^3)\) in this one progression. Fix all four truncated valuation profiles at the primes \(p^h\Vert q\), with
\(d_i=\prod p^{\min(v_p(y_i),\lceil h/3\rceil)}\); this costs at most a fixed power of \(\tau(q)\). In addition to the maximal root \(y_i\), choose as second suffix the root \(y_j\) of **smallest numeric \(d_j\)** among the other three. The common scale removed in the pure binary proof is \(d_*=(d_i,d_j)\). Both early roots now have their own fixed divisors \(d_k,d_l\ge d_j\ge d_*\); these need not themselves be divisible by \(d_*\). The reduced binary dyad is of size \(D/d_*\), and its reduced score window has at most \(W\) terms. Its nonconstant part is therefore at most \(L W d_*/D\). One early root has at most \(n\) choices and the other at most \(O(D/d_*)\) since it is a nonzero multiple of its recorded \(d_k\) of size at most \(2D\). This pays the entire common-dilation loss, including at composite periods where no one raw pair is primitive at all primes. The \(Ln\) binary term is paid by at most \(n^2\) prefixes. Sum charts/dyads and use \(r(s)\ll Ln^2\) for the second displayed estimate. For a shifted pure cubic, first use its fixed integral depressed change as above.

Finally the dense-dyad union bound improves from \(L n^5(J+\sqrt J K)\) to
\[
                    T(S)\ll L n^5(J+K)
\]
for **every fixed cubic and every step**. Indeed now \(R m\le L(Jn^3+n K m)\). If the first term dominates use \(R\ll Ln^2\). Otherwise \(R\ll LnK\) and \(T(S)\ll n^4R\) by the total number of physical quartets. The earlier long-period refinements can still be stronger and remain valid. In particular this new bound is not deduced by charging the loss once for every possible arbitrary score label.


## Full original-stock smoothing, and a fifth-scale Fourier upper on every rational strip

Write \(T_h=\sum_s r(s)r(s+h)\). It counts the same physical eight entries with scalar defect \(h\) (the target is \(T_0\)). The whole-quartet bound implies, **without any assumptions on \(A\) or on the scalar defect**,
\[
 \sum_{j=1}^{W}T_{b+qj}\ll L n^4(n^3+n W),\qquad
 \frac1W\sum_{j=1}^{W}T_{b+qj}\ll L(n^5+n^7/W)
\]
for every progression. Fix the first physical quartet: the other quartet's score ranges over a translate of the same progression. Thus arbitrary-step smoothing at width \(W\ge n^2\) already gives the intended fifth-power upper on the full original stock, but averaging neighboring defects does **not** bound the single defect \(T_0\) at this price.

Equivalently, for \(F_w(\alpha)=\sum_{x\in A}w_x e(\alpha f(x))\), \(|w_x|\le1\), every nonzero integer \(q\), every real center \(\gamma\), and \(0<\eta\le 1/2\),
\[
      \int_{\|q\alpha-\gamma\|\le\eta} |F_w(\alpha)|^8\,d\alpha
                     \ll L(n^5+n^7\eta).
\]
Use the Fejér kernel \(K_N(\theta)=N^{-1}|\sum_{j=0}^{N-1}e(j\theta)|^2\). For small \(\eta\), choose \(N\asymp1/\eta\) with \(N\eta\le1/4\). On the displayed strip \(K_N(q\alpha-\gamma)/N\gg 1\); the Fourier coefficient at index \(j\) has absolute value at most \(1/N\) and vanishes for \(|j|\ge N\). The absolute Fourier coefficients of \(|F_w|^8\) at the resulting frequencies \(jq\) are bounded by the unweighted true \(T_{jq}\). Apply the preceding estimate with the symmetric progression. Large \(\eta\) is trivial, and if \(q\) exceeds the scalar diameter at most one true defect in the progression is occupied, so this statement has no oversized-period exception. In particular one actual strip of width \(O(n^{-2})\), containing all \(q\) component arcs, costs only \(Ln^5\), at every denominator, center and amplitude. On \(T_0=n^{5+\delta}\), any chosen union of \(n^{\delta-\epsilon}\) such strips contains only a power-small fraction of the hypothetical excess mass. This conclusion excludes a concrete Fourier carrier; there is no proof that an arbitrary sparse alphabet's spectrum is contained in such a union.


[Further genuine four-slot test](https://github.com/Su-long-ai/math/actions/runs/48829431371/job/150139495006): at \(q=5005\), the actual pure quartet \((1001,715,455,385)\) has score coprime to \(q\) yet **no** pair retains the full period. The six reduced suffix periods are \(35,55,65,77,91,143\), so selecting an arbitrary single pair would even miss \(\sqrt q\); selecting the larger effective pair works. Three further composite moduli exhaustively passed 10,626 true four-root choices each.
