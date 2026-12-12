# A dyadic address-tree receiver for wide real near-unit bands

**Proved conditional exclusion; the unrestricted scalar eighth moment remains OPEN.** This is a real spectral receiver for pair scores supplied by one efficiently sized no-wrap box. High address rank alone is not fatal: the genuine near-unit measure constrains the number of independently branching address coordinates. An arbitrary convex or nonproper body is not automatically such a box.

Fix an integral cubic \(f\), \(X\subset[-M,M]\cap\mathbb Z\), \(n=|X|\to\infty\), and \(M\le n^{O(1)}\). Let \(\Omega=\{\theta:|\sum_Xe(\theta f(x))|\ge(1-u)n\}\) on the original circle, with \(u\) a sufficiently small absolute constant. Suppose \(|\Omega|\ge n^{-2-o(1)}\). For any fixed \(0\le\kappa<1/4\), the following simultaneous supply is impossible:

* a box \(Q=\prod_{i=1}^{r}[0,L_i-1]_{\mathbb Z}\) with \(r=o(\log n)\), \(\prod L_i\le n^{2+\kappa+o(1)}\);
* an integer linear reading \(\pi:\mathbb Z^r\to\mathbb Z\) and offset with **all** actual pair scores \(2f(X)\) in that translate of \(\pi(Q)\);
* exact no-wrap injectivity of \(\pi\) on \(hQ=\{z_1+\cdots+z_h:z_j\in Q\}\), where \(h=\lfloor\log n/\log\log n\rfloor\).

The same conclusion holds when such a chart is supplied for one \(n^{1-o(1)}\)-root subcore retaining the same wide near-unit condition with respect to its own cardinality. The proof cannot substitute mere injectivity on \(Q\) for no-wrap at \(h\).

## 1. A dyadic partition with controlled *total* profile count

For any set \(S\subset\mathbb Z^r\) of cardinality \(m\), there is a disjoint partition into at most
\[
                    \binom{r+\lfloor\log_2 m\rfloor}{r}
\]
regular address trees. A component has a profile \((k_1,\ldots,k_r)\) of nonnegative integers and, for each coordinate level \(i\), exactly \(N_i=2^{k_i}\) next-coordinate choices at every prefix still in that component. Its size is \(\prod_i N_i\). No two components at the root have the same profile.

Use the actual coordinate-prefix tree of \(S\), bottom-up. Each leaf has the empty profile. At an internal prefix, assume each child subtree has been partitioned with distinct remaining profiles. For any one tail profile, gather the children that carry it and split that finite list into powers-of-two groups using its binary expansion. Attach the unique corresponding tail subtree at every child in a group. This gives one regular component for every occupied group size \(2^{k_i}\) and tail profile. Components with different tails are disjoint even when they share some prefixes. The resulting partition at the prefix has distinct profiles. A root profile has \(\sum_i k_i=\log_2|\text{component}|\le \lfloor\log_2m\rfloor\), giving the count above. In particular a set of polynomial size in \(n\) at rank \(o(\log n)\) has \(n^{o(1)}\) such parts. A level of branching one need **not** be constant throughout the component: its sole outgoing digit can vary with the prefix.

## 2. A true high-moment test for one regular component

For a uniform \(Z\) on one regular tree \(S'\), each next coordinate is conditionally uniform on an \(N_i\)-element integer set given its own preceding coordinates. Given the earlier coordinates of every one of \(2h\) independent signed samples, their next coordinates remain conditionally independent; the conditional supports need not agree. For \(N_i\ge2\), [Madiman–Melbourne–Xu, Theorem 4.6](https://arxiv.org/pdf/1705.00642) bounds the conditional sum's largest atom by \(C/(N_i\sqrt h)\). For \(N_i=1\) use the bound one. The bound is uniform in the entire preceding-coordinate history and hence still bounds the probability when only the preceding sums have been fixed. Induct up the coordinates. Writing \(d=\#\{i:N_i\ge2\}\), we get for the \(h\) positive and \(h\) negative copies
\[
                    \Pr\{\textstyle\sum \pm Z=0\}
                       \le |S'|^{-1}(C/\sqrt h)^d.                      \tag{1}
\]
Under no-wrap on \(hQ\) and when \(S'\subset Q\), scalar equality of the two actual \(h\)-fold score sums is exactly vector equality. Thus (1) is a bound for the original continuous \(2h\)-moment of the normalized exponential sum over \(\pi(S')\), not an independent phase model for the score.

## 3. Retain genuine pair phase coherence before fixing inactive coordinates

Let \(w(s)\) be the probability law of \(f(x)+f(y)\) for two uniform genuine roots. By the [scalar fourth moment](https://github.com/Su-long-ai/math/blob/main/checkpoints/original-cubic-image-fourth-and-global-eighth-saving.md), \(\sum_s w(s)^2\ll_f \log^2(3M)/n^2\). Discard scores with \(w(s)>\log^6(3M)/n^2\); their total true mass is \(O_f(\log^{-4}(3M))\). Partition the remaining scores into dyadic weight classes and apply §1 to their actual lifted addresses in \(Q\). As positive pair weights are at least \(n^{-2}\), this gives \(n^{o(1)}\) components, with weights within a factor two in each.

For \(\theta\in\Omega\), let \(\zeta_\theta\) be the phase of the original normalized root sum. The pair phase error \(1-\Re(e(\theta s)\overline{\zeta_\theta}^{\,2})\) has \(w\)-average at most \(2u\). Average this also on the original \(\Omega\). All components whose mean error is larger than \(1/20\) cost at most \(40u\) mass. Therefore one regular component has \(n^{-o(1)}\) true mass and mean error at most \(1/20\). Its unweighted mean error is at most \(1/10\) by the weight comparability, and it has \(n^{2-o(1)}\) distinct scores by the earlier truncation. On a subset of \(\Omega\) of at least half its measure the uniform score sum on this component has normalized modulus at least \(4/5\).

Apply (1) to this same component. Its actual score moment is at least \((|\Omega|/2)(4/5)^{2h}\). Since \(\log h\sim\log\log n\) and \(h=o(\log n)\), it follows that
\[
              d\big(\tfrac12\log h-\log C\big)
                \le -\log(|S'||\Omega|)+O(h)
                =o(\log n).
\]
This proves \(d=o(\log n/\log\log n)\). Now fix genuine values of all one-child coordinates **simultaneously**. This costs at most
\[
                 \prod_{i:N_i=1} L_i
                    \le \frac{\prod_i L_i}{\prod_i N_i}
                    \le n^{\kappa+o(1)}
\]
by the box-volume hypothesis; it is not a claim that these coordinates were already constant. At least \(n^{2-\kappa-o(1)}\) distinct pair scores now lie in a translate of a rank-\(d\) sub-box, of at most \(n^{2+\kappa+o(1)}\) possible readings. Choose one genuine raw pair for each distinct score. Some fixed second root is used at least \(n^{1-\kappa-o(1)}\) times; all first roots for that fixed second root are distinct and have cubic scores in one translate of the same sub-box. The [growing-rank cubic occupancy theorem](https://github.com/Su-long-ai/math/blob/main/checkpoints/original-physical-dual-sieve-near-log-rank.md) bounds this by \(n^{(2+\kappa)/3+o(1)}\), a contradiction for \(\kappa<1/4\).

The [finite regression](../experiments/original-dyadic-address-tree-near-unit-receiver.py) tests the exact regular-tree partition, conditional convolution bound with genuinely different fibres, scalar no-wrap and a nonconstant one-child coordinate. The missing input is an efficient box **with enough no-wrap** in the general sparse problem. Earlier [sampled quadratic charts](original-polylog-near-unit-width-via-sampled-bohr.md) intentionally permit wrap and have no such volume-by-coordinate guarantee; their dimension alone cannot be used here.

## 4. A prime-radix version that tolerates actual carries, but gives only a graph

There is an unconditional companion to the conditional box step. Under the same near-unit and height hypotheses, fix any large **constant** \(A>1\), a prime \(q\asymp(\log n)^A\), and use the actual base-\(q\) digits of the integer pair scores after an integer translation into a nonnegative polynomial-height range. There exists a set of \(n^{2-o(1)}\) distinct original pair scores with this address form: its digits are a **graph** over some designated dense digit positions whose full input-box volume is at most \(n^{2+o(1)}\). There is no no-wrap assumption here. The output digits of the graph may be genuinely nonlinear.

For the proof use exactly the weight truncation, regular profiles and good-angle selection from §3 on the literal base-\(q\) score addresses, ordering digits from least to most significant. There are \(O(\log n/\log\log n)\) digit levels at polynomial height, so the profile cost remains \(n^{o(1)}\). Let \(S'\), \(E'\), \(N_i\), and \(h\) be as there. Given all earlier digits of each of the \(2h\) signed samples, the current carry of a purported exact scalar equality is fixed. Thus equality at the next step requires the digit sum to lie in **one prescribed residue class** mod \(q\). This constraint is conditional on the earlier digits, not an assumption that carries vanish. The final carry being zero is another constraint and may harmlessly be ignored for an upper bound.

For \(N_i\ge2\), its dyadic value is even. In prime cyclic \(\mathbb Z/q\mathbb Z\), [Madiman–Wang–Woo, Corollary 3.6 at order \(\infty\)](https://arxiv.org/pdf/1710.00812v4) applied to the \(2h\) even uniform supports bounds that conditional atom by the largest wrapped probability for the corresponding intervals of size \(N_i\). Reflections of the minus summands do not change the support sizes. The unwrapped interval sum is unimodal, with largest atom \(O(1/(N_i\sqrt h))\) by the same integer bound as §2. For a unimodal integer law, any single residue mass is at most \(q^{-1}+2\max_x\Pr(W=x)\) for the unwrapped sum \(W\), by upper-summing the two monotone tails on that lattice. Together with the trivial bound \(1/N_i\) in the prime cyclic convolution, the per-coordinate upper is
\[
          \min\{1/N_i,\; 1/q+C/(N_i\sqrt h)\}.
\]
For \(N_i=1\) again use one.

Call a digit sparse-but-active if \(2\le N_i\le q/\sqrt h\). The scalar moment is at most \(|S'|^{-1}(C'/\sqrt h)^{d_s}\) where \(d_s\) counts these digits, by conditioning on the actual prefix at each step. The original lower bound on this moment from \(E'\) forces \(d_s=o(\log n/\log\log n)\), just as before. Fix values of all sparse-but-active digits at cost at most \(q^{d_s}=n^{o(1)}\). The remaining active digits have \(N_i>q/\sqrt h\). At each such dense position the **same** cyclic bound above is \(O(1/q)\). One can apply the moment upper on the original regular component, using this bound at all \(d_b\) dense positions and only the trivial bound one elsewhere:
\[
 (|E'|)(4/5)^{2h}\le \rho_h\le (C''/q)^{d_b}.
\]
As \(d_b=O(\log n/\log\log n)\) and \(h=o(\log n)\), this gives the sharper \(q^{d_b}\le n^{2+o(1)}\), rather than a bound based only on the product of the actual branch sizes. It applies to the input box of the set after fixing the sparse digits; no claim that this later restriction itself retains all the angular mass is needed.
All original one-child digits are uniquely determined when the dense and fixed sparse digits are known, by recursively reading their preceding prefix. This gives the claimed graph. It does **not** prove that these dependent digits are constant or affine. Their own sum constraints, which were discarded in this bound, would have to supply that information or an equivalent efficient cubic chart.
