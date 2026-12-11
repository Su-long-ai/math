# Prime-power projections and actual cubic roots in growing-rank digital score boxes

**The unrestricted eighth moment is open.** This is a rank-free physical occupancy bound on the **score** side. It applies to arbitrary finite integer score hosts at a specified prime. In particular, certain genuinely growing-rank, near-maximal-span digital hosts can be priced at the cubic exponent without a raw AP cover or a fixed-rank inverse theorem. Small doubling alone does not give the projection hypothesis.

## 1. An arbitrary host and a fixed prime-power read

Let \(f\) be a fixed integral cubic and \(X\subset\mathbb Z\) a finite set, with no rank, size, height, or properness condition. Take an actual interval \(I\) of length \(H\) in the **raw** integer coordinate and a prime power \(p^\ell>H\), \(\ell\ge1\). For \(A\le E\) and \(v\in\mathbb Z_p\) define
\[
D_X(A,E;v)=\#\{y\bmod p^E:y\in X,\ y\equiv v\bmod p^A\}.
\]
For \(A=0\) the last argument is immaterial. A good prime is one at which the leading coefficient and \(6\) are units and, if \(f'\) has distinct roots, its discriminant is a unit. In the double critical case there is only one critical point of order \(m=3\); otherwise the actual critical points \(\alpha\in\mathbb Z_p\) have order \(m=2\). At every good prime,
\[
\begin{split}
\#\{x\in I\cap\mathbb Z:f(x)\in X\}\le\;& 3D_X(0,\ell;0)\\
 &+\sum_{\alpha\in\mathbb Z_p:f'(\alpha)=0}
 m_\alpha\left(1+\sum_{d=1}^{\ell-1}
 D_X(m_\alpha d,\ell+(m_\alpha-1)d;f(\alpha))\right).
\end{split} \tag{1}
\]
In particular the required *new* precision in a depth-\(d\) row is \(\ell-d\), not \(\ell+(m_\alpha-1)d\); the earlier \(m_\alpha d\) positions are already frozen. The score need not be a \(p\)-adic unit, and a fixed translate of the score host may be made before this read.

Indeed, for \(f'(x)\) a unit, each score mod \(p^\ell\) has at most three eligible classes of raw \(x\bmod p^\ell\): first reduce mod \(p\), then use unique simple lifts. The raw interval meets each class at most once. Otherwise \(x\) is in the reduction of an actual integral critical point (simple derivative roots lift at a good prime; the double root is \(-a_2/(3a_3)\)). Put \(d=v_p(x-\alpha)\ge1\). If \(d\ge\ell\) there is at most one raw integer in \(I\). If \(d<\ell\), write \(x=\alpha+p^d U\), \(U\) a unit; Taylor expansion gives
\[
f(x)-f(\alpha)=p^{m_\alpha d}\,g_d(U),\qquad
g_d(U)=b_m U^{m_\alpha}+p^d b_{m+1}U^{m_\alpha+1},
\]
with the last term absent when \(m_\alpha=3\) and \(b_m\) a unit. Thus the score read in (1) fixes \(g_d(U)\bmod p^{\ell-d}\). Modulo \(p\), \(g_d\) has at most \(m_\alpha\) unit roots over that value, with ordinary unit derivative, and each lifts uniquely. This fixes at most \(m_\alpha\) raw classes modulo \(p^\ell\). The proof neither supposes that the two critical values are distinct modulo every power nor mixes lifts between critical points.

**Fixed bad primes.** For each of the finitely many remaining \(p\), constants depending only on \(f\) suffice: the regular contribution becomes \(O_f(D_X(0,\ell+C_f;0))\); each deep critical \(d<\ell\) costs at most
\[
O_f\!\left(D_X(md+c_\alpha,\ell+(m-1)d+c_\alpha+C_f;f(\alpha))\right),
\quad c_\alpha=v_p(f^{(m)}(\alpha)/m!).
\]
There is still a fixed number of contributions for \(d\ge\ell\). To check the regular part, factor the fixed quadratic \(f'\) over an algebraic closure. If a conjugate root is not in \(\mathbb Q_p\), the distance valuations of an integral \(x\) to its two conjugates are equal, and at most their separation valuation; nonintegral roots also give bounded valuations. Outside fixed deep neighbourhoods of the actual \(\mathbb Z_p\) roots, \(v_p(f'(x))\le C_f\). In each fixed class modulo \(p^{C_f+1}\), the two-point divided difference has valuation \(v_p(f'(x))\), so the extra \(C_f\) positions distinguish raw residues mod \(p^\ell\). There are a fixed number of charts as \(p\) ranges over this finite set.

In a genuine integral critical neighbourhood, take its depth threshold large enough that every higher Taylor term after extracting \(p^{md+c_\alpha}\) has coefficients divisible by \(p^{1+v_p(m)}\). If two unit parameters \(U,V\) agree mod \(p^{1+v_p(m)}\), the leading divided difference is a unit times \(U^{m-1}m\) modulo \(p^{1+v_p(m)}\), and so has valuation \(v_p(m)\); the higher terms cannot cancel it. Consequently a bounded number of their fixed unit residue charts produces the claimed bounds. This includes \(p=2\) for an actual double critical simple derivative root, and \(p=3\) for unit cubes. All constants and the finite depths come from the fixed polynomial, not \(X\) or \(\ell\). A short \(\ell\) below the fixed depth threshold is already covered by the same chart argument and the contributions \(d\ge\ell\).

## 2. Growing-rank digital score hosts and a physically sharp case

Choose an arbitrary mixed \(p\)-radix host
\[
X=c+\sum_{i=0}^{r-1}p^{s_i}S_i,\qquad
s_0=0,\quad b_i=s_{i+1}-s_i\ge1,\quad
S_i\subset\{0,\ldots,p^{b_i}-1\}.
\]
These digits need not be intervals. Put \(W=\prod_i|S_i|\) and \(B=s_r\). The integer presentation is injective. For each window \([A,E)\) define the digit budget
\[
K(A,E)=\prod_{i:\,[s_i,s_{i+1})\cap[A,E)\ne\varnothing}|S_i|.
\]
Then \(D_X(A,E;v)\le K(A,E)\). Subtracting the *fixed* \(c\) before reading residues causes no additional possibilities. The frozen lower congruence determines exactly every entire digit block below \(A\); the modulus \(p^E\) ignores the blocks above \(E\). Each partially intersected block may be bounded by the entire supplied digit alphabet, so the bound holds even at both unfavourable edges.

The real inverse image of the interval containing \(X\), of span \(<p^B\), consists of \(O_f(1)\) raw intervals each of length \(O_f(p^{B/3})\). One may partition at the at most two real turning points. On an interval on which \(f\) stays in a real interval of width \(p^B\), the third finite difference at four equally spaced raw locations, equal to \(6a_3\) times the cube of the spacing, proves the length bound independently of its position. We may therefore use \(\ell=\lceil B/3\rceil+O_f(1)\) even for large translates. It follows from (1) and the bad-prime version that the total true occupancy is at most
\[
O_f(1+B)\max_{[A,E):\, E-A\le B/3+O_f(1)}K(A,E),                 \tag{2}
\]
using nonnegative integer endpoints. In fact only the regular prefix and the exact relative critical windows of (1) are needed. Equivalently, (2) is the maximum **conditional** active digit entropy over those windows; it is not an assertion that each full score residue is freely distributed.

For equal widths \(b_i=b\) with \(|S_i|\le L\), this gives \(O_f((1+rb)L^{r/3+O_f(1)})\) actual roots. More generally a mixed box works at the cubic exponent if every relevant window has \(\log K\le(\log W)/3+o(\log W)\). When \(W=L^r\), \(r\to\infty\), and \(rb\le W^{o(1)}\), the equal-width conclusion is \(W^{1/3+o(1)}\). In particular at \(W\le m^{3-\sigma}\) and \(m\) genuine roots, with any fixed \(\sigma>0\) and the stated subpower errors, such a digital score host is impossible. This excludes this structured case even at the critical raw height \(M\asymp m^2\). It is not the raw small-doubling upper: the box contains scores, need not give any dense raw-AP cover, and has no bounded-rank or small-side-number premise. At any supplied \(\ell\), not necessarily large enough to separate roots and with any genuine raw interval of span \(H\), the same count multiplied by \(1+H/p^\ell\) also gives a common-pitch raw AP cover, with no claim that it has comparable total cardinality in arbitrary cases.

## 3. Arbitrary composite bases for uniformly distributed individual digits

There is a separate extension where the base is an **arbitrary** integer \(B_0\ge2\), not one prime power. Let
\[
X=c+\sum_{i=0}^{r-1} B_0^i S_i,\qquad
 S_i\subset[0,B_0)\cap\mathbb Z,\qquad 1\le L\le B_0.
\]
Assume each \(S_i\) is an interval of at most \(L\) integers, or more generally for every divisor \(q\mid B_0\) each mod-\(q\) class contains \(O(1+L/q)\) members of \(S_i\), with one uniform fixed constant. For \(B_0\le M^{O(1)}\), the true occupancy in \([-M,M]\) is
\[
M^{o(1)}\,C^{O_f(r+1)} L^{\,r/3+O_f(1)}.                         \tag{4}
\]
For actual interval digits the factor \(C^{O_f(r+1)}\) can be omitted:
\[
\#\{x\in[-M,M]:f(x)\in X\}\ll M^{o(1)}L^{\,r/3+O_f(1)}.           \tag{5}
\]
This applies even when the base and \(L\) are fixed. In (4), \(C\) can absorb the fixed digit-distribution constant. For \(W=L^r\) and \(r,L\to\infty\), the exponential factor is \(W^{o(1)}\), so this gives the cubic scale, subject to the indicated ordinary height loss. Unlike (2), this extension uses the partial-divisor distribution of the individual digits, not injectivity of an arbitrary alphabet modulo a prime factor.

By the real argument in §2, fix one raw interval \(I\) of span \(H\ll_f B_0^{r/3}\). Remove any actual derivative-zero roots (at most two). Factor \(B_0=\prod p^{b_p}\). At each prime, classify the raw root as regular or in one of the genuinely deep integral critical regions used in §1; set \(d_p=0\) on the regular branch and \(d_p=v_p(x-\alpha_p)\) on a critical branch of order \(m_p\in\{2,3\}\). For good primes critical depth starts at 1. For bad primes it starts at a fixed polynomial-dependent depth and regular branch incurs only a fixed chart loss. The product \(\prod p^{d_p}\) divides the nonzero \(f'(x)\); indeed a polynomial over \(\mathbb Z_p\) with a root \(\alpha_p\in\mathbb Z_p\) factors by \(x-\alpha_p\) over \(\mathbb Z_p\). Thus the product is \(O_f(M^2)\). The number of such depth products supported on primes of \(B_0\) is \(M^{o(1)}\). For example Rankin with any fixed \(\epsilon>0\) gives \((1+M)^{2\epsilon}\prod_{p\mid B_0}(1-p^{-\epsilon})^{-1}=M^{2\epsilon+o(1)}\), since \(\omega(B_0)=o(\log M)\). For each depth vector there are at most \(2^{\omega(B_0)}\) choices of the critical point labels, also subpower. The bounded exceptional prime charts do not affect this.

Fix one such vector and critical-point choice, taking \(m_pd_p=0\) on the regular leaves, and define
\[
S=\sum_p d_p\log_{B_0}p,\qquad
F(k)=\sum_p \min(m_pd_p,kb_p)\log_{B_0}p,\qquad
R(k)=S+k-F(k).
\]
Reading the score modulo \(B_0^k\) imposes a frozen CRT congruence of modulus
\(D_{\rm fr}=\prod_p p^{\min(m_pd_p,kb_p)}\), centred at the corresponding \(f(\alpha_p)\) in each fixed critical component. The regular component imposes no frozen score digits. For every such score read, raw roots in the chosen branch are in at most \(3^{\omega(B_0)}O_f(1)\) raw CRT classes, of common pitch \(\gg_f B_0^{R(k)}\). To see this, a critical prime has raw pitch exponent at least
\[
\max(d_p,kb_p-(m_p-1)d_p-C_p)
  \ \ge\ d_p+kb_p-\min(m_pd_p,kb_p)-C_p.
\]
Use the ordinary local unit-parameter calculation of §1 when the read reveals any *new* digits beyond its critical centre, and otherwise just use the already known raw class mod \(p^{d_p}\). Here \(C_p=0\) for good primes; the fixed \(C_p\) on bad primes covers the higher Taylor offset and the bounded valuation of the unit divided difference. The regular simple or bad-prime chart argument gives the same lower pitch with \(d_p=0\). Products of the finitely many \(p^{C_p}\) are a single polynomial-dependent constant. A high valuation at one prime does not demand proportionally high valuation at the others.

Take the first \(k\ge1\) for which \(B_0^{R(k)}\) exceeds \(H\) times that fixed constant. Each step increases \(R\) by at most 1, and \(R(k)\ge k-2S\). If \(k>1\), then \(S\le R(k-1)\le r/3+O_f(1)\); hence \(k\le r+O_f(1)\) and \(k-F(k)=R(k)-S\le r/3+O_f(1)\). For \(k=1\) these conclusions hold directly. Within \(I\) each eligible CRT class has at most one real integer.

It remains to count the possible score residues **in the frozen class** modulo \(B_0^k\). Read base digits in increasing order. After fixing lower digits, the \(i\)-th digit must obey one residue modulo
\[
D_i=\prod_p p^{\min(b_p,\max(0,\min(m_pd_p,kb_p)-i b_p))}\mid B_0 .
\]
This is necessary simply by subtracting the previous digits and dividing by \(B_0^i\) at each prime where the frozen congruence still has depth. Higher digits are zero at the precision used here. Extra positions \(i\ge r\) may be padded by the singleton \(0\). With \(\gamma=\log_{B_0} L\) the digit hypothesis bounds each step by
\(O(1+L/D_i)\le O(LD_i^{-\gamma})\). Since \(\prod_{i=0}^{k-1}D_i=D_{\rm fr}\), the total number is \(\ll C^k L^{k-F(k)}\). Multiply by the number of branches and CRT classes to get (4). This is a real score-host bound, not a covering claim on the unrestricted original input.

**Removing the exponential factor for interval digits.** Since \(D_i\mid B_0\), the true integer interval count is \(\lceil L/D_i\rceil\), not the coarse \(1+L/D_i\). For arbitrary \(d\mid B_0\) and \(1\le L\le B_0\),
\[
\left\lceil L/d\right\rceil\le Ld^{-(2/3)\log_{B_0}L}.             \tag{6}
\]
For \(d=1\) and \(d\ge L\) this is immediate. If \(L\ge2d\), then \(\lceil L/d\rceil/L\le3/(2d+1)\le d^{-2/3}\); the first bound follows by considering the smallest \(L\) for each ceiling value, and the second by \(2d+1\ge3d^{2/3}\). If \(d<L<2d\), the ceiling is two and \(B_0\ge2d\), since \(d\mid B_0\) and \(B_0\ge L>d\). It suffices that \(\log(d+1)(1-\frac23\log d/\log(2d))\ge\log2\). For \(d\ge4\), use \(\log(d+1)\ge t=\log d\), \(s=\log2\) and \(t^2/3\ge s^2\) in \(t(t/3+s)/(t+s)\ge s\). For \(d=2,3\) respectively use \((2/3)\log3\ge\log2\) and \(\log3/\log6<3/4\).

Multiplying (6) gives at most
\(L^{k-(2/3)F(k)}=L^{R(k)-S+F(k)/3}\le L^{R(k)}\) score residues, since every local order \(m_p\le3\) gives \(F(k)\le3S\). Thus the raw precision already lost to singularity pays the moderately unbalanced frozen digit loss, without comparing the depths at different primes. For \(k>1\), \(R(k)\le r/3+O_f(1)\) as proved above; for \(k=1\) there are at most \(L\) score residues regardless of \(R(1)\). This proves (5).

**Literature scope.** [Maynard, *Primes and Polynomials with Restricted Digits*, Theorems 1.2–1.3](https://arxiv.org/pdf/1510.07711#page=2) gives a much stronger asymptotic in its fixed sufficiently large base, fixed omitted digit(s) range. That is a different density regime: it does not give a uniform translated, growing-rank count for arbitrary low-entropy score digits or the heterogeneous critical windows here. [Glasscock–Moreira–Richter, §5.6](https://arxiv.org/pdf/2007.05480#page=49) discuss the stronger expected dimension transversality for multiplicatively invariant sets and polynomial images. Neither their stated transversality between multiplicatively independent digit bases nor our weaker cubic occupancy upper resolves that general question.

## 4. Small doubling alone supplies no low prime-power projection

Fix \(0<\sigma<1\). There are polynomial-height integer hosts \(X\), of size \(W=n^{3-\sigma+o(1)}\), with \(X\) and all its fixed-fold sum and difference sets having at most \(W n^{o(1)}\) points, such that for any fixed \(0<\lambda<C\le 5\) and \(\varepsilon>0\) (choose the construction for these constants),
\[
\#(X\bmod q)\ \ge\ \min(q,W)n^{-\varepsilon}
  \quad\text{for every integer }n^\lambda\le q\le n^C.             \tag{3}
\]
Alternatively choose an arbitrarily slowly vanishing \(\varepsilon\) by diagonalization. Translation does not change these projection cardinalities. In particular, at a typical raw-interval separation scale \(q\asymp n^2\) the regular-prime term in (1) need not give a bound near \(n\) from set size or doubling alone. This is a counterexample to a **generic container inference**, not a construction of \(n\) genuine cubic scores in such a host.

Choose \(r\asymp\sqrt{\log n}\), an integer \(L=n^{o(1)}\) with \(L^r=W=n^{3-\sigma+o(1)}\), and independent random integer strides \(w_i\) uniform in \([1,J]\) with \(J=n^{6-\sigma+o(1)}\). Set \(X=\sum_i w_i[0,L)\), where the intervals here are integer. The span is \(O(rLJ)<n^6\). A nonzero coefficient difference (there are at most \((2L)^r=Wn^{o(1)}\)) maps to zero as an integer with probability at most \(1/J\), by fixing one nonzero coordinate and conditioning on the rest. Hence \(X\) is proper with probability \(1-o(1)\); the asserted fixed-fold growth bound just uses the enlarged coefficient box.

For a fixed \(q\), choose a smaller product box of coefficient side \(L_q\le L\) and volume
\[
U=L_q^r=\min(q,W)n^{-\varepsilon/2+o(1)}.
\]
We may take \(\varepsilon<\lambda\) and shrink it further when needed: this only strengthens the claim. The uniform rounding error is subpower since \(r\asymp\sqrt{\log n}\) and the chosen \(L_q\) grows by \(\exp(c\sqrt{\log n})\) uniformly. If (3) fails, some fibre of the smaller box modulo \(q\) has at least \(n^{\varepsilon/2-o(1)}\) coefficient vectors. Subtract a single vector from this fibre. Its span must contain \(k\) independent integer vectors for any prescribed fixed \(k\) at sufficiently large \(n\): a rational vector space of dimension \(<k\) has at most \((2L)^k=n^{o(1)}\) vectors in the difference box by projection onto independent coordinates. Each witness vector satisfies \(v\cdot w=0\bmod q\). There are at most \((2^r U)^k\) choices for the ordered witness tuple.

Condition on all stride coordinates except for an invertible \(k\times k\) minor \(M_0\) of the witness matrix. A uniform vector modulo \(q\) satisfies the resulting \(k\) congruences with probability at most \(|\det M_0|/q^k\), by Smith normal form; the gcd losses of the invariant factors multiply to at most the **single** determinant. Each actual coordinate uniform in \([1,J]\) differs in pointwise residue density by at most \(1+q/J\le2\). Also \(|\det M_0|\le(\sqrt k\,L)^k=n^{o(1)}\) for fixed \(k\). The union probability over all tuples for this \(q\) is thus at most \(n^{-k\varepsilon/2+o(1)}\). Taking \(k>3(C+1)/\varepsilon\) makes it \(o(1)\) even summed over every modulus in range, irrespective of primality or power. Combine with properness and fix one successful integer choice. This complements [the older no-common-masked-dilation-core example](https://github.com/Su-long-ai/math/blob/9e3fae9011874834a886f737e519edec2ef6d36f/notes/support-native-rank-free-masked-dilation-obstruction.md): poor dilation incidence is not itself proof of simultaneously **large modular projections**.

**The same obstruction can have a genuinely concentrated real-circle spectrum.** For the same successful strides, let \(\rho=c_*/(rL)\) with a small fixed \(c_*>0\), and use the actual Bohr set
\(\Omega=\{\theta\in\mathbb T:\max_i\|w_i\theta\|\le\rho\}\).
Partition \(\mathbb T^r\) into at most \((C/\rho)^r\) cells of side at most \(\rho\). For two independent uniform real-circle points, the chance that their vectors \((w_i\theta)_i\) lie in the same cell is at least \((\rho/C)^r\) by Cauchy. Their difference is uniform on the **original circle** and belongs to \(\Omega\) on this event. Consequently
\[
\mu=|\Omega|\ge(\rho/C)^r=W^{-1}n^{-o(1)}.
\]
Each frequency in \(X\), and indeed each frequency in any prescribed fixed-fold \(kX-kX\) by making \(c_*\) small enough, has \(\|d\theta\|\le 2kc_*\) throughout \(\Omega\). Thus its normalized angular coefficient \(c_d=\mu^{-1}\int_\Omega e(d\theta)\,d\theta\) has real part \(\gg1\). Parseval yields \(\mu\ll W^{-1}\) and \(\mu\sum_d|c_d|^4\ge n^{-o(1)}\). Hence even genuine angular concentration and fixed-fold score coherence do not **by themselves** produce the required low-entropy prime-power projection. The missing assumption for a stronger inference is precisely how many actual cubic scores inhabit the same \(X\) (or that this same \(\Omega\) is a high band of that actual cubic alphabet). The constructed \(\Omega\) is not claimed to be such a cubic high band.

## Finite verification and limit

The [exact GitHub-only regression](../experiments/support-score-prime-power-projection-checks.js) enumerates actual roots, not merely valid residues, and compares full host and conditional host projections with raw fibres and digit-window budgets. It includes real translated score boxes, mixed widths, critical roots that are only \(p\)-adic, and the fixed bad primes \(2,3\). The exact [first GitHub run](https://github.com/Su-long-ai/math/actions/runs/48783397946/job/149977386777) passed seven fixtures, checking 39,770 host entries, 126 physical root hits, 52 nontrivial critical lifts, eight deep roots, and 12,233 discarded inadmissible conditional residues. The follow-on also checks the finite cyclic version of the real Bohr lower and phase constraints with exact integer arithmetic. These are finite checks, not proofs of asymptotics. A large modular projection is not evidence that a particular true cubic alphabet exists inside the countermodel of §4.
