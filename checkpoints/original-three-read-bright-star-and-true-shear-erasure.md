# Three original secant reads on an actual bright star

**Scope.** The checkpoint proves a joint algebraic certificate, a positive
adaptive lower bound when a true angular chart is available, and an exact way
to erase its finite compensator from a positive lag kernel. The existence of
the bright chart used here is supplied in the true near-sixth low-fold model
only; it is not supplied at every super-fifth excess. No upper bound on the
resulting adaptive signed sum, and no unrestricted eighth-moment closure, is
claimed.

## 1. Three genuine secant ratios have generically finite fibres

Use the depressed score \(g(x)=x^3+\kappa x\); pass from the original integer
coordinates as in the two-read checkpoint. Fix two equal-score quartets
\(X,Y\) with total \(Z\) and compare the same target in the orientations
\({\rm id},(12),(34)\). Let \(U=\sum X_j^3,V=\sum Y_j^3\), and put
\[
 R_\sigma=3\sum X_j^2Y_{\sigma(j)}-2U-V,\qquad
 S_\sigma=3\sum X_jY_{\sigma(j)}^2-U-2V .
\]
On the genuine equal-score slice the cubic along the line, after subtracting
the common endpoint score, is
\(h(1-h)[(1-h)R_\sigma+hS_\sigma]\).
Thus \(S_\sigma/R_\sigma\), with \(R_\sigma\ne0\), is a projective
coordinate for the third point, not an unrelated readout.

At \(\kappa=0,\ X=(1,2,3,4),\ Y=(2,3,4,1)\), work modulo 5.
The three \((R,S)\) pairs are \((3,2),(4,2),(1,2)\). Their differential
numerators \(R\nabla_Y S-S\nabla_Y R\) and the row \(\nabla_Y Z\) give
\[
 \begin{pmatrix}
 2&1&0&4\\0&4&1&2\\1&2&0&4\\2&2&3&3
 \end{pmatrix},
 \qquad \det=2\bmod 5 .
\]
In particular the **integer polynomial** determinant is nonzero; the
example is not a theorem in characteristic 5. For any fixed \(\kappa\),
take \(X,Y\) to be the same two permutations multiplied by \(s\).
The leading pure term in the determinant is the verified nonzero
coefficient times \(s^{17}\). The score is \(Z(s)=100s^3+10\kappa s\).
Over the algebraic closure, outside the images of the boundedly many bad
\(s\) (a determinant or an \(R_\sigma\) zero), every \(Z\) has a witness. This
does not claim that \(s\) can always be chosen in the ground finite field.
Discard finitely many fixed characteristics.

The affine hypersurface \(V_Z:\sum_j g(Y_j)=Z\) is absolutely irreducible:
its homogenization has leading section at infinity the smooth Fermat cubic
surface in \(\mathbb P^3\), which is irreducible, and a nonconstant affine
factorization would factor that homogeneous leading form. For the
nonexceptional \(Z\), sources on which the determinant vanishes identically
in \(Y\in V_Z\) form a proper algebraic subset of \(V_Z\) of uniformly
bounded degree. For example, use the monic remainder on division by the
polynomial of \(V_Z\) in \(Y_4\). For any other source, the critical or
pole target locus in \(V_Z\) is likewise proper. Each such exceptional
locus has \(O(q^2)\) field points by the elementary fixed-degree variety
point bound. On the remaining locus a prescribed triple of finite ratios
has at most \(3^4=81\) target residue points: add the three equations
\(S_\sigma-a_\sigma R_\sigma=0\) to the score equation, and use affine
Bézout for the nonsingular isolated solutions. Do not count boundary
components or infer uniqueness of the integer lifts.

Consequently if an old marked cell has raw three-slot residue masses at
most \(L/q^3\) on each shore (normalized), the combined exceptional raw
source/target weight is \(O(L/q)\), and the good true triple of ratios
has mass at most \(81L/q^3\) at each fixed triple after a fixed good source.
This is a smoothness statement, not total variation approximation by the
uniform law. It cannot itself price a strong adaptive phase.

## 2. One actual bright anchor supplies all three real probes on the same old ledger

Let \(F_v(u)=\sum_{x\in X} v_x e(uf(x))\), with a **single** bounded root
mask \(v\), and \(S=f(X)\). Suppose a true angle \(\theta_0\) and angles
\(\theta_a\) for \(a\) in a set \(B\subset\mathbb F_q\), \(|B|\ge q/L\),
all have \(|F_v|\ge n/L\). A mixed chart supplies \(\theta_a\) with its
actual finite and physical retunings. Write the actual real displacement
\(d_a=\theta_a-\theta_0\), modulo 1. No linearity in \(a\) is required.

For old native \(p\), let \(t(P)=f(P_1)+f(P_2)\bmod p\) and let \(z(P)\)
be the exact four-root total. Do not change the old match when putting
three independently chosen displacements in the first three **single**
slots. Write \(w(P,Q)=\prod_j v_{P_j}\overline{v_{Q_j}}\). On the old
unweighted marked equality relation define its complex sum with these
bounded slot weights:
\[
 W_p(a_1,a_2,a_3)=
 \sum_{\substack{z(P)=z(Q)\\t(P)=t(Q)}}
    w(P,Q)e\!\left(\sum_{j=1}^{3}d_{a_j}[f(P_j)-f(Q_j)]\right).
\]
It is nonnegative by its literal cell Gram form. Forgetting the old
\(t\)-partition by Cauchy and using Parseval proves
\[
 W_p(\mathbf a)\ \ge\ \frac1p\int
 |F_v(u)F_v(u+d_{a_1})F_v(u+d_{a_2})F_v(u+d_{a_3})|^2\,du
 \ \ge\ \frac{(n/L)^8}{p\,|4S|}.
\]
For the second step apply evaluation at the one **true** anchor \(\theta_0\)
and Cauchy on the integer Fourier support \(4S\). The three single slots
are essential here: it does not require a cube in the set of bright angles.
In the near-sixth stock \(|4S|\le Ln^2\), the result is \(n^6/(Lp)\) after
enlarging \(L\). It does not assert \(H(d)\approx T_8\).

Let \(\boldsymbol\ell(P,Q)\) be the three readings in §1 on their finite
chart; discard the exceptional original words if their absolute
inventory is \(o(n^6/(Lp))\) with \(L\) enlarged by the indicated chart
losses, or define the reading arbitrarily there and track those words
separately. For a translation \(\mathbf b\in\mathbb F_q^3\), set
\(a_j=\ell_j(P,Q)+b_j\), and in the sum on the same remaining actual words
use the corresponding real phase and the indicator \(\mathbf a\in B^3\).
Denote this genuinely adaptive signed sum by \(J_{\mathbf b}\).
For each fixed physical word, translation is an exact bijection, so
\[
 \mathbb E_{\mathbf b}J_{\mathbf b}
 =q^{-3}\sum_{\mathbf a\in B^3} W_p(\mathbf a)+\mathrm{err},\qquad
 |\mathrm{err}|\le (|B|/q)^3\,(\text{absolute deleted inventory}).
\]
Thus some true fixed \(\mathbf b\) has a large positive real part. This
is a lower bound on an adaptive readout, not an assertion that a particular
preselected translation is large, that the readings are independent of
the original score lags, or that all choices share the same high true
weights. To turn it into a contradiction one would need a saving for this
adaptive phase on the genuine ledger; fixed-angle signed estimates do
not imply it. Random scalar signs followed by the ratio-collision
bound alone meet the natural \(q^{-3}\) squared scale, not a further gain.

## 3. Exact finite-erasure identity for a positive true deep kernel

For clarity isolate a separate algebraic operation. Let \(\rho\) be
a probability on actual integer lags, and let the true angular rows be
\(\xi_b=b/q+\beta(b)/D+\tau(b)/\Lambda\), where \(D\) is an integer.
If
\[
 \mathbb E_{d\sim\rho}\left|q^{-1}\sum_b e(\xi_b d)\right|^2\ge \eta
\]
(the rows may be zero outside an actual chosen bank), write
\(\rho=\sum_\gamma m_\gamma\rho_\gamma\) by the true residue \(d\bmod D\).
The conditional Gram matrix
\(M_\gamma(b,b')=\mathbb E_{\rho_\gamma}e((\xi_b-\xi_{b'})d)\)
has
\[
 q^{-2}\sum_\gamma m_\gamma\sum_{b,b'} |M_\gamma(b,b')|^2\ge \eta^2
\]
by Cauchy and Jensen. In its entry square, \((\beta(b)-\beta(b'))/D\)
vanishes *exactly*. The result is the positive Fourier average of
\[
 \rho'=\sum_\gamma m_\gamma\,\rho_\gamma*\check{\rho}_\gamma
\]
on the pure differences \((b-b')/q+(\tau(b)-\tau(b'))/\Lambda\).
In particular at least \(\gg\eta^2q^2\) pairs have real part
\(\gg\eta^2\) in this Fourier transform. The kernel does not depend on the
particular row bank, and all its lags are genuine differences in \(D\mathbb Z\).
For any \(k\), \(\rho'(k)\le D\|\rho\|_\infty\), since on each occupied
residue the contribution at \(k\) is at most \(\|\rho\|_\infty\).
No minimum conditional mass assumption is needed.

For the critical mixed chart \(D\asymp H\asymp n,\ \|\rho\|_\infty\le L/n^2\),
this pays the finite compensator at the exact cost \(L/n\) for a true
lag atom. The available pure \(q\times H\) Fourier budget is still on the
order of \(Lq\), not \(L\). Two independent erasures with the **same**
real retunings would permit a flat convolution and genuinely improve
that budget. Neither the Gram identity here nor the algebra in §1
supplies this common retuning.
