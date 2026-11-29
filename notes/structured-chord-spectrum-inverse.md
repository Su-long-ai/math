# Dense marked differences force a large common spectrum

This note gives a quantitative graph consequence of small scalar doubling, a graph-level obstruction to a purely combinatorial progression reduction, and a sufficient shear condition for some apparently thick rank-two progressions. It does not give a universal inverse theorem for cubic chords.

## A common-spectrum lemma

Let $B\subset[1,M^3]\cap\mathbb Z$ have $|B|=n$, and let $C\subset[-M^3,M^3]\cap\mathbb Z$ have $|C|=m$ and $|C+C|=d\le Km$. Suppose at least $\delta n^2$ ordered pairs in $B^2$ have difference in $C$. Take a prime $p>8M^3$ of size comparable to $M^3$, so that the relevant supports and additive energies do not wrap around. Use normalized Fourier coefficients
$$
\widehat h(\xi)=p^{-1}\sum_x h(x)e(-\xi x/p),\qquad
F(\xi)=\sum_{b\in B}e(\xi b/p),
$$
and unnormalized convolution. Write $D=C+C$ and $E_2(B)=\#\{b_1+b_2=b_3+b_4\}$.

There are at least $\delta p/(2d)$ frequencies $\xi$ simultaneously satisfying
$$
\begin{aligned}
|F(\xi)|&\ge n\sqrt{\delta/(6\sqrt K)},\\
|\widehat{1_C}(\xi)|&\ge
\frac{\delta n^2}{6\sqrt{E_2(B)d}}\frac{m}{p},\\
|\widehat{1_D}(\xi)|&\ge
\frac{\delta n^2m}{6d\sqrt{E_2(B)m}}\frac{d}{p}.
\end{aligned}
\tag{1}
$$
All three thresholds are relative to their trivial maxima. In particular, the frequency statement supplies alignment with the **actual extracted set** $C$, not just high values of the Fourier sum of $B$.

**Proof.** The function $f=m^{-1}1_D*1_{-C}$ majorizes $1_C$: for each $c\in C$ the $m$ pairs $c+c',-c'$ realize $c$. Therefore
$$
\delta n^2\le\sum_{b,b'\in B} f(b-b')
= \sum_\xi |F(\xi)|^2\widehat f(\xi)
\le \sum_\xi |F(\xi)|^2|\widehat f(\xi)|.
$$
It satisfies
$$
\widehat f=(p/m)\widehat{1_D}\overline{\widehat{1_C}},
\quad
\sum_\xi|\widehat f(\xi)|\le \sqrt{d/m}\le\sqrt K,
\quad
|\widehat f(\xi)|\le d/p.
$$
The middle inequality is Cauchy--Schwarz and Parseval. Frequencies below the $|F|$ threshold of (1) contribute at most $\delta n^2/6$. For frequencies with $|\widehat{1_C}|<\rho m/p$, use $|\widehat f|\le \rho|\widehat{1_D}|$, and by Cauchy--Schwarz their total is at most $\rho\sqrt{E_2(B)d}$. The stated $\rho$ again makes this at most $\delta n^2/6$. The analogous factorization bounds the contribution where $|\widehat{1_D}|<\tau d/p$ by $\tau(d/m)\sqrt{E_2(B)m}$; the stated $\tau$ makes this at most $\delta n^2/6$. The surviving contribution is at least $\delta n^2/2$, whereas a frequency contributes at most $n^2d/p$. This proves (1).

For comparison, without requiring the last two bounds of (1), using the threshold $n\sqrt{\delta/(2\sqrt K)}$ for $|F|$ gives directly
$$
p^{-1}\sum_{\xi}|F(\xi)|^{2s}
\ge \frac{\delta^{s+1}n^{2s}}{2^{s+1}K^{1+s/2}m}
\quad(s>0).
\tag{2}
$$
For $B=A^3$, $A\subset[1,M]$, factorization of a positive sum of two cubes gives $E_2(B)\ll_\eta M^\eta n^2$. At the critical scale $n\asymp\sqrt M$ with $m=n^{2-o(1)}$ and $\delta^{-1},K=n^{o(1)}$, (1) forces $M^{2-o(1)}$ simultaneous peaks of relative size $M^{-o(1)}$ for all three functions. Equivalently the sixth moment in (2) is at least $n^{4-o(1)}$.

The same is true **on the conventional minor arcs**, in a quantitative bulk sense. For fixed $\kappa>0$, the union of arcs of widths $Q/(qM^3)$ around reduced $a/q$, $q\le Q\le M^{1-\kappa}$, contains $O(Q^2)$ points of the $p$-grid, even after padding by $1/p$. This follows by summing $O(\varphi(q)(1+Q/q))$. Discard these points. If $F_A(\alpha)=\sum_{a\in A}e(\alpha a^3)$, then $|F_A'|\le 2\pi nM^3$; each of the remaining points where $|F_A|\ge n\sigma$ has a disjoint minor-arc neighborhood of width $\gg\sigma/M^3$ on which $|F_A|\ge n\sigma/2$. Plugging in $\sigma=\sqrt{\delta/(6\sqrt K)}$ gives an actual minor-arc sixth integral of order at least $n^{4-o(1)}$ at near saturation.

**Limitation.** Near-maximal scalar eighth energy and the divisor fourth-moment bound already imply many high $F_A$ amplitudes by a direct level-set argument. The added information here is common spectral support with the extracted $C$ and $C+C$, not simply large values. No cubic estimate controlling these common peaks by a fixed power has been proved here. A single predetermined minor-arc peak, which can be manufactured even under square-root regularity, does not address bulk control.

## Even the complete restricted graph need not force a rank-one model

For an odd prime $\ell$, take $B=\{1+i+\ell^5[i^2]_\ell:0\le i<\ell\}$, where $[\,]_\ell$ denotes the least nonnegative residue. Equality of two pair sums first fixes the sum of the indices as integers (no carry), then their sum of squares modulo $\ell$, hence the unordered pair. Thus $B$ is Sidon and has no nonconstant three-term progression. Its full nonzero difference set $C$ has $\ell(\ell-1)$ elements and lies in the rank-two box
$$
[-\ell+1,\ell-1]+\ell^5[-\ell+1,\ell-1].
$$
Therefore $|C+C|=O(|C|)$ and **every** off-diagonal ordered pair is marked. The ambient span is $O(\ell^6)$, as at the critical cubic scale with $M=\ell^2$.

Every ordinary arithmetic progression of at most $\ell^3$ terms intersects this $C$ in $O(\ell)$ points: with no repeated row the conclusion follows from the number of rows; two points in a row force a step of at most $2\ell$ and then span $O(\ell^4)$, too short to cross a row gap. A near-full subset of $C$ cannot be covered by a subpower union of ordinary progressions of length $\ell^{2+o(1)}$. This example is not cubic. It shows why energy, Sidonicity, absence of three-term progressions, and even perfect graph degree do not give the desired scalar cut by generic graph extraction alone.

## A shear condition on thick rank-two presentations

For $P=u+d_1[0,L-1]+d_2[0,L-1]$, suppose there is a primitive pair $(s,t)\in\mathbb Z^2$ with $\max(|s|,|t|)=L^{o(1)}$ and small physical combination $e=sd_1+td_2$. Complete $(s,t)$ to a unimodular basis with the other column $(u_1,v_1)$ also of size $L^{o(1)}$ by Bézout's identity. In the new coordinates the original box fits inside a translate of a box of side $L^{1+o(1)}$, and the new steps are $e$ and $E=u_1d_1+v_1d_2$. This gives the following consequences from [thin physical rows](rank-two-cubic-progression-intersections.md).

* At $M\asymp L^2$, if $|e|\le L^{1/3+o(1)}$, then the cube intersection is at most $L^{17/18+o(1)}$ after allowing arbitrary subpower losses. The proof of the thin-row estimate only needs the root-height upper bound $M\ll (\text{new side})^2$; subpower changes in the width and side change the displayed power computations by $o(1)$.
* If both $|d_i|\asymp L^5$ and $|e|\le L^{54/19+o(1)}$, then $|E|=L^{5+o(1)}$, by $d_1=v_1e-tE$, $d_2=-u_1e+sE$ and the bounds on the basis. The refined wide-stride estimate yields $L^{16/19+o(1)}$ cubes. Thus even two individually huge steps can sometimes be treated because of their rational near-cancellation.

An exact common gcd $g$ is a separate easy sufficient condition: if $\max(|d_1|,|d_2|)/g\le L^{2-\kappa}$ for fixed $\kappa>0$, the whole set lies in a step-$g$ progression with $O(L^{3-\kappa})$ terms, and the [height-dependent rank-one cube bound](cubic-scalar-progression-cuts.md) gives a fixed saving. None of these arithmetic properties of the generating steps follows from small doubling alone.
