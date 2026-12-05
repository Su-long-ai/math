# A preassigned short literal horizontal window at every positive excess

This proves a positive supplier on original comparable \((p,t)\) rosters, including the small-excess regime. The supplied window is short by a fixed power of its measuring prime, is prescribed **before** looking at pairs, and can lie strictly above the entire exact horizontal value range. The result does not supply a positive nonprincipal mixed mode, does not fix one value in the window in advance, and does not globally pay CRT name vectors.

## 1. Exact Cayley spectrum for a short interval of genuine horizontal values

Fix \(1/2<\theta<1\), a bank \(q\asymp Q\) of primes, and a single interval of integers \(\mathcal I=H_0+[1,K]\), \(K=\lfloor Q^\theta\rfloor<q\). At each \(q\), delete the at most one member of \(\mathcal I\) that is a nonunit modulo \(q\), writing \(\mathcal I_q\) for the resulting distinct residues. Use the actual horizontal phase and its exact open chart
\[
 {\cal H}(E,F)=\frac{(g-G)(jk-rs)}{(j-r)(k-s)},
 \qquad E=(j,k,g),\quad F=(r,s,G),\quad
 j,k,r,s\ne0,\ j\ne r,\ k\ne s\pmod q .
\]
The field graph of \({\cal H}\in\mathcal I_q\) lives on
\(\Gamma=\mathbb F_q^+\times(\mathbb F_q^\times)^2\), using \(u=r/j,v=s/k\), additive shift \(g-G\), and relative \(x=(1+u)/(1-u),y=(1+v)/(1-v)\). Its degree is \(|\mathcal I_q|(q-2)(q-3)\). As in [the genuine horizontal Cayley calculation](https://github.com/Su-long-ai/math/blob/d6767f4e7a0289df80d31132691378d5e7f63835/notes/support-fixed-horizontal-cayley-spectrum.md), an eigenvalue is, up to the harmless inversion conventions,
\[
 \sum_{\substack{x,y\ne\pm1\\x+y\ne0}}
 \chi\!\left(\frac{x-1}{x+1}\right)
 \psi\!\left(\frac{y-1}{y+1}\right)
 \sum_{\eta\in\mathcal I_q}e_q\!\left(\frac{2\xi\eta}{x+y}\right).
\]
For \(\xi\ne0\) and \((\chi,\psi)\ne(1,1)\), group at \(z=x+y\ne0\). The inner \(x\)-sum of the two multiplicative factors is \(O(\sqrt q)\) by the [one-variable Weil character bound](https://pmc.ncbi.nlm.nih.gov/articles/PMC1079093/): at least one of the nonprincipal factors has a private simple zero or pole. The two pairs of singular points are disjoint unless \(z=0,\pm2\); \(z=0\) is absent, and at \(\pm2\) only one pair collides, still leaving a private root or pole for each nonprincipal factor. Since \(z\mapsto2\xi/z\) permutes nonzero residues, the remaining \(L^1\) sum is \(\ll q\log q\), the geometric-series bound for an interval, with the possible single deletion costing at most \(q\). Thus the eigenvalue is \(O(q^{3/2}\log q)\).

At \(\xi=0\) the multiplicative product separates after subtracting the restriction \(y=-x\). Each individual sum equals \(q-2\) for the principal character and \(-1\) otherwise, while the subtracted restriction gives the same sum for \(\chi\bar\psi\). Hence apart from the constant, the only modes potentially larger than \(O(K)\) are \(\chi\) principal, \(\psi\) principal, or \(\chi=\psi\), with eigenvalue \(O(Kq)\). These are genuine functions of \(k,j,jk\), respectively. Finally both characters principal and \(\xi\ne0\) gives \(O(Kq)\) and lies on the genuine \(g\)-coordinate. The four mentioned exceptional subspaces may all be taken orthogonal to constants.

Let \(a\ge0\) be any unnormalized measure on \(\Gamma\), \(w=\sum a\), and let \(a_\ell(v)\) be its pushforward along \(\ell\in\{j,k,jk,g\}\). Plancherel gives
\[
 \left| {\cal E}_q(a)-
      \frac{|\mathcal I_q|(q-2)(q-3)}{q(q-1)^2} w^2\right|
 \ll \frac Kq\sum_{\ell}\sum_v a_\ell(v)^2
      +q^{3/2}\log q\sum_{c\in\Gamma}a(c)^2,                         \tag{1}
\]
where \({\cal E}_q(a)\) is the oriented true phase-window mass. The \(K/q\) coefficient on the four marginals is important: the eigenvalues \(O(Kq)\) act on coordinate-constant subspaces of ambient fibre size \(\asymp q^2\), so the squared projection norm equals \(\sum_v a_\ell(v)^2/|\ell^{-1}(v)|\), before removing its constant part. There is no artificial \(Kq\) physical marginal cost.

## 2. True rosters and most-prime positivity

Let \(A\) have \(n\) actual roots of height at most \(M\le n^{O(1)}\), and \(f(x)=x^3+\kappa x\) have polynomial-height coefficients. Work in a genuine fixed exact \(t\ne0\) roster of size \(U\ge n^{1+\delta_0}\), \(\delta_0>0\), with original comparable positive atom weights (normalized to a probability \(\mu\)). An already attached old divisor mark \(p\mid t\) may remain fixed; the new \(q\) need not be native. The four slots are actual roots of the two chords, \(j=x-y,k=z-w,g=f(x)-f(y)\), \(t=g-f(z)+f(w)\); exact zero gaps and zero individual scores are not used. Comparability may have an \(M^{o(1)}\) factor. The result is for the original positive row product weights, not for an arbitrary prechosen sparse pair mask.

For \(Q=(\log M)^A\) with \(A>2/(\theta-1/2)\), or for a fixed sufficiently small \(Q=n^\sigma\), and each fixed \(\epsilon>0\), for all but \(o(Q/\log Q)\) of the bank primes, the same weighted actual pairs satisfy
\[
     {\cal E}_q(\mu)\ge (1-\epsilon)\,
          \frac{|\mathcal I_q|(q-2)(q-3)}{q(q-1)^2}.                 \tag{2}
\]
Here \({\cal E}_q\) uses exactly the indicated unit and open gap restrictions, and the real pairs need not be residue-injective. One may additionally omit the \(O(\log M/\log Q)\) primes dividing the actual nonzero \(t\) or any fixed polynomial-height integer attached to the roster. The uniform constants can depend on \(\delta_0,\epsilon,\theta\) and the initial height bounds.

**True marginal estimate.** For each of the four exact integer labels \(j,k,g,jk\), its fixed-value roster fibre is at most \(M^{o(1)}n\). At fixed \(j\) or \(k\), expose the actual corresponding head, determining its mate and the other nonzero exact score. At fixed \(g\), both scores have divisor-many lifts. At fixed nonzero \(jk\), first factor the product and use the fixed-gap bound. Distinct actual values contribute to collisions at \(O(\log M/\log Q)\) bank primes, by the nonzero difference. Hence
\[
 \sum_{q\asymp Q}\sum_v\mu_\ell(v\bmod q)^2
 \ll \log M/\log Q+(Q/\log Q)M^{o(1)}n/U=o(Q/\log Q).
\]
Likewise \(\sum_q\mu\{q\mid jk\}\ll\log M/\log Q\), since each actual gap is nonzero. This allows us to call all but a vanishing fraction of \(q\) **good**, meaning that the nonunit mass and the four marginal square sums are smaller than any prescribed fixed constants (depending on \(\epsilon\)). These are estimates on exactly the original physical weights.

**Small-window failure forces heavy residue support.** Suppose a good \(q\) fails (2). Push forward only its unit rows and split field points into light atoms of weight at most
\[
                 a_q=c_\epsilon K/(q^{5/2}\log q)
\]
and the remaining heavy atoms. The light–light contribution is nonnegative and is bounded by the entire phase-window mass. In (1) for the light submeasure its generic error is at most \(Cq^{3/2}\log q\,a_q\sum a\ll c_\epsilon K/q\), and its marginal error is arbitrarily small compared with \(K/q\) by goodness of the original marginals. Consequently, if the light mass were at least \(1-\epsilon/4\), its own contribution would exceed the assumed failing threshold in (2), after choosing the constants with slack. Since the unit mass is \(1-o_\epsilon(1)\), the heavy support carries at least \(c'_\epsilon>0\) of the original mass. It has size
\[
                 B\ll_\epsilon Q^{5/2-\theta}\log Q.                \tag{3}
\]
This implication is also true for normalized weights with arbitrary identical-residue clones; no sparsity or smallness of the clone tail was assumed.

**A simultaneous three-plane contradiction.** Take \(R=C_\epsilon B\) independent samples from the true original weighted roster. At any failing good \(q\), the expected mass of heavy classes missed by the sample is \(\le B/(eR)\), since one class of weight \(v\) contributes \(v(1-v)^R\). Thus there is one sample for which a fixed positive portion of actual targets see at least a fixed positive fraction of all failing good primes as hits (their complete actual \((j,k,g)\) residue equals a sample anchor). This follows by averaging the number of hits in the bank and using its trivial maximum; repeated sampling with replacement is harmless.

Independently interpolate three nonzero integer polynomials
\[
 F_{jk}(J,K),\qquad F_{jg}(J,G),\qquad F_{kg}(K,G),
\]
each vanishing at the corresponding projection of the **same sample** and of degree \(D=O_\epsilon(\sqrt B)\) and logarithmic coefficient height \(O_\epsilon(D\log M)\). Take more than \(2R\) monomials and use the elementary integer box-pigeonhole proof of Siegel's lemma; the inputs have polynomial height. At a true target meeting many hits, the same distinct primes divide each of its three **exact** polynomial values. Therefore if there are \(\gg_\epsilon D\log M/\log Q\) failing good primes, a positive fraction of true targets lies in the common exact zero set of these three polynomials.

This common characteristic-zero set has dimension at most one: any irreducible hypersurface component over \(\mathbb C\) would divide all three polynomials, and the omitted coordinate in each forces the common factor to be independent of every coordinate, impossible. This is why one interpolates all three two-coordinate projections, not one hypersurface that could contain both bad score axes. In the original affine four-root variety of exact level \(t\), the map to \((j,k,g)\) has at most four complex lifts on \(jk\ne0\), by its two midpoint-square equations. The inverse image there has dimension at most one. Its curve and isolated degrees have total \(O(D^3)\) by Bézout (the fixed \(t\) equation has degree 3 and the pulled-back polynomial degrees are \(\le3D\); ignore components wholly in \(jk=0\)). A nonconstant actual root coordinate on each true curve costs at most \(n\) choices times its degree (each fixed coordinate is a linear slice), yielding \(O(D^3n)\) genuine rows. This is \(o(U/M^{o(1)})\) for the polylogarithmic choice of \(Q\), or for the polynomial choice of \(Q\) with \(\sigma\) small depending on \(\delta_0\). It contradicts the positive retained original weighted fraction.

It follows that the number of failing good primes is \(O_\epsilon(D\log M/\log Q)\). Relative to the whole bank this is \(O_\epsilon(D\log M/Q)=o(1)\) in the stated ranges, because
\[
 D\ll_\epsilon Q^{5/4-\theta/2}(\log Q)^{1/2},
 \qquad 5/4-\theta/2<1.
\]
This proves (2).

## 3. Consequences and exact limits

Take \(H_0\) to be a single predetermined polynomial-height integer exceeding the bound for every absolute exact \({\cal H}\) on its open chart. For each actual hit its prime divides the cleared **nonzero** numerator of \({\cal H}-h\), \(h\in\mathcal I\). For each particular pair and \(h\), only \(M^{o(1)}\) measuring primes are thus possible (boundedly many for polynomial \(Q\)). When two actual records share a physical root, per fixed source and slot there are at most \(M^{o(1)}n\) true opposite rows: fix that root, choose its mate, then read the other nonzero exact score. This costs \(o(K/q)\) in the hard roster for \(Q\) sufficiently small; the positive supplier may therefore be made physically eight-private. Extra pair-dependent multiplicative chart holes at the new \(q\) are **not** paid by this statement.

Across the bank, (2) gives genuine weighted sum \(\gg K/\log Q\) times the squared roster mass. For any fixed global \(h\) a pair receives at most \(M^{o(1)}\) marks, and each \(q\) sees at most one \(h\) in the window. Hence the same true stock at full exponent has many distinct actual \(q\)'s measuring distinct \(h\)'s from this predetermined short range. One may pick a single global \(h\) by averaging, or pick any fixed-length common list of \(h_i\)'s by counting all such sublists on the same atoms; different \(h_i\)'s require different true \(q_i\)'s. This is compatible with choosing a polynomial \(Q=n^\sigma\), so a fixed-length actual prime product can exceed rational height. The resulting prime names are still record dependent. In the polylogarithmic bank, all positive losses in the supplier are subpower but boundedly many names by themselves need not exceed the rational height.

This theorem does **not** assert that a single value specified in advance receives a comparable lower, nor does it assert a nonprincipal character correlation. Its short-window mass is of the expected uniform order. At \(q\nmid t\) the exact full additive word differs by the two known unary terms; the genuine mixed Mellin factor need not be unary on these cells, as shown by the [real same-cell counterexample](https://github.com/Su-long-ai/math/blob/e11edbc39df131cfcbe6bcad10bbfb7ddab14ea4/notes/support-fixed-horizontal-cayley-spectrum.md). The arithmetic name cost and the actual signed-to-positive scalar transfer therefore remain open.


The [all-mode finite regression](../experiments/support-low-excess-short-horizontal-window.js) checks the direct original unit-gap displacement sum against the transformed short-window eigenvalue in 18,708 modes at primes \(7,11,13,17,23\), including a wraparound interval with its zero residue removed and the exact \(2|\mathcal I_q|\) nonexceptional \(\xi=0\) eigenvalues. It checks the finite algebra, not the asymptotic population estimate.
