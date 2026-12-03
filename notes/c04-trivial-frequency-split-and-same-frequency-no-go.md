# C04 checkpoint 39 — split the trivial joint frequency before the same-frequency product

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED spectral decomposition / sharp no-go for multiplying one-port averages. Scalar eighth remains OPEN.

C08 checkpoint 20 writes
\[
\mathcal E_{H,\nu}
=
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|K_{\xi,\chi}\|_{HS}^4,
\qquad
K_{\xi,\chi}=X_{\xi,\chi}DY_{\xi,\chi}.
\]

The joint trivial frequency
\[
\omega_0=(\xi,\chi)=(0,\mathbf 1)
\]
is exactly the positive two-port common-boundary carrier. Hence
\[
\boxed{
\mathcal E_{\rm triv}
=
\frac{\Theta_{\rm all}^2}{p(p-1)}
\ll
M^{o(1)}
\frac{B_t^4J_t^4}{p(p-1)}.
}
\]

On the C08 near-uniform branch
\[
B_t\le n^\varepsilon D_t/n,\qquad
J_t\le n^\varepsilon D_t/n^2,\qquad
p=n^{2+o(1)},
\]
this gives
\[
\boxed{
\mathcal E_{\rm triv}
\ll
M^{o(1)}D_t^8n^{-16+8\varepsilon}.
}
\]
Thus the trivial joint frequency does not contain checkpoint 25's irreducible
\(n^2\) gap.  Up to the arbitrarily small near-uniform slack, it is already at
the collision scale \(D_t^8/n^{16}\).

The missing saving belongs only to
\[
\boxed{
\mathcal E_{\rm nt}
=
\frac1{p(p-1)}
\sum_{(\xi,\chi)\ne(0,\mathbf1)}
\|K_{\xi,\chi}\|_{HS}^4.
}
\]

## 1. Exact trivial-frequency identity

At \((\xi,\chi)=(0,\mathbf1)\), every walk multiplier is 1. Therefore
\[
K_{0,\mathbf1}(a,b)
=
\sum_{W:\partial W=(a,b)}\omega(W)
\]
with the same cross-code inclusion/exclusion already present in the exact
two-port factorization, and C08 checkpoint 20 gives
\[
\|K_{0,\mathbf1}\|_{HS}^2
=
\mathcal F(0,\mathbf1)
=
\Theta_{\rm all}.
\]
Thus
\[
\mathcal E_{\rm triv}
=
[p(p-1)]^{-1}\Theta_{\rm all}^2.
\tag{1}
\]

C03 checkpoint 43 gives
\[
\Theta_{\rm all}\ll M^{o(1)}B_t^2J_t^2,
\]
hence
\[
\boxed{
\mathcal E_{\rm triv}
\ll
M^{o(1)}
\frac{B_t^4J_t^4}{p(p-1)}.
}
\tag{2}
\]

Substituting the near-uniform bounds proves the displayed
\(D_t^8n^{-16+8\varepsilon+o(1)}\) estimate.

## 2. Sharp no-go for multiplying the two one-port averages

Even degree-one relative label fibres do not allow
\[
\operatorname{Avg}(X^4Y^4)
\lesssim
\operatorname{Avg}(X^4)\operatorname{Avg}(Y^4)
\]
over the full common spectrum.

Take only the additive coordinate, let the walk labels be all of
\(\mathbf F_p\), give them equal weight, and set the multiplicative phase to
1.  For fixed first label \(x\) and prescribed relative label \(H\), the
second label is uniquely
\[
y=x-H.
\]
So the fixed-first-walk relative pair degree is exactly 1.

Put
\[
F(\xi)=\sum_{x\in\mathbf F_p}e_p(\xi x).
\]
Then
\[
F(0)=p,\qquad F(\xi)=0\quad(\xi\ne0).
\]
Therefore
\[
\frac1p\sum_\xi|F(\xi)|^4=p^3,
\tag{3}
\]
while for two identical ports
\[
\frac1p\sum_\xi|F(\xi)|^8=p^7.
\tag{4}
\]
The product of the two one-port averages is only \(p^6\), so
\[
\boxed{
\frac{
p^{-1}\sum_\xi|F(\xi)|^8
}{
(p^{-1}\sum_\xi|F(\xi)|^4)^2
}
=p.
}
\tag{5}
\]

The same-frequency loss is exactly one factor \(p\), and it is entirely the
shared trivial frequency.  After removing \(\xi=0\), this example has zero
spectral mass.

Hence neither the C01/C07 fixed-center \(M^{o(1)}\) pair degree nor C08's
one-port averaged \(S_4\) estimate can justify multiplying the two port
averages over the full spectrum.

## 3. Corrected live target

Write
\[
\mathcal E_{H,\nu}
=
\mathcal E_{\rm triv}+\mathcal E_{\rm nt}.
\]

The trivial term is paid by (2) on the near-uniform branch.  The genuine
remaining target is therefore
\[
\boxed{
\mathcal E_{\rm nt}
\ll
M^{o(1)}p^{-1}B_t^2J_t^6,
}
\tag{6}
\]
or any stronger bound at the same scale.

At the incidence floors
\[
B_t\asymp D_t/n,\qquad
J_t\asymp D_t/n^2,\qquad
p\asymp n^2,
\]
the right side of (6) is \(D_t^8/n^{16+o(1)}\), exactly the required scale.

This is not a second projector normalization: the trivial projector has
already been separated and paid.

## 4. What can still prove (6)

The abstract example rules out fixed-pair-degree information alone.  A valid
successor must be false at the trivial frequency but gain on every nontrivial
joint frequency.  Viable mechanisms are:

1. nontrivial-frequency operator norm decay for the native two-port walk-label map;
2. transversality of the two physical ports at the same nontrivial
   \((\xi,\chi)\);
3. a center/row phase forcing the two ports' bad-frequency sets to have
   subpower overlap;
4. a higher-order physical invariant that controls nontrivial spectral
   variance without changing the native two-port \(C_4\).

The next C04 step is (6), not another fixed-label fibre theorem.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
