# Genuine integer obstruction to bounded-rank inverse from logarithmic convolution supports

This is an **abstract integer set**, not a set of cubic scores. It disproves deriving a bounded-rank ambient progression from the following tests jointly: critical polynomial height, the binary divisor analogue, ordinary AP and rank-two GAP sparsity, real fixed-ratio Fourier peaks, and small supports of every fixed signed fold (indeed of many logarithmic folds). It is stronger than a fixed rank-three digit model for that particular logical issue.

Fix a large integer \(K\ge20\). Let \(k\to\infty\), choose odd primes \(q\asymp k^K\), and put \(n=q^k\), \(r=2k\), \(D=q^3\). Choose any \(\mathbb F_q\)-basis of \(L=\mathbb F_{q^k}\) and identify each field element with its \(k\) digit representatives in \([0,q-1]\). Let \(\Gamma\subset[0,q-1]^r\cap\mathbb Z^r\) be the integer-digit lift of the field graph \((x,x^2)\), \(x\in L\). Encode by the base map
\[
              \Psi(\mathbf a)=\sum_{j=0}^{r-1}D^j a_j,\qquad B=\Psi(\Gamma).
\]
Then \(|B|=n\) and the diameter is less than \(D^r=n^6\). Translation to positive integers does not change any of the conclusions below.

## 1. Thin true differences, small signed folds, and large actual Fourier peaks

Any integer digit relation \(\sum D^j v_j=0\) with all \(|v_j|<D\) has every \(v_j=0\), by reducing successively modulo \(D\). Thus an equal nonzero binary difference in \(B\) yields an equal nonzero vector difference in \(\Gamma\), hence an equal difference in the finite field graph. Two graph points give \((d,h)=(x-y,x^2-y^2)\). For a nonzero difference one has \(d\ne0\), and \(x+y=h/d\) determines the ordered pair because \(q\) is odd. This gives the full integer Sidon difference property, not just bounded energy.

For any choice of \(m\) signs, there are at most \((2m q)^r\) true resulting signed sums, since the raw digit vectors are bounded in a coordinate box of side \(O(mq)\). Consequently all fixed \(m\) have support \(n^{2+o(1)}\), and \(m\le C\log n\) has support at most \(n^{2+2/K+o(1)}\) for every fixed \(C\), regardless of coefficients or peak selection.

For any fixed \(0<\lambda<1\), fix \(\eta>0\) sufficiently small depending only on \(\lambda\). Let the first \(r\) base-\(D\) digits of \(\alpha\in[0,1]\) range in
\(\{0,\ldots,\lfloor \eta D/(4rq)\rfloor\}\), and leave the tail free. Since \(D\gg rq\), every \(\|D^j\alpha\|\le \eta/(rq)\) for \(0\le j<r\). Every \(\Psi(\mathbf a)\alpha\) is then within \(\eta\) of an integer by the digit bound. Thus the whole resulting set is in the true level
\[
 |\{\alpha:|\sum_{b\in B}e(b\alpha)|\ge \lambda n\}|
              \gg_\lambda (c_\lambda/(rq))^r
              =n^{-2-2/K+o(1)}.
\]
This is an actual Fourier level of this actual integer \(B\), not inferred from a model count.

## 2. No bounded-rank ambient GAP of small volume for any near-full-power subset

Every affine hyperplane of the digit space \(\mathbb F_q^r\) meets \(\Gamma\bmod q\) in at most \(2q^{k-1}\) points. On the graph the hyperplane equation is a polynomial \(L_1(x)+L_2(x^2)-c\) of degree at most two in the \(k\) base-field coordinates. It is not identically zero: if \(L_2\ne0\), the quadratic part is nonzero by polarization \(L_2((x+y)^2-x^2-y^2)=2L_2(xy)\), and \(y=1\) suffices; if \(L_2=0\), the remaining linear functional is nonzero. The elementary polynomial grid bound gives the assertion.

Thus for every fixed \(\kappa>0\), any subset \(B'\subset B\) with \(|B'|\ge\kappa n\) has \(r\) digit difference vectors \(\mathbf v_1,\ldots,\mathbf v_r\) independent over \(\mathbb F_q\), hence independent over \(\mathbb Q\). Take \(T=\lfloor D/(8rq)\rfloor\) and all scalar combinations
\[
                     \sum_{j=1}^r m_j\Psi(\mathbf v_j),
                     \qquad 0\le m_j\le T .
\]
Every two distinct combinations have a nonzero digit difference by independence, with each coordinate of absolute size less than \(D\). No carry gives distinct integers. They all sit in the \(rT\)-fold sum of \(B'-B'\), because that set contains zero. Hence for \(m=rT\ll q^2=(\log n)^{O_K(1)}\),
\[
                    |m(B'-B')|\ge(T+1)^r
                         = n^{4-2/K+o(1)}.                    \tag{1}
\]
A fixed-rank, not necessarily proper, GAP \(Q\) of supplied volume \(V\) has \(|m(Q-Q)|\le(2m+1)^{\operatorname{rank}Q}V\). Thus no fixed-rank GAP of volume \(V\le n^{4-2/K-\xi}\), for any fixed \(\xi>0\), contains \(\kappa n\) of these \(B\) for large \(k\). In particular a bounded-rank cover of volume \(n^{3-\delta+o(1)}\) is impossible despite §1.

The same conclusion excludes the smaller cores supplied by Borenstein–Croot. If \(|B'|\ge n^{1-\varepsilon}\) for fixed \(0<\varepsilon<1\), the affine dimension \(d\) of its true digits over \(\mathbb F_q\) satisfies
\[
                   q^d\ge |B'|(|B'|-1)+1
\]
by the exact finite-field Sidon property. Thus \(d\ge2(1-\varepsilon)k-O(1)\). Use any \(d\) independent true differences in the same no-carry construction, keeping the original \(T=\lfloor D/(8rq)\rfloor\). The output now lies in the same \(m=rT\) fold (pad by zero) with
\[
          |m(B'-B')|\ge(T+1)^d
                     \ge n^{(4-2/K)(1-\varepsilon)-o(1)} .
\]
Hence for every fixed rank and \(\xi>0\), no supplied GAP of volume at most \(n^{(4-2/K)(1-\varepsilon)-\xi}\) can contain such a subset for large \(k\). For example any sufficiently small fixed \(\varepsilon\) still excludes all volumes \(n^{3-\delta+o(1)}\). This matches the near-full-power core size in Borenstein–Croot rather than relying on a fixed positive fraction.


## 3. Quantitative ordinary AP and rank-two GAP occupancy

A digit affine subspace of real/rational affine dimension \(d\) reduces modulo \(q\) to affine span of dimension at most \(d\), since rank is detected by integer minors. The finite field graph has the true Sidon property, so any such subspace contains at most \(1+q^{d/2}\) graph points, by comparing their ordered distinct differences in its difference subspace. When \(d=1\) the stronger at-most-two assertion follows directly: an affine line either has constant first field coordinate, giving at most one, or substitutes into the nonzero quadratic \((x_0+t a)^2\) with \(a\ne0\), giving at most two parameter values.

Here is the relevant pigeonhole argument on actual hit indices. For an AP with \(H\) supplied terms, if \(d+1\) actual digit differences from one fixed hit were independent over \(\mathbb Q\), their AP index differences would have sizes \(\le H\). Pigeonhole the index sums with each coefficient in \([0,L_0-1]\); there are \(L_0^{d+1}\) choices and \(O((d+1)L_0H)\) index sums. Taking \(L_0\ll H^{1/d}\) with sufficiently large absolute multiplier makes two sums equal. Their difference gives a nontrivial scalar integer relation of coefficient sizes \(<L_0\). It is an exact digit relation provided \((d+1)L_0q<D\), contradicting independence. Since \(d\le r\ll q^{1/K}\), this condition holds whenever \(d\ge3\) and
\[
                         H\le q^{15d/8},
\]
with ample margin. For \(d=1,2\) it holds at \(H\le c_dq^{2d}\) for small absolute \(c_d>0\).

Thus in any AP of length \(H\) the bound \(O(1+H^{1/3})\) follows as follows. It is immediate for \(H\lesssim q^2\); block an AP into \(cq^2\)-term pieces up to \(H\le q^3\). Dimension two gives \(O(q)\) hits in a \(cq^4\)-term block and the same divide-into-blocks argument from \(cq^4\) to \(q^{9/2}\) remains \(O(H^{1/3})\). Dimension three then gives \(O(q^{3/2})\) from \(q^{9/2}\) through \(q^{45/8}\); up to \(q^6\) use the same bound in blocks of length \(\lfloor q^{45/8}\rfloor\) (the second term \(H q^{-33/8}\) is \(O(H^{1/3})\) for \(H\le q^6\)). For \(4\le d<2k\), the direct dimension-\(d\) intervals
\([q^{3d/2},q^{15d/8}]\) cover the rest up to \(n^3\), except possible one-term rounding boundaries, because \((15/8)d\ge(3/2)(d+1)\) for \(d\ge4\). Above \(n^3\) the trivial \(n\) bound suffices. All constants are uniform in this family.

For a supplied rank-\(s\) GAP, \(s\le2\), of volume \(V\), represent each hit by any one admissible index tuple in its defining rectangle, regardless of properness. The same pigeonhole with \(d+1\) independent putative digit differences and \(L_0=\lfloor q^{15/8}\rfloor\) works if
\[
                  L_0^{d+1}>(C(d+1)L_0)^sV
\]
because there are at most the right number of possible product-index sums. No carry still holds. At \(V\le n^{2+\eta}\) for fixed small \(\eta>0\), take
\(d=\lceil(8/15)(2+\eta)k\rceil+3\). The inequality holds for large \(k\); the extra powers of \(q\) absorb \((d+1)^s\). The finite-field Sidon bound gives
\[
                  |B\cap Q|\le n^{8/15+4\eta/15+o(1)}.
\]
This genuinely enforces rank-two sparsity at the earlier polynomial volumes, not merely the absence of a fixed positive fraction.

## 4. Implication for the true cubic problem

The multi-fold transfer is valid for complex coefficients of modulus at most one. The signed \(m\)-record base law has mass one, and the corresponding complex coefficient is pointwise dominated by its atom mass. If every retained atom has mass at most \(L=\lambda^{2m}|E|/8\), its total squared norm is at most \(L\); removing base mass less than \(\lambda^m/2\) would leave Fourier modulus at least \(\lambda^m/2\) on \(E\), a contradiction. This argument does not manufacture bounded rank even if it is used through \(m\asymp\log n\). The abstract \(B\) above has still smaller support and actual peaks, satisfies the older univariate, rank-two and binary tests, and nevertheless has no suitable bounded-rank cover.

This is consistent with [Tao, Theorem 1.12, *Inverse theorems for sets and measures of polynomial growth*](https://arxiv.org/pdf/1507.01276): its hypothesis compares the growth of the \(m\)-step effective size to a **bounded power of \(m\)** times the original effective size. The current high-band input only compares it with a polynomial in the original root parameter \(n\), while its useful walk length for fixed \(\lambda\) is logarithmic in \(n\). No bounded-rank conclusion should be inserted between these scales.

None of this is a counterexample for actual \(P(A)\), or for the genuine large-prime and unit restrictions on four-root records. A successful argument needs to exploit stronger cubic structure at a definite stage, e.g. exact constraints on the predicted cofactor or ordinary coordinate, not replace it by raw small support and a bounded-rank theorem.
