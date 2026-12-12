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
