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
