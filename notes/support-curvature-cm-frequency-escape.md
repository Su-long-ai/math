# Nonprincipal additive–quadratic energy of the literal fixed-CM curvature point

**Unrestricted scalar \(E_8\) OPEN.** This is an exact same-bin signed supply, including the price of raw holes in the averaged projection. Its size is compatible with the *complete native baseline*. It is not a phase-independent upper for the unmasked old rational \(H,V\), nor a new prime-name price. It uses the [fixed-CM unary curvature numerator](support-unary-curvature-fixed-cm.md): for both real shores the exact level \(s\ne0\) is common, \(X=N/s\) is the true rational abscissa on \(Y^2=X^3-X\), and giving \(s,N\) reads the whole physical shore up to \(L=M^{o(1)}\).

## 1. Literal twist sign: deterministic spectral escape for any physical weights

Over \(\mathbb F_r\), \(r>3\), let \(a_x\ge0\) be the true mass of rows having the given native \(X=x\), with branch \(x=0,\pm1\) omitted. Define \(\rho(x)=\chi_2(x^3-x)\) and
\[
                    M(\xi)=\sum_x a_x\rho(x)e_r(\xi x).
\]
Then \(\sum_\xi |M(\xi)|^2=r\sum a_x^2\), with the original row amplitudes (not \(1/\#\) of a conditional geometry). The sign sets have cardinality \(r/2+O(\sqrt r)\); alternatively their sizes are exactly equal at \(r\equiv3\bmod4\) by oddness. Consequently \(|M(0)|^2\le(r/2+O(\sqrt r))\sum a_x^2\): use the larger of the two signed masses and Cauchy. In particular the nonzero Haar partial sum already has a fixed fraction of the full Parseval energy.

The same holds outside an arbitrary palette of at most \(c(\log r)^2\) frequencies with an absolute \(c>0\) sufficiently small. Symmetrize the palette under \(\xi\mapsto-\xi\), call its size \(J\), and normalize finite \(L^2\) by the probability measure on \(\mathbb F_r\). The normalized projection of the real function \(F=a\rho\) onto that frequency subspace is a real \(\varphi\) of \(L^2\)-norm one (a zero projection needs no proof). By nonnegativity of \(a\),
\[
 \|\operatorname{Proj}F\|_2^2
 \le \|a\|_2^2\,\mathbb E[\varphi^2 1_{\rho\varphi>0}]
 \le \tfrac12\|a\|_2^2(1+|\mathbb E[\rho\,\varphi|\varphi|]|).
\]
Here \(\|\varphi\|_\infty\le\sqrt J\) and the Fourier \(\ell^1\)-norm of \(\varphi/\sqrt J\) is at most one. Truncate the Chebyshev expansion of \(t|t|\) on \([-1,1]\) at \(k\asymp C\sqrt J\). The coefficients are \(O((1+j)^{-3})\): \(\cos\theta|\cos\theta|\) is \(C^1\), with piecewise smooth second derivative and bounded distributional third derivative as a measure. The uniform truncation error after scaling back is \(O(J/k^2)\). By the Chebyshev recurrence the Fourier \(\ell^1\)-norm of the scaled polynomial on \(\varphi/\sqrt J\) is at most \(J\exp(O(k))\). The complete hybrid bound \(\|\widehat\rho\|_\infty\ll r^{-1/2}\) follows from the [complete curve estimate in Mak–Zaharescu, (3.1)](https://arxiv.org/pdf/1309.1726#page=7) with \(g(x)=x^3-x\), which is geometrically nonsquare, and a linear additive input; it includes the ordinary multiplicative bound for the zero frequency. Thus the discrepancy in the display is \(O(J/k^2+J\exp(O(k))/\sqrt r)\), at most \(1/5\) by choosing constants in that order. This proof holds for arbitrary weights, even if the spectrum palette is selected from the whole original row distribution before the eventual frequency.

A weaker escape bound \(c/J\) holds up to \(J\le c\sqrt r\) without calibration. Indeed \(\mathbb E|\varphi|\ge1/\sqrt J\) and \(|\mathbb E\rho\varphi|\ll\sqrt{J/r}\). If \(\epsilon=\mathbb E[\varphi^2 1_{\rho\varphi\le0}]\), then \(\mathbb E\rho\varphi\ge1/\sqrt J-2\sqrt\epsilon\). Thus \(\epsilon\ge1/(16J)\) for sufficiently small \(c\), which bounds the energy fraction escaping the palette.

## 2. One globally calibrated scale: constant escape from power palettes

This is a **different** literal unit phase, with a single rational scale \(X/\tau\) on the *same* fixed curve \(Y^2=X^3-X\), not a claim of constant power-palette escape for \(\tau=1\). For a nonzero scale \(\tau\), let \(P_\tau\) be the actual point at abscissa \(X/\tau\). At unit primes its quadratic sign equals \(\chi_2(\tau)\chi_2(X(X^2-\tau^2))\); the \(\chi_2(\tau)\) factor cancels on two shores. In particular scaling by a unit preserves the old true horizontal reduction \(T_2\).

For fixed unscaled weights \(a_x\ge0\) supported on \(x\ne0\), average \(\tau\) uniformly modulo \(r\) using \(K_\tau(x)=\chi_2(x(x^2-\tau^2))\). With \(A_2=\sum a_x^2\), \(B=\sum a_x\), for every \(\xi\)
\[
 \mathbb E_\tau\left|\sum_x a_xK_\tau(x)e_r(\xi x)\right|^2
                       \ll A_2+r^{-1/2}B^2.
\]
The two cases \(y=\pm x\) cost \(2A_2\). All other complete \(\tau\)-correlations are \(O(r^{-1/2})\) by the [Weil bound](https://www.pnas.org/doi/10.1073/pnas.34.5.204) for the degree-four polynomial \((\tau^2-x^2)(\tau^2-y^2)\) with four distinct roots; it is not a square. Meanwhile the expected full Parseval energy is \((r-2)A_2\). Since \(B^2\le rA_2\), an arbitrary menu of at most \(c\sqrt r\) frequencies (fixed before \(\tau\) is sampled) captures at most \(1/4\) of that energy for small enough \(c\). It may depend on the entire true bin and the prime \(r\).

The actual extra unary screens can be inserted without losing that conclusion. For fixed \(r,x\ne0\), among the scales \(\tau\bmod r\), at most \(O(1+H^3)\) are zero, branch, or give an actual \(P_\tau\) of order at most \(H\) in reduction: \(x/\tau\) runs over the nonzero residues, and \([m]\) on the fixed elliptic curve has degree \(m^2\) for all \(m\), so the union of the bad abscissae over \(m\le H\) has \(O(H^3)\) elements. Choose \(H=n^\eta\) with \(3\eta<\beta\) where \(r\asymp n^\beta\). One may additionally bar \(\tau\) divisible by the **row's own** old horizontal prime; its probability is \(O(1/h_i)\). If one also removes actual global torsion at \(X/\tau\), the finitely many possible rational abscissae exclude only \(O(1)\) exact \(\tau\)'s per row (see the fixed-CM receiver). Draw a single integer \(\tau\) in a polynomially long box to make these finite residue averages uniform to a negligible error, uniformly over the polynomially many bins and names. Writing \(\delta a_x(\tau)\) for removed mass gives
\[
 \mathbb E_\tau\sum_x \delta a_x(\tau)^2
 \le \mathbb E_\tau\sum_x a_x\delta a_x(\tau)
 \ll\left((1+H^3)/r+1/\min h_i\right)A_2+o(A_2).
\]
Parseval and the \(L^2_{\tau,\xi}\) triangle inequality show that deleting these unary rows perturbs the entire outside-menu squared energy by \(o(rA_2)\). In particular this handles highly nonuniform actual residue weights and needs no independence between the colour \(x\) and the old canonical prime. The cutoff is early with respect to pairing and frequency, though it depends on the selected scale.

## 3. True total mass and signed-hole normalization, including a superlinear variant

Use the original independent eligible bank-and-co-bin construction of the fixed-CM note. There are two separate options:

* **All four original curvature marks retained:** after the two canonical opposing names, bin at \(p,q\) exactly as in the original four-side theorem, and use an additional disjoint bank \(r\asymp n^\beta\) with \(\gamma_2+\xi_0+\beta<\delta\), writing \(q\asymp n^{\xi_0}\).
* **Fresh CM bank itself superlinear:** replace the original superlinear crossing colour at \(p\) by the CM colour at \(r\asymp n^{1+\beta_0}\), and use only the other original closing colour at \(q\asymp n^{\xi_0}\). Require \(\beta_0+\xi_0<\delta\), and in §2 choose \(3\eta<1+\beta_0\). This preserves the two opposing original canonical marks and the weak closing divisibility, **not** the old superlinear crossing \(p\).

In either option at each fixed old eligible group, before applying any \(r\)-colour, take the true \(a_x\) at \(X\bmod r\). Pre-exclude \(r\mid sN\) by genuine bounded divisor losses per row, so there is no \(x=0\) mass. The literal unscaled version may also pre-exclude its branch and low-order inputs by the existing fixed-CM screens. Apply §§1–2 to each old eligible group, always take palettes containing \(0\), and average over \(\xi\bmod r\) using the factor **\(1/r\)**, not an average conditional on completed edges hitting a frequency. The resulting weighted sum is at least a fixed multiple of \(\sum A_2\) in the constant-escape cases, and at least \(\sum A_2/(16J)\) in the weak literal power-palette case. Since \(A_2\ge B^2/r\), actual Cauchy in the earlier \(p,q\) (or just \(q\)) bins and bank sizes refund their factors up to logarithms. The full original lower is \(T/L\) before the weak \(1/J\) loss. No \(r\)-co-bin pair indicator has been multiplied into the signed test: the test is the actual two-unary Legendre sign product times \(e_r(\xi(X_E-X_F))\) on the old product. A single global positive integer \(\xi\) in a sufficiently long polynomial-length box may realize the complete averages simultaneously up to negligible error; its contribution in any bin is used only when its residue lies outside that bin's previously chosen palette. As usual the scale may be chosen first from the joint average and then the frequency.

There is a useful caveat and correction for the signed holes. The exact diagonal \(N_E=N_F\), the exact old measured crossing equalities and (if present) the failed \(p\)-pole cost \(Ln^4\) per possible prime-name tuple by the same real receivers as in the fixed-CM note. Even multiplying by the entire bank product costs \(o(T/L)\) under the displayed strict margins; diminish the margins by the weak \(J\)-loss exponent if using §1's weak version. After these exclusions, any other global hole of raw size \(O(Ln^5)\) with genuine old \(p,q\) (or just \(q\)) attachments can be discarded **at the averaged frequency stage**, even if \(r\) is superlinear. Indeed for \(D=N_E-N_F\ne0\), with \(r\nmid s\),
\[
 \frac1r\sum_{\xi\notin\Lambda}e_r(\xi D/s)
       =1_{r\mid D}-\frac1r\sum_{\xi\in\Lambda}e_r(\xi D/s).
\]
The first term permits only \(O(1)\) actual \(r\)'s per record; the second costs \(J/r\) per \(r\). Summing the bank the total hole cost is \(O(Ln^5(1+J))\), not \(O(Ln^5 r)\). Choose the palette power \(J\) with strict slack below \(n^\delta\) (below \(n^{\delta/2}\) for the weak version). All masks in this argument precede the frequency, which is then chosen after the averaged subtraction. At a fixed \(\xi\) there is no right to attach the measuring \(r\) to \(D\) on every signed term. At the positive \(r\)-co-bin \(\sum a_x^2\), in contrast, all surviving \(r\)'s really divide \(D\). The same surviving scale also gives a positive true co-bin bound, by the full Parseval upper on outside-menu energy and the same hole comparison (or without signed terms by positivity). Thus one may keep the actual high-order common point of the fixed-CM note and the signed lower as consequences on the same old inventory of bins. They are **not** the same subset of pairs term-by-term after Fourier expansion.

Finally, even if \(a_x=B/r\) on the complete native \(x\)-domain up to its bounded branch holes, Parseval is already of order \(B^2\) and an outside-menu average is of order \(B^2/r\). The signed lower here is above the principal / short-palette modes, not above that correct complete-law baseline. No unrestricted count or name bound follows from this scaling or palette escape alone.

[Regression](../experiments/check_support_curvature_cm_frequency_escape.js) checks the exact transform and calibration identities, general nonnegative weights and complete-uniform sharpness, and the averaged hole projector. It is not a simulation of a supercritical true physical source.
