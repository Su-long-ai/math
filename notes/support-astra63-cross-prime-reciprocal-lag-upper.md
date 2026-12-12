# A true cross-prime upper for reciprocal-cube perturbations of one physical lag

**An all-amplitude upper for a specified physical family, not the unrestricted theorem.** Let \(f\in\mathbb Z[X]\) have degree three, let \(A\subset[-M,M]\cap\mathbb Z\), \(n=|A|\), and assume \(A\subset\{x:|x|\ge c_0 M\}\) for fixed \(c_0>0\). For the principal range take \(P\asymp n\) and \(M\asymp P^2\). Work with the original \(F(\theta)=\sum_{x\in A}e(\theta f(x))\), \(T=\int |F|^8\), \(r(t)=\widehat{|F|^4}(t)\), and the genuine nonnegative real
\[
               H(d)=\int |F(\theta)|^4|F(\theta+d)|^4\,d\theta
                    =\sum_t r(t)^2 e(td).
\]
No angular height, hypothesis on amplitudes, or cancellation at neighbours is used.

Fix \(0<\eta<1\), \(0\le\alpha<\eta\), and \(0\le\tau<1\). For every common real \(d_0\) and every common real \(c\) with \(P^{-\alpha}\le |c|\le C P^\tau\), uniformly in their values,
\[
 \boxed{\quad \sum_{p\sim P} H(d_0+c/p^3)
       \ll_{f,c_0,\eta,\alpha,\tau,C} P(\log(3M))^2n^5+P^{1-\kappa}T,\quad}       \tag{1}
\]
where the sum can be over any subset of prime denominators in \((P,2P]\), and one can take
\(\kappa=\min(1/8,(1-\tau)/14,(\eta-\alpha)/8)>0\). The same theorem with \(p\) replaced by all integer \(m\in(P,2P]\) holds. In particular the estimate already concerns the original whole \(H\), rather than a nearby phase, a mod-\(p^3\) moment, an alternate alphabet, or a physical ledger computed on reselected octets.

## 1. Pay the original small lags, then oscillate in the true denominator

The range of \(t\) is \(|t|\ll_f M^3\). For \(|t|\le Y=P^{3+\eta}\), fix any three raw roots of an actual signed quartet. The fourth root has score in one true interval of length \(2Y\). On each of the two raw shells, \(|f'|\gg_{f,c_0} M^2\) for \(M\) large and \(f\) is monotone there. So at most \(O_{f,c_0}(1+Y/M^2)\) roots are possible on the two shells together. Hence
\[
 \sum_{|t|\le Y} r(t)\ll_{f,c_0} n^3(1+Y/M^2).
\]
Since \(0\le r(t)\le r(0)=T_4\ll_f n^2(\log(3M))^2\) by the [actual cubic image bound](https://github.com/Su-long-ai/math/blob/148273d1779039f23f6dedbeafb76dcccb64e07f/checkpoints/original-cubic-image-fourth-and-global-eighth-saving.md), their squared inventory total is \(\ll_{f,c_0}n^5(\log(3M))^2(1+Y/M^2)\). In the main range \(Y\ll M^2\), the low-lag stock is paid at fifth scale, including \(t=0\).

For the remaining actual lag \(t\) with \(Y<|t|\ll_f P^6\), the fourth derivative of \(x\mapsto ct/x^3\) has absolute magnitude comparable to \(\lambda=|ct|P^{-7}\) on \((P,2P]\). It has constant sign; conjugate the sum if needed. Use the [explicit fourth-derivative bound of Arias de Reyna, arXiv:2407.02094v1, Theorem (1)](https://arxiv.org/pdf/2407.02094) with \(d=4\), so
\[
 \frac{1}{P}\left|\sum_{P<m\le2P} e(ct/m^3)\right|
   \ll P^{-1/8}+\lambda^{1/14}+(P^4\lambda)^{-1/8}.
\]
Our two strict margins give \(\lambda\ll_f P^{-1+\tau}\) and \(P^4\lambda\gg P^{\eta-\alpha}\), proving \(O(P^{-\kappa})\). The estimate is applied **before** restricting the positive physical observable to prime samples; no derivative cancellation statement for primes is needed.

Expand the same original \(H(d_0+c/m^3)\) and sum over integer \(m\). The phase \(e(d_0t)\) has modulus one and is common for all \(m\). Take an absolute value only in bounding the fixed-\(t\) coefficient sum. The small lags cost \(P n^5(\log(3M))^2\); the large ones cost \(P^{1-\kappa} \sum_t r(t)^2=P^{1-\kappa}T\). Finally, \(H\ge0\) pointwise allows restriction to **any** prime subset. This proves (1). Without \(M\asymp P^2\), if \(M\le P^C\), one may take a larger fixed derivative order to treat the high range, retaining explicitly \(1+Y/M^2\) in the low-lag term. If the lower raw shell bound is absent, that low-lag price is not asserted.

## 2. An actual native-prime application with no common numerator requirement

Take \(Q=P^\alpha\) and a small fixed \(\tau\), with \(a/p^3\) a primitive native phase (\(p\nmid a\)) contained in a genuine circular arc
\[
 \left\|a/p^3-u/q\right\|\le P^{-3+\tau}
                      \quad\text{for some }1\le q\le Q,\quad u\bmod q.
\]
Choose representatives of the physical difference and write it exactly as \(v/(q p^3)\) with integer \(v\), where \(0<|v|\le8qP^\tau\). Zero is excluded because the primitive phase has reduced denominator \(p^3>q\). Each eligible triple \((u,q,v)\) specifies one genuinely common \(d_0=u/q\) and one common \(c=v/q\), without a rounding error in either. Summing (1) for these \(O(Q^3 P^\tau)\) triples gives
\[
 \sum_{p\sim P}
     \max_{\substack{a\bmod p^3,\ p\nmid a\\
               a/p^3\text{ in the indicated arcs}}} H(a/p^3)
 \ll P^{1+3\alpha+\tau}
     \left(n^5(\log(3M))^2+P^{-\kappa}T\right),                   \tag{2}
\]
with the maximum zero if the list is empty. In particular take \(T\ge n^{5+\delta}\); choosing \(3\alpha+\tau+\xi<\min(\delta,\kappa)\) shows that only a power-small share of the whole prime bank can have \(H(d)\ge T n^{-\xi}\) in any of these arcs. These are true phase restrictions on the same raw alphabet. More generally, one can apply (1) to any genuine menu of specified pairs \((d_0,c)\) whose size has the same power slack; the \(d_0\)'s need not be rational for that formulation. A different freely chosen \(d_0\) for every prime is **not** covered.

A proper-only signed ledger obtained by deleting a uniformly small original mass is covered at a threshold larger than the deletion: if its coefficientwise deletion has total at most \(D_p\), then \(|H_{\mathrm{proper},p}(d)-H(d)|\le D_p\) exactly at the same physical \(d\). For example, deleting original repeated labels only costs \(O_f(nT_6+n^{1/2}(\log(3M))^{1/2}T^{3/4})\): across shores cancel the repeated root, and within one shore integrate \(|F(2\theta)||F(\theta)|^6\) and use Hölder. At \(T\ge n^{5+\delta}\) this is \(O_f(T n^{-1/2+o(1)})\) in the principal range. This does not apply to a heavily signed weighted ledger with no small-deletion domination, or switch a prime-specific filtered ledger with no proven total-mass comparison.

It remains open whether the supplied strong central winners are in such a shared real menu. Large generic native numerators away from that menu are not bounded by (2); they cannot be declared excluded by a retuning that changes the actual real displacement. This is distinct from the [regular one-prime obstruction](support-astra63-regular-prime-cube-torsion-centres.md), which in particular does not assume excess or a broad high raw shell across the bank.

## 3. Distinct owner classes with no cardinality penalty, when the actual pair law permits it

Let \(X\) denote an ordered positive four-root shore, with true integer sum \(v(X)=\sum_i f(X_i)\), and take a fixed two-slot score \(\beta(X)=f(X_1)+f(X_2)\) (any common choice of two slots is equivalent). Before any denominator is selected, partition the true shores into arbitrary classes \(C\), or more generally supply nonnegative weights \(w_C(X)\) with \(\sum_C w_C(X)\le1\). For each \(C\), choose a fixed common physical \(d_{0,C}\) and common \(c_C\ne0\) in the range of (1). Define
\[
 H_C(s)=\sum_v
       \left|\sum_{X:\,v(X)=v} w_C(X)e(s\beta(X))\right|^2.
\]
This is nonnegative on the real line. Its Fourier coefficients \(R_C(t)\) count genuine original matched octets with the same class on both shores, weighted by \(w_C(X)w_C(Y)\) and with actual \(\beta(X)-\beta(Y)=t\). The original \(H\) is the corresponding unweighted square when the whole shore has one class, by the same four-on-four Fourier recut. Therefore \(\sum_C R_C(t)\le r(t)^2\) coefficient by coefficient, including each low \(t\). Apply the denominator derivative to each \(H_C\) at \(d_{0,C}+c_C/m^3\), followed by positivity and summing. This gives
\[
 \sum_{p\sim P}\sum_C H_C(d_{0,C}+c_C/p^3)
       \ll P n^5(\log(3M))^2+P^{1-\kappa}T ,
\]
with **no factor depending on the number of classes**. All weights, class identities and parameters must be the same in the true stock before varying the prime. They need not be proportional to the frequencies and are not allowed to be reassigned after examining the prime. One may increase the fixed derivative order to allow any fixed polynomial upper bound \(|c_C|\le P^B\), while retaining \(|c_C|\ge P^{-\alpha}\) and a (possibly much smaller) fixed \(\kappa>0\) depending on \(B\). In particular if \(c_C\) is an unreduced true integer numerator, reducing it modulo \(p^3\) changes no phase and may be omitted.

A same-class square is a substantive positivity condition. In a first-owner assignment the other shore does not automatically carry the same class; one cannot simply substitute these squares for that actual signal.

## 4. A one-sided assignment with a controlled physical per-four-sum menu

For this extension take \(A\subset[c_0M,M]\) (one sign), and a hard partition independent of the denominators. Write \(r_v\) for the number of true shores having sum \(v\), \(r_{v,C}\) for the restricted count, and \(C_v\) for the number of nonempty classes present at that **true** \(v\). Set
\[
 A_{v,C}(d)=\sum_{X:\,v(X)=v,\ X\in C} e(d\beta(X)),\qquad
 B_v(d)=\sum_{X:\,v(X)=v} e(d\beta(X)),
 \qquad d_{C,p}=d_{0,C}+c_C/p^3 .
\]
The actual one-sided signed signal considered here is
\[
                 S_p=\sum_{v,C} A_{v,C}(d_{C,p})\overline{B_v(d_{C,p})}.
\]
This includes every opposite shore on the same original integer \(v\), not just those assigned a coincident key. Cauchy with \(\omega_{v,C}=r_v/r_{v,C}\) gives
\[
 |S_p|^2\le T\,\mathcal G_p,\qquad 
 \mathcal G_p=\sum_{v,C}\omega_{v,C}|A_{v,C}(d_{C,p})|^2 ,
\]
since \(\sum_C \omega_{v,C}^{-1}|B_v(d_{C,p})|^2\le r_v^2\), using \(|B_v|\le r_v\) at each real lag separately. The full Fourier mass of these positive squares, before selecting their arguments, is \(\sum_{v,C}\omega_{v,C} r_{v,C}^2=T\).

In the low-lag modes \(|t|\le Y\), fix the first true shore \(X\) and \(y_1\) in its counterpart \(Y\). Then \(f(y_2)\) must be in an interval of length \(2Y\) on the high raw shell, giving \(O_{f,c_0}(1)\) possibilities. Once this pair is chosen, the remaining binary positive score is fixed, and the ordered pair \((y_3,y_4)\) has at most \(L=M^{o(1)}\) choices. For completeness, after depressing the fixed cubic and clearing its leading coefficient, this binary problem becomes
\[
 (U+V)(U^2-UV+V^2+\kappa_0)=d,
\]
with fixed \(\kappa_0\), \(U=3a_0y_3+b_0\) and \(V=3a_0y_4+b_0\). On this same-sign high shell \(U,V\) have the same sign and the second factor is positive and large, so if there is a solution \(d\ne0\); enumerate divisors of \(d\) and solve a quadratic. All heights are polynomial in \(M\). Thus for each fixed \(X\) the number of low-lag counterparts in its true row is \(O(Ln)\). The normalized low-lag mass is consequently
\[
                 \ll L n\sum_{v,C}r_v \ll L n\sum_v r_v C_v .
\]
The same high-lag calculation and Cauchy over the primes now give
\[
 \sum_{p\sim P}|S_p|
     \ll P\sqrt{T\left(Ln\sum_v r_v C_v+P^{-\kappa}T\right)} .
\]
At \(T\ge n^{5+\delta}\), if \(n^{-4}\sum_v r_v C_v\le n^\gamma\) for \(\gamma<\delta\), this is \(P T n^{-c}\) with fixed \(c>0\) after subpower slack. In particular, a subpower number of active keys **per true four-sum row** suffices; a subpower menu per individual source quartet does not on its own imply this bound. This one-sided test still concerns the unmarked exact four-sum ledger. Imposing a new \(p\)-dependent marked pair condition inside the sum would lose the fixed-\(t\) derivative averaging and is not claimed.

[GitHub Actions finite identities](https://github.com/Su-long-ai/math/actions/runs/48986822845/job/150672107098): three fixed cubics on genuine high raw shells, with 8,555 occupied true lags each, 378 genuine short-lag quartets each, and 15/18/26 real prime denominators. The phase exchange against the independently evaluated physical \(H\) has maximum error \(3.73\cdot10^{-9}\). The fixed configurations check §1 arithmetic and phase signs, not the claimed asymptotic cancellation or the owner-key supply in §§3–4.

## 5. Keep an old native mark and vary a genuinely fresh denominator

An old native prime \(p_0\) **can** be retained exactly if it is frozen before varying the reciprocal denominator. Let it come from a bank \(p_0\asymp P_0\) of order \(P_0/\log P_0\), \(P_0\asymp n^{1+\beta}\) with \(0\le\beta<\delta\) in a genuine \(T\ge n^{5+\delta}\) regime, and keep the mark \(\beta_{12}(X)=f(X_1)+f(X_2)\bmod p_0\). Let \(\gamma(X)\) be one specific other two-slot score, for example \(f(X_1)+f(X_3)\); this is a genuinely crossed lag. For a real phase \(d\) form
\[
 \mathcal S_{p_0}(d)=\sum_{v,b\bmod p_0}
     \left|\sum_{\substack{v(X)=v\\\beta_{12}(X)=b\pmod {p_0}}}
                 e(d\gamma(X))\right|^2 .
\]
Write \(W_{p_0}=\mathcal S_{p_0}(0)\) and \(D_{p_0}(Y)\) for its Fourier mass on actual \(|\gamma(X)-\gamma(Y)|\le Y\). The coefficients are nonnegative, their full sum is \(W_{p_0}\), and \(\mathcal S_{p_0}(d)\ge0\) at every real displacement. No unmarked phase is substituted in this definition.

Across the old bank, the part with exact integer \(\beta_{12}(X)-\beta_{12}(Y)=0\) contributes at most \(T_4^2\) to \(D_{p_0}(Y)\) for each prime: both complementary binary sums then coincide exactly. For the other part, each true octet has a nonzero integer marked difference divisible by only \(O_f(1)\) of the old primes at polynomial height. The unmarked true small **crossed** lags cost \(O_f(n^5(\log(3M))^2)\) as in §1, since the unmarked two-slot recut is symmetric in the positions. Therefore at all but a power-small fraction of the actual old bank, with arbitrary fixed positive Markov slack \(\epsilon\),
\[
 D_{p_0}(Y)\ll_f (\log(3M))^{O(1)}
                \left(n^4+n^\epsilon n^5/P_0\right).
\]
On the same old bank \(W_{p_0}\ge T/p_0\) by true four-sum row Cauchy, and \(W_{p_0}\ll n^\epsilon T/P_0\) at all but a power-small fraction by the same divisor count and the \(T_4^2\) exact zero budget. Thus \(D_{p_0}(Y)\ll W_{p_0} n^{-c}\) for small \(\epsilon\); these are fixed \(p_0\) conclusions.

Now choose an arbitrary common actual \(d_0\), which may itself be a primitive old \(p_0^3\) winner, and a common \(c\) in §1's range, and vary fresh prime \(q\sim P\asymp n\), \(q\ne p_0\). The identical denominator proof, applied to the fixed true crossed-mark ledger, gives
\[
       \sum_{q\sim P,\ q\ne p_0}\mathcal S_{p_0}(d_0+c/q^3)
        \ll P D_{p_0}(Y)+P^{1-\kappa}W_{p_0}
        \ll P W_{p_0}n^{-c'} .
\]
One may also take \(\gamma(X)=f(X_i)\), a genuine one-slot lag. Then the high raw shell gives no nonzero \(|f(x)-f(y)|\le Y\) for sufficiently large \(P\). Its exact zero unmarked mass is at most \(O_f(n T_6)\) by fixing the cancelled root (all roots are in high shells, with at most bounded score aliases). The mark-exact-zero part still costs \(T_4^2\) per old prime, so the same proof works; \(nT_6\ll n^2\log(3M)\sqrt T\) is even smaller than \(T n^{-c}\) at the putative excess. Proper displayed variants may use only independently justified light deletions of the marked population; full PSD in the denominator sum would otherwise be lost.

The argument is **not** a simultaneous re-selection of the old marked prime with each newly varying \(q\). If the mark were \(q\) itself, for each true matched octet the denominator sum would run only over divisors of its nonzero marked lag, and the derivative argument for that lag would stop applying. Nor does freezing \(p_0\) produce the required strong actual shifted values on a fresh-prime reciprocal menu. It proves an upper *if the candidate detunings have this physical form* and identifies the exact remaining supply issue.
