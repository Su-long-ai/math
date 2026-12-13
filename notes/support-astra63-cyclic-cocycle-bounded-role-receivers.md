# Bounded character and sparse-defect receivers for the true cyclic lift

**Conditional algebraic and arithmetic receivers.** These statements concern one actual section on \(\mathbb Z/N\), not an arbitrary approximate modulus reading. No general small-palette structural theorem is asserted.

## 1. What a bounded character chart suffices to prove

Let \(N=d^3=n^{2+o(1)}\), \(M=n^{O(1)}\), and let \(Y=f(X)\) for \(n\) genuine integer roots, with fixed cubic \(f\). Suppose \(Y\) is contained in \(n^{o(1)}\) translates of a true section \(s\) of \(\mathbb Z\to\mathbb Z/N\) of polynomial height. Suppose that section has the full-domain decomposition
\[
  \frac{s(g)}N=\sum_{j\le r} A_j\{\chi_j(g)\}+w(g)+e(g),\qquad
 r=o(\log n),\quad |\operatorname{im}w|=n^{o(1)},\quad |e|\le 1/100.       \tag{1}
\]
The \(\chi_j:\mathbb Z/N\to\mathbb R/\mathbb Z\) are actual homomorphisms. The arbitrary values of \(w\) need not form a progression, be numerically small, or have small individual denominators.

Fix one section translate and one value of \(w\), retaining \(n^{1-o(1)}\) roots. Then write the true addresses as
\[
       z_x=(y,\{\ell_1y/N+\beta_1\},\ldots,
                         \{\ell_ry/N+\beta_r\},Ne(y-c)),\quad y=f(x),
\]
where \(c\) is the fixed section translate. Fix one short interval of bounded length less than \(1/10\) for each fractional coordinate, costing only \(\exp(O(r))\). The address-difference lattice is the graph of the fixed linear residual form \(e'=u-N\sum_j A_j t_j\) on
\[
      (u,t_j)=(u,\ell_j u/N-m_j),\qquad u,m_j\in\mathbb Z .
\]
All addresses are in one translate of the symmetric convex box given by the score height, the selected phase widths and the last-coordinate width \(O(N/100)\), interpreted on the linear span of the lattice. On **the entire lattice in this box**, \(u\in N\mathbb Z\) implies all \(t_j\in\mathbb Z\), therefore \(t_j=0\), and then \(|u|=|e'|<N\), so \(u=0\). Thus the one-modulus cubic occupancy theorem has \(D_d=1\), giving only \(d M^{o(1)}=n^{2/3+o(1)}\) roots, a contradiction. The small fixed-constant version \(r\le c_f\log n\) also works if \(\exp(O(r))\) and the number of noise colors together only cost a sufficiently small fixed power. This is a receiver, not a claim to have obtained (1) from small doubling.

## 2. Exact one-scale near-divisibility and its controlled iteration

For a map \(\phi:G\to\mathbb R\) on a finite cyclic group write
\(\delta\phi(g,h)=\phi(g)+\phi(h)-\phi(g+h)\), and let \(\mathcal D\) be its genuine defect palette. Always \(\phi(g)=\mathbb E_h\delta\phi(g,h)\). If for some \(Q>0\)
\[
           \max_{D\in\mathcal D}|D|\le C Q,\qquad
           \max_{D\in\mathcal D}\|D/Q\|_{\mathbb R/\mathbb Z}\le\rho<1/4,    \tag{2}
\]
let \(b(g,h)\) be the centered representative of \(\delta\phi(g,h)/Q\) modulo one. The four \(b\)'s in its cocycle identity have an integer discrepancy of absolute value \(<1\), hence the identity is exact. Averaging in the third variable gives \(B(g)=\mathbb E_h b(g,h)\) with \(\delta B=b\) and \(|B|\le\rho\). Thus \(\phi/Q-B\bmod1\) is a genuine character \(\chi\), and
\[
                    \phi=Q\{\chi\}+Q w+QB,\qquad w\in\mathbb Z,\ |w|\le C+2.
\]
The new \(\phi_1=QB\) has defect palette **exactly a subset of the centered \(Q\)-remainders of the old actual palette**, of size at most \(|\mathcal D|\), and its defect height is \(\le Q\rho\). One can first subtract a fixed center from \(\phi\) if the near-integer condition is for \(\mathcal D\) translated by that center. On iteration the number of complete winding colors is at most the product of the individual \(O(C+1)\)'s, and each step contributes one bounded character. Thus a sequence of scales satisfying (2) with no excessive winding budget and reducing the normalized residual to \(1/100\) supplies (1). A sufficiently large fixed contraction with uniform \(C\) allows the small-logarithmic-rank version; a fixed power contraction needs only boundedly many steps at polynomial height. Existence of such scales for arbitrary small palettes is not proved here.

## 3. Approximate sparse cocycle identities give a different contraction

For any \(b:G\to\mathbb R/\mathbb Z\), let
\(\eta=\mathbb E_{g,h}\|\delta b(g,h)\|\). There is a genuine character \(\chi\) with
\[
                         \mathbb E_g\|b(g)-\chi(g)\|\le C_0\eta.           \tag{3}
\]
For small \(\eta\), expand the threefold correlation of \(e(b)\): its real part is \(1-O(\eta)\) and it equals \(\sum_\chi |\widehat{e(b)}(\chi)|^2\widehat{e(b)}(\chi)\). By Parseval one coefficient has real part \(1-O(\eta)\). The centered real lift \(u\) of the distance to this character then has \(\mathbb E|u|^2=O(\eta)\). The real \(\delta u\) differs from its centered representative by a bounded integer only if at least one of \(|u(g)|,|u(h)|,|u(g+h)|\) exceeds \(1/6\), an \(O(\eta)\)-probability event. Hence \(\mathbb E|\delta u|=O(\eta)\), and averaging over \(h\) gives (3). Large \(\eta\) is trivial via a fixed absolute constant.

Let \(\mathcal D=\{d_i\}_{1\le i\le K}\) be the palette of a real \(\phi\) and \(D(g,h)=\delta\phi(g,h)\). Define the *observed formal collision rate* \(\epsilon\) as the uniform triple probability that the two multisets
\[
          \{D(g,h),D(g+h,z)\},\qquad \{D(g,h+z),D(h,z)\}
\]
differ, though their scalar sums always agree. Let \(p_i(g)=\Pr_h(D(g,h)=d_i)\). Averaging the one-hot version of the cocycle identity in \(z\) gives
\[
          \sum_i \mathbb E_{g,h}\|\delta p_i(g,h)\|_{\mathbb R/\mathbb Z}
                 \le4\epsilon ,
\]
because the failure vector in the displayed multiset test has \(\ell^1\)-norm at most four. Apply (3) to each \(p_i\); the sum of the mean circle errors is \(O(\epsilon)\). Only \(O(1)\) of the resulting \(\chi_i\) can be nontrivial: every nonzero finite cyclic character has mean distance from zero bounded below absolutely, while \(\sum_i p_i(g)=1\) and the total mean error is \(O(\epsilon)\). Use \(\{\chi_i\}\in[0,1)\) and the nearest-integer corrections \(w_i\) in \(p_i-\{\chi_i\}\). At inactive characters at most two \(w_i\)'s are nonzero, since \(p_i\ge0\) and their sum is one; all active corrections are bounded integers. As \(\phi=\sum_i d_i p_i\), we obtain
\[
      \phi(g)=\sum_{i:\chi_i\ne0}d_i\{\chi_i(g)\}+W(g)+E(g)
\]
with a \(K^{O(1)}\)-valued \(W\) and \(\mathbb E|E|\ll\epsilon\max|d_i|\).

**All-domain correction.** This mean estimate need not only hold on the roots by chance. Take a good set of measure over \(3/4\) where \(|E|\ll\epsilon\max |d_i|\) (or the entire group when this bound is zero). For every \(g\), choose \(h\) with both \(h,g+h\) good. Use
\(\phi(g)=\phi(g+h)-\phi(h)+D(g,h)\). The active character differences give the same character terms at \(g\) with bounded integer carries; the two good noises, that one actual \(D\) label, and the carries are still a \(K^{O(1)}\)-valued noise. The residual now is uniformly \(O(\epsilon\max|d_i|)\). Its next actual defect palette is at most \(K^{O(1)}\) as well (subtract the finitely many active character carry values and the three noise values). In particular the formal-Sidon case \(\epsilon=0\) supplies an exact bounded-role decomposition; a bounded number of steps with a fixed power-small observed collision rate also supplies (1). This does not claim a small collision rate for the section generated by a general cubic score set.

The same correction can be used for a statistical version of Section 2: if the **mean** centered remainder of \(\delta\phi/Q\) is \(\eta\), (3) gives a mean real residual \(O(Q\eta)\) after a character and a bounded winding (when \(\max|\mathcal D|\ll Q\)); using two good translates gives an everywhere residual of the same order and a \(K^{O(1)}\)-valued extra noise. Unlike the exact maximum-error version, this statistical correction need not preserve the old palette cardinal literally.


## 4. Small true palettes alone need not furnish a scalar scale at subpower cost

There are actual full sections with \(|k\mathcal D|=n^{o(1)}\) for every fixed \(k\) such that the first **maximum-error** step (2) cannot both shrink the defect height and keep a subpower range for the scalar winding. This is not a cubic-score counterexample; in fact the sections have an explicit sublogarithmic-rank character chart.

Take \(N=d^3=n^{2+o(1)}\), \(r=\lfloor c\log n/\log\log(3n)\rfloor\), and \(a_i=10^i\) for \(0\le i\le r\). Take \(A_1,\ldots,A_r\) independently uniformly from the integers in \([W,2W]\), with \(W=n^{C+o(1)}\) integral and \(C>3\) sufficiently large. Choose \(A_0\in[W,W+N]\) so that \(\sum_i A_i a_i\equiv1\pmod N\). Then
\[
               s(g)=N\sum_{i=0}^r A_i\{a_i g/N\}
\]
is an integer of polynomial height with residue \(g\bmod N\). Its palette is **exactly** the subset sums of the \(A_i\)'s: each coordinate contributes zero or its coefficient. To realize every subset, prescribe the leading decimal digit of both corresponding \(a_i g/N\) and \(a_i h/N\) to be \(0\) at carry-zero positions and \(8\) at carry-one positions. These are genuine choices of adjacent digit positions in \(g/N,h/N\), whose intervals have length comparable to \(10^{-r-1}\gg1/N\). Thus the selections have actual integer lifts. In particular \(|k\mathcal D|\le(k+1)^{r+1}=n^{o(1)}\), and its largest value is \(D_{\max}=\sum_i A_i\asymp rW\).

Fix any absolute \(\rho_0<1/4\) and \(0<\eta<c\). For all sufficiently large \(n\) one can choose the \(A_i\)'s above so that the following holds. If \(\max_{D\in\mathcal D}\|D/Q\|\le\rho\le\rho_0\) and \(\rho Q<D_{\max}\) (genuine contraction), then \(W/Q>n^\eta\). Indeed, take centered residues of \(A_i/Q\). The sum of all positive residues must be at most \(\rho\): the first partial sum exceeding it would lie in \((\rho,2\rho]\), contradicting the same bound for the appropriate subset. The negative side is identical. Hence
\[
                       \sum_{i=1}^r\|t A_i/W\|\le 2\rho,
                       \qquad t=W/Q.
\]
If \(t<1/4\), all individual residues (including \(A_0\)) are positive and unwrapped; the same partial-sum argument requires \(tD_{\max}/W\le\rho\), contrary to contraction. On \(t\in[1/4,n^\eta]\), use a mesh of width \(1/(100r)\), increasing the allowed sum by an absolute constant. At any fixed mesh point, independent continuous uniform \(A_i/W\in[1,2+1/W)\) give independent phases of uniformly bounded densities, since \(t\ge1/4\). Taking integer floors gives the desired independent integer coefficients and changes the summed distances by only \(O(rt/W)=o(1)\) (choose \(C>\eta\)). The probability of the required \(r\)-dimensional \(\ell^1\) ball of fixed radius is at most \(C_1^r/r!\). The \(O(rn^\eta)\) mesh points cost \(n^{\eta-c+o(1)}=o(1)\) in a union bound. This proves the assertion.

Such a \(Q\) therefore has \(D_{\max}/Q\gg r n^\eta\), rather than subpower outer-scale ratio. This refutes a black-box supply of a low-cost *single scalar maximum-error* step from small cardinalities of the true defect palette and all of its fixed folds. It does not refute the bounded-role receiver: the example itself already decomposes into the \(r+1=o(\log n)\) displayed characters. No computational experiment is invoked.
