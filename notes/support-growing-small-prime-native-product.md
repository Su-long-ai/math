# A growing squarefree native product genuinely marks the original positive source

This is a many-mark strengthening of [the fixed-bank product projector](support-product-native-projector-and-packet-transfer.md). One can choose \(\asymp\sqrt{\log n}\) *different* true native primes, each \(n^{o(1)}\), on the same exact nonzero scalar level, without a power loss in the original positive mass. The same masks can give strong CRT isolation and cold buckets at **all** its subproducts, with no relative-density inference after conditioning on a prime divisor. An entropy corollary forces rich actual small-prime score fibres, but it does **not** force their usable full-word vertical chart. The last section records a real obstruction to that shortcut.

## 1. The bank normalization when the number of marks grows

Use the strict positive injective tail \(A\) for the fixed integral depressed cubic \(f\), \(|A|=n\), \(M\le n^C\), actual raw roots \(O_f(M)\), and \(T(A)=\int|S_A|^8\ge n^{5+\delta}\) for fixed \(\delta>0\). Any finitely many actual zeros of \(f'\) can be costed before applying the argument, by the original exceptional-root ledger. Put \(\ell=\log n\), \(P=\exp(\sqrt\ell)\). Take a bank \(\mathcal P\) of primes in \([P,2P]\) with \(N=|\mathcal P|\asymp P/\log P\) (one may use a fixed permitted residue class with this usual prime density). Fix \(0<\gamma<\delta\) with slack and
\[
 k=\lfloor(1+\gamma)\sqrt\ell\rfloor,\qquad
 \mathfrak D=\Big\{\prod_{q\in J}q: J\subset\mathcal P,\ |J|=k\Big\}.
\]
Thus \(\log D=(1+\gamma)\ell+O(\sqrt\ell)\) for every one of the **squarefree** choices. The exact count \(|\mathfrak D|=\binom Nk\) has
\[
 \log|\mathfrak D|=(1+\gamma)\ell+O(\sqrt\ell\log\ell),\qquad
 |\mathfrak D|/\max_{D\in\mathfrak D}D=n^{-o(1)}.              \tag{1}
\]
This includes the factorial for unordered prime subsets. Using a merely fixed polylogarithmic bank scale in place of \(P\) need not have this same subpower factorial cost.

## 2. Honest root masks, uniformly over every subproduct

A real nonzero integer of polynomial height has \(O(\sqrt\ell)\) primes from \(\mathcal P\). Fix an actual root \(x\). For any other actual root \(y\), all \(x\pm y,f(x)\pm f(y)\) are nonzero on the stated tail. For a uniformly random ordered \(k\)-subset representing \(D\), and a fixed set of \(j\) positions, the probability all its primes divide any one of these differences is at most
\[
                 (O(\sqrt\ell)/(N-k))^j .
\]
The positional product \(R\) always lies between \(P^j\) and \((2P)^j\). Thus for this fixed \(x\), the expected number of other genuine \(y\)'s sharing a signed raw or score \(R\)-bucket is at most \(nP^{-j}\exp(O(\sqrt\ell\log\ell))\). The factor \(2^j\) for the actual product range is also only subpower. Markov with \(L=\exp(C_1\sqrt\ell\log\ell)=n^{o(1)}\) sufficiently large and a union over the \(2^k=n^{o(1)}\) position sets shows that for \(1-o(1)\) of the \(D\)'s, **all** subproducts \(R\mid D\) simultaneously have this root in raw and signed-score buckets of size at most
\[
                              L(1+n/R).                       \tag{2}
\]
The statement is about a fixed real root against the whole original \(A\); we do not condition on a heavy score layer of \(A\) to infer its marginal.

A stronger isolation for the largest subproducts is also possible. Fix \(\epsilon_0>0\) with \((1-\epsilon_0)(1+\gamma)>1\). For a given \(x\), union over its \(O(n)\) possibly offending actual \(y\)'s and all position subsets of size \(\lceil(1-\epsilon_0)k\rceil\). The same divisor estimate shows \(x\) is globally raw and signed-score isolated at **every** such product and larger products for all but
\[
                    n^{1-(1-\epsilon_0)(1+\gamma)+o(1)}=o(1)
\]
of the \(D\)'s. Require also that \(x,f(x),f'(x)\) are nonzero at **each** \(q\mid D\): for fixed \(x\) with these integers nonzero, the failure probability is \(O(k\sqrt\ell/(N-k))=o(1)\). This single-root cut removes derivative-critical and zero coordinates at each native \(q\). It does not prevent different real roots from aliasing at an individual \(q\).

Call precisely those \(D\)'s that meet the foregoing conditions eligible for \(x\), and write \(G_x\ge|\mathfrak D|/2\) for their count. In an eligible \(D\), retain \(x\) with probability \(|\mathfrak D|/(2G_x)\), and otherwise reject \(x\). These are genuine root masks \(A_D\subseteq A\) with the indicated global properties. Averaging \(D\) and masks gives exact common marginal \(1/2\) for each real root. Pointwise Jensen therefore gives the original positive eighth moment on average, \(\sum_D\mathbb E T(A_D)\ge2^{-8}|\mathfrak D| T(A)\). No thinning or reweighting depending on the eventual heavy exact label \(t\) has been used.

## 3. The same exact physical nonzero level carries every prime

Write \(R_D(t)\) for the real four-root coefficient of \(g_D=|S_{A_D}|^4\). For each \(D\) the original positive-circle projector gives
\[
 \sum_{D\mid t}R_D(t)^2
       =D^{-1}\sum_{a\bmod D}\langle g_D,g_D(\cdot+a/D)\rangle
       \ge T(A_D)/D.                                           \tag{3}
\]
Use (1) and Jensen, then pay the \(t=0\) contribution \(L|\mathfrak D|n^4=n^{5+\gamma+o(1)}\) from genuine binary-sum factorization. Thus deterministic choices of actual masks made before fixing \(t\) give
\[
        \sum_{D\in\mathfrak D}
              \sum_{\substack{t\ne0\\D\mid t}} R_D(t)^2
                        \ \ge T(A)n^{-o(1)}.                  \tag{4}
\]
Equivalently one may retain \(D\) weight in (3): the weighted marked sum is at least a fixed fraction of \(|\mathfrak D|T(A)\), with its own \(D\)-weighted \(t=0\) cost smaller by a power. Taking for each \(D\) a mask maximizing its nonzero-group sum is enough for both formulations.

An actual physical record with nonzero \(t\) can possess only \(O(\sqrt\ell)\) primes from this bank. There are at most \(2^{O(\sqrt\ell)}=n^{o(1)}\) different genuine \(D\)-labels for that record. Consequently \(\sum_{D,t\ne0:D\mid t}R_D(t)\ll n^{4+o(1)}\). For any fixed small \(\eta_1>0\) with \(\gamma<\delta-\eta_1\), keeping only actual groups of size \(b=R_D(t)\ge n^{1+\delta-\eta_1}\) loses \(o(T(A)n^{-o(1)})\). On every such retained positive group \(b/D\) is a fixed power of \(n\). This is the original raw positive source; it does not assume a chosen smaller CP20 operator already has the same reciprocal row weights in all coordinate fields.

## 4. What the actual CRT entropy forces locally

Consider one such fixed real \(D,t\) group. A row \(E\) is genuinely determined by its full vector of raw residues \(E_q\in(\mathbb F_q)^4\), \(q\mid D\): each raw root has a unique physical lift from its full \(D\) bucket. Let \(S_q=f(x)+f(v)\bmod q=f(y)+f(u)\bmod q\) be its actual positive diagonal score. Under the uniform physical row distribution (or weights comparable up to subpower), the entropy chain rule gives in natural logs
\[
 \sum_{q\mid D} H(E_q\mid S_q)
    \ \ge\ H((E_q)_{q\mid D}\mid (S_q)_{q\mid D})
    \ \ge\ \log(b/D)-o(\log n).                                \tag{5}
\]
The second inequality uses only actual CRT injectivity and at most \(D\) possible combined \(S\)'s. At fixed \(S_q\), choosing one raw root on each sign side leaves at most three possibilities for each mate, so \(H(E_q\mid S_q)\le 2\log q+\log 9\). Since \(k\log P\asymp\log n\), (5) forces a fixed positive fraction of the actual primes to have conditional entropy \(\gg_{\delta,\gamma}\log q\). For each such prime a positive fraction of its real \(S_q\) mass lies in fibres of this entropy scale. Each can discard profiles of conditional probability \(<q^{-3}\) at only \(O(1/q)\) total cost, leaving a power-sized distinct genuine residue-type support. This is much stronger than asserting that one very rare type exists somewhere.

In particular the actual field target cannot be replaced by one or a bounded number of native profile types for **each** \(S_q\) at **every** \(q\mid D\). If in a rich \(S_q\) group a pair of the retained positive-mass types supports a true fully live old edge, selecting their two original vertex types pays only \(q^{O(1)}=n^{o(1)}\). The one prescribed full phase is constant on such a pair of raw types. But this local observation alone cannot beat a fixed-power scalar excess: a spectral saving depending only on the tiny \(q\) is also only subpower, and an upper tested on the very same fixed types must respect their constant phase. A joint CRT or genuinely stronger physical/arithmetic upper is separate work.

## 5. A true failure of a common vertical chart, even without native aliases

The right-hand side of (5) can come from residue profiles on a vertical bad locus. Mere isolation, even at each single native prime of an example, does not clear it. Take the pure cubic, \(p=503,q=83,t=pq=41749\),
\[
 E=(56,36,171,170),\qquad F=(1,37,175,176).
\]
These are actual distinct positive rows with the common exact level; their eight real roots and scores are signed isolated at **both** primes. All four forward/reverse and transposed original complete words are fully live at \(503\). But at \(83\), \(E\) has native raw portrait \((56,36,5,4)\), nonzero directed scores and gaps, and \(x+y=u+v\bmod83\). On this native chart the vertical head difference does not vanish, while
\[
 D_h=\frac{[f(u)-f(x)]\big((u-x)^2-(v-y)^2\big)}{(u-x)(v-y)}
\]
vanishes. The transposed vertical \(N_v\) vanishes as well (its two gaps are opposite and its two directed scores agree modulo the true native prime). Thus neither orientation can simply be granted its full multiplicative unit chart at \(83\). This is a stronger issue than a raw or score alias and uses real, globally signed-isolated operands in the two fields.

For general \(D\), ruling out significant concentration on low-dimensional bad loci simultaneously across many factors, with their exact real weights, remains the live-chart gap. For example brute forcing a nonzero polynomial on two genuine target roots at one \(q\) from (2) can cost \(L n^2/q\), larger than \(b\); asserting that each integer polynomial has few bad primes does not control its intersection with the very divisors of the selected exact \(t\). Nor does the entropy bound alone remove the wrong-midpoint locus.

[Exact finite checks](../experiments/support-growing-small-prime-native-product.js) exercise all 35 three-prime products of a real seven-prime bank, balanced good-root marginal feasibility with unequal eligibility, and the literal projector inequality on each masked real root list. The three-prime mark \(D=17\cdot23\cdot29=11339\) has 16 actually counted nonzero same-level records on its genuine selected real root palette. The separate \(503,83\) test checks the signed isolation and the full old p live words before exhibiting both q vertical failures. These finite calculations do not claim the asymptotic \(b/D\) excess. Main scalar theorem remains open.
