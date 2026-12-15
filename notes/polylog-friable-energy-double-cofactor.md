# Double native marks: the same large integer gap in two real cofactor stocks

2026-12-15 UTC · **Proved reductions, not a proof of the main bound.**

The [one-mark receiver](polylog-friable-energy-cofactor-cross-gcd.md) kept a raw unshortened gap inventory. Both true roots on one side can instead supply genuine marks. This removes that raw inventory from the new residual.

Fix heights \(Q,R\) with \(QR=X^{1/5+o(1)}\), e.g. \(Q=R=X^{1/10}\), and use smooth banks \(q\in[Q,yQ]\), \(r\in[R,yR]\); take the literal cofactor sets \(U_q=\mathcal S(X/q;y)\), \(U_r=\mathcal S(X/r;y)\). At dyadic heights every right root has a genuine mark in its appropriate bank. If working on the full stock, an extremal nontrivial lower allows the removal of roots below \(X^{1-\epsilon_0}\) by envelope Hölder, as discussed in the [primitive reduction](polylog-friable-energy-primitive-envelope.md); alternatively use the exact full-stock/upper-dyadic transfer with fixed \(y\) and logarithmic loss. No coprimality is required here.

Let \(g=(q,r)\), \(q'=q/g,r'=r/g\). The exact count \(C_{q,r}\) of \(a+b=q u+r v,\ a,b\in A,u\in U_q,v\in U_r\) satisfies
\[
 C_{q,r}^2\le E(A)B_{q,r},\qquad
 B_{q,r}=\sum_{t\in\mathbb Z} r_{U_q}(r't)r_{U_r}(q't),\qquad
 E(A)\le |\mathcal Q||\mathcal R|\sum_{q,r}B_{q,r}.
\]
First use Fourier Cauchy on \(F_A^2\) and \(F_{U_q}(q\theta)F_{U_r}(r\theta)\), then sum the genuine marks and use Cauchy again. The mixed product norm is exactly \(q(u-u')=r(v'-v)\); the variable \(t\) is an integer, not a residue. For fixed \(q\) and nonzero true cofactor gap \(h\), the number of compatible labels \(r\) with \(r'\mid h\) is at most \(\tau(q)\tau(|h|)=X^{o(1)}\), by selecting \(g\mid q\) and \(r'\mid h\). For fixed \(r\) the symmetric statement holds. This preserves the divisor charging even on shared-prime marks.

## Sectors already paid

The exact \(t=0\) term after the outer bank is \(X^{2/3+o(1)}(QR)^{1/3}=X^{11/15+o(1)}\). The short-gap sector \(0<|t|\le V\) costs at most \(X^{2/3+o(1)}(QRV)^{1/3}\), by the true progression cap in the primitive reduction on one lane and the size bound on the other. Thus \(|t|\le X^{1/20-\epsilon}\) is absorbably below \(X^{3/4}\), with fixed \(\epsilon>0\).

Use the same fixed-\(y\) envelope \(E_*=E_{\rm full}(X)\), \(E_{\rm full}(X/t)\le E_*t^{-\beta}\), \(\beta\) just below \(3/4\). For the sector where the \(q\)-lane multiplicity is at most \(L\), square the first lane, use \(r^2\le Lr\), and charge the other label at \(X^{o(1)}\) per actual nonzero gap. Its squared budget is then \(L X^{2/3+o(1)}Q^{-1/3}\). The other lane has squared budget at most \(E_*R^{1/3-\beta+o(1)}\). The contribution including the outer bank is therefore
\[
 \ll E_*^{1/2} X^{1/3+o(1)} Q^{1/6}R^{(1-\beta)/2}L^{1/2}.
\]
The other low lane is symmetric. In particular at \(Q=R=X^{1/10}\), \(\beta\) sufficiently close to \(3/4\), both sectors with \(L=X^{1/40-\epsilon}\) are absorbably below the hypothesized \(E_*\gg X^\beta\). One may instead pay the first three representations of each nonzero gap; an ordered edge representing a signed gap conflicts with at most three edges (itself and its two immediate neighbors in a directed path), so the squared excess past three is bounded by the number of ordered pairs of **disjoint** representations.

As an extra elementary filter, restrict lane \(U_q\) to pairs whose normalized actual gcd is at least \(G_1\). Triangle in the gap \(\ell^2\) norm over smooth divisors, followed by the height envelope, bounds the aggregated squared norm over genuine \(q\)-labels via
\[
 \sum_{q\sim Q} \left(\sum_{d\ge G_1,\,P^+(d)\le y}
               \big(E_*(qd)^{-\beta}\big)^{1/2}\right)^2
 \ll E_* Q^{1/3-\beta+o(1)}G_1^{2/3-\beta}.
\]
For the second lane use \(G_2\); the combined bank expense is bounded by
\(E_*(QR)^{(1-\beta)/2+o(1)}(G_1G_2)^{1/3-\beta/2}\).
It pays very large normalized gcd product, e.g. \(G_1G_2>(QR)^{3+\epsilon}\) at \(\beta\) sufficiently near \(3/4\). It does not pay relatively primitive long gaps. This filter is optional, not an assumed feature of the remaining inputs.

## Genuine outstanding sector

At the stated balanced choice it suffices to bound the common **large integer** \(t\), with polynomially many genuine cofactor pairs on **both** lanes, at their respective signed gaps \(r't,q't\). Neither a separate proof that one residue class is small nor a count of distinct gaps gives its required weighted bound. A useful real bank diagnostic must retain identical \((q,r,t)\) in both weighted lanes, and split off the zero, low-multiplicity, very short and high-actual-gcd sectors before estimating the residual. The single-ring counterexample does not represent this coupled cofactor stock.


## Same-cell finite alignment and the small-label alternative

On the surviving cells put \(F(q,r,t)=r_{U_q}(r't)\) and \(G(q,r,t)=r_{U_r}(q't)\); the survivors must have the same \((q,r,t)\) on both lanes. By divisor charging and the fixed-\(y\) envelope their squared budgets are at most \(E_*Q^{1/3-\beta+o(1)}\) and \(E_*R^{1/3-\beta+o(1)}\). Thus a genuine weighted improvement
\[
 \rho=\frac{\sum F G}{\sqrt{\sum F^2\sum G^2}}\le (QR)^{-1/8-\epsilon}
\]
would absorb this sector at \(\beta\) sufficiently close to \(3/4\); it is **not proved**. The residual can also be paid if a single essentially complete energy-bearing bank of \(K\) labels in the balanced annulus captures a positive or subpower fraction of both slots of original marked right pairs, with \(K^3Q^{-\beta}\le X^{-\epsilon}\). For the two restricted banks Cauchy bounds their counted original mass squared by \(E_*\cdot K^2\sum B\); nonzero divisor charging gives \(\sum B\ll E_*K Q^{-\beta+o(1)}\). The zero gap is already paid at the wider full-bank scale. The hypothesis concerns **actual original marked equality coverage**, not just mass after Cauchy.

The [GitHub Actions same-cell regression](https://github.com/Su-long-ai/math/actions/runs/49497982048/job/152380848848) holds \((q,r,t)\) fixed in both lanes, selects coprime \(q,r\), \(|t|>X^{1/20}\), and both genuine cofactor multiplicities at least sixteen, then reports exact mixed and separate squared budgets. Across five heights \(2^{10},2^{12},2^{14},2^{16},2^{18}\), the observed ratios range from \(0.9696\) to \(0.9781\). At \(2^{18}\), the ratio is \(0.972819\), with \(114,644,354,472\) mixed budget cells counted with their multiplicities. Four of the eleven marks, ranked by that relaxed ledger's burden, capture \(1,279,232,909\) of \(1,343,339,639\) exact ordered equalities with both unique original right marks in the prefix (about \(95.2\%\)); the first one captures only \(36,717,766\), about \(2.7\%\). Ranking is a finite diagnostic, not a bound on the necessary label bank or a power fit. In particular these are dense finite stocks and this diagnostic does not also remove every large actual gcd.

The [raised-depth note](polylog-friable-energy-raised-gcd.md) separates an exact-depth construction for genuine primitive-pair subfamilies, an odd-shift logarithmic isometry, and quantitative obstacles to a uniform fixed-weight or congruence-only conclusion.


## Sharper low-lane gate and popularity-conditioned marks

If the second lane has multiplicity at most \(L\), fix \(q\) and the first actual nonzero gap \(h=r't\). There are only \(X^{o(1)}\) compatible \(r\)'s by \(g\mid q,\ r'\mid h\). Sum the first lane in its first moment, giving at most \(L X^{o(1)}|\mathcal Q|\Psi(X/Q)^2\) before the outer bank. With the bank this is \(X^{2/3+o(1)}R^{1/3}L\); symmetrically the first-lane bound uses \(Q^{1/3}\). Thus at \(Q=R=X^{1/10}\) either multiplicity up to \(X^{1/20-\epsilon}\) is paid, improving the earlier squared-budget gate. This uses actual nonzero gaps even when \(q,r\) share primes.

For a popularity level \(\mathcal H=\{s:L\le r_{A+A}(s)<2L\}\), let \(m_{qr}(s)\) count the original pairs with their unique genuine right marks. Write \(M=|\mathcal Q||\mathcal R|\). Exactly \(E_{\mathcal H}\le M\sum_{s\in\mathcal H,q,r}m_{qr}(s)^2\), and the corresponding sum of \(m_{qr}(s)\) is \(\asymp|\mathcal H|L\). Thus the marked diagonal is absorbable when \(M\le L X^{-\epsilon}\), without paying the entire unconditioned pair count. For each first pair in a sum cell, the other one's first cofactor is \(u+r't\). Its \(|t|\le V\) window costs at most \(X^{o(1)}(V+1)^{1/3}\) actual entries by the AP cap. Including the bank, these short shifts cost at most \(X^{o(1)} M (V+1)^{1/3}|\mathcal H|L\), absorbable whenever \(M(V+1)^{1/3}\le L X^{-\epsilon}\). In particular \(QR\) can approach \(L^3\) from below for very popular sums. Long repeated marked cells remain open; this conditional-on-\(s\) improvement cannot be combined with an enlargement that forgets \(\mathcal H\).

With coprime private-color mark banks, the positive double-gap adjacency on actual cofactor-pair copies is a sum over positive integer \(t\) of rank-one complete bipartite adjacencies \(a_t b_t^{\mathsf T}\): membership on the first side means the true gap lies in \(t\mathcal R\), on the second in \(t\mathcal Q\). Fixed gap supports belong to at most \(J=X^{o(1)}\) nonempty columns by the divisor bound. Writing \(A_t=\|a_t\|_2^2,\ B_t=\|b_t\|_2^2\), normalize the columns and use row overlap plus Cauchy to see that each normalized membership matrix has operator norm at most \(\sqrt J\). It follows that its \(2k\)-cycle trace lies between \(\sum_t(A_tB_t)^k\) (retain the nonnegative one-\(t\) walks) and \(J^{2k}\sum_t(A_tB_t)^k\) by the ideal property of the Schatten norm. Even-cycle counts alone therefore still measure the same-\(t\) inventories; they are not a black-box source of alignment between different \(t\)'s.


## Uniform nonzero multiplicity sharpens the short-shift cutoff

Keep the same literal \((q,r,t)\) throughout. For
\(0<|t|\le V\), sum the first lane by choosing one
genuine cofactor and counting the other in its
actual length-\(r'V\) interval and step-\(r'\)
progression. On the other lane use the
[uniform fixed nonzero gap saving](polylog-friable-energy-smooth-gap-pairs.md#4-uniform-nonzero-difference-and-positive-sum-counts),
not the full stock size. Thus at the balanced
\(Q=R=X^{1/10}\) the former global short-shift cost
\(X^{2/3}(QRV)^{1/3+o(1)}\) improves by one fixed
cofactor power \(X^{-0.9\epsilon+o(1)}\); \(V\) can reach
\(X^{1/20+2.7\epsilon-\epsilon'}\) with fixed
slack \(\epsilon'>0\). For a supplied unit residue
chart there is also the true progression-adjusted
pointwise multiplicity bound from section 5 of that
note. If \(R_a\) counts actual pairs at a specified
literal nonzero gap and first endpoint in residue \(a\bmod m\),
then \(\sum_a R_a^2\le(\max_a R_a)\sum_a R_a\),
with the improved AP-scale cap in place of its
plain stock bound. These do not force a short \(t\)
or a high-multiplicity residue chart on the
unrestricted remaining pairs.
