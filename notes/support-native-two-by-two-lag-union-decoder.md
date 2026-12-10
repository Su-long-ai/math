# A literal two-by-two native-lag support determines a whole original octet

Keep the original signed score equality
\[
 f(a_1)+f(a_2)+f(x)+f(x')=f(b)+f(y_1)+f(y_2)+f(y'),
 \qquad f\in\mathbf Z[X]\text{ fixed cubic}.
\]
All roots belong to the same actual alphabet \(A\subset[-M,M]\), \(n=|A|\); \(T=\int|F|^8\), \(L=M^{o(1)}\). The four entries
\[
 t_{ij}=f(a_i)+f(x)-f(b)-f(y_j),\qquad 1\le i,j\le2,
\]
are precisely four genuine native \(2+2\) lags, not synthetic functions of a finite-field model. The complementary scores agree with these lags after reversing the signs on that shore of the same original equality. Write \(c=f(a_1)-f(a_2)\) and \(h=f(y_2)-f(y_1)\), so \(t_{1j}-t_{2j}=c\) and \(t_{i1}-t_{i2}=h\).

We omit \(t_{ij}=0\) (each costs \(T_4^2\ll Ln^4\)) and the four equal-score pairs \((a_1,a_2),(y_1,y_2),(x,b),(x',y')\). Each equal-score pair has \(O_f(n)\) possibilities and its original eight-slot mass is at most \(O_f(n)T_6\ll Ln^5\) by Fourier absolute values, regardless of the two original signs. This is one reusable \(Ln^5\) deletion, not a cost once per forecast. In what follows, all four indicated signed differences are therefore actually nonzero.

## 1. The physical two-head receiver never needs the multiplicity or an assignment of primes

For a nonzero integer \(D\) of polynomial height, write \(m_D(t)=\prod_{p\nmid D,\,v_p(t)\ {\rm odd}}p\). Choose \(D=D(a_1,a_2)\) by any fixed early rule. Define the actual squarefree union
\[
                 R_D=\operatorname{lcm}_{i,j}m_D(t_{ij}).
\]
For this receiver even a polynomial-height upper support \(N\) with \(R_D\mid \operatorname{rad}|N|\) suffices. Given \(a_1,a_2,N\), enumerate membership of each prime of \(N\) among the four slots. This has at most \(16^{\omega(N)}\ll L\) choices. Restore the four ordinary signed squarefree kernels \(d_{ij}\) by assigning the omitted primes of \(D\) and the signs; this is another subpower cost. The exact original levels have \(t_{ij}=d_{ij}u_{ij}^2\). No distribution assumption on the divisor labels is used.

For each fixed column \(j\),
\[
 d_{1j}u_{1j}^2-d_{2j}u_{2j}^2=c,\qquad
 (d_{1j}u_{1j})^2-d_{1j}d_{2j}u_{2j}^2=d_{1j}c\ne0.
\]
The uniform split/Pell norm bound in the [adjacent native receiver](https://github.com/Su-long-ai/math/blob/e3269c06129647261f86c07860f468f9c99d3b98/checkpoints/original-adjacent-native-lag-squarefree-supplier.md) gives \(\ll L\) pairs of polynomial-height integer solutions in each column. This holds whether the quadratic algebra is split, real or imaginary, including opposite signed kernels. Taking the product of the two *bounded* candidate lists gives \(\ll L\) candidate tuples of four exact integer lags. For such a tuple, a valid row gives \(h\), a nonzero true signed cubic difference, hence \((y_2,y_1)\) has \(\ll L\) actual lifts. Next \(t_{11}-f(a_1)+f(y_1)=f(x)-f(b)\ne0\) determines \((x,b)\) to \(\ll L\) actual lifts. Finally the original equality fixes the nonzero binary \(f(x')-f(y')\), with \(\ll L\) lifts. In all three binary steps use
\[
 f(u)-f(v)=(u-v)\,[\ell(u^2+uv+v^2)+q(u+v)+r]
\]
with fixed leading coefficient \(\ell\ne0\), then factor the nonzero original difference and solve a nonconstant quadratic for one actual endpoint. Thus the complete receiver has at most \(\ll L\) original octets **per two actual heads and support name**, without any overheight hypothesis.

Consequently any arbitrary early \(J\)-menu for an upper support \(N\) after \(a_1,a_2\) costs at most \(L(n^5+n^2J)\) in original octets. At \(T\ge n^{5+\delta}\), \(M=n^{O(1)}\), this applies in particular to the menu of every positive \(N\le n^{3+\delta-\epsilon}\). Thus the genuine squarefree \(R_D>n^{3+\delta-\epsilon}\) outside power-small original mass. The full union need not divide one lag. It is not the parity kernel of the product of the four lags: if a prime has odd valuation in two entries, the union retains it even when the product valuation is even. The proof uses the exact, complete prime support of the four individual odd-valuation kernels, not an arbitrary subpacket. The receiver transposes: one may take the two actual negative pivots \(y_1,y_2\) as early heads, use the fixed shift \(h\) in each row, then the exact \(c\) to recover \((a_1,a_2)\), and continue identically.

## 2. A mixed squarefree native support that is readable without ANY supplied raw root

The additional boundary score difference \(c=f(a_1)-f(a_2)\) is itself a genuine two-root cubic difference. Form
\[
                    C_D=\operatorname{lcm}(R_D,\operatorname{rad}|c|).
\]
Given only an arbitrary polynomial-height \(N\) whose prime support contains that of \(C_D\), all possible nonzero \(c\)'s are integers of polynomial height supported on \(N\). These have at most \(L\) values uniformly. Indeed for fixed \(\sigma>0\),
\[
 \#\{m\le M^{C_0}:\operatorname{supp}(m)\subset\operatorname{supp}(N)\}
 \le M^{C_0\sigma}\prod_{p\mid N}(1-p^{-\sigma})^{-1}
 = M^{C_0\sigma+o(1)} ;
\]
the last sum in the logarithm is \(o(\log M)\) since \(\omega(N)=O(\log M/\log\log M)\) and the local factors are uniformly bounded at fixed \(\sigma\). Signs cost two. As \(\sigma\) is arbitrary this is \(M^{o(1)}\). Each nonzero \(c\) determines \(\ll L\) actual pairs \(a_1,a_2\) by the binary difference factorization, then determines the early \(D\) and activates §1. Thus any fixed global \(J\)-menu of polynomial-height upper support names captures at most \(L(n^5+J)\) original octets. In particular
\[
                   C_D>n^{5+\delta-\epsilon}
\]
outside power-small mass at the original \(T\ge n^{5+\delta}\). This is a mixed squarefree carrier for the real four-lag union **and** the genuine two-root difference. The additional \(\operatorname{rad}|c|\) cannot be silently deleted from the zero-prefix decoder, and the global price does not show the labels are available in a small menu. Neither the mixed nor the four-lag carrier is a single-lag or a matched harmonic conductor.

## 3. Five-root early certificates and literal private opposite corners

Fix a five-root physical prefix containing the two positive pivots (or transpose first, so it contains the two negative pivots). Allow a polynomial-height nonzero \(D_5\) depending on those five roots; it can incorporate old early information. If \(R_D/\gcd(R_D,D_5)\le J\), then \(N=D_5 m\), \(1\le m\le J\), is a valid upper support. For a fixed two-pivot pair enumerate the three additional early roots (at most \(n^3\)); this is one \(n^3J\)-menu in §1. It follows that
\[
 \#\{ \text{original octets with } R_D/\gcd(R_D,D_5)\le J\}
                    \ll L(n^5+n^5J).
\]
In particular, for fixed \(\epsilon<\delta\), the residual prime product is \(>n^{\delta-\epsilon}\) on the same original stock after any fixed finite family of five-head tests. For an arbitrary prescribed five slots, pick two of its same-sign roots for the pivot pair, interchange signs if needed, and choose the grid so one of its common roots is unread. Every genuine lag can then use a truly unread raw root. On that held prefix no smaller residual is obtained just by putting the known differences into a certificate.

More specifically, let \(P_{ij}\) pack the odd-valuation primes of \(t_{ij}\) that divide **none of the other three full lag integers**, and optionally exclude further polynomial-height support that can be put into all four five-head tests below. Use \(D=1\) for simplicity. To get a fresh product on column \(j\), freeze the five actual roots of column \(3-j\), including \(a_1,a_2\). Exclude the two full lag integers of column \(3-j\) and \(c\). Every remaining reported prime occurs in column \(j\) and cannot divide both of its lags because they differ by \(c\). It is therefore in exactly one corresponding \(P_{ij}\). To do the same on row \(i\), transpose the two-root receiver and freeze the five actual roots of row \(3-i\); exclude the two full lag integers of that other row and \(h\). Both endpoints of \(h\) are in that physical five-prefix. The same conclusion holds for that row. Thus, simultaneously,
\[
     P_{i1}P_{i2}>n^{\delta-\epsilon}\quad(i=1,2),\qquad
     P_{1j}P_{2j}>n^{\delta-\epsilon}\quad(j=1,2).
\]
Every row and column has a corner with \(P_{ij}>n^{(\delta-\epsilon)/2}\); the marked bipartite \(2\times2\) support has a perfect matching. So the same original octet supplies **two opposite corners**, each with such a large squarefree odd packet truly absent from all other three full lag integers. No claim of valuation one or of four individually large private corners follows. No finite-field phase significance or known name for either packet is assumed.

## 4. A larger aggregate of completely private primes after just four actual heads

Read the four **actual** pivots \(a_1,a_2,y_1,y_2\) and set \(D_4=c h(c+h)(c-h)W_4\) with any further nonzero polynomial-height certificate \(W_4\) on just those roots. If \(c=\pm h\), the four pivots solve a true \(2+2\) cubic equality (possibly in the mixed sign typing); there are at most \(T_4\ll Ln^2\) such ordered four pivots, and each has at most \(T_4\) exact completions in the remaining four slots, by Fourier absolute values. Thus this degeneracy costs \(Ln^4\). The earlier zero shifts \(ch=0\) are already excluded.

Every difference between two distinct \(t_{ij}\)'s is one of \(\pm c,\pm h,\pm(c+h),\pm(c-h)\). Thus every prime surviving \(D_4\) that lies in \(R_D\) belongs to precisely one of the **four full** lag integers. It is a genuine odd-valuation prime of that integer. We only need this implication: a prime that is individually private could still divide a difference between two *other* corners and so can be excluded by \(D_4\).

If \(R_D/\gcd(R_D,D_4)\le J\), then \(N=D_4m\), \(1\le m\le J\), is a valid upper support. Enumerating just the two negative pivots after the two positive pivots gives an \(n^2J\)-menu in §1, hence costs \(L(n^5+n^4J)\) on the original octets. At genuine excess, for \(J=n^{1+\delta-\epsilon}\) this is power-small. Thus an actual union of completely private odd-valuation primes (also avoiding any \(W_4\) chosen before the other four roots) has product \(>n^{1+\delta-\epsilon}\) on the same records, stronger than the row/column guarantees on the **total**. In particular at least one corner has a private product \(>n^{(1+\delta-\epsilon)/4}\). The row and column criteria still give the two opposite packets of §3; this strongest single corner need not be one of that opposite pair. Neither result says a specific finite-field character has been supplied.

The full score difference \(c\) has its original two raw roots; \(h\) has its own different physical pair. None of the squarefree unions of this note should be substituted for a native one-lag prime power. Their large size or early support entropy is proved only for the indicated exact-support statistics, not for an unrelated additive or multiplicative character response.

## 5. Direct two-cell Pell gives THREE fully private packets at the square-root scale

The preceding four-anchor gain can in fact be proved for **each fixed pair of cells**, not just the aggregate. Keep the same four true pivots and \(D_4\) of §4, and denote the common unknown signed binary score by \(g=f(x)-f(b)\). The two cells \(e,f\) have \(t_e=g+k_e\), \(t_f=g+k_f\) for known integer shifts \(k_e\ne k_f\) read from those four pivots. For this argument use the complete odd packets \(P_e^*=m_{D_4}(t_e)\), \(P_f^*=m_{D_4}(t_f)\); every one of their primes is absent from each other full lag. Therefore
\[
                   P_e^*P_f^*=m_{D_4}(t_e t_f)
\]
as literal integers. A proposed product name exposes the ordinary signed squarefree kernel \(d\) of \(t_et_f\) to only \(\ll L\) possibilities, by restoring the primes of \(D_4\) and the sign. The exact equation is
\[
 (2g+k_e+k_f)^2-d(2u)^2=(k_e-k_f)^2,\qquad t_et_f=d u^2 .
\]
For each \(d\) the polynomial-height split/Pell norm bound gives \(\ll L\) candidate exact \(g\)'s. The first true residual binary \((x,b)\) has score difference \(g\); the second \((x',y')\) has its exact difference from the original equality. Both are nonzero outside the original reusable \(Ln^5\) gate. Consequently the number priced by any \(J\)-menu on this pair product after the real four pivots is \(L(n^5+n^4J)\).

With \(B'=n^{(1+\delta-\epsilon)/2}\), all six pair products exceed \((B')^2\) on the same original excess stock after a finite union of power-small exceptions. There cannot be two individual packets \(\le B'\). Hence at least **three of the four original cells** have \(P_e^*>B'\), pairwise coprime and with the stronger property of being entirely absent from every other full lag integer in the grid. This includes an opposite pair at this stronger threshold. It supersedes §3's opposite-pair size conclusion if one allows these four-pivot exclusions; §3 still proves freshness against arbitrary specified five-head certificates and §4 its unconditional aggregate upper. Allowing any four-pivot \(W_4\) in \(D_4\) handles an independent early certificate. Without any extra early exclusions, each remaining individual lag also has nontrivial ordinary squareclass by the [single-lag supplier](https://github.com/Su-long-ai/math/blob/11bf2554/checkpoints/original-single-native-lag-quadratic-twist-menu.md); the presence of three private coordinates then gives rank four for the four ordinary squareclasses on that same good stock. With arbitrary \(W_4\) stripped the private argument on its own only gives rank at least three.

## 6. A fixed old native prime can select a good grid without selecting a different lag

This is a pointwise chart fact, not a new prime-bank assumption. Start with any one original \(2+2\) lag \(t=f(a)+f(x)-f(b)-f(y)\) and the same odd native \(p\mid t\), at any depth. Assume the eight actual scores have all different residues mod \(p\) in this record, as in a score-injected native stock. Let the complementary positive roots be \(u_1,u_2\) and negative roots \(v_1,v_2\). Each choice \((i,j)\) extends \(t\) to one of four actual grids by using \(a,u_i\) as the two positive pivots, \(y,v_j\) as the two negative pivots, and the same \(x,b\) in every cell. Put \(c_i=f(a)-f(u_i)\), \(h_j=f(v_j)-f(y)\). All four \(c_i,h_j\) are nonzero mod \(p\), and \(c_1\ne c_2,\ h_1\ne h_2\) there. Bad extension pairs have \(c_i=\pm h_j\bmod p\).

If either of the two lists of two sign-classes \(\{\pm c_i\}\), \(\{\pm h_j\}\) is distinct, there are at most two bad pairs. If both repeat, either no match or all four match. In the latter possibility their repeat would mean \(c_1+c_2=h_1+h_2=0\bmod p\), since the two original residues in each list differ. On the other hand \(p\mid t\) implies \(f(u_1)+f(u_2)=f(v_1)+f(v_2)\bmod p\) by the original exact equality, so
\[
       c_1+c_2+h_1+h_2=2[f(a)-f(y)]\not\equiv0\pmod p.
\]
This excludes the latter case. Thus at least two of the four genuine recuts have all four exact lag residues pairwise distinct; \(t\) is their unique \(p\)-divisible lag. In particular a canonical such grid can accompany any record in the already score-injected native stock, at its own original \(p\) and weight. Nothing here asserts that a further \(H'\) or \(I\) gate is live, or that a nonprincipal harmonic has large signed mass.
