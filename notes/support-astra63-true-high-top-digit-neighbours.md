# True high neighbours across the next digit of a typical prime power

**PROVED near-sixth, low-fold supply.** Let \(X\) consist of \(n\) actual roots of polynomial height, \(S=f(X)\) for a fixed integral cubic, and assume \(|kS|\le n^{2+o(1)}\) for every fixed \(k\). Let \(F(\theta)=\sum_{x\in X}e(\theta f(x))\), where \(e(t)=\exp(2\pi it)\). Fix \(h\ge1\) and \(\beta>0\) with \(h\beta<2<(h+1)\beta\). For almost every \(p\asymp n^\beta\), fix **any one actual angle** \(\theta\) satisfying \(|F(\theta)|\ge n^{1-o(1)}\). Then at this same prime there exist
\[
                  n^{(h+1)\beta-2-o(1)}
\]
different **nonzero** top digits \(b\bmod p\), each with an actual lift \(a\bmod p^h\) for which
\[
                       |F(\theta+(b+pa)/p^{h+1})|\ge n^{1-o(1)}.           \tag{1}
\]
The top-digit population contains a subset of the same exponent with subpower doubling, even if its elements are read as integers in \([0,p)\). This does not assert a contiguous interval of digits, an a priori list of target secant parameters, or any estimate of the unrestricted scalar eighth moment.

## 1. Actual shift coefficients and two nested averages

Write \(T_{2j}=\int_{\mathbb T}|F|^{2j}\). The [general cubic fourth-moment estimate](https://github.com/Su-long-ai/math/blob/148273d1779039f23f6dedbeafb76dcccb64e07f/checkpoints/original-cubic-image-fourth-and-global-eighth-saving.md) gives \(T_4\le n^{2+o(1)}\), hence \(T_8\le n^{6+o(1)}\). For \(Y=2S\), Cauchy gives \(|Y|\ge n^4/T_4=n^{2-o(1)}\), with matching low-fold upper. On the same full-density set of primes, the [typical prime-power theorem](https://github.com/Su-long-ai/math/blob/61206379cf31c04c4ea4a6433dd260dd6b8e8998/checkpoints/original-typical-prime-powers-by-physical-extrapolation.md) applied to \(Y\) at both powers yields
\[
 |(kY-kY)\cap p^h\mathbf Z|\le n^{2-h\beta+o(1)},\qquad
 |(kY-kY)\cap p^{h+1}\mathbf Z|\le n^{o(1)}                                  \tag{2}
\]
for the finitely many fixed orders \(k\) below. This follows by adding one true representative of each occupied score class to each kernel element in (2), using ordinary low-fold growth, not replacing any roots.

Let \(W_D\) count the actual ordered four-against-four tuples with true score difference \(D\), so \(|F(\varphi)|^8=\sum_D W_D e(\varphi D)\). By Cauchy, \(W_D\le W_0=T_8\) for every \(D\). Put \(q=p^h,\ q'=p^{h+1}\) and
\[
 L_h(\varphi)=\frac1q\sum_{a\bmod q}|F(\varphi+a/q)|^8
             =\sum_{q\mid D}W_D e(\varphi D).
\]
In particular \(L_h(\varphi)\) is nonnegative, and \(L_h(\theta)\ge |F(\theta)|^8/q=n^{8-h\beta-o(1)}\). Set \(C_0=n^{8-h\beta}\), \(B_0=n^{(h+1)\beta-2}\). For the \(p\) children \(U_b=L_h(\theta+b/q')\), (2) and \(W_D\le T_8\) show
\[
 0\le U_b\le C_0 n^{o(1)},\qquad
 \sum_b U_b=pL_{h+1}(\theta)\le B_0 C_0 n^{o(1)}.                            \tag{3}
\]
As a function of \(b\), its discrete Fourier coefficients are the sums of \(W_D e(\theta D)\) over \(D/q\) in a fixed class modulo \(p\). There are at most \(n^{2-h\beta+o(1)}\) such classes, including possible cancellations within a class. Parseval in \(b\) and Cauchy bounding the square of the sum of these **complex** coefficients give
\[
                   \sum_b U_b^2
                \ge \frac{p\,L_h(\theta)^2}{n^{2-h\beta+o(1)}}
                \ge B_0 C_0^2 n^{-o(1)}.                                   \tag{4}
\]
There is no false-lift assumption on the modulo-\(p\) coefficient classes. By (3), terms below a sufficiently small subpower multiple of \(C_0\) account for at most half of (4). Using the individual upper bound in (3) for the others proves that at least \(B_0 n^{-o(1)}\) different \(b\)'s have \(U_b\ge C_0 n^{-o(1)}\). Omitting \(b=0\) does not affect the exponent.

For a fixed such child, the fourth-moment grid sum satisfies
\[
 \sum_{a\bmod q}|F(\theta+(b+pa)/q')|^4\le n^{4+o(1)} .
\]
Indeed its true coefficients are pair-against-pair shifts, each bounded by \(T_4\) by Cauchy; retain only the \(q\)-multiples and use the first bound of (2), with the factor \(q\) for the unnormalized grid sum. The eighth-moment grid sum is \(qU_b\ge n^{8-o(1)}\). Dividing these two inequalities gives one true peak (1), and the fourth bound also proves that each \(b\) has at most \(n^{o(1)}\) such high-amplitude lifts \(a\).

## 2. Small doubling of genuine winning digits

Choose a sufficiently slowly vanishing exponent for the level defining
\(\Lambda=\{\lambda\bmod q':|F(\theta+\lambda/q')|\ge n^{1-o(1)}\}\), so it includes the peaks already obtained. The fourth grid bound now for \(q'\), using the second part of (2), gives \(|\Lambda|\le B_0 n^{o(1)}\). Hence \(|\Lambda|=B_0 n^{\pm o(1)}\).

For actual pair-scores \(y\in Y\), write \(r_2(y)\) for their multiplicity and project the complex mass \(n^{-2}r_2(y)e(\theta y)\) modulo \(q'\) to a vector \(\mu\). Its unnormalized discrete Fourier transform satisfies \(\widehat\mu(\lambda)=F(\theta+\lambda/q')^2/n^2\), up to the immaterial sign convention. Since the \(q'\)-fibres of \(Y\) have size \(n^{o(1)}\) by (2), the projected \(\ell^{4/3}\) norm satisfies
\[
 \|\mu\|_{4/3}^4\le n^{-8+o(1)}\|r_2\|_{4/3}^4
      \le n^{-8+o(1)}\|r_2\|_1^2\|r_2\|_2^2\le n^{-2+o(1)}.
\]
Weight \(1_\Lambda\) by the conjugate phase of \(\widehat\mu\) on its support. Hölder, Parseval, and discarding phases in the fourth power of the dual Fourier sum give
\[
      (n^{-o(1)}|\Lambda|)^4
        \le \|\mu\|_{4/3}^4 q'\,E(\Lambda).
\]
Consequently \(E(\Lambda)\ge|\Lambda|^3 n^{-o(1)}\). Balog–Szemerédi–Gowers in \(\mathbb Z/q'\mathbb Z\) gives \(\Lambda'\subseteq\Lambda\) with \(|\Lambda'|\ge B_0 n^{-o(1)}\) and \(|\Lambda'+\Lambda'|\le|\Lambda'|n^{o(1)}\). The projection to \(b\bmod p\) has fibres of size at most \(n^{o(1)}\) by §1. Thus its image also has \(B_0 n^{-o(1)}\) vertices and subpower doubling. Actual least nonnegative representatives in \([0,p)\) have the same scale: each residue of their two-sums has at most two physical lifts.

This doubling statement concerns a **subset** of actual high winners with labels \((b,a)\) attached. It does not change the true input, conflate \(\theta\) with an arbitrary rational representative, or assume that the winning positions form a short interval.

## 3. Native binary marks on the same scores, if wanted

At the same typical \(p<n\), let \(F_{2,t}\) be the true binary score sum restricted to \(t\bmod p\), and \(K_p(\varphi)=\sum_t |F_{2,t}(\varphi)|^2 |F(\varphi)|^4\). Then \(K_p(\varphi)\ge |F(\varphi)|^8/p\) by Cauchy, so all peaks in (1) give genuinely high binary-marked amplitudes too. Write \(W^{\rm mark}_{D,p}\) for its actual nonnegative Fourier coefficients. The central coefficient is \(\sum_{v:p\mid v}r_{2,2}(v)^2\), where \(r_{2,2}(v)\) counts true two-against-two pairs of scores of difference \(v\). The \(v=0\) term is \(T_4^2\); each other polynomial-height \(v\) meets only \(O(1)\) primes in this dyad, so \(W^{\rm mark}_{0,p}\le n^{6-\beta+o(1)}\) for almost all such \(p\), and positivity of \(K_p\) bounds every \(|W^{\rm mark}_{D,p}|\) by that.

The true, positive average at the same angle is
\[
 \sum_{q\mid D} W^{\rm mark}_{D,p}e(\theta D)
          =q^{-1}\sum_{a\bmod q} K_p(\theta+a/q)
          \ge n^{8-(h+1)\beta-o(1)}.
\]
Thus (2) and the coefficient cap give \(n^{2-h\beta-o(1)}\) different nonzero true score shifts \(D\in q\mathbf Z\), each carrying \(n^{6-\beta-o(1)}\) marked tuples and \(\Re e(\theta D)\ge n^{-o(1)}\). This is physical shifted-score stock, **not** an assertion that the same tuples have original difference zero. At each such shift the tuples with an actual repeated root are at most \(O(nT_6)=n^{5+o(1)}\), since fixing the repeated true root leaves six slots and \(T_6\le T_4^{1/2}T_8^{1/2}\). Thus the shifted result also holds on actual proper tuples. For choices of \(h\) with \((h+1)\beta>2\) but \(\beta\ge1\), the binary-marked comparison uses a different diagonal exponent, and is not claimed here.

The remaining missing step is a true parameter/receiver supply on original difference zero, or a relation tying the new genuine top-digit structure to the original third-point secant geometry. No nonzero score shift is substituted into the unshifted ledger.


## 4. Real arcs cannot contain the new population at critical raw height

Suppose also \(M=n^{2+o(1)}\) and the unweighted true raw additive energy \(E_+(X)\le n^{2+o(1)}\). Let \(h=2\) and fix \(2/3<\beta<1\). For every fixed constant \(C>0\) there is a fixed \(c>0\) such that, at almost every \(p\asymp P=n^\beta\), any real arc of length \(C/n^2\) contains at most \(B_0n^{-c}\) of the winners in (1), uniformly in the true angle \(\theta\) and in the position of the arc. In particular the \(B_0n^{-o(1)}\) winners occur in at least \(n^{c-o(1)}\) disjoint cells of a regular real mesh of spacing \(1/n^2\). The progression in §2 is not asserted to be a real-frequency interval.

Here are the details, including the distinction between real ordering and residue ordering. Fix \(\kappa>0\) small enough that \(4-2\kappa>3\beta\) and \(\kappa<1\). The roots in \([1,n^{2-\kappa}]\) have cardinality at most \(n^{1-\kappa/4+o(1)}\): if there are \(k\), then their \(k^2\) ordered sums occupy \(O(n^{2-\kappa})\) integers and Cauchy gives \(k^4\ll n^{2-\kappa} E_+(X)\). Delete these roots, which changes every Fourier amplitude by at most \(n^{1-\kappa/4+o(1)}\). On the remaining positive roots the derivative of the fixed cubic has constant sign and magnitude \(\asymp_f x^2\), so every nonzero actual score chord \(D=f(x)-f(y)\) satisfies
\[
              n^{4-2\kappa+o(1)}\le |D|\le n^{6+o(1)}.
\]
In particular \(P^{\nu}\le |D|/P^3\le P^A\) for fixed \(\nu>0\) and \(A<\infty\). Uniformly in such a chord, the real phases \(D/k^3\bmod1\), over actual **integers** \(P\le k\le2P\), have discrepancy at most \(O(P^{-\nu_1})\) for a fixed \(\nu_1>0\). Indeed, for \(1\le m\le P^{\epsilon}\) with fixed small \(\epsilon>0\), put \(t=\log_P(m|D|/P^3)\) and \(j=\max(3,\lfloor t\rfloor+2)\). On \([P,2P]\) the \(j\)-th derivative of \(mD/x^3\) has constant sign and magnitude comparable to \(P^{t-j}\), with fixed comparison constants. [Heath-Brown's derivative estimate, arXiv:1601.04493v3, Thm. 1](https://arxiv.org/pdf/1601.04493) applies: all three terms have a fixed relative saving, since \(j-t\ge1-o(1)\), \(t\ge\nu\) and \(j\) lies in a bounded set. In the last term this saving before the auxiliary \(P^\epsilon\) is \(2t/[j^2(j-1)]\). Erdős–Turán yields the asserted discrepancy.

Consequently, for \(J\asymp_C P^3/n^2\), the uniform average over the same integers \(k\) of
\[
          J^{-1}\min\{J,(2\|D/k^3\|)^{-1}\}
\]
is \(O(P^{-c_1})\) for some \(c_1>0\); this follows by dyadic summation of the arc discrepancy, because \(P^3/n^2\) is a fixed positive power of \(P\). The expression is interpreted as \(1\) when the norm is zero. Multiply by the physical nonnegative chord multiplicities and sum to obtain a bound \(O(n^2P^{-c_1})\). By Markov the bound \(O(n^2P^{-c_1/2})\) then holds outside \(O(P^{1-c_1/2})\) integers \(k\), and hence at almost every prime in the dyad. The same choice is independent of \(\theta\) and of the starting label.

On a contiguous block of \(J\) integers \(g\) in the \(p^3\) angle grid, expand the actual second moment of the tail-root sum and use the exact geometric sum for each chord \(D\). The diagonal terms contribute at most \(Jn\); the preceding absolute non-diagonal bound gives
\[
   \sum_{g\text{ in block}}|F_{\rm tail}(\theta+g/p^3)|^2
           \ll Jn+n^2J P^{-c_1/2}.
\]
Any real arc of length \(C/n^2\) meets such a block up to a bounded split at the origin. Each claimed winner still contributes \(n^{2-o(1)}\) after deleting the low roots, proving the statement. No exponential estimate over primes is used; replacing the integer-modulus bank by its prime members occurs only after the power-small exception bound.

This test uses **all** chord differences. It does not still apply after narrowing to \(p\mid x-y\), since a fixed raw chord then appears at only a bounded number of primes in the dyad.

## 5. Common local digit menus and one honest removal of the highest raw digit

Again take \(h=2\), and write the cubic coefficients as \(f(x)=Ax^3+Bx^2+Cx+D\). Set \(L_r=f'(r)\) and \(Q_r=3Ar+B\). For the actual raw class \(x=r+pt\) and any winner labelled \(g=p^2a+pc+b\), its expression is exactly
\[
 F(\theta+g/p^3)=\sum_{r\bmod p} e_{p^3}(g f(r))\,U_r(c,b),\qquad
 U_r(c,b)=\sum_{r+pt\in X}e(\theta f(r+pt))e_{p^2}(bL_rt)e_p(cL_rt+bQ_rt^2).\tag{5}
\]
Here \(e_v(u)=e(u/v)\). In particular the same \((c,b)\) labels feed every \(r\); they are not independently chosen local winners. At typical primes one may first delete a sufficiently small set of roots and suppose every raw class has size at most \((n/p)n^{o(1)}\). True off-diagonal equal-residue pairs averaged over this prime dyad cost \(O(n^2)\) by divisors of each nonzero raw difference. Let \(L=n^{o(1)}\) tend to infinity sufficiently slowly to bound all present losses, so the typical prime pair count is \(\ll Ln^2/p\) and the winning amplitudes are at least \(n/L\). Delete every class of size exceeding \(L^4n/p\): each deleted root accounts for at least \(L^4n/(2p)\) pairs, and the resulting \(O(n/L^3)\) deletions leave the same chosen labels high.

Take one actual \(g\) per winning \(b\). By (5), triangle, and the class cap, a share \(n^{-o(1)}\) of the ordered \((r,g)\) cells have \(|U_r(c,b)|\ge (n/p)n^{-o(1)}\); hence there are \(p n^{-o(1)}\) raw classes each having \(B_0n^{-o(1)}\) high labels from one common menu. The at most three residues where \(L_r Q_r=0\bmod p\) cost a negligible share.

Suppose now \(\beta>4/5\). Within each such \(r\), write each actual \(t=u+pv\) with \(0\le u<p\) and \(|v|\le H\ll_f 1+M/p^2=n^{2-2\beta+o(1)}\). Choose a fixed small \(\eta>0\) with \(Hn^\eta\ll B_0 n^{-2\eta}\), and partition the high labels by the real least nonnegative value of \(bL_r\bmod p\) in intervals of length \(\Delta\asymp p/(Hn^\eta)\). There are \(O(Hn^\eta)\) bins. On a bin of \(\ell\) high labels, Cauchy (with each label multiplied by the conjugate phase of its local correlation) proves that \(\gg\ell^2 n^{-o(1)}\) of the ordered distinct pairs have true unweighted local correlation at least \((n/p)n^{-o(1)}\), provided \(\ell\) is a sufficiently large subpower. Explicitly, apply Cauchy to the norm squared of the sum of all \(\ell\) phase vectors on the actual \(t\)-set, testing against \(e(-\theta f(r+pt))\). The diagonal terms are negligible once \(\ell\) exceeds the inverse squared correlation level; each entry is bounded by the raw class size. Small bins contain only a power-small fraction of all high labels, and Cauchy over the remaining bins gives \(\gg B_0^2/(Hn^\eta)\,n^{-o(1)}\) such pairs in each of the chosen \(r\)'s.

For one of those pairs let \((C_*,B_*)=(c-c',b-b')\) be the integer label differences. Its phase after cancelling the genuine common \(\theta\) is
\[
 e_{p^2}(B_*L_ru)e_p(C_*L_ru+B_*Q_ru^2)\,e_p(B_*L_r v).
\]
The last factor is \(1+O(n^{-\eta})\) for every actual root of the class because \(\|B_*L_r/p\|\le\Delta/p\). It can therefore be removed at this power-small error. If \(B_*L_r=pj+k\) with \(0\le k<p\), remove the slowly varying factor \(e_{p^2}(ku)\) by summation by parts. Its total variation on \(0\le u<p\) is bounded by an absolute constant. It follows that some actual initial segment in \(u\) has a true unweighted quadratic sum
\[
       \left|\sum_{t=u+pv\ \text{in the segment}}
         e_p\!\left(B_*Q_r u^2+(C_*L_r+j)u\right)\right|
                        \ge (n/p)n^{-o(1)}.                               \tag{6}
\]
The quadratic coefficient is nonzero, since the two \(b\)'s differ and \(Q_r\ne0\bmod p\). In fact at almost every \(p\) one may also assume the \(u\)'s in each raw class are distinct after a power-small deletion. To verify this, the number of actual repeats over \(p\) is bounded by
\[
 \sum_{P\le p\le2P}\sum_{d\ne0:\,p^2\mid d} r_{X-X}(d)
   \ll \bigl(E_+(X)\,(MP^{-1}+P)\bigr)^{1/2}.
\]
Here the union of possible \(d\)'s has size \(O(M/P+P)\) by summing \(O(M/p^2+1)\), and a fixed nonzero \(d\) has only \(O(1)\) eligible primes. The dyadic prime average is at most \(n^{2-3\beta/2+o(1)}+n^{1-\beta/2+o(1)}=n^{1-c+o(1)}\); remove both points from each repeat at almost every prime. The already-established true global high labels are not changed at their exponent scale.

The common menu can be intersected across the raw classes, with the following precise conclusion. For each fixed ordered pair \((g,g')\) there are at most \(O(\Delta)\) eligible \(r\), because \(L_r\) is a nonconstant quadratic modulo \(p\), and \(B_*\neq0\bmod p\) allows at most two \(r\)'s per possible value in the strip \(|B_*L_r|_p\le\Delta\). On the other hand, summing the preceding Gram lower over \(r\) gives at least \(\Delta B_0^2 n^{-o(1)}\) true pair-class incidences. Consequently at least \(B_0^2 n^{-o(1)}\) ordered pairs have at least \(\Delta n^{-o(1)}\) raw classes where (6) holds. Indeed the discarded pair incidences below a sufficiently small subpower threshold are negligible and every pair has the cap \(O(\Delta)\); there are at most \(B_0^2n^{o(1)}\) pairs in total. Reducing the label difference \(d=g-g'\pmod {p^2}\), the possible multiplicity of an ordered pair for one \(d\) is at most \(B_0n^{o(1)}\), since there is only one chosen \(c\) per \(b\). Both the strip and the quadratic sum in (6) depend only on this \(d\) and \(r\): replacing \(B_*\) by \(B_*+p\) and \(C_*\) by \(C_*-1\) changes \(j\) by \(L_r\) so \(C_*L_r+j\) is unchanged modulo \(p\). Thus there are at least \(B_0n^{-o(1)}\) true modular menu differences with a near-filled share, at level \(n^{-o(1)}\), of the permitted derivative strip. This is the same difference on all its counted raw classes, not a choice of a local difference after reading \(r\).

Equation (6) is local structure on the **same actual menu** with no cheating periodic top mask. Local labels remain \(r\)-dependent through the physical derivative and the bin. A generic discrete quadratic high-value bound out of all \(p^2\) slopes does not yet constrain these few structured label differences enough to reach the fifth-scale target.

## Finite regression

[GitHub Actions 49006655770, job 150735735374](https://github.com/Su-long-ai/math/actions/runs/49006655770/job/150735735374) passed at `64a50325b18baa6bec2746e93a7b7c10cdde711e`. The finite fixture checks actual signed integer shift coefficients, both nested nonnegative grid identities, and the score-marked branch at two small primes, two cubics, and three prime/depth settings. Examples include \(811\) genuine \(p^2\)-divisible shifts versus \(159\) genuine \(p^3\)-divisible shifts (\(p=5\), pure cubic); the finite examples do not simulate the asymptotic low-fold hypothesis or prove the real-arc and large-prime claims.

[Extended GitHub Actions 49008181846, job 150740662532](https://github.com/Su-long-ai/math/actions/runs/49008181846/job/150740662532) passed at `6a961812b707340c9d96798da5df75196be3aff5`: a nonpure cubic at (p=37) checks 2,880 exact digit/carry identities, 400 actual highest-digit strip witnesses, and a 71-slot real interval using 6,321 actual integer chord differences. The rational anchor phase is reduced exactly as an integer residue before using complex arithmetic. See the [global true correlation keys](support-astra63-global-fixed-high-correlation-keys.md) for a subsequent fixed-shift strengthening.


## 6. A separate raw-digit obstruction to common short linear charts

With \(M=n^{2+o(1)}\), \(E_+(X)\le n^{2+o(1)}\) and \(p\asymp P=n^\beta<n\), the following follows without a high-angle hypothesis. For each prime let \(\mathcal A_p\subset\mathbb F_p^\times\) be any menu with at most \(J\) multipliers **shared across the raw classes**. With \(1\le W\le p\), set
\[
 R_p=\#\{(x,y)\in X^2:x\ne y,\ p\mid x-y,\
    |a(x-y)/p|_p\le W\text{ for some }a\in\mathcal A_p\},
\]
where \(|\cdot|_p\) is the least absolute residue. Uniformly for all such menus, at almost every \(p\)
\[
                   R_p\le \frac{n^2}{p}\sqrt{\frac{J W}{p}}\ n^{o(1)}.     \tag{7}
\]
This remains true if the maximizing menu is chosen after seeing \(p\) and all of \(X\). It is nontrivial when \(JW/p\) is power-small. To prove it for fixed \(J,W\), choose a menu attaining the maximum independently at each prime (a finite extremum). For that menu the possible true nonzero raw differences \(D=x-y\) at one \(p\) number at most \(O(JW(1+M/P^2))\): after dividing by \(p\) each multiplier permits \(O(W)\) residues modulo \(p\), and the physical quotient interval gives \(O(1+M/P^2)\) lifts. Every actual nonzero difference lies in only \(O(1)\) such prime lists, by its nonzero prime divisors. Thus Cauchy over the \((p,D)\) list, with true multiplicity \(r_{X-X}(D)\), gives
\[
              \sum_{p\asymp P} R_p
                  \ll \sqrt{\#\{p\asymp P\}\,JW(1+M/P^2)\,E_+(X)} .
\]
Divide by the number of primes and apply Markov, absorbing logarithms. Dyadic \(J,W\) permit the uniform statement at almost every prime. This counts true roots rather than all positions in a modular rectangle.

Consequently the number of actual raw classes with at least \((n/p)n^{-o(1)}\) roots whose lower digits \(u=(x-r)/p\bmod p\) all belong to one real arc of width \(W/p\) after any **one selected common-menu dilation** is at most \(p\sqrt{JW/p}\,n^{o(1)}\). The arc center and the multiplier from the menu can vary by row, since each such row supplies its complete off-diagonal pair count to (7). This rules out a plentiful common family of short real linear charts. It does not apply to unrelated private multipliers on every row, nor directly to a quadratic phase selected within a row as in (6).


The same gate can be charged directly on the **original undilated eight-root ledger**, without resampling any letter. For a predesignated positive-minus-negative chord, keep only actual distinct endpoints counted by \(R_p\). After fixing those two endpoints, the remaining six original letters satisfy one true three-against-three difference equal to a prescribed integer; its multiplicity is at most \(T_6\) by Cauchy. Thus the removed mass is at most \(R_pT_6\), also for any signed test of modulus at most one. Relative to \(T_8/p\), (7) bounds it by
\[
 n^{o(1)}\frac{n^2 T_6}{T_8}\sqrt{JW/p}.
\]
At near-sixth this is a fixed-power loss whenever \(JW/p\) is. In the general fixed excess \(T_8\ge n^{5+\delta}\), the same argument loses at most an extra \(n^{(1-\delta)/2+o(1)}\) by \(T_6\le T_4^{1/2}T_8^{1/2}\). This is a price for an actual gated raw chord, not a lower supply for individually raw-matched marked octets.
