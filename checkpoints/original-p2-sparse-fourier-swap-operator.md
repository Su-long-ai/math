# A square-root complete native swap operator modulo \(p^2\)

**Proved finite-ring operator, and a conditional original-ledger receiver.** The complete regular swap operator on one actual score class modulo \(p^2\) has unnormalized \(\ell^2\) operator norm at most \(5p\), at every primitive frequency. Its exact first-lift Fourier transform is sparse in both directions. At critical height with the near-sixth low-fold condition one may apply it on actual \(p^2\)-marked integer octets, at \(p\asymp\sqrt n\), to obtain \(Ln^{9/2}\) for arbitrary bounded weights on the two shores. This does not bound the original center; indeed a complete-kernel square-root floor is natural, and this modulus is not the \(p^h\) primitive high-angle graph denominator.

## 1. Complete field base and exact first-lift Fourier

Let \(p>3\), take \(g(x)=x^3+\kappa x\) and an actual score \(t\bmod p^2\) with \(t\not\equiv0\bmod p\). Work on
\[
 S(u,r)=u(u^2+3r^2+4\kappa)=4t\pmod {p^2},\qquad
 u=x+x',\quad r=x-x'.
\]
Keep only field base points with \(r\ne0\) and \(\nabla S\ne0\bmod p\); include **all** their score lifts mod \(p^2\). The map \(v=(r,ru)\) has unit Jacobian there. With \(P=(u,r),Q=(v_0,s)\), the integer complete swap is
\[
                  J(P,Q)=3rs(u-v_0),
\]
equal to \(-3\det(v(P),v(Q))\). For a primitive \(a\bmod p^2\) put \(K(P,Q)=e_{p^2}(aJ(P,Q))\).

For each regular base point \(b\bmod p\), the \(p\) score lifts are \(\widetilde b+p \xi \tau_b\) for \(\xi\bmod p\) and any nonzero tangent vector \(\tau_b\), with one chosen lift \(\widetilde b\). Their \(v\) lifts are \(v(\widetilde b)+p\xi v'_b\), where \(v'_b=dv(\tau_b)\ne0\bmod p\). In each base block \((b,c)\), exact expansion gives
\[
 K_{b,c}(\xi,\eta)
   =e_{p^2}(aJ(\widetilde b,\widetilde c))
              e_p\big(\alpha_{b,c}\xi+\beta_{b,c}\eta\big),\qquad
 \alpha_{b,c}=-3a\det(v'_b,v_c),\quad
 \beta_{b,c}=-3a\det(v_b,v'_c)\pmod p.
\]
Fourier-transform both lift coordinates with the unitary convention. Each \(p\times p\) block has exactly one nonzero entry, of modulus \(p\). At fixed row \((b,\alpha)\) the possible \(c\)'s lie on one affine line in the \(v\)-plane. At fixed column \((c,\beta)\) the possible \(b\)'s likewise lie on one affine line.

The original cubic \(S=4t\bmod p\) is absolutely irreducible: in \((x,x')\) coordinates a nonvertical affine line component \(x'=kx+h\) would require \(k^3=-1,h=0\) and \(t=0\), and no vertical affine line is a component. The transformed curve on \(r\ne0\) has degree at most five, by substituting \(u=L/r\) into \(S\); its equation is
\[
                L^3+3Lr^4+4\kappa Lr^2-4t r^3=0 .
\]
Its image closure contains no affine line: an affine relation \(\alpha r+\beta (ru)=\gamma\) would force a nontrivial degree-two polynomial to vanish on the original irreducible cubic. Thus any affine line contains at most five regular base points of the image, and each such point has one preimage. The Fourier-transformed matrix has row and column absolute sums at most \(5p\). Schur's test proves
\[
                           \|K\|_{2\to2}\le5p.                 \tag{1}
\]
This is an exact statement over the ring, not an invocation of a field square-root estimate for a restricted curve. Its scale cannot improve uniformly: if the regular base curve has \(\gg p\) points, each column has Euclidean norm \(\gg p\).

A separate polygon trace check gives the same scale: in the \(2k\)-cycle, each lift sum vanishes unless the two adjacent base vertices have displacement parallel to the tangent at the middle vertex. Choose two consecutive base vertices, then every subsequent one lies on a fixed affine line and has at most five choices. Thus the even trace is \(\ll 5^{2k}p^{2k+2}\); let \(k\) tend to infinity. Here (1) yields the stronger, structural sparse description.

## 2. Whole near-sixth native book on a square-scale prime

Assume \(M=n^{2+o(1)}\), \(S_0=f(A)\), and \(|kS_0|\le n^{2+o(1)}\) for every fixed \(k\). Take a typical \(p\in[\sqrt n/2,\sqrt n]\), \(D=p^2\asymp n\), and on the original four-root owners use the **true integer score** \(z\) and the actual binary head mark \(t\bmod D\). At every fixed prescribed \(a\in(\mathbb Z/D)^\times\), in fact uniformly with a possibly different primitive numerator in each exact \((z,t)\) cell, the real signed total with arbitrary bounded source and target owner coefficients satisfies
\[
 \left|\sum_{P\sim_D Q} w(P)u(Q)e_D(a_{z,t}J(P,Q))\right|
                               \le L n^{9/2}.                  \tag{2}
\]
There is no claim that the original \(a=0\) obeys (2).

We use the [typical full physical score kernel](original-exact-mixed-combs-and-true-high-digit-supply.md#1-sharp-mixed-windows) of size \(\le Ln^2/D\), and the [actual raw all-grid collision bound](original-critical-all-grids-and-raw-square-lifting.md) at stride \(D\le n\), giving \(\sum_r |A\cap(r+D\mathbb Z)|^2\le Ln\). For the fixed normalized cubic the binary noncentral exact score multiplicity is \(\le L\); the centered score zero can have \(O(n)\) ordered pairs. Exact centered head score zero on either side costs \(Ln^4\): choose the \(O(n)\) zero heads, then at most \(O(n)+Ln^2/D\) opposing heads in that mark, then pay the exact true tail convolution by \(T_4\le Ln^2\). With those deleted, every head mark contains at most \(B_0=Ln^2/D\le Ln\) heads.

For the discarded geometric sectors \(t\equiv0\bmod p\), \(r\equiv0\bmod p\) on either shore, and both target or source score derivatives zero modulo \(p\), the restricted head inventory is \(\le Ln^2/p\). For the first sector use the bounded-degree binary score-zero field graph and the actual raw residue square at stride \(p\); for the second use that square directly. For the derivative sector, the two exceptional raw residues each belong to fixed-size sets, and their pair weight is bounded by a fixed multiple of the same raw residue square. With the opposite mark cap \(B_0\) and the true tail convolution bound \(Ln^2\), these errors cost \(Ln^6/(pD)\le Ln^{9/2}\). This uses actual owner counts, not an enlarged congruence-only octet.

For each remaining cell \(i=(z,t)\), aggregate coefficients at the literal head raw residue pair modulo \(D\), with no cap on how many true owners share a pair. The sum over \(i\) of the squared Euclidean norms of the resulting source coefficient vectors is bounded by
\[
       T_4\left(\sum_{r\bmod D}|A\cap(r+D\mathbb Z)|^2\right)^2
                              \le L n^4 ,
\]
and the target side has the same bound. Indeed this is the count of pairs of actual owners in the same true \(z\) with the same two raw head residues: choose the heads by the two raw collision squares, then their exact head-score difference fixes the tail shift, whose exact convolution is at most \(T_4\). Apply (1) in each cell and Cauchy over the cells to prove (2). No independent replacement of the signed weights or the real displacement is involved.

A hypothetical near-sixth center has \(H(d)/D\asymp n^{5-o(1)}\) at this native mark. The [one-score-tag exact numerator interpolation](original-prescribed-unit-swap-by-exact-native-head-lifting.md) generally forces only that volume divided by the square root of its head width (\(\asymp n^{1/2}\) here), matching the scale of (2), not exceeding it. At \(D\asymp n\) the typical score-collision count is \(Ln\); if relative center retention is needed, trim the heavy score residue classes by count \(Ln/B\) with \(B=n^{o(1)}\), then color the remaining roots and use the same mixed-head/tail Hölder as in that note. No assertion of raw or score injection without this cost is needed for (2). A new gain must use the actual tag/phase shape of the lift Fourier vectors, not just an arbitrary-weight norm improvement or an identification of the high spectral graph with this modulus.

The [finite CI arithmetic](../experiments/original_p2_sparse_native_swap.py) checks the exact Fourier lift identity and both degree bounds on complete regular score fibres; it is not a numerical proof of the asymptotic bound.
