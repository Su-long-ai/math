# Independent physical pairs at a genuine old mark; a weighted inverse sieve and four-owner modulation

**Status. Proved transfer and dispersion, for every fixed excess.** An arbitrary pair of actual roots in an owner need not be the pair defining its native mark. After the true mark at a balanced prime \(p\) and with the same real signed shift, a second, smaller prime \(q\) sees nearly two dimensions on **every** such pair. In particular the swap-gap frequency can now be chosen separately after **all four** actual source roots on this marked ledger. This does not transfer cancellation to frequency zero, to the old prime in place of the second one, or to arbitrary joint weights on the two owners.

## 1. A single positive weight that keeps the physical winner

Let \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\), \(M\le n^{C_0}\), \(f\) a fixed integral cubic. Write \(e(x)=\exp(2\pi i x)\), \(L=n^{o(1)}\). Let \(r_z\) count ordered \(P\in A^4\) at the true integer sum \(z(P)=\sum f(P_i)=z\). Suppose
\[
              T=\sum_z r_z^2\ge n^{5+\delta},\qquad 0<\delta\le1.
\]
Mark a pair of the four source positions by \(t(P)=f(P_1)+f(P_2)\); positions can be permuted. Use \(p\in[n,2n]\) prime. Write \(i=(z,t\bmod p)\), \(m_i=\#\{P\text{ in }i\}\), and for \(r_z>0\)
\[
 \lambda_i=\frac{r_z}{r_z+p m_i},\quad
 \sum_{t\bmod p}\lambda_i^{-1}=2p,\quad
 \lambda_i m_i\le r_z/p,\quad
 \sum_i\lambda_i m_i^2\le T/p.                                 \tag{1}
\]
Use **all** \(P,Q\) in the same cell, at weight \(\lambda_i\). For any other two distinct slots \(a,b\) (possibly the same pair) write \(s(P)=f(P_a)+f(P_b)\). With \(F(\theta)=\sum_{x\in A}e(\theta f(x))\), Cauchy gives, for every real \(d\),
\[
 \sum_i\lambda_i\left|\sum_{P\in i}e(d s(P))\right|^2
 \ \ge\ {1\over2p}\sum_z\left|\sum_{z(P)=z}e(d s(P))\right|^2
 ={H(d)\over2p},\qquad H(d)=\int |F(\theta)|^4|F(\theta+d)|^4\,d\theta .
                                                                    \tag{2}
\]
For instance in a mixed-row convention take \(P=(x_0,y_1,x_2,y_3)\), \(Q=(y_0,x_1,y_2,x_3)\). The first pair gives the old match \(f(x_0)-f(x_1)\equiv f(y_0)-f(y_1)\bmod p\); the first and third positions give the actual crossed real phase. The weights are independent of \(q,d\) and the test. Changing either endpoint on a set of owners \(B\) costs at most \(2p^{-1}\sum_{P\in B}r_{z(P)}\) in absolute mass. We never infer this by comparing a bare \(o(T)\) error to \(T/p\).

## 2. Crossings with repeated physical curves: the mark need not be on the projected roots

Here is a stronger version of the [marked-prefix curve argument](original-marked-prime-prefix-curves.md). It dispenses with the algebraic relation of the mark to the plotted points. We include the proof because ordinary point-curve incidence with only a bounded degree assumption would not suffice.

Take \(Y\subset A^2\), \(B=|Y|\); attach **any injective integers** \(s_y\) of polynomial height to the points. For each \(p\in[n,2n]\), \(t\bmod p\), choose an arbitrary nonzero real or complex polynomial \(G_{p,t}\) of degree \(\le D\), \(1\le D\le n\). The counted points are those with
\[
                G_{p,s_y\bmod p}(y)=0.
\]
Their total multiplicity over \(p\) is
\[
        I\ \ll L\left[B+D^4 n^2+D^2 B^{2/3} n^{4/3}\right].         \tag{3}
\]
It is essential that a pair of points assigned to the **same label** forces \(p\mid s_y-s_{y'}\ne0\). This is a condition on marks, not on unmarked incidences.

Factor over \(\mathbb C\), and assign each counted point to just one factor in that cell. There are \(C\ll D n^2\) resulting curve labels, which can repeat the identical physical factor \(E\). A factor of degree \(e\) with \(>e^2\) assigned real points is real up to scaling by Bézout with its conjugate. Small groups are paid by \(O(CD^2)\). Choose generic linear coordinates so every surviving factor has nonzero coefficient of \(Y^e\) and all physical vertices have different horizontal coordinates. The new leading coefficient is constant, so there is no vertical asymptote at finite horizontal position. Split at the horizontal coordinates of \(E=\partial_Y E=0\), at most \(e(e-1)\) values. The bounded root count and implicit function theorem give \(O(D^3)\) simple graph arcs per label and at most \(O(D^3)\) omitted points on the cuts. On each arc join consecutive assigned points; singleton lists can be discarded. Thus the number of edges is at least \(I-O(CD^3)\). Edge multiplicity is at most \(L\), by the nonzero divisor observation and the single assignment per point and prime.

The crossing count must allow the *same* real curve to serve many primes or cells. For a fixed such \(E\) let \(S_E=|Y\cap E|\le D n\) by the grid bound for a nonzero polynomial (in the original coordinates). If \(\ell\) runs over its retained labels, let \(k_\ell\ge2\) count the retained vertices on that copy, and \(b_E\) the number of copies. Then
\[
                \sum_{\ell\text{ on }E} k_\ell^2
                  \le 2\sum_\ell k_\ell(k_\ell-1)
                  \le L S_E^2.                                  \tag{4}
\]
Indeed the pair condition applies to all assigned pairs on a label, even when they are not adjacent in the drawing.

For clarity, one can draw the graph as follows. Only the compact portions of the smooth arcs between their first and last assigned points are used. Enclose each graph vertex in a disjoint sufficiently small disk. Only original arcs through that vertex may enter; by shrinking disks each local arc is simple and meets the boundary transversely. Distinct branches of the same physical curve on the compact portions are disjoint after the critical cuts. Give each label a different sufficiently small generic vertical translation of its arcs. No translated component goes through an original vertex, and no two translated components coincide. Outside the disks, Bézout bounds intersections by \(D^2\) per pair. In a disk, if the copy marks the center, replace its incident short pieces by radial segments to the center; other copies pass through without a change. Generic translations avoid overlapping radial segments; a further arbitrarily small local perturbation separates multiple crossings. Each radial segment meets a different translated arc in \(O(D)\) points by the line-curve bound (a translated line through the center was excluded). The same bound holds for two segments, up to an absolute constant. Different physical factors can share at most \(D^2\) original vertices. For labels on the *same* factor only a disk at a mark on one of the two labels needs to be charged beyond the translated-curve count. In particular no cost per unmarked vertex is required when both copies simply pass through. The whole drawing has crossing number at most
\[
 O\left(D^3 C^2+D\sum_E b_E\sum_{\ell\text{ on }E}k_\ell\right)
 \ \ll L D^3(C^2+n^2 C)\ll L D^5 n^4,                            \tag{5}
\]
using (4). This argument also covers vertices lying on very many unmarked curves: only pairwise intersections and marked detours are charged.

Delete parallel duplicates at loss \(L\) in edge count. The usual simple-graph crossing lemma (for example, [Székely, 1997](https://doi.org/10.1017/S0963548397002976)) gives at most \(L(B+D^{5/3}B^{2/3}n^{4/3})\) edges before this deletion. Adding back the cut costs proves (3). No uniform bound on the number of ordinary geometric curves through two points is assumed.

### Applying (3) inside a true four-score

Let \(\pi(P)=(P_a,P_b)\) be **any** ordered two different positions. At every \(z,p,t\) choose an arbitrary polynomial of degree \(\le D\) in these two physical coordinates. Then, uniformly for \(D\le n^{\delta/32}\),
\[
 \mathbb E_{p}\sum_P r_{z(P)}
     {\bf1}_{G_{z(P),p,t(P)\bmod p}(\pi(P))=0}
        \ \le\ L T n^{-\delta/12}.                               \tag{6}
\]
To see this, remove the bounded number of small actual roots so that every actual binary score has \(\le L\) representations. Indeed after transformation to \(X^3+\kappa X\), the centered sum is a product of the root sum and an integral quadratic, and the tail avoids its zero. The deletion costs \(O_f(T^{7/8})\) by Hölder. Ignore \(z\) with \(r_z\le n^{1+\delta/2}\), costing at most \(n^{5+\delta/2}\).

For a remaining \(z\), make a bipartite multigraph of true owners with left vertex \(\pi(P)\), right vertex the true integer \(t(P)\). Both degrees are at most \(L\): the first fixes the missing binary score; the second fixes both binary scores. Greedy coloring into \(\le L\) matchings gives injective plotted points and injective marks simultaneously. Apply (3) in each color. If \(N\asymp n/\log n\) is the prime count, the ratio to \(N r_z\), summed over colors, is at most
\[
  L\left(n^{-1}+D^4 n/r_z+D^2(n/r_z)^{1/3}\right).               \tag{7}
\]
In particular (7) is \(O(Ln^{-5\delta/48})\) for the indicated \(D\). Thus in (6) one may use the conservative exponent \(\delta/12\) for this whole range; for \(D=n^{o(1)}\) the exponent is \(\delta/6\) up to \(L\). This estimate includes different plotted pairs from the original mark; the marking and physical phase in (2) are unchanged.

## 3. The stronger count at full unweighted marked multiplicity

We will change the decomposition into owners. To do so, paying a deletion only with (1) is insufficient: the weight is not generally preserved. The following strengthening uses **unweighted** squares and no large-cell cap. In this and the next sections an owner may in fact be a signed four-tuple, with
\[
 z(P)=\sum_{j=1}^4 \epsilon_j f(P_j),\qquad
 t(P)=\epsilon_1 f(P_1)+\epsilon_2 f(P_2),\qquad
 \epsilon_j\in\{1,-1\}.
\]
The signs are the same for both owners. Its square moment is still \(T\). Permuting the two marked slots is immaterial. Write \(W_p=\sum_i m_i^2\) and \(b_i\) for the number of owners in the cell hitting its chosen physical polynomial on any preassigned pair of slots, not necessarily the marked pair. For \(D\le n^{\delta/16}\),
\[
 \boxed{\displaystyle
       \sum_{p\in[n,2n]}\sum_i m_i b_i\ \le\ L n^{-\delta/32} T .
       }                                                       \tag{8}
\]
All prime sums here and below are over primes only, and \(i\) includes the mark and the full integer \(z\). In particular the scale on averaging over \(p\) is \(n^{-\delta/32+o(1)}T/n\), not merely \(o(T)\).

First, \(\sum_p W_p\le L(T+n^5)\): the true integer equality \(t(P)=t(Q)\) costs \(T_4^2\le Ln^4\) before summing over primes, and each nonzero difference occurs on \(\le L\) primes. The fourth-moment estimate follows by the same nonzero binary difference divisor bound. Discard words with a bounded exceptional root as above and any pair of equal roots among the eight. Before marking this costs at most
\[
            O_f(T^{7/8})+O(n I_6),\qquad
 I_6=\int |F|^6\le\sqrt{T T_4}.
\]
Indeed an identification of two positions gives either the constant \(n\) or an extra sum at the doubled frequency, bounded by \(n\). These losses, summed over the marked primes, are again at most \(L\) times their original values plus \(Ln^5\), by the same integer mark argument. On the remaining positive tail the cubic is injective, and every nonzero signed difference and every pair sum arising here has \(\le L\) representations. One can discard owners with any internal repeats first, remove any further cross-owner repeats by the same absolute estimate, and use the intact product of the two resulting owner lists in upper bounds.

It remains to count \(m_i b_i\) for the nonexceptional owner lists, denoted by the same letters. Put \(\tau=n^{-\delta/32}\). Cells with \(b_i<\tau m_i\) cost \(\le\tau\sum_p W_p\). Cells with \(m_i<n^{\delta/2}\) cost \(\le 2 n^{5+\delta/2}\) by the first moment over primes. For fixed true \(z\) and a dyad \(m\le m_i<2m\) of the remaining cells, apply the matching colors from §2 and choose for each cell just one color and one absolute component carrying
\[
                            k\asymp {\tau m\over LD}
\]
marks; truncate to exactly this common integer number. We have \(k\gg D^3\), so the arc cuts and singleton losses cost only a small fraction. Within one color, use \(B\le r_z\) and now let \(C\) denote its actual number of chosen labels.

Refine (5) for these equal-sized labels. In (4) we gain \(1/k\) when bounding \(\sum k_\ell\) by the sum of the squares divided by \(k\). The resulting crossing bound and the linear alternative give
\[
 Ck\le LB\quad\text{or}\quad
 (Ck)^3\le L B^2 D^3(C^2+n^2 C/k).
\]
Since \(k\le Dn\) on any contributing curve, these imply
\[
 C k^2\ \le\ L\left(D^3 B^2/k+D^{3/2}B n\right),\qquad
 C m^2\ \le\ L\left({D^6 B^2\over \tau^3 m}
                         +{D^{7/2} Bn\over\tau^2}\right).          \tag{9}
\]
Sum over colors, dyads and \(z\), using \(\sum_z r_z^2=T,\ \sum_z r_z\le n^4\). The first term is at most \(L n^{(12+3-16)\delta/32}T\), the second at most \(L n^{9\delta/32}n^5\). This proves (8). In particular the argument is not a bound for independently drawn residue prefixes: every vertex and every bin multiplicity came from true integer owners.

## 4. Smooth two-dimensional density at a second prime

Let \(Q_0=n^\gamma,\ 0<\gamma\le\delta/16\). Use a second bank of primes \(q\in[Q_0,2Q_0]\); \(q\) is **not** the old \(p\). Fix \(0<\eta<1/2\). In a given true cell \(i\) place the uniform probability \(\mu_i\) of its \(m_i\) actual owners on the plotted integer pairs \(\pi(P)\), with multiplicities. A plotted residue is heavy if its reduced mass exceeds \(q^{-2+\eta}\). Write \(h_i(q)\) for the total fraction of owners there. Then
\[
 \mathbb E_{p,q}\sum_i m_i^2 h_i(q)
   \le {L T\over n}\left(n^{-\delta/32}+Q_0^{-\eta/2}\right).       \tag{10}
\]
In particular at typical \(p\), then typical \(q\), this gives a power-small deletion relative to \(T/p\). The estimate is simultaneous over the bounded list of choices of plotted pairs, marks and sign cuts. It is **smooth** density: we do not assert that the untrimmed collision norm is at the random scale.

Here is the weighted inverse-sieve argument, adapting [Walsh, *The algebraicity of ill-distributed sets*, §§3–4](https://arxiv.org/pdf/1307.0259). For a fixed cell take \(R=\lceil4 Q_0^{2-\eta}\rceil\) independent samples from \(\mu_i\). Any heavy residue at any \(q\) is hit with probability at least \(1-e^{-1}\). Some **one** sample list, chosen before fixing the second prime, therefore covers an average fraction at least \((1-e^{-1})\mathbb E_q h_i(q)\) of all points by congruences.

A nonzero integer polynomial \(G_i\) of degree \(D_0=O(\sqrt R)\) vanishes at the sample with
\(\log(2+\|G_i\|_\infty)\ll D_0\log(2M)\).
For completeness take between \(2R\) and \(O(R)\) monomials of degree \(\le D_0\) and coefficients from \(0,\ldots,H_0\). At each sampled point the integer value lies in a range of length \(O(RH_0 M^{D_0})\). Choosing \(H_0\) a sufficiently large multiple of \(R M^{D_0}\) makes the coefficient lists outnumber all possible evaluation lists; subtract two. A determinant bound cubic in the degree for the logarithmic height would not give the required conclusion.

Each point not on \(G_i=0\) is covered only at divisors of its nonzero polynomial value. Its fraction of covered primes is \(O(D_0\log(2M)/Q_0)\), and \(D_0\le n^{\delta/16}\) eventually even at the upper endpoint for \(\gamma\). Thus
\[
       \mathbb E_q h_i(q)\ll
             \mu_i(G_i=0)+L Q_0^{-\eta/2}.
\]
Multiply by \(m_i^2\) and sum (8). This proves (10), including the selection of the polynomial separately *after seeing the entire native bin*.

For example take \(\eta=1/4\). The exceptional actual mass is \(\le L(T/p)Q_0^{-1/8}\) in the average; Markov gives \(\le (T/p)Q_0^{-1/16}\) for all but a power-small proportion of pairs of primes. In addition for typical \(p\), \(W_p\le LT/p\). Once fixed, these primes do not depend on the shifts or frequencies below.

## 5. Four-source modulation on a native match

On this same unweighted, true \(p\)-matched stock, any chosen two physical source coordinates \(x,x'\) and two physical target coordinates \(y,y'\) have the following property. Use any nonzero \(j(P)\bmod q\) after all four source roots. Then uniformly for separate bounded complex multipliers \(w(P),u(Q)\),
\[
 \left|\sum_{P\sim_p Q}w(P)u(Q)
 e_q\left(3j(P)(x-x')(y-y')(x+x'-y-y')\right)\right|
       \ll {L T\over p}Q_0^{-1/16}.                             \tag{11}
\]
Here \(\sim_p\) denotes membership in the same cell, and slots on each side are distinct. One may use different projected pairs on the two sides. Any bounded scalar depending on the common integer-and-native cell can be included. In particular (11) also works after the weighting (1).

Use (10) with \(\eta=1/4\) on both sides. Within cell \(i\), every remaining residue pair has count \(\le m_i q^{-2+\eta}\). Either raw difference vanishing modulo \(q\) thus costs \(O(m_i q^{-1+\eta})\) owners there. The source vector
\[
  3j(P)(x-x')(x+x',1)
\]
has a projective label fixing \(x+x'\) and therefore at most \(m_i q^{-1+\eta}\) preimages. The target vector \((y-y',-(y-y')(y+y'))\) is injective on the retained residue pairs. Apply the two-dimensional Fourier norm \(q\). The absolute sum on the cell is at most
\[
           q\sqrt{m_i^2 q^{-1+\eta}\ m_i^2 q^{-2+\eta}}
                  =m_i^2 q^{-1/2+\eta}.
\]
Sum and pay the deletions from (10). This is the **full four-source** choice on the native ledger for every \(\delta>0\), but the actual probing frequency is at a second prime. Fourier expansion also permits an arbitrary cyclic interval, shift and dilation per source with only a logarithmic loss. An additional target tag with at most \(J\) values can be given to the source before choosing \(j\) and its weight: on the retained terms the cost is at most \(\sqrt J\) by summing the target squared norms over the tags and applying Cauchy, while the absolute deletion cost is unchanged.

The [two guarded cycles](original-true-cube-all-vertex-unique-lifts.md) are another direct instance when the owners are the actual alternating cycles \(X,Y\), not the global four positive roots. Their common lag \(v\) is the integer \(z\) here, their old chord mark is \(t\), the clip depends only on \(i\), and \(w(X)w(Y)\) is separable with subpower bounds. Thus (11) preserves the *very same* clipped signed ledger in this orientation, at a subpower extra cost; improper words are removable by the previous absolute estimate. One cannot just change the grouping of that joint certificate weight.

## 6. A joint Fourier estimate for **two complete** physical secants

This is one reason to establish (8) without the auxiliary cell weight. Return to the original four-positive-root \(P\), four-negative-root \(Q\) convention and **unweighted** \(P\sim_p Q\). Work in transformed root coordinates \(x=3aP+b,\ y=3aQ+b\), where the score is \(g(x)=x^3+\kappa x\) up to fixed scale and constant. The old equality and congruence are unchanged away from the fixed conductor. Take two orientations of the target differing by exactly one transposition inside a marked binary block. By permuting slots take them to be \(0=\mathrm{id}\) and \(1=(12)\). Put
\[
 A_\sigma=\sum_{j=1}^4 x_j^2 y_{\sigma(j)},\qquad
 B_\sigma=\sum_{j=1}^4 x_j y_{\sigma(j)}^2,\qquad
 U=\sum_j x_j^3,\quad V=\sum_j y_j^3,
\]
\[
 R_\sigma=3 A_\sigma-2U-V,\qquad S_\sigma=3B_\sigma-U-2V.             \tag{12}
\]
These are not just the terms of the touched pair. In the genuine secant parameter \(h\), exact equality gives
\[
 \sum_j g((1-h)x_j+h y_{\sigma(j)})-\sum_j g(x_j)
           =h(1-h)\big[(1-h)R_\sigma+h S_\sigma\big].
\]
Thus the old [third-point decoder](original-two-true-secant-readings-fifth-scale-decoder.md) uses the actual two coefficients of each line. For the same typical \(p,q\) as in (11), every **nonzero** frequency vector \(a\in\mathbb F_q^4\) satisfies
\[
 \boxed{\displaystyle
 \left|\sum_{P\sim_p Q}
       \prod_j w_j(P_j)u_j(Q_j)\,
       e_q\big(a\cdot(R_0,S_0,R_1,S_1)\big)\right|
       \ll {L T\over p}\, Q_0^{-1/16}.}                           \tag{13}
\]
The bounded per-root multipliers can include the same actual \(e(d[s(P)-s(Q)])\) at **every** real \(d\). A common linear term in \(U,V\) can be arbitrarily changed in (13) by such multipliers. Absolute deletion of improper words remains valid. This is deliberately **not** a claim of arbitrary multipliers on the whole four-positive-root side.

Proof: pick an orientation with nonzero coefficient pair. If it is the first, interchange the names of \(Q_1,Q_2\). This preserves the old congruence, the full equation, and the class of allowed multipliers. Thus \((a_3,a_4)\ne(0,0)\). Group the same eight physical roots as
\[
 X=(P_1,Q_1,P_3,Q_3),\qquad Y=(Q_2,P_2,Q_4,P_4)
\]
with signs \(+,-,+,-\). We now have the same true integer \(z(X)=z(Y)\) and the same native \(t(X)\equiv t(Y)\bmod p\) in that signed notation. All terms of the first orientation are internal to \(X\) or \(Y\), including the last two pairs. In the second orientation, **only** the following joint phase remains, with \((c,d')=3(a_3,a_4)\):
\[
      c(x_1^2 y_2+x_2^2 y_1)+d'(x_1 y_2^2+x_2 y_1^2).               \tag{14}
\]
All other terms can be absorbed into bounded weights of \(X\) and \(Y\), separately. This explains why replacing the unweighted ledger by arbitrary joint certificate weights or a cell weight in the *previous* grouping would not suffice.

The kernel of (14) between residues of \((x_1,y_1)\) and \((y_2,x_2)\) is a tensor product of \(M\) and \(M^\mathsf{T}\), where
\[
             M_{r,s}= e_q(c r^2s+d'rs^2).
\]
Its norm is at most \(2 q^{3/2}\): for \(d'\ne0\), distinct rows of \(M\) have inner product of modulus \(\sqrt q\) by the quadratic Gauss sum (square it and sum along a difference); the diagonal is \(q\). For \(d'=0\), rows are orthogonal unless their squares agree, so \(\|M\|\le\sqrt{2q}\). Thus in both cases \(\|M\|\le \sqrt 2 q^{3/4}\). On the smooth support from (10) each of the two residue vectors of coefficients has squared norm \(\le m_i^2 q^{-2+\eta}\). Taking \(\eta=1/4\) gives \(O(m_i^2 q^{-1/4})\) on the retained cell. The exceptional mass and (13) follow exactly as in (11).

Consequences at this **same** prime pair and real shift:

* For two *specified* projective parameters, the two third-point linear equations in (12) have a signed count equal to \(1/q^2\) of the original numerator plus the error in (13). Indeed all nonconstant Fourier terms are covered, even when the specified parameters agree. Each orientation's degenerate line \(R_\sigma=S_\sigma=0\bmod q\) is subject to the same two-equation estimate. No division by an unknown denominator is made. The error may substantially exceed the nominal main term of size \(T/(p q^2)\); this is not pointwise relative uniformity or positive supply at a specified pair.
* Axis-aligned cyclic boxes on the four **coefficients** have signed discrepancy bounded by (13) times \(O(\log^4 q)\). Small Fourier bias alone does not give total variation control of all \(q^4\) masses. Nor is this an arbitrary per-positive-source choice of two parameter values, a statement about orientations differing in both blocks, or an equidistribution theorem at \(q=p\).

## 7. Verification and limit

The [additional regression](../experiments/original_marked_crossing_walsh.py) checks the repeated-curve point-pair budget, a small exact interpolation, weighted mass, both mixed regroupings, all the genuine secant coefficients and the tensor test on actual integer-equal words. It includes a dense fifth-scale calibration; it does not test growing excess. The unresolved step is to turn a **forced nonzero test** into an upper on the unperturbed signal on the *same* stock, or find an independent global count. An unforced second-prime oscillation does not provide that step.
