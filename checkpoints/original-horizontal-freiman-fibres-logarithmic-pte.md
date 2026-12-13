# Horizontal Freiman fibres and logarithmic quadratic PTE

**Proved here:** a power-sized genuine logarithmic-fold Prouhet–Tarry–Escott inventory for critical-size roots with small sixth score sumset, plus an exact common angular test for the fixed-fold problem. This does not give a constant fold, the needed general near-sixth contradiction, or the original eighth-moment bound.

Let \(X\subset[-M,M]\cap\mathbb Z\), \(n=|X|\), with \(M=n^{2+o(1)}\), and let \(f\in \mathbb Z[t]\) be a fixed cubic with nonzero leading coefficient. Put \(B=\{(x,x^2):x\in X\}\), \(Y=f(X)\), and
\[
\mathcal V=\{(x,x^2,f(x)):x\in X\}.
\]
An order-\(j\) vertical word is a pair of \(j\)-tuples of actual roots with the same first two sums and different \(f\)-sum. Thus its difference of cubic sums is nonzero; repeated roots are allowed. A smaller order can be padded to a specified larger order by adding identical roots. All word counts below refer to integers, not to modular aliases.

## 1. Weighted critical input and large actual fibres

Write \(F(\theta,\gamma)=\sum_{x\in X}e(\theta_1x+\theta_2x^2+\gamma f(x))\). Wooley, [Nested efficient congruencing and relatives, Theorem 1.1, equation (1.2)](https://arxiv.org/pdf/1708.01220), applies with \(s=6\), the complex weight \(1_X(x)\) (allowed to vanish), height \(M\), and polynomial list \((t,t^2,f(t))\), whose Wronskian is the nonzero constant \(12[t^3]f\). In particular
\[
\int_{\mathbb T^3}|F|^{12}\ll_{f,\epsilon}M^\epsilon n^6.
\]
The height loss is subpower here. The full-interval estimate with \(M^6\) would not suffice. Interpolation by \(|F|\le n\) extends this to \(\int |F|^{2k}\ll M^\epsilon n^{2k-6}\) for \(k\ge6\). By Cauchy on the physical \(k\)-tuple sums, \(|k\mathcal V|\ge n^{6-o(1)}\).

In the absence of an order-\(k\) vertical word, projection \(\pi_{12}:k\mathcal V\to kB\) is injective. Thus \(Q=kB\) has size \(n^{6-o(1)}\) in a box of side lengths \(O_k(M)\) and \(O_k(M^2)\). There is a true function \(\phi:Q\to\mathbb Z\) assigning the common \(f\)-sum. If order \(rk\) is also forbidden, then \(\sum_{i=1}^r\phi(q_i)\) is determined by the true integer \(\sum q_i\). This is a Freiman property on \(Q\), not an affine extension yet.

For a single colour \(s\in kY\), put
\[
D_s=\{(u,v):(u,v,s)\in k\mathcal V\}.
\]
There is a colour with \(m=|D_s|\ge n^{6-o(1)}/|kY|\). For every fixed \(r\), the translates of \(rD_s\) by one chosen lift in \(2\mathcal V\) per distinct colour in \(2Y\) are disjoint in the horizontal box if order \(rk+2\) is forbidden: an overlap would compare different colours at an identical horizontal integer vector. Hence
\[
|rD_s|\cdot |2Y|\ll_{k,r} M^3.
\]
On a monotone same-tail subset of size \(\gg_f n\), all but finitely many binary \(f\)-sums have multiplicity \(M^{o(1)}\) by the usual cubic two-root divisor factorization: depress the cubic on an integer translate/scale, then use the nonzero root-sum factor; the zero-sum exception is absent on that tail. Consequently \(|2Y|\ge n^{2-o(1)}\). In the critical near-sixth low-fold model \(|kY|\le n^{2+o(1)}\), this produces an actual horizontal low-fold set of size \(n^{4+o(1)}\), together with a near-tiling by \(n^{2+o(1)}\) different score colours. A nonzero actual chord \((x-y,x^2-y^2)\in D_s-D_s\), with \(f(x)\ne f(y)\), already gives a vertical word of order \(k+1\).

Separately, absence at order seven gives the unweighted-maximal test
\[
\max_{\theta\in\mathbb T^2}|F(\theta,\gamma)|\ge n^{1-o(1)}
\qquad\text{for every real }\gamma.
\]
Indeed, \(\int_\theta |F(\theta,\gamma)|^{2i}\) is constant for \(i=6,7\) by exact horizontal comparison. At \(i=6\) its value is the weighted cubic moment above, at most \(n^{6+o(1)}\). At \(i=7\), horizontal Cauchy and the physical box give at least \(n^{14}/O(M^3)=n^{8-o(1)}\). This test is critical for the naive maximal argument: a physical lower-angle covering costs \(M^3\), making the weighted twelfth-moment maximal bound \(M^{3+o(1)}n^6=n^{12+o(1)}\), with no saving.

## 2. Exact common angular band, valid for every real top phase

Fix \(k=6\) and a largest true fibre \(D=D_s\) from §1. Let \(U(\theta)=\sum_{q\in D}e(\theta\cdot q)\), \(W_r(\theta)=|U(\theta)|^{2r}\). For integers \(r,j\ge1\), in the absence of a vertical word at order \(rk+j\),
\[
\int_{\mathbb T^2}W_r(\theta)|F(\theta,\gamma)|^{2j}\,d\theta
=
\int_{\mathbb T^2}W_r(\theta)|F(\theta,0)|^{2j}\,d\theta
\quad(\gamma\in\mathbb T).                                      \tag{1}
\]
Expand by orthogonality. Each equality of horizontal vectors compares two actual words of length \(rk+j\). The \(rk\)-root parts on the two sides both have score \(rs\), so the \(j\)-root test itself has exact score defect zero. There is no average over \(\gamma\) or over the fibre. For \(j=1\), the condition of identical \(f\)-values can allow finitely many distinct roots only. By first removing \(O_f(1)\) roots and retaining one root per \(f\)-value this case is exactly \(n\int W_r\). This removal is optional: the direct bound \(\ll_f n\int W_r\) also suffices, by \(|\widehat W_r|\le\int W_r\) and at most three integer roots per \(f\)-value.

Use a sufficiently small physical box \(|\theta_i|\le c_k/(M^i\sqrt{j+r})\) at zero. Quadratic expansion of the real parts gives \(|F(\theta,0)|\ge n(1-O_k((j+r)^{-1}))\) and \(|U(\theta)|\ge m(1-O_k((j+r)^{-1}))\) there. Thus (1) is at least
\[
c_k\,m^{2r} n^{2j} /(M^3(j+r)).
\]
For a fixed \(\sigma>0\), define the actual horizontal band
\[
\mathcal E=\{\theta: |U(\theta)|\ge m n^{-\sigma}\}.
\]
Its complement contributes at most \(n^{2j}m^{2r-1}n^{-2(r-1)\sigma}\), using \(\int |U|^2=m\). If \(m\ge n^{3+\eta-o(1)}\), \(r>1+2/\sigma\) suffices to make this contribution negligible, uniformly for \(j=O(\log n)\). On the band, (1) at \(j=1\) and \(\int W_r\le m^{2r-1}\) give
\[
\max_{\theta\in\mathcal E}|F(\theta,\gamma)|
\ \ge\
n\left(\frac{c_f m}{nM^3(j+r)}\right)^{1/(2j-2)}
\qquad(j\ge2).                                                   \tag{2}
\]
The same actual band works for every real \(\gamma\).

For later use, cover the band by physical rectangles of mesh \(\asymp_k n^{-\sigma}/M^i\) in coordinate \(i\), using a point of the band as centre of each nonempty rectangle. The derivative bounds \(\|\partial_i U\|_\infty\ll_k m M^i\) imply that a fixed fractional smaller rectangle at each centre has \(|U|\ge m n^{-\sigma}/2\); by a bounded-colour separation these small rectangles have bounded overlap. Parseval then gives at most \(O_k(M^3m^{-1}n^{4\sigma})\) centres. Replacing any point of \(\mathcal E\) by its chosen centre changes \(F\) by \(O_k(n^{1-\sigma})\), uniformly in \(\gamma\).

## 3. Power-many logarithmic-fold vertical words

**Claim.** If \(M=n^{2+o(1)}\) and \(|6Y|\le n^{3-\eta}\) for a fixed \(\eta>0\), there is an order \(O_{f,\eta}(\log n)\) at which the set of distinct genuine nonzero vertical \(f\)-differences has cardinality \(\ge n^{\eta/3}\) for all sufficiently large \(n\).

This does not require absence of any short PTE. By §1 the best true colour fibre has \(m\ge n^{3+\eta-o(1)}\) from \(|6\mathcal V|\ge n^{6-o(1)}\): on one fixed colour, horizontal projection is automatically injective. Take \(\sigma<\eta/20\) and fixed \(r>1+3/\sigma\). Use the actual [fixed-window near-unit eighth estimate](original-all-sublog-rank-and-fixed-near-unit-width.md#2-sampling-the-original-high-set): for every fixed \(\epsilon>0\) there is a fixed \(v>0\) such that
\[
|\{\gamma:|\sum_X e(\gamma f(x))|\ge(1-v)n\}|\ \ll_{f,\epsilon} M^\epsilon n^{-3}.
\]
Choose \(\epsilon<\eta/20\), \(0<8u<v\), and \(j=\lceil C_u\log n\rceil\) with \(C_u\) sufficiently large.

Let \(\mathcal D=\mathcal D_{6r+j}\) be the entire actual vertical difference set, including zero, and \(K=|\mathcal D|\). Expand the nonnegative trigonometric polynomial
\[
J(\gamma)=\int_{\mathbb T^2}W_r(\theta)|F(\theta,\gamma)|^{2j}\,d\theta
          =\sum_{d\in\mathcal D}c_d e(\gamma d),\qquad c_d\ge0.
\]
The support assertion follows because equal horizontal words at lengths \(6r+j\) have the same \(6r\)-part score \(rs\) on both sides. No modular identities enter. From \(J\ge0\) we have \(c_d\le c_0\), so \(c_0\ge J(0)/K\), and the trivial bound \(J\le J(0)\) follows from \(c_d\ge0\). Hence
\[
|\{\gamma:J(\gamma)\ge J(0)/(2K)\}|\ \ge (2K)^{-1}.              \tag{3}
\]
The actual zero-box estimate of §2 gives \(J(0)\gg_f m^{2r}n^{2j}/(M^3(j+r))\). Assume \(K\le 2n^{\eta/3}\), aiming at a contradiction. The complement of \(\mathcal E\) still contributes negligibly relative to \(J(0)/(2K)\), with our fixed \(r\). This time no identity at \(j=1\) is needed: use \(\int W_r|F|^2\le n^2m^{2r-1}\). It follows that each phase in (3) has a point in the **same** angular band at modulus at least
\[
n\left(\frac{c_f m}{K n^2 M^3(j+r)}\right)^{1/(2j-2)}
\ \ge (1-u)n.
\]
Replacing it by a fixed centre of the band gives at least \((1-2u)n\), by the derivative bound from §2.

For any fixed centre, the weights \(w_x=e(\theta_1x+\theta_2x^2)\) are unit. If two phases \(\gamma,\gamma_0\) give weighted modulus at least \((1-2u)n\), each of \((w_x e(\gamma f(x)))_x\) and \((w_x e(\gamma_0 f(x)))_x\) has squared Euclidean distance at most \(4un\) from an appropriate unit constant vector. Their quotient has squared distance at most \(16un\) from a unit constant vector, hence its unweighted modulus is at least \((1-8u)n\). Fixing a \(\gamma_0\) at each nonempty centre shows its whole near-unit phase set translates into the unweighted near-unit set. There are \(O_k(M^3m^{-1}n^{4\sigma})\le n^{3-\eta+4\sigma+o(1)}\) centres, giving a union of measure at most \(n^{-\eta+4\sigma+2\epsilon+o(1)}\). This is \(o(K^{-1})\), contradicting (3). The passage from \(K>2n^{\eta/3}\) to the stated nonzero count discards only zero.

The argument genuinely uses \(j\asymp\log n\), not a fold fixed independently of \(n\). Also, it does not assert that a positive proportion of these values are divisible by a prescribed \(d^3\): translating the angular band over an independent \(d^3\)-grid would pay its number of translates. Thus it cannot yet contradict fixed-order short kernels in the critical low-fold model.

## 4. Exact near-full section and the next falsifiable test

For the fixed-fold route, take \(Q=kB\), \(k\ge6\), and periods \(P_i>4kM^i\), \(P_i=O_k(M^i)\). The image of \(Q\) in \(\Gamma=\mathbb Z/P_1\times\mathbb Z/P_2\) is injective and has relative density \(n^{-o(1)}\), if there is no order-\(k\) vertical word. Pick \(J=n^{o(1)}\) translates \(t_i+Q\) covering \(\Gamma\) (independent uniform shifts, union bound). Choose a genuine \(q(z)\in Q\) and a tag \(\iota(z)\) representing each \(z\), and set \(\Phi(z)=\phi(q(z))\). For every \(z,z'\), the true defect
\[
\Phi(z)+\Phi(z')-\Phi(z+z')
\]
is determined by the three tags and \(O_k(1)\) physical wrap possibilities in the two coordinates, provided order \(3k\) is forbidden. Indeed \(q(z)+q(z')-q(z+z')\) is determined by those tags and wraps; comparing two representations of the same true lower difference is an order-\(3k\) collision. Thus the defect palette is of size \(n^{o(1)}\). Likewise, for a true root chord \(d=(x-y,x^2-y^2)\), the true residual
\[
\Phi(z+\bar d)-\Phi(z)-(f(x)-f(y))
\]
belongs to a single common palette of size \(O_k(J^2)\) as \(z,x,y\) vary, by two tags and two bounded physical wrap coordinates. The order required for this comparison is \(2k+1\). Both palettes are actual bounded signed sums of original scores and thus have small fixed-fold growth in the near-sixth model. Arbitrary shifts were used only to select from true domains; no lift of the shifts is asserted.

A possible next fixed-fold test is to upgrade (2) to a fixed near-unit amplitude using the physical section and its common chord palette, or to find a band-separated bank of top phases for which (2) already fails at one fixed large \(j\). Dense Freiman domains alone do not give affine extension. For example, with \(q\to\infty\), \(q=n^{o(1)}\), on the subset \(\{a\in[1,R]:a\bmod q\in\{0,1\}\}\), the lift \(a\mapsto a\bmod q\) preserves every fixed-order genuine additive relation eventually but is not affine even on its primitive horizontal lattice. This elementary example is not an actual cubic-score model. Merely classifying such abstract dense Freiman maps is not a proof of the desired fixed-order vertical word.
