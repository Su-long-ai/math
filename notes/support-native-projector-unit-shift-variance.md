# A true secant projector can be full-exponent positive but principal-only in its natural unit-shift synthesis

This complements [the one-large-label upper](support-one-large-label-complete-projector.md) and [the local angular diagnostic](support-native-projector-angular-lift.md). It is a same-weight obstruction **on the actual hard-roster source**, conditional only on those rosters being supplied as in the original proof. It does not use a completed finite-field or \(q\)-adic null model. It does not obstruct a different B09 nonlinear word, a special shift selected using additional information, or the scalar theorem itself.

Use the [original secant supply](original-true-moment-secant-projectors.md) at an exact nonzero \(t\): \(U\ge n^{1+\delta_0}\) genuine private four-root rows, \(U\le Ln^2\), \(M\le n^C\), and \(q\asymp P\asymp U n^{-\eta}\) for fixed \(0<\eta<\delta_0\). Here \(L=M^{o(1)}\). The known individually checked raw/score isolation and denominator-unit row masks may remain. A fixed row \(E\) is discarded at only \(o(P/\log P)\) primes, as in the source. We retain the actual comparable vertex atoms \(b_E\) and put \(B=\sum b_E\); in a genuine comparable dyad \(b_E\ll B/U\). No equalization of integer roots or replacement of coefficients occurs. For a kept row let
\[
 Z_E=(d_E,\rho_E),\quad \rho_E=Q_E/d_E,\qquad
 z_E=\pi_\lambda(Z_E)=\rho_E+\lambda d_E .
\]

## 1. An arithmetic additive-energy bound on the actual rational moment plane

A fixed exact \(d\ne0\) at this \(t\) has \(O(Ln)\) physical rows; this is also a vertical line case of the [all-curve cut](support-native-moment-signature-curve-cut.md). A fixed exact \((d,\rho)\) has \(O(L)\), and at a live \(q\) its residue class has \(\le 2n\) real lifts (same note). Recall \(\rho=A/B_0\) reduced, \(B_0\mid d\) and \(|d|/B_0\mid 2t\).

Consider the physical difference cloud \(V(E,F)=Z_E-Z_F\), with each ordered pair retained as its own atom. For a fixed exact \(V=(S,R)\) with \(S\ne0\), write \(B_R\) for the positive reduced denominator of \(R\). At a prime where the reduced denominators of the two \(\rho\)'s have unequal valuations, their maximum valuation survives in \(B_R\). If the valuations are equal and potentially cancel, that common valuation is at most \(v_\ell(\gcd(d_E,d_F))\le v_\ell(S)\). Hence both reduced denominators divide \(B_R|S|\), and both actual \(|d|\) divide \(2|t S| B_R\). This nonzero number has polynomial height. Choose \(d_E\) among its divisors; \(O(Ln)\) physical \(E\)'s remain; then \(F\)'s exact signature is determined by \(V\). Consequently the exact multiplicity of \(V\) is \(O(Ln)\) for \(S\ne0\). There are only \(O(LnU)\) pairs with \(S=0\) by the fixed-\(d\) cap, and their multiplicity per exact \(V\) is at most \(LU\), by choosing \(E\) and reading \(F\)'s exact signature. Summing multiplicity squares proves
\[
 \sum_{V\text{ exact}} m(V)^2 \ll L n U^2 .                       \tag{1}
\]
Here \(m(V)\) is the number of actual physical ordered pairs, not a count of abstract lattice points. This argument handles \(\rho=0\), either sign of \(d\), and negative values of \(t,S\).

## 2. All-prime additive energy on the same physical masks

For either cloud, the original row cloud \(Z\) or its ordered-pair-difference cloud \(V\), identify each atom with its actual physical inputs. Write \(r=1\) or \(2\) respectively, so the ambient number of atoms is \(N=U^r\). For both clouds the following hold:
- Any fixed-degree exact curve meets \(O_D(LnU^{r-1})\) physical atoms. For \(V\), fix \(E\) and apply the all-curve cut to the translated exact equation for \(Z_F\).
- Exact point load is \(O(LU^{r-1})\). At a live prime the point load is at most \(2nU^{r-1}\): for \(V\) first choose \(E\), then apply the original \(2n\) arithmetic native fibre bound to \(F\), with its actual admissible row mask.
- Every rational coordinate has height \(O((1+M)^3)\); denominators are \(q\)-units at a live atom. Distinct exact points can share both residues at only \(O_{C,\delta_0,\eta}(1)\) bank primes, by the nonzero numerator of at least one coordinate difference.

These are enough to run the [sampled determinant inverse](https://github.com/Su-long-ai/math/blob/f286b53de1a3d40d052122aa0c0cb3bf8e00a568/notes/support-moment-plane-basepoint.md#3-the-genuinely-marked-collision-graph-at-each-original-roster), now with \(N=U^r\) and a rational pair cloud. For clarity, suppose the graph of *distinct exact* coincident residue pairs has density \(\alpha\ge n^{-\gamma_0}\), after choosing one real prime per edge. Randomly sample \(m=\lceil C_1/\alpha^2\rceil\) actual atoms with replacement. Typical vertices on a set of size \(\gg\alpha N\) see \(\gg m\alpha\) sampled incident anchors at distinct actual primes: repeated-prime sample-pairs are negligible relative to the sample degree since
\[
  \frac{m(2nU^{r-1})}{N}=O\bigl(n/(\alpha^2U)\bigr)=o(1).
\]
This is valid even if the same exact point occurs more than once in the anchor sample. Take \(D=O(\sqrt m)\) and clear rational denominators in the \(m\) evaluation equations; a nonzero integer polynomial of degree \(D\) vanishes on the anchors with logarithmic coefficient height \(O(D\log M)\) by pigeonholing integer monomial combinations, using at least \(2m\) monomials. Each incident observed prime then divides its numerator at the target. The same \(O(D\log M)\) bound applies to every target evaluation numerator. Choose fixed \(C_1\) sufficiently large (prime exponent versus \(C\)); the \(\gg m\alpha\) distinct primes force exact vanishing.

The low-degree factors account for \(O(L D nU^{r-1})\) atoms. The high-degree real-irreducible factors account for \(O(LD^2 U^{r-1}n^\nu)\) for any fixed \(\nu>0\), by first choosing a fixed cutoff degree sufficiently large. Here one needs the **rational** estimate of [Binyamini–Cluckers–Novikov, arXiv:2302.04209v2, Theorem 1](https://arxiv.org/html/2302.04209v2#S1.SS1): for plane degree \(e\), each rational coordinate height bounded by \(H_0\), the uniform complexity is \(O(e^2 H_0^{2/e}(\log H_0)^{O(1)})\). The applicable height here is \(H_0=O(M^3)\); multiply by the exact atom load and use \(\sum e^2\le D^2\). The two terms are \(o(\alpha N)\) since \(\alpha^2U\gg n\) and \(\alpha^3 U\gg n^\nu\) by fixed powers for small \(\gamma_0>0\). This contradiction gives an all-bank power saving for the distinct-exact graph, with its prime multiplicities recovered by the bounded divisor attachment. **No extra pair-level mask or prediction is used.**

Write \(E_q(Z)\) for the original weighted two-coordinate native point-energy and \(E_q(V)\) for the two-coordinate native point-energy with the four original weights (one \(b\) per underlying row on each of the two difference atoms). The equal-exact-point parts get at most \(O(L P U)\) and \(O(L P n U^2)\) counts, respectively, the latter by (1), before multiplying by the dyadic weight ceilings. With \(P/U\ll n^{-\eta}\) this gives, for some uniform \(\gamma>0\),
\[
 \sum_q E_q(Z)\ll L B^2 n^{-\gamma},\qquad
 \sum_q E_q(V)\ll L B^4 n^{-\gamma}.                              \tag{2}
\]
All \(q\) terms refer to their actual, individually eligible subroster. The proof did not cover a bounded number of artificial competitors or enlarge the rooted row lists to a field surface.

## 3. Exact finite unit-shift synthesis and its mean square

Put \(B_q=\sum_{E\ {\rm live}\ q}b_E\) and let \(c_{q,\lambda}(u)\) be the original positive weight of ordered pairs with \(\pi_\lambda(V(E,F))=u\) modulo \(q\). Then \(c(0)\ge B_q^2/q\). For a fixed nonprincipal \(\chi_q\) put
\[
 S_{q,\chi}(a)=\sum_{u\in\mathbb F_q}c_{q,\lambda}(u)\chi_q(a+u),
 \qquad Y_{q,\chi}(a)=\overline{\chi_q(a)}\,S_{q,\chi}(a),
\]
with each character extended by zero. This is a full genuine shifted unit mode on the same vertex chart; no zero-projector-edge mask is substituted. The elementary exact formulas are
\[
 \mathbb E_{a\bmod q}Y_{q,\chi}(a)
 =\Delta_{q,\lambda}:=c_{q,\lambda}(0)-B_q^2/q,\qquad
 \mathbb E_{a\bmod q}|S_{q,\chi}(a)|^2
 =\sum_uc_{q,\lambda}(u)^2-B_q^4/q .
 \tag{3}
\]
For example, \(\sum_a\overline{\chi(a)}\chi(a+u)=q-1\) at \(u=0\), and \(-1\) otherwise by the bijective truncated ratio; this proves both statements, the second after shifting \(a\). The \(\Delta\)'s are nonnegative. Restricting \(a\) to nonzero residues instead multiplies the first formula by \(q/(q-1)\); it does not remove the baseline.

For any two distinct points in a finite two-coordinate cloud, at most one \(\lambda\) has equal projected values, and if their \(d\)-coordinates agree but \(\rho\)'s differ there is none. True coincident points contribute for every \(\lambda\). Apply this first to the original row cloud and then to the actual difference cloud with its pair weights:
\[
 \mathbb E_{\lambda\bmod q}\Delta_{q,\lambda}\le E_q(Z),\qquad
 \mathbb E_{\lambda\bmod q}\mathbb E_{a\bmod q}|S_{q,\chi}(a)|^2\le E_q(V).
 \tag{4}
\]
Thus by (2) there is a single \(\lambda\) of polynomial height, also beyond the root-separation threshold in the one-label complete-projector theorem if desired, for which
\[
 \sum_q\Delta_{q,\lambda}
 +\sqrt{\sum_q\mathbb E_{a\bmod q}|S_{q,\chi}(a)|^2}
 \ll L B^2 n^{-\gamma/2}.
 \tag{5}
\]
Use a long interval of integers \(\lambda\) (length \(\gg n^{10}\) is enough since \(P\le Ln^2\)), lift beyond the threshold, and use (4) and Cauchy. The discrepancy for averaging each nonnegative periodic quantity is at most a factor \(1+O(q/H)\) for interval length \(H\). Signs and characters have not been adapted to the shift: the second identity in (3) is independent of the prescribed nonprincipal \(\chi_q\), so the same choice works for all such prescriptions.

But the original positive supply for this very \(\lambda\) is still
\[
 \sum_q c_{q,\lambda}(0)\ \ge\ \sum_q B_q^2/q\ \gg B^2/L .         \tag{6}
\]
The last bound uses the actual rowwise near-full eligibility in the original bank, then Cauchy over \(q\). Exact equal points, verticals and physical repeats have their original same-source payments (on a nonzero projector each edge has only divisor-many marks). If arbitrary later pair masks are imposed, (3) needs their own baseline and paid-removal check; we do not replace the original source by an adaptively selected signed mask.

Consequently the **centered coherent reconstruction mean**, not just the local angular mode, is power-small on a genuine original full-exponent source; this is stronger than an abstract uniform model. Furthermore with independent uniform shifts \(a_q\),
\[
 \left\|\sum_qY_{q,\chi}(a_q)\right\|_{L^2(\mathbf a)}
 \le \sum_q\Delta_{q,\lambda}
     +\sqrt{\sum_q\mathbb E_{a\bmod q}|S_{q,\chi}(a)|^2}
 \ll L B^2 n^{-\gamma/2}.                                      \tag{7}
\]
This also holds if **one common integer shift \(a\)** is sampled uniformly in a polynomially long interval: use \(a_q=a\bmod q\), and compare just the one- and two-prime expectations by CRT. For each pair \(q,q'\) its averaging error is \(O(qq'B^4/H_a)\), and the sum of these errors is \(O(P^4B^4/H_a)\). Choose \(H_a\gg n^{12}\). This does not assume independence of all the different residue coordinates at once. The zero shift at any \(q\) contributes zero to \(Y\).

The same \(\lambda\) can be common across a stack of the original comparable rosters: average the sum of the left sides of (5) over \(\lambda\), then choose one \(\lambda\) for the entire weighted stack. Apply Minkowski to their \(L^2\) norms; no independence is needed between two different rosters using the same prime. All quantities stay compared with \(\sum_{\rm rosters} B^2\) in their original weights. If original paired-excess extraction supplied the indicated stack with weights, (6) keeps its original scale.

**What this excludes.** Replacing the positive projector by the canonical translated unit-character synthesis, either at its average or at its ordinary common-shift root-mean-square scale, cannot carry its full original positive exponent for this legitimate single-label choice. It does not show that every individual common shift is small, or that another physical B09 word cannot yield above-uniform energy using information not present in (3). It also does not transport a noncoherent band into a coherent full rational Haar moment.

[Regression](../experiments/support-native-projector-unit-shift-variance.js): actual nonpure positive integer \(t=793520\) roster, preserving its actual signed-isolated subsets at primes \(311,419,503,569\) and distinct vertex weights, with \(849{,}052\) fully summed slope/shift sectors; exact checks of both formulas (3), of the two-coordinate energy identities including the vertical terms, and of the exact denominator divisibility for all literal pairs. The asymptotic saving (2) is from the stated arithmetic and sampled inverse, not extrapolated from these finite examples.
