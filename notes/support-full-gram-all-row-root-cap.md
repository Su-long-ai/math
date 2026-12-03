# The all-row cubic full-frequency Gram has linear rooted degree, not just bounded fixed-delta degree

**Immediate consequence.** The superlinear crossed-row fan required by the [Dec 3 main rooted inverse](https://github.com/Su-long-ai/math/blob/56241c9e76282d5b140650cffd0bcaacb63f3da4/notes/integrator-cross-delta-rooted-fan-inverse.md) cannot occur in its stated full \((\gamma,r,s)\) conditional-state kernel. There is no summation cost \(p\) for its union over all \(h\) or all row differences. This settles the root-fan/weighted-unit-kernel bound at the indicated \(n^{-1+o(1)}\) scale. It does **not by itself** identify the original high-direction two-code scalar measure or the restricted dual-frequency projector with this full positive Gram. Do not promote to the scalar \(E_8\) theorem.

## 1. Count the union before specifying the output row

Use the already-corrected [full-frequency equations (8)–(17)](https://github.com/Su-long-ai/math/blob/68d90e442907b819cb004c4e6ce1588e759e4b76/checkpoints/c01-full-frequency-fixed-delta-scaled-gram.md). For one modulus \(p>3,\ p\nmid a\) and \(P(X)=aX^3+bX^2+cX+d\), set
\[
 T(x,y)=P(x)+P(y),\quad
 \Phi(x,y)=3a(x^2+y^2)+2b(x+y).
\]
Every input \(e\) determines \(C=T(U_0)=T(V_0)\) and \(K=\Phi(U_0)\Phi(V_0)\). Every genuine output is an **ordered** pair \(U,V\) of ordered true-root pairs satisfying
\[
 T(U)=T(V)=C,\qquad \Phi(U)\Phi(V)=K .
\]
Here \(U=(u',v), V=(v',u)\) are the output roles of that note. The output row and \(\delta\) are computed from the four output residues, not additional indices. These implications use the actual \(\gamma\)-sum; the shared \(r,s\)-equations alone do not give the common \(C\).

Let \(R\) be the reduction of the original roots, \(|R|\le n\). With \(C\) fixed, \(\#\{U\in R^2:T(U)=C\}\le3|R|\): choose the first coordinate, then solve one nonconstant cubic. For any additional fixed \(L\), the subset with \(\Phi(U)=L\) has size \(\le6\), even over the algebraic closure. Indeed the two homogenized equations of degrees 3 and 2 have no common point at infinity, since \(x^3+y^3=x^2+y^2=0\) has no nontrivial solution in characteristic \(p>3\); a common curve would meet the line at infinity. Apply Bézout. This holds also for \(L=0\), with no generic-Jacobian proviso.

* \(K\ne0\): choose \(U\) in at most \(3|R|\) ways. Then \(\Phi(V)=K/\Phi(U)\) and \(T(V)=C\) give at most six choices for \(V\). Thus \(\le18|R|\) output tuples across **all** \(h\).
* \(K=0\): at least one pair has zero potential. Choose that pair from its at most six simultaneous solutions and the other among at most \(3|R|\) score pairs. The union of the two choices of zero endpoint has size \(\le36|R|\).
* The same proof with input and output interchanged gives the reverse bound. In particular there are at most \(36n\) distinct incident row differences on either side even if some literal roots reduce to the same residue. If the statement counts literal physical tuples (not distinct row colours), insert the appropriate lift multiplicities: for maximum residue multiplicity \(\mu\) the bound \(36n\mu^4\) suffices; choosing one literal root first can save one factor. On the usual injective or subpower-lift core this is \(O(nM^{o(1)})\). No result for unrestricted multiplicity in a different height regime is implicit.

This simple count is possible because we **stop requiring a fixed \(h\)**. It invokes neither the fixed-\(\delta\) degree 108 times \(p\) nor an independence hypothesis between the two old shared frequencies.

## 2. Original row normalization and the repeated-scaling exception

For the simple support matrix \(K_{e,e'}=1_{e\sim e'}u_{e,e'}\sqrt{\omega_e\omega_{e'}}\), \(|u_{e,e'}|\le1,\ \omega_e=1/(n^2N_{g(e)})\le n^{-2}\), both absolute row and column sums are \(\ll n^{-1}M^{o(1)}\); Schur gives that same \(\ell^2\) operator bound. This is exactly the unit-entry matrix of the main rooted inverse. The conclusion is stable on physical restrictions and after adding unit-modulus phases. It does not allow arbitrary coherent multiplicity in one entry.

For an unnormalized sum over actual \(\lambda\in\mathbb F_p^*\), inspect both scaled equations:
\[
 \Phi(U_0)=\lambda\Phi(V),\qquad \Phi(U)=\lambda\Phi(V_0).
\]
If at least one of the four potentials is nonzero, an admissible \(\lambda\) is unique, including the one-zero-pair cases. If all four vanish, every \(\lambda\) works. For this double-zero part there is a separate bound on its **original scalar bilinear mass**, with \(\omega_e\omega_{e'}\) and bounded individual phases, without averaging in \(\lambda\). There are at most \(2|R|\) possible \(C\): first choose one root in a zero-potential pair, then the second solves a quadratic with nonzero leading term. For one such \(C\) there are at most \(6^2\) double-zero ordered states on either side. Thus
\[
 \sum_{e,e',\lambda}^{\rm all\;four\;zero}\omega_e\omega_{e'}\ 
 \le 2n(6^2)^2(p-1)n^{-4}M^{o(1)}
 \ll p n^{-3}M^{o(1)}.
\]
Consequently for \(p\le n^{2+o(1)}\) this mass is also \(\ll n^{-1}M^{o(1)}\). The nonzero part is controlled either by the preceding Schur bound tested against \((\sqrt{\omega_e})_e\) of squared norm \(\sum_e\omega_e\le1\), or by summing the positive original atoms. A fixed dyadic \(N_g\asymp G,N_h\asymp H\) only reduces the simple-support Schur upper to \(O(n^{-1}M^{o(1)}/\sqrt{GH})\). Do not infer the same arbitrary-vector Schur bound for an entry carrying \(p-1\) accumulated zero-mode copies: the last argument uses the physical scalar weights, not a worst-case eigenvector. No change to \(P\)'s constant derivative convention, no artificial Mellin normalization and no trivial-character cancellation have been assumed.

## 3. What the integrator must still link

A nonempty cross-\(\delta\) obstruction in another operator would now certify that operator differs in at least one material way from this full Gram. Check which of \(\gamma,r,s\) are actually unrestricted before orthogonality, how averaging/restricting/weighting a Fourier hyperbola acts, whether a projection discards its phases only by a valid positive quadratic comparison, whether the states remain on the true low-lift core and whether an extra scalar factor in \(p\), window count, or tensor realignment remains. A coordinate-by-coordinate majorant of a signed restricted Gram's off-diagonal entries does not follow by adding frequencies. No general scalar closure, no unnormalized arbitrary-vector repeated-zero bound, and no lift-free arbitrary-height assertion.


**Concrete operator-ordering check.** In [A01's native three-code dual-hyperbola identity, equation (18)](https://github.com/Su-long-ai/math/blob/research/a01-signed-dispersion/notes/a01-modular-three-code-dual-hyperbola.md), the quartic expression uses
\[
 p^{-3}\sum_{\lambda,\gamma,r,s\ne0\ {\rm on\ the\ hyperbola}}|\widehat f(\gamma,r,s)|^2\,|\widehat f(\gamma,\lambda r,\lambda^{-1}s)|^2
\]
(with the native \(\gamma\) convention). Its bilinear input is \(b=f*\widetilde f\), not \(f\): the physical carrier now has **four** states and the \(\gamma\)-sum equates two differences of pair codes, not four absolute pair sums \(C\). Expanding a restricted nonzero axis also gives an identity minus its zero-mode contribution, not just a pointwise equality indicator. Even for an abstract single Dirac at \((C,A,B)\) with \(AB\ne0\), the all-frequency bilinear sum of transforms at the two scales survives only \(\lambda=1\), whereas the corresponding product of squared moduli is identically one at all scalings. This is not an arithmetic counterexample; it locates the lost factor. To use the linear-root proof on the true A01 scalar one must apply or replace it on difference-code states, with their genuine weights and diagonal subtraction. This independent negative check is why the rooted inverse is closed as stated but the scalar theorem is not.

[Exact finite regression](../experiments/check_support_full_gram_union.js) enumerates every original row, ordered physical state, partner and Mellin scaling for three small inputs, including \(b\ne0\), one-zero states, and genuinely repeated all-zero scalings. It compares a literal \(\lambda\)-loop to the product-code decoder, checks the original normalized masses and the two uniform count bounds. Remaining work is the original operator placement, not another bound at fixed \(h\).
