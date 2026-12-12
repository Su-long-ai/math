# A changing modular curve menu lifts to true source-dependent curves

**A whole-stock true receiver, not an assertion that the scalar moment supplies the curves.** The modular curves, their defining coefficients, and even the actual accepted targets may all change with the prime. The ambient coordinates can be the original raw roots or the original scores. No second-order polynomial identity is inferred merely from the scalar equality.

Fix an integer coordinate reading of a genuine target quadruple \(Q\), written \(Y(Q)\in\mathbb Z^4\), of height at most \(M^C\) for fixed \(C\). We use ordinary raw coordinates \(Y(Q)=Q\), or genuine scores \(Y_j(Q)=f(Q_j)\). In the score case each exact reading has at most three true inverse roots. For every complete ordered true source quadruple \(P\), let \(\mathcal T_P\) be its actual target set at the same exact scalar score. It can also be any fixed actual positive subroster of that set, chosen independently of the checking prime. Let
\[
             T_*=\sum_P |\mathcal T_P|,\qquad
             \mathcal P=\{\text{\(K\) distinct checking primes}\}.
\]
For each \(P,p\), suppose a chosen subfamily of the **same \(\mathcal T_P\)** reduces inside a union of at most \(J\) algebraic sets of dimension at most one and total degree at most \(D\) *per member*, in \(\mathbb A^4_{\overline{\mathbb F}_p}\). Here \(D\) is fixed, and total degree is the sum of the degrees of all irreducible components, including isolated points. Curves can be chosen after seeing every source, with arbitrary prime-dependent coefficients. Suppose the original captured mass, averaged over \(p\), is at least \(\alpha T_*\), \(0\le\alpha\le1\).

For a large enough fixed integer \(\ell\) depending only on \(D\), put
\[
                     H=D(\ell+1),\qquad h=H+1,\qquad
                     H<\binom{\ell+2}{2}.
\]
One may take \(\ell=2D\). For a nonzero integer minor of an \(h\)-row array of our degree-\(\ell\) lifted coordinates, let \(B\) be a uniform bound on the number of its prime divisors in \(\mathcal P\). Its height is \(M^{O_{C,D}(1)}\), so \(B=O_{C,D,\kappa}(1)\) for primes \(\ge M^\kappa\), and \(B\ll_{C,D}\log(3M)\) for arbitrary distinct primes. We get the actual inequality
\[
       \boxed{\quad
             \left(\frac{\alpha}{J}\right)^{h}
               \ \le\ \frac{B}{K}+\frac{C_{C,D}h n^5}{T_*}.
             \quad}                                                     \tag{1}
\]
In particular for \(M\le n^{C_0}\), \(K\ge n^\eta\) with fixed \(\eta>0\), and \(J=n^{o(1)}\), a bank-average capture \(\alpha=n^{-o(1)}\) can only occur on stock of size \(n^{5+o(1)}\). This works at a subpower captured fraction and does not assume the same fraction is accepted by every prime.

## 1. The bounded-degree modular curve has small evaluation rank

For one \(P,p\) select the largest actual captured part in a single member of the menu, losing at most \(J\) on average while keeping the degree fixed. Let \(v_\ell(Y)\) be the full integer evaluation vector of monomials of total degree at most \(\ell\), including \(1\). On the selected part the rank of these evaluation rows modulo \(p\) is at most \(D(\ell+1)\).

Here is a direct explanation of the rank bound. Pass to the reduced projective closures of the geometrically irreducible curve components over \(\overline{\mathbb F}_p\). A projective integral curve of degree \(d_0\) has
\(\dim H^0(C,\mathcal O_C(\ell))\le d_0\ell+1\): intersect with a general hyperplane not containing the curve, giving a zero-dimensional scheme of length \(d_0\). Multiplication by its linear form and restriction of sections show the dimension grows by at most \(d_0\) per step from \(H^0(C,\mathcal O_C)\) of dimension one. The affine degree-\(\ell\) evaluations factor through restrictions of homogenized forms. Isolated points each cost one. Summing over the components, even if several contain the same tested point, gives the bound. Rank of an evaluation matrix in \(\mathbb F_p\) is unchanged on passing to its algebraic closure.

## 2. Adapting both curve and actual target set to the prime does not stop lifting

Fix a source with \(|\mathcal T_P|>0\). Let \(\mu\) be the uniform probability on its actual targets, and let \(\alpha_P\) be the mean captured fraction over \(p\) after selecting the best single menu member. Draw \(h\) actual targets independently with replacement. At least \(K\alpha_P^h\) is the expected number of primes at which the entire sample is accepted, by Jensen.

If the \(h\) actual integer evaluation vectors are independent over \(\mathbb Q\), choose a nonzero \(h\)-square minor. Its height is polynomial because \(h,\ell\) are fixed. At every prime accepting that entire sample the rows become dependent, so the *same* minor vanishes there. There are at most \(B\) such primes. On every sample already dependent over \(\mathbb Q\), simply count at most \(K\). Thus
\[
      \Pr(\text{the actual rows are dependent over }\mathbb Q)
                         \ge \alpha_P^h-B/K.
\]
Let \(\omega_P\) be the maximum \(\mu\)-mass in a rational evaluation-row subspace of dimension at most \(H\). As the actual rows are sampled sequentially, the event of a dependency means some next row belongs to the span of its predecessors. This has chance at most \(\omega_P\) at each step, since there are at most \(h-1=H\) predecessors. Hence one rational subspace contains actual targets of mass at least
\[
                         \omega_P\ge (\alpha_P^h-B/K)/h.                  \tag{2}
\]
Negative right sides are harmless. Primes need not originally approve the same targets, and the actual output subspace depends only on the common source and the accumulated bank, not on a late test at a specific prime. The same proof allows a fixed positive occurrence measure in place of the uniform one.

## 3. Small Hilbert function means a true curve, not two possibly redundant equations

Let \(I_\ell\) be the rational polynomials of degree at most \(\ell\) vanishing on the actual selected subcluster associated to that subspace. Define the reduced common zero set \(Z=Z(I_\ell)\) over \(\overline{\mathbb Q}\). Every original selected target belongs to it. The dimension of the \(\overline{\mathbb Q}\) polynomial space of degree at most \(\ell\), restricted to \(Z\), is at most \(H\): every element of \(I_\ell\) is among its relations and evaluation rank commutes with scalar extension.

If one component had dimension at least two, its coordinate functions would contain two algebraically independent coordinates, since these generate its function field. Their monomials of total degree at most \(\ell\) would give at least \(\binom{\ell+2}{2}>H\) independent restrictions, a contradiction. Hence \(Z\) has dimension at most one. Its total degree is bounded solely in terms of \(D\). For example intersect successively with a basis of at most \(\binom{\ell+4}{4}\) defining polynomials of degree at most \(\ell\); a component on which one vanishes survives, and otherwise Bézout bounds the sum of degrees of its new components by \(\ell\) times the old degree. This gives a constant bound and does not require proper intersection for the whole ideal at once.

Every true curve component has a nonconstant coordinate, and each hyperplane fixing that coordinate contains at most the component's degree many points of it. For physical raw coordinates there are at most \(n\) coordinate values; for score coordinates there are likewise at most \(n\), and each full score point lifts to at most \(3^4\) actual raw quadruples. Adding boundedly many isolated points costs \(O_D(n)\) actual targets per entire source. Summing (2) over sources with the original weights \(|\mathcal T_P|\), Jensen gives total lifted mass at least \(T_*((\alpha/J)^h-B/K)/h\). There are only \(n^4\) sources. This proves (1).

Using merely two linearly independent low-degree vanishing polynomials would not suffice: two equations may have a common surface factor. The small Hilbert function at one fixed, sufficiently large degree excludes that possibility for the entire true zero set.

## 4. Application conditions for secants and rank drops

* A fixed admissible pair of two raw secant parameter readings may have an actual one-dimensional target fibre, e.g. when the total-score cubic and the two displayed quadratic readings have a verified degree-\(\le 12\) raw target curve under the relevant orientation and nondegeneracy gates. If a prime-dependent subpower menu of such reading pairs carries subpower of the original edge mass on average over a polynomial prime bank, apply (1) directly to those raw modular fibres. No need for the same parameter pair to recur, or for either return parameter to be fixed integrally ahead of the target. Singular branches can be included only if their tested raw loci still have dimension at most one and bounded degree, or if separately priced. Nothing here extracts these small menus from excess.
* If the known low degree curve is only in a **label space**, rather than the original raw or score ambient space, the same matrix proof lifts that label curve for bounded polynomial-height rational label functions (clear each actual row's denominator, dropping primes where that row's affine chart is undefined). The raw inverse image must still be checked: a two-label decoder with raw fibres of dimension one pulls a label curve back to a surface in general. A genuine three-label map with finite raw fibres on the relevant verified gates can instead pull such a label curve back to a raw curve; simultaneous rational height and geometry need checking on those very targets. This difference cannot be replaced by quoting the largest *modular cardinality* of a fibre.
* For varying affine raw/score planes of dimension at most two, take the degree-one evaluation vector \((1,Y)\), obtain rank at most three at the tested primes, and use the identical integer argument with sample dimension four. That produces a true affine plane. An arbitrary varying algebraic *surface* of bounded degree gives at most a true surface by the corresponding degree-two-growth Hilbert argument; merely knowing raw dimension two does not give the \(n^5\) bound. Any extra affine or arithmetic structure needed to price those planes belongs in the actual receiver, not in the lifting step.

The operative distinction remains **raw curve supply vs. raw curve lifting**. This note does the lifting and the exact whole-ledger counting. It does not prove that a real high-moment stock has sufficiently many early modular one-dimensional fibres.


## 5. Greedy preservation upgrades the captured fraction to a linear loss

A sharper alternative to the random sample in §2 stops before any actual rank violation and keeps some of the *same approving primes*. At one source, let \(\beta=\alpha_P\) be its average accepted fraction after the best member choice. Keep the at least \(\beta K/2\) primes with fraction \(\ge\beta/2\). Begin with the zero row span \(W\). If the entire genuine mass in \(W\) is \(<\beta/4\), every surviving prime accepts at least \(\beta/4\) mass outside \(W\). Average over true targets to select one independent row accepted by at least \(\beta/4\) of those primes, and keep just those approving primes. As long as the mass remains that small, this can be repeated. After \(h=H+1\) independent rows the surviving prime count would be \(\ge K(\beta/2)(\beta/4)^h\), but each divides the same nonzero bounded-height minor. Consequently whenever that displayed number exceeds \(B\) the procedure stops earlier, giving a true span of dimension at most \(H\) with **mass at least \(\beta/4\)** instead of the power \(\beta^h/h\) in (2).

The coefficient-rank minor of any shorter independent basis is also polynomial-height, so we can increase \(B\) uniformly to cover all sizes \(\le h\). At the stopping point there are more than \(B\) prime checks which accept the whole basis; in particular one preserves its actual rational rank. The generic Hilbert construction of §3 applies unchanged. Summing the new positive mass over sources of \(\beta\gg_D (B/K)^{1/(h+1)}\), with original weights \(|\mathcal T_P|\), their excluded complement costs at most that cutoff in the global mean. This strengthens (1) to
\[
                   \frac{\alpha}{J}\ \ll_{C,D}\ 
                                  \frac{n^5}{T_*}+(B/K)^{1/(h+1)}.         \tag{4}
\]
For a fixed fifth-scale excess, this keeps the full excess exponent in the first term rather than attenuating it by \(1/h\).

The good-rank prime also permits an exact **small coefficient-space** version when the per-source family is explicitly constrained. Fix a finite-dimensional rational space of degree-bounded polynomials with integral polynomial-height basis (clearing fixed denominators). Apply the greedy argument to evaluation vectors in this basis. At a good-rank prime the modular annihilator of the chosen basis lifts to its true rational annihilator by solving with the unit pivot minor over \(\mathbb Z_{(p)}\). This can preserve an explicitly prescribed nonzero leading coefficient, as in [the source-weighted secant surface receiver](original-single-secant-source-weighted-surfaces.md), without creating an arbitrary zero-top equation. If the desired geometric property is known only from dimension of the lifted system, one must ensure the corresponding **projective** mod-\(p\) system has the dimension bound; a small affine special fibre can lose components to infinity, so affine dimension alone is not enough for this variant. The fixed Hilbert-rank version above avoids this extra lifting hypothesis.

Neither version permits counting a union of changing primes with total mass merely \(T_*/p\) per individual prime as if the bank mean were \(T_*/n^{o(1)}\). That distinction is essential to any eventual application.
