# Work in the address lattice, not the raw-root lattice: sharp cubic occupancy up to dimension log M / log log M

**Proved.** Fix \(f\in\mathbb Z[X]\) of degree three, \(M\ge 3\), and let \(C\) be a symmetric convex body about the origin in dimension \(r\), \(\Gamma\) a lattice (possibly on a subspace), and \(\pi\) a real linear form with \(\pi(\Gamma)\subset\mathbb Z\). Write \(B=|\pi(\Gamma\cap C)|\), counting **distinct** readings. Suppose \(X\subset[-M,M]\cap\mathbb Z\) comes with addresses \(z_x\) in one translate of \(C\) with
\[
                 z_x-z_y\in\Gamma,\quad \pi(z_x-z_y)=f(x)-f(y).
\]
No norm, index, integrality or height hypothesis is imposed on the coefficients of \(\pi\) in the given coordinates. Then
\[
 \boxed{\quad |X|\le B^{1/3}\exp\!\big(O_f((r+1)\log\log(3M))\big).\quad}           \tag{1}
\]
In particular the sharp \(M^{o(1)}B^{1/3}\) holds if \(r=o(\log M/\log\log M)\), equivalently \(r\log(2+r)=o(\log M)\). As in [the fixed-rank argument](original-sharp-cubic-occupancy-every-fixed-rank.md), this includes real nonproper GAPs of the indicated rank using the subgroup of integer addresses with integral reading. The usual fixed-rank and growing-rank sharpness example is the interval containing the first \(m\) cubes.

The difference from [the first growing-rank proof](https://github.com/Su-long-ai/math/blob/f7d8469a6141bc683f3e2424630d3ce46fd6018c/notes/original-growing-rank-cubic-occupancy-and-near-solid-band.md) is that here **no universal bound on coefficients of short raw relations is used**. Instead choose a modulus on the address body, then lift its dual linear functionals directly to approximate integer Taylor readings. The codimension is bounded by the ambient address rank. A small *constant* error in each reading suffices. This bypasses the previous square-root-log restriction. The unrestricted scalar eighth moment is **OPEN**: the discussion in §5 distinguishes growing genuine bands from arbitrary intermediate ones.

## 1. Cheap missing modulus, with explicit overhead

Intersect \(C\) with \(\{|\pi|\le C_f M^3\}\), calling the result \(C_0\); choose \(C_f\) so that \(|f(x)|\le C_f M^3\) throughout. Hence every actual address difference is in \(2C_0\). Take \(1\le r\le\log M\); larger dimensions are trivial in (1), and dimension zero gives at most three roots. Use the enlarged symmetric ball
\[
                          C_1=H C_0,\qquad H=10^5(r+1)^3 .
\]
We claim there is a positive integer \(d\) such that
\[
 \pi(\Gamma\cap C_1)\cap d^3\mathbb Z=\{0\},\qquad
 d\le B^{1/3}\exp\!\big(O_f((r+1)\log\log(3M))\big).                 \tag{2}
\]
Here and below a small bounded range of \(M\) may be absorbed in the constants; for (2) choose \(d^3\) greater than the reading height there.

Use the [decreasing-radius sieve](https://github.com/Su-long-ai/math/blob/f7d8469a6141bc683f3e2424630d3ce46fd6018c/notes/original-growing-rank-cubic-occupancy-and-near-solid-band.md#2-uniform-modulus-construction-and-occupancy) with \(P=(\log M)^3\), and an integer \(L=\lceil 20\log M\rceil\). At stage \(i\), radius \(t_i=2-i/L\) in units \(C_1\), count distinct readings \(B_i\) in \(\pi(\Gamma\cap t_i C_1)\) divisible by \(d_i^3\), initially \(d_0=1\). At the start
\[
           B_0\le (1+8H)^r B,\qquad B_0\ll_f H M^3,
\]
by covering with translates of \(C_0/2\), using differences within each translate, and by the integer reading height, respectively. If \(B_i>(1+8L(2P)^3)^r\), the same cover by cells of diameter \(1/(L(2P)^3)\) supplies an address difference \(v\) of that small norm in \(C_1\) units with \(d_i^3\mid\pi(v)\ne0\). These covering numbers follow by volume comparison of disjoint half-radius balls around a maximal separated family. Pick a prime \(p\in[P,2P]\) not dividing \(\pi(v)\) *after* this choice; there are at most \(O_f(\log M)\) forbidden primes and \(\gg P/\log P\) candidates. Put \(d_{i+1}=p d_i\). The translates by \(jv,\ 0\le j<p^3\), of representatives for \(B_{i+1}\) fit in the old ball, have old divisibility, and give distinct readings by reduction modulo \(p^3\). Thus \(p^3 B_{i+1}\le B_i\). The iteration must end before \(L\) steps by \(B_i\ge1\) and the height bound. Its modulus satisfies \(d_i^3\le B_0\).

On stopping, \(B_i\le\exp(O(r\log\log(3M)))\). At most \(O_f(B_i\log M)\) primes divide any nonzero remaining reading. A further prime of size at most \(\exp(O_f((r+1)\log\log(3M)))\) avoids them all, by the same elementary dyadic prime bound. Multiply the current modulus by that prime. This proves (2) on \(C_1\); the number of rounds has **not** been multiplied by a covering-loss exponent.

## 2. Elementary Euclidean transference, stated with polynomial constants

For a full Euclidean lattice \(L_0\) of dimension \(b\ge1\), minimum nonzero length \(\lambda\), its dual is spanned **over the reals** by vectors of length at most \(16 b/\lambda\). We give the short proof to track the dependence on dimension; no integral basis of this size is required.

Normalize \(\lambda=1\) and set \(t=4\sqrt b\). For
\(G(x)=\sum_{v\in L_0}\exp(-\pi t^2 |v-x|^2)\), one has \(G(0)\ge1\), while for \(|x|=1/2\) all distances are at least \(1/2\). The shell \([j/2,(j+1)/2)\), \(j\ge1\), has at most \((j+2)^b\) points by disjoint half-balls. Thus \(G(x)\le\sum_{j\ge1} (j+2)^b e^{-4\pi b j^2}<1/4\).
By Gaussian Poisson summation,
\[
 G(x)=\frac{1}{t^b\det L_0}\sum_{u\in L_0^*} e^{-\pi |u|^2/t^2} e(\langle u,x\rangle).
\]
The dual weight at \(|u|>4t\sqrt b\) is at most \(2^{b/2}e^{-8\pi b}\) times total dual weight: factor out \(e^{-8\pi b}\) and apply Poisson at zero with \(\sqrt2\,t\), noting that the primal Gaussian sum at zero only decreases. If the remaining dual vectors failed to span, a vector \(x\) of length \(1/2\) perpendicular to all of them would have \(G(x)>G(0)/2\), a contradiction. Rescale to prove the assertion.

## 3. Short dual directions recover exactly the reading that matters

Use a linear Euclidean normalization in which \(C_0\) contains the Euclidean unit ball and lies in the ball of radius \(r\). Indeed choose \(r\) vectors of \(C_0\) of maximal absolute determinant as basis. In these coordinates the body contains the \(\ell^1\) unit ball by symmetry and lies in the \(\ell^\infty\) unit ball by maximality; rescale by \(\sqrt r\). Restrict to the span of \(\Gamma\). Define the finite-index sublattice
\[
                          \Lambda=\{z\in\Gamma:d^3\mid \pi(z)\}.
\]
Every vector of \(\Lambda\) of Euclidean length at most \(H\) is killed by \(\pi\), by (2). It need **not** be zero. In particular a naive lower bound on the shortest vector of \(\Lambda\) would be invalid.

Select a sequence of vectors in \(\Lambda\) as follows. If the projection off the span already selected has a nonzero vector of length \(\le H/(2\sqrt r)\), lift one such vector to \(\Lambda\) and reduce it along the preceding vectors in reverse Gram–Schmidt order. Each previous orthogonal component has magnitude at most half the corresponding Gram–Schmidt length, by nearest-integer subtraction. Its full lift has length at most \(H\), since all selected Gram–Schmidt lengths are at most \(H/(2\sqrt r)\) and there are at most \(r\) directions. Thus \(\pi\) vanishes on the whole selected span \(U\). The projections are genuine lattices: \(U\) is spanned by lattice vectors, so one may extend a basis of the primitive lattice \(\Lambda\cap U\) to a basis of \(\Lambda\). This is independent of the possibly nonprimitive vectors used for reduction.

When this procedure ends, the projection of \(\Lambda\) onto \(E=U^\perp\) in its original span has minimum \(>H/(2\sqrt r)\), or \(E=0\). By §2, \(E\) is spanned by at most \(r\) vectors \(v_i\in\Lambda^*\) of lengths \(\le32 r^{3/2}/H\); we used that the dual of the projected lattice lies in the original dual. The restriction of \(\pi\) identifies with a vector in \(E\), so
\[
                   \pi=\sum_i c_i v_i\quad\text{on }\Gamma .           \tag{3}
\]
Here a vector denotes its pairing functional. For each \(i\) some integer \(a_i\) satisfies
\[
          v_i(z)\equiv a_i\pi(z)/d^3\pmod1\qquad(z\in\Gamma).          \tag{4}
\]
Indeed \(v_i\bmod1\) factors through the subgroup \(\pi(\Gamma)\bmod d^3\) of the cyclic group. Every character of that subgroup extends to the cyclic group (or evaluate it on its generator). Surjectivity is unnecessary.

Fix any residue class of raw roots mod \(d\), and choose one actual root \(x_0\) in it. Write \(h=x-x_0\), \(g_h=z_x-z_{x_0}\), and \(F_2(h)=f(x_0+h)-f(x_0)-\operatorname{lc}(f)h^3\). Since \(d\mid h\), (4) implies the following are **integer** labels:
\[
                   Y_i(h)=v_i(g_h)-a_i F_2(h)/d^3 .
\]
They differ from the real quadratics \(-a_i F_2(h)/d^3\) by at most
\[
                  |v_i(g_h)|\le2r\cdot32r^{3/2}/H<1/32.              \tag{5}
\]
By (3), \(h^3\) belongs to the real span of \(1,h,h^2,Y_i\) on these actual points. Indeed \(\sum_i c_i v_i(g_h)=f(x)-f(x_0)\) exactly. A large multiplier \(a_i\) does not appear in the error. If \(\pi=0\) all scores coincide and there are at most three roots.

## 4. Greedy integer columns at constant error

Use the [greedy weighted order](original-greedy-cubic-labels-and-true-spectrum-jumps.md) on these \(s\) distinct inputs, \(s\le2M+1\): increasing weight for \(h^a Y^{\boldsymbol b}\) with \(\mathrm{wt}(h)=1,\ \mathrm{wt}(Y_i)=3\); decreasing \(|\boldsymbol b|\) at a tie and then lexicographic. Keep independent columns greedily until reaching rank \(s\), guaranteed by the Vandermonde. By the exact span, the retained columns all have \(a\le2\). The nonzero integer determinant is unchanged on subtracting the corresponding quadratics from the labels: all correction monomials have strictly lower weight and so belong to the span of previous retained columns.

Let \(D=\lceil 8\log(3M)\rceil\). There are at most \(C_*=3\binom{r+D}{r}\) retained columns with \(|\boldsymbol b|\le D\). If \(s>2C_*\), the determinant has magnitude at most
\[
            s!(2M)^{2s}32^{-D s/2}<1
\]
by (5), impossible. Thus each residue class has at most \(6\binom{r+D}{r}\) roots, at most \(\exp(O((r+1)\log\log(3M)))\) since \(r\le\log M\). Multiply by (2) to get (1). In fact the binomial cost alone would allow \(r=o(\log M)\).

## 5. Two original scalar consequences and the exact frontier

For \(\ell=\log(3K)\) assume
\[
                    \ell\log(2+\ell)\log\log(3M)=o(\log M).           \tag{6}
\]
For any \(B_0\subset\mathbb Z\) with \(|B_0+B_0|\le K|B_0|\), a translated copy contains scores of at most \(M^{o(1)}|B_0|^{1/3}\) actual roots. Apply [Raghavan, arXiv:2512.11217v2, Question 1.2, Theorem 1.4 and Definition 2.6](https://arxiv.org/pdf/2512.11217v2) in \(\mathbb Z\): \(B_0\) is covered by \(\exp(O(\ell\log(2+\ell)))\) translates of a convex coset progression of dimension \(O(\ell\log(2+\ell))\) and cardinality at most \(\exp(O(\ell\log(2+\ell)))|B_0|\). Its finite subgroup is zero. Use (1) on the integer homomorphic image of the lattice points, **without** replacing the convex progression by an axis-aligned one. This consequence, not the direct bound (1), uses the cited preprint.

Let \(F(\theta)=\sum_{x\in A}e(\theta f(x))\), \(n=|A|\), \(T=\int |F|^8\). Suppose \(0<c,c'\le1\), \(\Omega=\{|F|\ge c n\}\), and \(\mu=|\Omega|\) satisfies \(\mu n^8\ge c'T\). If \(\ell=\log(3/(cc'))\) satisfies (6), then
\[
                            T\ll_{f,\epsilon} M^\epsilon n^5 .        \tag{7}
\]
Indeed the [quantified solid-band argument](https://github.com/Su-long-ai/math/blob/ac79b53ed341b5f7c886e3d1e8060dc6a2104210/checkpoints/astra63-square-root-log-rank-cubic-occupancy.md#3-a-true-near-full-band-with-nonconstant-polylogarithmic-or-subexponential-losses) gives a set of \(\ge n(cc')^{O(1)}\) genuine roots whose scores lie in one translate of a set with doubling \((cc')^{-O(1)}\) and size at most \((cc')^{-O(1)}/\mu\), unless \(n\ll c^{-2}\) (in which case \(n=M^{o(1)}\) suffices). This uses the polynomial Balog–Szemerédi–Gowers theorem applied to the actual heavy convolution layer, not a rank hypothesis on the band. Apply the preceding estimate and use \(cc'\ge M^{-o(1)}\), obtaining \(n\le M^{o(1)}\mu^{-1/3}\) and then (7). This allows, for example, \(c,c'\ge\exp(-(\log M)^{1-\sigma})\) for every fixed \(\sigma>0\), and even \(\log(1/(cc'))=o(\log M/(\log\log M)^2)\). It does not automatically include every possible \(M^{-o(1)}\) loss.

Separately, the [all-step genuine progression receiver, §§5, (10)–(12)](original-sharp-cubic-occupancy-every-fixed-rank.md) holds at any dominant amplitude with \(r\log(2+r)=o(\log M)\): use (1) at rank \(r+1\) in the box of real frequencies, observing that the elementary Fejér kernel, orthant, summability and separation factors there are only \(\exp(O(r))\). One should still verify the actual near-efficient covering assumption. An arbitrary dominant band need not have either supply by any argument here. The isolated central signed case and a dispersed intermediate dominant amplitude remain unresolved.
