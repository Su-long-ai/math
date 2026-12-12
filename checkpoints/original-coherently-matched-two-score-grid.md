# A rigid two-score grid when its true raw matching is coherent

**A receiver for actual pair-score addresses, not a new supply from the scalar eighth moment.** Even in an established physical direct product, score equality modulo the direction modulus does not by itself match the two actual endpoints. The conditions below track that distinction.

Work on a positive interval where the fixed cubic \(f\) has \(f''>0\), with \(F(x,y)=f(x)+f(y)\). Take the true chord boxes and raw-short-relation choice of [the growing product](original-growing-chord-box-physical-axis-cycle.md). Fix one actual chart translate and two different axes \(i,j\). A complete \(I\times J\) score grid means that its address varies only in those two axes, with each row value and each column value distinct. Thus its genuine pair scores are \(s_{uv}=C+a_u+b_v\). For every cell fix **one actual unordered pair** of roots \(L_{uv}=\{x_{uv},y_{uv}\}\subset X\), fixed simultaneously for all incident edges, with \(F(x_{uv},y_{uv})=s_{uv}\). In particular this is not a scheme that changes the pair lift with the edge being examined.

Assume:

* On every row edge the two true root pairs match as unordered residue multisets modulo the corresponding modulus \(q_i\) or \(q_j\) (similarly for column edges). This means a single permutation of two slots works modulo the entire modulus, not a different permutation at every prime power.
* The two raw slots of each selected actual pair differ by a nonzero amount outside
\[
 \mathcal W_{ij}=\left\{c_i q_i+c_j q_j:\ |c_i|,|c_j|\le J_*,\quad
                               c_i,c_j\in\mathbb Z\right\},
 \qquad J_*\ge 6M/\min(q_i,q_j).
\]
The \(J\) of the growing product exceeds this \(J_*\) if one takes the indicated lower-bound choice and \(k\ge1\). Use a different symbol for this integer coefficient width than for the column index set.

**Conclusion.** If \(|I|,|J|\ge5\), the grid is separable in physical roots: up to one fixed exchange of root slots, there are actual \(u\mapsto x_u\) and \(v\mapsto y_v\), with \(L_{uv}=\{x_u,y_v\}\) throughout. Thus one direction can change only the first physical root and the other only the second. In particular a genuinely coherent grid of this size in which one direction necessarily changes *both* roots does not exist.

## 1. An affordable true orientation guard

For fixed \(i,j\), \(|\mathcal W_{ij}|\ll m^2 n^{O(\lambda)}\), since directly counting coefficient choices suffices. With actual raw energy \(E_+(X)\le n^{2+O(\lambda)}\), Cauchy bounds the actual ordered root pairs with a difference in this set by
\[
        |\mathcal W_{ij}|^{1/2} E_+(X)^{1/2}
                       \ll n^{1+a+O(\lambda)} .
\]
The union over all pairs of the \(r\) directions is still \(n^{1+a+o(1)}\); one may remove it globally from the genuine two-root ledger before selecting a dense score region, as well as the \(n\) pairs with a repeated root. This counts real ordered pairs, and applies even if a single score has several possible lifts. A simpler guard using the coefficient box of all \(r\) directions also works, but gives the weaker raw-pair loss \(n^{2-3a/2+o(a)}\).

Choose a matching on every edge and its inverse on the reversed edge. Starting with one actual slot on a closed walk of length at most five, the total raw increment is in \(\mathcal W_{ij}\). By the guard it cannot return to the other raw slot of the same pair. Therefore any such walk has identity slot permutation. Transport once from a base cell to all other cells along paths of length at most two. Comparing two paths to a cell, or comparing the induced labeling across a single edge with the given matching, produces a closed walk of length at most five. This labels the two actual roots consistently across the whole grid.

For each labeled slot on each rectangle, raw increments along one direction are multiples of its \(q_i\) or \(q_j\), respectively. The total circumference telescopes; the true raw-short-relation constraint gives zero separately for each direction. It follows that the labeled actual raw pair vector at \((u,v)\) is
\[
                z_{uv}=z_{00}+U_u+V_v,\qquad
                U_u=z_{u0}-z_{00},\quad V_v=z_{0v}-z_{00}.
\]
The sets \(U,V\subset\mathbb R^2\) contain zero. Distinct indices in either give distinct raw pair vectors because the corresponding scalar score addresses differ. The actual scores are additive over the same grid, so
\[
 F(z_{00}+U+V)-F(z_{00}+U)-F(z_{00}+V)+F(z_{00})=0
                  \qquad(U\in\mathcal U,\ V\in\mathcal V).        \tag{1}
\]

## 2. Classification of the exact real additive grid

Write \(A=\operatorname{lc}(f)\ne0\). If \(\mathcal U\) has two linearly independent vectors \(U,U'\), then (1) gives two quadrics in \(V=(v_1,v_2)\) whose top homogeneous parts, up to the common factor \(3A\), are \(U_1v_1^2+U_2v_2^2\) and \(U'_1v_1^2+U'_2v_2^2\). The invertible two-by-two coefficient matrix makes these have no common nonzero projective zero even over \(\mathbb C\). There is no common affine curve component: its projective closure would meet the line at infinity and give such a zero. Bézout therefore gives at most four distinct \(V\)'s. This also covers one quadratic of degree two with absent diagonal coefficient; neither can have degree less than two for a nonzero \(U\). Symmetry implies that if both sides have size at least five then each spans a line.

Let \(U=t(a,b)\), \(V=s(c,d)\) in the resulting two lines. Expanding (1), its only terms are \(t^2s,ts^2,ts\). There are at least two distinct nonzero actual values of each of \(t,s\), so the three coefficients vanish. The cubic coefficients say
\[
                    a^2c+b^2d=0,\qquad ac^2+bd^2=0.             \tag{2}
\]
If one of \(a,b,c,d\) is zero, the directions are nontrivial and (2) forces the two different coordinate axes. Otherwise divide to get \((a/b)^2(c/d)=(a/b)(c/d)^2=-1\), so \(a/b=c/d=-1\). The coefficient of \(ts\) is \(ac f''(x_{00})+bd f''(y_{00})\); since \(ac=bd\ne0\) and both second derivatives are positive, it cannot vanish. Thus only the two separated axes remain, proving the stated physical classification.

## 3. What is known to give matching, and what still needs supplying

For a **prime power** \(q=p^e\), assume the roots in two true score lifts have the same true raw pair sum modulo \(q\), and that \(p\nmid 3(x+y)(x-y)\). For \(f(x)=x^3+\kappa x\) use
\[
 f(x)+f(y)=(x+y)^3+\kappa(x+y)-3(x+y)xy .
\]
For a general cubic \(aX^3+bX^2+cX+d\), the coefficient of \(xy\) at fixed \(r=x+y\) is \(-3ar-2b\); require this coefficient and \(x-y\) to be units instead. Equal score residues and the additional equal raw sum give equal raw products. The two roots of the displayed quadratic with that sum and product are simple mod \(p\), hence give the same raw pair of residues modulo \(p^e\), up to the one whole-modulus swap.

For general composite \(q\), this implication can fail even when all those derivative factors are units and the true CRT sum/product data are identical. For \(q=35\), the pairs \((1,2)\) and \((16,22)\) have equal modular sum and product; they match without swapping mod 5 and swap mod 7, with **no** single swap valid mod 35. The construction for true chord banks supplies arbitrary integer \(q\), not a dense prime-power subbank. Also, mere equality of the two scores mod \(q\) does not grant the extra raw pair-sum condition. The obvious physical edges built by adding one spectator root to an existing actual marked chord have matching, but their honest grids can simply be the separated output of the theorem. No matching supply on a sufficient portion of the real pair-score chart or a global saving for original octets is established here.
