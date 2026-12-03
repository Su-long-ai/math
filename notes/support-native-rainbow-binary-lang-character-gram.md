# Odd elliptic characters on actual binary score rows have a complete square-root Gram bound

**Proved.** At one fixed \(q\equiv7\bmod12\) and one nonzero pure-cubic binary score \(C\), use the exact [binary CM encoding](support-native-rainbow-binary-fixed-cm-palette.md) for real source pairs and target residues. For two distinct mutually private source pairs, the complete target Gram for a real odd-order elliptic character kernel is \(O(\sqrt q)\) off diagonal. Arbitrary target subsets inherit the complete operator bound; actual fixed-\(t\) records cost only their true binary-to-record multiplicity. Simultaneous \(k\)-source complete correlations obey \(O(k4^k\sqrt q)\). This does not assume a generic signed upper for the old four-prime trace.

## 1. Joint physical CM geometry at one score

Let \(q>3\) be a prime \(\equiv7\bmod12\), and fix \(C\in\mathbf F_q^\times\). Take \(k\) source pairs \((x_i,u_i)\) with \(x_i^3+u_i^3=C\), all roots nonzero, and all \(2k\) cubes distinct. Actual global signed root/score privacy at \(q\) is stronger than the latter condition. Let \(F_C\) be the smooth projective curve completing \(a^3+b^3=C\). For each source, write
\[
 K_i=(x_i-a)(x_i-b)(u_i-a)(u_i-b).
\]
As in the predecessor, \(K_i\) has eight simple zeros and two double zeros at its two ordered source pairs; all three infinity valuations are \(-4\). Here the zero sets are **disjoint for different \(i\)**: overlaps with the same coordinate would require identical source cube values, and opposite-coordinate overlaps would imply, for example, \(x_i^3+x_j^3=C=x_i^3+u_i^3\), also impossible. Both facts use only the fixed real \(C\) score and actual signed score privacy of the distinct source pairs.

Fix any twist word \(\epsilon_i\in\{\pm1\}\), and take the smooth projective normalized cover \(X\) over \(F_C\)
\[
 \alpha_i^4=K_i/\epsilon_i\quad(1\le i\le k).
\]
The simple zeros exclusive to each \(K_i\) show independence in the geometric fourth-power quotient, so the degree is \(4^k\) and \(X\) is geometrically connected. At each simple zero the total tame ramification contribution is \(4^k(1-1/4)\); at each double zero it is \(4^k(1-1/2)\). Poles are unramified over the algebraic closure. Thus
\[
 2g(X)-2=7k4^k.
\]
The actual normalized point gives a map \(\phi_i:X\to{\cal E}_{\epsilon_i}\), defined over \(\mathbf F_q\) with a fixed choice of \(A_0^2=-3\). On the single-source cover this map has degree at most four by the \(Y/L^2\) target-sum quadratic and recovery of \(\alpha_i=L/l\). Swapping target roots \(a,b\) fixes \(L,Y,K_i,\alpha_i\), so the degree on that cover is even (it factors through the nontrivial target swap). It is therefore \(2\) or \(4\); on \(X\) its degree remains a power of two. All extensions here are separable in characteristic \(>3\). In particular, there is no need for a lower bound on the odd character order.

The involution \(\iota_i:\alpha_i\mapsto-\alpha_i\) acts over \(\mathbf F_q\), sends \(\phi_i\) to \(-\phi_i\), and fixes every \(\phi_j\) for \(j\ne i\). It also leaves the original physical target residues in place.

## 2. A geometric nontriviality certificate for the actual mixed characters

For each \(i\) choose a group character \(\chi_i\) of \({\cal E}_{\epsilon_i}(\mathbf F_q)\) of odd order, with at least one \(\chi_i\) nontrivial. The Lang isogeny \(1-\operatorname{Frob}_q\) is a connected finite étale cover of the elliptic curve with deck group its rational points. Write \({\cal L}_{\chi_i}\) for its corresponding rank-one character sheaf, with sign convention giving trace \(\chi_i(P)\). Its geometric monodromy has exactly the order of \(\chi_i\); inversion replaces it by the inverse sheaf.

Suppose the tensor product \(\bigotimes_i\phi_i^*{\cal L}_{\chi_i}\) were geometrically trivial. Comparing it with its \(\iota_i\) pullback would make \(\phi_i^*{\cal L}_{\chi_i^2}\) geometrically trivial. For a nonprincipal odd character this means the map \(\phi_i\) factors over the algebraic closure through the corresponding cyclic étale Lang subcover of odd degree \(>1\). That degree would divide \(\deg \phi_i\), a power of two, contradiction. Hence the tensor is geometrically nontrivial. It is everywhere unramified on \(X\), so the Weil character-sum bound gives
\[
 \left|\sum_{U\in X(\mathbf F_q)}\prod_i\chi_i(\phi_i(U))\right|
 \le 7k4^k\sqrt q.
\]
For the standard Lang/Weil input see [Farashahi–Fouque–Shparlinski–Tibouchi–Voloch, §4, Lemma 1 and the Lang examples](https://www.normalesup.org/~tibouchi/papers/welldistributed.pdf). The product-geometric nontriviality here is proved by the individual sign involutions, not imported from their hash-encoding examples. [Shparlinski–Voloch, *Generators of elliptic curves over finite fields*, Theorem 1](https://www.math.canterbury.ac.nz/~f.voloch/Pdfs/EC-Generators.pdf) is a related complete sum on a different cover; its base and cover are not substituted for the present physical score curve.

For each source, choose an odd-order nonprincipal character on *each* of the two curves. Define on a live target
\[
 c_i(a,b)=\operatorname{Re}\chi_{i,\epsilon_i(a,b)}(P_i(a,b)),
 \qquad \epsilon_i(a,b)=\big(K_i/q\big).
\]
The real part is independent of the sign choice of \(\alpha_i\), and odd order makes it unchanged by the fixed 2-torsion translation when the edge is reversed. Split the complete ordered target set by its profile of twist signs. Over each live target on its correct twist there are exactly \(2^k\) rational lifts, and none on other twists. Expand the real parts into the two conjugate characters, apply the above bound to every term, then divide the lifted sum by \(2^k\). Summing over the \(2^k\) possible twists cancels that latter factor in the absolute bound. The result is \(O(k4^k\sqrt q)\) for the complete product \(\sum_{a^3+b^3=C}\prod_i c_i(a,b)\). The argument also permits some of the functions to be principal as long as not all are, provided the retained twist arrays are treated separately as above. Removing the nonlive points involved in \(L_i=0,K_i=0\), zero slots, repeated or signed-nonprivate cube scores costs only \(O(k4^k)\) lifted points: each affected coordinate or score equation has bounded degree on \(F_C\), and none is identical for \(C\ne0\).

## 3. Complete Gram and exact weighted scope

Let \(B\) have rows indexed by \(s\) unordered source pairs from the actual global \(q\)-mask at this score, and columns the complete target residue pairs, with entry \(c_i(a,b)\), zero off its live domain. Distinct actual source pairs at one \(q\)-score cannot share a root: the remaining score would be the same, fixing the other mate by global score injectivity. Thus the two-source private Gram bound applies. A source containing a zero root can be dropped (at most one per score in the mask), or kept as a single additional row with norm \(O(\sqrt q)\). The diagonal has size \(O(q)\) and the off-diagonal is \(O(\sqrt q)\), hence
\[
 \|B\|^2\ll q+s\sqrt q .
\]
The same holds for any column subset, by column restriction before taking the Gram. This is not a claim that the incomplete raw Gram of every arbitrary target subset has small entries. In particular the \(q^{3/4}\) uniform bound (since \(s=O(q)\)) is only a complete majorant.

For a fixed real \((p,q,t,J\bmod q)\) vertex block, a native upper (or lower) two-root representative lifts into a real record in at most \(D=n^{o(1)}\) ways by the opposite exact score. This uses the real \(q\)-mask's globally injective raw residues and the true score divisor bound. Duplicating both rows and columns therefore costs at most \(D\) in norm. Nonnegative original row and column weights are left on the same records: for entries multiplied by \(\sqrt{b_i b_j}\) the bound is at most
\[
 D\,\sqrt{\max_i b_i\ \max_j b_j}\,(q+s\sqrt q)^{1/2}
\]
up to a constant and a bounded orientation factor. This works on complete blocks of old vertices and for masks which factor into row/column restrictions.

The literal small-\(R\) phase can be kept in such a block at explicit cost. Partition the columns by the actual four target root residues modulo \(R\), where \(R\) is coprime to \(q\). On each class the factor \(e_R(\xi H_{ij})\chi_R(Q_{ij})\), and its small-\(R\) live-domain condition, depend only on the actual source and that fixed residue tag. They are a diagonal contraction on the left, not a new pairwise arbitrary mask within the class. Cauchy–Schwarz across these column classes costs the square root of their number. Since the exact scalar \(t\) fixes the fourth cubic residue in at most three ways once the other three are given at each prime of the actual squarefree \(R\), this cost is at most \(3^{\omega(R)/2}R^{3/2}\) (or \(R^2\) without using \(t\)). This is a real deterministic-vector upper for this specified *group-character* operator, not an insertion of the character into the previous signed lower.

**Limits.** An arbitrary old \(q\)-pair-specific mask cannot be dropped by operator monotonicity; it needs its own absolute cost or an algebraic treatment. The bound acts at one common old \(q\), not directly on the four distinct colors of the rainbow. For sparse \(q\)-cells with dimension below \(\sqrt q\) it need not improve their trivial norm. In particular the previous small-\(R\) signed lower does not supply this new odd elliptic \(q\)-character as an extra lower phase. Those are the precise missing input(s) for a weighted main-proof splice.

## 4. Regression

[The standalone script](../experiments/check_support_rainbow_binary_lang_gram.js) tests \(q=151,487,823\) and \(C=1,2,3\), at actual group-character orders \(19,61,103\). It computes the group operation, both twists and both rational sign-lifts; checks the disjoint zero supports for up to eight real residue pairs; and computes \(1{,}673\) complete mixed two-source sums and nine four-source sums. The largest observed absolute two-source sum divided by \(\sqrt q\) is below \(2.50\). This is a finite arithmetic check, not the source of the uniform estimate.
