# True near-unit pair scores have a triangular prime-radix chart

**Proved structural receiver; the unrestricted scalar eighth moment remains OPEN.** A genuinely wide band with deficit tending to zero forces low information in its deterministic digit positions. Rather than assume those digits are affine, we cover them by actual modular strips, in their original lower-to-upper order. This packages the [prime-radix digit graph](original-dyadic-address-tree-near-unit-receiver.md#4-a-prime-radix-version-that-tolerates-actual-carries-but-gives-only-a-graph) as one symmetric convex address chart for a true large pair palette, with an explicit cube-modulus bound involving its free-position profile. It does not furnish a good profile.

Fix a cubic \(f\in\mathbb Z[X]\) and \(X\subset[-M,M]\), \(n=|X|\to\infty\), \(M\le n^{O(1)}\). Let
\[
 E=\{\theta:|F_X(\theta)|\ge(1-u)n\},\qquad |E|\ge n^{-2-o(1)},\qquad u\to0.
\]
Put \(L=\log n\), \(v=\max(u,L^{-10})\), and choose a prime \(q\asymp\exp(\sqrt{\log(1/v)})\). After an integer shift, all pair scores use at most \(R=O(L/\log q)\) radix digits. Then a set \(B\) of \(n^{2-o(1)}\) actual distinct pair scores belongs to one translate of the physical reading of a symmetric convex lattice body, of rank \(O(L/\log(1/v))\) and at most \(n^{2+o(1)}\) distinct readings. This body is explicitly triangular in consecutive blocks of radix digits. The following proof also bounds the moduli cost by the indicated profile.

## 1. Exact carry survival and real primitive phases on the same palette

Use pair-weight truncation and the same dyadic regular-tree partition as in the [address-tree argument](original-dyadic-address-tree-near-unit-receiver.md). The pair scores retain the component whose uniform law has mean phase error \(O(\sqrt v)\) when averaged on the true \(E\): discard components of weighted error \(>\sqrt v\), costing \(O(\sqrt v)\), and pass from weights to uniform inside the same dyadic class. There are \(n^{o(1)}\) components and the individual retained pair weights are \(\le L^6/n^2\) up to constants by the scalar fourth moment. Thus a single good component \(S\) has \(|S|=n^{2-o(1)}\). On at least half the genuine angles in \(E\), its normalized score sum has modulus \(\ge1-O(\sqrt v)\). We use only this fixed \(S\) through the digit analysis, with its true integer scores.

Use \(h=\lceil L v^{-1/4}\rceil\) independent positive and \(h\) independent negative uniform draws from \(S\). Write \(M_i\) for the probability their signed sum is divisible by \(q^i\), \(P_i=M_{i+1}/M_i\), with digits numbered from \(i=0\) at the bottom. The exact collision probability is \(n^{-2-o(1)}\) or larger by the preceding angular measure and the normalized \(2h\)-moment; it lower bounds every \(M_i\), even if the top congruence itself permits a nonzero final carry.

At an **active** digit, its conditional support given earlier digits has the same size \(N_i\ge2\) on the regular tree. Each nonzero mod-\(q\) character on such a uniform support has modulus at most \(1-c/q^2\): expand the squared modulus and use the nonzero minimal gap on the prime circle for every pair of distinct residues. For conditioned earlier digits of all signed draws the carry is known, so Fourier inversion bounds \(P_i\) by \(q^{-1}+O(e^{-c h/q^2})=(1+o(1))/q\). At an inactive digit use one. Hence the number of active digits multiplied by \(\log q\) is at most \(2L+o(L)\), and at least \(2L-o(L)\) since \(|S|=\prod N_i\).

Call an inactive digit **good** when \(P_i>2/q\). The number of bad inactive digits is \(o(L/\log q)\): the product \(\prod_i P_i\ge n^{-2-o(1)}\), the active digits already cost \(2L-o(L)\), and every bad inactive step costs at least \(\log(q/2)\). For each good digit at \(i\), exact prime-power grid orthogonality gives
\[
 \sum_{\substack{a\bmod q^{i+1}\\q\nmid a}}
   |\widehat{\nu_S}(a/q^{i+1})|^{2h}
       =q^{i+1}M_{i+1}-q^{i}M_i
       \ge \tfrac12 q^{i+1}M_{i+1},
\]
where \(\nu_S\) is the uniform law of the true scores of \(S\). Some primitive slope therefore has modulus at least \(1-O(v^{1/4})\). Multiplying that true slope by \(q^\ell\) increases its squared circular phase deficit by at most \(O(q^{2\ell}v^{1/4})\). For \(\ell\le b=\lfloor\log(1/v)/(100\log q)\rfloor\), this remains \(o(q^{-2})\). If digit \(i-\ell\) were active, condition on all its preceding digits in the regular tree: a primitive character of denominator \(q^{i-\ell+1}\) then has modulus at most \(1-c/q^2\). Thus a good inactive digit cannot be within \(b\) places above an active one.

## 2. Convex strips, without intersecting all exceptional sets blindly

Partition the digit positions into consecutive blocks. Runs containing a good inactive digit are among the maximal inactive runs; except for the first, each such run has at least \(b\) initial bad digits by the preceding test. Their number is at most \(1+\#\mathrm{bad}/b\). Within these runs use a single shifted \(b\)-grid of complete blocks; averaging its shift finds at most \(\#\mathrm{bad}/b\) blocks with a bad top. The partial blocks at their ends cost \(O(\#\mathrm{bad}+b)\) digits. Designate complete inactive blocks with good top as constrained, and all other digits as free, merging adjacent free positions. Inactive runs with no good digits were all bad. The total number of blocks is \(O(R/b)\) and the number of free digits differs from the active count by only \(o(L/\log q)\).

For a constrained block from \(a\) through \(b'\), use the primitive high row at \(b'\). A proportion \(1-O(v^{1/8})\) of this **same** set \(S\) satisfies
\[
               \left\|a_{b'}\, t/q^{b'+1}-\beta_{b'}\right\|
                                          \le v^{1/16},
 \qquad q\nmid a_{b'} .
\]
This follows from the squared phase error and Markov. By averaging over the constrained blocks, keep at least half of \(S\) with only \(O(v^{1/8})\) of the failures per score. Partition these by their patterns of failed blocks (at most \(2^{O(R/b)}=n^{o(1)}\) patterns) and select the largest class. In that class, convert the failed blocks to free. Their total digit count is \(o(R)\). The surviving scores still number \(n^{2-o(1)}\) and satisfy every remaining stipulated strip.

An address consists of the integer value \(z_j\) in each digit block and one integer unwrap variable for each constrained strip. The score is read linearly by \(\sum_j q^{a_j}z_j\), where \(a_j\) is the lowest position of block \(j\). The strip at a constrained block only uses the score prefix through that block (higher positions drop out), is linear in the address, and is narrower than \(q^{-(b'-a+1)}/10\) for large \(n\). Given all previous block values, it allows at most one value of \(z_j\bmod q^{b'-a+1}\), since \(a_{b'}\) is a unit. Subtract one true address and double the strip widths if necessary. The resulting symmetric body has integer addresses, rank \(O(R/b)\), and at most a constant number of choices at each constrained block given the earlier block addresses. Free blocks cost their ordinary radix widths. Thus it has at most \(q^{\#\mathrm{free}}\exp(O(R/b))=n^{2+o(1)}\) distinct physical readings.

## 3. A sliding bound for actual cubic moduli

On the centered body above, a score has physical magnitude at most \(Cq^R\). For a modulus \(d=q^a d'\), \(\gcd(d',q)=1\), take
\[
         J=\left\lceil\log_q(2Cq^R/d^3+2)\right\rceil,\qquad
 D_d=|\{t\text{ a body reading}:d^3\mid t\}|.
\]
Write free-position counts with digits indexed from zero and truncated to \(0,\ldots,R-1\). Then
\[
               D_d\le \exp(O(R/b))\,
                      q^{\#\{\text{free positions in }[3a,3a+J)\}}.     \tag{*}
\]
Indeed the quotient \(w=t/d^3\) is determined by \(w\bmod q^J\), hence by the actual digits of \(t\) in that window: the lower \(3a\) digits are zero and \((d')^3\) is a unit. For blocks fully below the window, the prescribed lower digits determine the block value modulo its radix size given the earlier values. The signed centered range contributes only a constant number of representatives; its possible carry to the next block is already specified by these values. At a constrained block there are again only a constant number of choices. Free blocks contribute only their positions inside the window; the two boundary blocks can be counted after reduction to the needed prefix. This proves (*), without assuming that polynomial-base carries at a block vanish.

Pin a genuine second root in \(B\) to put \(n^{1-o(1)}\) actual cubic roots into one translate of the same chart. The [one-modulus Hermite receiver](https://github.com/Su-long-ai/math/blob/main/checkpoints/original-cubic-occupancy-hermite-physical-kernel.md) now pays this palette if (*) supplies a \(d\le M\) with sufficient saving, for instance if \(u\le(\log n)^{-\eta}\) for a fixed \(\eta>0\) and \(dD_d\le n^{1-\epsilon}\). For that deficit range the chart rank is \(O_\eta(L/\log L)\), so the Hermite entropy loss is subpower. Nothing yet forces this profile: free positions can be spread across the middle height scales, and affine-code statements for independent digits do not automatically cover the modular strips.

The [finite regression](../experiments/original-prime-radix-triangular-near-unit-chart.py) checks exact signed block-strip constraints, sliding residue windows and the primitive-grid Fourier count of the actual signed scores.
