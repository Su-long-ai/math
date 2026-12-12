# Fourth-digit fifth-scale modular aliases at critical raw height

**Proved (positive modular endpoint, not excess).** For arbitrarily large inert primes \(p\equiv2\bmod3\), there is a set \(A\subset(p^2/2,p^2]\cap\mathbb Z\) with \(|A|\asymp p\) and no two roots congruent mod \(p\), whose original pure cubic sums obey
\[
 D_8(p^4)
 :=\#\{x_1^3+\cdots+x_4^3\equiv x_5^3+\cdots+x_8^3\bmod p^4:x_i\in A\}
 \gg p^5 .
\]
All these points occur in one actual rotated score arc of length \(p^3\), not a modular completion. The theorem does not assert a fixed-power modular excess, an asymptotic separation from ordinary integer equalities, or any bound on the ordinary integer moment of the supplied roots. The modular lower below holds even on eight mutually distinct physical roots. The separate exact finite checks demonstrate a large true-vs-modular discrepancy.

## 1. Elementary proof at the fourth digit

Let \(q=p^4\), \(W=p^3\). Draw a uniform unit \(a\bmod q\) and an independent uniform \(b\bmod q\). Put a physical root \(x\in(p^2/2,p^2]\) in a candidate book if \(a x^3+b\bmod q\) lies in the integer arc \([0,W)\). Every physical root hits with probability \(W/q=p^{-1}\).

Fix a nonzero raw residue \(r\bmod p\). It has \(\asymp p\) actual roots in the physical interval. For two distinct such roots \(x,y\) one has \(v_p(x^3-y^3)=v_p(x-y)=1\), since \(p\ne3\), \(x,y\) are units and \(|x-y|<p^2\). Hence on multiplying by the uniform unit \(a\), their actual modular difference is uniform on the valuation-one layer of size \(p^3-p^2\). If both outputs can hit the arc, their circular distance is \(<W\), which selects \(O(W/p)\) points in that layer. Given a qualifying difference, the common shift \(b\) has at most \(W\) choices. The joint hit probability is therefore \(O(p^{-2})\). The count of actual hits in the \(r\)-fibre has first moment bounded below by a positive constant and second moment bounded above by an absolute constant. Paley–Zygmund gives an absolute positive probability that this raw fibre is nonempty. Summing over the \(p-1\) raw residues supplies one same pair \((a,b)\) with \(\gg p\) occupied legal fibres. Choose one actual root from each. After the common rotation \(a\) and translation \(b\), their fourth modular sumset has at most \(4W\) residue values; Cauchy gives \(|A|^8/(4W)\gg p^5\). Rotation by a unit and translation cancel exactly in the balanced four-four equation.

The endpoint can be made **proper without any modular binary representation estimate**. Write \(F(\theta)=\sum_{x\in A}e(\theta x^3)\) on the dual cyclic group, with normalized Haar measure. If a prescribed pair of original slots is the same root, the corresponding count is at most \(|A|D_6\): opposite signs give exactly this, while same signs replace two factors by \(F(2\theta)\) or its conjugate and are bounded by \(\|F(2\theta)\|_\infty\int|F|^6\). Here \(D_6=\int|F|^6\le D_8^{3/4}\), since the measure has mass one. Thus the \(28\) possible repeated pairs cost at most \(28|A|D_8^{3/4}=o(D_8)\) because \(D_8\gg p^5\) and \(|A|\asymp p\). The same observation applies on the ordinary real torus, independently of a modular computation.

In fact a positive fraction of all tested angle-and-offset pairs have \(\gg p\) occupied fibres by boundedness by \(p\), so the existence can avoid any prespecified \(o(1)\) fraction of such pairs (for example the discretized neighborhoods of a power-small number of small-denominator slopes). The proof does not bound the ordinary integer eighth moment of the chosen set.

## 2. Exact finite same-root regressions

Source [C++](https://github.com/Su-long-ai/math/blob/5d0190f7470de25e6dcd892e68c204fb735db465/experiments/astra63_fourth_digit_physical_alias_test.cpp); [branch GitHub Actions run 48989328639, job 150679979104](https://github.com/Su-long-ai/math/actions/runs/48989328639/job/150679979104) passed. The code counts \(T_8,D_8(p^4),D_8(p^3)\) on the **same** actual retained roots. It never changes an integer equality into a congruence in the exact codeline. For proper output, it enumerates distinct four-root subsets and counts disjoint subset pairs in each exact/modular sum cell, restoring the \(2(4!)^2\) orders for each unordered pair. The phase search is exhaustive only at \(p=11,17\), and larger primes sample units; this search optimizes arc coverage/width, not all possible eighth moments.

At \(p=59\) the returned full-residue \(p^4\) sample sits in length \(140609=0.6846318p^3\). Its eight-distinct exact / \(p^4\) / \(p^3\) counts are \(9{,}431{,}424 /260{,}453{,}376 /436{,}704{,}768\). The separate \(p^3\) full-residue winner uses length \(6431=0.031313p^3\); without removing repeated slots its same-root count is \(276{,}353{,}767 /476{,}165{,}015 /12{,}564{,}700{,}667\). The pitch-\(p+1\) base dilation control (no zero filler) verifies \(T_8=D_8(p^4)\).

A separate test restricts **every** genuine root to the upper half of \([1,p^2]\), picks from 32 sampled unit multipliers and uses a \(p^3\)-length arc, allowing positive-fraction raw residue coverage rather than all residues. The actual eight-distinct results are:

| \(p\) | Size of \(A\) | \(T_8\) proper | \(D_8(p^4)\) proper | \(D_8(p^3)\) proper |
|---:|---:|---:|---:|---:|
| 53 | 34 | 1,152 | 2,234,880 | 4,810,752 |
| 101 | 59 | 4,608 | 40,697,856 | 86,564,736 |
| 149 | 85 | 19,584 | 300,161,664 | 585,976,320 |
| 197 | 108 | 19,584 | 849,988,224 | 1,856,727,936 |

For the last row \(a=440479608\), the left endpoint of the rotated arc is \(153150514\), and its length is \(7645373\). This is substantial modular mass from eight distinct **actual original integer roots**, not from repeated-slot records. It is compatible with a universal \(p^{5+o(1)}\) modular upper on raw light-fibre inputs and provides no fixed-power counterexample to such an upper.
