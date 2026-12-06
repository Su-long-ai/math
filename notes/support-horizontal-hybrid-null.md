# Conditional true horizontal slope and hybrid tests of that same literal horizontal unit

This strengthens [the exact nonzero-horizontal null](support-horizontal-nonzero-null.md). Write the actual finite word as \(H=Dc\) with \(D=G-S\) and
\(c=(1-uv)/((1-u)(1-v))\), \(u=r/j,v=s/k\). Keep precisely the original exact same-level row measures. On the original live nonzero chart:
* A fixed nonprincipal additive test can be centered even **conditional on the actual pair-dependent slope** \(c\), under arbitrary bounded tests of that slope.
* For every fixed hybrid \(e_q(aH)\chi(H)\) of **this very horizontal value**, at least one component nonprincipal, the centered complete counting norm is \(O(q^{3/2})\).
* At an actual prime-square and primitive additive character, the same complete norm is \(O((q^2)^{3/2})\) by elementary first-digit stationary phase.

The hybrid here is not \(e_q(aH)\chi(V)\) for the literal unreversed checkerboard \(V\). The slope-conditioned bound below is for its stated additive test; no arbitrary nonseparable multiplier is taken in the hybrid result. No scalar lower is constructed.

## 1. An actual slope can be observed before the additive test

For arbitrary bounded \(\vartheta:\mathbb F_q^\times\to\mathbb C\), multiply (1) of the predecessor by \(\vartheta(c)\). In its three-group Fourier expansion the eigenvalue remains zero at the additive score frequency \(\rho=0\), and for \(\rho\ne0\) is now
\[
 q\,\vartheta(\rho/a)A_{\eta,\zeta}(\rho/a)
       -\frac q{q-1}\sum_{c\ne0}\vartheta(c)A_{\eta,\zeta}(c).
 \tag{8}
\]
Away from the two simultaneously principal gap characters this is \(O(q^{3/2})\), since each \(A_{\eta,\zeta}(c)\) there is \(O(\sqrt q)\) by the private-place argument. Instead of falsely applying that assertion to the principal gap block, compress that block as an actual one-dimensional score kernel. Let \(n_c=A_{1,1}(c)/(q-1)^2\ll1/q\). Its kernel in the original coordinate variables is just
\[
 k_0(D)=1_{D\ne0}\left[\sum_{c\ne0} n_c\vartheta(c)e_q(acD)
                 +\frac1{q-1}\sum_{c\ne0}n_c\vartheta(c)\right].
\]
By ordinary \(D\)-Parseval, \(\sum_D|k_0(D)|^2\ll1\). In the original two row measures the largest mass of \(G-S\) is at most the minimum of their largest individual score masses. A given upper score has \(O(q)\) possible raw upper chord residues, since the defining plane cubic is a nonzero polynomial also at score zero. Thus if \(\epsilon_L,\epsilon_R\) bound the needed two-raw-slot atoms, the true bilinear contribution of this principal block is at most \(O(\sqrt{q\min(\epsilon_L,\epsilon_R)})\) by Cauchy–Schwarz, even with arbitrary separately bounded complex unary factors. The high-dimensional part uses the same \(q^{3/2}\sqrt{\epsilon_L\epsilon_R}\) weighted bound as before. Matching extra live masks of the form \(A(E)=B(F)\) are still disjoint blocks for the high-dimensional part, or just absolute submasks for \(k_0\). Extra literal \(\phi\) holes cost \(O(q\min\epsilon)\) once as before.

Consequently the true total variation, **over the actual slope cells \(c\)**, of the difference between a fixed additive horizontal Fourier coefficient and the uniform-nonzero-field coefficient is
\[
 O\left(q^{3/2}\sqrt{\epsilon_L\epsilon_R}
              +\sqrt{q\min(\epsilon_L,\epsilon_R)}\right)
\]
(with the same bounded literal-hole correction). The \(\epsilon_L,\epsilon_R\asymp q^{-7/4}\) choice gives \(O(q^{-1/4})\). In particular an arbitrary **single contiguous horizontal residue arc** may be chosen after observing \(c\): expand its indicator in additive characters on \(\mathbb F_q\), and take as \(\vartheta(c)\) the corresponding (possibly different for each \(c\)) Fourier coefficient. For a single interval in the standard additive ordering the elementary geometric series bounds the coefficients uniformly at frequency \(a\) by \(O(\min(a,q-a)^{-1})\); summing the envelope adds \(O(\log(2q))\). The comparison law gives the arc its actual uniform-nonzero fraction conditional on the given \(c\), with the original slope-cell weight left in place. Similarly any rule assigning at most \(J\) forecast values to \(c\) has error at most \(J\) times the fixed-mode bound, using its \(J/q\) uniform coefficient envelope. This is not a rule allowing arbitrary same-edge \(\vartheta(D,c)\), nor does it force the underlying slope distribution to be uniform.

## 2. One literal horizontal value, with both additive and Mellin characters

Let \(\chi\ne1\) be an arbitrary nonprincipal multiplicative character of \(\mathbb F_q^\times\) and \(a\) any additive frequency. The correct unit null of \(e_q(aH)\chi(H)\) is
\[
 \mu_{a,\chi}=\frac{\mathfrak g(\chi)\overline\chi(a)}{q-1},
 \qquad\mathfrak g(\chi)=\sum_{x\ne0}\chi(x)e_q(x),
\]
with the nonprincipal character zero at zero. This means zero null for pure Mellin \(a=0\). Complete as in the predecessor, and take scores \(D\ne0\), gap ratios \(u,v\ne0,1\), and slope \(c\ne0\). For \(\rho=0\) the eigenvalue of the centered kernel is identically zero. For \(\rho\ne0\), the exact \(D\)-sum at slope \(c\) is
\[
       \mathfrak g(\chi)\chi(c)\overline\chi(ac-\rho)+\mu_{a,\chi}.
 \tag{9}
\]
The last term contributes at most \(O(q^{3/2})\) to a complete eigenvalue by \(|\mu|\ll q^{-1/2}\) and \(O(q^2)\) gap pairs. In the first term, now put \(A=1/(1-u),B=1/(1-v)\), \(c=A+B-1\). The remaining gap sum, up to unit scalars, is
\[
                 \sum_{A,B}f_\eta(A)f_\zeta(B)\,h(A+B-1),             \tag{10}
\]
where \(f_\eta(A)=\eta((A-1)/A)\) at \(A\ne0,1\), extended by zero, and
\[
 h(Z)=
   \begin{cases}
        \chi(Z),&a=0,\\
        \chi(Z)\overline\chi(Z-\rho/a),&a\ne0 .
   \end{cases}
\]
All indicated singular points have zero values. In either case \(\big|\sum_Z h(Z)\big|\le1\): the nontrivial second function is a character of a Möbius transform with the image value \(1\) omitted.

We prove (10) is \(O(q)\), uniformly even in character order. If one of \(\eta,\zeta\) is principal, sum first over its argument; the full \(h\)-sum just given and two omitted arguments give \(O(1)\) for every other argument. Hence suppose both are nonprincipal.

For \(a\ne0\), use ordinary additive Fourier inversion of \(A+B-Z=1\). On nonzero Fourier frequency \(\xi\) we get the product of the two transforms of \(f_\eta,f_\zeta\), the transform of \(h\) at \(-\xi\), and a rank-one linear Artin–Schreier factor. A balanced two-site character can be written as a polynomial Kummer trace with root multiplicities \(1,m-1\), where \(m\) is its character order. Both sites are genuinely ramified. Its normalized Fourier transform is rank two, lisse on \(\mathbb G_m\), with geometric monodromy containing \(\mathrm{SL}_2\) by [Fouvry–Kowalski–Michel, Proposition 3.9](https://arxiv.org/pdf/1405.2293#page=24) and [Katz, ESDE 7.9.4, 7.9.6](https://web.math.princeton.edu/~nmk/wholebookcorrms.pdf). The two-point difference condition is satisfied for \(q>5\), since the two nonzero differences are distinct and each occurs only once. The root multiplicities need not be held constant across \(q\); the rank is two, tame at zero, and the two rank-one infinity parts have slope at most one, by those same local statements. Thus the conductors used here are bounded uniformly. Pullback by \(-1\) and the extra rank-one additive factor do not affect this conductor bound or the following derived-group argument.

For clarity no assumption that the three transforms are independently distributed is needed. Over the geometric connected group, the derived Lie algebra of the threefold representation projects onto \(\mathfrak{sl}_2\) in each factor. By the subdirect-product lemma for simple Lie algebras it is a product of diagonal simple classes across a partition of the three factors. On every diagonal \(\mathfrak{sl}_2\) the two-dimensional representations are standard up to the harmless dual. At least one class occurs an odd number of times, so its tensor power does not contain a trivial representation (its weights in that standard tensor power are all odd). Even a rank-one twist is trivial on the derived group. This proves absence of geometric invariants/coinvariants whether or not some transforms are projectively identified. The sum over \(\xi\ne0\) of the **normalized** product is \(O(\sqrt q)\) by Deligne's curve bound and bounded Euler characteristic. Removing the normalization from three rank-two transforms and dividing by \(q\) in inversion proves the \(O(q)\) claim. The zero-frequency term costs \(O(q)\), even using only two trivial full sums and \(|\sum h|\le1\).

For \(a=0\), the Fourier transform of \(h=\chi\) is a Gauss sum times a nonprincipal Kummer character. The two balanced-site transforms remain rank two. In this case it is necessary to exclude a hidden two-factor matching. Each input \(f_\eta,f_\zeta\) has geometrically trivial inertia at infinity (opposite two finite characters). [Katz, ESDE 7.4.6(1), 7.5.4(7), manuscript pp. 219–222](https://web.math.princeton.edu/~nmk/wholebookcorrms.pdf#page=219) gives for its Fourier transform at zero a single unipotent length-two block, with both eigenvalues \(1\): the invariant space has codimension one, the quotient character is trivial, equivalently the unique size-one infinity block grows by one. Hence neither transform is a dual of the other tensored by the indicated nonprincipal Kummer twist (and a linear Artin–Schreier factor, lisse at zero). Such a twist changes both zero eigenvalues. Geometric irreducibility then excludes invariants in the two-factor product with that rank-one twist. Now there are two factors of \(\sqrt q\) for undoing rank-two normalization and one Gauss factor of \(\sqrt q\); the normalized \(\xi\)-sum is again \(O(\sqrt q)\), and the Fourier \(1/q\) again gives \(O(q)\) in (10). Its zero-frequency term vanishes since \(\sum\chi=0\).

Together (9)–(10) give
\[
 \left\| 1_{\rm live,H\ne0}\big(e_q(aH)\chi(H)-\mu_{a,\chi}\big)
                              \right\|_{\rm counting\ op}
       \ll q^{3/2}.                                                   \tag{11}
\]
Here the displayed complete chart at first excludes the two genuine zero axes and the horizontal denominators. The earlier case \(\chi=1,a\ne0\) is the predecessor. The original weighted bilinear and literal cut bounds there are unchanged, since (11) is on the exact same group and actual same state pushdown and has bounded entries. Thus under true \(q^{-7/4}\) two-slot caps the hybrid discrepancy from this horizontal unit null is \(O(q^{-1/4})\). This also allows a product of one additive horizontal arc and a cyclic Mellin arc of the same horizontal unit, with the usual product of their logarithmic Fourier envelopes. It does not estimate an independent Mellin word \(V\).

## 3. Elementary actual prime-square primitive additive mode

There is a direct upgrade solely for the horizontal additive test at \(R=\mathbb Z/q^2\), if an application supplies actual \(q^2\) raw atoms. Retain the same word and require \(D,c,u,v,1-u,1-v\) all to be units. A primitive \(a\in R^\times\) has zero uniform mean on \(R^\times\). The additive transform over \(D\in R^\times\) is the Ramanujan expression
\[
 q^2\,1_{ac=\rho\ (q^2)}-q\,1_{ac=\rho\ (q)} .
\]
Nonunit \(\rho\) contributes zero. If both gap Mellin characters have conductor dividing \(q\), their level sum \(S(c)\) is constant over lifts of \(c\bmod q\), and the two terms cancel exactly. Otherwise set \(A=1/(1-u)\), \(B=c+1-A\), as over the field, and split the \(A\)-sum by \(A=A_0+q\ell\). If \(\alpha,\beta\in\mathbb F_q\) are the two restrictions to \(1+qR\), the inner \(\ell\)-sum is zero unless
\[
 \alpha B(B-1)-\beta A(A-1)=0\bmod q .
\]
This follows directly by expanding the two unit fractions to their first \(q\)-digits. The polynomial in \(A\) is not identically zero: its leading coefficient is \(\alpha-\beta\); if that vanishes, the linear coefficient is \(-2\alpha c\ne0\) because the two restrictions are not both zero and \(c\) is a unit. There are at most two admissible residue classes and \(|S(c)|\le2q\) for every actual \(c\). Thus each complete mode has size \(O(q^3)\). For a weighted application use atoms on the actual prime-square gap/score states themselves, or require both midpoint sums to be units before using the four-lift pushdown from raw state data: a square equation at a nonunit midpoint can have many prime-square lifts. No second-digit atom, prime-power level selection, or lower is inferred from a first-digit cap.

[Reproducible checks](../experiments/support-horizontal-hybrid-null.js) verify 291,096 exact hybrid Gauss-normalization eigenvalue identities, 132 principal slope-sector checks, and 1,584 prime-square derivative root bounds. Finite arithmetic tests do not certify the geometric monodromy theorem; its hypotheses are checked separately above.
