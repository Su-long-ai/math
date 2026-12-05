# Disjoint open-prime menus with the same exact level, old prime, and 4+1 roots

**Scope counterexample on actual pure-cube rows.** There are expanding palettes of \(\asymp m\) genuine positive integer roots of height \(m^{O(1)}\), one *common* nonzero exact level \(t\), one *common* old native prime \(p\mid t\), and \(m\) original positive octets sharing the complete first row \(E\) and the upper head \(x\) of their second row \(F_i\). In one actual dyadic prime bank \([Q,2Q]\), each octet admits a live nonnative mark \(H_{\rm hor}(E,F_i)=2\bmod q_i\); the sets of all bank primes valid for each of these octets are pairwise disjoint. At the exhibited old prime and all the distinguished measuring primes, the signed raw-root and single-root signed cubic-score dictionaries are injective on the entire actual palette. All four literal angular factors are live at each assigned observation. In particular **even with the whole 4+1 prefix, the true exact \(t\), the genuine old \(p\), a fixed integer test, and the bank supplied**, a menu serving these marked octets requires at least \(m\) different q names. This improves the varying-\((t,p)\) [five-root example](https://github.com/Su-long-ai/math/blob/3590b533e51a978f03f38d307b7a86171bf7d243/notes/support-fixed-five-variable-prime-horizontal-family.md) in a different visible-root orientation.

The full unrestricted scalar theorem is open. The exhibited fan has only \(O(n)\) certified rows, not a power-excess hard \(U>n^{1+\delta}\) supplied roster or \(n^5\) mass. The fresh bank is polynomial and large in this construction, not the small auxiliary bank of the actual low-excess supplier; its scale and the ambient height are not optimized. No counterexample to any hard-layer theorem or actual signed lower is claimed. “Signed dictionary” here does not mean injectivity of all binary chord scores at the old \(p\).

## 1. Algebraic family and finite physical certificate

Write
\[
 V(u)=9u^4,\quad Y(u)=9u^4-3u,\quad Z(u)=9u^3-1,\qquad
 V(u)^3-Y(u)^3-Z(u)^3=1.
\]
Use \(f(u)=u^3\) and the true sign convention \(t=f(x)-f(y)-f(z)+f(w)\) for a row \((x,y;z,w)\). For a fixed positive integer \(s\), choose
\[
 E=(9V(s),Y(s);Z(s),10V(s)),\qquad x=12V(s),\qquad
 F(u)=(x,Y(u);Z(u),V(u)).
\]
Since \(9^3+10^3=12^3+1\), both rows have **identically the same exact** \(t=x^3+1\), independent of \(u\). Fix \(s\) for the whole fan. Each row changes all three unread target slots, and its ordinary gap difference \(x-Y(u)-Z(u)+V(u)=x-9u^3+3u+1\) is strictly decreasing at positive integer \(u\).

Let \(j,k\) be the two directed raw gaps of \(E\), \(r,l\) those of \(F\), and \(g,G\) their upper directed cubic scores. In this literal convention put
\[
 D_s(u)=(j-r)(k-l),\quad N_s(u)=(g-G)(jk-rl),\quad
 A_s(u)=N_s(u)-2D_s(u).
\]
Thus \(H_{\rm hor}=N_s/D_s\). The polynomial \(A_s(U)\) has degree 20 in \(U\) with constant leading coefficient \(-3^{10}\): the leading terms of \(g-G\), \(rl\), and \(D_s\) are \(729U^{12},81U^8,81U^8\), respectively. Its coefficients have height \(s^{O(1)}\).

For a chord pair \((a,b),(c,d)\) the checked literal factor is
\[
 \phi((a,b),(c,d))=
 \frac{[(a-b)Q(c,d)-(c-d)Q(a,b)](f(c)-f(a))}
 {(c-a)Q(d,b)-(d-b)Q(c,a)},\qquad Q(a,b)=a^2+ab+b^2 .
\]
Check this on the two row-internal and the two corresponding between-row positions (inverting/reversing the whole nonzero word is immaterial for liveness). In addition all directed scores, gaps, horizontal gap differences, \(g-G\), \(jk-rl\), and signed raw/score pairwise differences on the atom are required nonzero.

Three exact certificate checks are included in [the BigInt regression](../experiments/check_support_fixed_roster_horizontal_prime_menu.js):
- Modulo 79 at \((s,u)=(22,6)\), the atom is live and \(t=0\). The distinct signed raw/score dictionaries and the literal factors are actually checked.
- Modulo 59 at \((s,u)=(1,42)\), the atom is live, \(t=4\), \(D=17,N=34\), so it has the fixed desired \(H_{\rm hor}=2\).
- On one integer fan \(s=22,u_1=222,u_2=562\), the exact common level is \(16193601074364269985793\), and the same five visible roots are \((18974736,2108238;95831,21083040)\) and \(x=25299648\). Both octets are live at the same old \(p=79\), and at their respective fresh \(q_1=83,q_2=113\). All **11** palette roots are signed-raw and signed-score isolated at all three primes. The complete bank \([80,160]\) has \(A_s(u_1)\)-prime divisors precisely \(\{83\}\), and \(A_s(u_2)\)-prime divisors precisely \(\{113\}\); both exact \(A_s(u_i)\) are nonzero.

## 2. Choosing the common p and the new bank at polynomial height

Let \(B(S,U)\) be the polynomial product of all liveness and individual signed-isolation tests described above, including each required nonzero raw and score. Its degrees and heights are fixed. For old \(p\), use \(T(S)=108S^4+1\), a factor of \(t=(108S^4)^3+1\). From the mod-79 witness choose a primitive rational irreducible factor \(P_0(S)\mid T(S)\) vanishing at \(S=22\bmod 79\) (the content is prime to 79). Some coefficient of \(B(S,U)\) as a polynomial in \(U\) is not divisible by \(P_0\) in \(\mathbb Q[S]\): otherwise integral primitive divisibility would contradict the witness. Hence outside finitely many primes, every root \(s_0\) of \(P_0\) modulo \(p\) has \(B(s_0,U)\not\equiv0\bmod p\), by its nonzero resultant with that coefficient. Take arbitrarily large completely split primes \(p\) in the fixed splitting field of \(P_0\). Combine \(s\equiv s_0\bmod p\) and \(s\equiv1\bmod59\) by CRT with \(1\le s\le59p\). This makes \(p\) a true divisor of \(t\); the old geometry remains live for all but \(O(1)\) target parameter residues modulo \(p\).

Now specialize the integer polynomial \(A_s(U)\) at this **one** integer \(s\). The mod-59 witness ensures that it has a primitive irreducible factor \(P_s(U)\) with \(P_s(42)=0\bmod59\). Here the content is prime to 59 by the fixed leading coefficient. Because \(tB(s,42)\ne0\bmod59\), Gauss's lemma gives \(\gcd_{\mathbb Q[U]}(P_s,t B(s,U))=1\). Remove the primes dividing its leading coefficient, discriminant and that resultant. There are \(O(\log p)\) such exceptional primes: the fixed-degree coefficient heights, including the heights of primitive factors of \(A_s\), are \(p^{O(1)}\) by the elementary height bound from bounded degree and Cauchy root bounds. Every remaining completely split prime in the splitting field of \(P_s\) has a root of \(P_s\) yielding a live nonnative \(H_{\rm hor}=2\) atom.

The splitting field now varies with \(p\); using fixed-field Chebotarev alone would not prove the polynomial-height claim. The fields have bounded degree and absolute discriminant at most \(p^{C_0}\) for one absolute constant: ramification is supported on the leading coefficient and polynomial discriminant of \(P_s\), whose product has polynomial height, and bounded-degree local extensions have bounded discriminant exponent. The uniform completely split count follows from [Thorner–Zaman, Theorem 3.1 and (3.2)](https://arxiv.org/pdf/1604.01750) by taking the identity class and the trivial abelian subgroup, with the fixed-degree interpretation:
\[
  \pi_{\mathrm{split}}(X)\gg_d \frac{X}{D_L^{5}\log X}
  \quad\text{for }X\ge C_d D_L^{C_d}.
\]
Finitely many small-discriminant fields are absorbed by ordinary fixed-field Chebotarev; the trivial field uses the prime number theorem. Take \(X=p^{C_1}\) with fixed \(C_1\) sufficiently large compared to \(C_0\) and the degree bounds. The count above is \(\gg p^3\) *above* \(p^2\), even after dropping the exceptional primes. By dyadic pigeonhole, there is a common bank \([Q,2Q]\) in polynomial range \(p^2/2\le Q\le X\) containing at least \(m=\lfloor p^{1/4}\rfloor\) eligible primes. Select distinct \(q_1,\ldots,q_m\) there and a certified good residue \(U_i\bmod q_i\) at each.

## 3. All named banks, signed dictionaries, and exact roots stay physical

Independently choose \(u_i\in[W,2W]\) with \(u_i\equiv U_i\bmod q_i\), where \(W=\lceil(2Qp)^3\rceil\); delete the \(O(1)\) possible exact roots of \(A_s\) in each progression. For each other prime \(q\) of the bank and for the old \(p\), the conditional mass of each \(u_i\bmod q\) is \(O(1/q)\) (or \(O(1/p)\)), since the step is a unit and the progression has length \(\gg W/Q\). At \(q_i\) its own atom always passes the certified modular tests. At \(p\) failure of its own atom has probability \(O(1/p)\) by the old coefficient choice. At any designated observing prime, each cross-parameter signed raw or signed cubic-score collision involving an unfrozen parameter is the zero of a nonzero polynomial of bounded degree after conditioning on any other parameter. For within-parameter pairs not part of the certified atom, nonidentity up to sign is immediate from the actual formulas for \(Y,Z,V\), including the same-leading-term comparison \(Y-V=-3U\); the cubed formulas are also nonidentical up to sign, with nonzero fixed leading coefficients on all sufficiently large primes. Thus failure of entire-palette isolation has probability \(O(m^2/p+m^3/Q)=o(1)\). The shared visible roots occur just once in this dictionary.

Each nonzero \(A_s(u_i)\) has height \(p^{O(1)}\) and therefore only \(O(1)\) prime divisors in the bank. Conditional on \(u_i\), the probability that one of those divisors *other than \(q_j\)* also divides \(A_s(u_j)\) is \(O(1/Q)\) by the same uniform residue bound and the fixed nonzero leading coefficient. The remaining potential common divisor \(q_j\) is tested on the first independent parameter **before** conditioning it: \(q_j\ne q_i\), and \(\Pr(q_j\mid A_s(u_i))=O(1/Q)\). Summing over \(i\ne j\) costs \(O(m^2/Q)=o(1)\). This controls the **whole bank**, not merely the designated distinct choices \(q_i\). Every valid mark divides \(A_s(u_i)\), so no future choice of another bank prime can cover two of these octets.

Choose one successful outcome. The ambient palette has exactly \(n=5+3m\) positive distinct roots by isolation; all roots are \(\ll\max(s,W)^4=p^{O(1)}=n^{O(1)}\). Each atom is a real eight-root scalar equality in the same original \((p,t)\) roster and retains nonzero open horizontal numerator/denominator and genuine angular factors at its own q. There is no additive shift or extra encoded payload. The demonstrated obstruction is to short early menus at fixed prefix, not to using more actual true root witnesses, nor to global count bounds that use the full density and weights of a genuinely hard roster.
