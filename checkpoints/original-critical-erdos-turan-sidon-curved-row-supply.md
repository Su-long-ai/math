# A deterministic chart supplier on a critical-height Sidon alphabet

Here there is **no input row-cover hypothesis**: the cover is constructed from the defining formula of a classical extremal raw Sidon alphabet. This does not use Sidonicity as a sufficient hypothesis for a general alphabet.

Let \(p\) be an odd prime and \(x_j=2pj+(j^2\bmod p)\), \(1\le j<p\), using the residue in \([0,p-1]\). The raw alphabet \(A=\{x_j\}\) has \(n=p-1\) and height \(M\asymp p^2\). For any fixed integral cubic \(f\), including the nonpure case, and \(|w_j|\le1\), its actual scalar eighth moment satisfies
\[
 \int\left|\sum_{1\le j<p} w_j e(\theta f(x_j))\right|^8d\theta
      \ll_\epsilon p^{6-1/64+\epsilon}.
 \tag{1}
\]
The fifth-power endpoint is still open here by this argument. The construction, not the asserted scalar-moment estimate, comes from [Erdős and Turán, 1941, pp. 212–213](https://www.renyi.hu/~p_erdos/1941-01.pdf#page=1). They prove the raw unordered pair sums distinct: equality of two pair sums first forces the two sums of the indices equal, since the residue difference is smaller than \(2p\); reduction modulo \(p\) then gives equal sums of index squares, hence the same unordered pair. Thus the raw ordered additive energy is exactly \(2n^2-n\). It has no nontrivial three-term AP. In particular every \(W\)-term raw AP contains only \(O(1+\sqrt{W})\) of its points, since different positive pair differences on that AP are distinct. A cover of cost \(O(n)\) by power-long raw arithmetic rows cannot yield this conclusion.

## Unfold the quotient without a loss in total chart capacity

Put \(L_0=\lfloor\sqrt p\rfloor,\ H=\lfloor\sqrt{L_0}\rfloor\). Split the index range into consecutive blocks of length at most \(L_0\). On a block starting at \(j_0\), elementary Dirichlet approximation gives integers \(1\le q\le H\), \(a\) with \(|2j_0 q/p-a|\le1/H\). Subdivide the block into residues \(j=j_0+r+qt\), \(0\le r<q\), and group each such fiber into consecutive chunks of at most \(H\) values of \(t\). The number of chunks on that block is \(O(q+L_0/H)=O(L_0/H)\). Throughout a single chunk the integer
\[
 b(j)=\lfloor j^2/p\rfloor-a t
\]
takes only \(O(1)\) values. Indeed the noninteger expression \(j^2/p-at\) equals a constant depending on \(j_0,r\), plus \((2j_0q/p-a)t+(j-j_0)^2/p\). The first term's variation on the chunk is at most one; the last term ranges in an interval of length at most \(L_0^2/p\le1\). Deducting the integer \(at\) commutes with flooring. Assign each index to its actual value of \(b(j)\); those indices can have holes. On each resulting chart
\[
 x_j=(j_0+r+qt)^2+2p(j_0+r+qt)-p(at+b),
\]
one fixed true quadratic polynomial of the chunk coordinate, with nonzero leading coefficient \(q^2\). Reindexing \(t\) at the start of the chunk doesn't change this coefficient. Thus \(O(p/H)\) genuine degree-six *score* charts of length \(H\asymp p^{1/4}\) cover the entire alphabet with \(O(p)\) capacity. Apply [the original fourth-measure polynomial-chart bound (2)](original-arbitrary-pitch-raw-rows-scalar-fourth-test.md). Its savings factor is \((p/H^6+H^{-1}+H^{-2})^{1/16}\ll p^{-1/64}\), proving (1). This argument uses no probabilistic qualification on the shifts, primes or samples.

## A bounded-curvature quotient digit, not just this single encoding

The same linear-capacity supplier applies to raw sequences on \(1\le j\le N\) of the form
\[
 x_j=P(j)+\sum_{\nu=1}^m c_\nu\lfloor g_\nu(j)\rfloor
\]
when the assigned raw values are distinct integers (or the permitted sparse assignment is used), \(P\) is a polynomial of fixed degree \(d\ge2\), and on the interval the real functions satisfy \(|g_\nu''|\ll 1/N\). The integer coefficients \(c_\nu\), offsets, and first derivatives need not be bounded by a constant. With block length \(\asymp \sqrt N\), choose \(H\asymp N^{1/(2m+2)}\). Simultaneous Dirichlet approximation on each block gives \(q\le H^m\) and integer \(a_\nu\) with \(|qg_\nu'(j_0)-a_\nu|\ll1/H\). There are \(O(H^m+\sqrt N/H)=O(\sqrt N/H)\) residue/chunks per block. Taylor's real remainder is uniformly bounded; on each chunk every \(\lfloor g_\nu(j)\rfloor-a_\nu t\) therefore takes \(O(1)\) values. Group by the full \(m\)-tuple of actual integer remainders. No monotonicity or intersections of contiguous level intervals are assumed. One obtains \(O_m(N/H)\) genuine raw degree-\(d\) polynomials, hence true score degree \(3d\), at linear capacity. If \(N\asymp n\) and \(3d>2m+2\), the same theorem gives a fixed-power gain over \(n^6\), as long as the physical height is polynomial in \(n\). This is a sufficient real quotient structure, not a parametrization supplied by all Sidon sets.


## Stronger: fold the quotient digits into a fixed finite group, including *all* rotations

The \(1/64\) saving above can be doubled for the original alphabet, and a fixed power survives uniformly for all the Sidon variants
\[
 x_j=2pj+[a j^2+bj+c]_p,\quad j\in\mathbb F_p,\quad a\ne0.
\]
Here \([\,]_p\) means the canonical representative from 0 to \(p-1\), including for the first index \(j\). The same elementary sum-and-sum-of-squares proof works after subtracting the linear and constant coefficients. On the original alphabet (or any \(a\) with a bounded signed representative of its square class),
\[
 T_8\ll_\epsilon p^{6-1/32+\epsilon}.
\]
Uniformly for *all* \(a,b,c\),
\[
 \boxed{T_8\ll_\epsilon p^{\,6-(1-1/(4\sqrt e))/32+\epsilon}.}\tag{2}
\]
In particular the simpler saving \(21/800\) holds. This is still not the unrestricted fifth-power conclusion, and it does not treat arbitrary Sidon sets solely on the basis of their energy.

**Elementary finite-group digit lemma.** Suppose on an index block of length \(R\) every occupied raw value has the form
\[
 X(t)=P(t)+\sum_{\nu=1}^m c_\nu v_\nu(t)
\]
with \(\deg P=d\ge2\), \(v_\nu(t)\) integer, and \(v_\nu(t)\) within a fixed distance \(C\) of a real polynomial of degree \(<d\) on that block. The coefficients and the approximating polynomials are free to change between blocks. For simplicity assume the top coefficient of \(P\) is integral; the cleared-frequency argument of the preceding checkpoint also applies if it is rational. Let \(D=3d\). On
\[
 G=(\mathbb Z/(4R+1))\times(\mathbb Z/K)^m
\]
record only the graph vertex \((t\bmod(4R+1),v_1(t)\bmod K,\ldots,v_m(t)\bmod K)\), placing its true weighted phase there and zero elsewhere. Take fixed \(K>2^{d+1}(C+1)\); there is no need to locate short independent lattice vectors or approximate the linear slopes. The group has size \(O_{d,m,C}(R)\).

On a contributing \(D\)-cube, each first-coordinate shift has a unique signed integer lift \(h_i\) of size \(<R\), since all endpoints belong to one real interval. The first coordinate on all vertices is therefore the actual affine sum of those shifts. Each \(v_\nu\), as a function on this Boolean cube, has degree at most \(d-1\): its mixed difference on *any* \(d\)-face is zero modulo \(K\), because the coordinate cube is affine modulo \(K\) and \(d\ge2\); its approximating polynomial has zero \(d\)-fold difference on the lifted face, so the actual integer mixed difference has magnitude at most \(2^d C<K\) and is exactly zero. Vanishing on every such face also kills all larger mixed differences by subtraction. Consequently the Boolean degree-\(d\) part of \(X(t)\) agrees with that of \(P(t)\). In the full \(3d\)-fold difference of the fixed cubic \(f(X)\), any term involving one of the floor digits instead of a leading \(P\) has total degree \(<3d\) on the cube; identifying repeated Boolean variables can only drop degree. The actual frequency, up to sign, is exactly \(D! A_3\operatorname{lc}(P)^3 \prod_i h_i\).

For each fixed nonzero product the physical signed integer shifts have \(L_D\) possibilities, the remaining residue directions have at most \(K^{mD}=O(1)\) possibilities, and the base vertex has \(O(R)\) possibilities. Thus the \(U^D\) kernel has nonzero atom size at most \(L/R^D\). If \(h_i=0\), the two endpoints share the same true index \(t\), so on a nonzero cube all its other digit coordinates agree as well: that whole shift is zero in \(G\). The zero atom is \(O(1/R)\). Every kernel is nonnegative, at least the \(2^D\)-th power of its row mean as before. For \(O(n/R)\) blocks covering a full parameter interval of length \(O(n)\), testing against the original scalar fourth measure and interpolating gives the previous polynomial-row formula with \(H=R\). Unequal final blocks can be padded; the normalization uses available capacity, never pretends the padding consists of true roots.

**Application and external input.** Choose a signed integer \(a_0\) in the square class of \(a\) modulo \(p\), and \(u\) with \(au^2\equiv a_0\bmod p\). For a square \(a\) take \(a_0=1\); when \(p\equiv3\bmod4\) one of \(\pm1\) always works. Otherwise [D. A. Burgess (1957), Theorem 2, p.107](https://www.cs.umd.edu/~gasarch/TOPICS/res/burgess.pdf#page=2) supplies a positive nonresidue \(a_0\ll_\varepsilon p^{1/(4\sqrt e)+\varepsilon}\) when needed. That theorem controls only this integer representative, not our moments. Reparametrize by the actual permutation \(j=[ut]_p\) and normalize \(b'=bu\bmod p,\ c'=c\bmod p\). Then
\[
 x_j= a_0t^2+(2pu+b')t+c'
 -2p^2\left\lfloor ut/p\right\rfloor
 -p\left\lfloor(a_0t^2+b't+c')/p\right\rfloor .
\]
These are actual integer identities, not a promotion of a first-power congruence to a higher modulus. On blocks of length \(R\asymp\sqrt{p/|a_0|}\), the first digit is within 1 of an affine function, the second is within a fixed constant of its affine tangent (including the rounding error). The lemma therefore gives true sextic frequency \(720 A_3a_0^3\prod h_i\) and the scalar upper
\[
 T_8\ll L p^6(p/R^6+1/R+1/R^2)^{1/16}\ll Lp^6 R^{-1/16}
\]
for the indicated \(a_0\). This proves (2), including the arbitrary rotations for which treating the first digit as its unfolded linear residue without its floor would be invalid.

[Exact check of the introductory ordinary-row construction](https://github.com/Su-long-ai/math/actions/runs/48838485466/job/150171619537): four primes through \(65537\); all 65,536 occupied indices of the largest classical stock were assigned to their exact scalar chart. This finite check verifies the identities, not the asymptotic exponent.

**Exact lift regression and independent audit.** [Run 48839690046, job 150175968558](https://github.com/Su-long-ai/math/actions/runs/48839690046/job/150175968558) passed. It checked the integer formula on every root of the three rotations tested, including two full 65,537-root alphabets; accepted genuine 64-vertex cubes, rejected candidates whose physical digit vertices did not match, and checked negative as well as positive Fourier differences. A separate 512-vertex check used a provably nonaffine second-degree floor digit with a nonzero second difference of 1,152, invisible modulo 32, and verified the exact ninth coefficient. Thus the argument genuinely allows lower-degree Boolean digits rather than presupposing all digits lift affinely. Independent checks of both the finite quotient and the one-floor alternative are in [the short-cube note](https://github.com/Su-long-ai/math/blob/00c51864f51223bdd35e5a02ed5d8ca7fda0c4cc/notes/support-erdos-turan-short-cube-true-lift.md).


## The whole high-amplitude sector of the rotated examples is below the fifth scale

First take weight (1) on the *complete* rotated parametric alphabet. The pointwise rational localization below is for this unweighted alphabet; the concluding Hilbert-space argument transfers the **mass bound**, not the same pointwise localization, to arbitrary bounded weights and arbitrary holes measured on the ambient  $p$-scale. Put \(\gamma=\log_p |a_0|\). For any sequence \(V=p^{1-o(1)}\) (including every fixed positive fraction of \(p\)),
\[
  \int_{|F|\ge V}|F|^8\ll p^{4+3\gamma+o(1)}.
  \tag{3}
\]
For the classical family or \(a_0=\pm1\), this is \(p^{4+o(1)}\); for any rotation one may take exponent \(4+3/(4\sqrt e)+o(1)<5\), interpreting the arbitrarily small Burgess loss as above. This is **not** the upper for all amplitudes. The lower-amplitude remainder could still carry the hypothesized excess; (2) is the stated whole-spectrum result.

**Unfold true gates before applying Weyl inequalities.** Choose balanced parameter blocks of lengths comparable to \(R\asymp\sqrt{p/|a_0|}\), with the constant digit modulus \(K\) in the preceding proof. At a given \(\theta\) with \(|F|\ge V\), some block has its finite-group \(U^6\) average at least \(p^{-o(1)}\), by the triangle inequality and the \(64\)-power cube lower. On a true accepted cube the frequency is precisely \(\lambda\prod_{i=1}^6 h_i\), \(\lambda=720 A_3a_0^3\), common to *all* blocks. Sum over the base \(t\), the six signed physical shifts \(|h_i|\le O(R)\), and the constantly many possible transverse base residues and shift residues. Put back the indicator that all 64 index vertices are in the block (one-dimensional interval), and the two residue constraints at each vertex. For the true integer functions \(G_1(s)=us,\ G_2(s)=a_0s^2+b's+c'\), each constraint
\[
 \lfloor G_\nu(s)/p\rfloor\bmod K=j
 \quad\Longleftrightarrow\quad
 G_\nu(s)\bmod(Kp)\in[jp,(j+1)p)
\]
is an interval test on a cyclic group. Its Fourier coefficient \(\ell^1\) norm is \(O(\log(Kp))\) by the finite geometric sum. Similarly implement the first-coordinate block gate on a cyclic group of length at least \(32R+32\), shifted locally, so every physical \(t+\sum\omega_i h_i\) is represented without alias. Thus after expanding all gates separately (a constant number), conditioning on \(t\) and using the triangle inequality, some normalized six-shift sum has magnitude at least \(p^{-o(1)}\):
\[
 \left|\mathbb E_{h_i\in[-C R,C R]}
     e\big(\lambda\theta\prod h_i+P_2(\mathbf h)\big)\right|\ge p^{-o(1)}.
\]
The remaining phase \(P_2\), with arbitrary real coefficients, has degree at most two because every \(G_\nu\) does. The boxes can be taken of one common side comparable to \(R\); the physical cube sum uses uniform group shifts, with cutoffs enforced by the gates. All the normalizing ratios are bounded constants. In particular no coefficient gauge has been assumed smooth just because the frequency was feasible.

Group the directions into three blocks of two and apply three successive box Cauchy–Schwarz inequalities. Mixed third differentiation annihilates \(P_2\). What remains is a large trilinear average \(e(\beta D_1D_2D_3)\), \(\beta=\lambda\theta\), where the \(D_i\) are independent differences of two products of pairs of short interval variables. With \(B\asymp R^2\), each \(D\) is supported in \([-CB,CB]\) with maximum atom \(p^{o(1)}/B\). Indeed a nonzero short product has only divisor-many representations, and the product's \(O(1/R)\) atom at zero contributes \(O(1/R^2)\) to the maximum difference convolution. The nonzero product \(D_1D_2\) therefore has maximum atom \(p^{o(1)}/B^2\), squared \(\ell^2\) norm at most \(p^{o(1)}/B^2\), and its omitted zero contribution is \(O(p^{o(1)}/B)\).

For clarity, choose \((a,q)=1,\ 1\le q\le C'B^2\) by Dirichlet with \(\xi=\beta-a/q\) and \(|\xi|\le1/(C' q B^2)\), where \(C'\) is a fixed large constant. On the range for \(D_3\), different residue classes give frequencies \(\beta D_3\) spaced by at least \(1/(2q)\). Partition into \(O(1+B/q)\) groups with at most one integer per residue class. The additive large sieve for a trigonometric polynomial of length \(O(B^2)\), using the preceding two \(\ell^\infty/\ell^2\) bounds and Cauchy–Schwarz, bounds the squared trilinear average by \(p^{o(1)}(1/B+1/q)\). Hence \(q=p^{o(1)}\). If \(\xi\ne0\), within any one residue class the frequency separation is at least \(q|\xi|\), without wrap, since \(B|\xi|\ll1\). Apply the same large sieve in each of the \(q\) classes to obtain \(p^{o(1)}(q/B+1/(|\xi| B^3))\). It follows that \(|\xi|\le p^{o(1)}/B^3\); this also holds if \(\xi=0\). Consequently the *same original* large-value angles are covered by the \(p^{o(1)}\) strips
\[
            \|\lambda q\theta\|\le p^{o(1)}R^{-6},\qquad q\le p^{o(1)} .
\]
No independent choice for each physical root is made.

**Pay these wider strips on the actual spaced raw stock.** Consecutive physical \(x_j\), in canonical \(j\)-order, are at least \(p+1\) apart, apart from the harmless choice of endpoints. A binary score interval of *ordinary integer span* \(Z\ll p^{3+o(1)}\) therefore contains at most \(p^{1+o(1)}\) true pairs. To see this, separate any bounded number of small roots and put the larger input on \(|y|\asymp D\), \(D\gg p\). The other input has \(O(\min(p,D/p))\) choices up to an absolute constant; for each one, monotonicity and \(|f'(y)|\gg_f D^2\) give \(O_f(1+\min(D,Z/D^2)/p)\) choices of \(y\). Its nonconstant contribution is \(O_f(p^{-2}\min(D^2,Z/D))\ll p^{-2}Z^{2/3}\), and the unit term costs \(O(p)\). Bounded polynomial critical points do not affect this bound. Thus each ordinary quartet-score interval of that span contains at most \(p^{3+o(1)}\) quartets after two true roots are fixed. A Fejér majorant for one of the displayed strips, of order \(N=R^6/p^{o(1)}\), pulls back only defects of size \(O(|\lambda|qN)\le p^{3+o(1)}\): the factor \(|a_0|^3\) in \(\lambda\) is cancelled by the choice of \(R\). For each first quartet there are at most \(p^{3+o(1)}\) second quartets in that ordinary window. The strip therefore holds at most \(p^{7+o(1)}/N=p^{4+3\gamma+o(1)}\) weighted eighth mass. Summing the subpower denominator bank proves (3). See also [the independently established classical one-floor case and its distinct primitive-\(p^2\) estimate](https://github.com/Su-long-ai/math/blob/e93f4dfed58726203be286b32b973a3c8999d733/notes/support-erdos-turan-short-cube-true-lift.md).


**Transfer the sharp band bound to arbitrary weights without asserting pointwise unweighted localization.** For any \(|w_j|\le1\), the same bound (3) holds for \(\Omega=\{|F_w|\ge p^{1-o(1)}\}\), including arbitrary deleted rows, with amplitude still measured relative to the original \(p\). If the weighted eighth mass on \(\Omega\) is nonzero, normalize its restriction to a probability \(\pi\). Set \(v_\theta=p^{-1/2}(e(\theta f(x_j)))_j\). These unit vectors all satisfy \(|\langle v_\theta,\overline w/\|w\|_2\rangle|\ge V/p\) for \(\theta\in\Omega\). Choose unimodular scalars to align these inner products on averaging. The square norm of the average is at least \((V/p)^2\), so
\[
  \iint |F_{\bf1}(\theta-\phi)|\,d\pi(\theta)d\pi(\phi)
         \ge p(V/p)^2 .
\]
Since \(|F_{\bf1}|\le p\), for some actual \(\phi\in\Omega\) a proportion \(\gg(V/p)^2=p^{-o(1)}\) of the *original weighted eighth mass in that band* has \(|F_{\bf1}(\theta-\phi)|\ge p(V/p)^2/2=p^{1-o(1)}\). Thus the same subpower denominator list of unweighted narrow strips, now shifted by that one \(\phi\), contains that fraction. The physical spacing and the Fejér upper are uniform in the strip center and in the original bounded weights: one only majorizes the Fourier coefficients by the true unweighted defect counts on the full alphabet. Their total price remains \(p^{4+3\gamma+o(1)}\), and division by the retained subpower fraction introduces no power loss. This does not imply that every weighted high angle is near an unshifted rational. It also does not change the reference amplitude \(p^{1-o(1)}\) into the size of an arbitrarily much smaller subset.

[Further exact regression](https://github.com/Su-long-ai/math/commit/5a0276edf81defaa140eaf1aa22f0cb4236e35ee) checks the cyclic digit indicator identity, including negative polynomial arguments; and checks the cancellation of an actual quadratic nuisance term by the three grouped box differences. These are finite tests of the ingredients, not a test for an asymptotic irrational angular claim.
