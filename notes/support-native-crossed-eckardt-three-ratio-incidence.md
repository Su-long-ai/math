# True weighted dispersion of the full crossed three-torus ratio

Use the exact original positive crossing and old mark \(p\mid t_1\ne0\) from [the same native torus observable](support-native-crossed-eckardt-torus-operator.md). This proves a different upper from its complete \(p^{3/2}\) tensor norm. For fixed original \((p,t_0,G,H)\), fixed one complete true source, and a prescribed full vector in the three squared torus coordinates, only \(O(1)\) genuine target rows have that relative phase after stated cuts. Both side fibre bounds hold, so Haar on the actual three independent characters gives a power-saving **weighted aggregate** upper on the original graph under the fixed-power scalar excess hypothesis. It still does not contradict the separate uncentered diagonal-scale lower or transfer to the B09 word.

Throughout \(\kappa\ne0\) is fixed. On a genuine score slice \(\mathcal C_G:f(c)+f(d)=G\), write the phase (with the notation of the operator note)
\[
 \Phi_A(C)=\big(g(\rho_1),g(\rho_2),g(\rho_3)\big),\qquad
 g(z)=\frac{z-2\omega}{z+2\omega},\quad \omega^2=-\kappa/3,
\]
and \(\Psi_A=[2]\Phi_A\) for coordinatewise squaring. The groups may be split or nonsplit; geometry is over the algebraic closure of the old residue field. Assume \(p>3\) good, \(G\ne0\), \(\mathcal C_G\) smooth, and the genuine source \(A=(a,b)\) has \(s=a+b\), \(u=s(a-b)\) nonzero and \(G\ne s^3\). The score-chart exceptions and \(G=s^3\) will be accounted for below.

## 1. The squared image still remembers the genus-one source curve

The **unsquared** \(\Phi_A\) is birational onto its irreducible image curve in the torus. Indeed apply the rational inverse of \(g\) to find \(\rho_2,\rho_3\), and then read the actual target sums and gap:
\[
        r=s-\frac{2u}{\rho_2+\rho_3},\qquad
        v=(s-r)\frac{\rho_2-\rho_3}{2},\qquad
        (c,d)=\left(\frac{r+v/r}{2},\,\frac{r-v/r}{2}\right).
\]
The same map after squaring is still birational, as seen from its sign corners. Precisely, the closure of the unsquared image in \((\mathbb G_m)^3\) meets \(\{\pm1\}^3\) in exactly the single point \((1,1,1)\).

To check this compactly, use the three infinity points on the smooth projective model \(c^3+d^3+\kappa(c+d)W^2=GW^3\). At the infinity flex \([1:-1:0]\), the affine \(r=c+d\) tends to zero to order two, since \(c+d\) in homogeneous coordinates vanishes there to order three in \(W\), with \(G\ne0\). Thus the affine \(v=r(c-d)\) tends to zero, and
\[
                       \Phi_A\longrightarrow (1,g(a-b),g(a-b)).
\]
This is not a sign corner because \(a-b\ne0\) and the finite Möbius transform \(g(a-b)\) is never \(+1\) (a zero or pole yields no torus point). At the other two infinity points, \(r\) and \(v\) have pole orders one and two respectively, so all three \(\rho_j\) have poles and the image is \((1,1,1)\). The affine slice has \(r\ne0\) because the fixed score \(G\) is nonzero; \(\rho_1=(s+r-2G/(sr))/3\) is finite everywhere in it, even through \(r=s\). Therefore \(g(\rho_1)\) cannot equal \(+1\) there. If it equals \(-1\), then \(\rho_1=0\) so \(r\ne s\) by \(G\ne s^3\); consequently \(\rho_2,\rho_3\) are finite, and neither torus coordinate can be \(+1\). Both being \(-1\) would require simultaneously \(\rho_2=\rho_3=0\), impossible by \(u\ne0\). These checks include every point in the image closure, since the rational coordinates extend to the projective normalization with values in \((\mathbb P^1)^3\).

A nonidentity sign translation would send the one sign corner to a different one, so no nonidentity sign stabilizes the curve. If the coordinatewise-squared map were generically many-to-one on this curve, its points in a generic fibre would differ by one of the finitely many sign translations, and one nonidentity translation would stabilize the entire irreducible curve. Thus \(\Psi_A\) is generically one-to-one and separable (the ambient square map is étale in our characteristic). Its projective image normalization is the original \(\mathcal C_G\), even though its image may have some singularities and some finite exceptional fibres. All degrees and the sizes of individual fibres on the live chart are bounded absolutely by the rational formulas.

## 2. No translated coincidence for the good actual pair of scores

Fix the full same-\(p,t_0\) pre-cross source \(E=(A;B)\), where its plus and minus pairs have residues \(G,H\). The second row \((C;D)\) at its actual mark \(p\mid t_1\) has upper and lower pair scores \(G,H\). Its exact observed relative vector (not a new projection of the weights) is
\[
                         \Lambda(E,F)=\Psi_A(C)/\Psi_B(D).
\]
For a specified value \(\lambda\), the common image lies in the intersection of the two irreducible torus curves \(\Psi_A(\mathcal C_G)\) and \(\lambda\Psi_B(\mathcal C_H)\). If distinct, there are \(O(1)\) points by bounded-degree Bézout and \(O(1)\) preimages even at exceptional points of the rational charts. If equal, their projective normalizations are isomorphic by §1, so their actual elliptic \(j\)-invariants match. The genuine family formula shows this requires one of
\[
                 G=H,\qquad G=-H,\qquad
                      27(G^2+H^2)+16\kappa^3=0\bmod p.             \tag{1}
\]
Thus away from (1) the real ratio has \(O(1)\) targets from each full original source and assigned prime. The ambient signed raw injection ensures that an ordered residue pair lifts to at most one actual physical pair; no artificial CRT is used. The reverse bound holds as well, since interchanging \(A,C\) leaves \(\rho_1,\rho_3\) unchanged and negates \(\rho_2\) (and likewise for \(B,D\)); the relative torus label is pushed by this fixed inversion on its second slot. We apply the unary source conditions to both shores before counting.

## 3. Pricing every stated exception on the same positive source

Use the real superlinear bank \(P\asymp n^{1+\beta}\), \(0<\beta<\delta\), and original fixed-power excess \(T_{\rm orig}\ge n^{5+\delta-o(1)}\). All primes in the counted measure are actual divisors of nonzero \(t_1\); keep the usual unary root isolation. At fixed \((p,t_0,G,H)\) and fixed full source, the crude physical target count is \(M^{o(1)}n\): choose an upper physical root, solve its mate by the upper prescribed cubic residue using ambient injection, and then the exact lower binary score has only divisor-many pairs.

* The smoothness and nonzero-score conditions are covered by the [old fixed polynomial score cut](support-native-crossed-eckardt-torus-operator.md#4-original-weights-and-exceptional-score-ledger). Similarly \(G=s^3\) is exactly \(\kappa-3ab=0\bmod p\) since \(s\) is a unit. Unless the integer \(\kappa-3ab\) is zero, a full source names only divisor-many such primes, and the crude physical target count pays \(M^{o(1)} n^5\) globally. For the integer zero, only \(O_\kappa(1)\) actual positive pairs \(a,b\) can occur, so there are \(O_\kappa(n^2)\) source rows and at most \(M^{o(1)}n^2\) exact opposite rows each; their assigned primes still divide their true \(t_1\ne0\).
* The condition \(G=H\bmod p\) means \(p\mid t_0\), now jointly with the actual crossing mark \(p\mid t_1\). At fixed \(p\) there are \(O(n^3)\) source rows with \(t_0=0\bmod p\): fix the genuine upper pair in \(n^2\) ways and one lower actual root in \(n\) ways, then solve the congruence for its mate in \(O(1)\) ways under the original ambient injection. Using the true target count \(M^{o(1)}n\) pays \(\ll P n^4M^{o(1)}\), power-smaller than the original excess since \(\beta<\delta\). This is only a negligible-loss cut at the stated scale, not an unconditional fifth-power payment for all such locks.
* For \(G=-H\), the distinct prime divides the original source integer \(F(A)+F(B)\), nonzero on the strict positive score tail. Hence each full source names only divisor-many actual \(p\)'s and the true target count pays \(M^{o(1)}n^5\). For the last condition of (1), apply the same argument to \(27(F(A)^2+F(B)^2)+16\kappa^3\) if nonzero as an integer. If it vanishes exactly then only finitely many fixed bounded integer scores \(F(A),F(B)\) occur (or none if \(\kappa>0\)). Use the exact binary divisor bound, and charge attached primes as divisors of the genuine nonzero \(t_1\).

All these removals are operations on the same original marked graph; none compares a fake fixed test prime with a different true sample. The exact \(\kappa\)-dependent constants are subsumed by \(M^{o(1)}\), and \(t_1=0\) was already explicitly outside the actual supplies.

## 4. Weighted Haar upper in the precise original recovered measure

For each fixed \((p,t_0,G,H)\) bin use nonnegative edges \(a_{EF}\le w_E w_F\), where \(w_E\) are the original nonnegative retained row weights (in the unweighted original count \(w_E\le1\)). The actual optional viability cuts are permitted for this counting upper; no identity treating them as full Cartesian products is needed. Write
\[
 W_{\rm bin}=\sum_{E,F}a_{EF},\quad
 R_{\rm bin}=\sum_E w_E^2,\quad
 S_{\rm bin}(\boldsymbol\chi)=\sum_{E,F}a_{EF}\prod_{i=1}^3\chi_i(\Lambda_i(E,F)).
\]
By the two-sided bounded-fibre bound, the mass of each exact phase tuple is \(O(R_{\rm bin})\) (apply Cauchy on its actual bipartite edge set, of uniformly bounded row and column degree). Native character orthogonality gives
\[
                  \mathbb E_{\boldsymbol\chi}|S_{\rm bin}|^2
                                    \ll W_{\rm bin}R_{\rm bin}.
\]
At a fixed \(p\), the original source row appears in only one \((t_0,G,H)\) bin. Minkowski and Cauchy therefore yield for the actual pooled word (same three characters at every bin)
\[
                  \left\|\sum_{\rm bins}S_{\rm bin}\right\|_{L^2}
                  \ll \sqrt{W_p\sum_{\rm bins}R_{\rm bin}}
                  \ll \sqrt{W_p n^4}.
\]
After summing the genuine bank, for any joint Haar coupling with uniform threefold marginals at each prime, the RMS of the pooled word is \(O(\sqrt{W P n^4})\) where \(W=\sum_p W_p\). Since the original robust supply retains \(W\gg n^{5+\delta-o(1)}\), its relative RMS is at most \(n^{-(\delta-\beta)/2+o(1)}\). The full threefold Fourier Haar, not an arbitrary prescribed tuple, is essential for this exact estimate. A diagonal-size uncentered nonprincipal outcome is compatible with it; a stronger signed lower on the exact same measure or a mechanism forcing phase concentration remains necessary. The whole-proof scalar bound is still open.

[Regression](../experiments/support_native_crossed_eckardt_three_ratio_incidence.js) checks the explicit inverse and sign-corner exclusions, and the weighted fibre ledger on actual small old-field examples, not estimates for arbitrary residues substituted for the source.
