# The absolute short-dilate fourth moment relative to the strict envelope

16 December 2026 UTC. **A relative bound on the whole circle and on
the genuine separated rational receiver**, including arbitrary cofactor
gcds. No assertion that the underlying strict envelope is bounded.
This combines the [distinct-dilate covariance](polylog-friable-energy-distinct-dilates.md)
with the [true strict score and trace](polylog-friable-energy-strict-macromark.md#4-a-single-signed-score-potential-the-complete-projected-traces-pay).
The application is to the [common rational arc receiver](https://github.com/Su-long-ai/math/blob/430a066734d8bb4ccaa7baa93b68bd3734df7c9c/notes/polylog-friable-energy-prefix-common-arcs.md)
and the [large-multiplier decomposition](https://github.com/Su-long-ai/math/blob/430a066734d8bb4ccaa7baa93b68bd3734df7c9c/notes/polylog-friable-energy-prefix-high-multiplier.md).
The estimate below does not need a low-multiplier norm contraction.

## 1. Parameters and actual difference squares

Use the frozen smooth stock \(\mathcal S\) with
\(y\ll(\log X)^{3/2}\) and heights polynomially bounded in \(X\).
Write \(h_B\) for the entire positive smooth part of \(|h|\) at
\(h\ne0\). Use
\[
        \beta=.7498,\qquad\beta_0=.7496,\qquad\gamma=.290 .
\]
Let \(K\ge1\) dominate the signed proper primitive strict
single-score envelope of the strict-score note through the
heights used for the root stock. That is, proper primitive
comparisons with any genuine smooth divisor of one nonzero
literal score, coprime to the four roots and given its
\(\gamma\)-power weight, are bounded in total at height \(H\)
by \(X^{o(1)}K H^\beta\). Counting the largest eligible label
or the sum of eligible labels to this power is equivalent up to
a divisor factor. The [parameters of §8](polylog-friable-energy-strict-macromark.md#8-the-genuine-cross-axis-sector-from-the-full-native-unit-core)
satisfy the genuine primitive pair-trace overlap
\(\beta_0>5/9+2\gamma/3+(\beta-\beta_0)(\gamma+1/3)\).

Write \(r_D(n)\) for the actual positive smooth ordered
difference count through \(D\). We use the *sum* bound
\[
 B_\gamma(D):=\sum_{n\ne0} n_B^\gamma r_D(n)^2
                        \ll X^{o(1)}K D^\beta .                \tag{1}
\]
Indeed at each nonzero difference split its representations
by the actual pair gcd \(j\mid n\), then apply Cauchy over these
divisor-many choices. After division both copies are primitive
pairs at score \(n/j\), so every prime of its smooth part is a
unit on all four new roots. Proper comparisons are paid by
\(K(D/j)^\beta\); each primitive book has \(O(1)\) improper
partners, paid by the primitive weighted pair trace
\(X^{o(1)}K(D/j)^{\beta_0}\). Restoring \(j^\gamma\) is harmless
since \(\beta_0-\gamma>1/3\) and the smooth Euler sum is
subpower. This also proves (1) if the two original pairs have
unequal contents: they were handled by the first Cauchy.
There is no \(n=0\) term in (1). The elementary parts of the
proof below can equivalently keep \(B_\gamma(D)\) as a measured
quantity without invoking the strict-envelope input.

## 2. Aggregate first, and pay for the gcd at the Cauchy step

For \(u\) a genuine positive smooth multiplier through \(U\), put
\[
 F_u(\alpha)=\sum_{\substack{d\le D\\ d\in\mathcal S}}
                     w_{u,d}\,e(ud\alpha),\qquad
 W(\alpha)=\sum_{u\in\mathcal S,\ u\le U}|F_u(\alpha)| ,
\]
where \(|w_{u,d}|\le X^{o(1)}\) are fixed beforehand, possibly
different in each lane. Then
\[
 \boxed{\displaystyle
 \int_0^1 W(\alpha)^4\,d\alpha
 \ll X^{o(1)}\{D^{2/3}U^{4/3}+B_\gamma(D) U^{1-\gamma}\}.}      \tag{2}
\]
The absolute values are **inside** the multiplier sum. This is
not just positivity of a full-circle word count.

First restrict the multipliers to a dyad \(V\le u<2V\), then
split the pairs in \(W^2\) by \(G\le g=(a,b)<2G\). There are
\[
        C_G\ll X^{o(1)}V^{2/3}G^{-1/3}                         \tag{3}
\]
pairs in that bin, by counting the actual smooth gcd and its
two shorter smooth quotients. Apply Cauchy **separately within
each bin** before adding the logarithmically many bins. It
suffices to bound
\[
          C_G\sum_{a,b:\,g\sim G}\int |F_a F_b|^2 .
\]
Set \(a_0=a/g,\ b_0=b/g\). By integer orthogonality and absolute
values on the expanded coefficients, each integral is at most
\[
 X^{o(1)}\left(D^{2/3}
             +\sum_{k\ne0}r_D(b_0 k)r_D(a_0 k)\right).        \tag{4}
\]
The \(D^{2/3}\) term is the real diagonal and costs
\(C_G^2D^{2/3}\) in the previous display.

For the nonzero part use \(2xy\le x^2+y^2\). At fixed \(g\),
the free \(a_0\) menu costs at most \(X^{o(1)}(V/G)^{1/3}\).
But in
\(\sum_{b_0}\sum_{k\ne0}r_D(b_0k)^2\) the other multiplier
\(b_0\) is an **actual divisor** of \(n=b_0 k\), and
\(n_B\ge b_0\gg V/G\). Therefore this entire sum is
\(\ll X^{o(1)}(V/G)^{-\gamma}B_\gamma(D)\).
The same holds with the roles exchanged. Sum the actual
smooth \(g\)'s and restore the color count (3); the nonzero
cost for this gcd bin is
\[
 \begin{split}
 &\ll X^{o(1)} C_G G^{1/3}(V/G)^{1/3-\gamma} B_\gamma(D)\\
 &\ll X^{o(1)} V^{1-\gamma}G^{\gamma-1/3} B_\gamma(D)
 \ll X^{o(1)} V^{1-\gamma}B_\gamma(D).
 \end{split}                                                  \tag{5}
\]
This uses \(\gamma<1/3\). A Cauchy color count over the whole
dyad before classifying \(g\) would lose this last sign at large
\(g\). Summing the bins and then the multiplier dyads by ordinary
Hölder proves (2). In particular there is no need to exclude
equal multipliers, to prune the input cofactor gcds, or to
impose a small-relation hypothesis.

## 3. Separated samples, primitive rational arcs and nonunits

For any circularly \(\Delta\)-separated sample set \(\Theta\),
the very same bound holds for
\[
       \frac{\sum_{\alpha\in\Theta}W(\alpha)^4}
                         {\Delta^{-1}+DU}.                    \tag{6}
\]
Indeed at (4) apply the elementary sampling inequality
\(\sum_{\alpha\in\Theta}|P(\alpha)|^2\le
(\Delta^{-1}+4\pi Z)\int|P|^2\) to \(P=F_a F_b\) of degree
\(Z\le 2DU\). Integrate on disjoint intervals of length
\(\Delta\) about the sample points and bound the sum of the
variations of \(|P|^2\) by \(2\|P'\|_2\|P\|_2\); use Parseval
for the derivative. No comparison of Fourier amplitudes by
coefficientwise inclusion has been made.

In particular take \(Q_0\le q\le\mathcal Q\), all primitive
rational samples \(c/q\), \(Q_0^2\gg DU\). Then
\[
 \frac1{\mathcal Q}\sum_q\frac1q
       \sum_{(c,q)=1}W(c/q)^4
 \ll X^{o(1)}\{ D^{2/3}U^{4/3}+ K D^\beta U^{1-\gamma}\}.      \tag{7}
\]
Here \(c\) runs through one reduced residue system modulo \(q\).
The samples at \(q\asymp Q\) have spacing \(\gg Q^{-2}\),
so (6) costs \(O(Q/\mathcal Q)\) times the right side in each
dyad. A common shift is harmless. Four different positive lane
sums \(W_i\) are handled by Hölder. Any coupled restriction on
the actual four multipliers, even depending on \(q,c\), may be
dropped **after** taking the absolute values in the four
multiplier sums. Thus this includes the direct absolute receiver
with \(q/(q,u_i)>D^{.58}\), and needs no independence of the
four prime palettes. An arbitrary subset of the rational samples
is also allowed.

The fixed-coefficient result covers the original unreduced root
stock without requiring \((d,q)=1\). It extends to a \(q\)-dependent
unit restriction on \(d\), or more generally to any subpower
bounded mask of \((d,q)\), even depending on \(u,q,c\). For each
sample and \(u\), expand the mask by divisor inversion into a sum
of \(1_{m\mid d}\) over \(m\mid q\) with subpower coefficients.
Taking absolute values outside the resulting root sums and using
Hölder costs only divisor-many terms at that sample. For each
fixed smooth \(m\) restrict to \(m\mid q\), or just enlarge back
to the full nonnegative sample sum. In (4) the product degree
is still \(O(DU)\), while dividing \(d\) by \(m\) in both lanes
reduces the integral count to height \(D/m\). Thus (7) sums
with factors \(m^{-2/3}\) and \(m^{-\beta}\), both summable
over the genuine smooth \(m\)'s up to subpowers. The argument
does not allow arbitrary \(q\)-dependent phases on individual
roots unrelated to their gcd.

For \(D=T^s,\ U=T^{1-s}\) the two powers in (7) are
\[
                    4/3-2s/3,\qquad
                    .7498s+.710(1-s).
\]
The second is \(.748208\) at \(s=.96\), \(.7497204\) at
\(s=.998\), and \(.74979602\) at \(s=.9999\). In particular
it is below \(.74979\) for the stated \(s=.998\) rational
receiver with \(D^{.58}<q\le D^{.61}\). The first power is
smaller at these parameters. This pays the total receiver
relative to \(K\) before splitting the multiplier spectrum;
a claim that a particular spectral projection alone is
absolutely dominated by the original root sum would be invalid.

## 4. Exact scope of the residual tilt

For clarity there is also an actual address version. Use the
full positive multiplier-product stock, with nonnegative
subpower weights, and pairs of books
\[
      ad+be=a'd'+b'e'=t,\qquad
      ad\equiv a'd'\pmod S ,
\]
where \(S\le Z\) is smooth and all four products are units
modulo \(S\). Give each \(S\) weight \(S^\gamma\).
Then the sum of the full address squares, **including**
physical diagonals, is at most
\[
 X^{o(1)}\left\{D^{2/3}U^{4/3}Z^{\gamma+1/3}
                   + K D^\beta U^{1-\gamma}\right\}.          \tag{8}
\]
To see this, at each \((S,t,ad\bmod S)\) group its books
by the two multiplier dyads, then by the dyad of their gcd
and the ordered pair \((a,b)\) as before. For unequal
multiplier dyads \(V_1,V_2\) the color count is instead
\((V_1V_2/G)^{1/3}X^{o(1)}\). On the identical-color
comparison one has \(d-d'=b_0 k\), \(e'-e=a_0 k\), and
\(S\mid k\) because the multipliers are units at \(S\).
For \(k\ne0\) retain \(S b_0\mid n=b_0 k\) in the first
square and \(S a_0\) in the second. There are divisor-many
allocations of these actual labels; the weight \(S^\gamma\)
costs at most \(n_B^\gamma b_0^{-\gamma}\) in the first.
Apply Cauchy across the two arrays. The analogue of (5) is
\[
 X^{o(1)}(V_1V_2/G)^{1/3}G^{1/3}
   (V_1V_2/G^2)^{1/6-\gamma/2} B_\gamma(D)
 \ll X^{o(1)}U^{1-\gamma}B_\gamma(D).
\]
If \(k=0\), both books coincide and \(S\) is **not** a divisor
of a nonzero difference. Summing its full smooth menu costs
\(Z^{\gamma+1/3} X^{o(1)}\), giving the first term of (8).

For example \(U=T^{.001},D=T^{.999}\) pays all those labels
through \(Z=T^{.13}\) by a fixed power relative to \(K T^\beta\).
The estimate does not pay the whole large-label diagonal in
the alternate chart. Even a bound on the whole unweighted
absolute receiver does not bound the strict tilted envelope
itself. In particular **the original energy target remains open**.

[Finite integer and sampling regression](../experiments/polylog_friable_absolute_dilation_gram.py)
checks the mixed terms, gcd partition, weighted divisor recovery,
actual address squares, and a separated primitive sample bank.
