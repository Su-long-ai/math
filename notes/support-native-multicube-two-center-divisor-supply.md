# Genuine high-dimensional translated CRT cubes in the heavy two-center derivative branch

Status: proved same-book strengthening of the physical source, before any new arithmetic upper. For every fixed dimension \(k\), the numbers of actual exact offsets, native relative labels and outside-mask divisor coordinates all grow as \(2^k\). Does not replace modular phase equations by characteristic-zero equations.

Input: C01 [6d69310d](https://github.com/Su-long-ai/math/commit/6d69310d), including the degree-two cube construction of §3 and the original near-linear color classes; C02 [b48e8ebf](https://github.com/Su-long-ai/math/commit/b48e8ebf), controlling the color multiplicity at a fixed canonical translation; and the exact divisor normalization in [911d8732](https://github.com/Su-long-ai/math/commit/911d8732). Work on the same fixed synchronized root-private book \(\mathcal B\), with two fixed actual centers \(e_0,f\), fixed p-row and exact nonzero level \(h\) divisible by the same original \(q\). The maps \(F_{e_0},F_f\) take their native values in the original \(G_q\).

For each genuine retained color \(a\) there are \(K^{1-o(1)}\) actual edges of that color at one fixed canonical vector \(v_a\). Each such edge has the exact canonical identity \(\Gamma(t)=\Gamma(s)+v_a\) and group identity \(F_{e_0}(s)=aF_f(t)\). As in 6d69310d, keep a physical matching \(M_a\) of \(K^{1-o(1)}\) of those edges. There are \(K^{1-o(1)}\) retained colors, and the common set of canonical differences of their source shores has size \(D\le K^{1+o(1)}\). The whole canonical score support in use has difference set of size \(K^{1+o(1)}\). For each vector \(v\), at most \(K^{o(1)}\) of the retained colors use that vector on the exponent-sharp branch. With the CP88 fixed-\(\varepsilon\) convention, each occurrence of \(o(1)\) here is instead \(O(\varepsilon)+o(1)\), and all statements below then have \(O_k(\varepsilon)+o(1)\) losses. No claim of uniformity in an arbitrarily growing \(k\) is needed.

## 1. Cube count inside each genuine matching

For a finite subset \(A\) of a torsion-free abelian group and an upper bound \(D\ge|A-A|\), count ordered affine \(j\)-cubes \((s,\boldsymbol d)\) with all their vertices \(s+\sum_{i\in I}d_i\) in \(A\); allow degeneracies for this lower. If \(C_j(A)\) is that count, then
\[
 C_j(A)\ge |A|^{2^j}D^{-(2^j-j-1)}.
\]
Indeed \(C_1(A)=|A|^2\). The identity
\[
 C_{j+1}(A)=\sum_d C_j\bigl(A\cap(A-d)\bigr)
\]
and \(\sum_d|A\cap(A-d)|=|A|^2\) give the induction by Jensen over at most \(D\) possible \(d\)'s. The same upper \(D\) is valid for each intersection in the induction.

Take \(A\) to be the source endpoints of \(M_a\) in their canonical integer coordinates. This gives \(K^{k+1-o(1)}\) source \(k\)-cubes per color. A collision of two cube vertices imposes one nontrivial \(\{0,\pm1\}\)-linear equation on the \(k\) ordered directions. Fix all but one of its active directions, with at most \(D^{k-1}\) choices, and choose the base among at most \(K\) states. Summing over the bounded patterns gives \(O_k(KD^{k-1})=K^{k+o(1)}\) degeneracies. Hence the same lower holds with all \(2^k\) source vertices distinct.

Translate every source cube by its matching's **actual** vector \(v_a\). All translated vertices are genuine targets of the corresponding real \(M_a\) edges. Since \(M_a\) is a physical matching whose selected edges have disjoint endpoints, all \(2^{k+1}\) records in this double cube are distinct (and thus physically root-private). Moreover
\[
 F_{e_0}(s+r)=aF_f(s+v_a+r)
 \qquad
 (r\in\mathcal R_{\boldsymbol d}:=\{\textstyle\sum_{i\in I}d_i:I\subset[ k]\})
 \tag{1}
\]
uses at each vertex its original edge color, not a new label.

## 2. Simultaneously fix the exact offsets and the entire derivative vector

There are \(K^{k+2-o(1)}\) such colored double cubes in total. The ordered source direction vector has at most \(D^k\) possibilities. Fix one direction vector \(\boldsymbol d\) keeping \(K^{2-o(1)}\) double cubes. For these fixed directions an ordered base pair \((s,t=s+v_a)\) determines the exact vector \(v_a\), the color \(a=F_{e_0}(s)/F_f(t)\), and every cube state. Thus there is no multiplicity on these ordered base pairs.

At each source (respectively target) base in a surviving cube define its \((2^k-1)\)-vector
\[
 \boldsymbol B_e(s)
 =\left(F_e(s+r)F_e(s)^{-1}\right)_{r\in\mathcal R_{\boldsymbol d}\setminus\{0\}}.
\]
Equation (1) states that the two derivative vectors are equal on every retained ordered pair. There are at most \(K\) possible source bases and at most \(K\) possible target bases. If a vector value has fewer than \(T\) bases on either side, all such values support at most \(2TK\) pairs, regardless of the actual edge graph. Taking \(T=K^{1-o(1)}\) a sufficiently smaller subpower fraction of the total edge count divided by \(K\), discard at most half the pairs. There are at most \(K/T=K^{o(1)}\) remaining vector values. Hence one fixed vector \(\boldsymbol b\) keeps \(K^{2-o(1)}\) of the **actual** ordered pairs.

Next bin these pairs by their exact canonical translation and keep one \(v\), using the common \(K^{1+o(1)}\) difference bound. This leaves \(K^{1-o(1)}\) actual pairs. There are at most \(K^{o(1)}\) colors at that fixed \(v\), so keep one actual color \(a\) as well. Each source base now determines its target uniquely. No intersection of separately chosen dense sets is made.

Thus the same near-full collection of base records has fixed \(\boldsymbol d,v,\boldsymbol b,a\) with all genuine labels given by
\[
 F_{e_0}(s+r)=b_r F_{e_0}(s),
 \qquad
 F_f(s+v+r)=a^{-1}b_r F_{e_0}(s)
 \quad(r\in\mathcal R_{\boldsymbol d},\ b_0=1).
 \tag{2}
\]
In particular the complete two-center phase array is determined by a **single variable native label** \(F_{e_0}(s)\), not one unrelated initial value per center or per direction. Count and lock the original color at the end to retain this property.

## 3. All divisor coordinates remain original and outside-mask disjoint within each cube

Let \(U_i,V\) be the literal exact score increments of \(d_i,v\), via the fixed affine canonical readout. The \(2^{k+1}\) genuine upper scores are
\[
 S+\sum_{i\in I}U_i+\delta V,\qquad I\subset[k],\quad\delta\in\{0,1\}.
\]
There is at most one book record per q-column, so the \(2^{k+1}\) upper residues modulo the same original \(q\) are distinct, by the matching argument above. For the binary pair scores use these upper values and their lower values obtained by subtracting \(h\). All \(2^{k+2}\) literal scores \(S+c_i\) are distinct: different record columns remain different modulo \(q\), while the two scores of one record differ by the fixed nonzero \(h\). Apply the same little depression identity to the actual roots of each pair, giving divisor coordinates \(\sigma_i\mid A(S+c_i)+B_0\). Outside the single nonzero polynomial-height mask \(A\prod_{i<j}(c_i-c_j)\), the \(2^{k+2}\) \(\sigma_i\) have disjoint prime support within each base.

Consequently the fixed-sum, private-support and valuation-class arguments of [the eight-divisor note](support-native-eight-divisor-private-prime-support.md) apply with \(8\) replaced by the fixed \(m=2^{k+2}\). There are \(K^{1-o(1)}\) bases with a private prime at every coordinate, the auxiliary-field block induction selects \(\gg_k\log K/\log\log M\) complete independent blocks, and under the recorded fixed-prime/density condition one gets \(\gg_{k,\ell_0}\log K\) blocks independent modulo \(\ell_0\). Block independence rules out any repeated original record between chosen cubes. None of the roots, exact offsets, or phases is an independent synthetic replacement.

## 4. Actual arithmetic successor, not an automatic curve

This supplies arbitrarily many **fixed** exact translations and simultaneous genuine label constraints on the same physical sample. Relative labels and translations are obtained from survival of the original matchings, not imposed on a copied or arbitrary CRT lift. The remaining obstacle is to use this family of rational expressions at their actual original modulus. One cannot infer that the points lie on a line/curve just because all group labels in (2) are translates of one variable output. Even if a characteristic-zero version of the equations were supplied and the single-record (score, two labels) map were generically finite, the common exact score and the two starting label coordinates still have three degrees of freedom. A correct next step must exploit the many translated absolute scores, the original prime provenance, or the actual independent divisor classes to pay this residual arithmetic freedom.
