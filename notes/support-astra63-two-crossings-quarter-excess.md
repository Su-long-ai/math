# True three-slot surface bound above \(T_8=n^{21/4}\) by two crossing arguments

**Candidate proof, awaiting independent review.** This concerns an algebraic surface chosen separately for each **true four-root total**. It does not bound the unrestricted scalar moment or supply such a surface. It improves the excess threshold \(1/2\) of the real-slice boundary estimate when all slices come from one polynomial in the three raw coordinates. It does not make that improvement for independently prescribed curves after fixing the third coordinate.

## 1. Statement and a marked planar estimate

Let \(f\in\mathbb Z[X]\) be fixed cubic, \(A\subset[1,M]\), \(n=|A|\), \(M\le n^{C_0}\), and \(L=n^{o(1)}\) denote losses in this regime. Write
\[
 r_H=\#\{(x,y,z,w)\in A^4:f(x)+f(y)+f(z)+f(w)=H\},\qquad
 T=\sum_H r_H^2 .
\]
For every fixed \(\delta_0>1/4\), if \(T\ge n^{5+\delta_0}\), there is \(c>0\) such that for **arbitrary nonzero** real polynomials \(P_H(X,Y,Z)\) of degree at most \(n^c\),
\[
 \sum_H r_H\,\#\{(x,y,z,w)\in A^4:
       f(x)+f(y)+f(z)+f(w)=H,\ P_H(x,y,z)=0\}
 \ll_{f,C_0,\delta_0} n^{-c}T .
 \tag{1}
\]
Any three slots may be chosen. All points and both totals below are actual integer objects.

We use the following slight bookkeeping variant of [the repeated-curve drawing](../checkpoints/original-marked-crossing-walsh.md#2-crossings-with-repeated-physical-curves-the-mark-need-not-be-on-the-projected-roots). Suppose \(B\) planar vertices and \(N\) labelled real irreducible curves of degree at most \(D_1\) have marked incidences. A pair of distinct vertices is marked on at most \(L\) labels (with even a constant number of components allowed per original label, provided each vertex is assigned to just one). The marks on all copies of one physical curve use at most \(V\) distinct vertices. Then
\[
 I\ll L D_1^{O(1)}
       \bigl(B+N+B^{2/3}N^{2/3}+\sqrt{B V N}\bigr).
 \tag{2}
\]
Indeed remove singleton labels. For a physical curve used by \(a\) labels, the sum of their mark counts is \(O(\sqrt L V\sqrt a)\) by counting pairs. Those with \(a>B_0\) contribute \(O(\sqrt L VN/\sqrt{B_0})\). Draw the remaining graph as in the linked argument, with \(O(D_1^3)\) cuts per label: distinct-curve crossings cost \(O(D_1^3N^2)\), same-curve detours \(O(D_1 B_0 I)\). Crossing plus the bounded edge multiplicity gives for this part \(L D_1^{O(1)}(B+N+B^{2/3}N^{2/3}+B\sqrt{B_0})\). Take \(B_0=\max(1,VN/B)\). Complex components with more than \(D_1^2\) marked real points are real up to scaling, by Bézout with the conjugate; the others cost \(D_1^{O(1)}N\).

## 2. Good factorizations and coefficient charts

Fix \(H\) for a moment and write \(P=P_H\), of degree at most \(D\). Use one fixed generic real linear change of \((Y,Z)\) for all the finitely many selected \(H\). This makes every \(P\), as a polynomial over \(\mathbb C(X)\) in \((Y,Z)\), of full total \((Y,Z)\)-degree in \(Y\), with leading coefficient \(a_H(X)\in\mathbb C[X]\), independent of \(Z\). Degree zero in \(Y,Z\) gives hits only at finitely many zeros of \(a_H\). Normalize the nonconstant generic \(P\) by \(a_H(X)\). Every generic absolute factor is then normalized monic in \(Y\); every such factor has positive \(Y\)-degree. We keep a common affine vector of all coefficients in \((Y,Z)\) of degree at most \(D\), padding by zero as necessary. This is also our normalization for all actual factors.

Let \(E\) be a generic absolute factor. Its coefficient field is an extension \(F_E/\mathbb C(X)\) of degree at most \(D\): embeddings permute the at most \(D\) distinct monic absolute factors. On the smooth projective base curve of \(F_E\), its coefficients have a **common** pole divisor of degree \(O(D^2)\). To check this, at any valuation use multiplicativity of the nonarchimedean Gauss norm in \(F_E[Y,Z]\), passing to a splitting field if needed. All monic factors have Gauss norm at least one, so none can have greater Gauss norm than the whole normalized \(P\). On the base \(\mathbb P^1_X\) the common pole divisor of the normalized coefficients is bounded by the zero divisor of \(a_H\) and \(D[\infty]\), of degree at most \(2D\). Pull this back to \(F_E\). In particular this controls the pole maximum simultaneously across coefficients, not the sum of their individual degrees.

The map from this base curve
\[
               X\ \longmapsto\ (\,K=H-f(X),\,\mathbf c(E)\,)
 \tag{3}
\]
therefore has image closure an irreducible algebraic curve of degree \(O(D^2)\): the pole divisor just used together with \(3[\infty]\) pulled back controls its projective linear series. The \(K\) projection is nonconstant. We call these the full charts of \(H\). There are at most \(D\) charts per \(H\), with duplicates harmless.

Outside \(D^{O(1)}\) exceptional complex values of \(X\), *every* actual irreducible factor of \(P(X,Y,Z)\) is on one of the charts, in the normalization above. This invocation of specialization can be made polynomial in \(D\): remove the zeros of \(a_H\). For each generic absolute factor of degree \(d\ge2\), choose one nonvanishing characteristic-zero [Ruppert–Noether form](https://arxiv.org/abs/0906.2925), of degree at most \(d^2-1\), in the coefficients of its homogenization. On its coefficient-field curve the form has poles of total order \(O(D^4)\), so there are \(O(D^4)\) zero places. Remove their base values for each orbit, as well as the finitely many poles. The monic leading term preserves degree; degree one needs no form. At any remaining base value, specialize at a place of one common splitting field. This preserves the normalized product and all its absolutely irreducible factors. The degree of that common field is not used in the exceptional-value estimate.

A **single** generic real linear functional \(\ell\) on coefficient space projects all charts to \((K,\ell(\mathbf c))\). Distinct full curves have distinct plane images: at one common generic \(K\) the finitely many fibres of all distinct full charts are disjoint, and \(\ell\) can distinguish their points there. Each image has degree \(D^{O(1)}\). The marked vertices below have distinct \(K\), so the projection loses no marked vertex identity. In applying an incidence estimate we retain only prescribed incidences from the full charts; extra projected incidences are not counted.

Finally, for any **one fixed** full chart \(C\), the actual ternary words supported by its factors across all \(K\) number at most \(D^{O(1)} n^2\). Indeed the incidence variety
\[
     (K,\mathbf c)\in C,\qquad E_{\mathbf c}(y,z)=0
\]
has dimension two and degree \(D^{O(1)}\) in \(C\times\mathbb A^2\), by Bézout. Each factor is normalized and nonzero. Its projection to \((K,y,z)\) has proper algebraic closure, contained in a nonzero polynomial \(G_C(K,y,z)\) of degree \(D^{O(1)}\) (linear projection does not increase degree). When coordinates \(Y,Z\) were changed, undo that change here. Substitute \(K=f(y)+f(z)+f(w)\). This preserves nonzeroness, because \(w\) is transcendental over \(\mathbb C(y,z)\) before evaluation and \(f\) is nonconstant. The polynomial grid bound gives the stated \(\ll D^{O(1)} n^2\) words.

## 3. Selecting actual witnesses in both planes

Delete a bounded initial portion of the raw roots so \(f\) is injective on the remaining positive tail and the binary score sum has at most \(L\) representations at every actual value. For a difference the same divisor cap holds at nonzero values. For the sum, use depressed coordinates and the factorization as the root sum times a quadratic; for each divisor the quadratic has boundedly many roots on fixing the sum. The discarded octets cost \(O_f(T^{7/8})\) by Fourier orthogonality and Hölder. We keep \(T\) as the scale and count only owners with all words on the good tail.

Argue by contradiction with weighted hit mass \(\ge T n^{-\epsilon}\) and \(D\le n^\epsilon\), where \(\epsilon>0\) is sufficiently small in terms of \(\delta_0-1/4\). In estimates below \(\mathcal E=L n^{O(\epsilon)}\), with absolute constants in all fixed powers; its value may increase. A dyad \(r_H\asymp R\) of \(Q\) actual totals retains unweighted hit mass \(\ge T/(\mathcal E R)\), with
\[
        T/(\mathcal E n^4)\le R\le Ln^2,\qquad Q\le LT/R^2 .
 \tag{4}
\]
The lower cutoff for \(R\) follows from \(\sum r_H\le n^4\). For each \(H\), fix one anchor \(x\). The remaining three roots have true total \(K=H-f(x)\); write \(r_K^{(3)}\) for their ambient multiplicity and \(Y_K\subset A^2\) for the actual \((y,z)\) projections. The last root is determined, so \(|Y_K|=r_K^{(3)}\le Ln\). Anchors with \(r_K^{(3)}<n^{\delta_0/2}\) cost at most \(Q n^{1+\delta_0/2}\). For each \(H\) the exceptional chart-specialization anchors of §2 cost at most \(D^{O(1)}Ln\). Both losses are power-small compared with \(T/(\mathcal E R)\) by (4) and sufficiently small \(\epsilon\).

Let \(s_K\) be the number of true anchors \(x\) with \(K+f(x)\) in this \(H\)-dyad. It is at most \(n\); they yield different \(H\). Note
\[
 \sum_K r_K^{(3)}s_K=\sum_{H\text{ in dyad}}r_H\ll T/R .
\]
Drop \(K\)'s whose surviving hit total across anchors is too small a reciprocal-\(\mathcal E\) fraction of \(r_K^{(3)}s_K\), and select dyads \(r_K^{(3)}\asymp r,\ s_K\asymp s\) with \(N\) resulting true \(K\)'s. Then
\[
 T/(\mathcal E R)\le Nrs\le LT/R,\qquad Nr\ll n^3,\quad
 n^{\delta_0/2}\le r\le Ln,\quad 1\le s\le n .
 \tag{5}
\]
The \(\mathcal E\) factors absorb the dyadic costs. Each selected \(K\) has \(\ge s/\mathcal E\) anchors with \(\ge r/\mathcal E\) true marks on \(P_H(x,y,z)=0\). For each such anchor choose one absolute factor containing \(\ge r/\mathcal E\) marks. It is real up to scaling, because \(r/\mathcal E\gg D^2\); use its real monic representative.

There are at most \(\mathcal E\) different factors with this many points of \(Y_K\). In fact for distinct irreducible factors two zero sets meet in at most \(D^2\) points, and if each has \(k\) assigned points, Cauchy gives
\[
   J^2 k^2/|Y_K|\le J k+J^2 D^2 .
\]
Use \(k\ge r/\mathcal E\) and \(r\ge n^{\delta_0/2}\), so \(k^2/|Y_K|\gg D^2\). Consequently choose for each \(K\) **one** \(E_K\) which has \(\ge r/\mathcal E\) actual \(Y_K\)-points and occurs on \(\ge s/\mathcal E\) of its actual anchors (and hence actual \(H\)-charts).

## 4. The two planar estimates

**The ternary plane.** Use as vertices the \((y,z)\) grid, as labels the \(N\) chosen \(E_K\), and count their \(Nr/\mathcal E\) true marks. Color \((y,z)\) by the value \(f(y)+f(z)\) so each color class has distinct integer scores; the binary cap gives \(L\) colors (more precisely, use the representation index within each value). Keep one color per label at subpower loss and apply the planar bound color by color. Two distinct vertices of a color on one label \(K\) give a nonzero known difference of the two complementary actual \(w\)-scores. The binary difference cap allows at most \(L\) such \(K\). A repeated physical curve has \(\ll D n\) vertices by the grid bound. Formula (2), for \(B\le n^2,C=N,V\ll Dn\), gives
\[
   Nr/\mathcal E \ \ll\ L D^{O(1)}
     \bigl(n^2+N+n^{4/3}N^{2/3}+n^{3/2}\sqrt N\bigr).
 \tag{6}
\]
Thus
\[
                         B_1=Nr^3/n^4
\]
cannot be a fixed power bigger than the small losses. Indeed \(Nr\ge T/(\mathcal E R s)\ge n^{2+\delta_0}/\mathcal E\) pays the first term, \(r\ge n^{\delta_0/2}\) pays \(N\), while the repeated correction divided by \(Nr\) has square \(n^3/(Nr^2)\ll L/B_1\), because \(r\le Ln\).

**The coefficient plane.** Use the \(N\) vertices \((K,\ell(\mathbf c(E_K)))\). For each relevant \(H\), use its at most \(D\) plane charts from §2. A hit is recorded only when the chosen \(E_K\) actually occurs at some true anchor \(x\) with \(H-K=f(x)\); choose one incident chart if necessary. This gives \(Ns/\mathcal E\) marks. Two different \(K,K'\) marked under the same \(H\) determine the nonzero true difference \(f(x)-f(x')\); this gives the same \(L\) pair-codegree. A repeated projected chart represents the same full chart, so §2 and the richness of the selected \(E_K\) give \(V\le\mathcal E n^2/r\). Thus (2) gives
\[
 Ns/\mathcal E\ \ll\ L D^{O(1)}
   \left(N+Q+N^{2/3}Q^{2/3}+\sqrt{N (\mathcal E n^2/r) Q}\right).
 \tag{7}
\]
Here \(s\ge T/(\mathcal E Rn^3)\ge n^{\delta_0}/\mathcal E\) and \(Q/(Ns)\le\mathcal E r/R\ll \mathcal E n^{-\delta_0}\) pay the linear terms. The repeated correction, squared after division by \(Ns\), is at most \(\mathcal E n^2/(Rs)\le\mathcal E n^{-\delta_0}\), by (4)–(5). Hence
\[
                         B_2=Ns^3/Q^2
\]
cannot be a fixed power bigger than the small losses either.

But (4)–(5) give the exact exponent combination
\[
 B_1 B_2^2=\frac{(Nrs)^3s^3}{n^4 Q^4}
       \ \ge\ \frac{R^5s^3}{\mathcal E\,n^4 T}
       \ \ge\ \frac{R^2T^2}{\mathcal E\,n^{13}}
       \ \ge\ \frac{T^4}{\mathcal E\,n^{21}}
       \ \ge\ \frac{n^{4\delta_0-1}}{\mathcal E}.
\]
Since \(4\delta_0-1>0\), sufficiently small fixed \(\epsilon\) contradicts (6)–(7). This proves the candidate estimate (1), including intermediate and low \(R\), once the indicated uniform algebraic charts and planar bookkeeping have been independently checked.

## Scope

This is a true-H-only surface avoidance bound. It may replace the weaker true-H boundary estimate in the three-dimensional native partition/Walsh argument, leaving that argument's separate native-prime scale inequalities unchanged. It does not give arbitrary independently assigned late-\(x\) plane curves, dispose of the \(\delta\le1/4\) range, force an original early secant menu, or prove the scalar eighth-moment bound. The exponent \(1/4\) enters the product above; lowering it would require additional information linking the two planar geometries, not a smaller crossing constant.
