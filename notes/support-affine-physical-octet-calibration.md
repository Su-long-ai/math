# A single affine physical octet orbit calibrates the original scalar stock, with three exact raw moments and an optional old prime

**What is new.** The [physical stock mixing estimate](https://github.com/Su-long-ai/math/blob/776f9536f140c7a3d686cf2e16ff9d1ee158a624/notes/original-physical-octet-calibration-and-resultant-mixing.md) uses a pre-existing independent corpus \(\mathcal B\subset A^8\) of size \(n^{4+\gamma}\) by embedding it in a full eight-coordinate cube. Here one genuine 8-root affine template has a **one-parameter** physical calibration family, with no \(q^8/|\mathcal B|\) inflation. A bounded number of selected actual members can realize the same global and conditional all-127 character calibration on the original testing stock. Each chosen calibrator exactly preserves the first, second and third signed raw moments, and, if wanted, can satisfy a given independent old \(p\)-divisibility gate on its actual nonzero carry. The cost is that its roots need not already belong to the original \(A\): this version adjoins only \(O_{\delta}(1)\) actual raw integers after selection. It does not claim cancellation over an unmodified prescribed thin \(\mathcal B\subset A^8\), nor a matching positive signed lower.

## 1. A template with genuine original shape at the old prime

Take as the first signed block \((12,1;9,10)\) and the second signed block \((-6,5;-3,-4)\), where a semicolon separates two plus from two minus slots. The second is reflection of the first by \(z\mapsto 6-z\). In the first block the signed raw moments of orders \(1,2,3\) are \((-6,-36,0)\), and in the second they are \((6,36,0)\). The two raw absolute coordinate sets are disjoint and within each they are nonzero distinct. Write the eight signed base offsets as \(\xi_j=\epsilon_j z_j\).

For positive integers \(R,\lambda\) with \(R>12\lambda\), the **actual** raw inputs \(R+\lambda z_j\) are all positive. Their **whole** octet matches each of the three raw moments exactly, since both sides have four entries and the first three native differences cancel. For the genuine cubic \(f(x)=x^3+\kappa x\), with the second block regarded in the opposite order for the equal-carry convention, the two genuine old carries both equal
\[
 t=-6\lambda(3R^2+18R\lambda+\kappa).
\]
Choose \(R\) large enough that this integer is nonzero.

Suppose a given sufficiently large **old** prime \(p\) is to divide the real \(t\). If \(\kappa=0\bmod p\), take \(R=0\bmod p\), \(\lambda\ne0\bmod p\). The two raw and cubic absolute score lists are distinct modulo every sufficiently large such \(p\). If \(\kappa\ne0\bmod p\), choose \(R\ne0\bmod p\) and prescribe
\[
 \lambda=-(3R^2+\kappa)/(18R)\pmod p .
\]
Outside \(O(1)\) values of \(R\), these residues are nonzero and all eight raw and all eight cubic residues are distinct up to sign. In fact the leading coefficients as \(R\to\infty\) of \(R+\lambda z_j\) are \(1-z_j/6\), nonzero and distinct up to sign; their cubes are also distinct up to sign. All the bad conditions are then bounded-degree nonzero rational equations, uniformly outside finitely many small \(p\). This proves the internal \(p\)-unit gate, not a silent global old-\(p\) injectivity claim about the pre-existing \(A\). If global old-\(p\) isolation is desired relative to the retained tester, choose a fixed bounded list of distinct such generic old parameter residues before the fresh-prime calibration; each specified old raw or cubic residue conflicts with only \(O(1)\) of its parameter choices (use \(\lambda\) as the parameter when the above old \(R=0\)). Averaging removes \(O_b(T/p)\) original test mass colliding with the added roots, and the different added families can be kept disjoint at \(p\). The isolation is relative to this additionally retained set, not a claim about the entirety of unmodified \(A'\).

A fixed **exact** integer \(t\ne0\) is not kept by this procedure. In fact on the above integer-template family it allows at most \(O(\tau(|t|))\) choices of \(\lambda,R\): \(\lambda\mid t\), and each such \(\lambda\) leaves a quadratic for \(R\). Thus the orbit is not a hidden many-sample family at a prescribed integer carry.

At a fresh measuring prime \(q\) take \(R=0\bmod q\), and leave \(\lambda\bmod q\) a free global parameter \(u\). Its eight signed score offsets are now the **actual**
\[
 K_j(u)=\epsilon_j f(R+\lambda z_j)\equiv f(u\xi_j)\pmod q.
\]
CRT imposes the independent old-\(p\) residues if desired; choose positive lifts and increase \(R\) by the common modulus to make all physical roots positive. Heights remain polynomial when \(p,q\) have polynomial height. No independent freedom in the eight offsets has been used.

## 2. The true \(n^5\) allowance removes all internal pole conflicts

Let \(\mathcal A\) be a testing stock at a fixed superlinear \(q\) on the original globally \(q\)-score-injective support, with all 127 unsigned subtotal classes distinct and nonzero. This is the same physical input as in [the all-cut color note](https://github.com/Su-long-ai/math/blob/bc9b2a742855b9ea733544bc4b827f83bfbe31d6/notes/original-all-127-subtotals-conditional-character-colors.md). All the following cuts are made before selecting \(u\).

For each test record \(E\) and port \(I\) the potential divisor points in the measuring parameter are the roots of \(f(u\xi_j)=\pm s_I(E)\), for \(1\le j\le8\). The finitely many critical values of \(f\) cost \(Ln^5\) physical records per marked residue, by knowing five actual roots, reading one further endpoint from its true \(q\)-score, then using the exact binary divisor bound. Remove these critical coincidences and the old \(\pm\)-aliases. Roots for fixed \(j\) and distinct signed subtotals are now disjoint.

For distinct \(j,k\), two such divisor sets can meet only if the pair of prescribed signed subtotals is on the plane curve
\[
 \mathcal C_{jk}: \quad (s,t)=(f(u\xi_j),f(u\xi_k)).
\]
If \(\kappa\ne0\bmod q\), the coefficient matrix of \(u^3,u\) in these two functions is invertible, because \(\xi_j^2\ne\xi_k^2\). Thus \(\mathcal C_{jk}\) is a linear image of \((u^3,u)\), and has no linear component; every affine line meets it in at most three points. For different cuts \(I,J\), label raw positions by the two signed indicator coefficients of their contributions in \((s_I,\pm s_J)\), in the coordinates \(\epsilon_i f(x_i)\). There are at most four types, at least two distinct. Choose two unexposed positions of the same type and a third of a different type; expose the other five actual roots. The original scalar equality implies that \((s_I,\pm s_J)\) moves on a nonconstant affine line of the remaining singleton signed score. Intersecting \(\mathcal C_{jk}\) therefore allows \(O(1)\) singleton residues and actual raw lifts; then the exact original binary equation costs \(L\). This pays each simultaneous pole at \(Ln^5\), regardless of the remaining actual target weights. If \(I=J\) use the line \(t=\pm s\) and the ordinary single-port gate. If \(\kappa=0\bmod q\), the curve is the line with slope \(\xi_k^3/\xi_j^3\), not \(0,\pm1\) for the fixed template at all sufficiently large \(q\). The condition across distinct cuts is then a nonzero additional fixed scalar linear relation on the original signed root scores, independent of the all-ones scalar relation (take the canonical orientation omitting position 8). Its coefficient vector takes at most four values, so the same five-exposed, two-equal-coefficient/one-different argument pays \(Ln^5\). The same-port relation is impossible on nonzero scores in this chart.

After \(O(Ln^5)\) raw removals, all the measuring-variable divisor points for the \(8\times127\) offset/port pairs in a single tester are simple and distinct over an algebraic closure. For two different tests, any divisor overlap with a fixed first test predicts \(O(1)\) possible values of a particular second subtotal: the first polynomial supplies at most three roots \(u\) and the second signed score is then evaluated by \(f(u\xi_k)\) (discard values not in \(\mathbb F_q\)). Thus the conflict degree across the whole stock is \(O(Ln^5)\). Across any fixed actual five-root fibre with only its variable 96 ports, the same argument has degree \(O(L)\): the predicted port reads one missing raw \(q\)-score and the remaining physical binary sum has \(L\) lifts.

## 3. Physical one-parameter moments and positive conditional selection

If \(m\) is a nonzero vector of quotient characters on the original active cuts, the kernel of one actual calibrating octet is
\[
 W_m(E,u)=\prod_{j,I}\chi\!\left(\frac{f(u\xi_j)+s_I(E)}
                                    {f(u\xi_j)-s_I(E)}\right)^{m_I},
\]
with the same zero unit convention. On a conflict-free class, an unrepeated tester in a \(2k\)-th moment gives a private simple divisor in the one variable \(u\). Hence the one-variable normalized Weil remainder is \(O_k(q^{-1/2})\), including the bounded number of extra unit points. If \(b\) independent parameters are used in the product, each corresponds to one **whole actual** calibrator \(F_{u_\ell}\), and the error is \(O_k(q^{-b/2})\). Counting the repeated-index patterns and applying Minkowski as in the physical stock proof yields, for fixed arbitrary tester weights \(|w_E|\le1\),
\[
 \mathbb E_{u_1,\ldots,u_b}
 \left|\,|\mathcal A|^{-1}\sum_{E} w_E\prod_{\ell=1}^bW_m(E,u_\ell)\right|^{2k}
 \ll_{b,k}\left(\frac{Ln^5}{|\mathcal A|}\right)^k+q^{-b/2}.
\]
The same estimate for \(b=1\) already gives a power-saving for most single physical calibrators from this constructed orbit, even though no unmodified corpus of \(n^{4+\gamma}\) such octets has been supplied.

For the full conditional all-127 result, pre-prune low-degree actual five-root prefixes after the above pole gates, using the same \(o(T)\) price as in the original color proof. In each surviving fibre split into \(O(L)\) classes as just shown and run exactly its centered probability proof, now with \(b\) independent one-variable parameters and Weil error \(q^{-b/2}\). Choose the quotient index exponent and relative error small, the fixed moment order large, and then the fixed \(b\) large, to union bound all actual five-prefixes and all variable patterns. Fixed-port units are interpreted only after the draw, and overall unit loss is at most \(O_b(Ln^5)\) deterministically at every selected parameter tuple by the native residue fibre bound (there are only a bounded number of root offsets). This yields the same global and conditional uniform color masses on the true original testing geometry. No new independence between different actual prefixes is inferred.

We can require all new raw and score residues, up to sign, to avoid the entire original \(A\bmod q\) and each previous selected parameter's added residues. At each of \(b\) draws at most \(O_b(n)\) out of \(q\) choices are forbidden by bounded-degree polynomial equations for a collision and unit zero. This probability cost tends to zero because \(q\gg n\). Afterward include just the chosen \(8b\) actual positive integers in the enlarged purely mathematical input \(A'\). Every calibrator is then literally a physical scalar octet in \(A'\), all satisfying the exact common raw first/second/third moment conditions and optional independently arranged old \(p\)-gate. The tested scalar tuples stay from the original \(A\) and use their original weights, aside from the explicitly paid masks. This construction cannot be substituted for a **previously specified** thin old-source stock within \(A\); it rules out arguments relying merely on the calibrators' exact global moment equalities, and provides a cheap physical family only where this finite augmentation or a true pre-existing affine orbit is permitted. Nor does it import any far-offset exact real-phase recovery, since these particular offsets need not be large relative to testing scores.

The [exact CRT/raw regression](../experiments/support-affine-physical-octet-calibration.js) checks signed moments and all eight roots for both \(\kappa=0,17\), old \(p=101\) nonzero carry and score/raw privacy, and eleven genuinely positive integer affine calibrators with distinct fresh \(q=1811\) outputs in each case. It is a finite verification of the physical setup, not of the analytic cancellation exponent.
