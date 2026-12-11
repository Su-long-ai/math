# Two real evaluations and one quadratic extension: actual factorization types of the quartic difference

**Unrestricted upper still open.** Suppose the genuine original moment satisfies \(T\ge n^{5+\delta}\), and take \(1/3<\delta\le1+o(1)\) in the polynomial-height regime \(L=M^{o(1)}=n^{o(1)}\). At any fixed scale
\[
             1-\delta<\alpha<(1+\delta)/2,\qquad 0<\alpha<1,\qquad p\asymp P=n^\alpha,
\]
with fixed power margins, almost every prime of the dyad has the following behavior. For a true octet write
\[
 P_+(Z)=\prod_{i\in+}(Z-x_i),\quad P_-(Z)=\prod_{i\in-}(Z-x_i),\quad D=P_+-P_-.
\]
1. At least \((1/2-o(1))T\) actual original words are proper, have \(\deg(D\bmod p)=3\), and factor modulo \(p\) as one linear times one **irreducible quadratic**. On this stock the true integer discriminant is a nonzero quadratic **nonresidue** modulo the same prime. In particular words with square integer discriminant (including zero) cannot carry more than \((1/2+o(1))T\).
2. At least \((1/6-o(1))T\) are proper, have a genuinely cubic \(D\bmod p\), and have **at least two distinct rational roots**. The cubic splits entirely over \(\mathbb F_p\), possibly with a repeated factor. The two populations at that prime are disjoint. One cannot count the latter as an all-positive nonzero-discriminant class without excluding integer singular cubics. For almost every ordered pair of distinct evaluation sites one obtains \((1-o(1))T/(p-1)^2\) or more proper genuine cubic words hitting both sites; for almost every irreducible quadratic \(g\) one gets \((1-o(1))T/(p^2-1)\) or more words divisible by **that** \(g\).
   
These are statements about the whole original word, without near-full amplitude, rational main-term heuristics, or a hypothesis that its discriminant Galois group is generic. The half-density bound does **not** give a strict negative signed mean past the random half threshold. There is no upper here on the whole original moment.

## The actual repeated-residue self (including non-diagonal words)

For almost all \(p\), the number of true ordered raw pairs with \(x\equiv y\bmod p\) is at most \(L(n+n^2/P)\), by averaging divisors of the nonzero integer differences. At these sublinear scales write \(K=Ln^2/P\). The condition \(D\equiv0\) as a polynomial over \(\mathbb F_p\) is exactly a matching of the four raw residues of the plus shore with those of the minus shore, by unique factorization. It is **not** a true integer diagonal. For each of the boundedly many possible matchings, partition by the number \(j\) of nonzero exact differences of cubic scores along the matched pairs. A zero score difference has at most \(3n\) true pairs. For \(j\ge2\), choose those equal-score pairs, choose \(j-1\) of the other genuinely congruent pairs (each at most \(K\)), and read the last pair from its specified nonzero *integer* score difference by cubic binary division (\(\le L\) choices). A single nonzero difference is impossible by conservation. Thus for the original exact eighth equation
\[
 Z_p:=\#\{D\equiv0\bmod p\}\le L(K^3+nK^2+n^2K+n^4).
\]
In particular \(p^2Z_p\le L(n^6/P+n^5+Pn^4+P^2n^4)=o(T)\) throughout the stated range. This is why neither the ordinary \(n^4\) diagonal nor an unweighted common-modulus tally suffices. Extending this estimate to smaller excesses without discarding the normalization is one concrete remaining discriminator.

## Positive multiplicative projections on the same original equality

For an irreducible monic quadratic \(g\), reduce \(Z\) to \(\tau\) in \(\mathbb F_{p^2}=\mathbb F_p[Z]/g\). Every \(\tau-x\) for a true raw root is a unit, so character orthogonality gives
\[
 (p^2-1)\#\{g\mid D,\ \text{original scalar equation}\}
 =
 \sum_{\chi\in\widehat{\mathbb F_{p^2}^{\,*}}}\int
   \Big|\sum_{x\in A}\chi(\tau-x)e(\theta f(x))\Big|^8\,d\theta
 \ \ge T .
\]
There are \((p^2-p)/2\) such \(g\). A **nonzero** polynomial of degree at most three has at most one of them as a divisor. Consequently the entire sum over \(g\) charges each nonself word at most once. The polynomial self just priced contributes \(o(T)\) even after summing over the quadratics. The leading coefficient of \(D\) is \(-\Delta_1\). The exact \(\Delta_1=0\) cuts cost \(Ln^5\) by the genuine planar slice; nonzero \(\Delta_1\) divisible by \(p\) occurs on \(o(T)\) words for almost all \(p\), again by prime divisors. A repeated root or a proper zero subsum on a nonself word costs at most its ordinary count, likewise \(o(T)\); see [the true proper-error bounds](original-common-bank-exact-singleton-native-extremizer.md). Subtracting these terms gives conclusion 1, including the almost-every-\(g\) version by Markov on the normalized errors. A linear factor times an irreducible quadratic is squarefree at these odd primes; the sign of Frobenius on its three roots is negative, equivalently its discriminant is a nonsquare.

For ordered distinct \(s,t\in\mathbb F_p\), delete the roots in the two indicated residue classes only when applying the lower bound. Their cardinality is \(O(\sqrt K)=L n/\sqrt P\) per site. Standard ratio extremality \(T_C\le(|C|/n)^5T\) and the ordinary eighth-norm triangle inequality give \(T(A\setminus\{x:x\bmod p\in\{s,t\}\})\ge(1-o(1))T\) uniformly in those sites. (For the extension-field assertion and the polynomial self estimate no deletion is needed.) Apply the independent multiplicative characters of the two copies of \(\mathbb F_p^\times\) to the two units \(s-x,t-x\). The principal pair gives the last moment, and orthogonality enforces **both** evaluations of the same \(D\) to vanish. Restore all original roots only for an upper or in the conclusion. Each nonzero polynomial has at most six ordered distinct such pairs, so the corresponding proper and leading-coefficient errors summed over all sites are \(o(T)\), and the self again costs \(O(p^2 Z_p)=o(T)\). Summing the principal lower over the \(p(p-1)\) site pairs and dividing by six proves conclusion 2. Merely repeating one evaluation twice would not give it.

The ratio-extremal assumption for the two real sites may alternatively be dispensed with if the discarded incidence is small in eighth norm, or by deleting it only on average over the sites: each original true word loses at most \(O(p)\) of the \(p(p-1)\) site pairs. Thus the half and one-sixth **aggregate** conclusions in fact hold for arbitrary \(A\) with the stated excess and the existing ordinary improper bound. This is not a generic Chebotarev law: neither the irreducible cubic class nor exact asymptotic fractions are inferred.