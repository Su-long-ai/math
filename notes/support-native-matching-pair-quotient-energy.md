# Actual matching-pair quotient energy that remains after the growing score co-bin

This is a positive, exactly cubic restatement of the co-bin supplier in the [primitive conductor proof](https://github.com/Su-long-ai/math/blob/07b64065cd7dc51cf88cb816ed7941da3040f869/notes/support-growing-native-primitive-calibration.md) (take the pure angular \(R=1\) version). Its purpose is to identify a local cubic **upper** that would genuinely close the whole original score co-bin, not merely an upper for unrestricted scores on a finite field or a newly chosen prime. It follows the [true common-frequency obstruction](support-native-highpass-common-frequency.md). The needed upper for unrestricted actual matching-pair classes is not proved here, so the scalar eighth moment remains OPEN.

## 1. The actual conductor and residue class give a physical partial matching

Write \(f(x)=x^3+\kappa x\) on the positive score-injective tail, \(|A|=n\), \(M\le n^C\), \(L=M^{o(1)}\). Let \(T=E_8(f(A))\ge n^{5+\delta}\), take \(0<\gamma<\delta\), and keep the actual growing \(D=n^{1+\gamma+o(1)}\) products in that supplier. Use its unweighted actual head/tail vertex masks, allowed by the high-pass support lemma; the same two dictionaries \(X_D,Y_D\) are used on both original directions and the head and tail masks are disjoint. At each genuinely kept \(D\), scores from the eligible original roots are injective modulo \(D\). The nonzero fixed \(t\) labels of the old positive stock still satisfy \(D\mid t\). Early and late physical masks are not swapped.

For every residue \(s\bmod D\) let
\[
 {\cal M}_{D,s}=\{(x,y)\in X_D\times Y_D:f(x)+f(y)\equiv s\bmod D\}.
\]
A fixed actual \(x\) allows at most one \(y\), by the injective score dictionary, and vice versa. Thus \({\cal M}_{D,s}\) is an actual partial matching, not a size-\(n^2\) field rectangle. Write \(m_{D,s}=\#\mathcal M_{D,s}\le n\), and record its multiset of exact integer score quotients
\[
            {\cal W}_{D,s}=\{(f(x)+f(y)-s_0)/D:(x,y)\in{\cal M}_{D,s}\},
\]
where \(s_0\) is the chosen integer representative. Nonzero positive binary sum scores have multiplicity at most \(L\) by their genuine divisor \(x+y\) and the quadratic cofactor. In particular this is not an arbitrary multiset of integer carries. No quotient or affine-symbol equivalence is treated as equality of two exact physical roots.

Write \(E=(x,y;u,v)\) on the original \(t=f(x)-f(y)-f(u)+f(v)\). Its **plus** matching-pair candidate is \((x,v)\) and its **minus** matching-pair candidate is \((u,y)\), both typed in \(X_D\times Y_D\). These recuts use the same unary dictionaries, exactly. The selected primitive score co-bin compares \(S_E=f(u)+f(y)\) and \(S_F\), while each row already has \(D\mid t\). Hence the four true pair scores \(a,b,c,d\) of \(E,F\) are all in the **same** class \(s\), in their natural order of plus/minus pairs, with \(a-b=c-d=t\ne0\). Conversely any four assigned matching pairs in this class with equal oriented nonzero score difference gives exact rows of that level in these two unary dictionaries. Cross-edge rational holes and exact-private root restrictions from the signed supplier are additional deletions, not imposed by the equivalence; for its positive lower their in-bin price is already accounted. Thus the genuine \(S\)-paired rectangle stock contributes to the off-diagonal additive energy of \(\mathcal W_{D,s}\), and all candidate physical counts are literal.

Let \(E_{4,\mathrm{priv}}(\mathcal W_{D,s})\) count the ordered relation \(a-b=c-d\ne0\), with the four underlying matching edges distinct. Since this is a matching in disjoint dictionaries, distinct edges are exactly pairwise disjoint physical roots. All possible exact underlying labels are retained if two distinct edges have the same score. Even if one enlarges an unclipped absolute energy by allowing repeated matching edges, those configurations cost \(O(L^2m_{D,s}^2)\): a repeat leaves at most two independently chosen edges and one prescribed score for the remaining edge. The repeated cross terms whose relation becomes \(0=0\) already have at most two distinct edges, or a remaining exact equal-score pair, so the same count applies. No prime residue repetition is used to pay a genuine root repetition.

If a version uses additional early chord coefficients \(\le1\) rather than unary masks, the exact identity with the unconstrained matching polynomial need not hold as a weighted factorization (the recut changes the paired coefficients). The selected weighted rectangle stock is still bounded above by this same unweighted literal matching energy, which is all the inequality below would need.

## 2. Same weighted scale and a new necessary fixed-class energy ratio

The original positive \(S\)-co-bin lemma gives
\[
       \sum_{D,s} D\,E_{4,\mathrm{priv}}(\mathcal W_{D,s})
                    \ \ge\ T n^{-o(1)}.                       \tag{1}
\]
Indeed on each selected real \((D,t)\) group its live \(S\)-bin pair mass is at least \(B_{D,t}^2/(2D)\) (narrow support can only help), since \(B_{D,t}\gg LD\) at that group's true width. Its \(LB_{D,t}\) literal holes/repeats were paid against that rare scale, and its \(B^2\) external normalization is the same one as used in the original positive projectors. Reattach the explicit \(D\) and sum. The resulting absolute rectangles are a substock of the displayed physical matching energy, with no new weighting of a different prime bank. In particular (1) is a square-bin *positive* count and does not use any extra signed cancellation statement.

A different elementary count controls the original second moment across these same dictionaries:
\[
 \sum_{D,s}m_{D,s}^2
       \ \ll\ n^{4+o(1)}+\#\{D\}\,L n^2
       \ \ll\ n^{4+o(1)} .                                    \tag{2}
\]
For the first term expose both actual physical pairs (at most \(n^4\) choices). A nonzero true difference of their exact binary sums is polynomial-height, so it has at most \(2^{O_C(\sqrt{\log n})}\) eligible \(D\)-names. For the equal exact score use the positive nonzero binary sum divisor bound and the actual number of growing products. We may and do take \(\gamma<1\), so this term is smaller. Multiple appearances of a pair due to differing masks are bounded by considering the same full four actual roots and their genuine \(D\) divisor names; no atypical progression or fresh-prime independence is assumed.

It follows from (1)–(2) that a hypothesized fixed-power excess forces **one actual** \(D>n\) and an actual residue \(s\) whose globally isolated physical matching satisfies
\[
 E_{4,\mathrm{priv}}(\mathcal W_{D,s})
          \ \ge\ n^{\delta-\gamma-o(1)}m_{D,s}^2.              \tag{3}
\]
The modulus can grow as in the original whole positive supplier. This is a superquadratic energy of exact scores *within a single true matching*, not just a superlinear unprojected four-root roster or many pairs supporting one of the finitely many named residues. Choosing one actual edge per exact score changes (3) by only \(L^4\), if a genuine set rather than multiset is useful.

Conversely, an upper \(E_{4,\mathrm{priv}}(\mathcal W_{D,s})\ll Lm_{D,s}^2\) for **all these actual cubic matching classes** would disprove the original fixed-power excess. Indeed (2) times \(D_{\max}\) gives \(n^{5+\gamma+o(1)}\) for the left of (1), with \(\gamma<\delta\). Even any fixed exponent loss smaller than \(\delta-\gamma\) on these classes would suffice for that particular excess. This is not merely conditional fibre decoding: the matching-class second moment actually attaches each nonzero exact score difference to its real divisor names. What is not supplied is the quadratic energy upper itself. Elementary matching pairing, e.g. fixing one target matching edge and reading the other score by exact divisors, only yields \(Lm_{D,s}^3\) in this formulation. Replacing the \(D\)-weighted stock by an unweighted \(Ln^5\) cut loses precisely the essential modulus factor.

In pure cubes there is an additional exact lifting identity on this same rectangle. With \(L_a=x_a+y_a\), \(Q_a=x_a^2-x_ay_a+y_a^2\), and similarly on the other three true pairs, \(a=L_aQ_a\), and
\[
        ad-bc=-(a-b)(a-c)=-t(a-c) .
\]
Since both axes are actual multiples of \(D\) in the common score class, \(D^2\mid ad-bc\). In a unit class, the true ordinary-sum cross ratio \(L_aL_d/(L_bL_c)\) is therefore the inverse of the true cofactor ratio \(Q_aQ_d/(Q_bQ_c)\) **modulo \(D^2\)**, not merely modulo \(D\). In the nonpure case replace \(Q_a\) by \(Q_a+\kappa\). This is an exact higher-digit relation but does not fix either ratio as a rational number: a lower bound \(D>n\) is not a rational reconstruction modulus for a generic ratio of two products of height \(M^2\).

A supply of a short menu of actual arithmetic or geometric carriers for every high-energy matching could address (3). The equivalence above provides no such carrier: it merely exhibits a superquadratic-energy **integer** quotient set on a physically isolated matching. In particular congruence curves selected independently at each factor of \(D\) are not automatically bounded-degree rational curves of the actual pairs over \(\mathbb Q\).

[Exact fixture](../experiments/check_support_native_matching_pair_quotient_energy.js) independently verifies that ordinary integer matching recuts and additive quotient energy describe the same \(D\)-weighted atom, and checks the true \(D^2\) ratio/determinant identity. Those finite fixtures do not supply superquadratic energy at growing height.
