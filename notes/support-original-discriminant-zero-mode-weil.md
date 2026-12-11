# The constant-term-zero Fourier mode of the original discriminant sign

The sign kernel, not the irreducible-type indicator, has a power-saving bound in its constant-term-zero Fourier mode on the actual fixed cubic-score graph. On that mode the unnormalized norm is \(O(p^{11/6})\), with a matching-scale lower bound \( \gg p^{3/2}\) for the natural conjectural exponent, not \(p^2\). This makes this mode power-small on the original signed stock even at arbitrarily small fixed moment excess. This note **does not** extend the estimate to the nonzero modes.

## 1. Exact restricted kernels

For \(p>3\) translate the variable, divide the fixed cubic by its nonzero leading coefficient, and subtract its constant to write it as \(x^3+\kappa x\). On an actual fixed true score, the monic quartic
\(X^4+aX^3+bX^2+cX+d\) has
\(c=ab-a^3/3-\kappa a/3+c_0\), with \(c_0\) common. The translation only conjugates the coefficient graph; the discriminant sign is invariant under it. Write the kernel on this graph as
\(K((a,b,d),(a',b',d'))=\chi(\operatorname{Disc}((a-a')X^3+(b-b')X^2+(c-c')X+(d-d')))\), including homogeneous binary degeneracies; \(\chi(0)=0\).

Let \((u,v,r,j)\) be dual coordinates in that order, \(\psi(t)=e^{2\pi i t/p}\), and let \(m\) be the ambient unnormalized transform divided by \(p^2\). The [ambient secant/tangent identity](../checkpoints/original-quartic-difference-discriminant-fourier-and-square-sieve.md) gives \(+1\) on rational open secants to the dual twisted cubic, \(0\) on its tangents and the curve and zero, and \(-1\) elsewhere. The following explicit formulas also specify all degenerations:

* \(j=0,r\ne0:\ m=\chi(4ur-3v^2)\). The two finite sites have opposite weights, with sum \(v/r\) and squared difference \(4u/r-3(v/r)^2\). If \(j=r=0\) the frequency lies on the infinity tangent and \(m=0\).
* \(j\ne0,W=jv-r^2\ne0:\quad m=\chi((ju-3rv+2r^3/j)^2+4W^3/j^2)\). Solve the recurrence \(v=S r-Pj,\ u=S v-P r\) for the sum \(S\) and product \(P\) of the two sites; the discriminant is \(((ju-rv)^2-4(ru-v^2)W)/W^2\). The displayed completed-square sign is **plus**.
* \(j\ne0,W=0:\ m=1\) unless \(u=r^3/j^2\), when \(m=0\). These are the open finite/infinity secants and their point on the curve.

The \(d\)-convolution splits orthogonally into \(j\). Apply the unitary Fourier transform in \(b\) inside each block and use \((a,s),(a',s')\) for the new row and column labels; this \(s\) is a Fourier variable, not the fixed true score. At \(A=a-a'\ne0\), its exact entry is
\[
 \psi(-rA(a^2+aa'+a'^2+\kappa)/3)\sum_{u\in\mathbb F_p}m(u,v,r,j)\psi(Au),
 \quad r=(s-s')/A,\quad v=s-ra.
\]
Indeed the two \(b\)-Fourier sums pin \(v+ra=s,\ v+ra'=s'\); the overall normalization \(p^{-2}\) cancels the multiplier's \(p^2\). At \(a=a'\) there is no entry unless \(s=s'\), when the entry is \(\sum_{r,u} m(u,s-ra,r,j)\).

Therefore for \(j=0\) the entry vanishes if \(a=a'\) or \(s=s'\); elsewhere it equals
\[
 G_p\chi(S)\psi\left(-S(a^2+aa'+a'^2+\kappa)/3+
               3(as'-a's)^2/(4S)\right),\qquad S=s-s',
\]
with \(G_p=\sum_x\psi(x^2)\) of modulus \(\sqrt p\). Extending this formula to \(a=a',s\ne s'\) adds an operator of norm at most \(p\): for each fixed \(a\) the kernel in \(s\) is \(G_p\chi(S)\psi(-S(a^2/4+\kappa/3))\), a convolution with Gauss Fourier eigenvalues. The term \(\kappa S/3\) is also just an input/output modulation for the whole extended operator.

For \(j\ne0\), off the \(a=a'\) diagonal and the exceptional \(W=0\), the inner sum is a usual Kloosterman sum times a unit phase (write \(y^2=x^2+C\), so \((y+x)(y-x)=C\ne0\)). It is \(O(\sqrt p)\); on \(W=0\) it has modulus \(1\). At \(a=a',s=s'\), each \(r\) with \(W\ne0\) contributes \(-1\), and an exceptional \(r\) contributes \(p-1\). There are at most two exceptional \(r\) because \(W=j(s-ra)-r^2\). This diagonal is \(O(p)\). These entry bounds alone do **not** improve the ambient \(O(p^2)\) operator bound on these modes.

## 2. The zero mode is a sum of finite Weil operators

In the extended \(j=0\) kernel keep \(s,s'\ne0\), split their square classes, and lift each class by \(s=\epsilon h^2,\ s'=\epsilon' h'^2\), \(\epsilon,\epsilon'\in\{1,\nu\}\), with \(\nu\) nonsquare. Write \(x=ha,\ y=h'a'\) and \(t=h'/h\). This is a two-fold lift with the usual even constraint \((h,x)\sim(-h,-x)\); bounded constants suffice when restricting back. After dropping the separable \(\kappa\) term, both the phase and sign factor depend only on \(t,x,y\), so multiplicative Fourier transform in \(h\) splits the block into one-dimensional character choices \(\vartheta\). For \(\epsilon=\epsilon'=1\) the phase is
\[
 L_t(x,y)=-\frac{1-t^2}{3}(x^2+xy/t+y^2/t^2)
             +\frac{3}{4(1-t^2)}(t^2 x-y/t)^2
          =A_t x^2+B_txy+C_t y^2 .
\]
For general square classes, over an algebraic closure replace \(t\) by \(\sigma t\), \(y\) by \(\sigma y\) with \(\sigma^2=\epsilon'/\epsilon\), and multiply the entire phase by \(\epsilon\). This is only an algebraic verification of the formulas and dominance; the actual phase and its matrices remain over \(\mathbb F_p\), using the original expression. Multiplying a phase by \(\epsilon\) conjugates the matrices by \(\operatorname{diag}(1,\epsilon)\); the input rescaling is one fixed right multiplier \(\operatorname{diag}(\sigma,\sigma^{-1})\).

If \(B_t\ne0\) the unitary kernel \(p^{-1/2}\psi(L_t(x,y))\) is, up to a unit scalar, the finite Weil representation evaluated at the matrix sending \((y,-\partial_y L_t)\) to \((x,\partial_x L_t)\). This follows directly from its intertwining property for translations and modulations, or from the [finite Weyl model of Gurevich–Hadani, §1.1, arXiv:math/0610818v2](https://arxiv.org/pdf/math/0610818). In the base case the matrix is
\[
 M(t)=\begin{pmatrix}
 (5-2t^2)/(t(t^2+2)) & 6t(1-t^2)/((t^2+2)(1+2t^2))\\
 2(t^2-1)/t & t(5t^2-2)/(1+2t^2)
 \end{pmatrix}\in SL_2.
\]
The scalar of the Weil representation, the multiplicative character, and \(\chi(S)\) may all be put into a coefficient of modulus one. There are \(O(1)\) missing ratios from \(B_t=0\); each has norm at most \(p^{3/2}\) by its rank-one quadratic block and the ratio permutation in \(h\). The \(S=0\) block is zero. Terms with exactly one of \(s,s'\) zero form one block row or column of \(O(p)\) quadratic operators with nonzero mixed coefficient, each of norm \(p\) after the Gauss factor. By block Cauchy–Schwarz these terms cost \(O(p^{3/2})\). The extended \(a=a'\) correction was paid above.

## 3. Independently weighted cubic convolution saving

It remains to bound \(U=p^{-1}\sum_t w_t\rho(M(t))\) uniformly for \(|w_t|\le1\), including the other square-class matrices. Here \(\rho\) is the true unitary finite Weil representation, not a projective choice across products. It has no invariant vector: invariance under quadratic upper or lower unipotent chirps requires support at zero in the position model, and the usual Fourier element does not fix that line. Every nontrivial representation dimension is \(\gg p\), e.g. [Tao, Proposition 1.2 and (2.4), arXiv:1212.2586v2](https://arxiv.org/pdf/1212.2586).

The rational map
\[
        (t_1,t_2,t_3)\longmapsto M(t_1)M(t_2)^{-1}M(t_3)
\]
is dominant and generically finite of bounded degree, uniformly outside finitely many primes. For a small rational check, reduce at \(p=13\) and specialize \((2,3,4)\). In the basis of entries (11,12,21) of a traceless tangent matrix, after left logarithmic differentiation and conjugating by \(M(t_1)^{-1}\), the three columns up to a minus sign in the middle are
\[
       (11,6,7),\qquad(12,1,11),\qquad(12,1,9).
\]
Their determinant is \(5\pmod {13}\). All denominators are nonzero there. The same conclusion for the other square classes follows via the invertible change of parameter, conjugation and constant right multiplier above. More explicitly, the nonzero Jacobian locus has excluded set \(O(p^2)\) by the degree bound and finite-field polynomial root count. On this locus each fibre is bounded by a constant via Bézout: its points are isolated and nonsingular in a three-coordinate chart of \(SL_2\), and three fixed-degree entries suffice there; a bounded number of standard coordinate charts covers the group.

In \(UU^*U\) the omitted triples therefore cost \(O(p^{-1})\) in operator norm, and the remaining weight at each group element is \(O(p^{-3})\) in absolute value. With counting normalization, group Plancherel gives a bound \(D^{-1/2}|SL_2|^{1/2}\|\mu\|_{\ell^2}\ll p^{-1/2}\) on every nontrivial constituent for this good part; complex coefficients are allowed. Since \(\|UU^*U\|=\|U\|^3\), \(\|U\|\ll p^{-1/6}\). Restoring \(p\) from each quadratic Fourier block and \(p\) from summing \(t\) proves
\[
                         \boxed{\ \|K_{j=0}\|\ll p^{11/6}\ } .
\]
The finitely many small or denominator primes are covered by enlarging the absolute constant. This is a bound for the **whole** modular fixed-score graph in the zero mode, so no splitting-frequency or uniform-root assumption is hidden.

There is already a \(p^{3/2}\) obstruction to a stronger zero-mode exponent on the full graph. In the original \(a,b\) basis of the zero mode use the all-one vector. At \(a'\ne a\), the cone condition is a quadratic in \(t=(b-b')/(a-a')\), with discriminant \(5a'^2-4aa'-4a^2-4\kappa+12b\). The row sum of the centered cone obstruction is \(p\) times a quadratic character sum over \(a'\ne a\) up to a unit sign. On the \(p\) rows \(b=2a^2/5+\kappa/3\), this quadratic has zero discriminant in \(a'\), so the sum has size \(p-O(1)\) for \(p>5\). These rows alone give norm ratio \(\gg p^{3/2}\). They do not give a \(p^2\) obstruction, and this particular lower statement is not restricted to split labels.

## 4. Original stock consequence and limits

For the actual integer quartets at a common integer score, with arbitrary separate bounded shore gauges, let \(N_{\text{score},a,b}\) be the unweighted number folded on \(a,b\bmod p\) after the fixed variable depression. The squared norm of either zero-mode projection is at most \(p^{-1}\sum N_{\text{score},a,b}^2\) (it is exactly that for unit positive gauges). The actual unweighted fold includes all modular \(d\)'s; it is **not** the equal-polynomial self. The two affected exact integer moments can equivalently be read before the depression after excluding primes dividing its fixed denominator. If a true pair has a nonzero integer defect in either lower raw moment, at most \(O(1)\) primes in a polynomial-size dyad divide both; the actual integer triple-moment self is \(L n^4\) by the weighted degree-three Vinogradov restriction bound (apply it in a containing interval and use an \(\ell^2\) coefficient supported only on the actual roots). For the external theorem see [Bourgain–Demeter–Guth, Theorem 4.1](https://arxiv.org/pdf/1512.01565), in its discrete restriction form. Consequently the dyad average absolute zero-mode contribution to the original signed cut is
\[
                       \ll L(P^{5/6}n^4+T P^{-1/6}) .
\]
Here \(L=M^{o(1)}\) in the polynomial-height setting. Exact integer moment self and modular collisions have been accounted for separately; this applies to gauges chosen with the prime and score as before. In all the prior small prime windows it is power-small for any fixed positive excess, and even up to \(P<n^{6(1+\delta)/5-\epsilon}\) at \(T\ge n^{5+\delta}\).

No bound on the sum of all nonzero modes follows. A term using only an averaged constant coefficient is not the original unaveraged Legendre symbol. In particular, nothing here changes the original threshold for the rationally reducible or prescribed-field sieves, and even the rational square-class threshold does not change without nonzero-mode control or a different positive detection. The unrestricted cubic eighth moment remains open.

Independent exact cyclotomic coefficient checks and the mod-13 Jacobian certificate are in [the regression](../experiments/support-original-discriminant-zero-mode-weil.mjs). The tests include actual distinct split quartets grouped by their true finite-field cubic score, both pure and nonpure; finite calculations are checks of the identities, not a proof of a spectral asymptotic.

## 5. Nonzero modes: exact area covariance, not an asserted norm saving

For the Fourier coordinates \(x=(a,s)\), \(y=(a',s')\), put \(D(x,y)=as'-a's\). In any \(j\) mode and for \(h\in\mathbb F_p\), the simultaneous affine change
\[
 T_h(a,s)=(a-2h,s+jha-jh^2)
\]
sends the pinned \((r,v)\) to \((r+jh,v+2hr+jh^2)\). The dual translate of \(u\) is \(u+3hv+3h^2r+jh^3\), by translating both twisted-cubic sites. Substituting in the exact formula in §1 gives
\[
 K_j(T_hx,T_hy)=\psi(hD(x,y)+G_h(x)-G_h(y))K_j(x,y)
\]
with \(G_h(a,s)=h(2as-j(a^3+\kappa a)/3)+h^2(-s+2ja^2)-3jh^3a\). This also holds on the diagonal (zero with \(a=a',s\ne s'\); on the actual diagonal its dependence on \(W\) is unchanged). Consequently Schur twisting a block by the area phase \(\psi(hD)\) preserves its spectrum. The same holds after removing the entire diagonal.

In particular averaging a cyclic trace over this single parameter restricts it exactly to polygons with zero signed area, **without altering the block**. For \(j\ne0\) the off-diagonal block \(\widetilde K_j\) has the exact checks
\[
 \operatorname{tr}(\widetilde K_j^2)=p^3(p-1)^2,\qquad
 \operatorname{tr}(\widetilde K_j^3)=2p^3(p-1)(p-2).
\]
For the cubic trace, zero-area triples with distinct vertices lie on a nonvertical line of the \((a,s)\)-plane (vertical off-diagonal entries are zero). On a line \(s=ra+v\), \(W\) is constant, and the \(a\)-dependent phase in §1 is a removable gauge. Thus the line restriction before diagonal deletion has circulant eigenvalues \(p m(u,v,r,j)\). The diagonal to delete *in this line formula* is \(\sum_u m(u,v,r,j)\), not the diagonal of the unrestricted two-dimensional block. For \(W\ne0\), write \(z=1+\chi(-W)\) for the number of roots of the dual quadratic in \(u\); then the line sum of cubes is \(2p^3-3p^2z-2p\), and the sum of squares is \(p^2(p-z)-p\). For \(W=0\) these are \((p-1)-(p-1)^3\) and \(p(p-1)\). There are exactly \(p\) such lines for each \(W\), and \(\sum_{W\ne0}z=p-1\), proving both identities. For the square trace no area averaging is needed: each distinct nonvertical pair determines its line.

Thus \(\|\widetilde K_j\|\gg p^{3/2}\) also in every nonzero mode, merely by Frobenius over dimension \(p^2\); adding the \(O(p)\) diagonal preserves that lower scale. This does not show \(p^2\) sharp. Just imposing area zero in a higher trace does not suffice by a trivial absolute estimate. A usable next upper would need substantive signed cancellation on the area-zero polygons, or a different spectral mechanism that is effective on the full fixed-score graph. The [area regression](../experiments/support-original-discriminant-nonzero-mode-twist.mjs) checks covariance entrywise, the trace laws, and reports explicitly nonrigorous finite power-iteration lower estimates.

A natural lower scale also survives restricting the **whole** sign matrix to actually split, distinct-root modular quartets, without assigning arbitrary coefficient labels. Among the \(\binom p4\) split quartics, some modular cubic-score bin has \(\gg p^3\) distinct coefficient labels. For each one of these rows and any \(a',b'\), the singularity condition on \(d'\) has at most two solutions if \(a'\ne a\), because its leading quadratic coefficient is \(-27(a-a')^2\). If \(a'=a,b'\ne b\), it instead has at most one solution, from the nonzero linear coefficient \(-4(b-b')^3\). If \(a'=a,b'=b\), allow every \(d'\). Thus each row has \(O(p^2)\) singular entries in the entire graph, also in that split restriction. Its sign matrix has Frobenius norm \(\gg p^3\) and operator norm \(\gg p^{3/2}\). This is a genuine split-label modular lower, not a \(p^2\) counterexample, not a lower for each Fourier mode after splitting restriction, and not a construction of a polynomial-size integer quartet fibre.

## 6. The genuine sixth-trace phase and its degenerate face

For \(j\ne0\), the nonzero blocks are unitarily equivalent when \(j\) is multiplied by a fourth power: scale the depressed raw variable, hence the four quartic coefficients by the four matching powers, then shift \(b\) by a constant to absorb the induced change in \(\kappa\). The sign of a cubic discriminant is unchanged by this scaling. The coefficient of \(d\) scales by the fourth power. Thus a bound
\(\sum_{j\ne0}\operatorname{tr}(\widetilde K_j^6)\ll p^{13-\eta}\)
with a fixed \(\eta>0\) would suffice for a (possibly small) power saving on **every** nonzero mode, since each nonzero fourth-power class has at least \((p-1)/4\) members. Removing the \(O(p)\) same-\((a,s)\) diagonal is harmless for that objective.

On the area-zero cyclic words of length six, set \(A_i=a_i-a_{i+1}\), \(S_i=a_i+a_{i+1}\), \(Q_i=a_i^2+a_i a_{i+1}+a_{i+1}^2+\kappa\), \(r_i=(s_i-s_{i+1})/A_i\), \(v_i=s_i-a_i r_i\), \(W_i=jv_i-r_i^2\), with indices cyclic. All \(A_i\ne0\) when a non-diagonal factor is nonzero. Closure gives \(\sum A_i r_i=0\); area zero is precisely \(\sum A_i S_i r_i=0\), by substituting \(s_i=s_1-\sum_{k<i}A_k r_k\) into \(\sum A_i v_i\). These are two independent linear constraints on \(r\) except when the \(a_i\)'s alternate between two values. That exceptional case alone costs \(O(p^{11})\) per \(j\) by the six pointwise \(O(\sqrt p)\) entry bounds and the \(O(p^2)\) choices of alternating \(a\)'s.

Representing each Fourier entry by its exact single Kloosterman parameter \(t_i\ne0\), including \(W_i=0\), the complete cyclic phase is
\[
 \sum_i A_i\left(
    t_i-\frac{W_i^3}{j^4t_i}
        -\frac{2r_i^3}{j^2}
        -\frac{3S_i r_i^2}{2j}
        -\frac{Q_i r_i}{3}\right).
\]
Here the uncompleted phase was \(\sum A_i[u_{0,i}-r_i Q_i/3+t_i-W_i^3/(j^4t_i)]\), with \(u_{0,i}=3r_i v_i/j-2r_i^3/j^2\); telescope \(\sum A_i r_i s_i=\sum A_i^2 r_i^2/2\) for the displayed form. All dependence on common vertical shift \(s_1\) is in the \(W_i\), each of which shifts by \(j s_1\). When their six intercepts are distinct, a one-parameter complete Kloosterman correlation has square-root cancellation by the private tame-unipotent singularities and the connected \(SL_2\) group, as in the related [thin-frame Gram argument](support-original-thin-raw-sum-s3.md). One such saving does not reach the proposed sixth-trace bound, and correlated repetitions must still be charged.

There is an exact obstruction to the simplest multivariate Newton-nondegeneracy argument. Assign \(r\) weight one, each \(t_i\) weight three, and \(s_1\) less than weight two. The highest face of the cyclic phase (in one common denominator model) is
\[
          \sum_i A_i\, (t_i-r_i^3/j^2)^2/t_i .
\]
In particular \(t_i=r_i^3/j^2\) is a whole critical locus, not an isolated artifact; for generic \(a_i\) there are \(r\) with no zero coordinates on the four-dimensional constrained plane. Even if \(s_1\) has weight two, at \(s_1=0,t_i=r_i^3/j^2\) the \(s_1\) derivative is a multiple of \(\sum A_i r_i=0\), so the corresponding boundary remains critical. The simultaneous affine covariance may be used to normalize a slope, but this alone is only a symmetry, not extra cancellation. Any determinant/Deligne argument must resolve this face (and the related partial faces) or use cancellation across the actual \(a_i\)'s. No full nonzero-mode norm bound is claimed here.
