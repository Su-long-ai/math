# Fixed-\(j\) audit of Lai–Wu v2 and a longer-height horizontal saving

This is a self-contained check of the fixed-\(j\) extension **suggested conditionally** in [Lai–Wu arXiv:2611.32210v2 Remark 5.4](https://arxiv.org/html/2611.32210v2#S5.Remark4), combined with their published planar construction from Proposition 2.3. It strengthens the actual **two-read** upper, not the unrestricted scalar root problem. For comparison [the positive scalar control](support-lai-wu-scalar-graph-transfer-obstruction.md) explains why omitting the actual shared horizontal coordinate would invalidate the mechanism.

## 1. The common-neighbour estimate really extends to every fixed \(j\)

Use the exact rescaled two-coordinate graph \(G'\) from Proposition 2.3, modulus \(q\), ambient length \(M\), \(K=M^{\kappa+o(1)}\), \(H=M^{\beta+o(1)}\), outdegree \(D\), and the genuine label-polynomial pruning with degree threshold \(C_*H\). Fix \(j\) distinct terminal vertices, for a fixed integer \(j\ge2\). If they have a common source, their first coordinates are all distinct by Proposition 2.3(ii). Relative to terminal 1, write their first/second coordinate differences \(d_i,e_i\), \(d_1=e_1=0\). For each true common source put \(t=(y_1-x)_1\), \(z=(y_1-x)_2\), and its true midpoint reads \(w_i\). The source equations are exactly (5.1) of the paper:
\[
 w_i^2=R_i(t,z)=\frac{12(z+e_i)-3q^2(t+d_i)^3}{t+d_i}.
\]
If any true common-neighbour set is empty no inference is needed.

In \(\mathbb Q(t,z)\) these \(j\) square classes are independent: \(R_i\) has its own simple pole along \(t=-d_i\) and every other \(R_{i'}\) is regular there. Over \(\mathbb Q(t,w_1)\), use the paper's two families of coordinate monomials: \(t^u w_1^v\) of weight \(\kappa u+v\), and \(R_i^k w_1^v\) of weight \(2k+v\), \(i\ge2,\ k\ge1\); multiply each by the \(2^{j-1}\) possible square-root parity products in \(w_2,\ldots,w_j\). The two base families are linearly independent over constants: in a linear relation isolate the largest pole order at each \(t=-d_i\), now in the field \(\mathbb Q(w_1)\) and using \(z=(tw_1^2+3q^2t^3)/12\). The leading pole coefficient is a nonzero polynomial in \(w_1\) times the corresponding polynomial combination of its powers, forcing that combination to be zero. After all poles are removed, independence of ordinary \(t,w_1\) monomials finishes. Square-root parity separates the families over the base field. Taking base weight up through \(H\), the number of columns and sum of their weights are
\[
       S_0=\alpha_jH^2/2+O_j(H),\qquad
       W=\alpha_jH^3/3+O_j(H^2),\qquad
       \alpha_j=2^{j-1}\big(\kappa^{-1}+(j-1)/2\big),
\]
by the same two-variable triangular lattice count. Constants may depend on \(\kappa,\beta,j\), all fixed.

For a good prime \(\ell\nmid 6q\prod_{i<i'}(d_i-d_{i'})\), all but \(O_j(1)\) values of \(t\bmod\ell\) give distinct simple affine roots \(z_i(t)=-e_i+q^2(t+d_i)^3/4\) and unit denominators. The \(z\)-sum for the \(j\) simultaneous square conditions expands into \(2^j\) quadratic-character products. For each nonempty subset the product of distinct affine factors is squarefree, so its Weil bound uses genus at most \((j-1)/2\). Thus there are \(\ell^2+O_j(\ell^{3/2})\) valid residue states in the \((t,w_1,\ldots,w_j)\) coordinates, since \(z\) is determined there. At each valid state with all \(w_i\) units, the square-root solutions are analytic over \(\mathbb Z_\ell\) as functions of \(t,w_1\), by the same unit-derivative expansions. This is genuinely **two** local variables, even though \(j\) increased.

For an \(r\times r\) nonzero minor \(\Delta\), use \(r=\lfloor(1-\eta_0)S_0\rfloor\) with \(\eta_0>0\) fixed small. Within a residue state of multiplicity \(\rho\) the least sum of degrees of \(\rho\) distinct two-variable monomials is \((2\sqrt2/3)\rho^{3/2}+O(\rho)\). The ordinary expansion and Laplace argument of Lemma 5.2 therefore gives
\[
 v_\ell(\Delta)\ge
   \frac{2\sqrt2}{3}\frac{r^{3/2}}{\ell}
   -O_j\!\left(\frac{r^{1/2}b_\ell}{\ell}+\frac{r^{3/2}}{\ell^{3/2}}+r\right),
\]
where \(b_\ell\) counts the rows where some denominator, \(w_i\), or a fixed discriminant difference is nonunit. The product of these bad factors per row is a nonzero integer of height \(M^{O_j(1)}\). Its prime divisors' \(\sum\log\ell/\ell\) is \(O_j(\log\log M)\) (split at \(\log M\)). Thus summing the displayed lower through \(M^{\beta-\eta}\) incurs \(o(r^{3/2}\log M)\) in the three errors: the last uses \(M^{\beta-\eta}=o(H)\). Archimedean expansion gives \(\log|\Delta|\le(W+o(H^3))\log M\). Normalizing by \((2\sqrt2/3)r^{3/2}\log M\) compares
\[
              \beta-\eta-o(1)\quad\text{to}\quad
              \alpha_j^{-1/2}(1-\eta_0)^{-3/2}+o(1).
\]
If \(\beta>\alpha_j^{-1/2}\), choose small fixed \(\eta,\eta_0\) so this is impossible. Pigeonhole on the rank-deficient integer matrix yields a nonzero linear dependence of coefficients \(M^{O_j(H)}\) (entries height \(M^{O_j(H)}\), fixed positive nullity fraction). Norm over the \(2^j\) sign automorphisms and clear \(t+d_i\) denominators. Basis independence proves nonvanishing; the degree is \(O_j(H)\) and coefficient norm \(M^{O_j(H)}\), since \(j\) is fixed. This gives the real old integer polynomial vanishing on all common source vertices.

The last propagation is unchanged: at each of their outgoing edges with terminal nonzero polynomial value, a distinct actual prime \(h\asymp K\) divides that value, since the **two** genuine coordinate differences are multiples of \(h\). At least \(D/3\) outgoing edges survive nonvanishing by Proposition 2.3(iii). The terminal can have \(O_j(H)\) such incoming edges by height and the distinct prime labels. Thus each ordered list of \(j\) terminals has at most \(O_j(|V|H/D)\) real common sources of degree \(\ge D/2\), proving the hypothesis left conditional in the remark for fixed \(j\). All constants are allowed to grow with \(j\).

## 2. Consequences at critical and near-cubic height

Counting the actual source--\(j\)-terminal configurations now gives \(D^{j+1}\ll |V|^jH\). The original Proposition 2.3 lower \(D\ge M^{m+s+\kappa-1-o(1)}\) and \(|V|\le M^{m-s+o(1)}D\) yield
\[
                          (j+1)s+\kappa-1\le(j-1)m+\beta ,
\]
where \(m=\log n/\log M\) and \(J_2=n^4M^{s+o(1)}\), \(J_2\) the joint horizontal-and-cubic indicator moment. The separate strict pruning inequalities remain exactly
\[
                       2\beta<2s+\kappa-1,\qquad
                       \beta<2s-m-(1-\kappa)/2.
\]

* At critical \(m=1/2\), take \(j=6,\ \kappa=s_0=56/125,\ \beta=41/500\). For any \(s>s_0\) the original degree and pruning hypotheses hold, \(\alpha_6\beta^2>1\), but the graph inequality would require \(8s_0\le 3.582\), whereas \(8s_0=3.584\). Thus \(J_2\ll L n^{5-13/125}\), a modest further improvement over the five-terminal specialization. It is not a saving for the scalar eighth moment without the raw constraint.
* For any fixed \(1/3<m\le1\) put \(e=3m-1>0\), \(\kappa=m-e/16\), \(\beta=e/4\), and choose fixed \(j\) large enough that \(\alpha_j^{-1/2}<\beta\) (one can take \(j=O(1+\log^+(1/e))\)). For \(s\ge m-e/[4(j+1)]\) with an optional slight decrease of the saved constant, the two pruning inequalities and remaining hypotheses hold. The graph contradiction margin is at least \(11e/16-e/4>0\). Therefore \(J_2\ll L n^5 M^{-\gamma(m)}\) for a fixed \(\gamma(m)\gg e/(1+\log^+(1/e))\). In particular at every fixed density above \(1/3\), i.e. well below raw height \(n^3\), there is genuine horizontal saving. At density approaching \(1/3\) with \(n\), this proof makes **no** uniform claim since \(j\) and the discarded-prime constants would grow.

Fixed nonmonic cubics and signed inputs transfer by the same fixed integral depression and positive/negative support split as in [the main adaptation](../checkpoints/original-lai-wu-v2-critical-menu-and-denominator-energy.md), not by translating \((x,x^3)\) freely. The entire graph input still relies on exact horizontal equality. Neither the new \(j\) nor the better density threshold provides that constraint on the unrestricted original stock.


## 3. Audit map back to the original numbered proof

* **Graph input:** Proposition 2.3 and Lemmas 4.1–4.3 are used *unchanged*. These supply actual \(D\) and \(|V|\), fixed rescaling \(q\), prime-directed raw gaps, degree escape, and the two pruning inequalities, with their original full planar input. Choose \(C_*\) after fixing \(j,\kappa,\beta\) and the uniform degree bound \(C(j,\kappa,\beta)\) below, **before** Proposition 2.3 selects the graph. For a fixed \(C_*\) the same strict power margins in its proof apply; \(C_*\) need not be uniform as \(j\to\infty\).
* **Shared horizontal parametrization and basis:** (5.1) and Lemma 5.1 generalize by keeping the same two base variables and \(j\) distinct poles. On the common-neighbour set all \(t+d_i\) are the actual positive prime gaps. The proof of basis independence in §1 is specifically about that two-variable field and never assumes unrelated real root coordinates. The fixed-\(j\) count in (5.2) changes only the displayed \(\alpha_j\).
* **Local determinant:** extend the prime-state count in the proof of Lemma 5.2 using \(2^j-1\) nonempty character products and genus at most \((j-1)/2\). The Hensel recursion only divides by \(2w_i\) and \(t+d_i\), both units in the good class, so requires no further hypothesis on the original graph. The bad product from (5.3)'s proof uses all \(j\) factors and has polynomial height for each fixed \(j\). Summing its bad-prime error is \(O_j(r^{3/2}\log\log M)\); the Laplace/local monomial argument has unchanged dimension two. Hence no rank or conductor constant grows with \(M\) when \(j\) is fixed.
* **Polynomial and coefficient complexity:** write the constructed relation first as a polynomial in \(t,w_1,\ldots,w_j\), replacing each \(R_i^k\) by \(w_i^{2k}\). Its total degree and logarithmic coefficient scale are respectively \(O_{j,\kappa}(H)\) and \(O_{j,\kappa,\beta}(H\log M)\). Multiply its \(2^j\) formal sign conjugates. This polynomial is even in each root variable and is nonzero in the exact multiquadratic field by the pole certificate. Substituting the rational expressions for the squares and clearing the fixed list of denominators \(t+d_i\) to exponents \(O_j(H)\) gives a nonzero polynomial of degree \(C(j,\kappa,\beta)H\) and coefficient norm \(M^{C(j,\kappa,\beta)H}\). The affine shift back to \(x\) uses only polynomial-height terminal data, so preserves these scales. None of the denominators vanishes on an actual common source.
* **Prime traffic and list size:** in Proposition 2.4's last count \(C_*\) absorbs that uniform degree, each high-degree source keeps at least \(D/3\) outgoing edges, and a terminal with nonzero polynomial value receives at most \(C'(j,\kappa,\beta)H\) of them, because the incoming first differences are distinct \(K\)-scale primes and each divides the nonzero integer evaluation. This exact divisibility uses both true coordinate increments. Counting ordered lists of \(j\) terminals changes only the exponent \(j\) and a constant: \(D\) grows by a fixed power in the regimes of §2, so true outdegree \(\ge D/2\) gives \(\gg_j D^j\) distinct choices. This closes the assumption in Remark 5.4 for every fixed \(j\), not uniformly for arbitrary growing \(j\).


The density cutoff \(m>1/3\) for a **strict** saving is also a genuine limit of the unchanged Proposition 2.3 numerical prerequisites: a contradiction near \(s=m\) needs \(1-2m<\kappa<s\), impossible when \(m\le1/3\) and one attempts \(s\) at or just below \(m\). The determinant extension by larger fixed \(j\) does not change that initial graph inequality. Reaching larger heights by this method would require revising the original quotient/collision ledger itself.
