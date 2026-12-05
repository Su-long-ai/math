# Mixed commuting calibration phases retain the restricted score-frequency upper

The [pure multiplicative commuting calibration argument](https://github.com/Su-long-ai/math/blob/d5849ac0ae129c7158393ec07cc6e5ee3a93/notes/support-commuting-V-restricted-characters.md) has a mixed extension: the literal paired phase
\[
          e_q(\xi Dts)\cdot\prod_j\chi_j(V_{K_j}),\qquad \xi\ne0 ,
\]
has the **same power-saving upper on the original unmasked old \(p\mid t\) stock**, with no change to its weights or recut coordinates. A harmless nonquadratic character of the fixed displacement makes a direct three-sheaf proof possible. Same-q sparse sign/torsion conditions do not on their own supply a matching power-size mixed lower.

## 1. The actual phase and its exact three-factor representation

In the notation of the preceding note, let \(f(x)=\prod_j\chi_j((K_j+x)/(K_j-x))\) as a finite-field trace on units; use \(q>3\) and assume the nonzero \(\pm K_j\)'s are distinct in \(\mathbb F_q\). The proof more generally accepts any fixed-degree rank-one Kummer gauge \(f\) with finitely many distinct tame nontrivial punctures all at **nonzero** finite locations and tame at infinity, used on both roles. In particular \(\chi(B+x^2)\) at \(B\ne0\bmod q\) also qualifies, over the algebraic closure if the two roots are not rational.

Because \(D\) is fixed in each squared **original** row sum, multiplying its summands by one nonprincipal, nonquadratic character \(\omega(D)\) does not alter the paired phase or weights on \(q\nmid D\). Such a character is available for every \(q>3\). The \(D\)-unit gate is standard (on global nonzero exact levels its deletion can be averaged by bounded prime attachment). The actual score matrix is
\[
 K_{\xi,\omega}(x,y)= \omega(x-y)\, e_q\big(\xi(x-y)xy\big)\,f(x)\overline{f(y)} .
\]
Each gauge used with the commuting calibration yields a centre-invariant row label \(f(x)\overline{f(y)}\) at \(x-y=D\), and the signed additive difference is exactly \(Dts\) by [the integer three-axis identity](https://github.com/Su-long-ai/math/blob/6aeef79efed9e8c552dc7220071d3c530a440ce1/notes/support-integer-three-axis-and-score-poles.md). For the even-square gauge \(\chi(B+x^2)\) the same reflection holds at quadratic order; for higher orders the bound below is for the literal unreflected product, no reflection invariance is assumed. The matrix norm is \(O(\sqrt q)\) by the [mixed Airy–Paley factorization](https://github.com/Su-long-ai/math/blob/f8bc16665e39e69be71643782d01a49f38c03a80/notes/support-old-prime-airy-paley-score-ratio.md).

For the stronger score-frequency entry bound, write \(3(x-y)xy=x^3-y^3-(x-y)^3\). Define
\[
 \begin{split}
 A(\lambda)&=\sum_x f(x)e_q(\xi x^3/3+\lambda x),\\
 C(\nu)&=\sum_z \omega(z)e_q(-\xi z^3/3-\nu z).
 \end{split}
\]
Expanding the convolution by its exact Fourier transform, the unnormalized 2D matrix Fourier coefficient at \((b,c)\) is
\[
        \frac{1}{q}\sum_\nu A(\nu-b)\overline{A(\nu-c)}\,C(\nu).
\]
We prove the numerator here is \(O_m(q^2)\) for the fixed gauge complexity \(m\), uniformly in \(b,c\) and \(\xi\ne0\), so the **unitary matrix Fourier entries** are \(O_m(1)\). The sign in the argument of \(C\) is intentional: this is the dual of the same \(+\xi\) cubic transform with conjugate Kummer gauge on the convolution variable.

## 2. Local Airy calculation rules out a constant piece

Let \(r\) be the number of actual finite nontrivial Kummer points of \(f\); discard any principal-factor unit cuts temporarily, which removes only finitely many rows/columns from the completed matrix. The Fourier sheaf of \(f(x)e_q(\xi x^3/3)\) is lisse on \(\mathbb A^1\) of rank \(r+2\), pure of weight one on its lisse part. Indeed the additive polynomial of degree three has Swan three at infinity for **every** linear Fourier coefficient, giving constant \(H_c^1\) rank \(r+2\) by GOS and no \(H_c^0,H_c^2\); Fourier–Deligne middle extension then gives lisseness. Likewise the convolution factor \(C\) has rank three and is lisse, from its one genuine finite puncture at \(0\). Complex conjugation means the dual with the appropriate weight-one twist, so no local inertia sign is being changed implicitly.

At Fourier infinity put \(\nu=w^2\), a local tame quadratic cover. By [Laumon, stationary phase (2.3.3.1)](https://www.numdam.org/item/PMIHES_1987__65__131_0/), each actual finite puncture \(u\) of the gauge contributes a rank-one branch with additive phase \(u\nu\) times inverse tame Kummer; the cubic additive factor is lisse there and only changes a geometrically trivial scalar of that local input. At the original infinity, [Lei Fu, Theorem 0.3 with \(r=1,s=3\)](https://arxiv.org/pdf/math/0702436#page=7) gives the two Airy branches, from
\[
   \xi x^2+\nu=0,\qquad \xi x^3/3+\nu x=(2/3)\nu x .
\]
Their additive leading phases are \(+\kappa w^3,-\kappa w^3\), with \(\kappa\ne0\), each times tame. For a shift of the Fourier variable by \(b\), these phases are
\[
        \pm\kappa\big(w^3-\tfrac32 b w\big)
\]
up to a formal regular tail (which gives no geometric wild twist). The same two absolute constants occur in the dual and in \(C\), since their additive transform is the dual of the same \(+\xi\) transform. The latter also has the finite-puncture branch from \(0\), with no additive phase and with tame character \(\overline{\omega}(\nu)\).

Consider any of the rank-one terms in the pullback of the triple tensor \(A(\nu-b)\otimes \overline{A(\nu-c)}\otimes C(\nu)\) at infinity.

* With one or three Airy branches the coefficient of \(w^3\) is a nonzero odd signed sum of \(\kappa\), since \(q>3\).
* With two Airy branches and a finite **nonzero** pole branch, cancellation of \(w^3\) still leaves a nonzero \(w^2\) term from that real pole. The Airy tails themselves have no \(w^2\) term.
* With two Airy branches and the tame \(C\) branch, if \(w^3\) cancels and \(b\ne c\), the nonzero \(w\) term survives. If \(b=c\), the Airy phases and their own tame factors cancel by exact duality, leaving \(\overline\omega(w^2)\), nontrivial because \(\omega^2\ne1\).
* With zero Airy branches, only the two ordinary finite poles and the tame \(C\) branch occur. Their quadratic phases in \(w\) can cancel only when the two gauge poles are the same position in the two translates. Their tame factors then cancel by duality; again \(\overline\omega(w^2)\) is nontrivial.

Every stated nonzero pole order in \(w\) is prime to \(q\); these wild terms cannot be removed by an Artin–Schreier equivalence. Thus there are **no local inertia invariants or coinvariants even after this tame pullback**, hence no geometrically constant quotient and no \(H_c^2\) for the global tensor. For a fixed number of additional distinct-base factors on the two gauges separately, use the same argument and choose \(\omega\) also avoiding the finite list of character ratios (and their quadratic twists) from matched tame branches. The displacement character remains free, and for all sufficiently large \(q\) such a choice exists. The unmasked phase needs only \(\omega^2\ne1\).

The triple tensor is of bounded rank and bounded Swan (largest break at most \(3/2\)), with weight three, and is lisse away from at most boundedly many points (in the stated simple situation, all of \(\mathbb A^1\)). GOS and [Deligne's weight estimate, *Weil II* 3.3.4](https://pmihes.centre-mersenne.org/item/10.1007/BF02684780.pdf#page=71) give \(O_m(q^2)\) for the complete sum of its trace; this is the desired bound for the numerator. Finite general unit exclusions in the left/right gauge remove only boundedly many matrix rows or columns; a removed row or column has \(O(1)\) normalized Fourier entries and does not enlarge the complete operator norm.

## 3. Interface and its limit

Combining the two proven kernel estimates with [the raw-score high–low proof](https://github.com/Su-long-ai/math/blob/c9cbe008d33171759c797a1b193acbca7393e2ca/notes/support-old-prime-restricted-high-low.md) gives the same averaged \(n^{-c\delta}E_8/P\) bound for the **literal mixed** phase on old \(p\mid t\), uniformly over \(\xi\ne0\) and fixed-complexity commuting character calibrations on the genuine unmasked dictionary. The unrelated auxiliary \(\omega(D)\) cancels before applying this conclusion to a pair. The previous pure-character proof handles \(\xi=0\) when a nonprincipal calibration remains. Thus all nonprincipal combined frequencies have a proved restricted upper for this score system. In particular, a bounded Fourier-\(\ell^1\) mixture of independent far calibration tests can be included; when \(\xi\ne0\), even a term in which some calibration gauge cancels still has a true additive nonprincipal phase.

The upper does **not** turn a rare signed mark of expected mass \(B/(pq)\) into a contradiction with a bound \(n^{-c\delta} B/p\). Nor does it bound the historical raw-gap B09 cofactor just because the rainbow calibrations occur on the same physical pairs. Matching a power-size signed lower on this exact unmasked score family remains open.

The [finite regression](https://github.com/Su-long-ai/math/blob/85d7c11ce0a34206289a03abf5bb8f509ea334f5/experiments/support-mixed-rainbow-airy-frequency.js) checks the literal three-factor Fourier identity for all tested frequencies, with both one- and two-base Kummer gauges, and the noncancellation of the odd Airy leading sums in the test characteristics.