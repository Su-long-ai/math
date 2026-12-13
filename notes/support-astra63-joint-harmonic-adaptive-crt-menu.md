# Joint physical first/cubic harmonics control an adaptive CRT character menu

**Proved receiver, not a score-only lower bound.** This is a finite fourth-trace estimate on the whole genuine stock. It allows two fully adaptive raw axes and a third-bank polynomial list against two independent external physical harmonics. At critical score-fold size the admissible list is long enough for all the characters on any one prescribed line of the third dual plane. The two physical harmonics must be retained, and the union over the whole dual plane is not asserted.

## Statement

Let \(X\subset[1,M]\cap\mathbb Z\), \(|X|=n\), \(M\le n^{C_0}\), and \(f\) be a fixed integral cubic. For \(0<\alpha,\beta\), write \(\kappa=\alpha+\beta<1\), and take distinct ordinary prime banks \(p\asymp n^\alpha,q\asymp n^\beta\). For almost all bank pairs one can take a common genuine subset \(X_0\) by deleting \(O(n^{1-\epsilon})\) roots, where \(\epsilon>0\) is small and all subpower factors can be absorbed into a smaller choice of \(\epsilon\). This deletion is independent of the following harmonic data. Fix a third modulus \(r\) and a list \(\mathcal M\subset(\mathbb Z/r\mathbb Z)^2\), possibly depending on \(X,p,q,r\), but selected before the external harmonics. Fix any complex \(|\omega(x)|\le1\) before those external harmonics. Let \(s\) exceed a sufficiently large constant multiple of \(1+M^3\), with the constant depending on \(f\). For independent uniform \(h,g\bmod s\) consider the supremum over \((u,v)\in\mathcal M\) and all complex \(|\phi|,|\psi|\le1\) of
\[
 \left|\sum_{x\in X}\omega(x)\phi(x\bmod p)\psi(x\bmod q)
     e_s(h f(x)+g x)e_r(u f(x)+v x)\right|.
\]
For every small fixed \(\eta>0\), the probability this is \(\ge n^{1-\eta}\) is
\[
               \ll M^\epsilon |\mathcal M|\,n^{-3+2\kappa+8\eta+O(\epsilon)}
                                                                    \tag{1}
\]
outside a power-small exceptional proportion of the first two prime banks, with the exponent slack chosen below. Constants in the fixed height class can absorb the \(M^\epsilon\) factor. In particular any list of size at most \(n^{2-\kappa+o(1)}\) has power-small exceptional probability when \(8\eta<1-\kappa\), by reducing the trimming exponents. The external computations also work with Haar measure on the two real tori.

## Trimming and trace

Ordinary divisor averaging gives \(\sum_{x,y}1_{p\mid x-y}\ll n+n^{2+\epsilon}/p\) on typical primes; the identical two independent divisor averages give the bound \(n+n^{2+\epsilon}/(pq)\) for typical pairs. Delete roots in overlarge raw \(p\)- or \(q\)-fibres, and in overlarge \(pq\)-cells. The retained maximum degrees and parallel edge multiplicity are respectively
\[
 d_p\le n^{1-\alpha+2\epsilon},\qquad d_q\le n^{1-\beta+2\epsilon},
 \qquad \mu\le n^{1-\kappa+2\epsilon}.
\]
Each deletion is bounded by its squared inventory divided by its threshold, so it loses \(O(n^{1-\epsilon})\) actual roots (one can independently set the exponents here to exceed \(\eta\)). Remove the bounded initial roots outside the eventual injective positive depressed tail. E.g. if \(f(x)=a x^3+b x^2+c x+d\) replace \(f\) by its negative if necessary and use the affine raw coordinate \(3a x+b>0\) for the algebraic divisor count only. Raw CRT degrees, physical phases and external readings still use the given \(x,f(x)\).

For fixed \(h,g,u,v\) form the \(p\times q\) matrix \(B\) by putting the sum of the exponential edge weights into each residue cell. The absolute test on the retained data is at most \(\sqrt{pq}\|B\|_{\rm op}\), and \(\|B\|_{\rm op}^4\le\operatorname{tr}((BB^*)^2)\). This trace is over cyclic four-edge walks with real parallel edges kept and alternating signs on their physical scores. An adjacent repeated physical edge, including at the seam, is immediate backtracking; its absolute inventory is \(O(n(d_p+d_q))\). With no adjacent repeat, a nonadjacent repeated physical edge forces all four edges to lie in the same parallel residue cell; these terms cost \(O(n\mu^2)\). The remaining proper walks have four distinct physical roots. They are at most \(n d_p d_q\mu\), by fixing the first edge, following the two successive row/column choices, and using the now prescribed closed corner.

In using (1) for arbitrary \(\eta<(1-\kappa)/8\), let the degree excess be \(O(\eta+\epsilon)\) if a whole-input uniform power margin is desired, or keep the displayed degree excess \(2\epsilon\) and take the stated test on \(X_0\). For the whole-input conclusion one can, for example, choose \(\eta,\epsilon\) fixed with \(\eta<\epsilon<(1-\kappa)/100\). This is enough for the claimed power saving in particular. The proper trace has absolute magnitude \(\gg n^{4-2\kappa-4\eta}\) whenever the test reaches \(n^{1-\eta}\), since the two discarded inventories are power-smaller there.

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
        M^\epsilon n\cdot n d_p d_q\mu
                       \le M^\epsilon n^{5-2\kappa+O(\epsilon)}.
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
