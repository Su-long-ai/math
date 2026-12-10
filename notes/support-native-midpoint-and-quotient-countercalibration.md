# The true ordinary-gap discriminant and a same-native quotient countercalibration

**The unrestricted eighth moment remains open.** Two issues should be kept separate: the quadratic midpoint test before or after the native score coincidence, and whether the *next* native digit can provide a nonprincipal above-self signal. The second example below preserves a complete genuine nonzero-\(C\) cut, all its self terms, its true near-unit band, and near-minimal ordinary additive energy. It is at fixed polynomial height, **not** at critical height \(M\asymp n^2\); it is not a counterexample to the conjectured \(T_8\) bound.

## 1. The midpoint-square test is principal after the actual native match

For \(f(x)=x^3+\kappa x\), a directed chord \(x,y\) has \(h=x-y\), \(s=x+y\), \(d=f(x)-f(y)\), and
\[
4d=h^3+4\kappa h+3hs^2.
\]
For every prime \(p>3\) and \(h\not\equiv0\), consider the independent score/gap matrix
\[
K_p(d,h)=\chi_p\bigl(3h(4d-h^3-4\kappa h)\bigr),\qquad d,h\in\mathbb F_p.
\]
Put \(\phi(h)=(h^3+4\kappa h)/4\). Each column is \(\chi_p(12h)\chi_p(d-\phi(h))\). The complete Legendre convolution has \(\ell^2\)-norm \(\sqrt p\) by the Gauss-sum identity and zero constant Fourier mode. The map \(h\mapsto\phi(h)\) has at most three preimages, so \(\|K_p\|\le\sqrt{3p}\). This is a useful *uncoupled* square-incidence test (for example all-nonzero-square rectangles have \(|D|\,|H|\le3p\)); it does not carry its cancellation into a native equality. If \(d\) is read from the other true chord with the same score modulo the very \(p\), the matrix entry is exactly \(\chi_p(9h^2s^2)\), equal to \(1\) or \(0\) already on that same actual chord. Removing the vanishing midpoint only makes it identically \(1\). A small complete operator norm, or near-uniqueness of integer gaps, does not decouple this planted entry from its native constraint.

This is why the [point-conic theorem of Mohammadi–Pham–Warren, Theorem 1.1](https://arxiv.org/pdf/2111.04072) and [Rudnev's point–plane theorem](https://arxiv.org/pdf/1407.0426) do not furnish a nonprincipal signal here: the independent incidence data are available in good size only *before* the actual score–gap constraint. [Baier's sparse-moduli large sieve](https://arxiv.org/pdf/math/0508417) likewise keeps one coefficient sequence while summing over moduli; an inserted weight selecting \(p\mid t\) is not an independent sequence. These are comparisons of scope, not claims against the cited estimates.

## 2. Complete true \(C=2\) stocks with independent next digits

Fix \(0<\alpha<1\) and a fixed number \(k\) of distinct primes \(p_1,\ldots,p_k\asymp P\), all \(2\bmod3\), tending to infinity. We construct \(n=4m,\ m\asymp P^\alpha\) distinct positive integer roots of polynomial height. Take \(f(x)=x^3\). Write a row \(E=(x,y,X,Y)\), \(U=x^3-y^3,\ R=X^3-Y^3,\ C=U-R\). For \(a>b>0\) use the real Mahler chart
\[
L=a^3-b^3,\quad w=6L^2,\quad(x,y,X,Y)=(w+1,6aL,w-1,6bL).
\]
It has \(C=2\) identically, since \(x^3-X^3=216 L^4+2\), \(y^3-Y^3=216L^4\).

**Low native digits.** At each \(p>18\) discard \(L=0\), any nonunique raw root within a row, \(U\in\{0,1,2\}\), \(U_2=x^3-X^3\in\{U,2-U\}\), and the locus where \(\partial U/\partial a=0\). Each excludes \(O(p)\) parameter residues, because each is one of a fixed list of nonzero bounded-degree equations over the field; in particular \(U=(6a^6+1)^3-216a^{12}\) on \(b=0\) has degree \(18\) with nonzero derivative for \(p>18\). The predicates with \(U_2=U\) are also nonconstant (the degree-18 term of \(U\) is absent in \(U_2\)). Thus some \(U\equiv G_p\pmod p\) contains \(\gg p\) good parameter residues. On that fixed bin a prescribed value in any of the four raw slots has \(O(1)\) residue lifts: a fixed \(x\) or \(X\) yields at most two \(L\), and fixes \(y^3=x^3-G_p\) and \(Y^3=X^3-G_p+2\); cubes are bijective and \(6L\) is a unit. A fixed \(y\) or \(Y\) first reads \(x\) or \(X\). Greedily choose \(m\) rows with all four raw residues distinct over the whole palette at that prime. Match their indices independently across the finitely many primes.

**Higher digits are genuinely free under the exact equality.** Set \(q_{pi}=(U_i-G_p)/p\bmod p\) at each prime and each chosen row, with \(G_p\) an integer representative. Moving \(a\) by \(p z\) while keeping \(b\) modulo \(p^2\) moves \(q_{pi}\) by \(z\,\partial_a U\bmod p\); it can set any one digit, while preserving every low residue. CRT over the fixed bank then gives one true residue condition on each parameter pair. If desired the same implicit Hensel step can prescribe any *fixed* number of further digits per prime. No prime is relabelled an auxiliary one: for every pair of rows in the main bin the actual lag \(t=U_i-U_j\) is a multiple of every \(p\) in the bank.

**Complete \(C=2\) cut and ordinary-gap energy.** After the digit choices lift \(a,b\) further in the same CRT classes. With the variables of different rows kept independent, the only constant linear combinations of the four raw entries in one row are multiples of \(x-X=2\): the degree-six term forces the total coefficient of \(x,X\) to vanish, and the two remaining degree-four forms \(aL,bL\) are independent. Similarly the only constant linear combinations of the four *scores* are multiples of \(x^3-y^3-X^3+Y^3=2\). The degree-eighteen term forces the total \(x^3,X^3\) coefficient to vanish; the remaining varying term is \(216 L^3\) times a linear combination of \(a^3,b^3\), which vanishes only in the stated relation.

Avoid all nonidentically zero raw two-gap collisions, score equalities on at most eight selected slots (including \(\pm2\) right-hand sides as needed), and coincidences of the four actual \(U\)'s defined below across rows. There are only \(O(n^8)\) polynomial conditions of degree at most \(18\). A product grid with side length a sufficiently large fixed multiple of \(n^8\) avoids their union by the elementary polynomial zero bound. Use disjoint positive parameter intervals in the grid to ensure \(a>b\); the residue step is the product of fixed-depth \(p\)-powers; hence height remains a fixed power. This is an existence choice over actual integers, not a field relabelling. Only formal relations survive. In the raw energy the two \(x,X\) entries of each row act as one abstract coordinate with two shifts. A nonconstant formal difference has at most four physical realizations, and constant differences have only \(O(n)\) ordered pairs in total (zero and \(\pm2\)). Thus the entire palette has \(E_+(A)=O(n^2)\). The single multiplicity \(r(2)=m\) is real and contributes \(O(n^2)\), not a claim that every single gap has bounded multiplicity.

Consequently the *entire* genuine \(C=2\) row stock consists of exactly the four presentations of each quartet that place \(x,Y\) in the two plus roles and \(y,X\) in the two minus roles. Its four upper scores are
\[
U,\quad 2-U,\quad U_2,\quad 2-U_2.
\]
All \(4m\) are distinct as exact integers (within a quartet this follows equally from the nonconstant score-polynomial checks). At each prime two native score bins, \(G_p\) and \(2-G_p\), each have \(m\) real rows; no \(U_2,2-U_2\) intrudes. The remaining bins have \(O(1)\) rows each: \(U_2=216L^4+2\) has at most four possible \(L\) for a fixed value modulo \(p\), and in the \(G_p\) bin a fixed \(L\) reads the whole row. Thus even the untrimmed stock of ordered pairs from the smaller bins is \(O(m)\). All the large-bin off-diagonals are eight distinct integer roots. None has a proper nonempty signed even subsum of its scores equal to zero: the only possible relations within either row are complete copies of its own relation with constant \(\pm 2\), which can cancel only using all eight roots. The true \(t=0\) terms in the complete cut are exactly the \(4m\) self terms.

## 3. Compare the whole real lag and all nonprincipal next digits with this same self

Write \(F(\theta)=\sum_{x\in A}e(x^3\theta)\) and take the **whole actual band**
\[
\Omega=\{\theta: |F(\theta)|\ge n(1-\varepsilon/n^2)\},\quad
c_d=|\Omega|^{-1}\int_\Omega e(d\theta)\,d\theta,\quad \varepsilon=P^{-10}.
\]
The band is symmetric and has positive measure by continuity at zero. Each physical score difference contributes a nonnegative term \(1-\cos(2\pi d\theta)\) to \(n^2-|F(\theta)|^2\le2\varepsilon\) there. Hence \(c_d=1+O(\varepsilon)\) for every true chord. The unit-circle triangle inequality applied to two such chords gives \(c_{U_i-U_j}=1+O(\varepsilon)\) for every true lag here. Set \(b_E=c_{U_E}c_{R_E}\). A true bin entry has its original five-coefficient weight \(b_E b_F c_t=1+O(\varepsilon)\), uniformly including the diagonal; no abstract constant surrogate is needed. Let \(Z_p(a)\) sum these weights on **the whole actual** \(C=2,\ U_E\equiv U_F\bmod p\) cut, multiplied by \(e_p(a\,t/p)\). Then
\[
Z_p(0)=(2+o(1))m^2,\qquad
\text{actual self } Z_{\mathrm{diag}}=(4+o(1))m,\qquad
\max_{a\in\mathbb F_p^\times}|Z_p(a)|\ll m\log P.
\]
For the last inequality choose the free digits independently uniform at all primes and rows. Every nonzero \(a\) has two real components of \(\sum_i e_p(aq_{pi})\), centered independent bounded summands. Hoeffding and a union bound over the finite bank give a choice with all these sums \(O(\sqrt{m\log P})\). Squaring gives the pair bound in the two large bins; the companion bin has negative digit differences, regardless of the common carry. The small bins cost \(O(m)\), and the total error in using unit weights to prove the inequality is \(O(\varepsilon m^2)\). Thus most ordinary positive mass need not emerge as a fixed-power excess in any next-digit mode, even with the true same-circle \(c_t\) and without deleting the native scalar self.

The statement is robust to polynomially many tests fixed **before** the high digits, with any complex weights \(|A_{ij}|\le1\) determined from the low residues, and edge-specific nonzero vectors \(\lambda_{ij}\in\prod_{p}\mathbb F_p\). On the large-bin off-diagonals replace the phase by
\[
\prod_p e_p(\lambda_{p,ij}(q_{pi}-q_{pj})).
\]
For one test the \(2r\)-th absolute moment of its off-diagonal sum is \(O((2r)^{4r+1}m^{2r})\): expand the product as a directed multigraph with \(2r\) edges; a vertex of degree one kills the expectation by its independent uniform digit and the nonzero vector on its sole edge. Thus at most \(2r\) vertices survive, and the multinomial over incidence diagrams and labels gives this count. With \(r\asymp\log P\), Markov and a union bound produce simultaneously \(O(m(\log P)^2)\) for every prescribed test, still allowing any original weight \(b_E b_F c_t\) by its uniform approximation. One may also omit edges with zero vector and account for their principal contribution separately. This covers joint CRT quotient modes, and low-residue-based \(H',I\) gauges multiplying a genuinely nonzero next-digit twist, not arbitrary phase choices that see the free digits before selecting their coefficients. The moment argument is valid without pretending the repeated edge variables themselves are independent.

## 4. Exact limit of the claim

This supplements the [previous Mahler countercalibration at the old odd \(I\) phase](https://github.com/Su-long-ai/math/blob/b555d554599ae4405e2feb4463a3441da3df86f7/notes/support-native-lag-odd-phase-countercalibration.md): here the whole fixed \(C=2\) cut is identified, exact raw energy is essentially minimal, and the *arithmetic next digit* rather than a presentation-reversal sign can be made only self-scale up to logarithms. It does not make the full-eighth-moment cut over all \(C\)'s exhibit power excess, gives no height \(\asymp n^2\), and uses a band of very high amplitude that is not asserted to dominate \(T_8\). It rules out deriving a power nonprincipal upper-digit signal from just the true scalar above-self inequality, near-minimal raw energy, and these actual modular identities. A critical-height or dominant intermediate-band bridge must use additional physical input.


### Critical-height check: a short anchored raw-lift phase is not a shared lag digit

There is a different unconditional observation at \(M\ll n^2\), for any fixed depressed cubic. At a genuine \(p\gg n\), make the actual first head \(x_0\in[0,p)\) its residue representative and keep the *integer* gap \(h=x-y\), not merely its residue. Put \(U_0=f(x_0)-f(x_0-h)\). For \(p\nmid 6h(2x_0-h)\), the exact Taylor expansion at fixed \(h\) gives
\[
\frac{(U-U_0)/p}{3h(2x_0-h)}\equiv \frac{x-x_0}{p}\pmod p .
\]
The common integer interval for the right side has length \(O(1+M/p)\). Hence a unit-frequency character of the difference of **these separately anchored digits** is \(1+O(M/p^2+1/p)\) on every pair, and its real part is \(1+O((M/p^2+1/p)^2)\). It transfers an original signed whole-lag excess whenever this uniform error times the physical total-variation mass is negligible relative to the original margin (with nonnegative weights one can instead compare relative error directly). This is a raw-lift gauge; its reference \(U_0\) and derivative are named separately on both rows. It is not \(t/p\) and does not give upper-digit mixing or a contradiction. The distinction persists if the ordinary gap is unique.

If only \(x\bmod p,y\bmod p\) are frozen, with no exact integer gap, the digit of \(f(x)-f(y)\) instead has linear part \(f'(x_0)i-f'(y_0)j\) for two independently admissible bounded raw lifts \(i,j\) before enforcing the actual row condition. At \(p\asymp n^{1+\beta}\), \(M\asymp n^2\), the full lift rectangle has \(O((1+M/p)^2)\) candidates, which need not be below \(p\) when \(\beta<1/3\). This is only a dimension check, not a uniform surjectivity result, and it does not retain the integer \(C\) equation. It locates one place where a genuinely critical-height argument needs more than the formal low-digit quadratic identity.


### Cross-prime primitive derivative apertures on the actual pre-edge roster

A genuine large-bank cleanup makes the preceding ambient dimension check uniform, without pretending the finite-field slopes were chosen independently of the actual roots. Consider a hypothetical \(T_8\ge n^{5+\delta}\) at \(M\asymp n^2\), \(P=n^{1+\beta}\), \(0<\beta<1/3\). Fix \(\eta>0\) so small that \(3\beta+2\eta<1\), and put \(S=P^{1/2}n^{-\eta}\). Ignore the \(O(1)\) actual roots with \(f'(x)=0\) and original zero score pairs. The former cost \(O(T_8^{7/8})\) by one-slot Hölder. The latter cost \(Ln^5\) for a given pair of opposite signs (its zero coefficient is \(O(n)\), and the remaining Haar \(T_6\le (T_4T_8)^{1/2}\le Ln^4\)); same-sign zero pairs follow after true signed reflection or directly from the opposite roots of a fixed depressed cubic. Here \(L=n^{o(1)}\).

First discard exact short derivative ratios \(a f'(x)=b f'(y)\) with \(0<|a|,|b|\le S\). Given \(x\), choose \(a\) and a divisor \(b\mid a f'(x)\), after which the quadratic for \(y\) has at most two roots. Thus at most \(LnS\) actual ordered pairs are excluded. The nonzero binary cubic score multiplicity gives \(\|G\|_2^2\le L\#\mathrm{pairs}\) for the polynomial \(G\) counting those pairs with their actual opposite signs; \(\|G\|_\infty\le\#\mathrm{pairs}\), so \(\|G\|_4\le L(nS)^{3/4}\). The original eight count containing one of these pairs is at most \(LT_8^{3/4}(nS)^{3/4}=o(T_8)\) by Hölder, since \((nS)^3\ll n^{(9+3\beta)/2-3\eta}\ll n^5\). Use a fixed finite menu for the needed chord roles. No modular estimate is applied to these exact equalities.

For each remaining *fixed actual* pair of roots, only \(O(S^2)\) primes in the bank \(p\asymp P\) can give a nonzero integer short relation \(a f'(x)-b f'(y)\equiv0\bmod p\) with \(\max(|a|,|b|)\le S\); each of \(O(S^2)\) polynomial-height nonzero values has \(O(1)\) bank prime divisors. Also discard \(p\mid f'(x)f'(y)\), which costs only \(O(1)\) bank primes per row. This averaging can be done **before** creating the native lag edges: for \(m_C\) the original row multiplicity and \(d_{C,p}\) the bad row count, \(\sum_{C,p} m_C d_{C,p}\ll S^2\sum_Cm_C^2\). Hence for almost all bank primes the original same-\(C\) mass retained after the row deletions is \(1-o(1)\) of \(T_8\). The actual native score-bin Cauchy step may now be rerun; this is not an independence assertion after a preselected \(p\mid t\). The argument above is on the unweighted count; carrying a separately chosen band or arbitrary coupled signed mask needs its own mass accounting.

For the actual surviving slope, at fixed low residues \(x_0,y_0\), the ambient high-digit kernel
\[
\Lambda=\{(i,j)\in\mathbb Z^2:f'(x_0)i-f'(y_0)j=0\bmod p\}
\]
has determinant \(p\) and shortest nonzero vector of length \(\gg S\). A shortest primitive vector has length \(O(\sqrt p)\); extend it to a lattice basis with second vector's perpendicular displacement \(p\) divided by the first length and with the parallel component reduced by the first vector. A fundamental parallelogram thus has diameter \(O(p/S)\). Every translate of this kernel then has \((1+o(1))B_1B_2/p\) points in a full translated lift rectangle of sides \(B_i\asymp M/p\): count by translated fundamental cells, with relative boundary error \(O((p/S)/\min B_i)=o(1)\) by \(3\beta+2\eta<1\). In particular *each* prescribed common score digit has this many ambient true-integer lifts before the simultaneous exact \(C\) equation or membership in the actual sparse alphabet is required. This identifies the missing constraint precisely. When the two low residues are already resolved in an injective actual palette, there is at most a single actual lift pair, and the ambient estimate gives no replacement for that information.
