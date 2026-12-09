# Six physical raw slots: exact area and native-score incidence

This note gives two absolute deletions on original positive cubic octets. The second uses the **literal original prime dividing the actual four-root subtotal**; it neither assumes a random prime name nor inserts a new split. No argument here forces a determinant congruence on the remaining octets or equates this determinant with any pre-existing mixed phase.

Use the fixed affine cubic normalization \(f(x)=x^3+\kappa x\), actual integral roots of height \(O_f(M)\), and the usual arbitrary \(L=O_{\epsilon,f}(M^\epsilon)\) loss. All roots may be taken on one ordinary monotone tail of fixed sign, and the eight slots may be taken pairwise distinct. The finite head and repetitions can be paid in the original scalar count as in [the ordinary-gap note](support-original-scalar-weighted-ordinary-gap-menus.md). In particular after specifying six slots, the equation prescribes a nonzero signed binary score for the last two. A same-sign pair cannot have score zero on the tail; an opposite-sign zero would force a repeated actual root and is absent here. For every nonzero binary score there are \(L\) completions by signed divisor and quadratic. This remains true after any additional static restrictions or weights in \([0,1]\).

## 1. Literal integer area with a direction-adaptive menu

Take any six physical positions, organize them as the coordinates of actual points \(P,Q,R\in A^2\), and set \(D=\det(Q-P,R-P)\). The pairing into points is fixed, but need not respect the old \(4+4\) shores. For each oriented primitive integer direction \(v\) supply an arbitrary list of at most \(J\) possible nonzero integer values \(D_v\), plus the optional value zero. The original octets with \(D\) on this list for the actual primitive direction of \(Q-P\) number at most
\[
                       L(J+1)n^4. \tag{1}
\]
Only the direction, not the location of the line, can choose the list for this estimate.

Indeed \(Q-P=g v\) with \(g>0\) an integer, so \(g\mid D\) if \(D\ne0\). Any feasible \(D\) has polynomial height; for each direction and each menu member there are at most \(L\) choices of \(g\). Write the \(v\)-lines as \(\det(v,X)=b\) and let \(k_b\) be their exact occupancy in \(A^2\). The pair \(P,Q\) has at most \(k_b\) possibilities on each source line and only lines with \(k_b\ge2\) occur. Each \(R\) must lie on the translated line \(b+D/g\); on target lines of occupancy at most 1, the cost summed over source lines is at most \(\sum_{k_b\ge2} k_b^2\). On rich target lines, translation is injective on the line names, so Cauchy bounds the sum of \(k_b k_{b+D/g}\) by the same expression. Sum over directions, using \(\sum_{\ell:\,k_\ell\ge2}k_\ell^2\ll n^4\) because every ordered pair of distinct grid points uniquely determines a line. The two primitive orientations cost a factor 2.

When \(D=0\), the real [Szemerédi–Trotter theorem](https://link.springer.com/article/10.1007/BF02579194) bounds the number of \(s\)-rich lines by \(O(n^4/s^3+n^2/s)\). Lines with at least 2 grid points have \(s\le n\); dyadic summation of the resulting \(s^3\) contribution gives \(O(n^4\log n)\). Ordered private octets supply three distinct grid points, so this counts their collinear cases. Apply the fixed binary completion to obtain (1).

## 2. The same native prime, with a genuine score restriction

Write the actual native four-root subtotal as
\[
 t=f(a)+f(b)-f(c)-f(d)\ne0.
\]
Mark any prime \(p>3\) in a dyadic bank \([B,2B]\) dividing this exact \(t\). The six selected positions consist of these four early roots and two specified true roots \(u,v\) on the opposite shore. For each prime the kept physical roots are required to lie in a prescribed alphabet \(A_p\subseteq A\) injective modulo \(p\). Equivalently, the selected roots can be read in a one-to-one physical dictionary over \(\mathbb F_p\). This is a per-prime scope hypothesis, not a free replacement of the original alphabet; any weights on the existing marked records can be restricted to that scope.

Put \(P=(a,c)\), \(Q=(d,b)\), \(R=(u,v)\) modulo \(p\), and \(\phi(X,Y)=f(X)-f(Y)\); thus \(\phi(P)=\phi(Q)\) because \(p\mid t\). Let \(w=Q-P\ne0\). Either require \(\det(w,R-P)=0\), or normalize \(w=g w_0\) by taking the first nonzero coordinate \(g\) and ask that
\[
 \det(w_0,R-P)\in\mathcal D_p(w_0),\qquad |\mathcal D_p(w_0)|\le J
 \tag{2}
\]
for any supplied direction-dependent offset menu. Without the stronger asymptotic, any early \(P,Q,p\)-dependent menu of at most \(J\) affine target lines is allowed. All these cases give the common absolute baseline
\[
                             N\ll LJ n^5. \tag{3}
\]
Given the true early quartet, its nonzero \(t\) names at most \(L\) primes, and a line in the raw dictionary grid has at most \(n\) actual choices of \(R\). There is no outside bank factor in this step; the last two positions are then read as above. The case \(t=0\) does not name primes and is not included in (3): the unmarked \(t=0\) stock is separately at most \(Ln^4\) by the usual binary fourth-moment count, but cannot be pooled with arbitrarily many prime labels for free.

In the nonsingular middle of the bank range there is a power gain on (3). For \(n\le B\le n^2\), under (2),
\[
  N\ll LJ\min\{n^5,\; n^{13/3} B^{1/3}+n^{11/2}B^{-1/2}\}. \tag{4}
\]
In particular \(B\in[n^{1+\gamma},n^{2-\gamma}]\) gives \(N\ll LJn^{5-\gamma/3}\) for fixed \(0<\gamma<1/2\). In using this as an excess deletion the \(M^\epsilon\) loss must be absorbed by the available exponent slack, as always.

For the proof, fix \(p\) and let \(k_\ell\) denote the occupancy of a line in the grid \(G_p=(A_p\bmod p)^2\). Any nonconstant restriction \(\phi|_\ell\) has degree at most 3 and each \(P\) specifies at most three \(Q\) with equal value on \(\ell\). There are at most three constant-restriction lines: vertical lines are nonconstant, and in \(X=\lambda Y+\beta\) the cubic and quadratic coefficients require \(\lambda^3=1,\ \beta=0\), after which the linear coefficient is \(\kappa(\lambda-1)\). Each exceptional source line gives at most \(Jn^3\) sextuples per prime, for a pooled cost \(O(JBn^3)\).

Use a cutoff \(K=C\max((Bn)^{1/3},n^{3/2}/\sqrt B)\) with a large absolute constant \(C\). If \(K\ge n\) the claimed estimate follows already from (3), since \(n^4 K/C\) is then at least a fixed constant times \(n^5\). Otherwise call an edge poor when its **target** line \(R\in\ell'\) has occupancy at most \(K\). These cost \(LJ n^4 K\) using the actual prime names and at most \(JK\) genuine target points. For rich target lines the cost, excluding the constant source lines, is bounded for a given offset by \(3\sum k_\ell k_{\ell'}\); the map on line names \(\ell\mapsto\ell'\) is a translation separately for each direction and is injective globally. Since \(k_{\ell'}>K\), terms with \(k_\ell\le K\) are bounded by \(k_{\ell'}^2\) and the other terms are bounded by \((k_{\ell}^2+k_{\ell'}^2)/2\). Apply this to each of \(J\) menu-index masks, which remain injective, and use it to reduce to the squared occupancies of rich lines. This step is why offsets cannot adapt freely to the early vertex or the intercept.

For clarity, the finite-field richness input is checked with both hypotheses of [Stevens–de Zeeuw, arXiv:1609.06284v4, Theorem 4](https://arxiv.org/pdf/1609.06284#page=3). A direct line count gives, with \(N_0=|G_p|\), \(\sum k_\ell=(p+1)N_0\), \(\sum k_\ell^2=N_0^2+pN_0\), and hence
\[
 \sum_\ell(k_\ell-N_0/p)^2=pN_0-N_0^2/p\le p N_0.
\]
For \(s\ge K\) this gives \(m_s\ll p n^2/s^2\) for the number of \(s\)-rich lines. Since \(K\ge C n^{3/2}/\sqrt B\ge C n^{3/2}/\sqrt p\), this ensures \(n m_s\ll p^2\). If \(m_s\ge n\), the second condition \(|A_p|^3\le m_s^3\) also holds, so \(s m_s\ll n^{5/4}m_s^{3/4}+m_s\); as \(s\ge K\) is larger than an absolute constant, \(m_s\ll n^5/s^4\). If \(m_s<n\), use \(m_s\le n\). Dyadic summation gives
\[
                  \sum_{\ell:k_\ell>K}k_\ell^2\ll n^3+n^5/K^2.
\]
Thus the entire rich case is at most \(LJB(n^3+n^5/K^2)\) including the exceptional lines. Combining these estimates gives (4), because \(K^3\ge Bn\) and \(Bn^3\le n^4(Bn)^{1/3}\) for \(B\le n^2\).

**No switch of operator.** The line relation here has been proved for the actual six raw slots, with all four early slots naming the native \(p\) from their exact \(t\). Neither an arbitrary two-variable complete-field trace nor the vanishing of an unrelated eight-root multiplier can be substituted for (2). There is no claim of a lower, no exponent improvement on the full unrestricted moment, and no automatic coverage of p-dependent noninjective raw alphabets.

## 3. Actual joint mixed gap factor and \(N\) on the old chart

The [original numerator chart](https://github.com/Su-long-ai/math/blob/1f5abd60a18c496d0bcb36627ff9f2ece193110d/notes/original-native-two-plane-and-separated-numerator-rigidity.md) has upper chords \((x,y),(u,v)\), lower chords \((X,Y),(U,V)\), and exact \(t=f(x)-f(y)-f(u)+f(v)\ne0\), \(p\mid t\). Equal full four-root totals give \(f(U)-f(V)-f(X)+f(Y)=-t\). In this paragraph denote the upper gaps by \(j=x-y,\ r=u-v\), the lower gaps by \(k=X-Y,\ s=U-V\). In particular the two gap vectors, by row, are \((j,k),(r,s)\), **not** \((j,r),(k,s)\). Thus the literal canonical gap factor and the reversed-source factor from [the true factorizable phase](https://github.com/Su-long-ai/math/blob/271523a1c865301663fd0fa4f2da1bfbccd7eddd/notes/support-original-factorizable-gap-scalar-high-mellin-supplier.md#2-preserve-the-old-additive-lane-and-make-one-true-factorizable-scalar-a-unit) are respectively
\[
 D_{\rm id}=jr-ks,\qquad D_{\rm rev}=js-kr,\qquad
 N=(u-x)(v-y)-(U-X)(V-Y).
\]
The additive numerator \(N\) and the native \(p\mid t\) are **not** reoriented by the scalar-only reversal. No comparison with a substitute additive phase is needed.

For either choice of \(D\), the joint vanishing, and in fact any prescribed menu of at most \(J\) residue pairs \((D,N)\) given the early true roots \((x,y,u,v,X)\) and their already named \(p\), costs at most \(LJ n^5\) physical marked octets over the whole bank. The eight roots are private and in the raw-injective dictionary for \(p\); the signed dictionary may be used in a fixed *compatible* actual chart.

Fix these five roots and one prescribed \((d_0,n_0)\). Work over the same \(\mathbb F_p\). Write \(A_0=(u-x)(v-y)-n_0,\ c=U-X\). The physical gaps \(j,r,k,s,c,V-Y\) are units. Thus \(A_0=c(V-Y)\ne0\), and necessarily
\[
 s-k=c-A_0/c,\qquad
 U=X+c,\qquad Y=X-k,\qquad V=X-k+A_0/c.
 \tag{5}
\]
The lower score congruence is \(L_0=f(U)-f(V)-f(X)+f(Y)=0\).

For \(D_{\rm id}\), put \(B_0=jr-d_0\), necessarily nonzero since \(ks=B_0\). Then
\[
 Q(c,k)=c k^2+(c^2-A_0)k-B_0 c=0.
\]
The polynomial \(R(c,k)=c^3L_0\) has degrees at most 6 in \(c\) and 2 in \(k\): in (5), \(f(V)-f(Y)=f(X-k+A_0/c)-f(X-k)\) is quadratic in \(k\), with denominator dividing \(c^3\). The resultant \(\operatorname{Res}_k(Q,R)\) is not zero. Indeed near \(c=\infty\) set \(h=1/c,\ z=k/c\), giving \(z^2+(1-A_0h^2)z-B_0h^2=0\), with the two simple roots \(0,-1\) at \(h=0\), so both branches have \(k=O(c)\). On either branch \(V-Y=A_0/c\), so \(f(V)-f(Y)=O(c)\) while \(f(U)-f(X)\) has leading \(c^3\). Consequently neither generic root of \(Q\) is a root of \(R\). The Sylvester determinant has \(c\)-degree at most \(2\cdot2+2\cdot6=16\). Hence at most 16 \(c\)'s and at most two \(k\)'s per \(c\) survive.

For \(D_{\rm rev}\) instead, \(s=\lambda k+\beta\) with \(\lambda=r/j\), \(\beta=d_0/j\). If \(\lambda\ne1\), use (5) to get \(k=(c-A_0/c-\beta)/(\lambda-1)\), and again \(L_0\) has leading \(c^3\), since \(V-Y=A_0/c\) and \(k=O(c)\). After multiplying by \(c^3\) there are at most six \(c\)'s. If \(\lambda=1\), first solve \(c(c-\beta)=A_0\), at most twice. Now \(V-Y=c-\beta\ne0\), so the modular score equation is a quadratic in \(Y\) with nonzero quadratic coefficient, at most twice for each \(c\).

All remaining raw roots have been determined as residues by (5); the dictionary gives at most one physical realization per residue tuple. Sum over the genuine five-root prefix and the divisor-many actual marks \(p\mid t\). This counts a genuinely named scalar-plus-numerator joint origin, when those literal phases' other factors and denominators are units and precisely these words are used. It does not globally price either zero separately, assign a second independent phase, or assert relative smallness on an arbitrarily thin fixed-\(p\) graph. The older reflected graph which deletes all \(D_{\rm id}=0\) via its same-shore orientation cut already avoids the canonical joint zero.

## 4. Budget on the actual reflected diffuse selection

In the [fixed reflected diffuse graph](https://github.com/Su-long-ai/math/blob/747b8df29948cb4bfe966749b564583d900bd458/notes/support-diffuse-fixed-reflected-near-complete-native-pq.md), the old prime is already named by the difference of the two true upper chord scores. Its signed alphabet isolation supplies exactly the injection needed above (if using the reflected coordinates, use the global signed dictionary of size at most \(2n\), and keep the original eight-slot equality for the last binary completion). Bounds (3) and §3 are **pooled marked** counts before final prime choice. Thus, for a dyad with total physical square mass \(\Theta\) and nontrivial old small product \(Q\), the referenced bank's lower scale \(\Theta/(Q\log B)\) gives relative loss at most \(LJ n^5 Q\log B/\Theta\), provided this tends to zero with the original parameters. With the interior estimate (4), replace \(n^5\) by \(n^{5-\gamma/3}\). One may append the corresponding negligible deficit in the actual bank averaging, not after conditioning on an arbitrarily thin final box. This reads six literal slots on the same real product and allows any fixed finite family of orientations by the union bound. It does not say that a previously claimed four-gap \(H'\) simplification is valid. The literal joint zero of §3 is already excluded in the referenced reflected graph by its independent unary \(D\)-screen; the pooled count is new for a graph which has not undergone that screen. No existing positive branch is claimed to force a six-slot determinant zero.

**Regression.** [support_true_original_area_native.py](../experiments/support_true_original_area_native.py) checks exact signed area with adaptive primitive direction, modular rich/poor bookkeeping, and genuine private eight-root scalar fixtures.
