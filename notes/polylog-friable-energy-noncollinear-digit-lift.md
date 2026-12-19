# The strict same-difference count in genuine two-dimensional digits

19 December 2026 UTC. **Two-sided reduction to noncollinear
parallelograms, not an improved absolute energy exponent. S01 remains
open.** The radices below are auxiliary integers, not divisors assumed
to occur in a root or in a gap. All four digit points are the images of
the original smooth roots; neither digit is treated as a smooth number
or as independently sampled.

## 1. Statement

Freeze the actual prime palette and \(y\le C(\log V)^{3/2}\).
Take \(H\) in a fixed polynomial range in \(V\), so the uniform
subpower errors below can be written \(H^{o(1)}\).
Let \(A\) be any subset of the actual smooth stock in \([1,H]\).
Let \(\mathcal W\) be any prescribed set of ordered genuine words
\[
 (x,x-h,x-k,x-h-k)\in A^4,\qquad hk\ne0,
\]
with fixed nonnegative weights \(w\le H^{o(1)}\), and let \(C_w\)
be its total weight. Restrictions on physical \(h,k\), palette, or
cross-coprimality may be incorporated before the digit lift. In the
[strict cross-coprime receiver](polylog-friable-energy-cross-coprime-reduction.md)
the other gap \(h\) cannot vanish: if \(x=z\), then \(x'=z'\)
and \(\gcd(xx',zz')=1\) would force \(x=x'=1\).
The original literal diagonals are accounted for separately.

Choose fixed \(0<\theta<1/4\), \(0<\sigma<1/12\), and \(\epsilon>0\).
Set \(Q=\lfloor H^\theta\rfloor\). Choose an integer \(q\) uniformly
from \([Q,2Q]\), the radix \(b\) uniformly from \(\{q,2q\}\), and
an integer shift \(s\) uniformly modulo \(b\). Put
\[
 \Phi_{b,s}(n)=\bigl((n+s)\bmod b,\ \lfloor(n+s)/b\rfloor\bigr),
\]
using residues in \(\{0,\ldots,b-1\}\). The lift is injective at every
fixed \(b,s\), with inverse \((r,v)\mapsto r+bv-s\).
Write \(P_w(b,s)\) for the weight of the words in \(\mathcal W\)
whose images form a parallelogram, whose two actual digit edges
are noncollinear and have integer contents at most \(H^\epsilon\),
and whose physical \(|h|,|k|\) both exceed \(8Q\). Content means
the gcd of the two integer coordinates of the edge. Then
\[
 \mathbb E_{q,b,s}P_w(b,s)\ \le C_w
 \ \ll\ \mathbb E_{q,b,s}P_w(b,s)
     +H^{\,\max(2/3+\theta/3,\;2/3+\sigma)+o(1)} .           \tag{1}
\]
The same physical \(h,k\) are read by \(r+bv\) on the corresponding
digit differences. No condition on the auxiliary radix is added to
their arithmetic. For example \(\theta=1/5,\ \sigma=1/24\) gives
an additive \(H^{11/15+o(1)}\) error. In particular a uniform bound
for the genuine planar receiver strictly below exponent \(3/4\)
would give the corresponding saving in the original strict count.

## 2. Exact carry agreement, with no endpoint error

Let \(\|t\|\) denote distance to the nearest integer. At fixed \(b\),
the two differences of second coordinates on the physical \(h\)-edges
differ only when the residue of \(x+s\) changes membership in one
cyclic interval of length \(h\bmod b\) after translation by \(k\).
On the discrete circle the symmetric difference has cardinality
\(2\min(\operatorname{dist}(h,b\mathbb Z),
\operatorname{dist}(k,b\mathbb Z))\). In fact, after replacing either
an interval by its complement or a shift by its negative, the two
relevant lengths are at most \(b/2\), where the overlap subtracts
exactly the smaller length on each side. The half-open residue
convention handles both endpoints and signed \(h,k\). Agreement
of the second coordinates also gives agreement of the first, because
the true integer difference is the same. Hence the exact lift
probability at radix \(b\) is
\[
                  1-2\min(\|h/b\|,\|k/b\|).                 \tag{2}
\]
If both distances at \(2q\) exceed \(1/3\), both doubled distances
at \(q\) are at most \(1/3\). Otherwise the \(2q\) probability
is at least \(1/3\) itself. For every word and every \(q\), the
probability averaged over the two radices and their actual shifts
is therefore at least \(1/6\). The assertion concerns agreement
of carries, not an assumption that each separate carry is zero.

## 3. Paid sectors and averaging with the original weights

If one physical gap, say \(h\), has \(0<|h|\le8Q\), first fix
\(x,x-h\), using the genuine
[translated short-interval cap](polylog-friable-energy-primitive-envelope.md#1-two-basic-controls-proved).
Their number is at most \(H^{1/3+o(1)}Q^{1/3}\).
The other representation of the same gap has at most
\(|A|\le H^{1/3+o(1)}\) choices. The \(k\)-version follows by
interchanging the roles of the gaps only for this positive count.
The combined weight is at most \(H^{2/3+\theta/3+o(1)}\).
If using the [uniform nonzero gap bound](polylog-friable-energy-smooth-gap-pairs.md#4-uniform-nonzero-difference-and-positive-sum-counts)
\(r_H(a)\ll H^{1/3-\epsilon_0+o(1)}\), this exponent improves
to \(2/3-\epsilon_0+\theta/3\); that variant extends the upper
endpoint of the allowable fixed \(\theta\) to
\(\min(1,1/4+3\epsilon_0)\), with strict margin and using the
frozen uniformity at the actual \(H\).

For the remaining words let \(M=\max(|h|,|k|)\) and
\(g=\gcd(|h|,|k|)\). The sector \(g/M>H^{-\sigma}\) costs
\(H^{2/3+\sigma+o(1)}\): fix the actual \(x,x-h\), recover \(g\)
as a divisor of nonzero \(h\), and choose the signed integer
\(k/g\) of magnitude at most \(H^\sigma\). The two remaining
roots are forced and checked in the original stock.

On a surviving lift let \(v_h,v_k\) be the two signed quotient
increments. The digit edges are
\((h-bv_h,v_h)\) and \((k-bv_k,v_k)\); hence their determinant
is \(h v_k-k v_h\). If they are collinear then
\((v_h,v_k)=t(h/g,k/g)\) for an integer \(t\).
The largest gap has magnitude \(M>8Q\), while \(b\le4Q\);
the corresponding increment is nonzero with the same sign and
differs from its actual gap divided by \(b\) by less than \(1\).
Thus \(t\ge1\) and \(|g/b-t|\le g/M\).
For the integer remainder \(r=g-tb\) one has \(|r|\le4gQ/M\)
and **\(g-r=tb\ne0\)**. Each possible \(b\) is a divisor of
one of these nonzero integers. Their total number is
\(H^{o(1)}(1+gQ/M)\), uniformly in the shift, including all
allowed remainders. A radix has at most two preimages in the
choice of \(q\) and branch. After averaging, the collinear
loss on a fixed word is at most \(H^{o(1)}(1/Q+g/M)\).

Likewise, for either long edge \(a\in\{h,k\}\) with quotient
increment \(v_a\), the digit edge content is \(\gcd(a,v_a)\); let
\(d\mid\gcd(a,v_a)\).
Then \(|a-bv_a|<b\), and \(v_a\ne0\). With
\(r'=(a-bv_a)/d\), the radix is a divisor of
the true nonzero \(|a/d-r'|=b|v_a/d|\); all shifts use the
same integer menu \(|r'|\le4Q/d\). This costs at most
\(H^{o(1)}(1/d+1/Q)\) in average radix probability. For a
content above \(H^\epsilon\) sum only over the actual divisors
\(d>H^\epsilon\) of the fixed nonzero gap \(a\).
Both edges together have exceptional probability
\(H^{o(1)}(H^{-\epsilon}+Q^{-1})\); no independence of the
edge events or of shifts is needed.

After removing the absolute sectors above,
\(g/M\le H^{-\sigma}\). The collinear and large-content
exceptions are therefore \(o(1)\) **per remaining original
word**. They also have relative weight \(o(C_w)\) with the
same nonnegative weights. Subtract them from the \(1/6\)
lower bound in (2), not from a separate comparison norm.
This proves the upper bound in (1); the reverse follows
from the exact inverse of the digit map and positivity.

## 4. A short area-menu corollary

Fix \(b,s\) and select the longest true edge as the first one
(with a fixed tie rule and either orientation counted at most once).
For each first pair \(x,x-h\), preassign at most \(H^\iota\)
integer areas before choosing \(k\); the menu is allowed to
depend on \(b,s,x,h\) but not on \(k\).
On the retained lift \(|k|\le|h|\) and
\(v_h\) is already determined. The exact area
\(D=h v_k-k v_h\) determines \(k\) in at most one class
modulo \(|h|/\gcd(h,v_h)\), if compatible at all.
This gives \(O(1+\gcd(h,v_h))\) progression indices.
The genuine smooth AP cap on \(x-k\), valid also for
nonunit residues, gives \(H^{\epsilon/3+o(1)}\) candidates;
\(x-h-k\) is forced. Summing over the actual first pair gives
\(H^{2/3+\iota+\epsilon/3+o(1)}\) weight, strictly payable
for \(\iota+\epsilon/3<1/12\). This also bounds the average,
with no extra radix or shift menu. A forbidden dependence on
the hidden \(k\) cannot be made free by this argument.

As a finite arithmetic illustration, \(H=8192,\ y=27\),
\((4416,4225,4356,4165)\), \(b=8,\ s=4\) give the four digit
points \((4,552),(5,528),(0,545),(1,521)\). The true gaps
are \(191,60\); both digit edges have content one and their
determinant is \(-103\). The shores separated along gap \(60\)
are cross-coprime. This only illustrates the lift.

The new ingredient over the [two-bank CRT receiver](polylog-friable-energy-double-bank-crt.md)
is the unconditional constant retention of the original positive
words in actual Euclidean digits, followed by average exclusion
of rank one and large content. The CRT receiver instead uses
specific smooth divisors and exact cofactor frequencies.
The [local high-digit cancellation](polylog-friable-energy-local-smooth-high-digits.md)
concerns a signed prime-square window, not this positive lift.
Neither (1) nor the area corollary bounds the remaining general
noncollinear count or forces the areas into a small menu.
