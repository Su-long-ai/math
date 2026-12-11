# Original extremal phase expansion, and sharp limits on the crossed-word inference

This is an independent audit and falsifier for one physical scalar interface. The full near-unit reverse is true for an exact ratio-extremal alphabet; a merely positive correlation on that alphabet does not force a large root Fourier value, a polynomial contraction of the original transition, or mixing of a positive conditional word law. The signed growing example below is conditional on a growing excess, not a construction disproving the scalar upper.

## 1. Full original eight-root law: exact conductance and near-unit reverse

Write \(T=T_8(A)\), \(n=|A|\), assume \(T(B)/T\le (|B|/n)^s\) for every true subset and \(s\ge5\). On a uniformly chosen original balanced octet, choose two different positive slots uniformly as an ordered pair. Its kernel \(Q\) is reversible for the common true root marginal \(\pi\), even when different slots happen to hold the same root. Denote the actual unordered cut flow on one orientation by \(C(B)=\pi(B)Q(B,B^c)\). Let \(m\) be the number of positive slots in \(B\) and \(b=|B|/n\). Cauchy in the exact four-positive-score sum gives \(\Pr(m=4)\le b^{s/2}\) and \(\Pr(m=0)\le(1-b)^{s/2}\). Conditional crossing flow is \(m(4-m)/12\). For \(b\le1/2\) it follows that
\[
 C(B)\ge \tfrac14[1-b^{s/2}-(1-b)^{s/2}]\ge b/4,\quad
 \pi(B)\le3C(B)+b^{s/2}\le(3+4\cdot 2^{1-s/2})C(B).
\]
Using the smaller *uniform* side yields conductance at least \(1/5\) in \(\pi\), and singletons give \(\pi(x)\ge1/(4n)\). Cheeger's inequality supplies the \(L^2(\pi)\) Poincaré inequality with an absolute constant; the lower bound on \(\pi(x)\) gives the corresponding uniform variance bound.

Let \(g(x)=e(df(x))\), and \(h=H_A(d)/T\) for the full real autocorrelation \(H_A(d)=\int |F(\theta)|^4|F(\theta+d)|^4d\theta\). At fixed true positive score \(v\), the positive and negative quartets are independent identical draws. Put \(U(X)=\tfrac16\sum_{|I|=2}\prod_{i\in I}g(X_i)\) on a true positive quartet. Exchangeability gives \(h=\mathbb E_v|\mathbb E(U\mid v)|^2\le\mathbb E|U|^2\). Expanding the 36 terms gives six diagonal, 24 overlap-one terms with real mean \(\gamma=\mathbb E_Q g(x)\overline{g(y)}\), and six disjoint terms of real average at most one. Thus
\[
  1-\gamma\le\tfrac32(1-h),\qquad
  1-|F(d)/n|^2\ll 1-H_A(d)/T .
\]
This holds at every actual real \(d\). It is a near-maximum test, not a statement at a lower \(T/L\) scale.

## 2. Exact counterexample to a polynomial inference from merely positive \(H\)

Use a fixed odd depressed cubic \(f\). Let \(B\) be any exact ratio-extremal alphabet at exponent \(s\in[4,6]\), whose true scores are nonzero, have the same \(2\)-adic valuation \(e\), and whose divided scores \(2^{-e}f(B)\) all lie in one odd residue \(r\bmod16\). This is a constraint on actual scores. Form \(C=B\cup(-B)\) in **signed raw coordinates**. The two sets are disjoint by the residue guard. In every original signed equality on \(C\), congruence modulo 16, after dividing all scores by \(2^e\), forces the number \(j\) of \(+B\) roles on the positive shore to equal that on the negative shore. The levels \(j=0,\dots,4\) have exact sizes \(\binom4j^2 T(B)\), by an actual balanced recut to eight roots of \(B\). In particular \(T(C)=70T(B)\).

This \(C\) is genuinely ratio-extremal at the same exponent. For \(D\subset C\) let \(u=|D\cap B|/|B|\), \(v=|D\cap(-B)|/|B|\). By the same residue distinction the true mixed moment in layer \(j\) is bounded by \(T(B)u^{sj/4}v^{s(4-j)/4}\) by Hölder and the subset bounds on \(B\). With \(x=u/(u+v)\), put
\[
 M_s(x)=\sum_{j=0}^4\binom4j^2 x^{sj/4}(1-x)^{s(4-j)/4}.
\]
To prove \(2^s M_s(x)\le70\), note its convexity in \(s\) for fixed \(x\), so it suffices to check \(s=4,6\) (endpoints \(x=0,1\) by continuity). For \(s=4\) this is the maximum at \(x=1/2\) of the integral of \([1+2\sqrt{x(1-x)}\cos\theta]^4\). For \(s=6\) with \(z=2\sqrt{x(1-x)}\), exact expansion gives
\[
 64\,[M_6(1/2)-M_6(x)]=(1-z)(6+6z+102z^2-26z^3-62z^4+34z^5)\ge0 .
\]
Consequently \(T(D)\le T(C)(|D|/|C|)^s\) as claimed.

At the true \(d=2^{-e-2}\), the two sign copies have phases \(i,-i\) up to reversal. Thus \(F_C(d)=0\). Writing \(F=F_B\), the physical integrand \( |F_C(\theta)|^4 |F_C(\theta+d)|^4\) is \((F^2-\overline F^{\,2})^4\); the residue guard forces every term with different counts of \(F,\overline F\) to integrate to zero. Therefore \(H_C(d)=6T(B)=(3/35)T(C)>0\). The sign-copy function has the exact eigenvalue \(-1/7\) for the original \(Q\): each layer recuts to the same \(B\)-law and each prescribed root slot has the same \(B\) marginal, so conditional sign probabilities do not depend on the magnitude of the sampled root. The layer weights \(\binom4j^2/70\) give same-sign probability \(3/7\). In particular absolute polynomial contraction would fail on any growing realization of this construction, despite the true constant conductance.

For a true conditional law \(\Gamma\), keep just layers \(j=0,4\). It has fraction \(1/35\) of the **same** original octets, is invariant under every within-shore permutation, and has exactly the same full one-root marginal (the recut on each sign simply gives the original \(B\) marginal). Nevertheless the conditional kernel is disconnected, and the conditional lag phase is identically one at \(d\). Thus positive mass and even equality of physical marginals do not permit an independence inference about conditional words.

The construction is conditional-growing without needing any assumption beyond availability of a growing excess for a fixed odd depressed cubic on the source domain. Partition the actual alphabet by the \(O(\log M)\) choices of score valuation and odd residue; drop the at most three exact zero-score letters. Minkowski leaves one class carrying \(T/L\); take an exact ratio maximizer there at \(s=5\). If the original excess is \(n^{5+\delta}\), the maximizing subset grows by the elementary \(T(B)\ll L|B|^6\), and then the displayed reflection gives a growing exact extremal with the same fixed cubic. It is **signed**; translating all raw roots to the positive domain while retaining the same cubic would not preserve the construction. The unconditional finite positive-domain counterexample in the audit below already disproves any universal lower \(|F(d)|/n\gg (H(d)/T)^\alpha\).

A separate unconditional large positive-domain calibration (not claimed ratio-extremal) is the complete cube interval and an inert prime \(p\equiv2\bmod3\) of polylogarithmic size. Every nonzero \(a/p\) has \(|F(a/p)|\le p\) by complete cubic permutation and one tail. On arcs of length \(c/n^3\) around each primitive \(b/p^3\), both \(\theta\) and \(\theta+a/p\) are on primitive prime-cube arcs with true amplitude \(\asymp n/p\); the elementary complete prime-cube calculation gives this uniformly since \(p^4=o(n)\). Thus \(H(a/p)\gg n^5/p^5\), while \(T\le Ln^5\). Even a growing list of small physical harmonics can be tiny when the original correlation is \(T/n^{o(1)}\) on the fifth-scale endpoint.

## 3. Natural native crossing: single-slot reverse is distinct from the tautological two-slot mode

For the actual same-prime matched board write \(m_{v,t}\) for the counts of ordered positive quartets at exact sum \(v\) and mark \(t=f(X_1)+f(X_2)\bmod p\), and \(W_p=\sum_{v,t}m_{v,t}^2\). These are exactly the same physical octets as the earlier balanced recut: take old vertex \(X^\ast=(X_1,X_2;Y_3,Y_4)\) and opposite \(Y^\ast=(Y_1,Y_2;X_3,X_4)\). Their old signed levels agree whenever the two positive-like sums agree, and their marked binary lag is unchanged.

For an arbitrary nonnegative one-row function \(\varphi\), the exact Cauchy estimate is
\[
 \sum_{v,t}m_{v,t}\sum_{X:v,t}\varphi(X)
 \ \ge\ \frac1p\sum_v\left(\sum_{X:v}\sqrt{\varphi(X)}\right)^2
 \ \ge\ \frac Tp\left(\mathbb E_{\rm orig}\sqrt{\varphi}\right)^2.
\]
This is nonlinear domination of the true original one-row marginal, not independent equality of words. When \(W_p\le KT/p\), a near-unit **one-slot** matched phase \( \Re\mathbb E_{\rm match} e(d(f(X_1)-f(Y_1)))\ge1-\Delta\) genuinely implies
\[
 1-|F(d)/n|^2\ll\sqrt{K\Delta}
\]
on a ratio-extremal input: the raw-cleaned full mark is invariant under \(X_1\leftrightarrow X_2\); compare the two near-unit unit functions, bound \(\mathbb E_{\rm match}|g(X_1)-g(X_2)|^2\) by \(O(\Delta)\), and use the inequality above and §1. If an absolute \(o(T/p)\) edge error has been trimmed, transfer back to the full raw-cleaned match for the swap. If the raw-cleaned common alphabet differs from the original one, the original unmarked octet loss is uniform and adds its \(o(T)\) relative error to the comparison. The direct proof of that loss is fixed-root prime averaging: each actual root is in a fibre of size \(>B\) on at most \(L n/B\) bank primes, then sum over actual unmarked octets. No arbitrary masked law is substituted for the natural mark.

In particular feed the [earlier genuine ordinary phase gap](https://github.com/Su-long-ai/math/blob/40f57404cd99cf6d8900948b028b6afd23e28a07/notes/support-original-native-full-additive-correlation-audit.md) for the same modulus \(p\) and extremal original alphabet. The natural **crossed single-slot** phase has a gap \(\gg K^{-5}\) at every unit \(a/p\), absorbing power-small trims when \(K\) is subpower. The **two-slot matched binary phase** at that same \(a/p\) is instead identically one by its definition. A positive crossed lower of scale only \(T/(Lp)\) is too small to consume this near-unit reverse.

## Independent GitHub verification

[Exact-source regression PASS](https://github.com/Su-long-ai/math/actions/runs/48888433184/job/150348336046) on [the pinned fixture](https://github.com/Su-long-ai/math/blob/d45a0db4618ff2e4c79b7be0ff91260786db4df8/experiments/support-original-ratio-extremal-positive-h-zero-f.js): 525 exact subset extremality/Gram checks, 522 actual conductance cuts, and 8,448 real positive quartets. The pure and nonpure fixed \(x^3-7x\) signed fixtures each have \(T=190120,H=16296,F(d)=0\); exact eigenvalue \(-1/7\) and the same-marginal disconnected \(\Gamma\) of size 5432 are checked root by root. The positive pure alphabet \(\{1,8,17,40\}\) is also exactly ratio-extremal at \(s=5\) and gives \(F(1/2)=0\), \(H(1/2)=284\) on \(T=2716\). These checks are literal physical equalities, not asymptotic high-excess experiments.
