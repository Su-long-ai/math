# Joint physical first/cubic harmonics control an adaptive CRT character menu

**Proved receiver, not a score-only lower bound.** This is a finite fourth-trace estimate on the whole genuine stock. It allows two fully adaptive raw axes and a third-bank polynomial list against two independent external physical harmonics. At critical score-fold size the admissible list is long enough for all the characters on any one prescribed line of the third dual plane. The two physical harmonics must be retained, and the union over the whole dual plane is not asserted.

## Statement

Let \(X\subset[1,M]\cap\mathbb Z\), \(|X|=n\), \(M\le n^{C_0}\), and \(f\) be a fixed integral cubic. For \(0<\alpha,\beta\), write \(\kappa=\alpha+\beta<1\), and take distinct ordinary prime banks \(p\asymp n^\alpha,q\asymp n^\beta\). Almost all bank pairs satisfy the conclusion directly on the whole original \(X\); no residue-degree pruning is needed. Fix a third modulus \(r\) and a list \(\mathcal M\subset(\mathbb Z/r\mathbb Z)^2\), possibly depending on \(X,p,q,r\), but selected before the external harmonics. Fix any complex \(|\omega(x)|\le1\) before those external harmonics. Let \(s\) exceed a sufficiently large constant multiple of \(1+M^3\), with the constant depending on \(f\). For independent uniform \(h,g\bmod s\) consider the supremum over \((u,v)\in\mathcal M\) and all complex \(|\phi|,|\psi|\le1\) of
\[
 \left|\sum_{x\in X}\omega(x)\phi(x\bmod p)\psi(x\bmod q)
     e_s(h f(x)+g x)e_r(u f(x)+v x)\right|.
\]
For every small fixed \(\eta>0\), the probability this is \(\ge n^{1-\eta}\) is
\[
               \ll M^\epsilon |\mathcal M|\,n^{-3+2\kappa+8\eta+O(\epsilon)}
                                                                    \tag{1}
\]
outside a power-small exceptional proportion of the first two prime banks. Constants in the fixed height class can absorb the \(M^\epsilon\) factor. In particular any list of size at most \(n^{2-\kappa+o(1)}\) has power-small exceptional probability when \(8\eta<1-\kappa\), by reducing the prime-mean exponent allowance. The external computations also work with Haar measure on the two real tori.

## Whole-stock trace and absolute repeated-edge cost

Ordinary divisor averaging gives
\[
 E_p(X):=\sum_{x,y\in X}1_{p\mid x-y}\ll n+n^{2+\epsilon}/p
\]
on typical primes; the identical independent pair-divisor average gives \(E_{pq}(X)\ll n+n^{2+\epsilon}/(pq)\) for typical pairs. Indeed each nonzero difference contributes to only \(O_{C_0,\alpha,\beta}(1)\) primes per bank, including for a product of two distinct primes. The logarithmic prime-density factors are covered by a smaller exponent allowance before Markov. One may discard the bounded initial roots outside the eventual injective positive depressed tail at an additive \(O_f(1)\) loss in the original test. E.g. if \(f(x)=a x^3+b x^2+c x+d\) replace \(f\) by its negative if necessary and use the affine raw coordinate \(3a x+b>0\) for the algebraic divisor count only. Raw CRT rows, physical phases and external readings still use the original \(x,f(x)\).

For fixed \(h,g,u,v\), form the \(p\times q\) matrix \(B\) by putting the sum of the exponential edge weights into each residue cell. The absolute test is at most \(\sqrt{pq}\|B\|_{\rm op}\), and \(\|B\|_{\rm op}^4\le\operatorname{tr}((BB^*)^2)\). This trace is over cyclic four-edge walks with parallel actual edges kept and alternating signs on their physical scores. Let \(C\) be the **unweighted** matrix with each cell's original physical multiplicity. The entire number of four-edge walks is \(\operatorname{tr}((CC^{\mathsf T})^2)\le\|C\|_{\rm F}^4=E_{pq}(X)^2\ll n^{4-2\kappa+2\epsilon}\). This Frobenius bound is why no maximum degree or maximum parallel occupancy is needed.

An adjacent repeated physical edge, including at the seam, is immediate backtracking; the two remaining physical edges may be different parallel edges (one cannot count them as a single edge). For example a repetition in a \(q\)-column contributes at most \(\sum_b d_q(b)\sum_a C_{ab}^2\le \sqrt{E_q(X)}E_{pq}(X)\). Sum the four adjacency positions to get \(O((\sqrt{E_p(X)}+\sqrt{E_q(X)})E_{pq}(X))\). With no adjacent repeat, a nonadjacent repeated physical edge forces all four edges to lie in one parallel residue cell. These terms cost \(O(\sum C_{ab}^3)\le O(E_{pq}(X)^{3/2})\). At \(8\eta<1-\kappa\) both are power-smaller than \(n^{4-2\kappa-4\eta}\). Thus the proper trace on walks with four distinct actual roots has absolute magnitude \(\gg n^{4-2\kappa-4\eta}\) whenever the whole-stock test reaches \(n^{1-\eta}\).

## Two actual defects, not nominal modular readings

For a proper walk let
\[
 D_1=x_1-x_2+x_3-x_4,\qquad
 D_f=f(x_1)-f(x_2)+f(x_3)-f(x_4).
\]
At fixed \((D_1,D_f)\) there are at most \(M^\epsilon n\) proper walks even without their CRT marks. Fix the first physical root, then pass to \(y=3a x+b\) and to the depressed cubic \(y^3+(9ac-3b^2)y\) in the remaining three signed slots. Their signed raw sum and cubic sum are both fixed. For signed roots \(Y_1,Y_2,Y_3\) with fixed sum \(S\), use
\[
 (Y_1+Y_2)(Y_2+Y_3)(Y_3+Y_1)
                    =\big(S^3-(Y_1^3+Y_2^3+Y_3^3)\big)/3 .
\]
The right side is fixed and nonzero: opposite signed roots with equal absolute value would repeat a physical root; two equally signed coordinates are on one positive depressed tail. Choosing its signed divisor triple determines the remaining roots. This argument and the joint pairing hold for the actual integers, not estimates for independent random lifts.

Averaging the squared proper trace over \(h,g\) first retains exactly pairs of walks with the same true \((D_1,D_f)\), since \(s\) exceeds the physical ranges. For each fixed \((u,v)\) the additional factors do not increase the absolute pair count. The average is at most
\[
        M^\epsilon n\cdot E_{pq}(X)^2
                       \ll M^\epsilon n^{5-2\kappa+O(\epsilon)}.
\]
Markov at squared threshold \(n^{8-4\kappa-8\eta}\), then the finite union over the given menu, proves (1). This bound did not restrict the two initial adaptive factors at all.

## One-axis Fourier regularization, and the obstruction to a model contradiction

Suppose a genuine score CRT section \(v_r\) on the score residue \(a=f(x)\bmod r\) has a subpower exact additive defect palette and that the exact score carry after all three sections is also subpower. Write \(\varphi_h(a)=e_s(-h v_r(a))\). Set
\[
  R\varphi_h(a)=\mathbb E_{b,c\bmod r}
           \varphi_h(b)\varphi_h(c)\overline{\varphi_h(b+c-a)}.
\]
Its Fourier coefficients are \(\widehat\varphi_h(k)|\widehat\varphi_h(k)|^2\), with total \(\ell^1\) at most one, and the contribution of modes \(|\widehat\varphi_h(k)|<\tau\) has \(\ell^1\le\tau\). Pointwise the change from \(\varphi_h\) adds the integer difference of two additive defects. The original score carry plus this change is thus still a subpower **actual** palette, even before any selection of a physical subset. Averaging the squared resulting original exponential sample over \(h\bmod s\) gives at least the reciprocal palette cardinality by orthogonality and Cauchy. This extracts a score character from a small adaptive singular spectrum on a genuine large set of \(h\), without assuming that the original section has small Fourier \(\ell^1\)-norm.

It does **not** provide the independent \(g\) needed in the joint receiver. The exact raw CRT section on this third axis is a standard raw sawtooth; its Fourier \(\ell^1\)-norm is logarithmic, but the dominant mode depends on \(g\), and cancels the external raw phase on every marked walk. Indeed write \(Q=pqr\), \(D_1=pq J\), and use the canonical raw axis \(u_r(x)=pq((pq)^{-1}x\bmod r)\). Its Fourier center in the raw CRT frequency coordinate is \(\ell\approx -gQ/s\). The trace expression involving \(g\) and this dominant character then has phase
\[
                         e\big((gQ/s+\ell)J/r\big),
\]
with \(gQ/s+\ell\) reduced to a short interval, not a full independent raw harmonic. If both raw and score sections are regularized jointly, the menu naturally occupies two character axes, and counting \(r^2\) pairs exceeds (1). Neither of these losses can be treated as one character by notation alone.

There is also a genuine score-only critical supply: at squarefold size the [transitive CRT cycle argument](support-astra63-critical-crt-transitive-score-cycles.md) constructs at least \(n^{6-3\kappa-o(1)}\) pairs of proper four-cycles with an identical nonzero alternating **true** score. Consequently a score-only second trace average multiplied by \(r\asymp n^{2-\kappa}\) can reach exactly the eighth-order operator threshold \(n^{8-4\kappa}\). This is why this note keeps the first physical moment explicitly. No unrestricted eighth-moment or near-sixth-model exclusion follows without an honest joint lower or a new arithmetic inequality.

## Finite receipt

[GitHub Actions run 49118956640, job 151095601546](https://github.com/Su-long-ai/math/actions/runs/49118956640/job/151095601546) on `b1fea95b177b427b454553454f65ea8ed28d862b` passed three genuine pure/nonpure CRT multigraphs: 97,429 real rooted four-step walks, of which 72,148 have four distinct roots. It checked the exact joint-defect factorization, the full repeated-edge inventories (including parallel remainders), the external Fourier orthogonality identity with finite aliases, and the raw-harmonic cancellation at the moving canonical Fourier center. The regularization fixture had five integer defect values and nine difference values. These are finite controls, not a proof of moment closure.
