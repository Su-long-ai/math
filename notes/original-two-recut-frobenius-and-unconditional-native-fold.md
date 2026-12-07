# Two physical recuts cannot share a surface; the same-prime crossed upper has no low-genus alternative

**Unrestricted scalar eighth moment OPEN.** This replaces the positive-genus alternative in [the crossed score–ratio theorem, §4](https://github.com/Su-long-ai/math/blob/e4e97de9586efdad05824795ee20c7578b436786/notes/support-crossed-score-ratio-integral-quadric.md). It does not give a nonprincipal lower. The argument uses the exact four integers twice, not two independent samples or two different primes.

Let \(f(X)=X^3+\kappa X,\ A\subset[-M,M]\cap\mathbb Z,\ |A|=n,\ L=M^{o(1)}\).
For an ordered row \(z=(x,y,u,v)\in A^4\), let \(C=f(x)-f(y)-f(u)+f(v)\). Work on \(C\ne0\) with nonzero actual gaps in both pairings and write
\[
 (G_1,R_1)=(f(x)-f(y),(u-v)/(x-y)),\qquad
 (G_2,R_2)=(f(x)-f(u),(y-v)/(x-u)).
\]
The involution \(\sigma:(x,y,u,v)\mapsto(x,u,y,v)\) interchanges them at the very same \(C\).

**Two-curve theorem.** Apart from a set of \(O(1)\) scores depending only on \(\kappa\), for *any* two nonzero complex polynomials \(P_1,P_2\) of respective degrees \(D_1,D_2\ge1\), the original rows at that score satisfying \(P_i(G_i,R_i)=0\) for both \(i\) number at most \(O_\kappa((D_1D_2+L)n)\). The polynomials can be selected anew at each score; no coefficient-height bound is required. At every exceptional score the entire square of the row count is at most \(Ln^4\). Weighted upper bounds with individual row weights in \([0,1]\) follow by domination. Repeated-root/zero-gap cuts in the corollary are made on the genuine rows.

### Proof and exact certificate

Consider the score hypersurface over \(\mathbb C\), retaining the open set of nonzero gaps. Each fixed pair \(G_i,R_i\) has dimension at most one on this open: in the first orientation set \(h=x-y,\ k=u-v=R_1h\). For any \(h\ne0\), both chord scores \(G_1,G_1-C\) are known and each quadratic midpoint has at most two values. The second orientation is identical. Hence either polynomial cuts at most a surface in the three-dimensional score level. This also covers vertical and horizontal image curves; no irreducibility or flatness of the score hypersurface is needed.

Write \(D_z=3z^2+\kappa\), and use coordinates \((x,y,u,v)\). The following two polynomial vector fields preserve \(C\) and the corresponding pair of rational features:
\[
 V=((u+v)D_y,(u+v)D_x,(x+y)D_v,(x+y)D_u),\quad
 W=((y+v)D_u,(x+u)D_v,(y+v)D_x,(x+u)D_y).
\]
For instance the two binary cubic scores have derivative zero in \(V\), and both gaps have the same logarithmic derivative \(-3(x+y)(u+v)\). Suppose an irreducible surface is common to the two pullbacks. Since each pullback has dimension at most two, the surface is an irreducible component of each. In characteristic zero a derivation preserving an ideal preserves its radical and minimal components (equivalently localize at the generic point); thus \(V,W\) and their Lie bracket are tangent there. The minor on coordinates \(x,y,u\) of \((V,W,[V,W])\) must vanish.

The [exact symbolic certificate](https://github.com/Su-long-ai/math/blob/4c63457f9de3370070996c5237cc60f11db95239/experiments/two_physical_recut_frobenius_certificate.py) constructs this minor, divides it in the rational polynomial ring by
\[
                -9D_v (y-u)(x-v)(x+v-u-y),
\]
and calls the quotient \(Z_\kappa\). For \(\kappa=1\), it has degree 6, 45 terms, and \(\gcd(Z_1,VZ_1)=1\) exactly. For \(\kappa=0\),
\[
 Z_0=3(xv-yu)^2(uv+ux+2uy+2vx+vy+xy);
\]
after stripping the square factor the remaining quadratic also has gcd 1 with its \(V\)-derivative. These computations are exact polynomial operations, not evaluations at a set of integers. If \(\kappa\ne0\), scaling all coordinates by a complex square root of \(\kappa\) conjugates the normalized \(\kappa=1\) calculation, including its tangency and gcd claim. Rational coprimeness implies geometric coprimeness here, since a common algebraic factor carries its entire conjugacy orbit.

Call the coprime residual \(Z\). A common invariant surface not contained in the stripped factors must lie in \(Z=VZ=0\). This fixed subset of affine four-space has dimension at most two and bounded degree. An irreducible component of dimension two either has constant score (one exceptional value per component), or meets **each** score in dimension at most one. Lower-dimensional components cannot contain the surface. The number of possible exceptional scores is bounded independently of both chosen polynomials and \(A\).

All stripped factors have an arithmetic price. For \(3v^2+\kappa=0\) choose one of at most two \(v\)'s, then \(u\) among \(n\) choices and solve one binary cubic difference. For its nonzero value the gap is a signed divisor and leaves at most two endpoint pairs per gap; if the value is zero there are at most three such \(u\)'s and \(O(n)\) equal-score pairs. For \(y=u\) (respectively \(x=v\)) the remaining binary sum equals a constant once the repeated root is fixed. Nonzero binary sums have the same divisor bound by oddness of \(f\); their zero-score exceptions cost \(O(n)\). For \(x+v=u+y\) one has \(C=3(y+u)(x-y)(x-u)\), so the three signed divisor factors recover all four roots. For the pure-cube factor \(xv=yu\), away from zero entries write \((x,y,u,v)=(da,db,ea,eb)\) with coprime \(a,b\); \(C=(d^3-e^3)(a^3-b^3)\ne0\) gives \(L\) possibilities by two fixed nonzero binary cubic differences. A fixed zero raw slot is paid as above. Thus the stripped pieces together cost \(O(Ln)\) per nonzero score. Bounding \(U_C\ll Ln^2\) at all scores follows by the binary difference argument with an entire first chord exposed.

After deletion, the intersection has only curves and points. Clearing the two ratio denominators multiplies polynomial degrees by absolute constants. Bézout (equivalently apply proper-component degree bounds on the open) bounds the sum of degrees of the remaining components by \(O(D_1D_2)\). For each curve at least one of its four raw coordinates is nonconstant; slice by its \(n\) actual values. Each slice has at most its degree many points. This proves the two-curve theorem without assuming the image curves have genus zero or rational torsion.

### Consequence at one actual prime

Let \(T=\sum_C m_C^2\ge n^{5+\delta}\) on the original crossed symmetric measure, \(W=\sum_C m_C\le n^4\), \(M\le n^{C_0}\). Assume the raw row weights in the stock used here are invariant under \(\sigma\) (in particular the unrestricted unweighted input, or the identical per-slot product weights). Use symmetric versions of the previously paid binary/zero-norm/axis cuts; drop the bounded exceptional scores and \(m_C<n^{1+\delta/2}\). The remaining mass is \(T-o(T)\). The conclusion is about a newly selected same-prime substock of the original measure, not a previously constrained nonsymmetric two-shore mask.

At a polynomial bank \(p\asymp P=n^\beta\), fix \(0<\eta<1/4\) and \(\beta>0\) sufficiently small relative to \(\delta\). For each thick \(C\) the sampling and integer interpolation of the [crossed construction](https://github.com/Su-long-ai/math/blob/e4e97de9586efdad05824795ee20c7578b436786/notes/support-crossed-score-ratio-integral-quadric.md) gives one polynomial \(P_C(G,R)\) of degree \(D=O(P^{1-\eta/4})\) and log-height \(O(D\log M)\) hitting, as modular zeros, every unit cell heavier than \(m_C P^{-2+\eta}\) at every prime in the bank. Indeed sample \(O(P^{2-\eta/2})\) actual rows, hit all heavy cells with positive probability, then take an integer kernel polynomial using \(>2\) times as many monomials as samples (Siegel's bound). For a row with nonzero exact polynomial evaluation after clearing denominators, at most \(O(D\log M/\log P)\) bank primes divide it. This yields average excluded mass \(o(m_C)\) among the nonzero-evaluation rows.

The old argument needed an alternative on a low-positive-genus component of the exact zero set. Instead let \(B_C\) be *all* exact zeros in the first pairing. Its switched companion \(\sigma^{-1}B_C\) has the same true row mass by symmetry. By the two-curve theorem \(\mu(B_C\cap\sigma^{-1}B_C)\ll (D^2+L)n=o(m_C)\). Hence \(\mu(B_C)\le (1/2+o(1))m_C\). This works directly for the original pairing and all bounded-polynomial heights, not just \(M\asymp n^2\). No geometric alternative remains. For nonsymmetric *unary* weights one instead gets a choice of one of the two pairings retaining average mass from the bounded intersection; do not transfer an already imposed pair condition by this statement.

Prune the heavy cells and the [actual unit flags](https://github.com/Su-long-ai/math/blob/cec6df5bd4271d2e2a0f34f825e049a89cbbc03b/notes/support-native-h-gap-crossed-jacobi.md) unilaterally. Averaging over primes with the true outer weights \(m_C^2\) gives at least one common prime with positive remaining relative row mass. Cauchy, first across scores with these weights and then in the \(p\) possible bins \(a=G\bmod p\), gives \(\gg T/p\) positive eight-root mass. This is the genuine \(p\mid t\) condition in this very pairing. On this same prime and cut, the nonunit \(XY=1\) costs \(O(TP^{-2+\eta})\) by the upper on each inverse ratio cell. Exact \(t=0\) or repeated-root costs \(Ln^5\) are smaller when \(\beta\) is sufficiently small. For \(\chi\ne1\), the actual literal horizontal port \(e_p(\xi H)\chi_p(Hks)\), with the two lower gaps denoted \(k,s\) in the port note, has size
\[
                    O(LT P^{-3/2+\eta})
\]
on this original co-bin, uniformly for the allowed unilateral gauges. This is the native Jacobi convolution norm \(O(\sqrt p)\) times the bounded joint-bin square mass; the additive and other factors are the original separable gauges in the cited identity. Nothing in the proof gives a matching lower for a nonprincipal mode. In particular it is not legitimate to divide the positive \(T/p\) by a guessed number of signs, to retain a different prime, or to replace the selected stock by a previously signed one. **The global scalar theorem remains open.**
