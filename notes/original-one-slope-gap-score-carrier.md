# A uniform one-slope theorem even when a sampled surface contains BOTH boundary lines

**Status.** A positive arithmetic exclusion on the original exact-\(t\) roster. It strictly extends the [uniform missing-axis estimate](original-two-chord-surface-boundaries.md). In particular every surface **binomial in one true chord gap**, even with growing degree and arbitrarily large coefficients, is paid at \(M^\epsilon D^2n\), regardless of whether it contains both old boundary lines. More general surfaces are paid whenever one boundary has at most one physically possible valuation ratio. Multiple genuine choices at both boundaries remain open; there is no general upper bound for the native clone mass or the original scalar eighth here.

Retain all definitions/one-sign nonzero-score privacy of the linked note. In particular \(j=x-y,\ k=u-v,\ G=f(x)-f(y),\ G-t=f(u)-f(v)\ne0\), and \(G_z(J)=f(z)-f(z-J)\) evaluates to \(G\) at \(J=j\) for **both** \(z=x,-y\). Write an arbitrary nonzero real polynomial of total degree \(D\) as
\[
 F(J,K,G)=\sum_i f_i(J,G)K^i
\]
(skipping identically zero coefficients). For each \(i\) let \(m_i\) be the maximal exponent of the factor \(G-t\) dividing \(f_i\) in the polynomial ring. The actual lower-boundary slope set is
\[
 \Sigma=\{\theta\in[0,1]: \min_i(m_i+i\theta)
                                      \text{ occurs at two or more indices}\}.
\]
If \(\#\Sigma\le1\), then the number of *complete physical ordered rows* on \(F=0\) at this exact level is
\[
                         O_\epsilon(M^\epsilon D^2 n).               \tag{1}
\]
Alternatively one may exchange the two actual chords and replace \(G,t\) by \(G-t,-t\) before this test. One successful direction suffices. The real-coefficient test is purely algebraic; we will only reduce bounded-height **recovered rational slice factors**, not \(F\), at primes. A binomial has at most one such slope. The genuinely mixed pattern \(m_0=1,m_1=m_2=0\) has both slopes 0 and 1; the theorem does not discard it.

### 1. How to use the valuations without assuming small interpolation coefficients

Put \(h_z(J)=G_z(J)-t\), a monic cubic. Exclude its reducible rational cases at actual signed heads: a rational root is an integer \(r\ne0\), \(r\mid t\) and \(G_z(r)=t\) is quadratic in \(z\), so there are only \(L=M^{o(1)}\) such \(z\). This also excludes repeated roots. For each coefficient write \(f_i=(G-t)^{m_i} b_i\). The nonzero polynomials \(b_i(J,t)\) have at most \(O(D^2)\) roots in total, counting over all nonzero coefficients. Exclude \(z\) if \(G_z(r)=t\) at one of these roots: again \(r\ne0\), at most two \(z\)'s per \(r\). If \(F(J,K,G_z(J))\) is identically zero, exclude \(z\) too (at most \(D\), by its distinct factors \(G-G_z(J)\)). With one endpoint fixed there are \(Ln\) true rows, so all exceptions at either signed head cost \(L D^2 n\).

On a good signed head set \(F_z(J,K)=F(J,K,G_z(J))\). As in the [previous uniform slice proof](original-two-chord-surface-boundaries.md), the total from slice components of degree \(d\) above a fixed \(d_0(\epsilon)\) is \(O_\epsilon(D^2 M^{\epsilon/3})\) per head, by [Binyamini–Cluckers–Novikov, Theorem 1](https://arxiv.org/html/2302.04209v2#S1.SS1) on the actual \((j,k)\)-plane of height \(O(M)\). Each such point has at most two lower chord lifts since its gap and nonzero score are fixed. For components of degree \(d\le d_0\), those with at most \(d^2\) physical gap pairs cost \(O(D^2)\). Otherwise Bézout plus the degree-\(d\) evaluation minors give a primitive integer factor \(C(J,K)=\sum_i c_i(J)K^i\) of height \(M^{O_{d_0}(1)}\). A vertical \(J=j_0\) costs \(L\) per head (fixed first chord); \(K=0\) is dead. This argument is the reason a divisor of an unbounded-height parent resultant is **not** used.

For this fixed \(C\), let \(v_i\) be the exponent of \(h_z(J)\) in each nonzero \(c_i(J)\). Every slope in \([0,1]\) at which \(\min_i(v_i+i\theta)\) ties also belongs to \(\Sigma\). Here is an elementary factor check. Take a complex simple root \(r\) of \(h_z\), use the local parameter \(J-r\), and assign weight \(\theta\) to \(K\). The coefficient orders for \(C\) at \(r\) equal the \(v_i\) because \(h_z\) is irreducible over \(\mathbb Q\); for \(F_z\) they equal the \(m_i\) by the bad-head deletion. In a product the two endpoint \(K\)-degrees of its terms of minimum weight add: after clearing the denominator of a rational \(\theta\), substitute \(J-r=u^b,K=u^a Y\); the leading polynomials in \(Y\) multiply in a domain. Different minimum degrees in a factor cannot become a single degree in the multiple \(F_z\). All ties have rational \(\theta\).

There is a fixed nonzero integer \(N_{z,C}\) of height \(M^{O_{d_0}(1)}\) such that, for any \(\ell\mid h_z(j)\) outside its prime support,
\[
 v_\ell(c_i(j))=v_i\,v_\ell(h_z(j))\quad\text{for every nonzero coefficient}.
\]
Take the product of the bounded-degree nonzero resultants of \(h_z\) and \(c_i/h_z^{v_i}\), including constant factors. Its nonvanishing follows from irreducibility over \(\mathbb Q\). At an actual point \(C(j,k)=0\) with \(k\mid h_z(j)\), at least two terms of least valuation must cancel. The ratio \(v_\ell(k)/v_\ell(h_z(j))\in[0,1]\) is consequently a slope of that factor. If there is no possible slope, \(h_z(j)\) is supported entirely on the primes of \(N_{z,C}\). This gives only \(L\) possible nonzero values of \(h_z(j)\), and then \(O(1)\) choices of \(j\) and divisor-many physical lower chords.

We use throughout the elementary height-bounded \(S\)-unit count from the [two-curvature receiver](https://github.com/Su-long-ai/math/blob/c40aa2fde011759625d969206ebdda1f9c6806be/notes/support-curvature-arbitrary-curve-prime-support.md): a rational number of polynomial height supported on primes dividing one fixed polynomial-height integer has \(M^{o(1)}\) possibilities, with constants depending on the fixed height exponents. For example split those primes at \(\sqrt{\log M}\); the larger primes have total multiplicity and support size \(O(\log M/\log\log M)\), and stars and bars bounds the number of exponent patterns on either sign by a subpower.

### 2. The exceptional monomial curves do not consume a second root

If a low-degree factor actually has a tie, write the unique global slope \(\theta=a/b\) in lowest terms, \(0\le a\le b\). Its reduced denominator is at most the \(K\)-degree of the low-degree factor, so \(a,b\) are bounded in terms of \(d_0\), **even when \(D\) grows**. Define the actual rational
\[
                        c=k^b/(g-t)^a\ne0 .
\]
At every good prime dividing \(g-t=h_z(j)\) its valuation is zero by §1. At primes not dividing \(g-t\), the true \(k\mid g-t\) gives the same conclusion. Thus for this head and low-degree factor only \(L\) values of \(c\) are possible. For each one compare \(C(J,K)\) with \(K^b-c h_z(J)^a\); a proper intersection has boundedly many points by Bézout. This pays \(LD\) per signed head for all the proper intersections. This argument **does not** assume that an arbitrary prescribed monomial \(k^b/(g-t)^a\) alone has \(L\) lower chords before supplying the first head.

The remaining physical rows must be in a common component with their own monomial curve at **both** \(z=x\) and \(z=-y\); if one side was paid it is already done. For a fixed first head \(x\) there are at most \(D\) exceptional \(c\)'s: the polynomials \(K^b-c h_x(J)^a\) for distinct \(c\) are pairwise coprime in \(\mathbb C(J)[K]\), and each exceptional \(c\) consumes a nonconstant factor of \(F_x\) in \(K\).

For each such \(c\), form the global resultant in \(K\),
\[
 R_c(J,G)=\operatorname{Res}_K\big(F(J,K,G),K^b-c(G-t)^a\big).
\]
If it is not identically zero it has degree \(O_{d_0}(D)\) in \(J,G\). At a second exceptional signed head \(z'=-y\), it must vanish identically after \(G=G_{z'}(J)\); hence it contains the distinct factor \(G-G_{z'}(J)\). There are only \(O_{d_0}(D)\) such \(z'\)'s for a fixed \(c\). For each \(x,c,z'\), the true first chord and score are known and at most \(L\) lower chords remain. This proves the \(LD^2n\) bound on this arm, without an unpriced menu of target roots.

Finally there are at most \(D\) globally exceptional \(c\)'s for which \(R_c\equiv0\), again by pairwise coprimality over \(\mathbb C(J,G)\). Price each globally at \(Ln\) by **switching to the actual lower chord**: fix its true head \(u\in A\) and solve \(k^b=c\,G_u(k)^a\). This is a bounded-degree nonidentity polynomial for \(u>0\). Indeed after cancelling \(k^a\), the right contains \((k^2-3uk+3u^2+\kappa)^a\), which cannot be a monomial in \(k\) when \(u\ne0\) and \(a>0\); for \(a=0\) the gap itself is fixed up to \(b\) choices. A possible isolated \(u=0\) also costs \(Ln\) by choosing its mate. Thus there are \(O_{d_0}(1)\) possible physical \(k\)'s per lower head, after which \(g=t+G_u(k)\ne0\) reads the first chord at divisor cost. This completes (1). If there were no low tie the second section was unnecessary.

For a sampled moderate-degree surface carrying a power-rich fraction of an actual hard roster, this and the missing-axis result now force a concrete residual alternative on any surviving component: both distinguished lines occur, and there are at least **two** admissible boundary slopes in each of the two orientations. At a good prime dividing the lower score these slopes encode different possible allocations of its valuation between the actual gap and its quadratic cofactor; deciding which allocations occur collectively remains a real arithmetic requirement, not a completed entropy bound. In particular missing-axis surfaces and one-slope surfaces must be separated **componentwise** before drawing this inference.

[Regression](../experiments/original-one-slope-gap-score-carrier.js) checks inherited lower faces in 256 exact coefficient-valuation patterns, the genuinely two-slope pattern \((1,0,0)\), and an actual nonzero single-slope monomial exception on the \(\kappa=3,t=-2016\) physical roster.