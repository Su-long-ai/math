# A distinct-dilate receiver with the entire dependent block removed

2026-12-15 UTC. **Conditional global receiver, not a
bound for the remaining covariance.** This uses the
actual extremal-height envelope, positive Fourier
coefficients only where justified, and genuine factors.

Fix \(\beta\in(2/3,3/4)\). With the smoothness cutoff
frozen as in [the primitive envelope](polylog-friable-energy-primitive-envelope.md),
take an extremizing height \(T\) and let \(E\) be its
actual energy. Thus for \(Z\le T\) the full positive
smooth stock at height \(Z\) has energy at most
\(E(Z/T)^\beta\). To test the target, one may assume
a polynomial-sized height and \(E\ge T^\beta\).

Put \(D=T^\gamma\) for fixed \(0<\gamma<1\),
\(U=\mathcal S(yD;y)\cap[D,yD]\), and
\(V=\mathcal S(T/D;y)\).
Every true smooth root at height \(T\) at least \(D\)
has one of these factorizations by the first prime-factor
prefix reaching \(D\). The product inventory has actual
integer support at heights up to \(yT\), with divisor-many
representations. Roots below \(D\) have \(L^4\) norm
at most \(E^{1/4}(D/T)^{\beta/4}=o(E^{1/4})\).
By nonnegative coefficient majorization, the Fourier sum
\(F=\sum_{u\in U}F_u\), \(F_u(\theta)=\sum_{v\in V}e(uv\theta)\),
therefore satisfies \(\int|F|^4\ge(1-o(1))E\).
This is an energy comparison, not pointwise Fourier
monotonicity.

## 1. Remove all large shared multiplier gcds, not just the diagonal

Take \(G=T^\kappa\), \(0<\kappa<\gamma\), or
\(G=T^{o(1)}\) growing fast enough to absorb every fixed
Rankin/divisor subpower loss below. Decompose \(|F|^2\)
as the sum of \(B+C\), where \(B\) retains ordered
\(u,u'\) with \((u,u')\ge G\), and \(C\) the others.
In particular \(B\) contains every repeated multiplier.
Write \(F_g=\sum_{u\in U:g\mid u}F_u\).
The finite Fourier coefficients of \(B\) are nonnegative
and coefficientwise bounded by those of
\(\sum_{g\ge G,\ g\ {\rm smooth}}|F_g|^2\).
Indeed take \(g=(u,u')\) for every marked pair; the larger
sum only adds nonnegative word counts. Parseval and then
Minkowski give
\[
 \|B\|_2\le\sum_{g\ge G,\ g\ {\rm smooth}}\|F_g\|_4^2
      \le E^{1/2}T^{o(1)}
                         \sum_{g\ge G,\ g\ {\rm smooth}}g^{-\beta/2}
      \le E^{1/2}T^{o(1)} G^{1/3-\beta/2}.
\]
For the middle inequality divide all roots by \(g\).
They then have height at most \(yT/g\le T\);
factor multiplicities are uniformly subpower.
The cutoff remains frozen. The last step is Rankin at
\(1/3\), and uses \(\beta/2>1/3\).
Thus \(C\) alone has squared \(L^2\) norm
\(\ge(1-o(1))E\). No assumption about diagonal domination
of individual Fourier values was made.

## 2. The remaining genuine dilate-difference covariance

Let \(r(h)\) be the ordered physical difference count of
the short \(V\)-stock. For a pair \(u,u'\) in \(C\), set
\(g=(u,u')\), \(l=u/g,l'=u'/g\). Then Cauchy on the
actual multiplier pairs followed by real orthogonality gives
\[
 \|C\|_2^2\le |U|^2
       \sum_{\substack{u,u'\in U\\(u,u')<G}}
             \int|F_u|^2|F_{u'}|^2
  = |U|^2\sum_{\substack{u,u'\in U\\(u,u')<G}}
             \sum_{h\in\mathbb Z}r(lh)r(l'h).
\]
The \(h=0\) contribution is
\(T^{2/3+2\gamma/3+o(1)}\), below a putative \(E\)
when \(0<\gamma<\tfrac32(\beta-2/3)\).
Both \(l,l'\) in the other terms are genuine smooth
and at least \(D/G\), with \((l,l')=1\).
The same actual short gap \(h\) ties the two dilates.

For example, let \(P_D\) be the sum of \(r(d)^2\)
on actual nonzero differences having a smooth divisor
in \([D/G,yD]\). Row and column sums of the nonnegative
difference-to-difference pairing matrix are at most
\(D^{1/3}T^{o(1)}\): for fixed \(d=l h\), there are
only divisor-many \(l\); after fixing \(l\) and dyadizing
\(l'\), smooth choices of \(l'\) and of \(g\) cost
at most \((l')^{1/3}(yD/l')^{1/3}T^{o(1)}\).
The same argument with the other index fixes the
column sum. Schur therefore gives the sufficient bound
\(\|C\|_2^2\ll T^{2/3+2\gamma/3+o(1)}+D T^{o(1)}P_D\).
A power estimate \(P_D\ll E(V)D^{-(1-\beta)-\epsilon}\)
would suffice via \(E(V)\le E D^{-\beta}\), but no such
estimate follows from mere marginals or the currently
proved unweighted gap-pair bound.

The row proof discards the exact \((l,l')=1\) requirement;
a more precise mixed covariance estimate could succeed
even if the last sufficient projected-square estimate
failed. The next falsifiable test is an upper with the
same true \(h\) and almost full-height disjoint smooth
ratios, after charging all divisor-owner labels.
