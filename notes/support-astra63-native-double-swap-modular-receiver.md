# Native double-block swap receiver with arbitrary shared source dilation

**Proved upper on the original true octets; no source-menu supply or scalar-moment completion.** This prices an exact field value of the **joint two-block** swap, at the original balanced prime, for every fixed excess. It is not the fixed-harmonic extractor from the [sharp translate theorem](support-astra63-sharp-translates-and-native-swap.md). Its extra freedom is arbitrary shared diagonal dilation separately after all four true source roots, including different physical lifts in one residue class.

## 1. Exact old mark, true input, and conclusion

Normalize a fixed integral cubic to \(g(x)=x^3+\kappa x\), using the [integral affine change](../checkpoints/original-full-swap-native-one-third.md) with a reflection if necessary, so all but boundedly many transformed roots are positive. Here \(X\) below is a feature, and \(A\) denotes the transformed true root set. Every true binary score \(w\) has at most \(L\) representations: if \(w\ne0\), factor \(w=(x+y)(x^2-xy+y^2+\kappa)\) and choose a signed divisor and then solve the quadratic; if \(w=0\), the first factor vanishes for only \(O_f(1)\) pairs on this input and the quadratic part is positive definite up to an additive constant. This takes care of the finite prefix without any exclusion. Let \(p\asymp n\) be typical, \(i=(z,t)\), where \(z=\sum_j g(x_j)\) is the **true integer** score and \(t=g(x_1)+g(x_2)\bmod p\). The complementary score is \(t'=z-t\bmod p\). Both shores use the identical cell \(i\), of original physical multiplicity \(m_i\), and \(W=\sum_i m_i^2\). As usual \(L=n^{o(1)}\) in polynomial height and \(W\ll L(T_8/p+n^4)\).

For each of its two ordered binary blocks put \(u=x_1+x_2,\ r=x_1-x_2\) relative to that block, and \(X=(ur,r)\). The target counterpart is \(Y=(s,-sv)\), where \(v=y_1+y_2,\ s=y_1-y_2\) in its block, still in its original cell. Allow arbitrary invertible matrices \(B_{1,i},B_{2,i}\) over the **old** field, fixed within a cell, and an **arbitrary nonzero diagonal invertible** \(D(P)\) after the four actual source roots. The test is
\[
              \sum_{j=1}^2\big(D(P) B_{j,i}X_j(P)\big)\cdot Y_j(Q)
                                 = c(P) \pmod p                                  \tag{1}
\]
for an arbitrary per-source \(c(P)\). The incidence bound is uniform; “after the roots” may use the whole original data as an early choice, but cannot change within an individual source's target sum. No common coefficient between the two block levels or dependence on a second prime is required. A finite early menu of \(J\) tests costs a factor \(J\).

For these true roots the total absolute count in (1), for any menu size bound \(J\ge1\), is
\[
                              \ll LJ n^2\sqrt W + Ln^4.            \tag{2}
\]
Thus \(T_8\ge n^{5+\delta}\) implies a saving \(LJ n^{-\delta/2}\) relative to the true \(T_8/p\) scale. The result also dominates the signed sum with any bounded physical weights, without pretending that the tested substock has a signed lower bound. Early simultaneous rescalings entirely outside the common diagonal in (1), or arbitrary functions of the target after the source, are not included.

## 2. Geometry of the binary feature and its complete affine equivalences

The binary score equation on \(r\ne0\) is \(u^3+3ur^2+4\kappa u=4t\), whence \(X=(A,B)=(ur,r)\) lies on
\[
                   G_t:\quad A^3+3AB^4+4\kappa AB^2-4tB^3=0 .
\]
For \(t\ne0\) this is geometrically irreducible and has degree five, for \(p>5\). Indeed it is birational off \(B=0\) to \(g(x)+g(y)=t\), and the latter plane cubic has no geometric line factor: a line factor \(x=-\omega y+c\), \(\omega^3=1\), forces \(c=0\) by the coefficient of \(y^2\), then \(t=0\) by the constant. There is no vertical line factor either. Clearing \(B\) introduced no component, since \(G_t\cap\{B=0\}\) is the single point \(A=0\). Target coordinates are obtained by the fixed linear map \(J(A,B)=(B,-A)\).

Every affine equivalence \(G_t\to G_{t'}\) over the algebraic closure is diagonal and has zero translation part. The highest homogeneous part \(3AB^4\) has two different multiplicities 1 and 4, forcing the linear part to preserve each axis. The coefficient of degree four after a translation vanishes only if both translation coordinates vanish. Writing the linear part as \(\operatorname{diag}(\alpha,\beta)\), comparison of the degree-five term and the terms \(A^3,B^3\) gives
\[
         \alpha=\varepsilon\beta^2,\quad
              t'/t=\varepsilon\beta^3,\qquad \varepsilon\in\{1,-1\}.
\]
If \(\kappa\ne0\), comparison of \(AB^2\) additionally gives \(\beta^2=1\).
There are at most six equivalences for each ordered pair of nonzero levels. The underlying raw map on \((u,r)\) is \((u,r)\mapsto(\varepsilon\beta u,\beta r)\), hence a common scalar with optional swap on the two roots. The target equivalences are conjugated by \(J\), so also diagonal and commute with \(D(P)\).

## 3. An absolute deletion that includes scalar relations varying with the cell

The standard old residue collision bound is \(E_p(A)=\sum_{a\bmod p}d_a^2\ll Ln\), where \(d_a\) counts actual roots. For either fixed binary block, the sum over all old cells of squared multiplicities of its ordered residue pair is at most \(Ln^4\): choose both actual prefixes with the two residue matches (cost at most \(E_p(A)^2\)); their true score difference determines the required difference of the two other binary scores, which has at most \(Ln^2\) representations by fixing one other pair and using the binary divisor bound for its mate. The sum of squared multiplicities of the **full** ordered residue vector likewise is at most \(E_p(A)^4\ll Ln^4\). In these statements the numerator is the true old-cohort weighted collision, not an estimate for an independently sampled residue point.

Discard cells with \(t=0\) or \(t'=0\bmod p\), and owners with \(r=0\) (or \(s=0\) on the target) in either block. Their costs are respectively \(Ln^4\) and \(Ln^2\sqrt W\), by the [binary convolution and true-cohort transfer](support-astra63-sharp-translates-and-native-swap.md#full-native-ledger-without-a-global-cap-of-raw-lifts). Discard also source records for which one of the two coordinates of \(B_{j,i}X_j(P)\) vanishes. Per cell each zero is a line of degree-one in that feature plane, meeting its nonlinear \(G_t\) in at most five residue points. The single-block collision bound and Cauchy over old cells pay \(Ln^2\sqrt W\).

Finally discard source owners whose two old raw residue blocks are a common scalar multiple with optional swap, of the form of the geometric equivalences above. In the pure case the scalar \(k\) can vary with the old cell, but satisfies \(k^3=t/t'\) in one fixed orientation; there are at most three possible \(k\)'s per cell. In the nonpure case only \(k=\pm1\) needs removal. To pay this without summing up a factor \(p\) per cell, for fixed \(k\in\mathbb F_p^\times\) let
\[
          b_k(w)=|\{(a,b)\in A^2: a\equiv k b\bmod p,\ g(a)+g(b)=w\}|.
\]
Then \(\|b_k\|_1\le E_p(A)\ll Ln\) by Cauchy in the raw residue counts, and \(\|b_k\|_2^2\le L\|b_k\|_1\) by the true binary divisor bound. The full count of such scaled-block source owners at true level \(z\), summed over its marked \(t\)'s, is at most \((b_k*b_k)(z)\): cross the two original pairs to the two scalar equalities. Thus the sum over \(z,t\) of squared exceptional-cell counts for fixed \(k\) is at most \(\|b_k*b_k\|_2^2\ll Ln^3\). Cauchy over at most three scalars per cell, then summing the \(O(p)\) distinct scalars and the fixed swap options, gives squared bad-cell mass \(\ll Ln^4\). The original signed-stock deletion therefore costs \(Ln^2\sqrt W\). This argument still works when \(z=0\bmod p\) lets one fixed \(k\) serve **several** marked \(t\)'s, since their squared counts are dominated by the square of their summed true inventory.

## 4. Source pairs and exact target residue incidences

Write \(N_j=D(P)B_{j,i}X_j(P)\) for the two normal blocks of a source. If two normals are independent, their equations in (1) intersect in an affine plane \(H\subset\mathbb A^4\). Neither projection of \(H\) to a target feature block can have rank zero because both normal blocks are nonzero. If a projection has rank one, that affine line intersects its \(J G_t\) in at most five points; each preimage in \(H\) is a line mapping injectively to the other block, at most five more points. If both projections are invertible, \(H\) is the graph of a block affine isomorphism. The two target curves in this graph meet in at most 25 points unless it is exactly one of the bounded list of geometric equivalences from §2.

For an exceptional target graph \(Y_2=L_0Y_1\), both source normals obey \(N_1+L_0^{\mathsf T}N_2=0\). Since \(L_0\) is diagonal it commutes with the per-source \(D(P)\), which cancels. This forces the **fixed linear graph**
\(X_1=-B_{1,i}^{-1}L_0^{\mathsf T}B_{2,i}X_2\)
for both sources. Its intersection with the two source curves has at most 25 residue points by Bézout, unless the source graph is itself a geometric equivalence. The latter has been removed in §3.

Proportional full normals are controlled without requiring \(D(P)\) to agree on multiple actual lifts. Given their common four-coordinate ray, both ratios of corresponding block coordinates are fixed. The shared \(D(P)\) cancels in these ratios because the two coordinates in both \(B_{j,i}X_j\) have been kept nonzero. Thus again each such ray can only come from a fixed linear graph between the two source feature blocks; it has at most 25 source residue vectors, since any full curve equivalence was removed. If \(\mu_i(\mathbf r)\) is the source residue distribution normalized by the original \(m_i\), write \(\ell_i^{\mathrm{src}}=\sum_{\mathbf r}\mu_i(\mathbf r)^2\). Split it further into \(\mu_i(\mathbf r,\text{ray})\) to allow different dilations on different lifts. Cauchy in the bounded fibre at each ray, followed by
\(\sum_{\text{ray}}\mu_i(\mathbf r,\text{ray})^2\le\mu_i(\mathbf r)^2\),
bounds proportional pairs by \(O(\ell_i^{\mathrm{src}})\). Both sources lying in any of the fixed bounded exceptional target-graph preimages has the same bound (the square of its total source mass).

Thus only a fraction \(O(\ell_i^{\mathrm{src}})\) of source pairs can have more than 25 common target **residue vectors**, with original physical normalizations on both shores. For a dyad of target residue atoms of multiplicity between \(h\) and \(2h\), let their number be \(R\), actual mass \(U\asymp hR\). Use Cauchy in the \(R\) **distinct** vectors before multiplying by the maximum physical weight \(2h\). If \(\ell_i^{\mathrm{tgt}}\) is the normalized target full-residue collision, the count in this dyad is at most
\[
 \begin{split}
  O\!\left(hm_i\sqrt{R(1+\ell_i^{\mathrm{src}}R)}\right)
     &\ll m_i\left(\sqrt{hU}+U\sqrt{\ell_i^{\mathrm{src}}}\right)\\
     &\le m_i^2\left(\sqrt{\ell_i^{\mathrm{tgt}}}
                                  +\sqrt{\ell_i^{\mathrm{src}}}\right).
 \end{split}
\]
Here \(hU\le m_i^2\ell_i^{\mathrm{tgt}}\). Summing dyads costs a logarithm, and summing cells costs \(Ln^2\sqrt W\), by the full actual residue collision estimates. Adding the preceding absolute exclusions proves (2). No replacement of physical lifts by independent samples is involved.

## 5. Correct Fourier and secant interpretations

For fixed (1) as a reading (no adaptive change with the new Fourier variable) and fixed target weights, take a common \(b\bmod p\) in its additive character. One may choose bounded source weights separately for each \(b\). Jensen across actual sources with weight \(m_i/W\), then Parseval in \(b\) on each source's target reading, gives normalized squared RMS at most \(Ln^2/\sqrt W\): choose \(c(P)\) to be that source's largest absolute positive residue occupancy and use (2), with deletion also included in the count. This gives typical Fourier frequencies, not a bound on a proposed nonzero frequency, and it does not permit arbitrary target weights changing with \(b\).

For the true secants in the two orientations \({\rm id},(12)(34)\), suppose both equations are tested at the **same** prescribed parameter \(\lambda(P)\notin\{0,1\}\) modulo the old prime. In the convention of the [two-orientation decoder](../checkpoints/original-two-true-secant-readings-fifth-scale-decoder.md) their difference is the sum of the two full swap terms \(rs((1-\lambda(P))u+\lambda(P)v)\), where \(\lambda(P)\notin\{0,1\}\); the linear correction in the cubic cancels. In the ratio convention this is proportional to a sum of \(rs(\lambda_* u+v)\), with \(\lambda_*=(1-\lambda)/\lambda\). This is of form (1) with a shared diagonal. Thus a supplied early same-parameter test on the two exact secants has the power-small upper. It does not say that true unknown common parameters are rare **without** such a supplied value, and it does not transfer two different source-prescribed parameters by subtraction: that subtraction leaves an additional term with a raw-target linear coefficient. These distinctions are necessary for the main open problem.

## Finite receipts and independent check

[GitHub Actions run 49115666836, job 151085256521](https://github.com/Su-long-ai/math/actions/runs/49115666836/job/151085256521) passed on `cb62f82849c31dcc63351a14ffec60d199da37e5`. It checked 59,554 occupied rays with varying diagonal choices, 154 geometric equivalences, and 2,157 independent finite plane fibres (observed maximum ten). The explicitly deleted large pure scalar ray contained 100 distinct atoms. On actual integers the enumeration used 44,302 genuine integer-and-old-prime cells, twelve variable scalars, original marked square 1,630,788, and exceptional square 49,198 versus its by-scales majorant 56,502. The analytic-upper line independently audited §§2–5. The calibration is finite and does not certify a scalar eighth-moment bound.
