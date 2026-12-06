# Native gaps: fixed-degree exact curve payment and unary actual Kummer words

**The main eighth moment remains OPEN.** This note proves two distinct facts on actual cubic rows. First, **any fixed-degree** polynomial-height plane curve in the two true raw gaps at a nonzero exact cubic level holds \(O(Ln)\) actual rows even at arbitrary polynomial height. Second, a true multiplicative word in one late gap invariant and finitely many early gap invariants cannot have a small **rational** power-class forecast on fixed-power true scalar excess. The latter includes either physical one-gap factor of the score-compensated two-flip ratio, not in general their joint product.

Use the integral fixed cubic \(f(z)=z^3+\kappa z\) in its usual injective tail. A true row \(E=(x,y,u,v)\) has
\[
 j=x-y\ne0,\quad k=u-v\ne0,\qquad t=f(x)-f(y)-f(u)+f(v).
\]
The physical roots belong to \(A\), \(|A|=n\), and have height \(O(M)\). For fixed nonzero directed score an actual chord has \(L=M^{o(1)}\) possibilities: its nonzero signed gap divides the score, and a fixed gap leaves a true quadratic. Constants throughout may depend on the fixed degrees and the fixed chart.

## 1. All fixed-degree exact gap curves are paid

Let \(P(J,K)\) be any nonzero integer polynomial of fixed degree \(D\), with coefficient height \(M^{O_D(1)}\), and \(t\ne0\) fixed. There are \(O_D(Ln)\) actual rows with \(P(j,k)=0\). Divide all \(J\)-factors, since actual \(j\ne0\); now \(P(0,K)\ne0\). For the actual lower tail \(v\), put
\[
 F_v(K)=t+f(v+K)-f(v),\qquad
 B(v)=\operatorname{Res}_K(P(0,K),F_v(K)).
\]
At any true row on the curve, both \(P(0,k)\) and \(F_v(k)=f(x)-f(y)\) are \(0\bmod j\). The integral Sylvester identity gives **\(j\mid B(v)\)** at that row. The polynomial \(B(v)\) is nonzero: at every fixed geometric root \(\alpha\ne0\) of \(P(0,K)\), \(F_v(\alpha)\) has a true quadratic term \(3\alpha v^2\); at \(\alpha=0\) it is the fixed nonzero \(t\). Its degree is at most \(2D\); the constant case \(P(0,K)=C\ne0\) gives \(B=C^3\). All actual \(B(v)\) are of polynomial height since \(D\) is fixed.

For each of the \(n\) actual \(v\)'s with \(B(v)\ne0\), enumerate \(L\) signed \(j\)'s dividing \(B(v)\). Each gives at most \(D\) possible \(k\)'s unless the whole polynomial \(P(j,K)\) vanishes; in the nonvertical case exact \(u=v+k\) and the exact upper score finish the true row at divisor cost (zero score cannot occur for distinct roots in this injective chart). The \(O_D(1)\) exceptional \(v\)'s are paid by choosing \(u\) directly, then reading the upper score. Whole vertical components occur at at most \(D\) values of \(j\), and each is paid by choosing \(y\) and reading the lower score. This proves the claim including vertical/axis-factor and resultant-zero cases.

In particular every nonconstant fixed-degree polynomial \(R(j,k)\) of polynomial coefficient height has exact fibres of size \(Ln\) at a nonzero exact \(t\), and for distinct \(R_i,R_j\) their same-row equality costs \(Ln\). This improves the fixed-degree arbitrary-height part of the [double-contact curve count](support-double-gap-contact-inverse-curve-capacity.md). It does **not** directly replace that note's growing-degree estimate: the resultant's integer height grows with \(D\), and treating its divisor count as uniform \(M^{o(1)}\) at \(D=n^c\) would be invalid.

## 2. Direct unary moment without two-gap independence

Let \(\mathcal X,\mathcal Y\) be two thick actual subrosters on the same true exact \(t\ne0\), each of size \(\ge n^{1+\delta_0}\), \(M\le n^C\). On the late row \(F\) let \(S(F)=S(J,K)\) be one nonconstant fixed-degree polynomial of its real raw gaps. On the early/tester row \(E\) take finitely many pairwise distinct nonconstant polynomials \(R_i(E)=R_i(j,k)\), fixed degree and polynomial height. Polynomials may be fixed once given \(t\), before the two rows/prime. Consider
\[
          V(E,F)=\prod_i (S(F)-R_i(E))^{a_i}
\]
with one or more exponents nonzero modulo fixed \(m\ge2\). Drop factors with exponent \(0\bmod m\) when working on the real nonzero support. A constant branch can be absorbed into the late row weight. This note concerns **one** late scalar \(S\).

For any such unary polynomial \(U\) from either roster, the average over \(p\asymp Q=n^\beta\), \(p\equiv1\bmod m\), of exact physical \(p\)-collision probability is
\[
 \mathbb E_p\,\Pr_{E,E'}\{U(E)=U(E')\pmod p\}
      \ \ll\  Ln/|\mathcal X|+(\log Q)/Q .
\]
Indeed equal exact values use the preceding true curve result; a nonzero exact integer difference of polynomial height has \(O(1)\) prime divisors in the bank. This proof uses the actual two samples, not a bound on the multiplicity of an individual projection over the finite field. The same divisor average and exact curve result remove internal branch aliases \(R_i(E)=R_j(E)\bmod p\). Choose \(\beta\) sufficiently small versus \(\delta_0\). For any small fixed \(0<\eta<1/8\), Markov followed by deletion of heavy cells gives for all but a power-small fraction of the primes simultaneous mass caps \(\ll p^{-1+\eta}\) on the marginals of \(S\) and of all \(R_i\), with a power-small deletion of actual original rows and internal aliases. For example bound the typical cell-square sum by \(p^{-1+\eta/2}\), and discard cells of mass above \(p^{-1+\eta}\).

For such a prime write \(\chi_p\) for any choice of order \(m\) and extend each nonprincipal factor by zero at its branch. With arbitrary separately bounded physical weights \(a(E),b(F)\), consider the mean of \(a(E)b(F)\chi_p(V(E,F))\). Move the norm to the \(S\)-coordinate of the late row and take a fixed large even \(2h\)-moment. In the expanded mean over \(2h\) independent actual early testers, connect two testers if any of their active branch positions coincide. On the event of an isolated tester, the complete one-variable sum has a simple listed place of exponent nonzero modulo \(m\); the character word is not an \(m\)-th power and its complete average is \(O_h(p^{-1/2})\) by [Weil](https://pmc.ncbi.nlm.nih.gov/articles/PMC1079093/). On the other event a spanning forest has at least \(h\) edges. For each chosen forest and named branch match at each edge, integrate a leaf tester first; the known branch value on its parent costs at most \(O(p^{-1+\eta})\) by the **unary** cap. There are \(O_h(1)\) such forests and branch names. The bad probability is \(O_h(p^{-h(1-\eta)})\). Restoring the actual late law multiplies the complete average by at most \(O(p^\eta)\), before the \(2h\)-th root. Thus the actual mean is \(O(n^{-c_0})\), for some \(c_0>0\). No joint cap on \((J,K)\) was used. With the separately chosen first-prime raw type pools below the statement holds uniformly in the typed subsets and their separately bounded amplitudes.

## 3. An early rational class menu is excluded on the original weights

Let \(T\ge n^{5+\delta}\) be the true scalar eighth moment, viewed as the product of real equal signed-subtotal quartets. By the usual fixed-score identities, exact \(t=0\) on internally distinct rows has total \(\ll L^2n^4\); even allowing zero-score repeated chords gives the same scale. Drop light levels \(|\mathcal R_t|<n^{1+\delta/2}\) at an \(O(n^{5+\delta/2})\) cost and drop internally repeated true rows at their standard original cost. Equivalently start with either ordered physical orientation after applying its actual unary restrictions, whenever the deleted true weight is small. No conditional lower from an abstract residue roster is needed.

To justify using two distinct probes, fix any first \(p\asymp Q\). Partition each genuine roster by its ordered complete four raw residues modulo \(p\); at most \(O(Q^4)\) types. Delete types with fewer than \(n^{1+\delta/4}\) true rows, for a power-small relative loss on thick levels if \(\beta<\delta/64\). The first character of \(V\) is now a constant on each true type pair (its optional early forecast can remain a separately bounded early weight). Apply Section 2 to these two specific typed subrosters at the second prime \(\ell\) of the same bank. Its bad-prime fractions may depend on the exact \(t\) and on the two types; sum them **with the true type-pair masses** prior to averaging \(\ell\), not by a union over all types. The averaged off-diagonal two-probe error is \(O(Tn^{-c_1})\) for appropriately small \(c_1>0\). This is the [old physical two-prime sieve](original-rational-squareclass-independence-on-the-eight-roots.md), but the native upper here is the one-variable **gap-invariant** calculation, not a tuple of raw two-root ports.

Give any early function \(c(E,t)\) taking values in \(\mathbb Q^\times/\mathbb Q^{\times m}\). On a matching row \(V\ne0\), the forecast has an integer representative of polynomial height: choose an \(m\)-free representative after clearing the numerator/denominator with their exponents reduced modulo \(m\), and use the signed representative when \(m\) is even. Early forecasts without any such bounded representative cannot match and can use a dummy. On matching rows \(\chi_p(V/c)=1\) at every prime of the bank except \(O(1)\) dividing the actual nonzero data. Thus the usual squared absolute prime mean dominates the matching indicator, up to a factor \(1+o(1)\). Its diagonal costs \(O(T\log Q/Q)\); the off-diagonal cost above allows the early factor \(\overline{\chi_p(c)}\chi_\ell(c)\) dictated by that square. Taking a union over an early menu of at most \(n^{c}\) entries for a sufficiently small fixed \(c>0\) still costs \(O(Tn^{-c})\). The conclusion is about **true rational classes on actual weighted scalar octets**, not a class at a single selected prime. Any already present at-most-subpower attachment multiplicity to the same exact octets (for example an old \(D_0\mid t\ne0\) and a separate fresh \(q\mid g-G\ne0\)) can be restored after the deletion. This does not say that the small measuring probes are those original named primes.

## 4. The literal alternate-score link and what remains

For the [two-flip literal horizontal ratio](support-two-flip-ratio-five-root-and-denominator.md) on the actual score-marked branch, remove the true score factor \((g+G-t)/(g-G)\). The remaining exact raw word, with fixed genuine orientation, is
\[
 U=\frac{(j-J)(k-K)}{(j+K)(k+J)},\qquad
 1-U=\frac{(j+k)(J+K)}{(j+K)(k+J)}.
\]
The two one-gap pieces are \(V_1=(j-J)/(k+J)\) and \(V_2=(k-K)/(j+K)\). Section 3 handles each individually, and all parity monomials of the two true linear factors in either one of these pieces. For a given piece, all prime factors shared by its numerator and denominator belong to the **early** integer \(j+k\), by direct addition. There is no obstruction to applying the result with any further already provided polynomial-height prime support from the early row: its rational power-class menu has subpower size. In particular the squarefree kernels outside that supplied support cannot all be forced small on substantial true original weight, since all outside kernels of height at most \(n^{c/2}\), times all classes in the early support, still fit the forbidden menu.

The **product** \(U=V_1V_2\) has two late gaps and the unary argument must not be reused as if those coordinates were independent. An edge-dependent score-prime \(q\) in the reduced **uncompensated** ratio is not by itself a power-class forecast for either compensated piece. No such forecast or global positive-to-signed transfer is presently proved. Hence there is no main closure.

[Integer regression](../experiments/check_support_unary_gap_words_and_curve_resultant.js) checks the actual nonpure resultant divisibility and exceptional-tail bounds, including a constant specialization and a factor with \(K=0\), together with exact native one-gap two-branch sums.
