# Isolated angular spectra supply signed short axis-mode books

This is an angular *lower* and a geometric separation from fixed rectangles. It uses all actual roots at the residues of each chart. A book chooses two chords with the same nonzero coordinate displacement along its prescribed axis; the separation of the chords can be oblique. It is not a count of axis-aligned rectangles.

Let \(p\asymp n\) be an old prime, and use the notation \(F,G,T,H,\lambda\) of the [aggregate isolation argument](support-astra63-aggregate-isolation-all-native-colours.md). Assume its aggregate isolation and \(T\ge n^{5+\delta}\), and retain any real \(d\) with \(H(d)\ge T/n^{o(1)}\). Suppose the maximum number of actual roots in a score residue is subpower. This extra assumption is imposed on the same alphabet used for isolation; one cannot discard roots from it afterward and assume isolation persists.

For either book one can choose a specified ordered chart of residues
\[
 \Omega=\{c+\alpha i+\beta j:\ 0\le i,j<h\}\subset\mathbb F_p,\qquad
 h^2=p/n^{o(1)},
\]
with \(\alpha,\beta\) units and no nonzero \(\alpha u+\beta v=0\bmod p\) in \(|u|,|v|\le2h\). The charts can coincide or differ. Choose the horizontal direction in each (interchanging \(\alpha,\beta\) also works) and a Fejer width \(J\asymp h/4\). There is a proper signed original octet stock \(\gg H(d)/(p^2 n^{o(1)})\), on the same \(d\) and \(0\ne v\in p\mathbb Z\), with product weights of modulus at most one determined by their two short axis displacements. This is a factor of order \(p\) larger than a \(T/p^3\) lower for fixed rectangles but it has weaker geometry.

## 1. Arithmetic masks have short Fourier \(\ell^1\) norm

For any axis-parallel subrectangle \(M\) of one chart, let \(m=1_M\) be its mask on \(\mathbb F_p\) and use \(\widehat m(k)=p^{-1}\sum_x m(x)e(-kx/p)\). Then
\[
                        \sum_{k\bmod p}|\widehat m(k)|\le n^{o(1)} .
\]
Indeed \(|\widehat m(k)|\le p^{-1}\min(h,\|k\alpha/p\|^{-1})\min(h,\|k\beta/p\|^{-1})\). Two distinct sampled lattice points \((k\alpha,k\beta)\bmod p\) cannot be within coordinate distance \(2h\) on the torus of integer side \(p\): rotate their short difference to obtain the forbidden \(\alpha u+\beta v=0\). The box \(\|k\alpha/p\|\le 2^s/h,\ \|k\beta/p\|\le 2^t/h\) therefore contains \(O((p/h^2)^2 2^{s+t})\) sample points by packing, with the same bound up to constants for the first dyadic bin. Multiplying by the displayed Fourier bound and summing dyadically gives the claim.

## 2. Signed Fejer positivity along a chosen single axis

For a real \(\theta\), put \(g_r=\sum_{f(x)\equiv r(p)}e(\theta f(x))\). Its unnormalized Fourier vector consists of the actual \(F(\theta+k/p)\) (up to choice of sign). At a point of the isolated set \(E\) from the color argument, write \(g_r=c+\eta_r\), \(c=F(\theta)/p\). The Fourier vector of \(\eta\) has zero central coordinate and fourth power sum at most \(n^{-\gamma/2}|F(\theta)|^4\).

Crop to the full chart mask \(m\), so \(z_r=m(r)g_r\). For \(|u|<J\), write
\[
 C_u(\theta)=\sum_r z_{r+\alpha u}\overline z_r.
\]
The overlap of the two chart masks is a true subrectangle of size \(\ge h^2/2\) (the no-short-relation hypothesis precludes wrap between coordinates). Expand
\[
 C_u=|c|^2|\Omega\cap(\Omega-\alpha u)|
                 +(\text{two linear terms})+C_u^e,\qquad e_r=m(r)\eta_r.
\]
Each linear term is at most \(n^{-\gamma/8+o(1)}|F(\theta)|^2/p\) in modulus: use the short Fourier \(\ell^1\) bound of the overlap mask, \(\|\widehat\eta\|_{\ell^4}\le n^{-\gamma/8}|F|\) in unnormalized convention, and \(|c|=|F|/p\). This bound is uniform in \(u\). The quadratic terms are not bounded individually, but with the real triangular weights \(w_u=(1-|u|/J)_+\) they satisfy \(\sum_u w_u C_u^e\ge0\), by the ordinary nonnegative Fejer polynomial on that axis.

The zero mode obeys \(|C_0|\le Ln\). On a genuine bright isolated endpoint with \(|F|^2\ge n\lambda/n^{o(1)}\), it is power-small relative to the coherent main weighted sum \(J h^2 |F|^2/p^2\), since \(J\asymp\sqrt n/n^{o(1)}\) and \(\lambda\ge n^{1/2+\delta/2}\). Cauchy therefore proves the pointwise nonnegative wave lower
\[
   Q_\Omega(\theta):=\sum_{0\ne u} w_u|C_u(\theta)|^2
                   \gg \frac{J G(\theta)}{p^2 n^{o(1)}} .
\]
The weighted sum of the \(C_u\)'s is real by symmetry. This argument uses genuine signed Fejer positivity before squaring and does not claim each individual axis displacement is coherent.

## 3. Actual paired same-displacement chords

The overlap of the two isolated bright endpoint sets retains \(H(d)/L\) in true \(G(\theta)G(\theta+d)\)-mass, by the earlier Cauchy isolation argument and the usual bright cutoff \(|F|^4\ge H(d)/(O(\int G))\). Its \(p\) native translates are disjoint. Each \(Q_\Omega\) has period \(1/p\), because a fixed \(C_u\) acquires only the phase \(e(j\alpha u/p)\) under a native shift. Hence
\[
 \int Q_{\Omega_1}(\theta)Q_{\Omega_2}(\theta+d)\,d\theta
                 \gg J_1J_2 H(d)/(p^3 n^{o(1)}).
\]
With \(J_i\asymp h_i=p^{1/2}/n^{o(1)}\), this has the asserted size. Expanding a book gives two true chords with the same native score colour \(\alpha u\) and the same chosen coordinate displacement. Their displacement difference in score is the actual \(v\), divisible by \(p\). The phase of the paired books is exactly \(e(-dv)\).

For completeness, remove coincidences at cost at most \(Ln^2J_1J_2\). For one within-book repeated vertex and fixed nonzero displacement \(u\), each companion has at most \(L\) true roots in its prescribed residue, so its entire wave has modulus at most \(Ln\). Sum over \(u\), and use \(\int Q_{\Omega_i}\le LnJ_i\), from the true nonzero chord multiplicity, to delete both within-book defects, including their product. In the remaining books, for fixed \(v\) and fixed literal root in a specified slot, choosing \(u\) and its physical mate costs \(LJ_i\), and the remaining pair is prescribed by a nonzero true score difference and costs a subpower. A shared vertex between books is thus removed absolutely at \(LJ_i\) times the other book's total coefficient mass, at most \(LJ_j n^2\). Centers are at most \(Ln^2J_1J_2\) by the same single-book \(L^2\) chord bounds. Their ratio to the displayed lower is \(\ll L n^2p^3/T=n^{-\delta+o(1)}\). This leaves all eight actual roots distinct.

The geometric weakening is essential in the present proof: fixing the repeated horizontal displacement does not force the other coordinate difference to be purely vertical, and a separate receiver must handle that freedom. Also the average along one axis does not supply a bounded menu of particular displacements.


## 4. A controlled exactly-one-per-residue chart, without transferring isolation

The maximum-load condition above can be removed for typical \(p\), and one can arrange at most one chosen actual root per score residue while retaining the same \(H(d)/(p^2 n^{o(1)})\) conclusion. This is a controlled choice, not a claim about an arbitrary externally supplied thinned alphabet.

Choose a sufficiently slowly growing subpower \(D\), large relative to all displayed subpower tolerances and the chart area loss. Let \(A_{\rm bad}(p)\) consist of the roots in native score residues containing more than \(D\) other literal roots (adjust \(D\) by one in the thinning denominator). The true nonzero score-divisor average bounds the proportion of primes at which a specified root is bad by \(n^{o(1)}/D\); mark that one literal root in the positive eighth moment expansion. Markov gives \(\|F_{\rm bad}\|_8^8\le T D^{-1/2}\) for typical \(p\). A weight \(0\le W(r)\le1\) on native residues cannot increase this last moment.

Independently at each remaining residue, choose each actual root with probability \(1/D\), and choose no root with the remaining probability. Fix a chart and its axis and let
\[
 W(r)=\frac1J\sum_{u} w_u m(r)m(r+\alpha u),
 \qquad 0\le W(r)\le1 .
\]
There are only finitely many such fixed masks in the argument. For each one, the error between the chosen weighted \(F\) and \(D^{-1}\) times the light-alphabet weighted \(F\) has expected eighth power norm \(O((n/D)^4)\). Indeed at each angle it is a sum of independent bounded centered variables over residues, with total variance at most \(n/D\); expanding the eighth moment leaves only terms with at least two occurrences of each distinct residue. A single choice therefore achieves this bound up to a constant for all the masks. This is power-small compared with \(T/D^8\). The same choice works for all relevant \(d\) because these are unshifted \(L^8\) estimates.

To rerun the actual Fejer argument, keep the *original* \(F\) and isolate its original \(g_r=c+\eta_r\); do not assert that the chosen alphabet is isolated. Its cropped phase vector is
\[
  m g_{\rm chosen}=\frac{c}{D}m+
      m\left(\frac{\eta-g_{\rm bad}}{D}
                   +g_{\rm chosen}-\frac{g_{\rm light}}{D}\right).
\]
The weighted quadratic residual is still nonnegative by the Fejer argument. The two linear terms coming from \(\eta/D\) still satisfy the rectangle Fourier bound, with the extra \(D^{-2}\) scale from the coherent coefficient \(c/D\). For the other errors, **sum the linear terms over \(u\) first**: by symmetry \(w_{-u}=w_u\) the resulting two sums test precisely the fixed weight \(W(r)\) above. For the discarded wave with this weight, the bound \(\|F_{\rm bad,W}\|_8^8\le TD^{-1/2}\) permits deletion of only small true \(|F|^8\)-mass to ensure \(|F_{\rm bad,W}|\le D^{-1/32}|F|\). Likewise the weighted thinning error is smaller than \(|F|D^{-1-1/32}\) off a power-small true \(|F|^8\)-mass. Take \(D\) larger than the chart subpower area loss so that these linear errors are negligible against the coherent Fejer sum; Cauchy again preserves the true \(H(d)\)-mass of both endpoints. The zero displacement still costs at most \(n\), whereas the coherent average is at least \(n^{1+\delta/2}/n^{o(1)}\) on the bright band.

The rest of the argument now applies with \(|F|/D\) in the coherent lower, producing \(H(d)/(p^2D^8n^{o(1)})\), which is the same stated subpower scale. The chosen paths use only literal roots from the original alphabet, now with at most one per native score cell. No claim is made that this controlled thinning preserves the isolated sum of native shifted correlations of the chosen alphabet itself.
