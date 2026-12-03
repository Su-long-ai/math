# Complete pure-additive normal forms for the two actual B09 voltages

On complete ordered raw source/target pair planes for the depressed cubic \(f(X)=X^3+\kappa X\), \(p>3\), the original chord voltage at every fixed nonzero additive frequency has norm \(\le2p\). A fixed linear combination with nonzero coefficient on the literal graph voltage instead has norm \(\le2p^{3/2}\), even with an arbitrary coefficient on the chord voltage. The proofs keep the true moving gap denominator. These estimates improve the general \(O(p^{7/4})\) [mixed quotient bound](support-actual-b09-quotient-ttstar-complete.md) only on the principal-Mellin sector; they do not assert an original signed lower or a fixed-cut placement.

## Exact symbols in true gap and midpoint coordinates

Let \(j=x-y,\ s=(x+y)/2,\ r=a-b,\ t=(a+b)/2\) on physical source \((x,y)\) and target \((a,b)\), and write
\[
 C(j,s)=j(3s^2+j^2/4+\kappa),\qquad G=C(j,s),\quad D=C(r,t).
\]
The two literal voltages in the directed B09 formula are
\[
 Z_1=\frac{r(G-D)}{j-r},\qquad
 Z_2=\frac{(a-x)(G-D)}{j-r}
     =\frac{(t-s+(r-j)/2)(G-D)}{j-r}.
\tag{1}
\]
The complete matrices set \(j=0,\ r=0,\ j=r\) entries to zero. Independent row/column physical subset restrictions are compressions. One may additionally remove the usual specified fixed-degree live-edge exceptional curves; see §3. Frequencies \(\xi,\eta\) below are fixed for the entire matrix, not chosen by individual entries.

## 1. Chord voltage is an exact sparse Fourier matrix

For \(\xi\ne0\), at each fixed \(j,r\) the phase \(\xi Z_1\) is
\[
 \alpha(j,r)s^2+\beta(j,r)t^2+c(j,r),\quad
 \alpha=\frac{3\xi jr}{j-r},\quad
 \beta=-\frac{3\xi r^2}{j-r}.
\]
First unfold \(S=s^2,T=t^2\) to independent complete \(\mathbf F_p\) coordinates. The aggregation map from \(s\)-space to \(S\)-space has norm at most \(\sqrt2\), and likewise on the target. A unitary finite Fourier transform in each of \(S,T\) gives a matrix with one entry of magnitude \(p\) at the pair of coordinates \((j,\alpha),(r,\beta)\) per allowed gap block (using opposite Fourier signs as needed). These entries have disjoint rows and disjoint columns: for a fixed \(j,\alpha\), the equation \((\alpha+3\xi j)r=\alpha j\) determines at most one \(r\); and for a fixed \(r,\beta\), the equation \(\beta(j-r)=-3\xi r^2\) determines at most one \(j\). The unfolded norm is \(p\), and the true midpoint folding gives \(2p\). No Weil estimate is used.

This calculation does not apply to replacing \(r\) by \(a-x\). Those numerators are physically different.

## 2. The actual graph voltage has cubic convolution blocks

Fix \(j,r\), and set \(U=js,V=rt\), two honest bijective changes. The only terms of \(\xi Z_1+\eta Z_2\) that mix \(U,V\) are
\[
  \frac{3\eta}{jr(j-r)}(U^2V+UV^2)
   =\frac{\eta}{jr(j-r)}\big((U+V)^3-U^3-V^3\big).
\]
Indeed \(Z_1\) is already separable at fixed \(j,r\); the terms of \(Z_2\) involving \(r-j\) in its numerator are likewise separable. From \((t-s)(G-D)\), the true mixed terms are precisely \(3j s^2t+3r st^2\). All other terms can be absorbed in two unitary diagonal gauges inside the block. Reflecting one coordinate makes the remaining matrix ordinary convolution by \(V\mapsto e_p(cV^3)\) where \(c=\eta/[jr(j-r)]\ne0\). Its Fourier multipliers are complete sums \(\sum_v e_p(cv^3+\ell v)\). The classical Weil bound gives \(2\sqrt p\) uniformly in \(\ell\): the polynomial has exactly degree three, its pole at infinity is prime to \(p\), and hence it is not Artin–Schreier degenerate. See the statement of the classical bound in [Cochrane–Pinner, §1 eq. (1.3)](https://www.math.ksu.edu/~cochrane/research/stepmix.pdf), with constant multiplicative factor \(g=1\).

Since every block has this uniform norm, the full matrix has norm at most \(2(p-1)\sqrt p\), by applying the scalar block Schur bound to norms of the midpoint slices. If the distinct source/target gap inventories have sizes \(J,R\), the bound is \(2\sqrt{pJR}\) instead. These bounds do not claim the cubic gauges are global separable gauges; the per-gap-block comparison is included in the cost.

## 3. Physical deletion, weights and scope

All completed expressions keep the actual gap denominator. Standard additional exclusions such as repeated crossed roots, zero crossed factors, and the original phase numerator or denominator vanishing, cost \(O(p)\) in operator norm even as edge deletions. For each such polynomial predicate on the clean \(G,D,j,r\ne0\) chart, its zeros in either pair plane with the other vertex fixed are at most \(O(p)\). This follows by root count for crossed roots or vertical score differences; for \(B\) by its nonzero mixed cubic part in either pair plane; for \(N=R(a,b)-(G/j^2)r\) by the monic quadratic in \(b\) at fixed source and, at fixed nonzero target \(D,r\), the equivalent nonzero source equation \(R(x,y)=(D/r^2)j\). An off-row \(G=D\) cut is bounded the same way by the nonzero fixed-score cubic. The deletion matrix has entries of modulus at most one and row and column absolute sums \(O(p)\), so Schur applies. This argument is for the listed algebraic flags, not arbitrary pair-dependent masking.

For old atom envelopes \(B_1,B_2\) the two upper bounds each multiply by \(\sqrt{B_1B_2}\) after independent support compression. At \(p\asymp n\) the chord-only estimate can therefore beat the positive norm on broader physical inventories than the graph-voltage estimate. At the original \(p\asymp n^2\) scale, sparse fixed-score or exact-\(t\) physical states need separate accounting. More importantly, the actual mixed quotient with nonprincipal Mellin remains outside this improvement; neither \(2p\) nor \(2p^{3/2}\) follows for it by an entrywise multiplication. No character may be selected or attached to the old positive mass on the basis of these operator upper bounds.

[Exact-coordinate regression](../experiments/check_support_actual_b09_additive_voltage_normal_forms.js): 2,551,770 literal chord identities, 7,655,310 literal graph mixed-term identities, 4,698 genuinely sparse Fourier incidences and 1,754 complete cubic convolution multipliers over seven primes. Maximum tested multiplier divided by \(\sqrt p\): 1.954865. The proof, not the regression, provides the uniform bounds.
