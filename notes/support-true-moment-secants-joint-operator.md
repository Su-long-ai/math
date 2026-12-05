# Root-scale mixed spectral bound for the two same-record moment secants

Two literal secants of the same physical moment rows admit a joint fixed-mode operator bound at the linear finite-field scale. This works on the original weighted \(t\)-rosters of the synchronized moment-secant supplier after a preprojection vertex-mask refinement, without choosing a second probe prime. It neither charges the changing prime names nor bounds the different exact-\(T\) B09 chord-pair tensor.

## 1. Actual moments, original bank refinement and weights

Retain the original true four-root rows \(E=(a,v;b,u)\) at fixed nonzero exact \(t=f(a)+f(v)-f(b)-f(u)\), with original weight \(b_E\ge0\), \(d_E=a+v-b-u\ne0\), \(Q_E=a^2+v^2-b^2-u^2\), and \(\rho_E=Q_E/d_E\). Use the same genuine \(t\)-roster and comparable weight dyad of size \(U\ge n^{1+\delta_0}\) as in [the original secant supplier](https://github.com/Su-long-ai/math/blob/main/notes/original-true-moment-secant-projectors.md), and its moving bank of primes \(q\asymp P\asymp U n^{-\eta}\). Choose fixed \(0<\eta\) smaller than a uniform sampled-density saving \(c\) in [the actual nonexact basepoint payment](https://github.com/Su-long-ai/math/blob/f286b53de1a3d40d052122aa0c0cb3bf8e00a568/notes/support-moment-plane-basepoint.md#3-the-genuinely-marked-collision-graph-at-each-original-roster), e.g. take \(\eta\ll\delta_0\) and then \(c<\frac12\min(\delta_0,\log_n P)\). All prime banks can exclude \(2,3\) and finitely many bad reduction primes.

Here is a vertex refinement valid **before** the next positive Cauchy:
* Start with the exact same per-row eligible prime masks as in the basepoint payment. Among those masks, the total over \(q\) of ordered rival pairs with unequal exact \((d,Q)\) but equal \((d,Q)\bmod q\) is \(\ll L U^2 n^{-c}\), where \(L=M^{o(1)}\). Indeed the marked-density bound is for the actual pairs, and bounded-height divisor attachment recovers their at most subpower many actual marks. Delete a vertex at \(q\) if it belongs to any such eligible collision. At most \(O(L U^2 n^{-c})\) vertex-prime incidences are removed. Compared with the original \(\gg PU/\log P\) eligible incidences this is a power-small fraction for \(\eta<c\). Original comparable weights on a dyad incur only their stated comparison loss.
* Equal exact \((d,Q)\) groups may be retained: they have at most \(L\) true lifts at fixed \(t\) by the exact crossing-product receiver. Thus each remaining \(q\)-moment point has multiplicity at most \(L\), and \((d,\rho)\) and \((d,Q)\) are bijective as native coordinates when \(d\) is a unit.
* For the two-Mellin variant also retain \(Q\bmod q\ne0\), hence \(\rho\ne0\). Exact \(Q=0\) is the supplied exact ratio \(\rho=0\), with at most \(L\) actual rows per \(t\) by the [exact signed-ratio terminal](https://github.com/Su-long-ai/math/blob/main/notes/original-own-quadratic-chord-defect-marks.md). Each other precise \(Q\ne0\) rules out at most \(L\) candidate primes by its own nonzero numerator. This again precedes every one-coordinate co-bin. It does not condition on a joint endpoint event with undocumented loss.

The positive one-coordinate Cauchy now runs with the original projectors \(\rho_E+\lambda d_E\) and original surviving weights \(b_E\) on the same moving prime bank: their total eligible weighted vertex incidence remains \(\gg PU/\log P\) times the dyad scale, so summing the original Cauchy restores a subpower fraction on that dyad. This is not a claim that an arbitrary set of already selected marked edges can be deleted without loss.

For two fixed rows with \(d\ne d'\bmod q\), define their **same pair** secants
\[
 S_\rho=\frac{\rho-\rho'}{d-d'},\qquad
 S_Q=\frac{d\rho-d'\rho'}{d-d'}=\frac{Q-Q'}{d-d'} .
\]
All stated phase kernels are zero on \(d=d'\); all nonprincipal multiplicative characters below are extended by zero. Pull back a native kernel from its arbitrary left and right native subsets \(I,J\) to the corresponding actual physical rosters using native fibre sums. That operation loses at most the geometric mean of the maximum multiplicities (at most \(L\)), by Cauchy. No arbitrary edge masks are permitted. In particular if \(\Vert K\Vert_{\mathrm{op}}\le B_q\), the actual weighted absolute sum on independent left/right physical vector weights \(u_E,v_F\) is at most \(LB_q\Vert u\Vert_2\Vert v\Vert_2\). For the squared weighted action the exact matrix is \(D_{\sqrt b}K_{\rm phys}D_{\sqrt b}\) applied on \(\sqrt b\), not an independent copy of \(b\) sampled after the projector; its op norm is at most \(Lb_{\max}B_q\).

## 2. One slope: full centered bounded tests and exact cone Fourier symbol

For any bounded \(w:\mathbf F_q\to\mathbb C\) with zero mean, the translation kernel \(C(d,\rho)=1_{d\ne0}w(\rho/d)\) has two-dimensional **unnormalized** Fourier symbol
\[
 \sum_{d\ne0}\sum_\rho C(d,\rho)e_q(-Ad-B\rho)
 =\begin{cases} q\, w(-A/B),&B\ne0,\\0,&B=0.\end{cases}           \tag{1}
\]
Indeed after \(\rho=ds\) the inner \(d\)-sum is \(q1_{A+Bs=0}-1\), and the \(-1\) sum vanishes by centering. Thus on the exact same full weighted bank roster the distribution of the actual unprojected slope has centered total variation error \(O(LqU)\) in an unweighted dyad of mass \(\asymp U^2\) or the corresponding quadratic weight bound in §1. The mean is taken on the live unequal-gap chart, not on all \(U^2\) including \(d=d'\). The original projected branch \(S_\rho=-\lambda\) is a level set of this literal same slope; after that test the phase is constant, and its ambient principal mass is of size \(U^2/q\) before considering native occupancy. Equation (1) does not turn that positive mark into a comparable nonprincipal lower.

Simultaneous additive tests \(\exp_q(\xi S_\rho+\eta S_Q)\) also have norm \(q\) after deleting the at most one genuine line \(c(d)=0,\ c(d)=\xi+\eta d\), on both sides, when \((\xi,\eta)\ne(0,0)\). Under unitary Fourier in \(\rho\) at each \(d\), the matrix is \(q\) times the partial permutation
\[
       A=\frac{c(d)}{d-d'}, \qquad B=\frac{c(d')}{d-d'},\qquad A-B=\eta.
\]
The live nonzero \(c(d),c(d')\) ensure one choice per row and column. Without deleting that line the outlier block need not have that norm. The same partial-permutation proof for one term with \(c(d)\rho\) works for arbitrary \(c(d)\) apart from its zero fibres. The stronger mixed statements below do not use an extra single-frequency forbidden line.

## 3. One affine additive axis and the other Mellin axis, jointly

For nonprincipal \(\chi\), use the actual kernel \(e_q(\xi S_\rho)\chi(S_Q)\). Write \(\widehat\chi(h)=q^{-1}\sum_x\chi(x)e_q(-hx)\), so \(\widehat\chi(0)=0\) and \(\widehat\chi(h)=\gamma_\chi\overline{\chi}(h)\) for \(h\ne0\), \(|\gamma_\chi|=q^{-1/2}\). For \(\xi=0\) direct convolution in \((d,Q)\) factors into two ordinary multiplicative differences and has norm \(q\) on the physical \(d\ne0\) masks. For \(\xi\ne0\), apply unitary \(\rho\)-Fourier separately at each \(d\) on both banks. Expanding the normalized Fourier series of \(\chi(S_Q)\) and summing both old \(\rho\) variables gives exactly
\[
 \mathcal T(d,A;d',B)
       =q\,\widehat\chi(A-B)\,1_{Bd-Ad'=\xi}\,1_{d\ne d'}.       \tag{2}
\]
Proof of the coefficient and sign: at the expanded parameter \(h\), the Fourier equations are \(A=(\xi+hd)/(d-d'), B=(\xi+hd')/(d-d')\), hence \(A-B=h\) and \(Bd-Ad'=\xi\). Both frequency sum normalizations together give \(q\), not \(q^2\).

Temporarily restore entries \(d=d'\). The extra same-\(d\) block is a weighted partial permutation, each modulus at most \(\sqrt q\) (if \(d=0\) the equation is strictly impossible). If \(A=0,B\ne0\), then \(Bd=\xi\) determines a unique active \(B\) for each \(d\), and the corresponding fibres in \(d'\) are pairwise disjoint. This block has norm at most \(\sqrt q\sqrt q=q\); similarly \(B=0,A\ne0\), while \(A=B=0\) is impossible. These bounds are applied before any inverse coordinate transform.

For \(AB\ne0\), Fourier in \(d\) within each \(A\) and in \(d'\) within each \(B\). Since \(d'=(B/A)d-\xi/A\), the conserved frequency is \(L=\alpha A=\beta B\). Thus at every \(L\) the remaining \((A,B)\)-matrix is
\[
        q\,\widehat\chi(A-B)e_q\bigl(-L\xi/(AB)\bigr).
\]
Put \(u=1/A,v=1/B\) and remove the two explicit unary character factors from \(A-B=(v-u)/(uv)\). Multiplying by \(q|\gamma_\chi|=\sqrt q\), the remaining kernel is \(\overline\chi(v-u)e_q(-L\xi uv)\). The identity \(2uv=u^2+v^2-(u-v)^2\) removes its two unary chirps. What remains is a one-dimensional exact convolution with kernel \(\overline\chi(z)e_q(\frac12L\xi z^2)\), up to the harmless inversion of \(z\). Its multiplier is \(O(\sqrt q)\) uniformly in the frequency and \(L\): for zero quadratic coefficient ordinary Gauss sums suffice; otherwise a rank-one mixed character sum with bounded conductor suffices. Concretely the Kummer factor is nontrivial at the puncture \(0\), the Artin–Schreier factor is quadratic at infinity, \(H_c^2=0\) and the Euler characteristic is bounded. [Deligne Weil II, Thm. 3.3.4](https://www.numdam.org/item/PMIHES_1980__52__137_0/) gives the square-root estimate; compare the rank-one trace formula in [Katz, §3](https://web.math.princeton.edu/~nmk/addmult15.pdf). This finishes the exact full-plane estimate
\[
                 \Vert e_q(\xi S_\rho)\chi(S_Q)\Vert_{\rm op}
                        \ll q.                               \tag{3}
\]

## 4. Extra Mellin on the same \(S_\rho\) and the literal zero-axis payment

Let \(\psi,\chi\) both nonprincipal. Use the actual kernel \(e_q(\xi S_\rho)\psi(S_\rho)\chi(S_Q)\); the partial transform now is exactly
\[
 q\,\widehat\chi(A-B)\,\widehat\psi(Bd-Ad'-\xi)\,1_{d\ne d'} .    \tag{4}
\]
This time restore \(d=d'\) at cost \(O(q)\): for each fixed \(d\) the full \(A,B\) block added has size \(q\times q\), entries of modulus at most one. For \(AB\ne0\), set \(D=d/A,D'=d'/B\). Factor \(Bd-Ad'-\xi=AB(D-D'-\xi/(AB))\); the \(AB\) factor is removable by two unitary diagonal gauges. Fourier in \(D,D'\) gives an ordinary shifted multiplicative-difference Gauss multiplier and the same reciprocal chirp \(\exp_q(\pm L\xi/(AB))\) as in §3. Including the normalized \(q\widehat\chi\widehat\psi\) coefficients, it is a scalar of modulus at most \(\sqrt q\) times the same dechirped \(\overline\chi(v-u)\exp_q(\pm L\xi uv)\) operator. Thus the \(AB\ne0\) full core has norm \(O(q)\). The \(A=B=0\) block is zero.

Do **not** apply an \(O(q)\) full-plane assertion on the remaining Fourier axes. For \(A=0,B\ne0\), the inverse partial Fourier to the original raw table \((d,\rho;d',\rho')\) gives entries, up to a constant unit, of the form
\[
          q^{-1}\sum_{B\ne0}\overline\chi(-B)\,
                 \overline\psi(Bd-\xi)e_q(-B\rho').
\]
When \(d\ne0,\xi\ne0\), the two distinct finite Kummer roots are nontrivial for both characters, so the same rank-one square-root bound applies for every \(\rho'\). When \(\xi=0\), this reduces to a single multiplicative character or the principal character on \(B\ne0\). In the latter case one needs \(\rho'\ne0\) (then the sum is \(-1\)), a true unit mask in §1. For \(B=0,A\ne0\) the conclusion holds likewise with \(d'\ne0,\rho\ne0\). All singular-axis entries are therefore \(O(q^{-1/2})\) **on the actual raw unit masks**, not necessarily before that restriction. They contribute at most \(O(\sqrt{|I||J|/q})\) for arbitrary static native unit row/column subsets \(I,J\), by the elementary Hilbert–Schmidt bound there. Thus
\[
 \left\|1_I \,e_q(\xi S_\rho)\psi(S_\rho)\chi(S_Q)\,1_J\right\|_{\rm op}
           \ll q+\sqrt{|I||J|/q}.                             \tag{5}
\]
For (5) our original dyads have \(|I|,|J|\le U\asymp q n^\eta\), and \(\eta<\frac12\log_n q\), so the last term is \(O(q)\). This pays the physical zero axes without dropping singular columns by fiat, and allows \(L\)-multiplicity and arbitrary actual independent weights by §1.

## 5. What this does and does not close

Equations (3) and (5) give at least the gain \(n^{-\eta+o(1)}\) on every such full unprojected true whole-row product dyad, both phases at the same genuine moment prime, with known physical normalizations. A fixed \(\lambda\)-slice is an *additional pair projection* and cannot inherit a comparative saving by absolute boundedness; it intentionally pins \(S_\rho=-\lambda\). Losing \(q\) from a small direction slice or inserting an independently sampled outer test would defeat the intended saving. In particular these results neither provide a comparable positive-to-signed lower nor give a short exact secant menu.

The pair space, literal graphs and modes are different from the [exact-\(T\) transition principal tensor](https://github.com/Su-long-ai/math/blob/1a72243078c90083df15dbf317f51f11c274ebea/notes/incidence-principal-b09-spectral-tensor-reduction.md): there a vertex is \((\text{chord }a,\text{chord }b)\) with prescribed exact nonzero cubic score increment \(T\), and the character sees two copies of the actual \(\varphi=UN/B\) cross kernel, with its own moving denominator. Equations (2) and (4) require our two literal moment secants, not \(\varphi\). Nor do these operator bounds identify the synchronized six-independent-outer-leaf surface of [the rank-drop inverse](https://github.com/Su-long-ai/math/commit/02cbc07d5d634aec6fb03f202c1d9fac2a191050) with a secant cone. The unrestricted scalar eighth remains open.

[Regression](../experiments/check_support_true_moment_secants_joint_operator.js): literal projected eight-root fixture at \(p=41,q=23\) with exact \(t=-82\), \(S_\rho=8,S_Q=21\bmod23\), \(q\) a valid \(\lambda=15\) projector on the exact two rational moment points. Checks (1), both transform identities (2)/(4) against direct matrices, the core and the \(\xi=0,\psi\chi=1\) raw-unit-axis restriction.
