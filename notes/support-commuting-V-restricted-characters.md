# The literal commuting rainbow calibrations have a restricted bound for every nonprincipal character

This adds to [the original-score high–low argument](https://github.com/Su-long-ai/math/blob/c9cbe008d33171759c797a1b193acbca7393e2ca/notes/support-old-prime-restricted-high-low.md) a multiplicative phase that is **exactly** the [commuting rainbow far-pole phase](https://github.com/Su-long-ai/math/blob/25cb871d0568a1eb4adee1bbaddfac4e00abbabd/notes/original-all-axis-commuting-rainbow-prime-core.md), not just a similar quadratic character. The upper covers all nonprincipal multiplicative orders and any fixed product of distinct calibrated far-pole factors (including the product used for [the same-q negative sign mark](https://github.com/Su-long-ai/math/blob/ce33940655a92f4f8abd625122ddf9c6e5ee3a93/notes/support-rainbow-same-q-quadratic-calibration.md)). It still does not turn the known rare sign-selected mark into a matching unmasked lower. The unrestricted scalar theorem is open.

## 1. Literal factorization and reflection

Use the same four exact original scores \((a,b;c,e)\) with \(D=a-b=c-e,\ t=a-c=b-e,\ s=a+e=b+c\). For a nonzero far integer \(K\) write
\[
  \rho_K(x)=\frac{K+x}{K-x},\qquad J_{D,K}(x)=\frac{\rho_K(x)}{\rho_K(x-D)}.
\]
The exact ratio \(V_K=\rho_K(a)\rho_K(e)/(\rho_K(b)\rho_K(c))=J_{D,K}(a)/J_{D,K}(c)\) is the published calibration, and is invariant under the actual three recuts as in that note. On every genuine old \(p\mid t\) complete bin, \(a,c\equiv\gamma\bmod p\) in the unreflected product. If one reflects the second row then the opposite score becomes \(D-c\), but \(J_{D,K}(D-c)=J_{D,K}(c)\) since \(\rho_K(-x)=1/\rho_K(x)\). The literal positive measure is unchanged.

At a new odd prime \(q\), take any fixed number of \(K_j\) which are nonzero with distinct \(\pm K_j\bmod q\), and characters \(\chi_j\) there, not all principal. The product row gauge is
\[
  \prod_j\chi_j(J_{D,K_j}(g)).
\]
Let \(\omega\) be an arbitrary nonprincipal character at \(q\) and insert \(\omega(D)\) at each row; it cancels exactly in the paired ratio and enforces the \(D\)-unit convention. The score matrix is
\[
 K(x,y)=\omega(x-y) f_L(x)\overline{f_R(y)},\qquad
 f_L=f_R=\prod_j \chi_j(\rho_{K_j})                         
\]
in the bare case. This has norm at most \(\sqrt q\) by the Paley multipliers and diagonal contractions. The argument below also allows the two gauges to contain different additional nonprincipal character exponents on the same fixed list of bases, provided at least one base remains active on each side. Principal factors at their punctures can be removed or restored one row or column at a time in the normalized 2D Fourier transform, at cost \(O_m(1)\); no spurious unit extension is claimed for the phase itself.

**Relation to the negative-base positive score ratio.** At quadratic order and on units,
\[
 \chi_2(x^2-K^2)=\chi_2(-1)\chi_2(\rho_K(x)).
\]
The constant disappears in the paired \(D\,G(g)G(g-D)\) ratio. Thus the \(B_0=-K^2\) choice of the Airy–Paley ratio is exactly this quadratic phase, not a replacement polynomial. A sufficiently far negative base gives the same exact ratio read: the monic evaluations remain positive, the nearest integers \(B_0^2/A,B_0^2/B\) still read the cancellation factor, and the signed middle coefficient is read by reducing the remainder modulo \(|B_0|\).

## 2. Fourier of the tame paired-pole gauge

Work geometrically over the algebraic closure of \(\mathbb F_q\). Let \(\mathcal F\) be the rank-one Kummer sheaf of a product \(\prod_j\chi_j(\rho_{K_j})\), with only the nonprincipal factors included, middle-extended by zero at its finite poles/zeros. Its \(r\ge2\) genuine finite punctures are pairwise distinct nonzero points \(\pm K_j\); the two tame nontrivial inertia characters at each pair are inverse. It is unramified at infinity, since every \(\rho_{K_j}\) tends to a nonzero constant. It is geometrically irreducible and lisse at \(x=0\).

Let \(\mathcal A\) be its unnormalized Fourier sheaf, with trace up to global sign
\[
              A(\mu)=\sum_{x\in\mathbb F_q}f(x)e_q(\mu x).
\]
For clarity, here is the local data without imposing a generic-root hypothesis. The stalks are \(H_c^1\) of the fibre: \(H_c^0,H_c^2\) vanish even at \(\mu=0\), by the nontrivial finite Kummer inertia. GOS gives rank \(r\) at every \(\mu\ne0\) (one extra Swan at \(x=\infty\)) and stalk rank \(r-1\) at \(0\). Fourier–Deligne perverse equivalence sends the original geometrically simple middle-extension perverse sheaf to another simple perverse sheaf of positive generic rank. Thus \(\mathcal A\) is a geometrically irreducible middle extension lisse off \(0\); at \(0\) its inertia-invariant rank is exactly \(r-1\).

By [Laumon, stationary phase (2.3.3.1) and local transform §2.4](https://www.numdam.org/item/PMIHES_1987__65__131_0/), also [Katz’s explicit report, Theorem 3 and Lemma 5](https://web.math.princeton.edu/~nmk/old/travlaumon.pdf#page=11), at Fourier infinity there is one rank-one summand for each finite tame puncture \(u=\pm K_j\). It is the product of the additive translate \(\mathcal L_\psi(u\mu)\) and the inverse tame local Kummer character (up to a geometric trivial factor). One can read the tame factor by applying the elementary Gauss transform to a single nontrivial Kummer character. There is no original-infinity summand, since the original sheaf is tame there. Thus all these ranks have break one, \(\operatorname{Swan}_\infty(\mathcal A)=r\), and the determinant is unramified at Fourier infinity: the \(u\)'s sum to zero and the local tame characters pair off.

It is useful to check the tame unipotent assertion at \(0\), rather than assume it for arbitrary Fourier transforms. Exact Fourier inversion at the physical point \(x=0\), or directly integrating \(\mathcal L_\psi(x\mu)\) first in \(\mu\), gives geometrically \(R\Gamma_c(\mathbb A^1_\mu,\mathcal A)=\mathcal F_0(-1)[-1]\), hence Euler characteristic \(-1\). Adding the rank \(r-1\) stalk at \(0\) to GOS on \(\mathbb G_m\) gives \(\operatorname{Swan}_0+\operatorname{Swan}_\infty=r\), so it is tame at \(0\). The determinant is unramified at infinity and tame at zero, so is geometrically unramified at zero as well (a geometric tame rank-one cover cannot have just one branch point). The invariants have codimension one and the determinant is trivial. It follows that the tame inertia has one genuine size-two unipotent block and all other blocks of size one. This proves the one finite singularity distinguishes different shifts even when the factors' root patterns are special.

## 3. Two-dimensional Fourier entry bound, then the actual restricted moment

Expanding \(\omega(x-y)\) by its nontrivial Gauss transform, the unnormalized additive 2D transform is, up to a unit scalar of absolute value one,
\[
  \widehat K_{\rm un}(b,c)=\tau(\overline\omega)^{-1}
          \sum_{\nu}\overline\omega(\nu)\,
                      A_L(\nu-b)\overline{A_R(\nu-c)} .
\]
On \(U=\mathbb A^1-\{0,b,c\}\) the associated tensor carries no geometric invariants or invariant functional. The middle-extension factors are irreducible, and an isomorphism between one shift and the other shift twisted by \(\mathcal L_{\omega^{\pm1}}\) is impossible: for \(b\ne c\), one has a nontrivial unipotent block at \(b\) and the other is unramified or scalar tame at that point; for \(b=c\), at \(\nu=0\) one inertia has only eigenvalue \(1\) and the other only the eigenvalue of the nontrivial Kummer character there. Unequal ranks are separately impossible. Thus \(H_c^2=0\). Rank and conductors of the tensor are bounded in terms of the fixed number of bases: finite inertia tame, infinity breaks at most one and at most the rank's total Swan. GOS and [Deligne, Weil II, Corollary 3.3.4](https://pmihes.centre-mersenne.org/item/10.1007/BF02684780.pdf#page=71) bound the displayed numerator by \(O_m(q^{3/2})\) (take the dual Fourier sheaf with the indicated weight-one twist for complex conjugation); the finitely excluded terms are harmless. Since the Gauss denominator has modulus \(\sqrt q\), normalized 2D matrix Fourier entries are \(O_m(1)\).

The previous high–low argument now applies with **no change to the actual old \(p\), bins, weights or Fourier cutoff**: complete norm \(\sqrt q\), all score-frequency entries \(O_m(1)\), and input equal to the raw cubic chord convolution. With \(P=n^{\delta/32},Q=n^{1+\delta/32}\), the averaged maximum over all nonprincipal characters of the paired signed original \(p\mid t\) moment for \(\prod_j V_{K_j}^{\,\chi_j}\) (meaning the product of the character values, not a real exponent) is \(\ll n^{-c\delta}E_8/P\). Include any bounded number of distinct fixed bases of polynomial height; the exceptional collisions of their \(\pm K_j\) or with zero add only divisor-many bad primes. The bounds are uniform pointwise in the calibrating parameters whenever these reductions are clean, before applying the original \(p,q\) average.

There are two limited masks worth distinguishing.
* A fixed number of score masks built from **other** independent nonzero bases expands in character powers. Each term still keeps its nonprincipal target gauge, and the above proof applies to the new product; the unit restrictions remove only boundedly many individual finite-field score coordinates. This includes a bare subgroup indicator for a second distinct calibration through its normalized character-projector expansion. It does not include dropping cells according to the **target's** required sign: that projector has a term cancelling the target gauge and introducing the exact principal contribution.
* Linear score phases, even with phase parameters depending on the named primes, merely translate the real \(\alpha\) variables (and do not change the absolute Fourier coefficients of the amplitude cutoffs). Thus bounded Fourier-\(\ell^1\) masks in those score coordinates are also allowed at the corresponding norm cost. Actual masks on sets of entire paired records or arbitrary residue patterns are not automatically such masks.

The known [same-q negative mark](https://github.com/Su-long-ai/math/blob/ce33940655a92f4f8abd625122ddf9c6e5ee3a93/notes/support-rainbow-same-q-quadratic-calibration.md) is a positive statement **after** a sparse subgroup/target-sign projection or an explicit q-dependent cell selection. Its leading principal scale at one q is \(O(k/q)\) times old mass. It does not provide a sufficiently large unmasked signed moment to contradict this upper. The proof is thus a literal phase compatibility result and a possible receiver for an independent future lower, not a transfer of the presently known rare mark.

The [exact finite check](https://github.com/Su-long-ai/math/blob/2d55eaf6450b49f4b2eaca318c2436017c059d8c/experiments/support-commuting-V-restricted-characters.js) verifies the two-frequency Gauss formula, reflection invariance, and equality of the negative-base quadratic calibration with the actual phase. It does not replace the local Fourier or restricted high–low reasoning.