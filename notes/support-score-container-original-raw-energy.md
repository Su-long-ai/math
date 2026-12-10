# The original raw additive energy inside the true cubic score container

**The unrestricted cubic eighth moment is OPEN.** A score-container conclusion from the original moment has an arithmetic consequence which is not a new score spectrum: on the *same physical subalphabet* its raw ordinary additive energy lies near its diagonal when the score container has exponent near two. This holds for arbitrary fixed integral cubics, with no assumption on the signs of the roots, and no auxiliary prime or guessed output. The three- and four-slot deletion below takes place in the original energy, not a modular surrogate.

Write \(F(X)=aX^3+bX^2+cX+d\in\mathbb Z[X]\), \(a\ne0\), \(B\subset[-M,M]\cap\mathbb Z\), \(m=|B|\), \(S=F(B)\). All implied powers \(M^\epsilon\) may absorb fixed polynomial heights of coefficients and fixed integer scalar multipliers. Write \(L=M^{o(1)}\) in the usual divisor-bound sense. No injectivity is required in the first theorem.

## 1. All actual raw shifts at once

For \(h\ne0\) let \(B_h=\{x\in B:x+h\in B\}\), \(b_h=|B_h|\), and let \(W_h\) be the set of *actual* integers
\[
z=(F(x+h)-F(x))+(F(y+h)-F(y)),\qquad x,y\in B_h.
\]
Then
\[
 E_+(B)=\sum_h b_h^2\ll L\bigl(m^2+|2S-2S|\bigr)\ll L|2S-2S|.                 \tag{1}
\]
**Proof.** Put \(u=3a\), \(v=3ah+2b\), \(w=ah^2+bh+c\). Each actual pair giving \(z\) has
\[
 (2u x+v)^2+(2u y+v)^2=4u\,z/h+2v^2-8uw .
\]
For given \(h,z\) there are \(O(L)\) ordered integer pairs, by the ordinary sum-of-two-squares divisor bound, with at most one if the right side vanishes and none if negative. In particular this covers \(z=0\), without requiring a monotonicity chart for either true chord. Every \(z\ne0\) lies in \(2S-2S\) and \(h\mid z\), so it occurs in at most \(L\) different **actual** shifts. Zero costs \(L|B-B|\le Lm^2\); \(h=0\) is precisely the raw diagonal \(m^2\). For the last inequality, there are \(m^2-O(m)\) actual pairs with \(F(x)\ne F(y)\) if \(m\) is sufficiently large. For each nonzero difference \(t\), \(x-y\mid t\); after fixing \(x-y\), the difference polynomial is quadratic with nonzero lead. Thus \(|S-S|\gg m^2/L\). Small \(m\) is absorbed. This proves (1). The same argument bounds \(\sum_{h\ne0}|B_h'||B_h''|\) if the two true row sets are prescribed subsets of \(B_h\) that can depend on \(h\).

A useful one-shift refinement applies when the complete containing score range and its residue classes are known. Set \(r_h=|S\bmod |h||\) and assume the local progression receiver \(T_8(B_\rho)\ll L U_h |B_\rho|^4\) for \(B_\rho=\{x\in B:F(x)\equiv\rho\bmod |h|\}\). Then
\[
 |3S-2S|\ \ge\ r_h |W_h|\ \gg\ r_h b_h^2/L,\qquad
 |4S|\gg \frac{m^4}{L U_h r_h^3}.                                               \tag{2}
\]
For the first inequality choose a single \(S\) representative of each residue and add the whole \(W_h\), which lives in \(h\mathbb Z\); these are disjoint translates. For the second, \(|4F(B_\rho)|\ge |B_\rho|^8/T_8(B_\rho)\), and a given \(4\rho\) has at most four antecedents modulo \(|h|\). Sum and apply Hölder. The [uniform progression receiver](https://github.com/Su-long-ai/math/blob/3cff454e/checkpoints/original-octet-pair-menus-before-spectral-selection.md) gives \(U_h\ll_F1+M/|h|^{1/3}\); for the stated fixed-nonpure regime its true raw pitch gives \(U_h\ll_F1+M/|h|^{1/2}\). For example, at \(M=n^{2+o(1)}\), \(m=n^{1-o(1)}\), and \(|4S|,|3S-2S|\le n^{2+o(1)}\), (2) gives \(b_h\le n^{1+o(1)}|h|^{-1/18}\) (nonpure \(1/12\)). The all-shift energy statement (1) is stronger than summation of (2), and does not need this progression input.

## 2. Cost in true octets

For three specified distinct positions among the eight physical slots, impose an affine raw equation with all three integer coefficients nonzero. The number of permissible raw triples in \(B\) is at most \(m^{1/2}E_+(B)^{1/2}\): integrate the three true raw scalar sums and use Hölder with \((2,4,4)\). For a four-position affine raw equation with all four coefficients nonzero the bound is \(E_+(B)\), by four \(L^4\) norms. Integer nonzero dilations preserve these Haar norms *exactly*, independently of how large the coefficients are. This is the raw circle, used only as an exact integer receiver; the original \(F\)-score band is not changed.

For any signed required cubic subtotal, four remaining coordinates have \(O(Lm^2)\) completions; five have \(O(Lm^3)\). Indeed after depressing the cubic by the exact integral affine change \(Z=3aX+b\) and scaling/translating its value, the two-slot equation is a signed difference of an odd cubic. A nonzero signed difference has \(O(L)\) representations by its true linear factor and residual quadratic; the single exceptional level in each signed placement has \(O(m)\) representations. Split four coordinates into two signed pairs, keeping the case in which both pairs take their exceptional levels separately. For five, give one actual coordinate. Consequently if \(|2S-2S|\le H\), these restrictions in the full original cubic energy cost
\[
 \#\{\text{three-slot event}\}\ll L m^{7/2} H^{1/2},\qquad
 \#\{\text{four-slot event}\}\ll L m^2 H.                                       \tag{3}
\]
The same upper bounds hold in absolute value for any additional weight of modulus at most one, including pre-existing signed weights and masks on the eight roots. If a finite menu of equations was fixed first, sum its sizes. The argument does not allow the equation chosen from an arbitrary late menu which depends on the tuple itself.

## 3. How the original stock supplies the input, and its scope

The [actual endpoint container](https://github.com/Su-long-ai/math/commit/d90f33a38732d16b0c831007bb74e186b2cfddd8) supplies original subalphabets \(A_*\) of cardinality \(n^{1-O(\eta)-o(1)}\), preserving original eighth energy to within its stated subpower/exponent loss, with \(F(A_*)\) in one translate of a real \(B_{\rm sc}\) whose bounded sum-difference sets lie below \(n^{h_*+O(\eta)+o(1)}\). Here \(h_*=8-t\), \(t=\log_n T_8(A)\); this is not replaced by a lower-bound excess exponent. Apply (1) and (3) to \(B=A_*\). Thus \(E_{\rm raw}(A_*)\le L n^{h_*+O(\eta)+o(1)}\); **only** when \(t=6-o(1)\), \(\eta=o(1)\) is this \(n^{2+o(1)}\). On the general endpoint input the costs in (3) are \(L n^{7/2+h_*/2+O(\eta)+o(1)}\) and \(L n^{2+h_*+O(\eta)+o(1)}\), not universally \(n^{9/2+o(1)}, n^{4+o(1)}\).

The stronger hypotheses of the [solid band](https://github.com/Su-long-ai/math/commit/c304d663aade1709aea1b9d1d356df433f790004) give \(m\gg n\) and \(T_8(A_x)\gg T\) in each true translate of one fixed-constant doubling container of size \(\asymp n^8/T\). Plünnecke therefore gives \(H\ll n^8/T\) for each such genuine \(A_x\). In the [simultaneous translate upgrade](https://github.com/Su-long-ai/math/commit/9978a00a8ae9dda37ab03db5560d563fd417b8f3), the same retained original records have a positive number proportion of valid translates. To apply (3) to their unmarked union, sum the bad counts over anchors and divide by the guaranteed number of placements per retained record; the ambient number of anchors is at most \(n\) and the guaranteed number \(\gg n\). This pays no extra power. No disjointness of the actual \(A_x\) is asserted.

Related but different: [Hanson–Roche-Newton–Rudnev, Theorem 1.4](https://arxiv.org/pdf/2005.00125#page=3) gives, for a monotone chart where the cubic is \(2\)-convex and \(|B+B-B|\le K|B|\), the lower \(|4S-3S|\gg m^3/(K^4(\log m)^{10})\). It already excludes genuinely small **raw** doubling if the fixed score fold is only \(n^{2+o(1)}\). It does not give (1), which has no small raw doubling assumption, uses the four-entry \(|2S-2S|\), and puts a quadratic upper on the energy of **all original raw slots** at the near-top endpoint. In particular a power-large raw energy would really contradict the supplied container at that endpoint, while absence of such raw energy is consistent with the estimates proved here. We do not derive that power-large raw energy from the cubic excess. Likewise the present arithmetic does not supply a raw linear relation for an unrestricted original octet.

The exact fixture in the existing support regression checks true pure and nonpure cubics on signed integer roots, mixed affine raw counts, and the non-injective zero-score branch.