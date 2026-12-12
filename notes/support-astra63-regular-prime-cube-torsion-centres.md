# Regular prime-cube torsion can supply many strong true centres without true excess

**An obstruction, not a scalar eighth-moment upper.** For every fixed integral cubic \(f\) and all large good primes \(p\), one can have \(n\asymp p\), roots and scores both injective modulo \(p\), no critical or quadratic-ramification residue, and many primitive \(a/p^3\) at which the *actual original* autocorrelation is large. All its nonzero \(1/p\) neighbours can simultaneously be small after centring. The integer octet count in that construction is only diagonal order \(n^4\). A separate version with roots below \(p^2\) gives a modulo-\(p^3\) octet count \(\gg n^6\), again without inferring true integer excess. No secant-transversality or actual fifth-scale statement is refuted.

Write \(e_q(t)=\exp(2\pi i t/q)\), \(F(\theta)=\sum_{x\in A}e(\theta f(x))\), \(T=\int |F|^8\), \(b=\int |F|^4\), and
\[
 H(d)=\int |F(\theta)|^4 |F(\theta+d)|^4\,d\theta
       =\sum_t r_4(t)^2e(td),\qquad r_4(t)=\widehat{|F|^4}(t).
\]
Take \(f(x)=a_0x^3+b_0x^2+c_0x+e_0\). Remove the \(O_f(1)\) residues \(r\) at which \(f'(r)(3a_0r+b_0)=0 \bmod p\), and omit the finitely many bad leading-coefficient primes. A root \(x=r+py\) for \(0\le r,y<p\) gives
\[
 f(r+py)\equiv f(r)+pf'(r)y+p^2(3a_0r+b_0)y^2\pmod {p^3}.        \tag{1}
\]

## 1. A common \(p^2\)-wide bin at true height \(p^2\)

Put the true residues \(f(r+py)\bmod p^3\) into \(p\) disjoint intervals of \(p^2\) consecutive integers. Fix good \(r\). A pair \(y\ne z\) in one bin has \(h=y-z\ne0\), with \(|h|<p\). On fixing the actual signed integer \(h\), its residue difference from (1) is
\[
 pf'(r)h+p^2(3a_0r+b_0)(2zh+h^2)\pmod {p^3}.
\]
As \(z\) varies it runs injectively in one class modulo \(p^2\), because \(2h(3a_0r+b_0)\) is a unit. The centred distance \(<p^2\) permits at most two values in that class. Thus, including identical pairs, the sum of squared row occupancies is at most \(5p\). Cauchy gives at least \(p/5\) occupied bins for every good \(r\). Some fixed bin contains at least \((p-O_f(1))/5\) distinct \(r\)'s. Choose one real root per such \(r\), then choose one \(r\) per \(f(r)\) (losing at most a factor three). The result has \(n\asymp p\), and roots and scores are both distinct modulo \(p\). For the positive-root convention an \(x=0\), if any, can be deleted with a loss of only one.

Four score residues now have sum in an ordinary interval of length \(4p^2\), so Cauchy gives a modular eighth moment \(\ge n^8/(4p^2+1)\gg n^6\). Meanwhile, the actual integer \(r_4(t)\) is supported on true differences congruent to integers of absolute value at most \(4p^2\). For \(1\le a\le c p\) with an absolute sufficiently small \(c\), all real terms in its actual \(H(a/p^3)\) Fourier series have cosine at least \(1/2\); thus \(H(a/p^3)\ge T/2\). Those numerators are primitive. This uses the original real \(H\), not a modular substitute for the original \(T\).

## 2. All the regular score residues in a wider bin

For each good \(r\), the \(p\)-point sequence \(u_y=f(r+py)/p^3\bmod1\) has unnormalized discrepancy \(O(\sqrt p(\log p)^2)\), uniformly in \(r\) and in the position of the arc. Indeed for \(1\le h<p\), (1) shows
\[
 \sum_{y=0}^{p-1}e(h u_y)
 =e_{p^3}(hf(r))\sum_{y=0}^{p-1}
          e_p(h(3a_0r+b_0)y^2)e(hf'(r)y/p^2).
\]
Expand the second, real-linear term as a function of \(y\in\{0,\ldots,p-1\}\) in the finite Fourier basis. Its coefficient \(\ell^1\) norm is \(O(\log p)\), uniformly in the fractional linear phase: the geometric sum for a coefficient at \(m\) is bounded by \(\min(1,(2p\|\alpha-m/p\|)^{-1})\), and one sums by distance from the nearest \(m/p\). For each finite frequency the remaining complete quadratic sum has modulus \(\sqrt p\) (its coefficient is nonzero). The [Erdős–Turán discrepancy inequality](https://users.renyi.hu/~p_erdos/1948-03.pdf) truncated at \(p-1\) proves the asserted discrepancy.

Hence an **arbitrarily prescribed** score arc of length \(W=C p^{5/2}(\log p)^2\) in \(\mathbb Z/p^3\mathbb Z\), for \(C\) large enough and \(p\) sufficiently large, contains a score for some \(y\) for *every* good \(r\). Choose one real representative per score residue \(f(r)\), so that the score residues obtained form \(I_p\) with at most \(O_f(1)\) omissions, where \(I_p=\{f(r):r\bmod p\}\). In particular \(n\asymp p\). On primes \(p\equiv1\bmod3\) from the [cubic-image calculation](https://github.com/Su-long-ai/math/blob/148273d1779039f23f6dedbeafb76dcccb64e07f/checkpoints/original-cubic-image-fourth-and-global-eighth-saving.md), 
\[
       |F(j/p)|\ll_f \sqrt p\quad(1\le j<p).                     \tag{2}
\]
The same remains true if any raw representatives are changed modulo \(p^3\). With \(d=a/p^3\), selected actual frequencies have \(e(df(x))\) agreeing with a common phase up to \(O(|a|W/p^3)\). After removing that phase,
\[
 \bigl||F(d)|-n\bigr|\ll n|a|W/p^3,\qquad
 |F(d+j/p)|\ll_f \sqrt p+n|a|W/p^3\quad(j\not\equiv0\bmod p).     \tag{3}
\]
As in §1 the modular octet count of these residues is \(\gg n^8/W\gg n^{11/2}/(\log n)^2\).

## 3. Preserve all those residues, change no phase, and make the actual count diagonal

For each selected root \(x_i\), independently add a uniformly chosen \(p^3 z_i\), \(1\le z_i\le J=\lceil n^5\rceil\). This changes no residue or any value in (2) or (3); the new true height is \(O(p^3 n^5)=O(n^8)\). Each labelled eight-tuple whose two shores are distinct multisets has some index with nonzero signed coefficient. Condition on all other chosen \(z_i\); the equation in this remaining \(z_i\) is a genuine degree-three polynomial and holds for at most three possible values. The expected number of true nondiagonal octets is therefore at most \(3n^8/J\). Choose one realization with at most \(3n^3\). True absolute phase contributions from those non-diagonal octets to \(H(d)\) are \(O(n^3)\) uniformly in the *real* variable \(d\). This is a finite averaging construction, not an unproven genericity claim.

For the true multiset-diagonal octets, expand \(H\) with two positive and two negative slots at \(\theta\), and the remaining two pairs at \(\theta+d\). Order the positive slots. Summing over all \(24\) permutations matching positive to negative gives the exact trial total
\[
            4n^4+16n^2|F(d)|^2+4|F(d)|^4.
\]
The cases send zero, one or two of the positive slots at \(\theta\) to negative slots at \(\theta+d\), respectively (with the same number returning). Multiset repetitions inflate this trial by \(O(n^3)\) only, since they leave at most three freely chosen positive labels. Consequently
\[
 H(d)=4n^4+16n^2|F(d)|^2+4|F(d)|^4+O(n^3)                    \tag{4}
\]
for every real \(d\). Also \(b=2n^2+O(n)\). For the last assertion, each nondiagonal true two-sum match produces \(n^2\) different nondiagonal four-sum matches by appending an ordered pair of identical labels across the shores in fixed additional positions; there are at most \(3n^3\) of those. Thus \(T=24n^4+O(n^3)\), \(b^2=4n^4+O(n^3)\).

Fix any \(0<\eta<1/2\). Uniformly for **all** integers \(1\le a\le p^{1/2-\eta}\), (3) with (4) gives
\[
 H(a/p^3)=T+O_f(n^{4-\eta}(\log n)^2),\qquad
 |H(a/p^3+j/p)-b^2|\ll_f n^{4-2\eta}(\log n)^4
           \quad(1\le j<p).
\]
All those \(a\) are primitive; they belong to the original native prime, not a reselected modulus. Centring is essential, and low neighbouring signals do not upper-bound the central one. Neither many such central phases, root and score injectivity, nor the modulo-\(p^3\) excess forces original integer excess. The height after the lift is polynomial but not the special critical height \(M\asymp n^2\) used by some separate arguments. That distinction matters: §1 has critical height and strong true centres, while the diagonal-order claim is proved for the lifted set in this section only. Nothing here supplies phase information for the genuine proper octets at \(T\ge n^{5+\delta}\).

## 4. Critical-height choice with all the same weak neighbours

The separate lift in §3 is not needed if we can settle for a smaller, still superpolylogarithmic numerator bank. Set \(M=p^2\), \(W=p^3\exp(-\sqrt{\log p})\), and \(R=W/p^2\asymp p\exp(-\sqrt{\log p})\). For each regular score residue in §2 keep one representative \(r\), and let \(D_r\) consist of **all** strictly positive \(x=r+py<p^2\) whose score lands in the fixed common arc. The discrepancy in that section gives \(|D_r|\asymp R\) uniformly, not just nonemptiness, since \(R\gg\sqrt p(\log p)^2\). Their union \(D\) has cardinality \(N\asymp nR\) and genuine height \(p^2\), where \(n\asymp p\) is the number of retained score residues. Choose one root, independently uniformly, from each \(D_r\); this preserves all the native residue and angular claims (2)–(3), irrespective of the selection.

For any exact non-diagonal octet in \(D\), let \(k\) be its number of distinct raw labels. On fixing its equality pattern between slots, let \(m\) be the number of labels with a nonzero net signed coefficient and \(z=k-m\) the number with zero coefficient. We always have \(m\ge2\), \(m+2z\le8\). For each octet, the probability of retaining it is at most \((cR)^{-k}\): distinct raw labels in one row give probability zero, and distinct rows are chosen independently. For any specified pattern with \(k\le7\), after ignoring the distinctness condition only as an upper bound, the exact number inside \(D\) is at most
\[
 N^z\int_{\mathbb T}\prod_{i=1}^m |F_D(c_i\theta)|\,d\theta
 \le N^z T_m(D).
\]
Here each actual coefficient \(c_i\) is a nonzero integer, so its dilation preserves Haar measure; this is Hölder, not an estimate for arbitrary real contractions. Therefore the expected contribution of that pattern is \(O(n^z R^{-m}T_m(D))\). For \(m\le4\), interpolate \(T_2\ll N\) and \(T_4\ll_f N^2(\log M)^2\) to obtain \(n^z(n/R)^{m/2}(\log M)^{O(1)}=n^{3+o(1)}\), since \(z\le3\). For \(4\le m\le 8\), interpolate \(T_4\) and the actual [global scalar eighth upper bound](https://github.com/Su-long-ai/math/blob/148273d1779039f23f6dedbeafb76dcccb64e07f/checkpoints/original-cubic-image-fourth-and-global-eighth-saving.md), or drop its saving here, obtaining \(T_m\ll_f N^{m-2}(\log M)^2\). The expected contribution is then at most \(n^{z+m-4+o(1)}\le n^{3+o(1)}\). There are only a bounded number of equality patterns.

For the eight-distinct pattern no dropping is necessary. The same global eighth theorem shows
\[
 \mathbb E T_{8,\mathrm{distinct}}(A)\ll_f
 \frac{n^6}{R^2}(\log p)^2
       \exp\!\left(-c_f\,\frac{\log p}{(\log\log p)^2}\right)
       \ll_f n^4\exp\!\left(-c'_f\,\frac{\log p}{(\log\log p)^2}\right).
\]
Choose one actual realization with no more than the total expected non-diagonal size. Its \(H\) satisfies (4) with uniform error \(O_f(n^4\exp(-c'_f\log p/(\log\log p)^2))\) in place of \(O(n^3)\); moreover \(T=24n^4+o(n^4)\), \(b^2=4n^4+o(n^4)\) with corresponding errors (append two true pairs as in §3). By (3), for every integer \(1\le a\le\exp(\tfrac12\sqrt{\log p})\),
\[
 H(a/p^3)=T+O_f(n^4e^{-c\sqrt{\log p}}),
 \qquad |H(a/p^3+j/p)-b^2|\ll_f n^4e^{-c\sqrt{\log p}}
 \quad (1\le j<p).
\]
These are **all** real lifts at the same original prime and true critical height. The modulo-\(p^3\) eighth count is \(\gg_f n^5\exp(\sqrt{\log p})\), while the genuine integer eighth count stays at diagonal order. The proof of the real small value uses the global scalar partial theorem, and not randomness of the high \(p\)-digits as an assumption.

A fixed-power variant takes \(W=p^{3-\sigma}\) for \(0<\sigma<1/2\), using \(W=Cp^{5/2}(\log p)^2\) at \(\sigma=1/2\). For \(W=p^{3-\sigma}\), its true distinct expectation is \(\ll_f n^{4+2\sigma}\exp(-c\log p/(\log\log p)^2)\). The repeated-label terms are at most \(n^{3+2\sigma+o(1)}+n^{3+\sigma+o(1)}\) by the same proof (the latter bound is maximized at \(m=2\) within \(m\le4\)). Thus one has a genuine integer \(T\ll_f n^{4+2\sigma}\exp(-c'\log p/(\log\log p)^2)\), modular count \(\gg_f n^{5+\sigma}\), and \(\gg_f p^\sigma\) strong actual centres by the support argument in §1. At \(\sigma=1/2\) retain the harmless \((\log p)^{-2}\) in the modular lower and numerator count. The **all-neighbour smallness assertion above** pertains to the superpolylogarithmic bank or the separate higher-height construction in §3; it is not asserted for this fixed-power critical-height variant.

[GitHub Actions finite check](https://github.com/Su-long-ai/math/actions/runs/48985966595/job/150669379461): three fixed cubics at five actual primes; six exact true-lag comparisons after the separate lift. At \(p=1009\), \(f(x)=x^3+2x\), the 673-selected-root central ratio was \(0.99998145\) and the largest true neighbouring \(F\)-ratio was \(0.05816559\). Those are measured \(F\) ratios, not a numerical claim about the full large-\(p\) \(H\) or the existence proof of the best sampled \(A\) in §4.
