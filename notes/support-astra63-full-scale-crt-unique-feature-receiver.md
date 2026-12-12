# True CRT-unique horizontal words at the full square-root excess scale

**Status.** A genuine supply and mixed-angle receiver, not the unrestricted eighth-moment bound or a source-early secant menu on the unconditioned stock. This replaces the unnecessary \(Q^4 n\) loss in an uncentered trace comparison. It is compatible with a real crossed lag, an independently fixed native prime, and exact integer conservation.

Let \(A\) be a true subalphabet of size \(n\), \(F(t)=\sum_{x\in A}e(tf(x))\), \(T=\int|F|^8\ge n^{5+\delta}\). We work at polynomial height in \(n\), writing \(L=n^{o(1)}\). Let \(h\) be an actual bounded-height integer reading, injective on \(A\), such as \(h(x)=x\), or \(h=f\) after choosing a monotone piece. Let \(\Pi\) be the full prime dyad \(q\asymp Q\) of size \(r\asymp Q/\log Q\); a fixed positive proportion also works. For fixed slack take \(n^{1/2+\eta}\le Q\le n^{(1+\delta)/2-\eta}\).

For each actual \(x\), let \(G_x(q,q')\) be the indicator that \(q\ne q'\) and \(x\) is the unique root in \(A\) with its \(h\)-residue modulo \(q q'\). This uses the actual alphabet; no interval uniqueness or model lift assumption is made. The *same* predeclared \(G_x\) will be used throughout, also on any subalphabet to avoid relaxing the original uniqueness condition.

## 1. Residue features and the unavoidable scale of the harmless floor

Use one coordinate for each \((q,a\bmod q)\), and let \(A_x\) be the real symmetric matrix supported on coordinates \((q,h(x)\bmod q)\), with entries
\[
 (A_x)_{(q,h(x)),(q',h(x))}=\frac{\sqrt{q q'}}{r}G_x(q,q').
\]
Put \(A(t)=\sum_x e(tf(x))A_x\). For the unit vector \(u_{(q,a)}=(r q)^{-1/2}\),
\[
 u^*A(t)u=F_{\rm good}(t)=\sum_x w_x e(tf(x)),\quad
 w_x=r^{-2}\sum_{q,q'}G_x(q,q'),\quad
 \|A_x^*u\|^2\le 2Q.
\]
Here \((A_x^*u)_{(q',h(x))}=\sqrt{q'}\,r^{-3/2}\sum_qG_x(q,q')\). For fixed \(x\), each actual \(y\ne x\) blocks only divisor-many pairs \((q,q')\); the diagonal of the bank adds \(r\) pairs. Thus \(0\le1-w_x\le L n/Q^2\). The ordinary nonnegative coefficient expansion gives
\[
 \|F-F_{\rm good}\|_8\le L(n/Q^2)T^{1/8},\qquad T_4(F_{\rm good})\le T_4(F)\le Ln^2 .
\]
No pointwise comparison at the amplitude of interest is necessary.

Write \(L_0=\sum_x A_xA_x^*\), \(L_{\rm off}=A(t)A(t)^*-L_0\). This deletes precisely the two opposite incident repeats in the four-term squared Hilbert–Schmidt expansion. Since \(u^*L_0u\le 2Qn\),
\[
 \|L_{\rm off}(t)\|_{\rm HS}^2\ge (|F_{\rm good}(t)|^2-2Qn)_+^2
 \ge \tfrac12|F_{\rm good}(t)|^4-O(Q^2n^2).                \tag{1}
\]
The first inequality uses a single unit-vector matrix element and \(\|A(t)^*u\|^2\ge |u^*A(t)u|^2\). No definiteness of the per-root Boolean matrix \(G_x\) is needed.

## 2. Remove the other two true repeated edges without a \(Q^4 n\) term

In the expansion of \(\|L_{\rm off}\|^2_{\rm HS}\) write its physical roots cyclically \(a,b,d,c\) with score \(f(a)-f(b)+f(d)-f(c)\). Already \(a\ne b,\ c\ne d\); now remove \(a=c\) and \(b=d\). Each single removed contribution is
\[
 E(t)=\sum_x\left\|\sum_{y\ne x} e(tf(y))\,A_y A_x^*\right\|_{\rm HS}^2 .
\]
For example the first repeat gives \(\operatorname{tr}(A_x R_x^* R_x A_x^*)\) with \(R_x=\sum_{y\ne x}e(tf(y)) A_y\). Their intersection is independent of \(t\) and nonnegative, so the fully centered marked quartic \(C(t)\) is at least \(\|L_{\rm off}(t)\|^2_{\rm HS}-2E(t)\).

If \(y\ne x\), the product \(A_yA_x^*\) shares at most \(L\) intermediate prime coordinates, since a shared prime must divide the actual nonzero \(h(y)-h(x)\). Hence each entry is \(O(LQ^2/r^2)\) and its Hilbert–Schmidt norm is \(O(LQ)\). This bounds the constant coefficient \(E_0\) by \(LQ^2n^2\) when \(f\) is injective. If \(f\) has finitely many lifts at a value, the same bound follows from the bounded number of fixed-score aliases by Cauchy. For the nonconstant coefficient indexed by a nonzero difference \(f(y)-f(z)\), we have \(y\ne z\). In the Hilbert–Schmidt pairing of \(A_y A_x^*\) and \(A_z A_x^*\), their common *row* coordinates require primes dividing the also nonzero \(h(y)-h(z)\), so there are at most \(L\) such rows and at most \(r\) common columns. Consequently
\[
 \big|\langle A_y A_x^*,A_z A_x^*\rangle_{\rm HS}\big|
 \le L Q^4/r^3\le LQ.
\]
Each nonzero true score difference has \(L\) literal binary representations, by the cubic divisor factorization. Summing in \(x\) and using Plancherel over at most \(n^2\) frequencies yields
\[
 \|E-E_0\|_2\le L n^2Q.                                    \tag{2}
\]
The quarter-loop floor \(Q^4 n\) does not occur: a completely repeated 4-cycle was removed *before* comparing with the large signal. The same form has actual nonnegative Fourier coefficients, bounded \(c_v\le L r_v\) by divisor averaging on the four nonzero edge readings, where \(r_v\) is the true ordered signed scalar quartet count.

From (1)–(2),
\[
 C(t)\ge \tfrac12|F_{\rm good}(t)|^4 -LQ^2 n^2-2|E(t)-E_0|.   \tag{3}
\]
For \(H(d)=\int |F(t)|^4 |F(t+d)|^4\), this gives, for every real \(d\),
\[
 \int C(t)|F(t+d)|^4\,dt \ge \tfrac12 H(d)-
 L\left(\frac{n}{Q^2}T+Q^2n^4+Q n^2\sqrt T\right).            \tag{4}
\]
Indeed the first error uses the \(L^8\) bound on \(F-F_{\rm good}\) and Hölder, the second multiplies by the true \(T_4\), the third uses (2) against \(\||F|^4\|_2=\sqrt T\). In the indicated range all three errors are power-small versus \(T\); this preserves every preexisting real winner \(H(d)\ge T/n^{o(1)}\), without a \(P_3\) average or a near-unit-amplitude assertion. At \(d=0\) ordinary \(L^2\) Cauchy gives \(\int C^2\gg T\), so the same CRT-unique horizontal supplier works on both actual shores of the original word.

## 3. A fixed native prime independent of the four auxiliary edge choices

Let \(p\) be a fixed original native prime. Equations in this paragraph use the true crossed score lag \(v\). Tag each actual quartet additionally by a fixed chosen raw or score reading modulo \(p\), with weighted counts \(c_{v,t}\) and \(\sum_{t\bmod p}c_{v,t}=c_v\). The two CRT-marked shores are paired at the **same** \(v,t\) and exact actual angle shift \(d\). The nonnegative owner weights
\[
 \gamma_{v,t}=\min\big(K_0,\ r_v/(p c_{v,t})\big)
\]
omit \(c_{v,t}=0\). Before truncation the weighted Fourier sum of \(\gamma_{v,t}c_{v,t}^2\) is exactly \(1/p\) times (4). Truncation changes it by at most \(T/(pK_0)\): for each \(v\), all discarded contributions have \(c_{v,t}<r_v/(pK_0)\), and there are at most \(p\) possible \(t\). Thus one retains the same crossed signed signal on a genuine two-shore weighted stock after both CRT markings and native \(p\)-matching, for \(K_0\) sufficiently subpower above the existing loss. Each individual target vertex becomes unique *once* its two adjacent auxiliary primes and their source residues are supplied. This does not make those auxiliary primes, or the resulting native secant parameter, a subpower unconditioned menu before the target.
