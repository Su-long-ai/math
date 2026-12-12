# Source-early curves on an actual target pair sum and the two remaining roots

**Proven conditional fifth-scale receiver, all fixed integral cubics.** One may choose a bounded-degree real curve *after seeing the whole physical source shore*, but before seeing any target roots. Requiring the target's actual raw pair sum and one other root (or the actual sum of the other pair) to lie on this curve costs only \(M^{o(1)}n^5\) on the original integer equality. More general three-coordinate tests work under an explicit boundary condition. This does not prove that such a curve captures any fixed fraction of the original unrestricted stock.

## 1. Coordinates and elementary fibres

Let \(A\subset[1,M]\cap\mathbb Z\), \(|A|=n\), and \(f(s)=a s^3+b s^2+c s+e\), \(a\ne0\); negate \(f\) if needed so \(a>0\). Use the transformed integer coordinates \(X=3as+b\) and \(g(X)=X^3+\kappa X\), \(\kappa=9ac-3b^2\). Then \(g(3as+b)=27a^2(f(s)-f(-b/(3a)))\). Denote the transformed alphabet by \(B\). Discard its \(O_f(1)\) exceptional small roots so that \(X>0\) and \(g(X)>0\). This omission costs \(M^{o(1)}n^5\) in the **whole** moment: the nonzero difference \(f(x)-f(y)\) has divisor-many literal representations by \(x-y\mid f(x)-f(y)\) and a subsequent quadratic, the zero difference has \(O_f(n)\), and hence \(T_4\ll M^{o(1)}n^2\). With an exceptional root fixed in one slot, the remaining coefficient is at most \(\int |F|^7\le n^3T_4\), where \(F(\theta)=\sum_{x\in A}e(\theta f(x))\).

An actual source \(P\in B^4\) has \(z=\sum_jg(P_j)>0\). Write an ordered actual target as \((x,y,w,t)\), with \(g(x)+g(y)+g(w)+g(t)=z\), and \(U=x+y>0\). Use the identity
\[
      g(x)+g(y)=U(U^2-3xy+\kappa).                         \tag{1}
\]
Any nonzero prescribed binary sum \(g(x)+g(y)\) has only \(L=M^{o(1)}\) true pairs: choose \(U\) by divisors and \(xy\) by (1). A nonpositive binary sum is never attained on the retained alphabet. In particular, for a fixed \(P\), prescribing a bounded number of values of \(t\) costs \(Ln\) total (choose \(w\)); prescribing a bounded number of values of \(U\) also costs \(Ln\) total (choose \(x\), force \(y\), and pay the remaining binary score).

All degrees in what follows are fixed. A real polynomial of degree \(\le D\) vanishing on a finite set of bounded-height integral points may be replaced by a nonzero integer polynomial of degree \(\le D\) with height \(M^{O_D(1)}\) simultaneously vanishing on those points. To see this, solve the homogeneous system on the \(O_D(1)\) monomials using integer cofactors of a full-rank minor. If a specific rational-linear map of the coefficient vector is nonzero on the chosen real solution, some cofactor-basis vector has that same nonvanishing property. Division by the largest common power of \(U\) preserves vanishing because actual \(U>0\).

## 2. One actual third root on a source-early curve

For each \(P\), independently of the targets, prescribe a nonzero bounded-degree real polynomial \(C_P(U,W)\). The original words additionally obeying
\[
                       C_P(x+y,w)=0                        \tag{2}
\]
number at most \(L n^5\) uniformly in the polynomials. Fix \(P\). Do the integer descent above, divide out the whole \(U\) factor, and suppress the subscript. Put \(C_0(W)=C(0,W)\ne0\), and define
\[
           R(D)=\operatorname{Res}_W(C_0(W), g(W)-D).
\]
This is a nonzero integer polynomial in \(D\): over a splitting field it is a nonzero constant times a product of \(g(\omega)-D\) over the roots of \(C_0\). For constant nonzero \(C_0\) the resultant is its cube.

For any true \(t\), put \(D=z-g(t)\). Equation (1) gives \(U\mid g(w)-D\); the curve gives \(U\mid C_0(w)\). The Sylvester resultant identity over \(\mathbb Z\) implies \(U\mid R(D)\). Unless \(R(D)=0\), the nonzero polynomial-height integer \(R(D)\) gives only \(L\) possible \(U\). Outside the bounded number of values \(U\) for which \(C(U,W)\) is identically zero in \(W\), there are only \(O_D(1)\) possible \(w\), and (1) fixes \(xy\), hence at most two ordered pairs \((x,y)\). The whole vertical-line sector costs \(Ln\) per source, not \(Ln\) per \(t\), by §1. The exceptional \(R(D)=0\) sector has at most \(3\deg R\) literal \(t\)'s and also costs \(Ln\) per source. This proves (2). An arbitrary family of \(J\) such early curves costs \(LJ n^5\); simultaneous absolute counts or bounded weights cause no issue.

## 3. Three-coordinate hypersurfaces transverse to the zero-pair boundary

Allow a bounded-degree real \(C_P(U,W,T)\) now. After dividing by the largest common power of \(U\), require that its specialization at \(U=0\) not be a polynomial multiple, over \(\mathbb C[W,T]\), of
\[
                      B_z(W,T)=g(W)+g(T)-z .               \tag{3}
\]
Then the same \(Ln^5\) bound holds for \(C_P(x+y,w,t)=0\). This hypothesis is a nonzero rational-linear remainder condition, since (3) is monic in \(W\). After removing the initial \(U\)-power, use §1's cofactor basis to preserve it under integer descent.

In fact \(B_z\) is absolutely irreducible for \(z\ne0\). Any reducible affine cubic has an affine line factor; vertical and horizontal factors are impossible. A line \(W=kT+h\) would force \(k^3=-1\) and \(h=0\) from the leading cubic and quadratic terms; the constant term is then \(-z\ne0\). No assertion about nonsingularity is needed.

Consequently \(R_z(T)=\operatorname{Res}_W(C(0,W,T),B_z(W,T))\) is a nonzero bounded-degree integer polynomial. This uses primitivity and the positive \(W\)-degree of \(B_z\) to pass from \(\mathbb C[W,T]\) to \(\mathbb C(T)[W]\). For an actual \(t\), the same resultant identity, now specialized at \(t\), gives \(U\mid R_z(t)\), with no assumption on leading coefficients of the specialized input. Pay the \(O_D(1)\) exceptional \(t\)'s at \(Ln\) per source. For each other \(t\), there are \(L\) possible \(U\) and then \(O_D(1)\) targets, unless \(C(U,W,t)\) is identically zero as a polynomial in \(W\).

To handle this last sector, choose any nonzero coefficient \(c(U,T)\) of \(C\) when expanded in \(W\). The zero-polynomial sector is contained in \(c(U,t)=0\). Apply §2 to this fixed source-early plane curve with the roles of \(w,t\) exchanged. This charges the whole sector at \(Ln\) per source even when the putative vertical addresses \(U\) vary with \(t\). Do not charge each such \(U\) separately for every \(t\).

**Examples.** One may prescribe an arbitrary fixed-degree real curve on the two actual target pair sums \((x+y,w+t)\), or on \((x+y,\alpha w+\beta t+\gamma)\) for any real \((\alpha,\beta)\ne(0,0)\), even with coefficients chosen after \(P\). In this case the specialization is a nonzero polynomial in one linear read, which cannot contain the absolutely irreducible cubic (3). One may also include the genuine first target pair score as a variable: replace it by \(z-g(W)-g(T)\), then test the resulting three-coordinate polynomial for the explicit nonzero boundary remainder. If that polynomial is zero or divisible at the boundary, no bound is inferred.

## 4. A fourth-scale special case for two pair sums

Suppose a nonzero bounded-degree integer polynomial \(C_P(U,V)\), of polynomial height, has no identically zero \(C_P(U,\cdot)\) at any positive integer \(U\), and
\[
                       C_P(0,V)=c V^k,\qquad c\ne0 .
\]
For example an arbitrary source-early positive rational ratio of the two actual target pair sums is allowed, with polynomial height. The cubic equality shows \(z\equiv V(V^2-3wt+\kappa)\pmod U\), while the curve gives \(U\mid c V^k\). Hence \(U\mid c z^k\), a nonzero integer of polynomial height. There are only \(L\) possible \(U\) per source, and then \(O_D(1)\) values of \(V=w+t\). For fixed \(U,V>0\) the two target gaps satisfy the definite binary norm
\[
 3U(x-y)^2+3V(w-t)^2=4z-U^3-V^3-4\kappa(U+V).
\]
Its zero level gives only the zero gaps, and its nonzero level has \(L\) solutions uniformly at polynomial height. For example multiply through by \(3U\) and count algebraic integers of the fixed positive norm in \(\mathbb Q(\sqrt{-9UV})\). There are \(L\) possible principal ideals by ordinary prime ideal factorization in degree two; generators differ by at most six units in this imaginary quadratic field. The fixed sums and gaps recover all four target roots. Thus this sector is \(\le Ln^4\). A finite vertical-line sector, if present, may instead cost \(Ln^5\); it is not silently included at the fourth scale.

## 5. What is missing

The test is an **exact** integer/real algebraic relation on the old roots. A curve modulo \(p\), repeated additive oscillations on an independently chosen small prime, or a curve chosen after a target coordinate has been disclosed is not sufficient. This also differs from the exact shift-moment and swap-gap receivers: a complete positive source shore is permitted, the tested objects are actual target roots and sums, and the specialization \(x+y=0\) is a *divisor device*, not a claim that any physical root has sum zero. The target remains unrestricted outside these supplied sectors.

[Finite integer regression](../experiments/original_source_early_target_pair_sum_boundary.py) checks literal retained words, disjoint positive shores, nonpure cubics, the exceptional-resultant sector, and moving zero-polynomial sheets. It is not evidence of asymptotic source supply.

## 6. The actual pair-sum and extra-root projection on the whole native square

This section does not assume any early curve supply. It gives a two-dimensional modular distribution input for the actual projection \(\pi(P)=(x+y,w)\) of the true source owner \(P=(x,y,w,t)\). In the following assume \(M\le n^{C_0}\), that \(T=\sum_z r_z^2\ge n^{5+\delta}\), and, by one more bounded truncation if necessary, that \(g\) is injective on \(B\).

**Small exact collision sector, before taking any primes.** For two owners at the same \(z\) and same actual \((U,w)\), either \(t=t'\), in which case the two first pairs coincide up to permutation, or \(t\ne t'\). In the latter case
\[
 3U(x-x')(x+x'-U)=g(t')-g(t)\ne0 .
\]
Fix \(t,t'\) in \(n^2\) ways. The raw sum \(U>0\) and then \(x-x'\) are choices of genuine integer divisors of the nonzero right side after the appropriate known factors are removed. This determines \(x,x',y,y'\) in \(L\) ways, with at most \(n\) choices for the common \(w\). Thus the **nonpermutation** collision sector has at most \(L n^3\) ordered words globally. Delete every owner in such a collision, leaving a projection with multiplicity at most two inside each \(z\). There are at most \(L n^3\) deleted owners globally, and \(r_z\le L n^2\) by the positive binary-score bound. The original word deletion is therefore at most \(L n^5\).

**Transport of the deletion to the old mark scale.** Let \(s(P)\) be the actual sum of the \(g\)-scores in any two chosen positions of \(P\), not necessarily the plotted pair. In the old native mark at \(p\asymp n\), its cells are \(i=(z,s(P)\bmod p)\). A word with \(s(P)\ne s(Q)\) encounters only \(L\) marked primes in the bank. The exact \(s(P)=s(Q)\) population is at most \(L n^4\), by the product of two exact binary sum energies. Consequently, summing the deleted native word mass over the \(p\) bank costs at most \(L n^5\). At typical \(p\) it is power-small on the scale \(T/p\) for \(\delta>0\). This remains valid for any real phase of modulus one, without assuming the phase or the marker is a function of the plotted coordinates.

**Why the repeated-curve crossing hypotheses survive.** Apply [the marked repeated-curve bound, §§2–4](https://github.com/Su-long-ai/math/blob/3de983dcb2d1ae4b08962b120b424d019dd7fe36/checkpoints/original-marked-crossing-walsh.md) to the retained owners. At fixed \(z\), the old integer mark \(s(P)\) has multiplicity at most \(L\) by two true binary-score representations; the new physical projection has multiplicity at most two. Edge-colour the incidence multigraph of actual projection versus actual mark into at most \(L\) injective colours. For a repeated irreducible physical curve factor \(E\) of degree \(e\), the number of vertices of a colour on \(E\) is at most \(e n\) by slicing at \(w\in B\), unless \(E\) is a horizontal line \(W=w_0\). That line has at most \(L n\) actual owners at fixed \(z\): choose the true \(t\), then use the exact binary-score cap. Thus every repeated curve factor preserves the \(L D n\) grid-size input, despite the first coordinate ranging over \(B+B\) rather than \(B\). The distinct curves, adjacency edges, prime divisibility of unequal actual marks and crossings are exactly those in that bound. The lifted integer coordinates are still of polynomial height for the same interpolation argument. No unproved unique modular lift is used.

It follows that for a second independent prime \(q\asymp Q=n^\gamma\), \(0<\gamma\le\delta/16\), one may apply its smooth two-dimensional density bound (10) to \((U,w)\), at exactly the same \(T/p\) scale, with the additional power-small deletion just proved. In particular for \(0<\eta<1/2\), the average over \(p,q\) of the old word mass in cells whose endpoint hits a residue of relative mass \(>q^{-2+\eta}\) is
\[
       \ll L(T/n)\big(n^{-\delta/32}+Q^{-\eta/2}\big).
\]
Here residue masses and the cell size are measured on the retained list; the removed owners have already been charged on the full unweighted old square. Upon selecting typical pairs of primes, this permits the same bounded-weight tensor tests as in the cited bound for such physical projections. It does not force a nonzero frequency to carry the central signal.

**A balanced-prime \(L^2\) alternative without the old mark.** For typical \(p\asymp n\), this projection has
\[
 \sum_{z,u,\omega\bmod p} |\{P:z(P)=z,\ \pi(P)\equiv (u,\omega)\pmod p\}|^2
       \ll L n^4 .                                          \tag{4}
\]
There is no truncation by exact projection multiplicity here. Fix the actual two triples \((x,y,w),(x',y',w')\). When their score difference is nonzero, the remaining actual \(t,t'\) cost \(L\) by the binary difference divisor bound. The number of candidate triples is
\[
 \#\{x+y\equiv x'+y'\pmod p\}\ \#\{w\equiv w'\pmod p\}
           \le L n^3\cdot L n .
\]
Each typical estimate follows by averaging divisors over \(p\); the two corresponding exact equalities have at most \(n^3\) and \(n\) solutions. When the triples' score difference is zero, first choose \(w,w'\) in \(L n\) ways, then \(x,y\) in \(n^2\), and determine \(x',y'\) at the exact, necessarily positive, complementary score in \(L\) ways. Finally \(t=t'\), at cost \(n\). This proves (4). The same bound up to a bounded factor applies after any bounded-to-one relabelling of these two residues. It can replace the target-column norm in [the balanced-prime projective Fourier test](https://github.com/Su-long-ai/math/blob/3de983dcb2d1ae4b08962b120b424d019dd7fe36/checkpoints/original-owner-projective-fourier.md), keeping the actual integer cell and the original signed weights.


**Signed native regroupings.** The projection argument also applies to a fixed signed four-root owner convention: use the signed transformed roots \((x,y,w,t)\), each from its own alphabet \(B\) or \(-B\), using the odd polynomial \(g\). First remove internal repetitions of an underlying root as in the cited full-old-square bound. Every partial binary score on the retained owner is then nonzero, and \(U=x+y\ne0\); the exact divisibility argument, geometric slice bound, and deletion transport are unchanged. The size \(n\) bound on the \(w\)-alphabet is unchanged. This signed application is to §6 only: §§2–4 as written use positive shores. For the balanced-prime estimate (4) in the signed case one can also include repetitions. In the zero prefix-difference part, a zero binary target score gives \(x'=-y'\); when \(g(w')-g(w)\ne0\), the other actual pair has only \(L\) choices. When it is zero, necessarily \(w=w'\) and both first pairs cancel, which costs at most \(n^4\) including the common \(t\). Other cases are exactly the usual divisor argument.

## 7. Degree growth and the two-pair-sum projection

At a fixed score \(z\), the true pair-sum projection \((U,V)=(x+y,w+t)\) has multiplicity \(L\) before any modulus, by the same definite norm as in §4. Nevertheless the simple grid argument of §6 does **not** control a repeated physical curve here: both coordinates range over \(B+B\), which may have \(n^2\) values.

The divisor receiver from §§2–3 for \(C(U,V)=0\) has a precise degree-height restriction. A primitive integer equation of degree \(D\) and logarithmic coefficient height \(h\), after factoring out \(U\), gives for fixed actual \(t\) the nonzero resultant
\[
  R_t=\operatorname{Res}_V(C(0,V),\,g(V-t)+g(t)-z)
\]
outside at most \(O(D)\) exceptional \(t\). Its logarithmic height is \(O(h+D\log(2M)+D\log(D+2))\). The dependence on \(h\) is only linear because the second polynomial has degree at most three. An arbitrary real curve can be descended by cofactors with \(h=O(D^3\log(2M))\), so the ordinary uniform divisor bound gives a subpower loss whenever \(D^3=o(\log\log(3M))\). If the integer curve is supplied at the shorter height \(h=O(D\log(2M))\), then \(D=o(\log\log(3M))\) suffices. For integer polynomials at that height, any repeated absolutely irreducible factor containing more than \(D^2\) integral points is rational up to scale (intersect with its Galois conjugates) and can be taken primitive integral. Kronecker substitution \(U=X^{D+1},V=X\), Gauss's lemma and the univariate Mahler-measure coefficient bound give logarithmic factor height at most \(h+O(D^2+D\log(D+2))\). Thus low-height factors do not erase this limited improvement. Height of the shape \(M^{O(D)}\) alone is insufficient to take \(D\) a fixed power of \(M\); the ordinary divisor bound is then not subpower. These slow-degree statements do not reach the degree required by the independent-prime two-dimensional interpolation in §6.

There is a conditional high-degree alternative on the actual rough-pair-sum portion. Suppose the part of \(U\) supported on primes \(\le M^\theta\) is at most \(M^\varepsilon\), with fixed \(\theta>0\). For every nonzero \(R_t\), the set of possible prime factors of \(U\) exceeding \(M^\theta\) is a subset of the \(O_\theta((h+D\log(2M)+D\log(D+2))/\log(2M))\) such factors of \(R_t\). Counting with multiplicity, each actual \(U\ll_f M\) contains only \(O_\theta(1)\) of them. Hence the number of such \(U\) is at most
\[
 M^\varepsilon
  \left(1+\frac{h+D\log(2M)+D\log(D+2)}{\log(2M)}\right)^{O_\theta(1)}.       \tag{5}
\]
For each such \(U\), \(C(U,V)\) gives \(D\) choices of \(V\) unless it is one of the at most \(D\) full vertical lines, and a fixed \(t,V\) determines \(w\), then (1) fixes \(x,y\). The exceptional \(t\)'s and the whole vertical sector each cost \(O(D)L n\). This proves the repeated curve occupancy at \(M^\varepsilon\operatorname{poly}_\theta(D)L n\) on that rough portion if \(h\le\operatorname{poly}(D)\log(2M)\). One may swap \(U,V\) for the analogous other portion. No supply of genuinely rough \(U\) or \(V\) on the original stock is claimed. The geometry of arbitrary higher-degree curves in the two actual pair sums is not being asserted at \(L\operatorname{poly}(D)n\).

## 8. Small source menus on the native prime incur no pointwise lift hypothesis

Let \(p\asymp n\) be typical in (4) and in \(\sum_i m_i^2=W_p\ll L(T/p+n^4)\), with the actual old cells \(i=(z,s\bmod p)\). For each actual source \(P\), preselect any set \(\mathcal M(P)\) of at most \(J\) values of the two target residues \(\pi(Q)\bmod p\). No regularity in this dependence on all four actual source roots is needed. Write \(m_{i,\rho}\) for the number of actual targets in cell \(i\) with projected residue \(\rho\); these are literal integer multiplicities. Then the number of accepted native words is
\[
\begin{aligned}
 \sum_i\sum_{P\in i}\sum_{\rho\in\mathcal M(P)}m_{i,\rho}
 &\le \sqrt J\sum_i m_i\left(\sum_\rho m_{i,\rho}^2\right)^{1/2}\\
 &\le \sqrt{J W_p}\left(\sum_{i,\rho}m_{i,\rho}^2\right)^{1/2}
  \ll L\sqrt J\, n^2\sqrt{T/p+n^4}.                         \tag{6}
\end{aligned}
\]
Refining the true \(z\) cells by the old mark can only decrease the projection collision sum in (4). The same argument works with any two actual target roots instead of this projection, using the ordinary two-root projection bound: choose the two matching actual prefix pairs with the typical \(p\)-congruences, then bound completions at the exact binary difference by \(T_4\) and Cauchy. Thus any source-early modular decoder that yields \(O(J)\) four-target residue tuples also fits (6) by projection, without a maximum actual residue multiplicity. Under \(T\ge n^{5+\delta}\), (6) is at most \(L\sqrt J\, n^{-\delta/2}(T/p)\). In particular \(J\le n^{\delta-\varepsilon}\) makes this sector power-small relative to the original native signal scale, including under any real physical phase or bounded weights. This is a **relative excess** upper, not an absolute \(Ln^5\) all-prime count on this sector. It does not supply the menus; it removes the separate pointwise lifting condition once the early menus genuinely exist.

## 9. Two further independent physical projections

The repeated-curve and small-independent-prime transfer of §6 applies also to
\[
 \pi_3(P)=(x+y+w,t),\qquad \pi_g(P)=(g(x)+g(y),w),
\]
including a fixed signed convention after the internal-repeat trimming in §6. At fixed exact \(z\), both have projection multiplicity at most \(L\). For \(\pi_3\), write \(S=x+y+w\); the identity
\[
 3(x+y)(x+w)(y+w)=S^3+\kappa S+g(t)-z
\]
has nonzero left side on the retained alphabet, so the three signed divisors determine the three roots. For \(\pi_g\), the specified pair score and third root determine the last root via injectivity of \(g\); complete the binary score by its divisor cap. In both cases the second plotted coordinate is a literal single root, and a horizontal factor fixes it, at cost \(Ln\) at fixed \(z\) by one further root and the complementary binary score. Every other irreducible degree-\(e\) factor has at most \(en\) vertices by slicing in that coordinate. These are exactly the injection and repeat bounds required in the proof of §6, even for p-dependent polynomial tests of the permitted degree. This permits fully source-adaptive tests of bounded-degree curves on \((S,t)\) and \((g(x)+g(y),w)\) at the small independent \(q\). For example a nontrivial field line in \((S,t)\) includes four-root linear forms with the same coefficient on a specified three signed raw coordinates. Their direction and intercept can depend on all four actual source roots; there is no coefficient library or critical-height restriction beyond polynomial height.

Both projections also satisfy the unmarked balanced-prime \(L^2\) bound (4), so the aggregate native receiver (6) holds for them as well. For \(\pi_g\) choose the two actual third roots which match modulo \(p\), at cost \(Ln\). Exact \(z\) and the match of the first score modulo \(p\) force the two fourth-root scores to match modulo \(p\), at cost \(Ln\) at typical primes by divisor averaging. Choose one first pair in \(n^2\) ways; its score forces the other true pair in \(L\) ways. Repeated underlying roots may either be trimmed or explicitly counted in the zero binary score case; on mixed signs we use the trimmed version.

For \(\pi_3\), let \(N_{v,u}\) count actual triples with true signed score \(v\) and raw signed sum \(u\bmod p\), removing internal repetitions if needed. The exact equal-raw-sum and equal-score population for the two triples is \(Ln^3\) by the three factors above, and the rest averages by prime divisors of the nonzero raw-sum difference. Thus at typical \(p\asymp n\),
\[
                    \sum_{v,u} N_{v,u}^2\le L(n^3+T_6/p)\le L n^3.
\]
Here \(T_6=\int|F|^6\le (T_4T)^{1/2}\le Ln^4\), with \(T\le n^4 T_4\le Ln^6\). For each fixed pair of actual fourth roots \(t\equiv t'\pmod p\), Cauchy in \((z,u)\) bounds the product of the two translated triple arrays \(N_{z-g(t),u}\) and \(N_{z-g(t'),u}\) by \(Ln^3\). There are \(Ln\) such pairs at typical \(p\). Conditions requiring fourth-root distinction within the owners only reduce this upper. This proves (4) up to subpower factors for all three projections on the indicated inventories, for fixed bounded lists simultaneously.

## 10. A single regular native scalar and the two genuine secant differences

For the old mark on the same target pair whose positive transformed roots are \(q_1,q_2\), its binary score residue \(b\) is already known from the true source. With \(U=q_1+q_2\) and \(\alpha=q_1-q_2\),
\[
                       4b=U(U^2+3\alpha^2+4\kappa)\pmod p.   \tag{7}
\]
Thus one early \(J\)-value menu for \(U\ne0\bmod p\) determines at most \(2J\) first target pair residues, and (6) applies with no individual lift cap. This is one genuine scalar, not a claim that one unspecified third intersection supplies it.

In the actual positive-shore secant notation let \(R_\sigma,S_\sigma\) be the two full linear coefficients of the interpolation remainder, as in the [two-secant tensor test](https://github.com/Su-long-ai/math/blob/3de983dcb2d1ae4b08962b120b424d019dd7fe36/checkpoints/original-marked-crossing-walsh.md). Write \(V=P_1+P_2\) and compare the two actual orientations differing by the first-pair swap. Their complete coefficient difference has
\[
                \frac{S_1-S_0}{R_1-R_0}=\frac{U}{V}         \tag{8}
\]
whenever the two pair gaps and \(V\) are nonzero in the field. This follows directly by subtracting the two orientations: the differences of the mixed cubics are \((P_1^2-P_2^2)(q_2-q_1)\) and \((P_1-P_2)(q_2^2-q_1^2)\), with the same factor three in the full coefficients. Thus one may equivalently supply this **difference of two full coefficient pairs' slope**, not a ratio recoverable merely from one unknown projective third point.

At typical \(p\asymp n\) the removed zero residues \(U,V\) and zero raw gaps on either shore have total mass \(Ln^4\) even on the entire unweighted old native square. Indeed each specified raw prefix constraint permits \(Ln\) actual prefix pairs by the ordinary raw-residue \(L^2\) norm. Any fixed binary-score residue admits at most \(Ln\) actual opposite-shore prefix pairs, by Cauchy on the single-root score residue counts. After fixing both literal prefixes, the remaining exact binary-score shift allows at most \(T_4\ll Ln^2\) complement choices. The state of the actual phase is irrelevant to this absolute upper.

There is an **absolute** receiver when the supplied relation depends only on the shared old cell and the two current pair sums. In a cell \(i\), let \(b_i(U)\) count actual owners at \(U\ne0\bmod p\). By (7), each such fibre has at most two ordinary prefix residues, and hence \(\sum_{i,U}b_i(U)^2\le Ln^4\) by the ordinary balanced-prime prefix collision bound. Suppose the allowed scalar relation \((V,U)\) in each cell has at most \(J\) neighbours in each of its two directions. Then its counting-measure operator norm is at most \(J\), so the accepted original stock is at most \(LJ n^4\) at each typical \(p\), and \(LJ n^5\) across the typical prime bank. Any bounded-degree cell-dependent curve in \((V,U)\) with no horizontal or vertical line component qualifies, as does any cell-dependent menu of \(J\) nonzero ratios in (8). An arbitrary source-specific relation, not determined by the shared cell and \(V\), need not have the reverse-degree bound; use (6), not this absolute estimate, in that case.

A separate literal observation about common parameters: if the base, first-pair-swapped and second-pair-swapped genuine secants all had the same finite third parameter \(h\notin\{0,1\}\), with all four relevant pair gaps nonzero, their pairwise coefficient differences show that both interpolated pair sums at \(h\) vanish. Since \(g\) is odd, the whole interpolated shore then has score zero. This is impossible when the actual \(z\ne0\) in the field in question. This observation can select two numerically different parameters among those three in the nondegenerate finite sector, but does not restrict either parameter to an early menu.

## 11. Sheared and projective two-read projections

The same two-dimensional smooth receiver and the balanced-prime aggregate receiver hold for certain transformed projections, without a slot-permutation assumption on their first coordinate. Write \(v=g(x)+g(y)+g(w)\), \(U=x+y\), and first trim internal repetitions in a signed convention so \(U\ne0\) and the first binary score is nonzero. All parameters of the physical projection are fixed before the primes; they need not be parameters of an already chosen early test.

**Raw shear.** For any fixed rational \(\alpha=a/b\) of polynomial height, let \(D=\alpha U+w\) and plot \((b D,t)\), with \(a,b\) coprime and \(b>0\). At a fixed \((v,D)\) with \(v\ne g(D)\), the nonzero integer
\[
             b^3(v-g(D))=b^3v-(bD)^3-\kappa b^2(bD)
\]
is divisible by \(U\), by the binary factorization and \(b w=bD-aU\). The resulting divisor menu determines \(w\) and then \(x,y\) with multiplicity \(L\). For the exceptional \(v=g(D)\), put \(\ell=x-y\); the genuine cubic identity becomes
\[
   3\ell^2=(4\alpha^3-1)U^2-12\alpha^2 D\,U+
                              12\alpha D^2+4(\alpha-1)\kappa.    \tag{9}
\]
The cases \(\alpha=0,1\) reduce to the ordinary pair and the three-pair factor of §9. Otherwise the leading coefficient \(4\alpha^3-1\) is nonzero for rational \(\alpha\), and a nonzero discriminant gives a nonzero binary norm equation after completing the square and clearing denominators. It has \(L\) solutions uniformly at polynomial height: in the split case factor the two linear factors; in the quadratic-field case count ideals of the nonzero norm, then note that possible generators have bounded-height embeddings and differ by a unit. For a real quadratic field the logarithmic window has length \(O(\log M)\) and the positive generator of the unit logarithm lattice is bounded below by an absolute constant (its nontrivial conjugate and integral trace imply this); the imaginary quadratic case has bounded unit group.

There are at most two values of \(D\) giving the zero discriminant at fixed \(\alpha\notin\{0,1\}\), since that discriminant is
\[
  16(1-\alpha)\left[3\alpha(1+\alpha+\alpha^2)D^2+
                                         (4\alpha^3-1)\kappa\right].
\]
One can discard those exact three-score/address pairs at absolute cost \(O(n^2)\) actual owners: for each \(D\) choose one actual \(w\), hence \(U\), then the at most two gaps, and the last root freely. They also cost only \(O(n^2)\) in the exact three-coordinate collision sum without discarding. Alternatively, on the proper stock they never occur: if the discriminant is zero and \(\ell\ne0\), (9) completed to a square would imply \(s^2=3(4\alpha^3-1)\) for a rational \(s\). With \(u=1/\alpha,\ r=s/(3\alpha)\), the two rationals \((u+r)/2,(u-r)/2\) have cubes summing to 1. Fermat's theorem in exponent three forces one to be zero and hence \(\alpha=1\), a contradiction. The exceptional zero gap is an underlying repeated root. Thus even for signed proper triples there is a uniform exact \(L\) fibre. A real \(\alpha\) not known rational can be handled for the *exact* fibre as well: any two different \(U\)'s in one fibre recover \(\alpha\) as a ratio of two bounded-height raw differences; otherwise there are at most two ordered pairs at the sole \(U\). Modular uses of this projection still require a fixed bounded-height rational \(\alpha\).

The repeated-curve argument now slices at a literal \(t\), with the same horizontal-line cost \(Ln\) as §9. The balanced-prime collision proof uses the exact three-root fibre just proved in the \(J_3(p)\) step of §9. Thus the other raw coefficient and intercept of a field line in \((aU+bw,t)\) can both be chosen after the complete source at the independent small \(q\), without a predeclared library in that two-dimensional plane. The ratio \(a/b\) defining the plane is fixed before the prime average.

**Projective ratios and rational shears.** Let \(R\in\mathbb Z[X]\setminus\{0\}\) have fixed degree and polynomial height, and \(k\ge1\) be fixed. One can also use the rational first coordinate \(D=R(w)/U^k\). If \(D=a/b\) in lowest terms, then \(U\mid bR(w)\) and \(U\mid g(w)-v\), so
\[
                    U\mid b^3\operatorname{Res}_W(R(W),g(W)-v).
\]
Outside the bounded number of \(v\)'s giving a zero resultant, this gives a divisor menu for \(U\), then at most \(\deg R\) possibilities for \(w\) (a constant \(R\) would not fix \(w\); see below). Each exceptional \(v\) has only \(Ln\) actual triples after the internal-repeat trim by choosing \(w\) and the exact binary score. Its total owner cost is at most \(Ln^2\), so it can be removed at the full old marked scale by the same prime-divisor payment as in §6. When \(R\) is constant, for each \(U\) any exact \((v,D)\) need not pin down \(w\), so this receiver for rational ratios is stated only for **nonconstant** \(R\).

Another admissible first coordinate is \(D=w+A(U)/B(U)\) with coprime fixed-degree integer polynomials \(A,B\) of polynomial height, \(B(0)=0\), \(A(0)\ne0\), and with \(B(U)\ne0\) on the retained owner. There are only a bounded number of raw sums \(U\) for which the last condition fails; their actual owners cost \(O(n^3)\). For \(D=a/b\), clear \(b B(U)\) in \(g(w)-v\). On reducing modulo \(U\), the numerator is \(-b^3A(0)^3\). This gives a nonzero divisor menu for \(U\) with no exceptional level \(v\); \(w\) is then known.

For either rational projection the true coordinates have polynomial height. In the small-\(q\) interpolation step, for each sampled rational point clear its denominators to the full polynomial degree when evaluating the coefficient list; the integer pigeonhole argument retains the same logarithmic-height order. Denominators vanishing at the independent prime cost \(L W_p/Q\) on average by nonzero divisors, before selecting the good \(q\)'s. The repeated physical-curve slicing bound uses ordinary rational coordinates and the unchanged single-root second coordinate. In the balanced-prime \(J_3(p)\) argument compare two exact rational readings by their nonzero reduced numerator–denominator determinant, using projective reduction; that determinant replaces the raw integer difference in the divisor average. The exact fibre is the same as above. Thus the two prime regimes remain distinct and both apply, with no accidental assumption of pointwise lifted uniqueness.
