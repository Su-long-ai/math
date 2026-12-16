# Genuine erased-prime singleton rows and a sharper sector LP

2026-12-16 UTC. No full smooth-energy theorem is claimed.
This refines the [primitive score sector](polylog-friable-energy-primitive-score.md)
and gives real finite witnesses on both sides of the transport height.

## 1. One low row, one high row: a direct proper-box charge

Use all smooth primes for the repeat tilt \(G^a\).
An original, proper primitive word in one fixed nonzero-score
orientation has \(G=G_1G_2\), score \(s=G k\), and normalized
scores \(u=G_2 k, v=G_1 k\).
Write \(S\) for its true unit-score smooth factor. Work in
dyads \(G_i\asymp D_i\), \(S\asymp T^\sigma\), \(r_i=\log_T D_i\),
\(\rho=r_1+r_2\), with \(S\mid k_B\) and \(\rho+\sigma\le1+o(1)\).
Let the \(u\)-book have at most three actual normalized
primitive pairs, and the \(v\)-book have \(R\asymp T^\tau\)
pairs (at least four). Use \(K\ge1\) with
\(F'(H)\le K H^\beta\) for the *unit-score-tilted*
proper primitive extremal envelope. All heights here are
at most \(T\).

Fix the actual \(G_2\) and the actual \(v\). Then \(G_1\mid v\)
has divisor-many choices, and each true \(u\)-row offers at
most three lower pairs. The upper row, on the other hand,
gives \(\gg R^2\) proper primitive words on its **same**
score \(v\), with genuine unit tilt \(v_B^\gamma\).
Since \(v_B\ge (G_1)_B S=G_1 S\), this pays the source
at cost \(O(R^{-1}D_1^{a-\gamma})\) per fixed \(G_2\).
Sum genuine smooth \(G_2\)'s to get
\[
  K T^{\beta+o(1)} R^{-1}
       D_1^{a-\gamma}D_2^{a+1/3-\beta}.                         \tag{A}
\]
No Cauchy square root of the high-row norm is taken here.

Independently, fixing \(G_1\) and its two primitive divided
roots fixes \(u\), and \(G_2\mid u\) divisor-many; the high
book has \(O(R)\) options. This gives
\[
  T^{2/3+o(1)} R D_1^{-1/3}G^a S^\gamma .                       \tag{B}
\]
For the third bound, fix \(G_2\) and use Cauchy in \((G_1,k)\)
with \(v_B^\gamma\) on the genuine rich outputs.
For each upper \(v\), \(G_1\mid v\) gives divisor multiplicity.
The reverse weight \(S^{2\gamma}/v_B^\gamma\le
S^\gamma D_1^{-\gamma}\) holds on actual source.
There are at most \(T^{o(1)}(T/G)S^{-2/3}\) available
\(k\)'s in this dyad: list a genuine smooth divisor \(S\) of
\(k\) and use the interval length divided by that divisor.
Thus
\[
  T^{o(1)}K^{1/2} D_2^{1/3}(T/D_2)^{\beta/2}
      D_1^{1/6-\gamma/2} (T/G)^{1/2} S^{\gamma/2-1/3}G^a .    \tag{C}
\]
The divisor \(S\) is used in an actual positive elementary
count, not as a random residue gate.

With \((\beta,a,\gamma)=(.748,.34,.31)\), the respective
relative exponents after \(K T^\beta\) are bounded by
\[
 \begin{split}
 A&=.03r_1-.074\overline6r_2-\tau,\\
 B&=-.081\overline3+.006\overline6r_1+.34r_2+\tau+.31\sigma,\\
 C&=.126-.148\overline3 r_1-.200\overline6 r_2
                          -.178\overline3\sigma .
 \end{split}
\]
If all fail to save, \(A\ge0\) implies
\(r_2\le(45/157)\rho\). \(A+B\ge0\) requires
\(.036\overline6r_1+.265\overline3r_2+.31\sigma\ge .081\overline3\).
Under \(C\ge0\) and that ratio cap, its left side is at
most \(0.2191-0.1815\rho\), which is strictly below the
required value at \(\rho\ge .78\).
The rational calculation checks the strict margin,
so a fixed power loss in the dyads is harmless.

Both low rows use the direct \((G_1,G_2,k)\) menu, worth
\(T^{1+(a-2/3)\rho+(\gamma-2/3)\sigma+o(1)}\), below
\(T^\beta\) for \(\rho\ge.78\). Both high rows have the
earlier proper Schur saving. Hence **all** normalized
row degrees are now paid for \(G\ge T^{.78}\) on this
same \(F'\) potential. This is not an estimate on
\(G<T^{.78}\) with all degrees.

For **repeat-only input** \(G^a\), the output norm can still
use \(F'\). Drop \(\gamma\sigma\) in (B) and take the
unrestricted \(k\) count in (C). The same exact LP then
gives \(0.0789<0.081\overline3\) for the largest possible
left side of the \(A+B\) inequality, at *all* polynomial
primary scales. It does not compare the envelope \(K\)
to the repeat-only input, so the two potentials have
not been merged into a recursion.

If the actual quotient \(k=s/G\) is smooth, both low rows
have total tilted count at most
\(T^{1/3+\max(a,\gamma)+o(1)}\) at all primary scales,
by listing genuine \((G_1,G_2,k)\).
One-low/high uses \(U^{(\gamma+1/3)/2}\) instead of the
unrestricted \(U^{(1+\gamma)/2}\) in (C), and saves at
all scales too. More generally if the actual rough
part of \(k\) has height \(\le T^{.06}\), its factor
cost is at most \(T^{.02}\) in this low/high Cauchy
estimate, and at most \(T^{.04}\) for two low rows.
This gives a strict margin for both. Thus a remaining
one-low stock of the **native unit-tilted input** has a
genuine polynomial unit part and a genuine large rough
part; the estimates do not replace either with an
independent random label.

## 2. The exact erased owner remains possible

In the full original-cutoff dyad at \(T=154\),
the ordered primitive word \((99,154,128,125)\) has score
253, primary internal gcd product 11 and both secondary
products 1. All factors lie below the actual
\((\log 154)^{3/2}\). The prime 11 occurs once in both
primary low-book roots, and is absent in the other two.
The normalized book \((9,14)\) loses 11 completely;
scores 23 and 253 have respective 11-adic exponents 0
and 1. Its cross-transport books are \((1125,1792)\)
and \((125,154)\) on their actual signed differences.
Marks \((125,14)\) force both books singleton even
in the positive integer inventory at each true cap.
The higher transported height is used here, not silently
declared to be \(154\).

A second literal-cutoff word at \(T=1375\),
\((1274,1326,1225,1375)\), has primary gcd product
650 and erased repeated prime 13. Here the erased cross
book \((55,51)\) is itself the shorter book; the other
is \((1375,1326)\).
The selected mark product \(11\cdot51=561<T\).
The other positive signed-difference candidates in the
higher book are \((814,765),(253,204)\), and their
first coordinates contain respectively 37 and 23,
both above the actual cutoff. Hence *both* selected
profiles are singleton in the complete real smooth
inventory, not just in a selected synthetic substock.
These are finite falsifiers of a universal 'another
book exists' rule, and do not constitute a power-scale
lower bound.

## 3. An exact two-neighbor star, with its scope

At a common true primitive score base \(u>0\), suppose
there are two actual primitive upper books \(Y_p,Y_q\)
with scores \(pu,qu\) for distinct bank primes \(p,q\nmid u\).
Then \(qY_p,pY_q\) have precisely coprime internal scales
\(q,p\) and identical score \(pqu\). They are genuinely
proper: if an actual root were shared it would be
divisible by \(pq\); the score would force the partner
of each scaled book to be divisible by \(pq\), contrary
to the primitive books' exact pair gcds.
The image recovers \(p,q,u,Y_p,Y_q\) exactly.

When both original edges from a fixed lower book carry
actual, compatible selected foreign marks \(d_1,d_2\),
those divisors persist in the same crossed slots of the
output. A selected unit-score factor \(s_0\) of the
other orientation, with the same true unit guards on
both edges, also persists: the new cross score is a
signed \(q\sigma_p-p\sigma_q\), divisible by \(s_0\).
Positive divisor expansions can sum those same selected
labels without inventing an unobserved mark.
The dual incoming star at one upper score uses
\(pX_p,qX_q\) at the **same** physical score, whenever
both lower books actually exist. Any native unit mark
lost to one of the new scales must be treated separately.

There is a relative bound on genuinely two-neighbor stars with
one polynomial scale, on the **native** all-prime \(G^a S^\gamma\)
potential at \(\gamma=a\). For the general outgoing scores
\(gA,pgB,qgB\) take \((A,B)=1\), \(p,q\nmid gB\),
\(p\nmid A\), comparable bank primes, and require the
two actual upper books to have compatible height-to-score
shapes. The old primary is \(pAB\), the new one \(pq\).
Each prime of \(B\) was on unequal valuation sides in the
old word, but is now a true unit score prime of equal depth
in both upper books. The new strict unit factor satisfies
\(S_{\rm out}\ge B S_{\rm src}\), and
\(H_{\rm out}/H_{\rm src}\ll P/A\), so the homogeneous
old/new weight ratio is at most
\[
 O\!\left(B^{a-\gamma}(P/A)^{\beta-a}\right).
\]
The output decodes \(p,q,gB\); choose the old \(g\) among
divisors of this actual base score and \(A\) among genuine
smooth values. If the old lower book is low (at most three
actual pairs), there are at most three choices for it.
At \(\gamma=a\), summing the ratios over \(A\ge T^\epsilon\)
costs at most \(T^{-\epsilon(\beta-a-1/3)+o(1)}\), since
\(P\) is polylogarithmic and \(\beta-a>1/3\) at our parameters.
The height stays below the original extremizing height
in this polynomial-\(A\) sector.

For the dual incoming star hold the actual upper book at
score \(Bv_0\), let its two actual lower neighbor scores be
\(A v_0/p,A v_0/q\), and take \(p,q\) both of valuation one
in \(v_0\) and prime to \(AB\).
The new two books \(pX_p,qX_q\) have common score \(A v_0\).
The source scales were \(pB,A\); the output loses the
old native unit-score label \(q\), but acquires \(A\) in
the unit score, so \(S_{\rm out}\ge A S_{\rm src}/q\).
The correct old/new ratio is
\(O(A^{a-\gamma}B^{-(\beta-a)}q^{\gamma-a})\).
At \(\gamma=a\) this likewise gives a fixed margin on
\(B\ge T^\epsilon\), after listing divisor-many \(A\)
of the decoded score and genuinely smooth \(B\)'s.
The old upper book must be low for the claimed inverse count.

These bounds require two **actual** compatible neighbors;
neither assigns a second witness to a degree-one row.
An estimate using both a dominant foreign tilt and the new
\(pq\) tilt must retain both in a single admissible envelope.
In particular a bare repeat-only star drops the factor
\(B^\gamma\); the original \(B^a\) cost cannot be forgotten.
No global spectral gain is claimed in the unhandled stock.

[Exact development regression](https://github.com/Su-long-ai/math/actions/runs/49732981623/job/153203261002)
checks both literal-cutoff singleton witnesses,
a real compatible-label two-neighbor star,
and the sector inequalities with rational arithmetic.
