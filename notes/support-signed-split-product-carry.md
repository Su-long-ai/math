# A01: exact split-product and independent second-label carry cut

This is for the genuine signed four-state operator of [the alternate-occupancy note](support-signed-four-state-alternate-occupancy.md). It preserves the old first-prime \(1/(n^2N_g)\) weights. It distinguishes a paid exact-lift / independent second-label dispersion statement from the still open one-prime projection.

The roots are distinct actual integers modulo the good first prime \(p\). Their heights and the coefficient heights are polynomial in \(M\). Use the first-prime states and exact integer \(\Phi\) as defined in A01; an atom on one retained true state \(e\) has absolute coefficient bounded by the original \(1/(n^2N_g)\). Let \(\tau=C(e)-C(e')\bmod p\) and
\[
 k=\big(\Phi(U_e)-\Phi(U_{e'})\big)\big(\Phi(V_e)-\Phi(V_{e'})\big)\in\mathbb Z.
\]
Keep \(p\nmid k\), so \(k\ne0\). Form the true signed physical autocorrelation before collecting exact \(k\). No operation here replaces the true \(\Phi\) by residues before evaluating the stated integer label.

## Exact label and its rare-lift inverse

Fix one external state \(e\), first coordinate \(\tau\), and exact integer \(k\ne0\). The ordered exact potential differences are an integer divisor pair of \(k\), giving \(O_\epsilon(M^\epsilon)\) choices. Each such choice fixes \(C(e'),\Phi(U_{e'}),\Phi(V_{e'})\) modulo \(p\), hence at most 36 actual target states. On a dyadic target block \(N_g\asymp G\), the coefficient sum in this fibre is \(\ll M^\epsilon/(n^2G)\), multiplied by the external absolute mass. The total variation of the original pair input is at most one. Hence the squared exact-output norm is \(\ll M^\epsilon/(n^2G)\), without any within-\(C\) state density requirement. Taking \(G=1\) covers the whole original input. The statement also holds with two different original signed subinputs.

Reducing \(k\) modulo \(p\) gives the original raw \(N_{\tau,c}\) exactly, but may sum many true integer carry labels. Every raw bin of mass at least \(n^{-2+\epsilon}\) must have \(\gg G n^\epsilon/M^{\epsilon'}\) different actual integer labels when the target is in the \(G\) block and the coefficient bound is run with arbitrary sufficiently small \(\epsilon'>0\). If the squared centered one-prime norm has a fixed-power excess, the prior \(O(p^{-1})\) axis bound transfers it to a raw bin by the absolute \(\ell^1\) bound. This exact carry fan is not the same as the independent [old-\(g\) rooted fan](support-signed-four-state-bounded-original-row-fibre.md); the two fan sizes cannot simply be multiplied.

## A second independent split-product label is sufficient, at scale only \(q\asymp n\)

Let \(q\) run over integers in \([Q,2Q]\) coprime to \(p\), with \(1\ll Q\lesssim p\), and refine the original output by \(k\bmod q\), preserving both \(\tau\bmod p\) and \(k\bmod p\). Denote its squared signed norm by \(E_{p,q}\). Let \(w_{\tau,k}\) be the output of the same exact pair construction with absolute original coefficients, and \(E_p^+\) its raw one-prime squared norm. By domination before squaring,
\[
 \frac1{\#\{q\}}\sum_q E_{p,q}
 \le \sum_{\tau,k}w_{\tau,k}^2 +
 \frac{O_\epsilon(M^\epsilon)}Q
       \sum_{\tau,c}\Big(\sum_{k\equiv c\bmod p}w_{\tau,k}\Big)^2 .
\]
Indeed, an off-diagonal exact pair \(k\ne k'\) under the same native \((\tau,c)\) can collide at \(q\) only if \(q\mid k-k'\), and the product height is polynomial in \(M\). At fixed external state and native \((\tau,c\ne0)\), choose the alternate \(U_{e'}\) in at most \(d_{C(e')}\le3n\) ways, and then \(V_{e'}\) in at most 6 ways by the prescribed other potential. Thus the full raw one-prime positive output has pointwise bound \(O(n^{-1})\) and total mass at most one, making \(E_p^+\ll n^{-1}\). For a target \(G\) block this improves to \(O(1/(nG))\). Consequently a second label with \(Q\asymp n\) always gives \(\ll M^\epsilon n^{-2}\) squared norm in this average, for arbitrary original true data and bounded signs. Markov delivers a positive proportion of such \(q\) at a constant factor, or all but \(M^{-\epsilon}\) with subpower adjustment. One may equally average over primes \(q\asymp Q\) at logarithmic cost. An existing better raw upper for a block permits smaller \(Q\) by the same formula.

The physical dual-axis projection at the first \(p\) keeps this estimate. Lift the correlation's two potential coordinates modulo \(pq\) by CRT, and project its \(p\)-potential coordinate axes, holding the \(q\)-coordinates fixed. The correction in each output \((\tau,c_p,c_q)\) is independent of \(c_p\ne0\) and is \(\ll B_{\tau,c_q}/p\), where \(B_{\tau,c_q}\) is the absolute mass of original pair records at this \(\tau\) and \(q\)-product. The same one- and two-axis averaging argument as in the native note proves this, since the \(q\)-product remains fixed during all \(p\)-averages. The total squared correction is \(O(p^{-1})\), as \(\sum_{\tau,c_q}B_{\tau,c_q}\le1\).

**Boundary.** The above neither proves the original one-prime norm nor authorizes inserting an extra arbitrary label into the main proof: if recovering or summing over a freely assigned \(q\)-label costs \(q\), that may lose the gain. This is useful if another genuine stage already predicts this split product mod an independently available \(q\) (up to subpower choices), or if the existing splice naturally admits that second label without changing record weights. In particular \(q\mid k-k'\) has not been asserted to follow from the native second-prime/lift congruences.

[Actual signed exact-to-reduced carry regression](../experiments/check_support_signed_split_product_carry.js) computes the exact and modular energies as integer numerators with a common old-row-weight denominator, using genuine nonzero exact-lift data and real root sets for both pure and nonpure cubics. It verifies the signed equality of the modular output with the sum of the original exact labels, including substantial carry multiplicity.
