# Audit and same-stock refinements of the shifted modular cubic eighth moment

This independently verifies main
[035d11eb](https://github.com/Su-long-ai/math/blob/035d11eb56a546c1a9d24f555f061ef32e6c22b5/checkpoints/original-modular-cubic-eighth-shifted-interval.md).
It concerns the genuinely weighted modular cubic palette, not the
unrestricted scalar eighth moment. The general exponent of the
full-rank box is not improved without additional information about
the actual input or moment defects.

## Verification of the low-rank cases

Translate the cyclic interval into ordinary parameters \(1,\ldots,J\).
This perturbs only lower coefficients and a constant, and is injective
on the physical interval, including the wrapping case \(J=q\).
After expanding the modular eighth, complex root weights can be
majorized by their absolute values on those same congruent records.

The full integer congruence lattice has index \(q\), since the cubic
coefficient \(a_3\) is a unit. In rank three the normalized covolume is
\(q/J^6\); all three successive minima are bounded if three independent
lattice points lie in the normalized box. Thus the stated
\(O(J^6/q)\) estimate legitimately absorbs its boundary terms.
The full three-moment Hausdorff–Young estimate on \(|F|^8\) uses
\(3/2\) on the circle side and \(3\) on the coefficient side, so this
gives \(J^4/q^{2/3}\) at the original \(\ell^2\) weight scale.

For a genuine rank-two plane with primitive normal \(b=(b_1,b_2,0)\),
each integer point has \((D_1,D_2)=(b_2,-b_1)h\) for integral \(h\).
The remaining congruence is
\[
 (a_1b_2-a_2b_1)h+a_3D_3\equiv0\pmod q
\]
and its rank-two lattice has precisely index \(q\), regardless of
the first coefficient. The inherited map from original vectors to
\((h,D_3)\) is injective and takes the two independent directions
to two independent directions. With \(H_h=\min(J/|b_2|,J^2/|b_1|)\)
omitting zero denominators, the actual rank-two box therefore has at
most \(O(H_hJ^3/q)\le O(J^5/q)\) points. If this reciprocal volume
were too small to accommodate two independent directions, the rank
hypothesis would fail rather than requiring a spurious boundary term.

For a nonvertical rank-two plane, its normal has nonzero cubic
coefficient. The same-gap difference factorization in the main note is
exact. Its nonzero score \(s\) has divisor-many representations
uniformly in the chosen normal, since the coefficients obtained by
a cross product have height \(J^{O(1)}\). The zero-score norm is bounded
by the completely uncut scalar fourth moment, including the genuine
zero chord differences. Positive domination then yields the claimed
scalar eighth bound on each true subset and with any complex weights:
normalize \(\|z\|_2=1\), discard the tiny tail \(|z_t|\le J^{-2}\)
via its \(\ell^1\) norm, and apply Minkowski over \(O(\log J)\) dyadic
amplitude ranges. The squared \(\ell^2\) norms of those ranges add
exactly to the original norm; the logarithm is a subpower loss.

At rank one, an actual nonvertical direction \(v\) has a bounded-height
cubic normal \((-v_3,0,v_1)\) if \(v_1\ne0\), and
\((0,-v_3,v_2)\) otherwise. The only remaining line is purely vertical;
then the two exact original readings \(D_1=D_2=0\) give the usual
weighted parabola sixth estimate and a final \(\|z\|_1^2\le
|{\rm supp}\,z|\|z\|_2^2\) factor. Rank zero is immediate by the
full moment-curve estimate.

## Adaptive lattice determinant on the same defect stock

Let \(E={\rm supp}\,z\) on the physical parameter interval, \(n_0=|E|\),
\(\gamma(t)=(t,t^2,t^3)\), and
\[
\Gamma=\operatorname{span}_{\mathbb Z}\{\gamma(t)-\gamma(t_0):t\in E\},
\qquad \Delta=[\mathbb Z^3:\Gamma].
\]
For \(n_0\ge4\) its index is the gcd of the actual four-point raw
Vandermonde products; for fewer roots all constants are harmless.
Every balanced eight-defect lies in \(\Gamma\), not just in
\(\mathbb Z^3\). Let \(\sigma=\gcd\{P(t)-P(t_0):t\in E\}\) as integers.
The exact ambient joint lattice is
\[
\Lambda_E=\Gamma\cap\{D:a\cdot D=0\bmod q\},\qquad
[\mathbb Z^3:\Lambda_E]=\Delta q/\gcd(q,\sigma).
\]
Indeed \(a\cdot\Gamma\bmod q\) has image of order
\(q/\gcd(q,\sigma)\). The formula is independent of the chosen
integer coefficient lifts, including the exceptional possibility
\(\sigma=0\) with \(\gcd(q,0)=q\). It never worsens the original
index \(q\), since \(\Lambda_E\) is a subgroup of that original lattice.

Run all rank tests on the **actual congruent nonzero-weight support**:
a low-rank case needs no assertion about empty lattice points, and
full rank lets one use
\({\cal C}=4\operatorname{conv}(\gamma(E)-\gamma(E))\), which contains
all real eight-defects. At full rank its true lattice support size
\(K\) is bounded by
\[
K\ll \frac{\operatorname{vol}({\cal C})\gcd(q,\sigma)}{q\Delta}
 \ll \frac{J^6\gcd(q,\sigma)}{q\Delta}.
\]
Minkowski's second theorem for the symmetric body is legitimate
because its third successive minimum is at most one.
One can also replace \(K\) by an independently known actual
support bound, e.g.
\[
  K\ll
 \big|\{(D_1,D_2)\hbox{ in the actual congruent stock}\}\big|
             (1+J^3/q)
\]
because \(a_3\) is a unit. In every case the same weighted count
costs \(L\,K^{2/3}\|z\|_2^8\). The improvement from the inherited
raw lattice is the factor \((\gcd(q,\sigma)/\Delta)^{2/3}\);
it can occur for a primitive raw alphabet spread across several
prime-adic residue classes, not only one raw progression.

For actual vertical rank two, set
\(\Gamma_0=\Gamma\cap\ker b\),
\(\sigma_b=\gcd(b\cdot\Gamma)\) and
\(\sigma_{a|0}=\gcd(a\cdot\Gamma_0)\).
The index of \(\Gamma_0\) in the primal integer \(b\)-plane
is \(\Delta/\sigma_b\), by splitting off a true vector with
\(b\cdot v=\sigma_b\). The modular index multiplies this by
\(q/\gcd(q,\sigma_{a|0})\). Consequently the corresponding two
dimensional point budget is
\(O(H_hJ^3\sigma_b\gcd(q,\sigma_{a|0})/(q\Delta))\).
This uses the same integer \((h,D_3)\) coordinates as above.
Nonvertical low ranks pay \(L|E-E|\|z\|_2^8\) from the raw-gap
proof, using the actual gap support in Cauchy, rather than \(LJ\).
The purely vertical rank-one cost is \(Ln_0\|z\|_2^8\).

A complementary bound at prime \(q\) is
\(3n_0^3\|z\|_2^8\): the modular cubic has at most three raw
roots in each score fibre, so apply \(L^\infty{}^6 L^2{}^2\).
For arbitrary \(q\) the same argument inserts the actual maximal
score fibre in place of three. The elementary third divided
differences bound that fibre by
\(3^{\omega(q)}(1+J/\prod_{p^e\|q}p^{\lceil e/3\rceil})\):
four different classes mod \(p^{\lceil e/3\rceil}\) would violate
the unit leading coefficient in the divided-difference formula.
This is useful with real sparse palettes, but sparsity by itself
does not shrink the curvature body or uniformly replace the
\(q^{-2/3}\) scale. The regression below exercises actual sparse
vertical rank one and two with complex weights, among other cases.

[Exact finite regression](../experiments/check_modular_cubic_eighth_shifted_interval_true.js).

## Balanced weights: a real modular shift amplifier

Let \(q=p>3\) be prime and let
\(\rho=J\|z\|_\infty^2/\|z\|_2^2\) for a nonzero weight vector.
In rank three, or in the vertical rank-two counting case, let \(K\)
be any bound for the number of true allowed eight-defect vectors;
the original proof gives \(O(J^6/p)\). An allowed defect \(v\) is
**permanent** if \(v=0\bmod p\); all other ones are called transient.
Translate all eight actual physical integers by each
\(h=1,\ldots,J\), with no cyclic wrap on the receiving alphabet.
The same exact moment change
\[
T_hv=(v_1,v_2+2hv_1,v_3+3hv_2+3h^2v_1)
\]
holds. For a fixed exact receiver \(w\not\equiv0\pmod p\), the
condition \(a\cdot T_{-h}w=0\bmod p\) is a **nonzero** polynomial
of degree at most two in \(h\bmod p\). To see nonzeroness, its
quadratic, linear and constant coefficients would otherwise
successively give \(w_1=w_2=w_3=0\bmod p\), since \(3a_3\) is
a unit. As \(J\le p\), there are at most two actual shift choices,
and hence at most two physical senders per receiver tuple.

On \(E+[1,J]\), use the positive receiver weight
\(w_x=\max_{h=1,\ldots,J}|z_{x-h}|\), with absent weights zero.
Then \(\sum_x w_x^2\le2\rho\|z\|_2^2\). For any actual transient
tuple its weight is majorized after each shift by the receiver
weight product. The true receiving menu has size at most \(KJ\).
The full-moment \(\ell^3\) bound applied to this receiving stock
and division by the \(J\) shifts gives
\[
\mathcal T_{8,\mathrm{trans}}
 \ll L\,\rho^4 J^{-1/3}K^{2/3}\|z\|_2^8 .
\]
For permanent defects, simply apply that same original three-moment
estimate to the actual vectors divisible by \(p\) componentwise.
Their number is \(O(\prod_{i=1}^3(1+J^i/p))\).
In the nonvertical rank cases retain the independent scalar \(LJ\)
bound, with no amplification needed.

For the genuine AP gluing, expand the exact octets by their eight
raw residue labels before estimating any Fourier integral.
An admissible word is guaranteed by the raw cubic-score congruence.
Each word's physical count is bounded by the product of the eight
actual scalar leaf \(L^8\) norms by Hölder. Using the uniform leaf
bound \(T_r\le L G n_r^4\) therefore produces exactly the one
fixed positive modular weight vector \(z_r=\sqrt{n_r}\), and the
upper \(L G\,\mathcal T_{8,\mathrm{mod}}(z)\).
At \(p\asymp n^{1-\eta}\), \(H\asymp n^{1+\eta}\), this gives
\(L n^5\) whenever
\[
 J\lesssim n^{\min(2/3-3\eta,\ 4/11-\eta)},\qquad
 0\le\eta\le 2/9,\qquad J\max_r n_r/n\le L.
\]
Here \(G\le L n^{1/3+3\eta}\). The permanent term has only the
possibly growing \(D_3\) coordinate in this range:
\(J^2\ll p\) and its exponent is at most
\((2/3)\max(0,1/11-2\eta)\), below the available exponent.
At the critical balanced endpoint \(p\asymp H\asymp n\)
this reaches arbitrary translated windows \(J\le n^{4/11}\).
Balance is relative to the whole containing window; equal sizes
only on a much smaller set of used residues are not sufficient
for the displayed \(\rho\) bound. Exceptional leaf residues
still need their separate leaf certificate.
