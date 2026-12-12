# True nonzero deep score lags supplied by short physical chords

**Proved supplier on the critical near-sixth low-fold model; the unrestricted fifth-scale bound remains open.** Let \(f\) be a fixed integral cubic and \(X\subset[1,M]\) the actual roots, of size \(n\), with \(M=n^{2+o(1)}\), \(T_8=n^{6-o(1)}\) and \(|kS|\le n^{2+o(1)}\) for every fixed \(k\), \(S=f(X)\). As usual \(L=n^{o(1)}\) may change. A true signed four-slot score defect has coefficient \(\ll Ln^2\); nonzero binary score differences, and binary score sums after restriction to the positive cubic tail, have divisor multiplicity \(L\).

Fix an integer \(h\ge2\) and a fixed \(0<\beta<1/2\) with \((h-2)\beta<1\), a dyad \(P\asymp n^\beta\), and put \(W=\lceil nP^2\rceil\). For a typical actual prime \(p\asymp P\), at least
\[
                 L^{-1}n^4 P^{3-h}                                      \tag{1}
\]
proper original octets have the following marked form. In two opposite directed chords \((x,y),(x',y')\) on the guarded four slots, each chord lies inside a genuine real grid interval of width \(W\) and inside a single raw \(p\)-class. The two cells need not be the same. Put
\[
 D=x-y-x'+y',\qquad
 d=f(x)-f(y)-f(x')+f(y').
\]
Both \(D,d\) are nonzero, and \(p^h\mid d\). The four complementary original roots realize the true score defect \(-d\); no approximate equality, tuning towards a new score, or replacing one root is involved. The actual key \(d\) belongs to a short global menu of size
\[
                L\,n/P^{h-2}.                                           \tag{2}
\]
At least \(L^{-1}n/P^{h-2}\) actual nonzero keys in that menu have original complementary coefficient \(C_4(-d)\ge n^{2-o(1)}\). For \(h\ge5\), using fixed \(\beta\) approaching \(1/(h-2)\) by a slow diagonal yields a **subpower** actual nonzero menu (2), two real chord lengths \(\ll n^{1+2/(h-2)+o(1)}\), and the same \(n^{2-o(1)}\) free coefficient. This is not a raw \(p^2\)-return claim for different raw classes.

## 1. The true short score stock, before choosing a native prime

Use the [uniform mixed-grid result](https://github.com/Su-long-ai/math/blob/d17bd17b18c52c8f617f8f4e71f350ecf102d0bd/checkpoints/original-critical-all-grids-and-raw-square-lifting.md) with pitch 1 and width parameter \(W\). For \(C=C_f\) sufficiently large put
\[
                Y=(S-S)\cap[-C M^2 W,C M^2 W].
\]
It contains every short actual chord score. The mixed-grid lower bound at \(D=1,K=W\) produces \(L^{-1}W\) raw short chords; the divisor estimate shows \(|Y|\ge L^{-1}W\). The upper mixed-grid estimate at constant multiples of \(W\) shows \(|kY|\le LW\) at every fixed fold (as \(Y=-Y\)). Thus \(Y\) has subpower doubling. It is attached to the dyadic width \(P\), not tailored to a prime \(p\) within it.

By the [typical prime-power projection theorem](https://github.com/Su-long-ai/math/blob/64118159fd57adb0ef1c218ac8148ed0ee0a13db/checkpoints/original-typical-prime-powers-by-physical-extrapolation.md), typically
\[
               |Y\bmod p^h|\ \ge\ L^{-1}\min(W,P^h).
\]
The actual signed menu \(K_p=(Y-Y)\cap p^h\mathbb Z\) consequently has size at most \(L\max(1,W/P^h)=Ln/P^{h-2}\): add a true representative of each occupied residue of \(Y\) to a member of \(K_p\), injectively, in \(3Y\). The prime power is not read as an actual integer equality. The menu is the set of actual integer gaps, not residue representatives.

## 2. Subtract the zero-length chords before the deep average

Partition roots in occupied cells \(i=(\lfloor x/W\rfloor,x\bmod p)\), at most \(R\ll p(M/W+1)\le Ln/P\). Each cell has a true score sum \(F_i(\theta)\). Define the real-valued positive \(U(\theta)=\sum_i|F_i(\theta)|^2\) and the real-valued \(V(\theta)=U(\theta)-n\), the sum over **nonzero raw** chords within these cells. Cauchy twice gives
\[
               |F(\theta)|^4\le R^2 U(\theta)^2
                                \le 2R^2(n^2+V(\theta)^2).
\]
After testing against the same unshifted \(|F|^4\), the \(n^2\) term costs at most \(L n^6/P^2\), power-small against \(T_8\). It is paid **once at this stage**, before the extra phase factors; carrying it into the average would lose the conclusion.

Keep \(|F(\theta)|^4\) at the original angle. Average only \(V(\theta+j/p^h)^2\) over \(0\le j<p^{h-1}\). Each term is nonnegative in \(\theta\) because \(V\) is real; the \(j=0\) term gives the lower \(\gg T_8/(R^2p^{h-1})\). Expand into the two directed short chords, using complex conjugation for the second \(V\), which is legitimate since \(V\) is real. Every chord score is in \(p\mathbb Z\), so the \(p^{h-1}\)-point average keeps exactly \(p^h\mid d\). Multiplication by the unshifted fourth measure gives precisely original octets with full score sum zero, proving the lower before exclusions. For raw residues \(r,s\) of the two chords, one still has the genuine relation
\[
          f'(r)(x-y)/p\equiv f'(s)(x'-y')/p\pmod p
\]
from \(p^2\mid d\), but it does not imply \(p^2\mid D\) across arbitrary cells.

## 3. Prime-specific deletion and properness, without losing the slack

All deletions in this proof discard a power-small number of original roots; Hölder with \(T_8(B)\ll L|B|^6\) permits the test to be made on the resulting physical subset with \(n^{6-o(1)}\) score energy. In a single cell above, the square-load sum globally is \(\le LnP\) from the mixed-grid chord bound at pitch \(p\) and length \(W/p\). Thus the cell cap can be taken \(B\le n^\epsilon P\) for each fixed small \(\epsilon>0\). Cells of the at most two singular residues \(f'(r)=0\bmod p\) then account for \(\le L n^{1+\epsilon}/P\) roots and can be removed. For the finer raw \(p^h\)-classes within each original cell the off-diagonal collision count is at most
\[
        L\sqrt{n\max(1,W/p^h)}
          \ \le\ L n/P^{(h-2)/2}
\]
by the mixed-grid square sum at pitch \(p^h\) and Cauchy over the allowable true differences. Delete a root from each such collision as necessary. This **local raw injection modulo \(p^h\)** does not need a typical \(p^h\) cap for an arbitrary sparse alphabet. It is needed to price repetitions at the correct scale.

Let the guarded-pair count at a true defect \(d\) be \(Q_p(d)\). The raw nonzero short chord count is at most \(LnP\) by the mixed-grid estimate at pitch \(p\). Therefore:
* \(d=0\) costs at most \(L n^3P\): each true nonzero chord score has at most \(L\) equal actual chords and \(C_4(0)\le Ln^2\). This is power-small against (1) since \(P^{h-2}<n\) with fixed slack.
* \(D=0,d\ne0\) has the same true raw pitch in the two chords. Then \(d=(x-y)(y-y')\bigl(3a(y+y'+x-y)+2b\bigr)\). Each nonzero \(d\) has at most \(L\) such literal pairs, irrespective of whether the two chords are in the same cell. Price \(L n^2|K_p|\).
* If two guarded roots coincide, the chords lie in the same occupied cell. An opposite-sign repeat cancels leaving a fixed actual binary difference \(d\ne0\) and at most \(B\) choices for the repeated root. Price \(L n^2 B|K_p|\). A same-sign repeat gives \(2f(x)-f(y)-f(z)\equiv0\bmod p^h\). Choose \(x,y\) in one cell at cost at most \(nB\); the final \(z\) belongs to the original same raw \(p\)-class and admits at most one raw \(p^h\)-residue by the noncritical Hensel lift. Local true raw injection makes this at most one root. Testing the complementary quartet costs \(L n^3 B\), power-small for \(\epsilon\) below the slack. Bounding the last root only by \(1+W/p^h\) would lose just this slack.
* The total guarded pair count, including all \(d\) in \(K_p\), is \(\le L nP|K_p|\): choose a true short chord, its partner score differs by a menu value, and divisor-many literal partners have that score. For internal free repetitions the true complementary quartet has at most \(Ln\) choices for each nonzero \(d\). For guarded/free common roots, fix such a guard root and then the same true signed triple on the free side has \(Ln\) choices, regardless of the signs of the common root. Thus all such repeats cost \(L n^2P|K_p|\).

All margins are strict for fixed admissible \(\beta\), giving the proper nonzero ledger (1). For each fixed \(d\), \(Q_p(d)\le L nP\), since the second chord's score is now fixed. Defects with free coefficient below \(n^{2-\delta}\) therefore contribute at most \(L n^{3-\delta}P |K_p|\) for any fixed \(\delta>0\), a power-small part of (1). As each remaining key contributes at most \(L n^3P\), at least \(L^{-1} n/P^{h-2}\) nonzero keys have the claimed high coefficient (let \(\delta\) shrink slowly). In the diagonalized subpower statement take a sequence of fixed exponents \(\beta_j\uparrow1/(h-2)\) with corresponding strict error margins and use each only above its verified asymptotic threshold. No unjustified typical-prime claim with a changing exponent is required. Because a bounded-height nonzero \(d\) can be divisible by only divisor-many such \(p^h\), summing the bank yields at least \(L^{-1}n/P^{h-3}\) distinct true heavy deep keys, not necessarily one common key across primes.

## 4. Optional raw return: same native color, potentially different real cells

There is a second, distinct version. If \(0<\beta<1/(h-1)\), then at least
\[
                      L^{-1}n^4/P^{h-2}                                  \tag{3}
\]
proper original octets meet the same real short-window and deep score conditions **and** the two guarded chords share one raw \(p\)-color and \(p^2\mid D\). Start with \(|F|^4\le p^3\sum_r |F_r|^4\). For each \(r\), there are \(R_r\le Ln/P^2\) real cells; put \(U_r=\sum_{i\in r}|F_i|^2\), \(m_r=|X_r|\), \(V_r=U_r-m_r\). Then
\[
             |F|^4\le 2 p^3(\max_r R_r)^2\sum_r(m_r^2+V_r^2).
\]
The diagonal \(m_r^2\) term contributes \(L n^6/P^2\) after the fourth test, using \(\sum_r m_r^2\le L n^2/P\) from the all-grid full-pitch bound.

For each \(r\), twist that genuine sum by both \(\alpha x/p^2\) on the raw root and \(j f(x)/p^h\) on the score. Form \(V_r^2\) only after subtracting its constant raw diagonal \(m_r\), keeping its real-valuedness. Average \(0\le\alpha<p,\ 0\le j<p^{h-2}\). Upon expansion the first average enforces \(p^2\mid D\) since the two chords already each have raw pitch \(p\). Their shared raw class implies \(p^2\mid d\) by Taylor. The second average therefore enforces \(p^h\mid d\). Its one untwisted term gives retention \(p^{-(h-1)}\), proving (3) before exclusions. Section 3's estimates apply (the largest zero/repeat cost is still \(L n^3P\)), with a strict margin by \(\beta<1/(h-1)\). The number of actual guarded pairs here is at least \(L^{-1}n^2/P^{h-2}\); \(K_p\) has at most \(Ln/P^{h-2}\) values, so some genuine nonzero lag has \(Q_p(d)\ge n^{1-o(1)}\). Unlike (1), (3) cannot reach a subpower score menu by this elementary averaging: it leaves one native factor \(P\) between the diagonal threshold and the short-kernel threshold.

**Remaining tasks.** Neither version prices the proper octets on every finite nonzero deep lag below its supplied scale. In (1) this would require a power below \(n^2\) on the real \(C_4(d)\) of these genuine short deep keys, or a power smaller guarded bound than the simultaneous short-chord/menu price. In (3) a power below \(n\) at each \(Q_p(d)\) would suffice for this near-sixth model. These are real exact receiver questions rather than ordinary modular congruence counts. Asymptotic proof above is independent of finite regression.

## 5. One and the same genuine defect propagates through every fixed moment

This is a statement about actual integer coefficients, not about a real angular shift. Let \(C_{2s}(d)\) denote the number of literal \(s+s\) roots with signed **score difference** \(d\); thus \(C_{2s}(d)=\widehat{|F|^{2s}}(d)\). In the same model, any \(d\ne0\) with \(C_4(d)\ge n^{2-o(1)}\) satisfies
\[
                      C_{2s}(d)\ge n^{2s-2-o(1)}\qquad(s\ge2
                      \text{ fixed}).                                  \tag{4}
\]
Indeed put \(B=2S\). The binary divisor estimate gives a set \(A\subset B\) of size \(n^{2-o(1)}\) such that \(A+d\subset B\). For every \(a\in A\) choose one true pair of roots for \(a\) and one for \(a+d\). Form all ordered words of \(a\in A\) followed by \(s-2\) true roots. There are \(n^{s-o(1)}\) such words and their totals lie in \(sS\), of size \(n^{2+o(1)}\). Cauchy gives \(n^{2s-2-o(1)}\) pairs of words with the same actual total. In the first word replace only the true root pair realizing \(a\) by the chosen pair realizing \(a+d\). The new first word has actual score defect \(d\) against the second, and the mapping is injective because \(a\) is recovered from its shifted pair. For \(s\ge3\) repeated root roles here cost \(\ll L n^{2s-3}\): cancel an opposite repeat and use the \((2s-2)\)-coefficient bound, or fix a same-sign repeated root and use the absolute \((2s-2)\)-moment. The \(s=2\) repeat bound is the elementary binary argument in §3.

In particular all the actual heavy short deep keys in §3 simultaneously lie in the large Fourier spectrum of the **one original positive measure** \(|F(\theta)|^8\,d\theta/T_8\): their coefficients \(C_8(d)/T_8\) are \(\ge n^{-o(1)}\). No inference is made about the different quantity \(\int |F(\theta)|^4 |F(\theta+\alpha)|^4\) at a real angle \(\alpha\).

## 6. A common true pair-score cube with independent deep short directions

A stronger shared-host statement needs no new angular estimate. Fix \(k\ge1\) and any \(k\) actual primes \(p_i\asymp P\) in the range of §1 (they can be chosen distinct). Within the genuine \(W\)-by-pitch cells at modulus \(p_i\), Cauchy on the \(\ll L n/P\) occupied cells gives \(L^{-1}nP\) literal nonzero raw \(p_i\)-chords (subtract the \(n\) zero-length chords). Passing to actual scores costs only a divisor factor. Split their actual scores, which already lie in \(p_i\mathbb Z\), into residues modulo \(p_i^h\) and take a largest fiber \(E_i\). Thus \(|E_i|\ge L^{-1}n/P^{h-2}\), a fixed power in the range \((h-2)\beta<1\). There is one pre-chosen actual short chord for every value of \(E_i\). Make the noncritical and fine-cell injection deletions of §3 for these finitely many primes **before** choosing the fibers. The mixed-grid lower bound still applies to the remaining true root stock, and each fixed raw endpoint is incident to at most two selected chords in any \(E_i\), one in either orientation: the other endpoint is in its true cell and has a unique Hensel residue modulo \(p_i^h\).

Write \(Z=B-\sum_i E_i\). Since \(E_i\subset S-S\), \(|Z|\le n^{2+o(1)}\) by low folds. For each \(x\in Z\) define the nonnegative indicator on the actual product of score fibers
\[
       g_x(y_1,\ldots,y_k)=1_B(x+y_1+\cdots+y_k),\qquad y_i\in E_i.
\]
The box Cauchy inequality gives the average product of \(g_x\) on all \(2^k\) combinations of \((a_i,b_i)\in E_i^2\) at least its mean to the \(2^k\)-th power. Averaging this lower over \(x\), the mean density is \(|B|/|Z|\), since for every fixed tuple of real scores \(\mathbf y\) exactly \(|B|\) true \(x\in Z\) give a hit. Consequently there are at least
\[
                    n^{2-o(1)} \prod_i |E_i|^2
\]
true accepted boxes.

One can discard from this count all choices with \(a_i=b_i\), all choices with any bounded nontrivial integer relation among \(\delta_i=b_i-a_i\), and all choices for which any of the named guard chords share a raw endpoint. For a fixed relation, fix all but one variable \(a_i\) with nonzero coefficient, so at most one choice of that \(a_i\) is possible. The total cost is at most \(|B|\prod |E_i|^2/\min|E_i|\) per relation; \(|B|\) is a uniform bound on possible \(x\) for each accepted tuple. The same bound up to \(O_k(1)\) holds for a shared guard endpoint, by the endpoint bound above. For a sufficiently small fixed \(c>0\) depending on \(k,\beta,h\), this can simultaneously exclude **all** nontrivial relations with coefficients \(|c_i|\le n^c\).

We obtain one list of nonzero true short chord differences \(\delta_i\in p_i^h\mathbb Z\) and a common set \(A\) of size \(n^{2-o(1)}\) such that
\[
                A+\sum_{i=1}^k \omega_i\delta_i \subset B
                       \quad\text{for every }\omega\in\{0,1\}^k .         \tag{5}
\]
In particular each actual difference of cube vertices has \(n^{2-o(1)}\) score-pair translations in **the same** true base set, and (4) propagates all these differences at each fixed moment. For a particular axis, the endpoints of the two score-deep guard chords can be taken disjoint from every complementary pair: exclude \(O_k(n)\) true base score values (each banned root gives at most \(n\) binary scores at each vertex). A free pair can likewise be required to have disjoint roots from its translated pair when \(\delta_i\ne0\), since a shared root leaves a fixed nonzero binary difference with only divisor-many literal root pairs. Thus (5) gives a shared roster of proper original marked octets through each direction, not just an abstract high spectrum.

The same common base survives in \(sS\) for every fixed \(s\ge2\) with near-maximal literal multiplicity per vertex: combine each \(a\in A\) with any \(s-2\) roots. There are \(n^{s-o(1)}\) records in \(|sS|\le Ln^2\) values, with any level at most \(Ln^{s-2}\) by the binary divisor estimate, so \(n^{2-o(1)}\) base values have at least \(n^{s-2-o(1)}\) records. Change only the first pair of each word to its chosen representation at a cube vertex. This preserves injectivity and produces the destinations and literal multiplicities simultaneously. These true multi-direction cubes do not assert that the associated phases are all near zero at one original large-value angle. That last angular/signed step and the general theorem remain open.
