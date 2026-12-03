# Where a genuine three-versus-three ordinary subcollision must live: an actual minor-arc joint test

**Scope.** This is a necessary condition for the specific obstructing lane of the [near-zero projection](support-projected-literal-subtotal-menu.md), not a bound for all the minor arcs and not the main theorem. It applies to the **actual** selected short chord and the actual six other roots, for any fixed integral cubic; replacing the short chord by two unweighted interval roots is not a legitimate cancellation argument. It is possible to remove the entire classical differenced-cube major-arc region with target-order budget, and even subpowerly many independently specified translates. On the complement excess requires simultaneous large signals at *one and the same cubic frequency*, both for real short pairs and for six real roots with equal ordinary total.

## 1. A true nonnegative six-spectrum with cheap rational coverage

Let \(A\) have \(n\) elements in a positive macroscopic interval \((X,2X]\), with the affine-depressed root coordinates of \(P\) of one nonzero sign. Heights are polynomial in \(n\); write \(n^{o(1)}\) for divisor losses. Let
\[
 S(\alpha,\beta)=\sum_{a\in A}e(\alpha P(a)+\beta a),\qquad
 G(\alpha)=\int_{\mathbb T}|S(\alpha,\beta)|^6\,d\beta
          =\sum_m g_m e(\alpha m)\ \ge0 .
\]
The \(g_m\) are nonnegative true counts: two ordered triples with equal ordinary sum and signed score difference \(m\). We have
\[
 g_0\le n^{3+o(1)},\quad \sum_m g_m\le n^5,\quad |m|\ll_P X^3 .
\]
For the first bound expose the first triple. The ordinary and cubic scores of the second are fixed, so in affine-depressed coordinates the product of its three pair sums is fixed by Newton's identity. All its entries have one sign, thus the product is nonzero, and integer divisors recover the triple at subpower cost (repeated roots are permitted). For the second bound five roots determine the sixth. In particular \(\int G=g_0\).

On the circle let \(\Omega(Q,T)\) be the union of all reduced fractions \(a/q\), \(1\le q\le Q\), with \(\|\alpha-a/q\|\le 1/(qT)\); assume \(T>2Q\) so the arcs are disjoint, with \(0/1\) taken once. Then for every translate \(\Omega+\lambda\)
\[
 \int_{\Omega+\lambda}G(\alpha)\,d\alpha
 \ \ll\ n^{o(1)}\,\frac{Qn^3+n^5}{T}.                                      \tag{1}
\]
Indeed the zeroth Fourier coefficient of the arc indicator is \(O(Q/T)\). At integer \(m\ne0\), summing the integral over the equal-radius arcs with a given denominator gives a factor \(c_q(m)\), the Ramanujan sum. Consequently the coefficient has magnitude at most
\[
 {2\over T}\sum_{q\le Q}{(q,m)\over q}
 \le {2(1+\log Q)\over T}\sum_{d\mid m}1.
\]
Translation only multiplies by a unit-modulus factor. Now sum the bounds against the \(g_m\). This argument does not assume that the selected roots are equidistributed modulo any \(q\).

Let \(\mathcal D\) be any given set of directed true short pairs with \(0<y-x\le J\), with \(|\mathcal D|=K\), and define \(F_\mathcal D(\alpha)=\sum_{\mathcal D}e(\alpha(P(y)-P(x)))\). Choose one orientation (the other gives the complex conjugate). A nonnegative subcount on the eight distinct roots of interest is at most the unrestricted positive integer \(\int F_\mathcal D G\); this follows by orthogonality **on the whole circle**. On any region such as \(\Omega\) we estimate the *actual* absolute correlation, not a larger unweighted chord's absolute value:
\[
 \int_{\Omega+\lambda} |F_\mathcal D|G
 \ll n^{o(1)} K (Qn^3+n^5)/T.                                              \tag{2}
\]
With the critical \(X\asymp n^2,\ J\ll\sqrt X\), use \(Q=\lfloor X\rfloor,\ T=6X\sqrt X\). Even for the trivial \(K\le n^2\), this is \(O(n^{4+o(1)})\). A union of \(L\) supplied translates costs at most \(L\) times (2); the bound is uniform in the translates, though it pays each one. In particular if this projected lane has \(W_3\ge n^{4+\delta}\), any \(L\le n^{\delta-\epsilon}\) leaves at least \(W_3/2\) in the *real part* of the unrestricted true correlation on the complementary frequencies, for large \(n\). This assertion does not assign signed arc weights to individual positive solutions.

The normalizations here coincide with the \(w=1\) differenced-cube dissection in [Brüdern–Rydin Myerson, *Expander estimates for cubes*, equations (1.7)–(1.9) and Theorem 1.2](https://arxiv.org/pdf/2409.16795) ([journal version](https://doi.org/10.4171/JEMS/1768)). Their \(P\) is our \(X\) and their \(H=\sqrt X\). The authors control **all** \(x\in(X,2X],1\le h\le H\) by an envelope with minor-arc baseline \(X^{1+\varepsilon}\); Theorem 1.3 uses additional coprimality. The complete \(w=1\) bound times our \(\int G\) is only \(n^{5+o(1)}\) at the critical scale. It is not an upper for \(|F_\mathcal D|\) on minor arcs, even for pure cubes, and it cannot supply the needed \(n^4\) estimate. Equations (1)–(2) are instead valid for arbitrary actual short-pair selections and also for the nonpure polynomial.

## 2. Simultaneous minor-frequency concentration

After removing the above major regions, suppose the projected count is at least \(W_3\ge n^{4+\delta}\). On the monotone macro a nonzero integral actual difference \(P(y)-P(x)\) has \(n^{o(1)}\) representations: \(y-x\) divides it and the remaining equation is quadratic. Thus \(\|F_\mathcal D\|_1\le\|F_\mathcal D\|_2\le n^{o(1)}\sqrt K\). Since \(\|G\|_1=g_0\), outside the removed arcs there must be *the same* frequency \(\alpha\) at which
\[
 |F_\mathcal D(\alpha)|\gg W_3/g_0,\qquad
 G(\alpha)\gg W_3/(n^{o(1)}\sqrt K).
                                                                            \tag{3}
\]
More explicitly, remove \(|F|<W_3/(8g_0)\) and \(G<W_3/(8\|F\|_2)\) from the complementary integral: each costs at most \(W_3/8\), so absolute correlation \(\gg W_3\) remains on their simultaneous superlevel. Its Lebesgue measure is \(\gg W_3/(Kn^5)\), since \(|F|\le K\) and \(G\le G(0)\le n^5\). The second condition of (3) supplies some \(\beta\) with \(|S(\alpha,\beta)|\ge (G(\alpha)/n)^{1/4}\), by Parseval in \(\beta\). These are not two independently located major values.

When testing the full actual orientation \(\mathcal D=\{x,y\in A:0<y-x\le J\}\), (3) gives another concrete witness. Partition the integer line into adjacent cells \(I\) of length \(J\). For \(B_I(\alpha,\theta)=\sum_{x\in A\cap I}e(\alpha P(x)+\theta x)\),
\[
 |F_\mathcal D(\alpha)|\ll \log(2J)\,\sup_\theta\sum_I |B_I(\alpha,\theta)|^2. \tag{4}
\]
Insert the one-sided finite Fourier kernel \(\sum_{d=1}^J e(-d\theta)\) to test the actual difference; pairs can be in the same or the next cell only. For each \(\theta\), diagonal and adjacent products are bounded by \(2\sum_I|B_I|^2\); the kernel has \(L^1\)-norm \(O(\log(2J))\). Thus on this same minor \(\alpha\) the *actual* root packets have a common linear twist with quadratic mass \(\gg n^{1+\delta-o(1)}\), while the global six-spectrum exceeds \(n^{3+\delta-o(1)}\). The local twist and the global maximizing \(\beta\) need not be identical. For arbitrary chord masks (3), not (4), is asserted.

This narrows the projected arithmetic problem but supplies no upper on that simultaneous minor spectrum. In particular it neither deduces an arithmetic progression from one large value of a sparse sum nor closes the full scalar eighth. The [exact/numerical replay](../experiments/check_support_true_projected_six_minor_farey.js) checks the Ramanujan coefficients against actual translated arcs and the true triple/chord convolution, including the [pure quadratic family](support-three-three-exact-ordinary-short-chord-fixture.md) with a genuine \(3+3\)-plus-short-pair configuration.
