# Fixed-base entropy rigidity from true integer carries

**Proved necessary model, not a progression representation or the scalar eighth moment.**
An integer set of polynomial height and subpower doubling has, in every fixed
prime base, almost all of its conditional digit entropy on a union of a
sublinear number of intervals of digit positions. Each position is almost
uniform or almost deterministic under the relevant real prefix conditioning,
and the type is the *same* for almost all prefixes at each reliable position.
The statement has a coarse top-down version too. Its two orientations are not
declared independent. In the critical cubic model, score inactivity also
constrains the true raw-root digits.

## 1. A carry-safe chain-rule inequality

Let \(Y,Z\) be independent nonnegative integer random variables of finite
support; negative integers can be translated separately. Fix a prime \(p\),
write \(Y_j,Z_j\) for their actual base-\(p\) digits, and let \(P_j,Q_j\) be
the probability laws conditional on the actual lower prefixes
\(Y\bmod p^j,Z\bmod p^j\), respectively. In formulas involving two digit laws
they are taken from independent input prefixes. Use natural-log entropy and
write
\[
   d_p(P,Q)=H(P*Q)-\tfrac12(H(P)+H(Q))
\]
for convolution in the **one-digit group** \(\mathbb F_p\). Then the true
integer output obeys
\[
 H(Y+Z)-\tfrac12(H(Y)+H(Z))\ \ge\ \sum_j\mathbb E d_p(P_j,Q_j).       \tag{1}
\]
Indeed the output lower prefix is determined by the two input lower prefixes.
Conditioning on the latter can only decrease the entropy of the next output
digit, and the incoming carry is then constant. It translates the one-digit
convolution exactly. Sum the chain rule, including a padded upper digit if
there is overflow. No no-carry assumption has been made.

At a fixed \(p\), \(d_p\ge0\), with equality only if both laws are point
masses or both are uniform. To see this, \(H(P*Q)\ge\max(H(P),H(Q))\)
by conditioning on a summand. In equality both entropies coincide and the
output is independent of either summand separately. If, for example, \(Q\)
gives positive mass to two distinct points, the two corresponding translates
of \(P\) are identical. Their nonzero shift generates \(\mathbb F_p\), so
\(P\) is uniform and the equal entropy forces \(Q\) uniform. The remaining
case has both point-supported. This characterization is only asserted for
prime base, not for an entire composite block.

Given a fixed small \(\eta>0\), let the two types denote proximity in total
variation \(\eta\) to the uniform law, or to *some* point mass, respectively.
By compactness, all pairs not both in one common type pay a fixed entropy
gap \(c_{p,\eta}>0\). Say a position is reliable if its expected cost
against an independent copy is at most \(c_{p,\eta}\eta^2\), shrinking
neighborhoods slightly if needed to use closed sets. If the two type
probabilities are \(a,b\), reliability gives \(a^2+b^2\ge1-\eta^2\), hence
\(\max(a,b)\ge1-\eta^2\). Thus the point/uniform choice is globally fixed at
that position outside an exceptional prefix probability \(\eta^2\).
The point phase can still depend arbitrarily on the actual prefix.

## 2. One scalar dilation prices every reliable transition

Suppose \(Y\) is uniform on a set of height \(n^{O(1)}\) and doubling
\(|Y+Y|\le K|Y|\), using the same symbol for the set. For an independent copy
\(Y'\), Plünnecke or Ruzsa bounds give
\[
 H(Y+Y')-H(Y),\ H(Y+pY')-H(Y)\ll_p\log(2K).
\]
For dilation this follows already from \(Y+pY\subset (p+1)Y\), with \(p\)
fixed. By (1) there are \(O_{p,\eta}(\log(2K))\) unreliable positions.
Apply (1) also to \(Y,pY'\). At each position \(j\ge1\) its independent
prefix laws are precisely those of \(Y_j\) and \(Y_{j-1}'\). A transition
between reliable positions of opposite types therefore costs
\((1-\eta^2)^2c_{p,\eta}\). Their total number is
\(O_{p,\eta}(\log(2K))\). Arbitrarily marking unreliable positions active
nevertheless leaves \(O_{p,\eta}(\log(2K))\) intervals of active positions.

In particular for \(K=n^{o(1)}\) one can take \(\eta\downarrow0\) sufficiently
slowly, with \(o(\log n)\) unreliable positions and active intervals. On this
choice the active positions number
\[
                        (\log |Y|)/\log p+o(\log n),                       \tag{2}
\]
using continuity of entropy for fixed \(p\) and the true output entropy of
the inactive digits \(o(\log n)\). More exactly, the sum of the individual
conditional entropies on the fixed inactive positions \(I\) is
\(o(\log n)\). Hence
\[
                 H((Y_j)_{j\in I}\mid(Y_j)_{j\notin I})=o(\log n).
\]
For uniform \(Y\) this implies that keeping one true representative per
active digit word loses only a subpower fraction, by Jensen on the
conditional fibre size. This is an almost injective digital projection, not
a linear map from the active digits back to \(Y\).

The same conclusion propagates to \(Z\) without assuming \(Z\) has small
doubling: directly from the conditional version of (1), without the
symmetric subtraction,
\[
 \sum_{j\in I}H(Z_j\mid Z\bmod p^j)
 \le H(Y+Z)-H(Y)+\sum_{j\in I}H(Y_j\mid Y\bmod p^j).                         \tag{3}
\]
In fact each full position gain
\(\mathbb E H(P_j*Q_j)-H(Y_j\mid Y\bmod p^j)\) is nonnegative, and it
dominates the corresponding difference of individual digit entropies.

## 3. Coarse top-down conditioning has only an overhead per block

For completeness fix a block size \(h\), put \(B=p^h\), and read the true
base-\(B\) blocks from the top, but the prime-base digits *within* each
block from the bottom. Write \(Y^{(j)},Z^{(j)}\) for the respective strict
upper prefixes outside a given block. The output strict upper prefix is
\(Y^{(j)}+Z^{(j)}+C_{j+1}\), with \(C_{j+1}\in\{0,1\}\). Its current block
is the sum of the two block values modulo \(B\), translated by the lower
incoming carry \(C_j\in\{0,1\}\). Thus
\[
 H((Y+Z)_j\mid(Y+Z)^{(j)})
 \ge H((Y_j+Z_j)\bmod B\mid Y^{(j)},Z^{(j)})-2\log2 .                     \tag{4}
\]
Indeed condition additionally on the two input upper prefixes and both
carry bits, then remove the latter at an entropy cost at most \(2\log2\).
Conditional on the two upper prefixes the two input block laws are
independent. Expanding their \(B\)-addition by (1) **inside the block**
uses only the one-digit prime-base entropy gaps. Do not replace a whole
\(\mathbb Z/p^h\mathbb Z\) block by a prime-field law.

Take \(Z=Y'\). Compared to (1) the total budget is now
\(O(\log K+1+\log n/h)\). Let \(h\to\infty\) slowly (it can still be
\(o(\log n)\)); after choosing \(\eta\) to tend slowly enough to zero,
all but \(o(\log n)\) fine positions are reliable in this orientation
too. The global active count and negligible inactive conditional
entropy hold with the corresponding ordered conditioning. Nothing
here identifies the reliable positions in the two orientations or
adds the entropies of two correlated projections.

The reverse-block model also has few active intervals in the original
fine digit order. To check this with one fixed dilation, use \(Y+pY'\)
rather than a dilation by the whole block. Write \(\alpha,\beta\) for
the two pre-shift input block values, let \(A=\lfloor\alpha/p\rfloor\),
\(B_0=\beta\bmod p^{h-1}\), and discard just the lowest digit of the
output block. Its remaining word equals
\((A+B_0+C)\bmod p^{h-1}\) with \(C\in\{0,1\}\): the bottom input digit,
the digit from the previous block of \(Y'\), and the ordinary incoming
carry supply at most \(2p-1\) altogether. The output upper prefix
is determined by the two original upper prefixes, the top digit of
\(\beta\), and the outgoing carry. Condition on those two extra
quantities and \(C\), costing at most \(\log p+2\log 2\). Further
condition on the bottom digit of \(\alpha\); the remaining input laws
are independent. Applying the one-digit chain inequality within
\(A+B_0\bmod p^{h-1}\) pairs original digit \(r\) with \(r-1\),
\(1\le r<h\), given precisely their respective high-outside/low-inside
prefixes. The baseline entropies of the two input blocks drop by at
most another \(\log p\) per block, since just one digit is omitted
from each. Thus the total cost at opposite-type reliable transitions
away from block boundaries is \(O_p(\log K+1+\log n/h)\).
The number of boundaries themselves is \(O(\log n/h)\) and
\(h\to\infty\) slowly. This proves the active interval count for the
reverse-block orientation without assuming conditional independence
between the high and low parts of one input.

## 4. Application and exact remaining gate

In the real critical low-fold model take \(S=f(X)\), \(Y=2S\), and
\(Z\) uniform on \(S\) or on a large retained subset. After harmless score
translations the sets are nonnegative. \(|Y|=n^{2+o(1)}\) by the true
fourth-moment divisor bound, and \(H(Y+Z)-H(Y)=o(\log n)\) by the real
threefold score count. Thus (3) applies to the actual cubic scores.

To compare raw roots with scores, fix one class \(x\equiv r\bmod p^b\)
on which \(v=v_p(f'(r))<b\). Then for any two roots in this true class,
\[
              v_p(f(x)-f(y))=v+v_p(x-y)\quad(x\ne y),
\]
by factoring \(x-y\) in the actual Taylor identity. As a result the
conditional raw digit entropy at position \(j\ge b\) equals its true
score analogue at position \(j+v\) in the retained class (the lower
prefix partitions coincide, and the digit fibre partition is the same).
In using this fact it is necessary to condition on a regular class,
not to assume that \(f\) is injective on every \(p\)-adic branch.
For near-sixth raw fibres, removing classes with very large derivative
valuation and retaining one of \(n^{o(1)}\) regular branches is
permitted by the actual all-grid raw collision bound and the elementary
quadratic congruence bound for \(f'\).

This puts every true low-fold counterexample into an actual digital
type model, with only a sublinear number of low-to-high active
intervals. The hard step is to turn the *prefix-dependent point
labels* at an inactive block into a controlled real lift, or to show
that the actual cubic Taylor law forces a digit entropy in a
genuinely inactive block. Neither follows by calling the active
projection a progression. The asymptotic note has no finite-data
claim about such a lift.
