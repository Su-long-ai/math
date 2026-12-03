# Joint numerical j and discriminant signs on one genuine physical shore

**Proved, on the original first prime and full thick fixed-level Cartesian cells.** For two distinct translates of the corrected quartic profile, their quadratic-character product has complete planar additive Fourier norm O(p), not just its two factors separately. This gives all four joint numerical j/discriminant signs on either prescribed physical shore with one common power error, under the old vertex weights. No product across the two different physical shores, or restriction to an arbitrary coupled second-prime edge mask, is inferred.

## 1. Statement and two exact Fourier reductions

Let p>3 be prime; put \(\psi(z)=e^{2\pi i z/p}\) and let \(\chi\) be the quadratic character of \(\mathbf F_p\), with \(\chi(0)=0\). Set \(g(x)=(x^2+2\kappa)^2\), \(\Lambda(x,y)=g(x)+3y^2\), and take arbitrary \(d_1\ne d_2\) in \(\mathbf F_p\), with no restrictions on \(\kappa\) or on whether a \(d_i\) is a critical value. Then
\[
 \max_{\xi,\eta}\left|\sum_{x,y\in\mathbf F_p}
       \chi((\Lambda(x,y)-d_1)(\Lambda(x,y)-d_2))
        \psi(\xi x+\eta y)\right|\le 13p.                      \tag{1}
\]

Put \(H(z)=\chi((z-d_1)(z-d_2))\), \(z_0=(d_1+d_2)/2\), \(a=(d_1-d_2)/2\), and use the minus sign for the one-dimensional Fourier transform of \(H\). The identity \(1+H(z)=\#\{w:w^2=(z-z_0)^2-a^2\}\) gives \(\widehat H(0)=-1\), because \((z-z_0+w)(z-z_0-w)=a^2\) has \(p-1\) points. For \(\lambda\ne0\), its conic parametrization gives
\[
 \widehat H(\lambda)=\psi(-z_0\lambda)
 \operatorname{Kl}_2((a\lambda/2)^2),\qquad
 \operatorname{Kl}_2(v)=\sum_{u\ne0}\psi(u+v/u).
\]
Indeed \(u_0=z-z_0+w\ne0\) gives \(z-z_0=(u_0+a^2/u_0)/2\), and then put \(u=-\lambda u_0/2\); the contribution of the baseline constant is zero at \(\lambda\ne0\).

Let \(G=\sum_y\psi(y^2)\), \(|G|=\sqrt p\), and \(b=-\eta^2/12\). Fourier inversion of \(H(\Lambda)\) and one exact Gaussian completion in \(y\) give for the transform in (1)
\[
 -p\,\mathbf1_{\xi=\eta=0}+
 \frac{\chi(3)G}{p}\sum_{\lambda\ne0} A_\xi(\lambda)
   \operatorname{Kl}_2((a\lambda/2)^2)\,
       \chi(\lambda)\psi(-z_0\lambda+b/\lambda),
 \qquad
 A_\xi(\lambda)=\sum_x\psi(\lambda g(x)+\xi x).                \tag{2}
\]
In particular the \(\lambda=0\) contribution is accounted for even at the planar zero frequency.

## 2. Rank, local monodromy and conductor of the one-dimensional sum

Use geometric inertia and an auxiliary coefficient prime \(\ell\ne p\). All trace sheaves below are unnormalized. Up to harmless trace signs the first factor in the \(\lambda\)-sum is the Fourier sheaf \(\mathcal A_\xi\) of \(g_*\mathcal L_{\psi(\xi x)}\). On \(\mathbf G_m\) it is lisse of rank three and has weights at most one. To check this, \(g\) is finite of degree four, and the input has no punctual sections. Its finite ramification is tame with total drop three: at \(\kappa\ne0\), the critical value \(0\) has two index-two branches and \(4\kappa^2\) has one; at \(\kappa=0\) the unique branch value \(0\) has index four. At input infinity there is one tame index-four place. If \(\xi\ne0\), the source has break one, so the induced four-dimensional representation has all breaks \(1/4\) (restrict to the index-four tame subgroup and use its four conjugate characters); if \(\xi=0\), the input is the tame regular representation of \(\mu_4\). These breaks are strictly less than one. The lissity and rank follow either from the rank/drop and lissity criteria or from the degree-four polynomial in every nonzero \(\lambda\)-fibre: \(H_c^0=H_c^2=0\), and the break four gives \(\dim H_c^1=3\). Its trace is \(-A_\xi(\lambda)\). The \(\mathbf G_m\) lissity (not just constant fibre dimension) uses the Fourier criterion. See [Katz, *Travaux de Laumon*, Theorem 2 and Proposition 6(3)](https://www.numdam.org/item/SB_1987-1988__30__105_0.pdf); the weight bound is Deligne's compact-support estimate on the affine \(x\)-line.

At \(\lambda=0\) the local Fourier transform from input infinity gives **three breaks \(1/3\)** if \(\xi\ne0\), by \(s\mapsto s/(1-s)\) and rank \(4-1=3\). If \(\xi=0\), it gives the three nontrivial tame characters of \(\mu_4\), each once. Indeed in the stationary specialization exact sequence the compact cohomology of the input is that of \(\mathcal L_{\psi(\xi x)}\) on \(\mathbf A^1\), by finiteness of \(g\). For nonzero \(\xi\) both \(H_c^1,H_c^2\) vanish; for \(\xi=0\) only \(H_c^2\) occurs and removes the trivial character in the rank-four local Fourier term. The nontrivial tame characters transform by the Kummer formula, with no effect on this set from orientation of an inertia generator. This uses [Laumon, *Transformation de Fourier…*, (2.4.3)(ii), (2.5.3.1)](https://www.numdam.org/item/PMIHES_1987__65__131_0.pdf) and [Katz, Theorems 10 and 13](https://www.numdam.org/item/SB_1987-1988__30__105_0.pdf), not a purity assumption at \(\lambda=0\).

At \(\lambda=\infty\), finite stationary phase gives the following explicit pieces of \(\mathcal A_\xi\) over geometric inertia:
* If \(\kappa\ne0\): two tame quadratic characters with phase \(\psi(0\lambda)\) and one tame quadratic character twisted by \(\psi(4\kappa^2\lambda)\). Its breaks are \(0,0,1\).
* If \(\kappa=0\): three nontrivial tame characters of order dividing four, all at phase zero. Its breaks are \(0,0,0\).

For clarity, at an index \(e\) finite ramification point the pushforward has the regular tame characters of \(\mu_e\), with invariant stalk. The local Fourier contribution for the middle extension consists of the \(e-1\) nontrivial characters with phase \(\psi(v\lambda)\) at that critical value \(v\). One can apply the extension-by-zero version and subtract the Fourier transforms of its punctual cokernels: these remove exactly the invariant-character contributions on each phase. This gives the same local semisimplification, which suffices for the break and invariant calculations. There is no input infinity contribution to output infinity because all input breaks are less than one. The input \(\mathcal L_{\psi(\xi x)}\) is lisse at finite points, so it only changes unramified local factors there. See [Katz, Theorem 3, Lemma 5, Corollary 7](https://www.numdam.org/item/SB_1987-1988__30__105_0.pdf) and Laumon (2.5.3.1).

The remaining \(\lambda\)-factor in (2) is the rank-two sheaf
\[
 \mathcal B=
 [\lambda\mapsto(a\lambda/2)^2]^*\mathcal{Kl}_2
    \otimes \mathcal L_\chi\otimes
              \mathcal L_{\psi(-z_0\lambda+b/\lambda)}.
\]
It is lisse on \(\mathbf G_m\), of weight one, geometrically irreducible: the geometric monodromy of \(\mathcal{Kl}_2\) is the connected \(\mathrm{SL}_2\), so finite étale index-two pullback preserves the geometric Zariski closure, and rank-one twists preserve irreducibility. At \(\lambda=0\) the original Kloosterman inertia is tame unipotent; after Kummer twist the two tame eigencharacters are both quadratic if \(\eta=0\), and both breaks are one if \(\eta\ne0\). See [Katz, *Gauss Sums, Kloosterman Sums, and Monodromy Groups*, Theorem 4.1.1 and Main Theorem 11.1](https://web.math.princeton.edu/~nmk/Katz-GKM.pdf). At \(\lambda=\infty\), changing \(u=(a/2)\lambda w\) in \(\operatorname{Kl}_2\) shows the Kloosterman pullback is the Fourier trace of the degree-two finite map \(w\mapsto (a/2)(w+w^{-1})\) from \(\mathbf G_m\) to \(\mathbf A^1\). Its tame simple critical values are \(a,-a\), and its two poles are unramified. The same finite stationary phase argument gives two quadratic tame factors twisted by the phases \(\pm a\lambda\). The external \(\mathcal L_\chi\) cancels their quadratic inertia; after translation and the \(b/\lambda\) twist the phases at infinity are precisely \(-d_1\lambda,-d_2\lambda\), with trivial tame part. Thus the two infinity breaks are one except for a zero among the \(d_i\), where the corresponding break is zero.

**Vanishing of the top term, checked in two ways.** At infinity the rank-six tensor \(\mathcal A_\xi\otimes\mathcal B\) has a tame piece only where a critical phase \(v\) matches \(d_i\); that tame piece retains the nontrivial characters of \(\mathcal A_\xi\). Hence its local coinvariants at infinity are zero, so its geometric global coinvariants vanish. Independently, a global invariant in the dual tensor would give an embedding of the geometrically irreducible \(\mathcal B\) into \(\mathcal A_\xi^\vee\). At zero, breaks one (\(\eta\ne0\)) cannot embed into breaks \(1/3\) or zero. If \(\eta=0,\xi\ne0\), breaks zero cannot embed into \(1/3\). If both are zero, two quadratic eigencharacters in \(\mathcal B\) cannot embed into \(\mathcal A_0^\vee\) with only one quadratic character. Thus this test also gives \(H_c^2=0\).

There are no finite punctures on \(\mathbf G_m\). At zero the tensor breaks are six ones if \(\eta\ne0\), six \(1/3\)'s if \(\eta=0,\xi\ne0\), and all zero if \(\xi=\eta=0\). At infinity they are zero on the matching phases just listed and one otherwise. In particular each of the two Swan conductors is at most six. Since \(\chi_c(\mathbf G_m,\overline{\mathbf Q}_\ell)=0\), Grothendieck–Ogg–Shafarevich gives \(\dim H_c^1=\operatorname{Swan}_0+\operatorname{Swan}_\infty\le12\); \(H_c^0=0\) on this nonproper connected curve. These are all cohomology groups in the sum. The tensor has weights at most two, so [Deligne, *La conjecture de Weil II*, Th. 3.3.1](https://www.numdam.org/item/PMIHES_1980__52__137_0.pdf) bounds the \(\lambda\)-sum by \(12p^{3/2}\) (trace and Euler characteristic formulas also in Katz, GKM §2.3). With (2) this proves (1), uniformly even when \(\kappa=0\) or one translate is zero. The case \(d_1=d_2\) is excluded; its constant component need not be small.

## 3. The genuine old first-prime fixed-t Cartesian cells

Use the [native first-prime setup and weights](support-original-first-prime-corrected-discriminant-planar-convolution.md#3-pullback-to-the-actual-fixed-pt-cell). For \(i=(x,u;y,v)\), \(j=(a,b;z,w)\) at one fixed original \(p\) and exact nonzero \(t\), put \(m_i=(x+u,x^2+u^2)\) and \(m_j=(a+b,a^2+b^2)\) on the upper shore; on the lower shore use \(y,v\) and \(z,w\) instead. Compute \(\Lambda=\Lambda(m_i-m_j)\) from that one shore. The binary quartic that carries the true point has \(K^\dagger=K+hL/3\); thus no hypothesis \(p\mid h\) is imposed. Use the [exact numerical invariants](support-native-rainbow-nonpure-j-disc-holonomy.md#1-exact-invariants-of-the-actual-quartet). For \(\kappa\not\equiv0\bmod p\), take \(d_1=4\kappa^2\) and \(d_2=16\kappa^2/3\). On \(\Lambda\notin\{0,d_1,d_2\}\),
\[
 \sigma_\Delta=\chi(-1)K_{d_1},\qquad
 \sigma_j=\chi(3) K_{d_1}K_{d_2},\qquad
 \sigma_j\sigma_\Delta=\chi(-3)K_{d_2},
 \qquad K_d=\chi(\Lambda-d).
\]
The formula is for the actual invariant of the lifted smooth quartic at the original \(p\), **not** a replacement of the old geometric model at some later \(q\). A kernel supported on any of the three omitted \(\Lambda\)-values has planar \(\ell^1\)-norm at most \(2p\), for at most two \(y\) per \(x\). Restricting any of these kernels or the unsigned count to the good locus therefore costs \(O(p)\) in convolution-operator norm. The singles use the preceding first-prime planar bound; (1) is essential for the product.

The fixed \(p\) mask supplies the actual injective raw dictionary. Given a moment residue, the two roots are recovered up to order, since their product is half of (sum-squared minus sum-of-squares). At fixed \(t\) this fixes the exact other score, whose nonzero chart has \(D=M^{o(1)}\) physical binary lifts. Consequently there are \(O(D)\) true vertices per moment and the old padded per-vertex weights \(b_i=n^{-3+o(1)}\) give \(B_S,B_T\le n^{-3+o(1)}\), with
\[
 B_S=\max_m\sum_{i:m_i=m}b_i,\quad W_S=\sum_{i\in S}b_i
\]
and the analogous \(B_T,W_T\). With arbitrary nonnegative vertex weights the fold operators have norms at most \(\sqrt{B_S},\sqrt{B_T}\). Thus every nontrivial sign-testing bilinear sum against \(b_i b_j\), including the zero-locus trimming, is \(O(p\sqrt{B_S B_T W_S W_T})\). Expanding the two-sign indicator, for each \((e_1,e_2)\in\{\pm1\}^2\) its actual good weighted mass is
\[
  W_S W_T/4+O(p\sqrt{B_S B_T W_S W_T}).                         \tag{3}
\]
Indeed the constant term is the unsigned full count minus the smooth/zero loss with the same error bound. If \(p\asymp n\) and both shores have at least \(n^{1+\alpha}\) comparable old vertices, the relative error is \(n^{-\alpha+o(1)}\). Fixed-degree row-and-column conflicts of degree \(O(nD)\) may also be trimmed as in the preceding note by Schur. For the optional **symmetric** co-bin restriction, sum (3) over disjoint same-code Cartesian blocks \(S_\rho\times S_\rho\): the absolute error is \(O(p B_SW_S)\) while the unsigned mass is at least \(W_S^2/R\) for at most \(R\) code cells. Thus \(R \ll W_S/(pB_S)\) with fixed-power slack still gives relative power accuracy. Neither this nor (3) controls a non-Cartesian selected \(q\)-prime subgraph, a product of observables between different physical shores, or the old arbitrary relative \(H,Q\)-phase by entrywise multiplication. If \(\kappa=0\) in the field, numerical \(j\) is constant on the smooth locus, so a four-way conclusion is false in that specialization.

[Regression](../experiments/check_support_same_shore_double_shift_fourier.js) first checks 658 conic Fourier coefficients independently, then 12,985 complete planar frequency identities in the exact cyclotomic ring; it includes both zero frequencies, zero or critical translates, and split/inert sample primes. The optional numerical magnitude check observes a largest ratio \(|\widehat K|/p=4.028\) in that finite range and is not the proof. The independent actual-invariant check uses five true four-root records at \(p=101,t=1999800\), globally raw- and signed-score-injective, and computes both signs directly from exact binary invariants and the Jacobian cubic discriminant, not from the factored sign formulas. Each shore has all four live outcomes, and all 20 live ordered samples have \(p\nmid h\). The true finite fixture does not model an asymptotic thick cell or imply the unrestricted scalar eighth bound.
