# B05 checkpoint — charged local covers and a many-conductor obstruction

**Date:** 2026-12-02  
**Issue:** #15  
**Branch:** research/aux-b05-local-fourier-cover  
**Scope:** only auxiliary/B05/ is written by this workstream.

## 0. Live project interface and source pins

The main target remains OPEN. The current main synthesis keeps the primary route on the A01/A05/A02/A07 fixed-prime, exact-carry, signed-cycle interface; B05 is a supplementary scalar Fourier route and must not be conflated with that cofactor operator.

Current source pins read before this checkpoint:

- Issue #15 protocol: commit 792af678b1bfa5c2c870be0521b5771879d0af8f.
- notes/translated-comb-local-restriction.md: blob d77a7aaff166748fd44c83af942c8e55f7fc1668.
- notes/root-conductor-large-sieve-scalar-cubic.md: blob 5aface970bf438c2bcf541543174ab3d3393e55d.
- notes/local-chord-energy-and-free-prime-repeat.md: blob 370ccbeecf125e7bfcf7886baf66b7561b85396f.
- checkpoints/true-ultrahigh-level-global-inverse.md: blob 36a598f909e3812b16be0803ec6dcb0e29588146.

The translated-comb note already proves the single-comb p>=4 estimate and its weak-level form. The root-conductor note pays several rational/powerful denominator families but explicitly does not control arbitrary real frequencies; it also records a literal-boundary obstruction to treating one effective-height cutoff as a universal minor-arc saving. The whole-circle ultra-high inverse pays |F|>=n-n^tau, but explicitly leaves intermediate amplitudes and generic signed/nonlocalized records open.

The current A01–A09 logs were re-read. Their live shared bottleneck remains exact lifted signed aggregation/cross-code coupling, not a reason to restart B05 with another positive-energy or generic large-sieve variant.

## 1. Exact local input

Let
\[
F_u(\alpha)=\sum_{x\in A}u_xe(\alpha P(x)),\quad
A\subset[1,M]\cap\mathbb Z,\quad |A|=n,\quad |u_x|\le1,
\]
where P is a fixed integer cubic. For
\[
U(q,\beta,I)=\bigcup_{0\le a<q}(\beta+a/q+I),\qquad |I|=\ell,
\]
the pinned translated-comb result gives
\[
\int_{U(q,\beta,I)}|F_u|^p
\ll_{P,p,\eta}M^\eta(n^{p-3}+qn^{p-1}\ell),\qquad p\ge4.
\]
The stronger weak-level form, valid for 1<=V<=n, is
\[
|U(q,\beta,I)\cap\{|F_u|\ge V\}|
\ll_{P,\eta}M^\eta(V^{-3}+nq\ell V^{-2}). \tag{1}
\]
This is uniform in beta and in bounded complex weights. It is not a statement for the sum of arbitrarily many adaptively translated combs.

## 2. Charged-cover theorem

Let
\[
B_V=\{\alpha:V\le |F_u(\alpha)|<2V\},\quad 1\le V\le n.
\]
Take N complete translated combs
\[
C_s=U(q_s,\beta_s,I_s),\quad \ell_s=|I_s|,\quad
\Lambda=\sum_{s=1}^Nq_s\ell_s,\quad \Omega=\bigcup_s C_s.
\]
Then
\[
\boxed{\quad
\int_{B_V\cap\Omega}|F_u|^8
\ll_{P,\eta}M^\eta
\min\{\Lambda V^8,\;NV^5+n\Lambda V^6\}.
\quad} \tag{2}
\]

**Proof.** The first branch is the measure bound:
\[
|B_V\cap\Omega|\le|\Omega|\le\sum_s q_s\ell_s=\Lambda,
\]
and |F_u|<2V on B_V. For the second branch, use the union bound, |F_u|<2V, and (1):
\[
\begin{aligned}
\int_{B_V\cap\Omega}|F_u|^8
&\le (2V)^8\sum_s|C_s\cap\{|F_u|\ge V\}|\\
&\ll M^\eta\sum_s(V^5+nq_s\ell_sV^6)\\
&=M^\eta(NV^5+n\Lambda V^6).
\end{aligned}
\]
Taking the smaller bound proves (2). No disjointness is assumed.

**Multiplicity form.** If E is a measurable subset of B_V and every alpha in E belongs to at least r of the C_s, then
\[
\int_E|F_u|^8
\ll M^\eta r^{-1}
\min\{\Lambda V^8,\;NV^5+n\Lambda V^6\}. \tag{3}
\]
Indeed r 1_E<=sum_s 1_{C_s}; integrate this inequality both against 1 and against |F_u|^8, and apply the two branches above. This is the correct way to credit overlap; nominal charge is not silently treated as disjoint measure.

If Omega does not cover the whole band, the missing contribution is separately
\[
\int_{B_V\setminus\Omega}|F_u|^8
\le (2V)^8|B_V\setminus\Omega|. \tag{4}
\]
Thus a claimed whole-circle argument must pay both (2) and (4).

## 3. Consequences for the global dyadic budget

Taking q=1 and I to be the whole circle in (1) gives
\[
|E_V|\ll M^\eta(V^{-3}+nV^{-2}),
\qquad
\int_{B_V}|F_u|^8\ll M^\eta(V^5+nV^6). \tag{5}
\]
Consequently every band V<=n^(2/3) is already paid at the n^5 scale. This is an unconditional low/intermediate-amplitude closure from the weak-level estimate; it does not need a frequency cover.

For V>n^(2/3), a cover is useful. A sufficient per-band budget is either
\[
\Lambda(V)\le n^5/V^8
\]
using the measure branch, or both
\[
N(V)\le n^5/V^5,\qquad
\Lambda(V)\le n^4/V^6
\]
using the local branch. These are alternatives, not simultaneous necessary conditions. With multiplicity r(V), divide the corresponding cost by r(V). The whole eighth follows if the sum of these costs over dyadic V, plus the uncovered remainders (4), is M^{o(1)}n^5.

At V=n^(1-tau), the two branches read
\[
\Lambda(V)\le n^{-3+8\tau}
\]
or
\[
N(V)\le n^{5\tau},\qquad \Lambda(V)\le n^{-2+6\tau}.
\]
At V comparable to n, the local branch requires O(1) combs and charge O(n^-2); the measure branch requires charge O(n^-3). This explains why a near-unit peak argument cannot be extended by simply allowing a polynomial number of arbitrary packets.

## 4. A critical-height many-conductor obstruction to bounded covers

This construction shows that even at M comparable to n^2, a high-value set need not be capturable by O(1) complete denominator-combs at its natural small charge. It also shows that the charge, not N alone, determines whether the local estimate pays the set.

Let m tend to infinity and put
\[
J=\lfloor m^{2/5}\rfloor,\qquad n=Jm,\qquad M=n^2.
\]
By the prime number theorem, for all sufficiently large m choose J distinct primes
\[
2m<p_j<4m,\qquad 1\le j\le J.
\]
Set
\[
A=\bigcup_{j=1}^J\{p_jr:1\le r\le m\},\qquad P(x)=x^3,\qquad u_x=1.
\]
The blocks are disjoint: if p_i r=p_j s with i!=j, then p_i divides s<=m<p_i, impossible. Also max A<4m^2<=M for large m, so |A|=n and M=n^2.

For each j let q_j=p_j^3 and
\[
G_j(a)=\sum_{i\ne j}\sum_{r=1}^m e(ap_i^3r^3/q_j).
\]
At every a modulo q_j, the j-th block contributes exactly m, hence
\[
F(a/q_j)=m+G_j(a). \tag{6}
\]

Fix j. The integers y=p_i r, i!=j, 1<=r<=m, are distinct, are units modulo p_j, and satisfy y<4m^2<q_j. The cube map on the unit group modulo p_j^3 has kernel size gcd(3,phi(p_j^3))<=3. Thus each residue y^3 mod q_j occurs at most three times. If nu_j(t) is its multiplicity, Parseval gives the exact bound
\[
\sum_{a\bmod q_j}|G_j(a)|^2
=q_j\sum_t\nu_j(t)^2
\le3q_j(J-1)m
\le3q_j n. \tag{7}
\]
Consequently
\[
\#\{a\bmod q_j:|G_j(a)|>m/2\}
\le12q_jJ/m=o(q_j). \tag{8}
\]
Since phi(q_j)=q_j(1-1/p_j)=(1-o(1))q_j, at least c q_j primitive numerators satisfy |F(a/q_j)|>=m/2.

Let q_* = max_j q_j and choose a sufficiently small absolute c_0>0 with
\[
\delta=\frac{c_0}{Jq_*^2}.
\]
The rational centers from different j and different reduced numerators are distinct and separated by at least q_*^-2. Thus their radius-delta intervals are disjoint. Also
\[
|F'(\alpha)|\le2\pi\sum_{x\in A}x^3
\le128\pi Jm^7,
\]
while q_*>=8m^3. Taking c_0 small makes the variation on every radius-delta interval at most m/8. Hence for every good primitive numerator a,
\[
|F(\alpha)|\ge m/4
\quad\text{when}\quad
|\alpha-a/q_j|\le\delta. \tag{9}
\]
Let E_j be the union of these good intervals. Then
\[
|E_j|\gg q_j\delta\asymp (Jm^3)^{-1},
\qquad E_j\cap E_k=\varnothing\ (j\ne k). \tag{10}
\]
The natural cover is the J complete combs
\[
C_j=U(q_j,0,[-\delta,\delta]).
\]
Their total nominal charge is
\[
\Lambda_0=2\delta\sum_jq_j\asymp m^{-3}. \tag{11}
\]

### Why O(1) combs cannot replace this family at charge O(m^-3)

The following grid-counting facts make the lower bound explicit. Write E_j as a union of at least c q_j disjoint intervals of radius delta centered on a subset of the q_j-grid.

For any complete comb C=U(q,beta,I), ell=|I|:

- If q_j does not divide q, pair-counting the q- and q_j-grids gives
\[
\frac{|E_j\cap C|}{|E_j|}
\ll q\ell+\frac{\gcd(q,q_j)}{q_j}
\le q\ell+\frac1{p_j}. \tag{12}
\]
The pair differences form a circle lattice of spacing gcd(q,q_j)/(q q_j), with gcd(q,q_j) repetitions; each intersecting pair contributes at most min(ell,2delta).

- If q_j divides q, each q-comb window has at most 2qdelta+2 intersections with a fixed E_j interval, so
\[
\frac{|E_j\cap C|}{|E_j|}
\ll q\ell+\ell/\delta. \tag{13}
\]

Now take any cover with N<=J/2 and total charge Lambda<=C m^-3. By (12), all combs whose denominators are not divisible by q_j cover only
\[
O(\Lambda+N/m)=o(1)
\]
of E_j. Comb families whose denominators are divisible by both q_j and q_k, j!=k, cover only
\[
O\!\left(\Lambda+\frac{\Lambda}{q_jq_k\delta}\right)
=O(m^{-3}+Jm^{-3})=o(1)
\]
of E_j, by (13), q_s>=q_jq_k and q_jq_kdelta\asymp J^-1. Therefore, to cover a positive proportion of every E_j, one needs a denominator divisible by q_j but by no other q_k for each j. Such a comb can serve only one j. Hence N must be Omega(J), contradicting N<=J/2. In particular no bounded-number cover can replace the J natural combs at this charge.

### The local eighth cost is still paid — with the correct dyadic split

At a good center, (6) and |G_j(a)|<=m/2 give
\[
m/2\le |F(a/q_j)|\le 3m/2.
\]
The derivative bound on the radius-delta interval is at most m/8, so throughout E_j
\[
3m/8\le |F(\alpha)|\le13m/8.
\]
Thus E_j is **not** contained in the single shell [m/4,m/2). It is contained in the union of the three dyadic shells
\[
B_{m/4}\cup B_{m/2}\cup B_m,\qquad
B_V=\{V\le |F|<2V\}.
\]
This is the necessary correction to the one-shell presentation in the first draft.

Let Omega=union_j C_j and Lambda_0=sum_j 2q_j delta~m^-3. For each of the three V values, the measure branch of the charged-cover estimate gives
\[
\int_{B_V\cap\Omega}|F|^8
\le (2V)^8|\Omega|
\le (2V)^8\Lambda_0
\ll m^5.
\]
Summing the three shells proves
\[
\int_{\cup_jE_j}|F|^8\ll M^\eta m^5.
\]
Conversely (9)–(10) give
\[
\int_{\cup_jE_j}|F|^8\gg m^5.
\]
So the covered packet has the claimed sharp m^5 scale; the argument does not rely on an invalid single-shell assignment.

Since
\[
n^5=J^5m^5=m^2m^5,
\]
the packet is far below the global target. The whole-circle estimate (5) alone at V~m costs nV^6=Jm^7, which exceeds n^5 by m^(2/5); the small charged multi-comb cover pays this particular packet.

This is the key obstruction/lesson: the number of denominator families can grow polynomially, while their *total nominal charge* is small enough to pay the scalar eighth. A bounded-comb inverse is false; a level-dependent charged cover is the right replacement.
## 5. Literal lacunary variant

A geometrically separated version is obtained by choosing K~(1/2)log_2 m primes
\[
2^{2j+1}m<p_j<2^{2j+2}m,\qquad 0\le j<K,
\]
and again taking A=union_j p_j[1,m]. Bertrand's postulate supplies one prime in each interval. The q_j=p_j^3 now satisfy q_{j+1}>8q_j. With K chosen so p_max<m^2/2, all y=p_i r are below q_min, so (7)–(9) are unchanged with J replaced by K and q_* the largest denominator. The natural total charge is Lambda~q_*delta~1/(Kq_*). A comb whose denominator is divisible by three distinct q_j has denominator at least q_0q_1q_2; by (13) its total possible coverage fraction is O(Lambda+Lambda/(q_0q_1q_2delta))=o(1). Nonaligned combs cost O(Lambda+N/m). A single comb can therefore serve at most two of the E_j up to an o(1) fraction; covering a positive proportion of all K packets requires N>=K/2-o(K)=Omega(K). This is a genuinely lacunary multi-scale obstruction, not just a collection of comparable denominators.

## 6. Exact finite regression

The companion script uses m=40 and four primes 83, 89, 97, 101 in (2m,4m). It verifies:

- n=160 distinct physical roots and max(A)<=M=n^2;
- for each j, all cross-block y=p_i r are distinct units below q_j;
- the exact cube-residue multiplicity is at most three and the collision-square sum is at most 3(J-1)m;
- 5,000 sampled numerators per q_j, restricted to primitive a, have |G_j(a)|<=m/2 at roughly 96.3%–97.1% of samples.

The sample is only a regression; the proof of the positive proportion is the exact Parseval/Markov argument (7)–(8).

## 7. What remains open and next discriminating step

Proved here:
- the single-comb weak-level input is pinned and its global dyadic implications are explicit;
- the charged-cover theorem (2), including multiplicity and uncovered remainder, follows rigorously;
- a bounded-number cover is not a valid general intermediate/high-level inverse, even at M=n^2;
- the right object is a family with a level-dependent charge profile, not a universal fixed list of denominators.

Not proved:
- no theorem forces an arbitrary actual E_V to lie in combs with an admissible N(V), Lambda(V);
- no whole-circle bound for all intermediate amplitudes follows from this note;
- no conclusion is drawn about the primary fixed-defect or signed cofactor residual.

**Next attack:** replace complete combs by a conductor tree with nested/common-divisor overlaps. For each dyadic V, seek a maximal disjoint or bounded-overlap subfamily of rational neighborhoods whose total charge is controlled by the actual pair-difference energy of the high-value set. The key test is whether shared conductors can be merged at the product-cost seen above, or whether an asynchronous multi-scale family forces a genuinely new tree charge. Do not return to an O(1)-comb cover claim.
