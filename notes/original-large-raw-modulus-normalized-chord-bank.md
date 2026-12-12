# A large true integer-modulus bank at a near-Sidon score core

**Main scalar conjecture and even a uniform fixed-power saving over the sixth scale are OPEN.** This supplies many large **integer** moduli with real, short-label normalized chord sets. No distribution of primes or presence of balanced semiprime gaps is assumed.

Suppose \(n=|X|\), \(X\subset [-M,M]\cap\mathbb Z\), \(M\asymp n^2\), and \(E_+(X)\le n^{2+o(1)}\). Suppose also that the actual cubic scores \(S=f(X)\) lie in a translate of a common integer host \(B\) of polynomial height, \(|B|=n^{2+o(1)}\), \(|B+B|/|B|=n^{o(1)}\). Both these premises hold for the conditional near-six score core in the [raw-energy cut](https://github.com/Su-long-ai/math/blob/b1615d9aa87f07e9597a757a6fff2285fc3527fc/notes/original-small-score-fold-forces-raw-sidon-energy.md). They are about the *same* actual \(X\), not the whole set before extracting that core. Equivalently for that application one can take \(B=2S-s_0\), \(s_0\in S\), under the supplied small fixed folds.

Choose \(m=\lfloor n^\eta\rfloor\) with any fixed \(0<\eta<1\). We obtain one dyadic bank \(q\asymp Q\), \(Q=(M/m)n^{o(1)}\), of \(Qn^{-o(1)}\) distinct integer moduli. For each retained \(q\), define \(D_q\) using **only actual** directed pairs \(x-y=qj\) with \(m\le j\le2m\), retaining nonzero score difference, and with the ordinary multiplicities of the raw sum \(x+y\) and raw gap \(x-y\) each at most \(n^{o(1)}\). Set
\[
 D_q=\left\{\frac{4(f(x)-f(y))}{q}:(x,y)\text{ retained at }q\right\}.
\]
Here we can work after the fixed integral affine depression \(f(x)=x^3+\kappa x\) by a fixed affine change of roots and scores, with the same orders, or use the original \(f\) and rescale its scores by \(4\) in the claims before the conic computation. Then
\[
 |D_q|=m n^{o(1)},\qquad
 |kD_q-\ell D_q|\le m n^{o(1)} \quad(k,\ell\ge0\text{ fixed},\ k+\ell\ge1). \tag{1}
\]
Set and fold notation refer to actual integer values. The \(o(1)\) is uniform in the selected \(q\) for every fixed \(k,\ell\).

## 1. Supply the large moduli by starting with the small labels

Use \(L=n^{o(1)}\), at least \(\log(3n)\), to absorb all input subpower bounds and the fixed polynomial-height divisor bounds. The symbols \(Q,m\) below have distinct roles. For each **small** integer \(j\in[m,2m]\), the true ordered distinct-endpoint raw pair count with \(j\mid x-y\) is at least \(n^2/j-n\) by Cauchy on its actual residue classes. Keeping only the positive differences costs exactly a factor two. Summing over \(j\) gives \(\gg n^2\) genuine triples \((j,x,y)\). Relabel each by \(q=(x-y)/j\); nothing new is sampled. In particular \(q\le2M/m\).

Discard \(|x-y|\le M/L^{10}\), raw gaps or raw sums of multiplicity \(>L^{10}\), and equal cubic scores. Cauchy with the true raw energy bounds the small-gap pairs by \(O(n^2/L^{4})\). For either unusually rich raw label the bad pairs are \(O(E_+(X)/L^{10})\), and pairs of distinct roots giving one equal score are \(O_f(n)\). Each actual gap causes at most \(L\) multiplicative marks \(j\), so these losses are \(o(n^2)\), after absorbing fixed constants in \(L\). In particular now \(q\gg M/(mL^{10})\). Choose a dyad \([Q,2Q]\) containing \(\gg n^2/L\) of the remaining true marks; each \(q\) can have at most \(2mL^{10}\) marks, by the cap on raw gap multiplicity.

Use the one unchanged host \(B\), dilated by \(4\) if needed to put the displayed \(D_q\) in \(B-B\) after multiplication by \(q\). Its number of nonzero difference collisions divisible by \(q\), denoted \(d_q(B)\), obeys \(\sum_q d_q(B)\le L|B|^2\). Since \(|B\bmod q|\ge |B|^2/(|B|+d_q(B))\), all but \(O(Q/L^{98})\) moduli in the dyad have \(|B\bmod q|\ge Q/L^{100}\), for sufficiently large \(n\). Here \(Q\ll M/m\ll |B|/L\), since \(m\) is a fixed power, and \(L\) may absorb all subpower losses. Dropping the exceptional \(q\)'s costs \(o(n^2/L)\) of the real marks by the per-modulus cap. Dropping \(q\)'s with fewer than \(m/L^{10}\) surviving marks likewise costs \(o(n^2/L)\). This yields \(\gg Q/L^{O(1)}\) actual moduli. The fixed cubic nonzero difference divisor factorization gives at most \(L\) pairs per true normalized value at a fixed \(q\), so the resulting \(D_q\) satisfies the first assertion of (1).

For the second, choose one actual representative of \(B\) per occupied residue modulo \(q\). Their translates of \(q(kD_q-\ell D_q)\) are pairwise disjoint and lie inside \((k+\ell+1)B-(k+\ell)B\). Plünnecke bounds the latter by \(n^{2+o(1)}\) at fixed \(k,\ell\); hence \(|kD_q-\ell D_q|\le n^{2+o(1)} / Q\), proving (1). In particular we cannot treat the normalized sets as available at just generic primes, and need not assume that the real raw difference set contains even one specified semiprime pattern.

## 2. Absolute price for common normalized nonzero differences

Now use the depressed integral cubic \(f(x)=x^3+\kappa x\). If \(x-y=qj\) and \(s=x+y\), its actual normalized value is exactly \(j(3s^2+q^2 j^2+4\kappa)\). Fix \(t\ne0\) in the full polynomial-height range. Uniformly over the entire large-modulus bank,
\[
        \sum_q r_{D_q-D_q}(t)\ll_{\epsilon,\kappa} M^\epsilon n m^2.     \tag{2}
\]
For an upper, count actual two-chord lifts, allowing all the admissible \(j,k\le2m\). Fix the positive raw head \(u=x\) of the first directed chord, where "positive" here means the higher endpoint in its ordered pair (the raw coordinate itself can have any sign). Then \(s_1=2u-qj\) and with \(s=s_2\) the equation reads
\[
 3k s^2=Aq^2-12j^2u q+12j u^2+4\kappa(j-k)-t,\quad A=4j^3-k^3\ne0.
\]
Completing the square gives exactly
\[
 (2Aq-12j^2u)^2-12kA s^2
       = C=48j(k^3-j^3)u^2+4A(t-4\kappa(j-k)).                         \tag{3}
\]
For \(C\ne0\), the polynomial-height binary norm has \(M^{o(1)}\) solutions: either factor over the integers if the coefficient is a square, or use the corresponding quadratic field, where the ideal generated by a solution divides the integer norm ideal \((C)\). The number of such ideals is divisor-bounded (at most two prime ideals above each rational prime), and generators of fixed norm in the polynomial-height box differ by boundedly many imaginary units or \(O(\log M)\) real unit powers. For the latter, positive real quadratic units larger than one are uniformly bounded away from one, and both embeddings of the compared generators have polynomial height because their nonzero norm is an integer. These are the same norm bounds used in [the cubic prime-square Bessel cut](https://github.com/Su-long-ai/math/blob/main/checkpoints/original-cubic-intensity-prime-square-bessel.md). The four raw roots then recover from \(u,q,s,j,k\) at bounded ambiguity.

If \(C=0\) and \(j=k\), then (3) gives \(t=0\), excluded. If \(C=0\) and \(j\ne k\), it occurs for at most two values of \(u\). In fact \(12k(4j^3-k^3)\) is not a rational square when \(j\ne k\): otherwise \(w=\sqrt{12k(4j^3-k^3)}/(2k^2)\) satisfies \(w^2=3(4(j/k)^3-1)\) and therefore
\[
     \left(\frac{1+w/3}{2}\right)^3+
     \left(\frac{1-w/3}{2}\right)^3=(j/k)^3 .
\]
Fermat's theorem in degree three forces one summand to be zero and \(j=k\). Thus the only homogeneous norm solution in the zero branch has \(s=0\) and \(q\) fixed by \(2Aq=12j^2u\). This branch is impossible when both raw endpoints of the second chord are strictly positive, but we do not need their signs. We count it literally rather than using a nonzero norm bound at zero. Summing over \(O(m^2)\) label pairs and \(n\) heads proves (2).

If in addition the two labels are **the same** \(j=k\), their contribution to (2) over all \(q\) drops to \(M^{o(1)}\) for any fixed \(t\ne0\). Indeed \(t=3j(s_1-s_2)(s_1+s_2)\) implies a divisor menu for the actual \(j,s_1,s_2\); the true raw sum multiplicity cap on \(s_1\) bounds the number of actual first chords (hence of \(q\)'s) per menu entry. There is no reason for all additive contributions on \(D_q\) to be of this same-label type.

As a consequence, any one **common** normalized nonzero difference menu of cardinal \(J\) captures at most \(M^\epsilon J n m^2\) total ordered pairs across the bank. The total non-diagonal pair mass \(\sum_q|D_q|(|D_q|-1)\) is \(n^2 m\cdot n^{o(1)}\) since \(m\) is a fixed power. Thus a common menu \(J\le n/(m n^\delta)\) captures a power-small proportion, for every fixed \(\delta>0\) with room for the divisor exponent. For \(0<\eta<1/3\) even a single normalized difference occurs at a power-small fraction of the moduli. This supplies a large real bank with **different** normalized small-fold sets and rules out reusing one small alphabet of their differences. A distinct low-fold set at each modulus is still entirely compatible with the estimates, so no unrestricted eighth-moment closure or modulus-by-modulus structure theorem is inferred.

## 3. The large modulus carriers also retain the same actual high band

This separate inequality needs no host or low-fold assumption. Let \(1\le m\le n/20\), let \(\mathcal A\) be the full set of actual raw marks \((j,x,y)\) with \(m\le j\le2m,\ x>y,\ j\mid x-y\), and delete a set of at most \(D\) of those marks *before looking at the angle*. Write \(q=(x-y)/j\), and let \(G_q(\alpha)\) sum \(e(\alpha(f(x)-f(y))/q)\) over all still present marks at \(q\), with multiplicities. The factor \(4\) used elsewhere in the note is not needed here. Let \(Q_0\) be the number of still present \(q\)'s, and assume it is positive; \(Q_0\le 2M/m\). Then for the original unweighted \(F(\theta)=\sum_{x\in X}e(\theta f(x))\),
\[
 2\Re\sum_q G_q(q\theta)
 \ge \sum_{j=m}^{2m}\left(\sum_{r\bmod j}
                  |F_{r,j}(\theta)|^2 - n\right)-2D
 \gg |F(\theta)|^2-O(mn+D),                                     \tag{4}
\]
where \(F_{r,j}\) uses the actual roots \(x\equiv r\bmod j\). The first inequality before deletion is equality by expanding those squared sums. Cauchy across the \(j\) residue classes gives the second inequality, since \(\sum_{j=m}^{2m}1/j\gg1\). This keeps the same actual \(\theta\) without asserting positivity separately for one particular \(q\).

Set \(Z=\sum_q\int|G_q|^2\ll M^\epsilon n^2\). For nonzero normalized scores, multiplicities at fixed \(q\) are divisor-bounded by the binary cubic difference identity, and a nonzero actual raw gap gives divisor-many marks. For zero normalized score, there are \(O_f(n)\) physical pairs over the entire alphabet before the divisor multipliers, and their total squared multiplicity also is \(O(M^\epsilon n^2)\). Now put
\[
               H(\theta)=\sum_q |G_q(q\theta)|^2-Z .
\]
For each nonzero Fourier frequency \(s\), only divisors \(q\mid s\) can contribute. Cauchy over those actual moduli and Parseval give
\[
       \|H\|_2^2\ll M^\epsilon\sum_q\int |G_q(\alpha)|^4\,d\alpha.         \tag{5}
\]
Thus on any measurable original band \(\Omega\subset\{|F|\ge V\}\) of measure \(\mu\), if \(V^2\) sufficiently dominates \(mn+D\) and \(V^4/Q_0\) sufficiently dominates \(Z\), (4) and Cauchy imply \(H\gg V^4/Q_0\) pointwise on the whole band. In particular,
\[
       \mu V^8 \ll M^\epsilon Q_0^2
                        \sum_q\int |G_q(\alpha)|^4\,d\alpha .           \tag{6}
\]
At \(M\asymp n^2\), \(V=n^{1-o(1)}\), \(m=n^\eta\), \(0<\eta<1\) fixed, the actual \(E_+(X)\le n^{2+o(1)}\) allows the overly rich raw gaps and sums, the below-\(M n^{-o(1)}\) raw gaps, and the equal-score chords to be deleted with total \(D=o(V^2)\). In this statement choose all subpower thresholds to absorb the given ratio \(n^2/V^2\), rather than assuming a fixed constant threshold. Then all remaining \(q\)'s are in the large-modulus regime of §1, though no particular dyad is required in (6). The genuine normalized chord multiplicities in each \(G_q\) are subpower, with at most \(m n^{o(1)}\) total marks per \(q\). In the near-six case \(\mu V^8=n^{6-o(1)}\), (6) forces \(\sum_q\int |G_q|^4\ge n^{2-o(1)}m^2\), which is the natural upper scale by the trivial cubic bound in the number of each \(q\)'s marks. A fixed-power saving on these actual normalized fourth moments, on the same single prescribed real label range, would therefore improve the original bound. Their mere nontriviality, or an unrelated shift's cancellation, does not supply that saving.

## 4. Optional independent inert-prime labels, only on the pure-cube branch

For a pure cube after the fixed affine change of roots, one may take only the inert primes \(j\equiv2\bmod3\) in \([m,2m]\) in the **counting** argument of §1. The same genuine raw Cauchy lower is \(\gg n^2/\log m\), enough for the subpower estimates. We do not assume the label variable in (4) is restricted this way without changing its lower constant to \(1/\log m\) and paying the actual diagonal; all these changes are permissible at the indicated near-six amplitudes.

The set of gaps divisible by \(j^2\) for some such prime has size \(O(M/m)\) (sum \(M/j^2\)). By the near-minimal raw energy, the count of actual pairs with such gaps is \(O(n^2m^{-1/2+o(1)})\), with at most subpower many labels per raw gap. Thus we may ensure \(j\nmid q\). Also discard pairs whose two actual raw endpoints have any common inert prime \(p\) in the dyad. The coordinate zero may first be discarded at \(O(n)\) pair cost. For nonzero roots, if \(a_p=|X\cap p\mathbb Z|\) then \(\sum_p a_p=O_\eta(n)\) by the number of large prime divisors of each root, while \(a_p^4\le(1+4M/p)E_+(X)\), so \(\max_p a_p\le n m^{-1/4+o(1)}\). The total discarded pair count is at most \(\sum_p a_p^2\le n^2 m^{-1/4+o(1)}\); these losses are negligible before choosing the same large-modulus bank.

For a retained true score \(t_j=j(3s^2+q^2j^2)\), \(j\) itself divides it exactly once since \(s=x+y\) is nonzero modulo \(j\) (otherwise \(x\equiv y\equiv0\bmod j\)). For every *other* inert prime \(p\) in the label dyad, the anisotropy of \(3s^2+(qj)^2\bmod p\) implies \(p\mid t_j\) only if \(p\mid s,qj\), implying \(p\mid x,y\). That case was removed. Consequently the normalized score values at different actually used labels have independent square classes when projected onto the valuation bits at the inert primes in the small dyad. One may choose one true pair per label and retain \(m^{1-o(1)}\) scores per retained large \(q\). This tags actual values and does not force or imitate any off-diagonal signs at an unrelated prime. Independent multiplicative tags do **not** on their own rule out small additive doubling (a thin set of ordinary primes in a short interval already illustrates that boundary).

## 5. A power cap on a narrow *physical* normalized interval

This last cut concerns ordinary real intervals, not arbitrary residue classes or GAPs. Fix a polynomial scale \(C>0\) and a number \(\epsilon_0>0\). Take \(q=m^{C+o(1)}\), an actual label \(m\le j\le2m\), and two original raw nonnegative endpoints with \(x-y=qj\) and \(x+y=s\le q m^{1+o(1)}\). Then, for any true real interval \(I\) of length \(W\le q m^{2-\epsilon_0}\), the number of distinct labels \(j\) for which there is any such integer \(s\) with
\[
            j(3s^2+q^2j^2+4\kappa)\in I
\]
is \(O(m^{1-c})\) for some \(c=c(C,\epsilon_0)>0\). This is uniform in the interval centre and does not need an arithmetic assumption on the large integer \(q\). It cuts the case where the normalized scores are genuinely in a short physical interval, and in particular short progressions whose diameter fits \(W\). The general \(D_q\) is not claimed to have such a concentration.

Here is the proof. Write \(A\) for the centre, \(u=j/m\), \(a=A/(q^2m^3)\), \(b=4\kappa/(q^2m^2)\). A live \(j\) necessarily has \(a\ge c_0>0\), \(a\le m^{o(1)}\), and \(s\ge qj\ge qm\). Define
\[
                  g(j)=\frac{qm}{\sqrt3}\sqrt{a/u-u^2-b}.
\]
For a true hit the positive square root is defined and at least a fixed multiple of \(qm\). Using the difference of squares and \(j\asymp m,\ s\ge qm\) gives
\[
                 \|g(j)\|\ll W/(q m^2)\le m^{-\epsilon_0},              \tag{8}
\]
where the distance is to the nearest integer. Work only on the interval \(1\le u\le2\) where the radicand remains bounded below by a fixed positive number; it is an interval since \(a/u-u^2-b\) is strictly decreasing.

Take fixed \(k=\lceil C\rceil+2\) (in the stated large-\(q\) application \(k\ge2\)). If \(a\) stays bounded, the \(k\)th derivative of \(\sqrt{a/u-u^2-b}\) has a polynomial numerator of bounded degree over an everywhere bounded positive denominator on the indicated interval. For every parameter in this compact set the polynomial numerator is not the zero polynomial: otherwise the square root would be a polynomial on an open interval, contrary to the nonzero constant term \(a\) in the identity \(u(\sqrt{a/u-u^2-b})^2=a-u^3-bu\). Compactness therefore gives a uniform positive lower bound for the norm of the numerator's coefficient vector. The elementary polynomial sublevel bound (by interpolation at well-spaced points, or Remez) shows that the set where that numerator has modulus \(<m^{-\tau}\) is a bounded union of intervals of total length \(O(m^{-\tau/d})\), for fixed \(\tau>0\) and fixed degree bound \(d\) enlarged to at least one. This excludes \(O(m^{1-\tau/d}+1)\) labels. If \(a\) exceeds a sufficiently large constant, factor out \(\sqrt a\) in the root; then the resulting function and its first \(k\) derivatives converge uniformly as \(a\to\infty\), \(b\to0\) to those of \(u^{-1/2}\) on \([1,2]\). That limiting \(k\)th derivative is bounded away from zero, and the harmless \(m^{o(1)}\) factor \(\sqrt a\) is included in the scale of \(q\).

For remaining intervals subdivide by dyadic derivative magnitude, with only \(O_k(\log m)\) components, using again the bounded degree of the equations for the boundary points. For this \(k\), \(|g^{(k)}|\) lies between \(m^{-2-\tau+o(1)}\) and \(m^{-1+o(1)}\). Retain intervals of length at least \(m^{1-\sigma}\) and bound the shorter ones trivially. On each retained interval the [classical \(k\)-th derivative estimate, equation (1)](https://arxiv.org/pdf/1601.04493) for \(\exp(2\pi i h g(j))\), \(1\le h\le m^\sigma\), gives \(O(m^{1-c_1})\) for fixed sufficiently small \(\sigma,\tau>0\). In applying that estimate, the derivative magnitude is comparable on each component; its upper exponent is \(-1+\sigma+o(1)\), and its lower exponent is \(-2-\tau+o(1)\), both within the needed range when the interval has length at least \(m^{1-\sigma}\). The \(\log m\) factors only shrink the saving constant. A nonnegative Fejér kernel of bandwidth a sufficiently small fixed power of \(m\) majorizes the condition (8) after division by its height. This gives the asserted \(O(m^{1-c})\) label cap. The argument does not assume any distribution of the actual \(s\)'s and first counts over *all* possible integers \(s\); thus it applies in particular to the genuine chord ledger. A narrow **residue class** or an AP with very large step cannot be inserted in this assertion as though it were a physical interval.

The finite [exact regression](../experiments/original-large-raw-modulus-normalized-chord-bank.py) checks the actual small-label/large-modulus bijection, real fold inclusion, the normalized conic including a genuine nonzero-difference zero norm, and the same-label factorization. It is not a finite extrapolation to the claimed asymptotic supply.
