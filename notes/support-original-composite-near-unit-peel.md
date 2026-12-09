# A physical cubic chord anchors the near-unit level on a proper composite grid

**Unrestricted cubic eighth moment OPEN.** This strengthens the [prime-grid near-unit carrier](support-physical-near-unit-phase-convex-carrier.md) in a different direction. The modulus is a *single true cubic score difference*, not a freely refined auxiliary prime. Every subgroup removed from it is certified by a genuine common score residue holding on almost all original roots. A proper progression with near-unit witnesses then lives on the remaining composite quotient, and its enlargement by any nonnegligible subgroup is genuinely expensive. This is a theorem only for the near-unit level, not for arbitrary middle amplitudes.

## 1. The actual anchor and retention of real phase mass

Let \(A\subset[1,M]\), \(n=|A|\), \(M\le n^C\), \(P\in\mathbb Z[X]\) a fixed cubic, and \(F=\sum_{x\in A}e(\theta P(x))\). For a nonempty root set \(B\) use the true metric
\[
 d_B(\theta)^2=\frac{1}{2|B|^2}\sum_{x,y\in B}
              |e(\theta(P(x)-P(y)))-1|^2=1-|F_B(\theta)/|B||^2 .
\]
Fix \(2/3<c<1\), write \(L=\log n,\ \rho=\exp(-L^c)\), and suppose the original real set \(\Omega=\{d_A\le\rho\}\) has measure \(\mu\ge n^{-3+\delta}\), \(\delta>0\). The convex-only variant below works for \(1/2<c<1\). All constants may depend on \(P,C,c,\delta\).

Order the actual roots by score, put \(\gamma=\rho^{1/4}\), and remove the bottom and top \(\lfloor\gamma n\rfloor\) roots to obtain the central set \(A_0\). On \(\Omega\), the average of \(\| \theta(P(u)-P(v))\|^2\) over these two end sets is \(\ll \rho^2/\gamma^2\), by the metric identity and \(|e(t)-1|\gg\|t\|\). Choose **one** end pair \((u,v)\) by integrating this estimate over \(\Omega\). Set \(D=|P(u)-P(v)|\); for sufficiently large \(n\) it is nonzero, has height \(O_P(M^3)\), and bounds the central score span. Markov leaves a subset \(\Omega_g\subset\Omega\) of measure at least \(\mu/2\) within real distance \(\ll \rho^{3/4}/D\) of \(a/D\) for some unique \(a\bmod D\). The total weight sent to any one \(a\) is at most \(C_P\rho^{3/4}/D\). At each of the resulting centers, \(d_{A_0}(a/D)\ll\rho^{3/4}\): restriction multiplies the input metric by at most \(n/|A_0|\), and moving the phase costs at most a constant times the shift times the **central score span**, not the spread of a discarded outlier. Call the set of these centers \(S\subset \mathbb Z/D\) and retain the pushforward of real \(\Omega_g\) measure as well.

The exact fourth moment on \(\mathbb Z/D\) of the central sum is \(\ll M^{o(1)}n^2\). Indeed the central difference lies in \([-D,D]\); for each nonzero residue its number of ordered root representations is at most two or three exact nonzero integer fibers, each \(M^{o(1)}\), by \(x-y\mid P(x)-P(y)\) and the fixed quadratic in one root after fixing nonzero \(x-y\). The zero residue comprises \(O_P(n)\) solutions at exact zero and at most \(M^{o(1)}\) others at \(\pm D\). Sum the squared residue multiplicities. This argument applies unchanged at every exact quotient below: dividing both the score differences and modulus by the same common divisor leaves the congruence identical on retained roots.

## 2. Current exact state and genuinely supplied convex carriers

At an arbitrary iteration keep \(h\mid D\), a set \(A_h\subset A_0\), and a common residue \(b_h\bmod h\) of **all** its original scores. Write \(N=D/h\) and \(v(x)=(P(x)-b_h)/h\in\mathbb Z\) on these actual roots. Keep \(S_h\), the image of the initial \(S\) in \(\mathbb Z/N\), and the same real measure pushed to it. At each center \(a/N\) for the normalized scores, the metric is exactly the one on \(A_h\) at any corresponding original \(a/D\) lift. In particular it is \(\ll\rho^{3/4}\) if \(|A_h|=(1-o(1))n\): restrict once from the initial \(A_0\), *do not* repeatedly take square roots of a previous tentative radius. Each new center has at most \(h\) old lifts, so
\[
 |S_h|\gg \mu N/\rho^{3/4},
 \qquad
 \max_a \nu_h(a) \ll \rho^{3/4}/N .
 \tag{1}
\]
Here \(\nu_h\) is the unnormalized pushforward measure, of total at least \(\mu/2\).

In \(G=\mathbb Z/N\), form \(S_j=2^j S_h\) for \(0\le j\le c_1L^c\), with fixed small \(c_1>0\). The metric triangle inequality gives \(d_{A_h}\ll\rho^{1/2}\) for every such center, using the normalized scores in \(G\). The preceding genuine quotient fourth moment bounds \(|S_j|\le Nn^{-2+o(1)}\). The ratio telescopes from (1), giving an index \(j\) with \(\log(|S_j+S_j|/|S_j|)=O(L^{1-c})\). Apply [Raghavan, arXiv:2512.11217v2, Theorem 1.4 and Definition 2.6](https://arxiv.org/pdf/2512.11217v2#page=2), using the displayed bound in the paper, not a subgroup-free theorem over primes. It covers \(S_j\) by \(E_0=\exp(O(L^{1-c}\log L))\) translates of a convex coset progression of size at most \(E_0|S_j|\), rank \(r=O(L^{1-c}\log L)\). This cited preprint is the external inverse-theorem input. All ensuing algebraic and metric transfers are elementary.

## 3. Properization with genuine accounting for hidden subgroups

Consider the covering shape \(C_0\) with declared subgroup \(H\), so its image in \(G/H\) is \(\phi(K\cap\mathbb Z^r)\) for a symmetric convex body \(K\). For a full lattice and \(t\ge1\), \(tK\) lattice points are covered by at most \((2t+1)^r\) translates of \(K\) lattice points: choose a maximal \(K\)-separated collection of actual lattice points and compare the disjoint interiors of their \(K/2\) translates. The same bound applies to homomorphic images.

Use the short-kernel plateau \(T_i=(10\max(1,r))^i\). Let \(W\) be the common real span of \(\ker\phi\cap T_i K\) and \(\ker\phi\cap T_{i+1}K\) at an index \(0\le i\le r\). Independent vectors from the first set spanning \(W\) allow any integer vector in \(W\) to be reduced modulo the kernel into \((rT_i/2)K\), by rounding its real coefficients. Consequently the *enlarged* subgroup \(H_*\subset G\), the preimage of \(\phi(W\cap\mathbb Z^r)\), satisfies
\[
 |C_0+H_*|\le \exp(O(r^2\log(2r)))|C_0| .
 \tag{2}
\]
Indeed in \(G/H\) the entire subgroup image is inside \(\phi((rT_i/2)K\cap\mathbb Z^r)\); add \(K\) and apply the dilation cover. No claim that the hidden subgroup is trivial is made on a composite grid.

Project \(\mathbb Z^r\) orthogonally along this rational \(W\) to its full image lattice \(\Gamma'\) and project \(K\) to \(K'\). The induced map \(\phi':\Gamma'\to G/H_*\) is injective on \(2K'\cap\Gamma'\): the difference of two such points admitting the same image can be integrally lifted into the true kernel inside \((4+rT_i/2)K\subseteq T_{i+1}K\). For clarity, start with an integer lift of the difference, subtract an integer vector in \(W\) with the same \(\phi\)-image, and then compare with a real lift in \(4K\); the last rounding uses only vectors of the genuine kernel. The resulting bounded kernel vector lies in \(W\) by the plateau, so the projected difference is zero. The same lifting argument without the first subtraction shows that \(|K'\cap\Gamma'|\le \exp(O(r^2\log(2r)))|C_0|/|H|\).

By [Berg–Henk, Theorem 1.1(ii), Eq. (1-5)](https://msp.org/cnt/2019/8-4/moscow-v8-n4-p05-p.pdf#page=4), \(K'\cap\Gamma'\) has a symmetric rectangular inner progression with \(\gg (6\max(1,r))^{-r}\) of its lattice points. A disjoint packing by translates of this progression in \(2K'\) covers \(K'\) by \(\exp(O(r\log(2r)))\) translates of its difference progression in \(2K'\), as in the prime-grid proof. A zero-dimensional quotient needs just the singleton progression. Since \(W\cap\mathbb Z^r\) is saturated, the projection \(\mathbb Z^r\to\Gamma'\) has an integer lattice section (choose lifts of a basis of the free target lattice). Lift the standard generators of \(\phi\) from \(G/H\) to \(G\) and compose with this section. Thus each rectangular progression just obtained lifts to a **proper** rectangular progression in \(G\), even if the group quotient \(G\to G/H_*\) itself has no splitting. Translating it by all \(H_*\) gives a cover of the original convex coset progression.

Set \(E=\exp(O(L^{2-2c}(\log L)^3))\), large enough for all these bounds and their fixed powers. With this bound, \(\log E=o(L^c)\) for \(c>2/3\). Before splitting off the \(H_*\) translates, the \(E_0\) original cover and (2) put some translated \(C_0+H_*\) at near-unit witness density at least \(E^{-1}\). If \(|H_*|\le 2E\), the numbered lattice and \(H_*\) translates cover all \(S_j\) by at most \(E^{O(1)}\) translates of one proper rectangular shape of size \(\le E^{O(1)}|S_j|\). Increasing the fixed power of \(E\), one translate has at least \(|S_j|/E\) near-unit points, at relative density \(\ge E^{-1}\). If \(|H_*|>2E\), do not split into this many covers: peel an actual period as follows. With just the given \(H\), skipping the lattice properization, all these density losses have \(\log E=O(L^{1-c}\log L)\), which accounts for the convex-only range.

## 4. A dense near-unit coset makes an exact score divisor

Suppose a subset \(U\subset G\) consists of genuine near-unit centers with \(d_{A_h}\ll\rho^{1/2}\), of density \(\vartheta\) inside a set \(B\). For any subgroup \(J\le G\), some coset \(x+J\) contains a witness set \(T=U\cap(x+J)\) with
\[
       |T|\ge \vartheta |J||B|/|B+J| .
 \tag{3}
\]
This uses the original points of \(U\), counted by actual disjoint \(J\)-cosets; it does not require every point of \(B+J\) to be good. Set \(J_0=\langle T-T\rangle\le J\); it contains at least \(|T|\) elements. The Cayley graph of \(J_0\) with generators \(T-T\) has diameter \(O(|J_0|/|T|)\le O(|J|/|T|)\). Indeed along a shortest path, translates of \(T\) by every second vertex are mutually disjoint, since an overlap would create a one-edge shortcut. As the metric is translation-invariant on differences, every element of \(J_0\) has radius at most \(O(\rho^{1/2}|J|/|T|)\). Here differences and sums are the actual original circle group operations, measured on the currently retained scores.

Write \(h_0=|J_0|\mid N\). Exact Haar on this subgroup gives
\[
 \sum_{b\bmod h_0} \left(\frac{\#\{x\in A_h:v(x)\equiv b\bmod h_0\}}
                                  {|A_h|}\right)^2
       \ \ge\ 1-O\big(\rho (|J|/|T|)^2\big).
\]
The maximum residue proportion is at least this sum of squares. Keep its actual roots: they are exactly congruent in the original score modulo \(hh_0\). There is no claim of identical raw residues, and no independently chosen extra prime or signed weight. The quotient frequencies and old weights then behave exactly as in (1), even if \(J_0\) is a proper subgroup of \(J\).

In the large-\(H_*\) case use \(B=C_0+H_*\), \(J=H_*\) and \(\vartheta\ge E^{-1}\). Equation (3) gives \(h_0>1\), and the removed root proportion is \(\rho^{1-o(1)}\). Iterate on the single new exact physical score divisor. Since \(h\) at least doubles, there are at most \(\log_2 D=O(\log n)\) updates, and the cumulative deletion is \(o(n)\), including the initial tails.

There is an additional uniform option on reaching a proper progression \(B\) with \(U\subset S_j\cap B\), \(|U|/|B|\ge E^{-1}\). Test all subgroups \(J\) satisfying
\[
      |J|\ \ge\ E\exp(L^c/20),\qquad
      |B+J|/|B|\ \le\ \exp(L^c/100).
 \tag{4}
\]
If one exists, (3) gives \(|T|>1\), and each subgroup element has radius \(\ll \rho^{1/2}E\exp(L^c/100)\); its exact score residue has impurity at most \(\exp(-\tfrac9{10}L^c)\) for large \(n\). Peel again. At termination the chosen actual \(B\) violates (4) for **every** subgroup. In particular for any subset of its active directions, of product side-length \(B_I\), let \(J\) be the subgroup they generate. Properness gives \(|J|\ge B_I\) and the Cartesian structure gives \(|B+J|/|B|\le |J|/B_I\). Any long subbox with \(B_I\ge E\exp(L^c/20)\) therefore has an order reservoir much larger than its size, rather than an uncharged nearly full arithmetic period. This is a condition on one genuinely supplied proper \(B\), not a statement that every possible carrier must be close to a subgroup.

## 5. Real-circle consequences and limit

At termination the remaining raw roots still number \((1-O(\rho^{1/4}))n\), with one exact score content \(h\mid D\), and the proper box in \(\mathbb Z/(D/h)\) contains at least \(\mu (D/h)\rho^{-3/4}n^{-o(1)}\) sampled near-unit centers at subpower relative density. For each center include *all* exact phase lifts to denominator \(D\), and thicken by real disjoint intervals of length \(c_2\rho^{3/4}/D\) for small fixed \(c_2\). On \(A_h\), phase variation of the metric costs at most \(O(\rho^{3/4})\) by the actual score span \(\le D\); the discarded roots affect the full \(d_A^2\) by at most \(O(\rho^{1/4})\). Thus every one of the selected real intervals is in the enlarged near-unit level \(d_A^2=O(\rho^{1/4})\), and their literal total length is \(\mu n^{-o(1)}\) or more. This is a genuine phase-deck contribution of at least \(n^{5+\delta-o(1)}\) for the **original** cubic sum, not a modular replacement.

If it is important to catch a portion of the *starting* \(\Omega_g\), use the same final shape and a possibly different translation: a translate of \(S_h\) is contained in \(S_j\), so the final proper cover contains one translated copy of the shape that captures \(\gg\mu/E^{O(1)}\) of the true pushed-forward weight in (1), by averaging the finite cover. Translate back and use the original rounding windows of width \(O(\rho^{3/4}/D)\) on all corresponding denominator-\(D\) lifts. The strong-density and subgroup-expansion guarantees above came from the enlarged near-unit witness stock, not a claimed density for the original \(\Omega_g\) in this application. Subgroup expansion is a property of the shape and survives translations.

This eliminates subgroup-saturated carriers but does not make the proper progression balanced, does not identify its remaining directions with independent good-prime digits, and provides no middle-amplitude inverse. In particular one cannot substitute this true finite quotient for an arbitrarily fine prime grid in a balance-dependent theorem. See [the exact anchor, subgroup, and hidden-kernel regression](../experiments/original_composite_near_unit_peel.py).
