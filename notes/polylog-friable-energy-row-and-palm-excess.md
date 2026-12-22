# True row and compatible-anchor tails above their Bernoulli means

22 December 2026 UTC. **A normalized upper tail, not a bound for the deterministic local means.** Keep the original squarefree clock and denominator. The result pays original words on rows or at anchors whose actual multiplicity exceeds their own literal Bernoulli mean by a fixed power. It uses no upper or lower actual energy gate.

## 1. Setup and statement

Freeze \(V\), \(L=\log V\), \(y\le C L^{3/2}\), \(t=L^{-b}\), and \(\lambda=.748\). Work in the compact clock band of the [(Z*) gcd-tail bound](polylog-friable-energy-sparse-fixed-shape-stars.md#a-quantitative-power-moment-for-the-original-gcd-tail), in particular \(b\in[.0669,.0671]\), and at \(V^{a_0}\le H\le V\) with \(a_0>0\) fixed. Let \(A_B(H)\) be the actual squarefree \(B\)-friable stock, \(Q_B(H)\) its ordinary ordered nontrivial additive count, and keep
\[
 d\nu(H)=H^{-\lambda}dH/H,\qquad
 X_B=D_*+\int_1^V Q_B(H)\,d\nu(H).
\]
In particular \(X_B\ge1\), and \(\int Q_B\,d\nu/X_B\le1\) on the same palette.

For an actual nonzero difference, use one sign (say \(h>0\)) and write a book as \((x,x+h)\). For an actual positive sum \(S\), use canonical unordered books \((x,S-x)\), with \(x<S/2\). At each \(H,z\), where \(z\) denotes the chosen actual address, choose any deterministic family of genuine books from the full frozen stock. The choice, and any deterministic allowed directed edges between distinct books of one family, must be fixed before drawing \(B\); they may depend measurably on \(H,z,b\) and on the actual integers. Let \(r_B(z)\) count present books in the family, and put \(\mu_z=\mathbb E_t r_B(z)\). For an allowed anchor \(\alpha\), write \(S_\alpha\) for its literal prime union and set
\[
 \mu_\alpha^{\rm Palm}
   =\sum_{\beta:\,\alpha\to\beta\ {\rm allowed}}
                 t^{|S_\beta\setminus S_\alpha|}.
\]
This is the exact expected number of allowed present mates conditional on the actual anchor being present. In an actual palette let \(d_B(\alpha)\) count present outgoing mates. It may instead count only an adaptive subset of these outgoing edges, but the mean in the comparison remains that of the deterministic allowed graph. Edges such as the original oriented strict cross-coprime source may be imposed at their given orientation.

For every fixed \(\delta>0\), each of the following positive sources has \(\mathbb E_t\int_{V^{a_0}}^V Y_B(H)\,d\nu(H)/X_B\ll V^{-c}\), with \(c>0\) fixed and uniform in the stated band:

* The ordinary ordered nontrivial book-pair count in the rows with \(r_B(z)\ge H^\delta(1+\mu_z)\).
* The actual allowed outgoing edges at present anchors with \(d_B(\alpha)\ge H^\delta(1+\mu_\alpha^{\rm Palm})\), including the adaptive subgraph interpretation just specified.

In the first bullet one may overcount its nontrivial numerator by \(r_B(z)^2\) at such a row. In neither bullet are independent draws of the actual palette used.

## 2. The coincident and genuinely shared-prime pairs

Fix a positive integer \(m\) and a fixed small \(\gamma>0\), to be chosen in that order. A distinct same-address book pair is bad if the gcd of some root of one book with some root of the other exceeds \(H^\gamma\). Write \(Z_\gamma(z)\) for the ordinary unfiltered bad-pair receiver at \(z\), allowing a bounded change of orientation. It is part of the original ordinary nontrivial count, not a count with the source cross-coprime mask imposed on two mates.

At a difference address distinct starts give an actual ordinary nontrivial additive word; at a sum address distinct canonical books also give one. Ordered pairs of books have bounded multiplicity in these actual counts. Hence, summing over the finitely many physical pair roles and using (Z*),
\[
 \mathbb E_t\int_{V^{a_0}}^V
   \frac{\sum_z Z_\gamma(z)}{X_B}\,d\nu
 \ll V^{-a_0 s_{\min}\gamma+o(1)},\qquad
 s_{\min}=\inf_b(\lambda/2-1/6+2b/3)>0.
\]
It is harmless to exclude pairs that share a numerical root before invoking this bound: in a fixed difference row each book has at most two distinct such partners, and in a canonical sum row distinct books cannot share a root. These exclusions and identical books cost \(O(r)\) pairs within a family of \(r\) books.

If a family of \(r\ge H^\delta\) realized books has fewer than \(r^2/(4m^2)\) bad ordered pairs with distinct numerical roots, then it has \(\gg_m r^m\) ordered \(m\)-tuples of distinct books with no shared numerical roots and all cross-book gcds at most \(H^\gamma\). In fact a union bound over the \(\binom m2\) pairs of positions loses at most \(r^m/8+O_m(r^{m-1})\). The same statement applies to the realized mates of one fixed actual anchor, with \(r\) replaced by its actual degree.

For a good tuple with book supports \(S_i\), the overlap correction to the product \(t^{\sum_i |S_i|}\) in the literal occurrence probability is at most \(t^{-\sum_{i<j}|S_i\cap S_j|}\). For each pair the radical of \(S_i\cap S_j\) divides the product of the four cross-book gcds, so it is at most \(H^{4\gamma}\). Split at \(p=L^a\), for any fixed \(0<a<1\). The cost from all smaller primes is \(H^{o(1)}\); on the others use \(\log p\ge a\log L\). The full correction therefore costs at most
\[
 H^{\kappa\gamma\binom m2+o(1)},\qquad \kappa=4\sup b/a.
\]
This argument also bounds the correction for the conditional occurrence probability given an anchor: replace every \(S_i\) by \(S_i\setminus S_\alpha\). The intersections can only decrease. There is no multiplication of separately estimated probabilities in the presence of uncharged overlap.

## 3. Return to the original counts

For a high row with at least the specified bad-pair fraction, the whole \(r_B(z)^2\) is at most \(O_m(Z_\gamma(z))\); thus these rows are paid by (Z*) in the original normalization. In the other high rows let \(G_z\) denote the good ordered \(m\)-tuple count. The original row mass is at most
\[
 r_B(z)^2\ll_m
 \frac{G_z}{H^{\delta(m-2)}(1+\mu_z)^{m-2}} .
\]
For a deterministic address and family use the literal overlap calculation and positivity to get
\(\mathbb E_t G_z\ll H^{\kappa\gamma\binom m2+o(1)}\mu_z^m\). Therefore the expectation of the good arm, **before** normalization, is at most
\[
 H^{-\delta(m-2)+\kappa\gamma\binom m2+o(1)}
     \sum_z \mu_z^2 .
\]
The last sum is bounded by the ordinary full-stock row square sum, at most \(H^{1+o(1)}\) by Rankin cardinality \(N_{\rm full}(H)\le H^{1/3+o(1)}\), at most \(N_{\rm full}\) books per address and at most \(N_{\rm full}^2\) books in total.

For a high anchor with many bad mate-pairs, \(d_B(\alpha)\ll_m\sqrt{Z_\gamma(z)}\). There are at most the actual full row count \(r^{\rm full}_B(z)\) anchors at \(z\). If any such outgoing edge exists the full row has at least two books, so the total contribution there is
\[
 \ll_m r^{\rm full}_B(z)\sqrt{Z_\gamma(z)}
 \ll_m\sqrt{Q_B(z)Z_\gamma(z)} .
\]
Here \(Q_B(z)\) denotes the ordinary count at the corresponding address; the canonical sum-book representation is bounded by its ordinary ordered count. Cauchy over \(z\), then in the same palette and height measure \(d\nu/X_B\), pays this term from (Z*) and \(\int Q_B\,d\nu/X_B\le1\). Both mates may fail the original directed edge mask between them; their role in this payment is only as a true ordinary nontrivial word.

In the good-anchor case, divide the good tuple count by \(H^{\delta(m-1)}(1+\mu_\alpha^{\rm Palm})^{m-1}\) to upper bound the high actual degree. Condition only on the literal anchor support. The overlap bound outside that support gives an unconditioned expected contribution at most
\[
 \ll_m t^{|S_\alpha|}
    H^{-\delta(m-1)+\kappa\gamma\binom m2+o(1)}
      \mu_\alpha^{\rm Palm}.
\]
Indeed the initial numerator is \((\mu_\alpha^{\rm Palm})^m\) and the fixed cutoff divides it by \((1+\mu_\alpha^{\rm Palm})^{m-1}\). Summing \(t^{|S_\alpha|}\mu_\alpha^{\rm Palm}\) is exactly the deterministic allowed graph's literal expected edge count, at most \(H^{1+o(1)}\) since each edge is an ordinary nontrivial word up to bounded multiplicity. Positively bounding an adaptive subgraph by the deterministic graph does not condition on its selection.

Choose \(m\ge3\) fixed so that \(\delta(m-2)>1-\lambda\) by a fixed margin, then choose \(\gamma>0\) fixed small enough that the overlap exponent is below part of that margin. Both good arms now cost \(O(H^{\lambda-c_1})\) at each deterministic macro height with some \(c_1>0\). Integrate against the original \(d\nu\) and use \(X_B\ge1\) only in these absolute good arms. The two bad arms used the same original \(X_B\) throughout. This proves the two claims.

## 4. An explicit row example and scope

Take primitive difference books with both true roots at least \(H^{.9999}\), and retain only physical \(h\) for which the deterministic full-stock primitive book count is at most \(H^{.33060}\). The last cutoff is a hypothesis on a specified deterministic set of rows, not a proved bound on every \(h\). In this family no prime is shared within a book, and at \(b=.0669\) the exact Bernoulli mean has upper exponent
\[
 .33060-(4\cdot .0669/3)\cdot .9999=.24140892
\]
up to \(o(1)\), uniformly improving as \(b\) increases. This follows from the lower bound on the two actual roots and the frozen bound for their prime factors. The first claim therefore pays the original row source on its actual \(r_B(h)\ge H^{.24150}\) part, with a fixed margin; no assertion that this actual part is asymptotically nonempty is needed. The other deterministic rows, and the low actual rows, do not follow.

On the same deterministic rows one may instead fix the original allowed strict directed graph and, for this example alone, require every cross-book root gcd on an allowed edge to be at most \(H^{.00001}\). The intersection of the anchor and mate supports then has radical at most \(H^{.00004}\). Splitting these primes at \(L^{.9}\), conditioning on the actual anchor increases a mate's literal weight by at most \(H^{.000002983+o(1)}\) throughout the band. Thus the Palm mean of an allowed macro mate at the indicated anchor is at most \(H^{.241411903+o(1)}\). The second claim pays the original allowed outdegree layer \(d_B(\alpha)\ge H^{.24150}\), even if there are further present books not admitted by this graph. The small-gcd condition in this numerical illustration is not a hypothesis of the general outdegree-tail theorem.

The previous [(Z*)](polylog-friable-energy-sparse-fixed-shape-stars.md#a-quantitative-power-moment-for-the-original-gcd-tail) pays actual large-gcd words alone. The fixed-shape caps and [§19 support-erasure stars](polylog-friable-energy-sparse-fixed-shape-stars.md#19-an-exact-support-erasure-bound-at-an-earlier-clock-band) pay different actual scopes using shape bounds or true label restoration. The present split uses the bad-pair **fraction in the entire actual row or mate family**, and uses the exact preassigned local Bernoulli mean in the good arm, conditional on only the one actual anchor in the directed case. It is neither an additional shape cap nor uniform pointwise concentration. The [earlier marked Palm collision](polylog-friable-energy-palm-gram-and-outgoing-radical.md#2-the-conditional-palm-collision-threshold) concerns a weighted ratio of label collisions under the copied source, not the actual degree tail of one present anchor. The [whole-clock normalization comparison](polylog-friable-energy-uniform-normalization-and-box.md) does not itself bound these single-row or single-anchor excesses.

In particular the missing analytical estimate for the general literal Palm mean, and the complementary high-second-minimum cube problem, remain open. This note does not prove S01.
