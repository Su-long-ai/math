# One polynomial-height label, one fixed-degree complete projector

**Status.** Fixed-degree, original-weight replacement for the full-valuation radix representation in [aa7947ef](https://github.com/Su-long-ai/math/blob/aa7947ef5613611e4cad907ed607d8d4664ab1ff/notes/support-single-character-complete-projector-radix-haar.md). It uses **one** actual projector and **one** character. The same label admits the original positive true-prime extraction. The missing step is still a same-support, same-normalization lower in a *unit character* measuring that projector or an equivalent moment. The main scalar eighth remains open.

Use genuine fixed-\(t\) rows \(E,F\) as in [the original secant extraction](original-true-moment-secant-projectors.md), with
\[
D(E,F)=Q_Ed_F-Q_Fd_E,\qquad C(E,F)=d_Ed_F(d_E-d_F),\qquad
N_\lambda(E,F)=D(E,F)+\lambda C(E,F).
\]
All \(d\)'s are nonzero. Work off the already payable true vertical sector \(d_E=d_F\). Thus \(C\ne0\) on each retained edge; its secant slope is \(D/C\), and its slope factor is read from the *same physical two-row* integer \(N_\lambda\).

## 1. One large common label separates all bounded words

Fix \(k\ge2\), and let \(H=128(1+M)^3\) be a common bound for \(|D|,|C|\). Choose a single integer \(\lambda_* > 1+2(2H)^k\). It can also satisfy any prescribed congruence
\[
 \lambda_*\equiv \lambda_{\rm old}\pmod{J_0},\qquad 1\le J_0\le M^{O_k(1)},
\]
by taking the smallest such integer above the displayed bound: \(\lambda_*\) is still of polynomial height. In particular, a bounded fixed roster of old measuring primes or a fixed physical small-prime product can keep its previous common label residue. The choice is made once for the entire matrix; this does not synchronize incompatible, edge-dependent CRT choices.

For an ordered \(2k\)-word of true vertices on the alternating cycle, put
\[
 P_+(\lambda)=\prod_{i=1}^k N_\lambda(E_i,F_i),\qquad
 P_-(\lambda)=\prod_{i=1}^k N_\lambda(E_{i+1},F_i),\qquad E_{k+1}=E_1.
\]
Each coefficient of \(P_+\pm P_-\) has absolute value at most \(2(2H)^k\) by the binomial expansion. If such an integer polynomial is nonzero, Cauchy's elementary root bound puts all of its roots in \(|z|\le 1+2(2H)^k\): the nonzero leading coefficient has absolute value at least one, and outside this circle the lower geometric sum is strictly smaller than the leading term. Therefore
\[
 |P_+(\lambda_*)|=|P_-(\lambda_*)|
 \quad\Longrightarrow\quad
 P_+\equiv P_- \ \text{or}\ P_+\equiv-P_- .
\]
All \(N_{\lambda_*}\) are nonzero on the live graph by the same bound for their linear polynomials. Their exact roots are the negatives of the true secant slopes. Thus one evaluation, even without the signs, forces exact equality of the two alternating multisets of slopes. Large polynomial-height \(\lambda_*\) is sufficient; there are **no growing powers in the edge observable, no tag primes, and no independent character coordinates**. Absolute value is merely the choice of positive or full signed character group: for a single Haar character on \(\mathbb Q^\times\), use \(N_{\lambda_*}\) itself and the same proof with only \(P_+-P_-\).

## 2. Original-weight trace, and two ways to use finite characters

Let \(b_E\) be the same original positive row atoms, \(B=\sum_E b_E,\ b_*=\max_E b_E\). On any fixed static graph \(\mathcal G\) of these physical rows form
\[
 K_\chi(E,F)=1_{\mathcal G}(E,F)\sqrt{b_Eb_F}\,\chi(|N_{\lambda_*}(E,F)|).
\]
Expansion of \(\operatorname{tr}(KK^*)^k\) on the actual alternating word gives \(P_+\) and \(P_-\) at the stated slots. Rational Haar leaves only the exact balanced words from §1. Such a word uses at most \(k\) distinct slope values. To count weighted words, choose the first vertex (weight sum \(B\)); at the first occurrence of a slope freely choose the next vertex (cost \(B\)) and so determine the slope. Each repeat gives at most \(L=M^{o(1)}\) possible next physical vertices at the given slope, uniformly in the rooted row, by the original exact nonvertical affine line receiver (symmetrically on both shores). Their weight sum is \(O(L b_*)\). The final vertex is already prescribed; its step is a repeated slope, since all slopes occur on both parity halves. Charge only the \(2k\) actual vertex weights, not a second copy of the starting atom. Summing over finitely many slope-partitions proves
\[
 \mathbb E_\chi \|K_\chi\|_{S_{2k}}^{2k}\ll L_k B^{k+1} b_*^{k-1}.
 \tag{1}
\]
This is precisely the old trace exponent with the old weights. Any fixed nonseparable physical mask is allowed in this *moment* proof by dropping its zero-one factors after Haar.

For literal signed \(N_{\lambda_*}\) one can equally use **one ordinary finite multiplicative Haar character**. A deterministic prime \(p_{\rm big}\) exceeding \(2\max(|P_+(\lambda_*)|,|P_-(\lambda_*)|)\) over all words gives the exact same orthogonality, since a congruence of those two products is then exact and all factors are units. Bertrand's theorem permits a prime of polynomial height (with exponent depending on \(k\)). This is a representation, not a prime supplied by the scalar source.

Alternatively use an independent bank \(\mathfrak P\) of primes of size \(p\asymp P\ge n^\epsilon\) with \(M\le n^C\), extend every character (even principal) by zero at nonunits, and average over \(p\) and its ordinary characters. One may even keep additional \(p\)-dependent static masks. An exact word costs (1); a nonexact word has surviving primes only among the \(O_{k,C,\epsilon}(1)\) divisors in that bank of the nonzero integer \(P_+(\lambda_*)-P_-(\lambda_*)\). Thus
\[
 \mathbb E_{p\in\mathfrak P,\chi\bmod p}\|K_{p,\chi}\|_{S_{2k}}^{2k}
 \ll L_k B^{k+1}b_*^{k-1}+\frac{O_{k,C,\epsilon}(1)}{|\mathfrak P|}B^{2k}.
 \tag{2}
\]
This gives a weaker real fixed-power relative operator saving when both bank size and effective row count \(B/b_*\) are powers. It does not give the near-square-root bound at a root-scale individual prime. It uses whatever genuine row masks were already available; there is no claimed positive character lower for this auxiliary bank.

## 3. The same large label still has the genuine positive supply, but not a unit lower

The original secant proof's **single-label** calculation applies to every \(\lambda_*\) of polynomial height: in a genuine \(U\)-row \(t\)-dyad, for each live prime \(q\asymp U n^{-\eta}\), partition actual rows by \(\rho+\lambda_*d\bmod q\). Choose primes by the same ambient raw/score isolation and \(q\nmid d\); their holes are independent of this label. Weighted or unweighted Cauchy repeats two genuine rows in the same residue, and the bank pays the single factor \(1/q\). The label need not be \(<q\) for this statement (that restriction concerns distinct labels in a common bank). On the real nonvertical stock, no exact zero projection \(N_{\lambda_*}=0\) is possible from §1; the exact vertical sector has the existing linear/cubic payment, and exact coincidences of \((d,\rho)\) have the usual divisor receiver before giving them free bank names. The true nonzero projector integer has polynomial height and hence only divisor-many actual attachments. This gives the same positive exponent for this common large label as for the original small single label.

The fixed-degree Fourier coordinates can be seen directly. Let
\[
 z_E=\rho_E+\lambda_*d_E,\qquad
 Z_E=(d_E,Q_E+\lambda_*d_E^2).
\]
Then \(N_{\lambda_*}=d_Ed_F(z_E-z_F)=(Z_E)_2(Z_F)_1-(Z_F)_2(Z_E)_1\). On the full native unit-vertex chart modulo \(q\), the literal Mellin phase (when nonzero) is
\[
 \chi_q(N_{\lambda_*})=\chi_q(d_E)\,\chi_q(d_F)\,\chi_q(z_E-z_F).
\]
With factorized row masks this compresses the one-dimensional Paley convolution, with independent left and right unary units. The nonprincipal norm is at most \(\sqrt q\max_s\sum_{E:z_E=s}b_E\) by the Gauss sum and the actual weighted residue loads. This pointwise calculation does not remove arbitrary pair masks. Additive synthesis in the *normalized* difference \(z_E-z_F\) is just a vertex gauge; in the literal determinant \(N_{\lambda_*}\) it is not, but its zero-mode extraction still counts the same \(q\)-bin.

On **each and every marked edge** for that actual \(q\), \(q\mid N_{\lambda_*}\); the finite ordinary \(\chi_q(N_{\lambda_*})\) is zero or undefined, not a unit, for every such character. An independent auxiliary prime, a local angular component after dividing out \(q\), or a differently weighted graph is a different observation. Fourier averaging of the additive \(q\)-projection supplies the zero-congruence Gram, not the missing comparison lower for the multiplicative projector. Even if all the old finite residues of \(\lambda_*\) are preserved, this distinction remains exact. Thus the original positive source and the full fixed-degree upper can now be written using the same integer **formula**, but they are not the same signed measurement.

[Exact regression](../experiments/support-one-large-label-complete-projector.js) keeps all eight previously verified real-prime residue tests on the same eight roots at \(t=11339\) after choosing *one* \(\lambda_*\) in their CRT class (a single fixture, not a uniform CRT supply across unrelated edges). On an independent positive nonpure integer \(t=793520\) roster it checks 17,918 literal \(4,6,8\)-words, the equivalence of large evaluation and polynomial identity up to sign, 3,061 exact surviving secant multisets, and the no-alias large-modulus check. No main-proof closure is claimed.
