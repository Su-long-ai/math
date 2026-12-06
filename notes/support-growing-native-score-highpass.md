# The actual growing-native lower survives removal of local score-Fourier modes

This strengthens [the private primitive calibration at \(D>n\)](support-growing-native-primitive-calibration.md). Its two crossing-score factors have a genuine same-stock Gauss baseline: a primitive shift of a quadratic Paley kernel has a nonzero constant Fourier coefficient. Subtract that coefficient from **each leg at every factor of \(D\)**, or remove any prescribed small set of Fourier modes on both legs, and the old true lower still survives. Thus neither pretending that primitive gauges remove the baseline nor comparing with an unweighted null model is necessary. The matching upper and unrestricted \(E_8\) remain OPEN.

## 1. Precisely what is subtracted

Use the actual setup, orientation, original weights and \(D\mid t\ne0,\ R\mid D\) in the preceding note. At each squarefree factor \(q\mid D\) put
\[
 a=f(u_E)-f(y_F),\qquad b=f(u_F)-f(y_E),\qquad
 a-b=S_E-S_F.
\]
Both are units by the genuine score masks. Write \(C_q=C_0(D/q)^{-1}\bmod q\) for the effective local component of the old additive coefficient. The exact rational compound identity on the private live stock gives
\[
 \mathcal X_D e_D(C_0(S_E-S_F))
          =\prod_{q\mid D} K^q_{C_q}(a)
                          \overline{K^q_{C_q}(b)},\qquad
 K^q_c(z)=\chi_q(z)e_q(cz),
 \tag{1}
\]
where \(\chi_q(0)=0\). Indeed the two crossing score factors of the rational compound are \(b,-a\), and the old normalization includes \((-1)^k\). This is not an identity for a single unreversed rational word.

For each actual \(D,t,q\) allow a prescribed list \(\mathcal B_q\subseteq\mathbb F_q\) of score-displacement Fourier frequencies, fixed before the coefficients \((A_0,B_0,C_0,\lambda)\) and independent of the sampled pair. Let \(\Pi_q\) denote the orthogonal projection onto its complement:
\[
 (\Pi_q K)(z)=K(z)-\sum_{\xi\in\mathcal B_q}\widehat K(\xi)e_q(\xi z),
 \qquad \widehat K(\xi)=q^{-1}\sum_z K(z)e_q(-\xi z).
\]
Replace the right side of (1) by the product of \(\Pi_q K^q_{C_q}(a)\overline{\Pi_q K^q_{C_q}(b)}\), leaving the true \(H\) and its \(R\)-phase and gauges entirely unchanged. This is the precisely specified **centered compound operator**. For \(\mathcal B_q=\{0\}\), its subtracted constant at \(c\ne0\) is the Gauss coefficient \(\alpha_c\), with \(|\alpha_c|^2=1/q\). The expansion subtracts all terms with at least one of the two local legs principal, not just the one global \(1/D\) constant. This is an algebraic subtraction from the actual (1) on the actual masked, exact-private stock, not a second sampling model. The replacement is not silently identified with the original unsubtracted operator.

## 2. Exact local covariance and the same-stock lower

With all \(c\bmod q\) uniform the covariance matrix \(E_c K_cK_c^*\) is \(I-e_0e_0^*\) in the standard counting-coordinate basis. It follows that the precise average over **only** \(c\ne0\) is
\[
 E_{c\ne0}(\Pi_q K_c)(a)\overline{(\Pi_q K_c)(b)}
   =\frac q{q-1}
       \big(\Pi_q(a,b)-\Pi_q(a,0)\overline{\Pi_q(b,0)}\big)
       -\frac{(\Pi_q K_0)(a)\overline{(\Pi_q K_0)(b)}}{q-1}.
 \tag{2}
\]
Here \(a,b\) are units. If \(m_q=|\mathcal B_q|\), then
\(\Pi_q(a,b)=1_{a=b}-q^{-1}\sum_{\xi\in\mathcal B_q}e_q(\xi(a-b))\),
\(|\Pi_q(a,0)|\le m_q/q\), and \(\sup_{a,c}|\Pi_q K_c(a)|\le1+m_q/\sqrt q\) by the elementary Gauss transform (at \(\xi=c\) the coefficient is zero). Thus for \(m_q\le q^\epsilon\), \(0\le\epsilon<1/2\), the real positive \(a=b\) diagonal is \(1-O((m_q+1)/q)\), and the off-diagonal absolute value is \(O((m_q+1)/q)\). For \(\mathcal B_q=\{0\}\), (2) explicitly reads
\[
 \chi_q(ab)\tau_q(a-b)-2/(q-1)+1/q ;
\]
each actual mixed cross term equals \(1/(q-1)\), not \(1/q\). This confirms the same-stock comparison at the primitive average. The diagonal is \(1-O(1/q)\) after this exact subtraction.

For \(\mathcal B_q=\{0\}\), leave the positive source and all screen widths unchanged. More generally take fixed small \(\epsilon>0\) and shorten only the **score** intervals to
\(W'_q=\lfloor q^{1-\epsilon}/(100k^2)\rfloor\), leaving the raw intervals of width \(q/(100k^2)\). A true chord passes the raw and score affines, conditional on its good \(D\), with probability at least \(D^{-2\epsilon}n^{-o(1)}\). This gives actual native mass \(W_0\ge T n^{-8\epsilon(1+\gamma)-o(1)}\) by the same fourth-power Jensen/projection calculation, not a rescaled substitute law. One may in fact use **unweighted actual head and tail vertex masks**: the expected chord coefficient is at least the displayed common marginal times the original coefficient, which suffices by Jensen and coefficientwise monotonicity of the fourth moment of a nonnegative-coefficient chord polynomial. Thus no unequal chord thinning is needed here. For \(\epsilon=0\) and the single deleted mode this is literally the previous stock if desired.

The actual \(q\)-support of \(S\) now has \(O(q^{1-\epsilon}/k^2)\) points. At a change in \(S\bmod q\), the absolute kernel in (2) is \(O(q^{\epsilon-1})\), so its off-diagonal absolute row sum on this **same physical support** is \(O(k^{-2})\). For an unchanged \(S\bmod q\) the factor is exactly the value of (2) on \(a=b\). It may vary with this common \(a\) for a general list, but is uniformly positive \(1-O(q^{\epsilon-1})\); this is sufficient on the true diagonal. Multiplying across all \(q\), and including the old primitive \(h\) kernels on \(R\), gives an off-diagonal absolute row sum \(O(k^{-1})\) and a diagonal factor \(1-o(1)\). This uses the two actual symmetric unary label distributions, *after* averaging \(B_0,\lambda\) to select the unique unit slope as before; their asymmetric shifted \(g\) labels are not identified. Formula (2) is applied even on the unbinned prior physical product; bounded phase residues outside the diagonal need not agree with their diagonal values.

There are at most \(D^{1-\epsilon}R n^{o(1)}\) joint \(S,h\) types at a group \(B_{D,t}\), so their squared mass sum is at least \(B_{D,t}^2 D^{-1+\epsilon}R^{-1}n^{-o(1)}\). All true original holes inside this diagonal still cost \(L B_{D,t}\) by the identical exact mate proof. In particular require
\[
 \delta-\gamma>8\epsilon(1+\gamma),\qquad
 \delta-\gamma-\eta-\rho>7\epsilon(1+\gamma),\qquad
 \delta>2\rho+7\epsilon(1+\gamma)
\]
with fixed positive slack. The first pays the unprojected zero \(t\) after narrowing, the second pays the true local physical holes at \(B_{D,t}\ge n^{1+\delta-8\epsilon(1+\gamma)-\eta}\), and the third retains an above-fifth-power conductor-normalized signed result. With \(\epsilon=0\) (and \(\mathcal B_q=\{0\}\)) the original allowed exponents are unchanged.

Freeze a single common coefficient quadruple by exactly the earlier primitive averaging. The centered kernel remains bounded uniformly on the whole product by
\(\prod_{q\mid D}(1+q^{\epsilon-1/2})^2=1+o(1)\), so the polynomial boxes and early whole-conductor unit test retain the same averaging error. The resulting real signed lower with external \(D\)-weight is
\[
       \gg T n^{-2\rho-7\epsilon(1+\gamma)-o(1)} .
 \tag{3}
\]
For pure angular (no \(R\)-phase) drop the \(2\rho\) cost. The same proof is valid for \(\epsilon=0\) and any fixed bounded-size deletion lists after increasing the absolute interval-width denominator. Neither (2) nor (3) needs a sign-selected part of a row, a fake endpoint, or an unrelated prime. In particular the complete score Fourier multiplier on **each** port is now exactly zero on the declared mode set as well as on its own Gauss zero \(\xi=C_q\).

## 3. Why a plain Parseval bound still cannot close (same actual stock)

This obstruction is for the pure angular version, \(R=1\), on the unweighted real vertex-mask regeneration above. At a fixed \(D,t\), put
\[
 M_t(A,B)=\#\{E:f(y_E)\equiv A,\ f(u_E)\equiv B\bmod D\}
\]
with its actual old weights; this is a matrix on the two negative-slot scores. For this identity temporarily extend the algebraic score kernel to the complete physical row product, then subtract actual literal holes if needed. No estimate below claims that globally subtracting those holes after weighting by \(D\) is automatically harmless.

Write \(K\) for the actual CRT product of the projected \(K_{C_q}^q\). With the standard sign convention for the unnormalized two-variable transform of \(M_t\), the complete pure angular expression is exactly
\[
 \sum_{\xi,\eta\in\Lambda}
   \widehat K(\xi)\overline{\widehat K(\eta)}
   \widehat M_t(\eta,\xi)
       \overline{\widehat M_t(\xi,\eta)},\qquad
 |\widehat K|=D^{-1/2}\ \text{on }\Lambda.
\]
The sign convention is \(\widehat M_t(i,j)=\sum_{A,B}M_t(A,B)e_D(iA+jB)\).
The allowed local frequencies are \(\xi\notin\mathcal B_q\cup\{C_q\}\), under the dual CRT identification. Their Gauss phases are not arbitrary amplitudes. Dropping them and bounding by the quadratic Cauchy--Parseval expression gives \(D^{-1}\) times the restricted Fourier energy of \(M_t\).

That restricted energy is at least \(1-O(1/k)\) of the **full actual** matrix energy, regardless of the early forbidden lists. Indeed each root score coordinate lies in a physical interval of size \(O(W'_q)\) after its affine score map, so on that subspace projection onto \(m_q+1\) forbidden local Fourier lines has energy fraction at most the trace \((m_q+1)O(W'_q)/q=O(k^{-2})\). This trace bound applies coordinate-by-coordinate to arbitrary actual matrix weights, with other residues untouched. Use a union over the two axes and all \(q\). Thus the quadratic Cauchy upper expression is up to relative \(1+O(1/k)\) the usual \(D\sum_{A,B}|M_t(A,B)|^2\) on these *same* physical masks. It cannot improve to a tiny operator upper by removing these Fourier modes. On \(0/1\) vertex screens \(\sum |M|^2\ge B_{D,t}\), and \(B_{D,t}\le L n^2\) by the exact nonzero binary score-sum divisor bound. Relative to the pure lower benchmark \(B^2D^{-1+\epsilon}\) before the external \(D\)-weight, this generic quadratic upper expression remains at least \(D^{2-\epsilon}/(L n^2)\) times larger, a power gap if \(\epsilon\) is small enough relative to \(\gamma\). This is *not* a lower bound for the actual signed norm or the actual signed sum; it exposes the failure of this specific Cauchy step. A meaningful upper must use the phase of the actual prime-product multipliers and the exact-level structure, rather than unrestricted Fourier energy.

[Finite regression](../experiments/check_support_growing_native_score_highpass.js) independently checks the exact local covariance on actual residue unit pairs, the old isolated private \(D=11\cdot23\) fixture and the \(D=7\cdot11\) off-bin fixture, and a direct high-pass covariance calculation across the two native factors. On the same small off-bin fixture, the six actual chords have exactly the stated three nonzero-(t) rows, and increasing the third row's relative weight within the allowed nonnegative range makes the primitive centered pure-angular mean negative. Thus the narrow-support off-diagonal comparison cannot simply be discarded. The unrestricted main proof remains open.
