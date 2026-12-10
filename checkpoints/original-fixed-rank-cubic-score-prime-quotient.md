# All fixed-rank integer progressions sparsely hit a fixed cubic

**The unrestricted eighth moment is still open.** For any fixed cubic \(f\in\mathbb Z[x]\), let \(A\subset [-M,M]\cap\mathbb Z\), with \(M\ge2\). Fix a rank \(r\ge1\). Allow arbitrary integer coefficients and arbitrary positive integer side lengths in
\[
 \mathcal P=c+\left\{\sum_{i=1}^r w_i a_i:0\le a_i<L_i,\ a_i\in\mathbb Z\right\},
 \qquad W=\prod_i L_i.
\]
Even if this presentation is nonproper, and even if its generators are very large,
\[
 \#\{x\in A:f(x)\in\mathcal P\}
 \ll_{f,r,\epsilon} M^\epsilon W^{r/(2r+1)}. \tag{1}
\]
In particular the exponent is \(1/3,2/5,3/7\) for ranks 1,2,3. This is an all-height, unbalanced-side result. Volume means the product of the stated side lengths, not necessarily cardinality.

**Physical quotient lemma.** For any fixed nonzero integer \(s\), the number of triples \((p,x,y)\), where \(p\) is a positive prime, \(|x|,|y|\le M\), \(x\equiv y\bmod p\), and \(f(x)-f(y)=ps\), is \(O_{f,\epsilon}(M^\epsilon)\). In fact the same bound holds with \(p\) ranging over *all positive integers*, still subject to \(p\mid x-y\). Write \(f(x)=a x^3+b x^2+c_1x+d\), \(a\ne0\). Set \(H=(f(x)-f(y))/(x-y)\). For each counted triple write \(x-y=pj\); then \(s=jH\). There are \(M^{o(1)}\) signed choices for \(H\), since any nonzero contribution implies \(|s|\le O_f(M^3)\). With \(U=3a x+b,\ V=3a y+b\),
\[
 U^2+UV+V^2=9aH+3b^2-9a c_1.
\]
The right hand side is fixed and \(O_f(M^2)\). A positive integer \(m\) has at most \(6\tau(m)\) Eisenstein-norm representations of this form (by factorization of ideals in the Eisenstein integers); zero has just the origin, and a negative integer none. Thus each \(H\) costs \(M^{o(1)}\) true ordered pairs. For each pair \(p=(f(x)-f(y))/s\) is forced. No unit condition, critical-root exclusion, separate sign assumption, or intersection of masks at different primes is needed.

**Proof of (1), on actual integer roots.** Choose one input and one coordinate vector per distinct score of interest; write \(m\) for their number. This loses at most a factor three. Put \(J=\lfloor c_r m^{1/r}\rfloor\) with a sufficiently small constant \(c_r>0\), and take primes \(p\in[J,2J]\) at which \(f\) does not reduce to a constant. The omitted set depends only on \(f\); bounded \(J\) costs only a constant. There are \(\gg J/\log(2J)\) such primes. Partition the \(m\) chosen inputs by their coordinate residues modulo \(p\). The number of bins is at most
\[
 F=\prod_i\min(L_i,2J)\le(2J)^r.
\]
Within each bin the score has one residue modulo \(p\); there are at most three input residues giving that score. Subpartition by the true input residue. Cauchy's inequality gives at least \(m^2/(3F)-m\gg m^2/F\) ordered *distinct* pairs per prime, choosing \(c_r\) so \(3F\le m/2\). Distinct chosen scores imply \(s=(f(x)-f(y))/p\ne0\). The two coordinate vectors differ by \(p\) in each nonidentical coordinate; hence all these true quotients across the whole prime bank belong to the **one common** integer box
\[
 \mathcal S=\left\{\sum_i w_i t_i:\ |t_i|\le\lfloor (L_i-1)/J\rfloor\right\},
 \qquad |\mathcal S|\le D:=\prod_i(1+2\lfloor(L_i-1)/J\rfloor).
\]
Each axis satisfies \(\min(L_i,2J)(1+2\lfloor(L_i-1)/J\rfloor)\le 6L_i\), so \(F D\le6^r W\). By the physical quotient lemma the count is \(\ll M^{o(1)}D\) **across**, not per, prime. This proves \(m^2J\ll_{f,r}M^{o(1)} W\), whence (1). The modest prime-count loss is absorbed since \(m\le 2M+1\). Distinct coordinate vectors are supplied by the chosen representations and distinct scores; no properness of the box or height restriction on its coefficients is used.

**A useful side-profile form.** For *every* \(J\gg_f1\) with \(\prod_i\min(L_i,2J)\le m/6\), the same proof gives \(m^2 J\ll_{f,r}M^{o(1)}W\), up to the explicit prime-count factor \(\log(2J)\). For a rank with some very short sides this can be stronger than merely setting \(J\asymp_r m^{1/r}\). Empty-rank presentations contain at most three inputs.

**Actual eighth-moment application.** Suppose the hypotheses of the [fixed-fraction, same-band compactness theorem](original-solid-high-band-constant-rank-and-true-anchors.md) hold, with fixed \(c_0,c'_0>0\): on an injective cubic tail, \(\Omega=\{|F_A|\ge c_0n\}\) has \(\mu n^8\ge c'_0 T\), \(n=|A|\), and \(T=\int|F_A|^8\). That result supplies a positive fraction of the original inputs in a translate or reflection of a real integer progression, of rank at most \(r=r(c_0,c'_0)\) and volume \(W\ll_{c_0,c'_0}1/\mu\ll n^8/T\). Applying (1) to this supplied progression gives the original scalar bound on this branch
\[
               T\ll_{c_0,c'_0,f,\epsilon}M^\epsilon n^{\,6-1/r}.
\]
Thus all fixed ranks, not only rank two and selected balanced rank-three shapes, cost a power below \(n^6\) on this branch. Rank one already gives \(n^5\). Equivalently, if an *actually supplied* near-full subalphabet has \(n^{1-O(\eta)}\) true inputs inside rank \(r\), volume \(\le n^{3-\delta+O(\eta)}\), then \(\delta\le 1-1/r+O_r(\eta)\), allowing the ambient \(M^\epsilon\) loss (or using the polynomial critical shell \(M=n^{O(1)}\)). The full theorem does not give a constant-amplitude band of fixed relative mass with \(r=1\), nor bounded rank for every \(n^{-o(1)}\)-loss palette. This is not an unconditional bound for the arbitrary dominant eighth-moment band.

**External comparison.** [Shkredov–Solymosi, §3, Theorem 10](https://arxiv.org/pdf/2005.11559) use dilation incidence for *squares* under a Uniformity Conjecture. The cubic proof above is independent and unconditional: the exact pair and its divided difference replace a general uniform curve-fibre conjecture. The prime used here is a counting parameter; it is not asserted to coincide with a native prime of a marked octet.

**Independent check.** The [separate proof by a coefficient-space graph, including nonproper rectangles and zero-image directions](https://github.com/Su-long-ai/math/blob/640e2ee5d3dc5052ccbd63326e499c82e369a8a8/notes/support-cubic-gap-saturated-prime-incidence-audit.md) and its [official GitHub run](https://github.com/Su-long-ai/math/actions/runs/48558018831) check 28 actual cubic/box setups and 347,880 original incidences. The [rank-free masked analogue and growing-rank countermodel](https://github.com/Su-long-ai/math/blob/9e3fae9011874834a886f737e519edec2ef6d36f/notes/support-native-rank-free-masked-dilation-obstruction.md) separate the genuine arithmetic bound from the unavailable claim that arbitrary subpower doubling supplies sufficiently many dilations.

**Why rank two matters for the original theorem, not just for this approach.** In the reverse direction, if one had fixed rank \(r\) and \(m\) true distinct cubic scores in any integer box of coefficient volume \(W\), then on those actual inputs Cauchy gives \(T_8\ge m^8/|4f(A')|\ge m^8/(4^r W)\). Thus in polynomial height a construction with \(m\ge W^{1/3+\epsilon_0}\) would itself refute the unrestricted \(M^\epsilon m^5\) estimate. Conversely that unrestricted estimate would imply \(m\le M^{o(1)}W^{1/3}\) in every fixed rank. Our unconditional (1) meets this implication only in rank one; its rank-two exponent is \(2/5\), not \(1/3\). The [independent rank-two work](https://github.com/Su-long-ai/math/blob/176f45e231e5eaaaec9d3874d5d08d395ab533ce/notes/support-rank-two-cubic-curve-occupancy-and-shared-minor.md) meets \(W^{1/3}\) under actual low-degree curve or sufficiently thin joint residue supply and includes genuine sharp threshold boxes where an automatic inverse-sieve inference fails ([regression](https://github.com/Su-long-ai/math/actions/runs/48560131764)). A sharp example at \(m\asymp W^{1/3}\) is not a larger-than-threshold counterexample.

**A sharp rank-two range beyond the raw-height estimate.** In a genuine positive monotone raw shell \([N,N+H]\), \(H\le N\), for a rank-two presentation \(c_0+b[0,U)+c[0,V)\) write \(K=\max(|c|/U,|b|/V)\), \(W=UV\). The [independent adjacent-gap/shared-direction theorem](https://github.com/Su-long-ai/math/blob/60352335b321af890ab5a0fdc04b8b6ff518f601/notes/support-rank-two-cubic-adjacent-gap-high-tilt-upper.md) gives \(m\le L\max(W^{1/3},\sqrt H,H(N/K)^{1/3})\). This is meant in addition to (1) and the elementary \(m^4\ll LWH\) from the raw-span eighth bound. For example \(N\asymp H\asymp W^{1/2}\) and \(K\ge W\) give the target \(W^{1/3}\), improving the previous \(W^{3/8}\) raw-span bound. Taking the actual occupied raw span gives \(K\gg N^2H/W\); for \(N\ge H^2,\ H\le W^{2/3}\), the sharp exponent follows without prescribing large coefficients. [Real cubic regression](https://github.com/Su-long-ai/math/actions/runs/48563916421). The intermediate-tilt, genuinely dispersed rank-two case remains.
