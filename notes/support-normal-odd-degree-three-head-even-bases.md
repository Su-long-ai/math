# Normal odd raw degree with three actual heads: all-even quadratic bases

**Unrestricted eighth moment OPEN.** Let the supplied actual normal raw carrier have fixed odd hypersurface degree \(d\ge5\) in the three-head concentrated branch, at critical raw height. After subtracting the already paid unary cases and the head exponent tests, this note excludes every remaining pattern with **all three head-base degrees even**. The corresponding counted price is \(LJ n^{5+2/[3(d-1)]+o(1)}\) on that portion, with the actual opposite weights. The one-odd head-base case needs a separate argument. Do not use this to infer carrier existence, normality or a diffuse upper.

Use the [same physical head degrees and unchanged opposite weights](https://github.com/Su-long-ai/math/blob/f53ccbcbbccfc0676a881d2a5d4010e991b98b28/notes/support-unconditional-medium-raw-head-degree.md). On the actual signed nonzero level
\[
                V_C:\ \sum_{i=1}^4f(x_i)=C,\quad
                f(x)=x^3+\kappa x,\quad x_i=X_i/W,
\]
let \(S=V_C\cap Q_d\) be geometrically normal, \(H=(W=0)|_S\) its true Cartier boundary, \(Q_\infty=Q_d|_{V_\infty}\) its true equation on the smooth Fermat surface, and \(D_i=(X_i=0)|_{V_\infty}\) the coordinate Fermat cubics. Each selected original head \(i\) has Stein degree \(k_i\) dividing \(s_i=d-\mu_i\), with fixed boundary loss \(3\mu_i\) and \(\mu_i\in\{0,1\}\) by normality. Its critical exponent \(\min(1,2/k_i)+2k_i/(3s_i)\) is at most \(1+2/[3(d-1)]\) unless \(\mu_i=1,k_i=2\), as in [the four-head argument](https://github.com/Su-long-ai/math/blob/60e592aec24e8a9c69c710224480f5f581a4d158/notes/support-normal-odd-degree-four-head-gate.md#1-the-only-remaining-four-head-bases-are-quadratic). Thus exactly the following problem remains: three selected actual quadratic bases \(B_i,B_j,B_k\), with all three coordinate curves \(D_i,D_j,D_k\) in \(H\). Assume their true raw pair projections are dominant (otherwise the bounded true two-coordinate image and binary completion pay \(Ln\)). Rational Stein cases already pay or contradict degree \(d\), as in the cited note.

Put \(d=2m+1,\ m\ge2\). Write \(\zeta_i^2=P_i(x_i)\) squarefree with true degrees \(r_i\). Pole bound \(\lceil r_i/2\rceil H\), normality and Koszul give actual raw polynomial representatives of the roots; no \(r_i<d\) is possible, by the true ambient head field triviality and the actual hypersurface degree. All \(B_i\) have genus at least two; in the all-even pattern each \(r_i\ge2m+2\).

## 1. Three actual even heads already force the boundary reduced

The three pullback differentials \(\omega_i=dx_i/\zeta_i\) give nonzero canonical sections \(w_{ij}=\omega_i\wedge\omega_j\in H^0(S,\mathcal O_S((2m-1)H))\). Their local bounds are exactly as in [the thickening calculation](https://github.com/Su-long-ai/math/blob/60e592aec24e8a9c69c710224480f5f581a4d158/notes/support-normal-odd-degree-four-head-gate.md#2-orders-and-the-full-multiplicity-restriction): outside the two own boundary primes, order at least \(2me-1\) at a prime of multiplicity \(e\); at own \(e>1\), order at least \(2me-m-1\); at own \(e=1\), order at least \(m\). The finite raw ratio at a reduced own prime maps the genus-one \(D_i\) constantly to \(B_i\), so the last estimate does not require modifying the differential at a finite point.

Select the two heads with smallest boundary multiplicities \(a\le b\) among the three \(a\le b\le c\), so any repeated selected prime can be left outside the pair. If \(a=1\) take starting division \(p=m\), legal by the above local bounds; \(b\le m\) because \(1+b+c\le2m+1\). The remaining section degree is \(m-1\), strictly below the outside boundary class \(d-a-b\). If \(a\ge2\), use \(p=2m-\lceil(m+1)/a\rceil\), again legal by the actual bounds on the two own primes. The section degree \(2m-1-p\le\lfloor m/2\rfloor\); the outside class \(d-a-b\ge d/3\) is larger.

For completeness, for each step \(p\le2m-2\) the quotient section has order \(\ge (2m-p)e-1\ge e\) at every outside prime, so its homogeneous top on \(V_\infty\) vanishes to the **full** multiplicity \(e\) there. Both local presentations of the boundary coincide as schemes: reduction of the actual normal local DVR modulo \(W\) is the length-\(e\) divisor quotient on \(V_\infty\). Since the outside class exceeds the current section degree, the top vanishes identically on \(V_\infty\). Thus the section is divisible on \(S\) by \(W\), by the Cartier exact sequence. Iterate to \(w_{ij}=\text{const}\cdot W^{2m-1}\). Any repeated outside prime now contradicts \(2me-1>(2m-1)e\). Consequently **all** \(H\) is geometrically reduced. The same iteration works for every pair, with own multiplicities one and start \(p=m\). Hence at the third actual \(D_k\) the exact wedge order is \(2m-1\). Comparing it with \((r_i+r_j)/2-3\) there forces \(r_i=r_j=2m+2\). In this way all three even bases have that minimum degree.

## 2. A true top identity puts the same residual in three incompatible local forms

Each actual root \(\zeta_i\) is represented by a raw polynomial \(T_i\) of degree at most \(m+1\) as above. Its true relation modulo \(V_C\) has degree at most \(d+1\), and hence a (nonzero) raw multiplier of degree at most one times \(Q_d\). On the Fermat surface this gives
\[
             (U_i-\alpha_i X_i^{m+1})(U_i+\alpha_i X_i^{m+1})
                           =\ell_i Q_\infty,\qquad \alpha_i\ne0 .
\]
Here \(U_i\) is the top of \(T_i\). If the top multiplier \(\ell_i\) vanished, \(U_i=\pm\alpha_i X_i^{m+1}\) on the Fermat. Subtracting a multiple of the genuine cubic makes that top literal, and the degree-\(d\) term of the squared relation would be divisible by \(X_i^{m+1}\). The remaining multiplier is then nonzero scalar (ambient relative field trivial), forcing multiplicity \(\ge m+1\) for \(D_i\) in \(H\), impossible. Thus \(\ell_i\ne0\).

At its own reduced \(D_i\) the factors have equal orders below \(m+1\), since their difference has order \(m+1\), and their total order is \(1+\operatorname{ord}_{D_i}\ell_i\le2\). The only possibility is order one in each and \(\ell_i\propto X_i\). Hence \(U_i=X_i B_i^\mathrm{top}\) as sections. Let \(R\) be the residual degree-\((2m-2)\) section after removing the **three actual selected** coordinate curves from \(Q_\infty\). The two degree-\(m\) factors \(B_i^\mathrm{top}\pm\alpha_i X_i^m\) have product proportional to \(X_jX_k R\). The two \(D_j,D_k\) must be in the same factor: if in opposite factors both factors vanish on \(D_j\cap D_k\), but their difference is nonzero there, since \(X_i\ne0\). Therefore there is a nonzero section \(L_i\) of degree \(m-2\) such that
\[
                      R\ \propto\ L_i(X_jX_k L_i+b_i X_i^m),\qquad b_i\ne0 .
\]
All three expressions are on the actual Fermat surface, and \(L_i\) cannot contain any selected coordinate curve, since \(H\) is reduced and \(R\) is the residual after removing those curves.

Compare the expressions for \(j,k\) at each of the three distinct true points \(P\in D_j\cap D_k\); these are smooth transverse intersections of the physical coordinate plane cubics. Take local parameters \(u=X_j/X_\ell,v=X_k/X_\ell\), with \(X_i/X_\ell\) a unit (the omitted fourth coordinate \(X_\ell\) is nonzero there). Let \(A=\operatorname{ord}_P L_j,\ B=\operatorname{ord}_P L_k\) in the smooth surface maximal ideal. If \(A\le m-2\), the leading term in the \(j\)-expression is a nonzero scalar times \(v\operatorname{in}(L_j)^2\), of degree \(2A+1\), because the other term has degree at least \(m+A>2A+1\). If \(B\ge m-1\), the \(k\)-expression has degree at least \(2m-1>2A+1\), impossible. If \(B\le m-2\), the same reasoning there gives degree \(2B+1\), so \(A=B\), and equality of initial forms would identify \(v\operatorname{in}(L_j)^2\) with a nonzero constant times \(u\operatorname{in}(L_k)^2\). This is impossible in the actual local graded ring \(\overline{\mathbf Q}[u,v]\) by parity at the prime \(u\). Interchange \(j,k\) to conclude
\[
                     \operatorname{ord}_P L_j,\operatorname{ord}_P L_k\ge m-1
                             \quad\text{at every }P\in D_j\cap D_k.
\]
Now \(L_j|_{D_k}\), if not identically zero, is a section of degree \(3(m-2)\) and must vanish with total order at least \(3(m-1)\) at these three actual places. Contradiction; thus \(D_k\) is in \(L_j\), which was forbidden. No classification of high-degree reducible plane sections is used.

We have excluded every all-even residual with three genuinely selected physical heads. Applying the adequately priced actual unary estimate, times \(J\) and the unchanged opposite total \(\sum_C m_C\le n^4\), gives the stated upper on this portion. This calculation does not expand the original measure or earn a bound on \(J\).

[Exact regression](https://github.com/Su-long-ai/math/blob/e178afc9c3359b4a0ee9ce3bebbab5651b70be61/experiments/check_support_normal_odd_degree_three_head_even_bases.py): 196 head exponent cases, 22499 ordered boundary multiplicity patterns, 6532 local initial-order inequalities; the graded-ring parity itself is the characteristic-zero argument above.
