# Restricted old-prime score moments: a genuine power saving over the complete Airy–Paley norm

For the literal unweighted cubic dictionary, the [exact old-prime Airy–Paley moment](https://github.com/Su-long-ai/math/blob/f8bc16665e39e69be71643782d01a49f38c03a80/notes/support-old-prime-airy-paley-score-ratio.md) has a **restricted** power-saving upper on almost all pairs of an old small prime and a fresh superlinear prime. This improves its complete-matrix comparison, whose right side is never smaller than the old positive mass. The improvement is proved here for (a) the pure nonprincipal additive phase, or (b) the **same exact positive ratio** with the pure quadratic character at unit base. It relies on the original **unmasked** score convolution, not arbitrary score-coloured or other factored masks. A matching lower on this unmasked quantity is not known, and the unrestricted scalar proof remains open.

## 1. Two bounded Fourier matrices

Let \(\mathcal F_q\) be the unitary additive Fourier transform on the score variable. The complete operator \(K\) has \(\|K\|_{\rm op}\ll\sqrt q\) by the cited Airy–Paley proof. In the two scopes below, additionally
\[
       \sup_{b,c\in\mathbb F_q}|(\mathcal F_q K\mathcal F_q^{-1})_{b,c}|\ll1 .
\]

**Pure additive, \(\xi\ne0\).** Take \(K(x,y)=e_q(\xi(x-y)xy)\). The unnormalized 2D Fourier coefficient is summed in \(z=x-y,y\); at \(z=0\) the contribution is \(q1_{b=c}\). On \(z\ne0\) the complete square in \(y\) gives a quadratic Gauss factor of modulus \(\sqrt q\) and the remaining hybrid phase
\[
   \chi_2(\xi z)e_q\!\left(-\frac{\xi z^3}4-\frac{(b+c)z}2
                                   -\frac{(c-b)^2}{4\xi z}\right).
\]
The remaining sum is \(O(\sqrt q)\) by [Cochrane–Pinner, Theorem 1.1 and its conductor bounds](https://www.math.ksu.edu/~cochrane/research/stepmix.pdf), with cubic pole at infinity and possible simple pole at zero, so \(q>3\) excludes additive degeneration. Normalization of the matrix is \(q^{-1}\), proving the claimed entry bound. If one uses the principal character extended by zero as in the original unit convention, this also removes the diagonal and at most two individual rows/columns with \(B_0+x^2=0\); their normalized Fourier entries separately are \(O(1)\). The frame is the exact additive phase \(Dts\); the previous centred label \(1+D(2g-D)^2\) only multiplies \(\xi\) by four on this frame.

**Pure quadratic, \(\xi=0,\ q\nmid B_0\).** Put \(B=B_0\bmod q\ne0\), \(\chi=\chi_2\) and \(K(x,y)=\chi((x-y)(B+x^2)(B+y^2))\). Let
\[
 A(\mu)=\sum_x\chi(B+x^2)e_q(\mu x)
       =\sum_{r\ne0}e_q(Br-\mu^2/(4r)).
\]
The second equality follows by expanding the first character by a Gauss sum and completing the square; in particular \(A\) is even. Expanding the character of \(x-y\) shows that its unnormalized 2D Fourier coefficient is
\[
     \tau(\chi)^{-1}\sum_{\nu\in\mathbb F_q}
                       \chi(\nu)A(\nu-b)A(\nu-c).
\]
For \(\mu\ne0\), \(A(\mu)\) is the unnormalized rank-two Kloosterman trace at \(-B\mu^2/4\) (the standard choice of the overall minus sign is immaterial). The required inputs from [Katz, *Gauss Sums, Kloosterman Sums, and Monodromy Groups*, §4.1, Theorem 7.4.3 and Main Theorem 11.1](https://web.math.princeton.edu/~nmk/Katz-GKM.pdf#page=92) are purity of weight one, single tame unipotent block at zero, total Swan one at infinity for rank two, and geometric monodromy \(\mathrm{SL}_2\). On the quadratic pullback, irreducibility remains: the pullback restricts to a finite-index subgroup and the geometric group is connected. The only finite nontrivial inertia is still the single unipotent block at zero (squaring the tame generator leaves its size), and infinity has break one after the degree-two tame pullback.

On \(U=\mathbb A^1-\{0,b,c\}\), the tensor of the two rank-two translates and \(\mathcal L_\chi(\nu)\) has **no invariant functional**. If \(b\ne c\), an isomorphism between one dual translate and the other twisted translate is impossible by the nontrivial unipotent block at \(b\) versus unramified or scalar tame inertia there. If \(b=c\), the two would-be isomorphic local representations at zero have respectively only eigenvalue \(+1\) (unramified or unipotent) and only eigenvalue \(-1\) after the quadratic twist. These checks also handle \(b=0\) or \(c=0\). Thus \(H_c^2\) vanishes by duality. With rank four, tame finite inertia and Swan at infinity at most four (breaks at most one), Grothendieck–Ogg–Shafarevich gives \(\dim H_c^1\le12\). The sheaf is pure of weight two, so [Deligne, *La conjecture de Weil II*, Corollary 3.3.4](https://pmihes.centre-mersenne.org/item/10.1007/BF02684780.pdf#page=71) gives \(O(q^{3/2})\) for the numerator sum; the finitely omitted terms satisfy the same bound trivially. Division by \(|\tau|=\sqrt q\) and by the matrix normalization \(q\) finish. This is the quadratic character of the **literal** score ratio, with no extraction of a replacement coordinate. At \(B=0\) the twists become squares, leaving the Paley convolution and its Fourier entries of size \(\sqrt q\); the extra bound is false there.

## 2. The actual cubic dictionary forces a sparsely supported high Fourier block

Let \(F(\alpha)=\sum_{x\in{\cal A}}e(\alpha f(x))\) be the original unweighted cubic sum, \(C(g)\) the complete count of true directed score \(g\), and \(E_8=\int_0^1|F|^8\). Work on the positive injective tail of the fixed cubic, with \(M\le n^{C_*}\) and a proposed \(E_8\ge n^{5+\delta}\), \(0<\delta\le1\). (The standard \(\int|F|^4\le Ln^2\) and \(\|F\|_\infty\le n\) already dispose of fixed \(\delta>1\).) Take fixed dyadic prime banks
\[
 P=n^{\delta/32},\qquad Q=n^{1+\delta/32},\qquad
             H=n^{3/4+\delta/8},\qquad p\sim P,\ q\sim Q .
\]
The original old-prime moment \({\cal S}_{p,q}\) is exactly as in the Airy–Paley note with \(C_1=C_2=C\). With \(v_{\alpha,\gamma}(r)\) as there, its unitary \(q\)-Fourier transform is
\[
 \widehat v_{\alpha,\gamma}(b)
    =\frac1{p\sqrt q}\sum_{h\bmod p}e(-h\gamma/p)
                  |F(\alpha+h/p-b/q)|^2 .
\]
This identity uses the whole actual cubic chord dictionary, including \(C(0)\) if needed at first. A general factored multiplier on score \(g\) would ruin this identity by convolving the displayed score frequencies, so this theorem does not license it.

For all but \(o(1)\) of the \(q\) in the bank, \(J_q=\#\{(x,y):f(x)\equiv f(y)\bmod q\}\le2n\). Indeed the expected offdiagonal term is \(O_{C_*}(n^2\log Q/Q)=o(n)\), since each nonzero exact score difference has only boundedly many prime names in the bank. In the quadratic case also drop the boundedly many \(q\mid B_0\). This controls the good prime's entire actual root dictionary and requires no rowwise residue mask. Uniformly in real \(\alpha\),
\[
 \sum_{h,b}|F(\alpha+h/p-b/q)|^2\le pqJ_q\le2pq n .
\]
Split the formula for \(\widehat v\) before the \(p\)-Fourier transform into \(v^{\rm hi}\) and \(v^{\rm lo}\), according as that raw \(|F|\) exceeds \(H\) or not. All high components are supported in the common \(q\)-frequency subset of size
\[
       m_\alpha\le2pq n/H^2\ll\sqrt q\,n^{-13\delta/64}.
\]
Thus on high–high vectors the Fourier entry bound saves a fixed power in the **restricted** operator norm. No such conclusion on arbitrary physical phase masks comes from this projection.

## 3. Two-prime averaging pays the low and cross parts

Write \(h_j=|F|^4 1_j\) on \(\mathbb R/\mathbb Z\), where \(j\in\{{\rm hi},{\rm lo}\}\) is the above real amplitude cut. By \(p\)-orthogonality,
\[
 T_j(\alpha):=\sum_{\gamma}\|\widehat v_{\alpha,\gamma}^j\|_2^2
       = \frac1{pq}\sum_{h,b}h_j(\alpha+h/p-b/q).
\]
Hence \(\int T_j^2=\sum_{pq\mid d}|\widehat h_j(d)|^2\) exactly. A Fourier tail cutoff for this **nonpolynomial** amplitude mask is harmless and must not be skipped. The trigonometric polynomial \(|F|^2-H^2\) has degree \(O_P(M^3)\) and at most \(O_P(M^3)\) real zeros on the unit circle unless identically zero (trivial separate case). The cut \(h_j\) has variation \(O_P(M^3 n^4)\), from the derivative of \(|F|^4\) on its intervals and at most that many jumps of size \(\le n^4\). Thus \(|\widehat h_j(d)|\ll M^3 n^4/|d|\) for \(d\ne0\); discard \(|d|>M^{40}\) at negligible squared cost. Each remaining nonzero \(d\) has \(O_{C_*,\delta}(1)\) choices of actual prime pair \(p,q\) in the two dyads dividing it, whereas there are \(\gg P Q/(\log n)^2\) bank pairs. This remains true if either bank is restricted to a fixed nonempty reduced prime progression; constants are then allowed to depend on that fixed progression. For the average over \(p,q\) with \(q\) good,
\[
 {\mathbb E}\int T_j^2
     \ll L\left(n^4+\frac1{P Q}\int h_j^2\right)+O(M^{-10}).
\]
The constant Fourier mode is bounded by \((\int|F|^4)^2\le Ln^4\); here \(L\) includes fixed powers of \(\log n\). Moreover
\(\int h_{\rm lo}^2\le H^4\int |F|^4\ll L n^{5+\delta/2}\ll L E_8 n^{-\delta/2}\), whereas \(\int h_{\rm hi}^2\le E_8\).

For each \(\alpha\), expand high–high, low–low and the two cross terms before summing squares in \((\gamma,\eta)\). The former is bounded by \(O(m_\alpha^2 T_{\rm hi}^2)\), the second by \(O(q T_{\rm lo}^2)\) and each cross by \(O(q T_{\rm hi}T_{\rm lo})\) using the complete bound. The high and low \(p\)-Fourier components need not have disjoint support for each \(\gamma\); this expansion is valid without such an assertion. Apply the averaged preceding inequalities, Cauchy to the averaged cross term, and \(Qn^4\ll (E_8/P)n^{-(\delta-\delta/16)}\). After allowing subpower costs, there is a fixed \(c>0\) (e.g. \(1/16\) with slack) such that
\[
 {\mathbb E}_{p\sim P,\ q\sim Q\ {\rm good}}\,\max_{\xi\ne0}
           {\cal S}^{\rm add}_{p,q}(\xi)
       \ll n^{-c\delta} E_8/P ,
 \qquad
 {\mathbb E}_{p\sim P,\ q\sim Q\ {\rm good}}
           {\cal S}^{\rm quad}_{p,q}
       \ll n^{-c\delta}E_8/P .
\]
The entry and operator estimates are uniform, which justifies the maximum in the first estimate. In the quadratic estimate \(q\nmid B_0\) and \(\xi=0\) are essential in this proof. The true \(g=0\) cubic score terms can be removed afterwards without a signed-monotonicity claim: at fixed nonzero \(D\) these rows have at most \(O(n(C(D)+C(-D)))\) mass, whose summed squared cost is \(O(Ln^4)\); use the norm triangle. The \(D=0\) complete pair cell also costs \(O(Ln^4)\) in the original moment. Open cross-shore score-alias cuts already paid by actual pair counts can likewise be made separately within their global budget.

This is a power-saving upper over the original \(p\mid t\) principal mass, which is at least \(E_8/p\) before the cheap exact cuts by co-binning. The known positive coset observations at \(q\) only give a rare arithmetic subset of that mass; their sign constraint does **not** imply a compatible unmasked spectral lower here. Conversely, forcing positive coherence by selecting coarse score phase or character classes as row masks gives the complete bound from the previous note, but destroys the raw Fourier-square support input used here. An honest resolution requires bridging precisely that distinction, not removing it from the hypothesis.

The [regression](https://github.com/Su-long-ai/math/blob/650fa77c6aac7cc7edc295cd7fdf363ffaf7517d/experiments/support-old-prime-restricted-high-low.js) verifies the finite Gaussian and Kloosterman Fourier identities and the old-prime positive-square frequency normalization on actual cubic inputs. The analytic power saving and cohomological assertions use the above proofs rather than that numeric check.