# A multi-centre sum-to-gap bound in the same primitive row

**A positive four-root subregion, not an S01 proof.** The centres
below are actual integer values of the sum coordinate. They are
not rational frequency arcs, and no argument here supplies covering
menus for the remaining main mass.

Let \(A\subset[1,H]\) be an actual frozen friable stock (or a
subset), with either the full bank or the good sparse squarefree
bank. Assume the genuine translated interval count
\[
 \#(A\cap I)\ll H^{o(1)}(1+|I|)^\alpha
\]
uniformly for real intervals \(I\). This follows by choosing a
true short divisor and using Rankin for the complete quotient
stock, as in the [opposite-diagonal note](polylog-friable-energy-opposite-diagonal-content.md);
a bound on \(|A|\) alone is not this assumption. One may take
\(\alpha=1/3\) for the full bank. On the
[good sparse clock bank](polylog-friable-energy-smooth-gap-pairs.md)
at \(t\asymp(\log V)^{-b}\), take \(\alpha=(1-2b)/3\) at
polynomial scales \(V^c\le H\le V\), with frozen cutoff \(y\).

For each genuine \(h>0\), let \(P_h=\{x:x,x+h\in A,\
\gcd(x,x+h)=1\}\). For \(x,z\in P_h\) write
\(k=z-x,\ S=x+z+h\). The ordered pair of books has the original
cross-coprimality condition \(\gcd(xz,(x+h)(z+h))=1\).
Let \(K_h(x,z)\) be its indicator times \(2^{|\mathcal
P_x\cap\mathcal P_z|}\), where \(\mathcal P_x\) is the prime
support of \(x(x+h)\) and \(\mathcal P_z\) is analogous.
For this kernel **include \(x=z\)**. By the exact
[compensated two-colouring](polylog-friable-energy-cross-coprime-reduction.md),
\(K_h=\mathbb E_{\chi}w_{\chi,h}w_{\chi,h}^{\mathsf T}\) is
positive semidefinite: the weight of a book is \(2^{|\mathcal
P_x|}\) if every prime on its two physical shores has the required
colour, zero otherwise. Incompatible overlaps give zero; each
compatible common prime accounts for one factor of two.
Every kernel entry is nonnegative, is at most \(H^{o(1)}\), and
dominates the unweighted indicator. Optional nonnegative
book-local weights bounded by \(H^{o(1)}\) on each slot can be
included symmetrically, still with the same Gram argument.
The assertions below count only original words, or positively
majorize their strict part; there is no re-pairing of endpoints.

## One Cauchy inequality and its actual centre differences

At each \(h\) fix a set \(J_h\subset\mathbb Z\) of sum centres,
common to the entire row and not chosen separately for each
word. These sets can depend on \(h,A,H\). Let
\(M=\sup_h |J_h|\), and let \(D\) bound, for every \(h\) and
integer \(k\), the number of **ordered distinct** centre pairs
\(s,t\in J_h\) with \(|k+s-t|<W\).
For integer \(1\le W\le H\) use
\(\psi_W(j)=(1-|j|/W)_+\); its Fourier density \(F_W\) on the
circle is nonnegative (the Fejér kernel). Write
\[
 A_0=\sum_{h,x,z}K_h(x,z)\psi_W(k),\qquad
 Q_K=\sum_{h,x,z}K_h(x,z),\qquad
 T=\sum_{h,x,z}K_h(x,z)\sum_{s\in J_h}\psi_W(S-s).
\]
All these are linear statistics of the same actual four roots.
Then
\[
 \boxed{\quad T^2\ \le\ A_0(MA_0+DQ_K).\quad}                 \tag{1}
\]

Indeed set \(A_h(\theta)=\sum_{x,z}K_h(x,z)e(k\theta)\) and
\(B_h(\theta)=\sum_{x,z}K_h(x,z)e(S\theta)\).
For each colouring these are respectively \(|f_h(\theta)|^2\)
and \(e(h\theta)f_h(\theta)^2\), with
\(f_h=\sum_xw_{\chi,h}(x)e(x\theta)\), after taking the
same colouring expectation. Thus \(|B_h|\le A_h\) pointwise.
Apply Cauchy once in the nonnegative measure
\(F_W A_h\,d\theta\) summed over \(h\):
\[
 T^2\le A_0 \sum_h\int F_W(\theta)A_h(\theta)
                 \left|\sum_{s\in J_h}e(-s\theta)\right|^2\,d\theta.
\]
The equal-centre terms give
\(\sum_h |J_h|\sum_{x,z}K_h(x,z)\psi_W(k)\le M A_0\).
The other terms evaluate on the genuine integer \(k\) as
\(\psi_W(k+s-t)\). Their sum is at most \(D Q_K\), using the
local bound on ordered differences and \(0\le\psi_W\le1\).
In particular this \(D Q_K\) can be replaced by the true sum of
those off-centre weights, evaluated at the original \(k\).
No sign cancellation or independent-endpoint estimate is needed.

## Fixed-height and finite Mellin payoffs

The diagonal must not be deleted from the PSD step. It can be
included in the positive estimates: true \(k\)-pairs with
\(|k|\le W\) number \(\ll H^{o(1)}|A|(1+W)^\alpha\);
after such a pair, one further true root determines the fourth.
Thus \(A_0\ll H^{a+o(1)}\) at \(W\asymp H^\gamma\),
\(a=\alpha(2+\gamma)\). Also \(Q_K\ll H^{o(1)}E(A)\) for the
actual same-stock additive energy including diagonal. This
bounds the original strict window mass from above without
assigning a zero weight to genuine opposite-sign terms.
If \(M\le H^\mu,\ D\le H^d\) and \(E(A)\ge H^\lambda\), then
\[
 \frac{T}{E(A)}
 \ll H^{a+\mu/2-\lambda+o(1)}
       +H^{(a+d-\lambda)/2+o(1)}.                            \tag{2}
\]
Both exponents can be negative when the ordinary separate-window
bound \(H^{a+\mu}/E(A)\) is not enough. For example:

* Full bank, \(\gamma=.12,\ \mu=.06,\ d=0,\ \lambda=.75\):
  the absolute first budget at \(E(A)=H^\lambda\) is
  \(.736666\ldots\), the second \(.728333\ldots\), instead of
  the separate-window first budget \(.766666\ldots\).
* Sparse bank, \(b=.067,\ \gamma=.30,\ \mu=.12,\ d=0,\
  \lambda=.748\): the two corresponding budgets are
  \(.723933\ldots\) and \(.705966\ldots\), whereas the
  separate-window budget is \(.783933\ldots\).

There is also an inverse reading with no bound on \(D\).
If \(T\gg E(A)\ge H^\lambda\) and \(a+\mu/2<\lambda\), then the
off-centre sum at the **actual horizontal differences** is
\(\gg E(A)^2/A_0\), by the preceding Cauchy inequality before
the \(D Q_K\) bound. Its mean under \(K_h/Q_K\) is at least
\(H^{\lambda-a-o(1)}\); it is not enough that collisions occur at
unrelated differences outside these true rows.

Such menu scales are arithmetically possible. For example, spacing
the integer centres \(Cj+j^2\) by \(2W\), with \(C>4M^2\) and
\(1\le j\le M\), makes all nonzero ordered differences unique
and separated by \(2W\). The resulting span is \(O(WM^3)\),
which fits strictly within height \(H\) in both examples. This
is only a menu construction, not a guarantee of any word at
those centres or of coverage by such menus.

For the fixed finite Mellin measure \(dm=H^{-\lambda}dH/H\)
on \(V^c\le H\le V\), the same statement can be normalized by
the genuine \(X_B=D_*+\int_1^V Q_B\,dm\ge1\), where \(Q_B\)
counts strict old-stock words. Use the bound
\(\int Q_K\,dm\ll V^{o(1)}X_B\) from
\(Q_K\ll H^{o(1)}(Q_B+O(|A|^2))\) and \(2\alpha<\lambda\).
For measurable row menus with the same uniform exponents,
integrate \(\sqrt{M}A_0+\sqrt{DQ_KA_0}\); on the second
term take Cauchy before dividing by \(X_B\). This gives
\[
 X_B^{-1}\int_{V^c}^V T\,dm
 \ll V^{-c(\lambda-a-\mu/2)+o(1)}
      +V^{-c(\lambda-a-d)/2+o(1)}
\]
when both margins are strict, pointwise in the actual good bank.
No random denominator is replaced by its expectation. The
hypotheses on \(J_h\) remain unforced, and the general unsmoothed
count is not paid.
