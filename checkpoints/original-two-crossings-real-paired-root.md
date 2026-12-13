# True three-slot surface bound above \(T_8=n^{21/4}\) by two crossing arguments

**Proved for \(\delta>1/4\); unrestricted scalar eighth moment OPEN.** This concerns an algebraic surface chosen separately for each **true four-root total**. It does not bound the unrestricted scalar moment or supply such a surface. It improves the excess threshold \(1/2\) of the real-slice boundary estimate when all slices come from one polynomial in the three raw coordinates. It does not make that improvement for independently prescribed curves after fixing the third coordinate.

## 1. Statement and a marked planar estimate

Let \(f\in\mathbb Z[X]\) be fixed cubic, \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\), \(M\le n^{C_0}\), signs \(\epsilon_x,\epsilon_y,\epsilon_z,\epsilon_w\in\{\pm1\}\), and \(L=n^{o(1)}\) denote losses in this regime. Write
\[
 r_H=\#\{(x,y,z,w)\in A^4:\epsilon_x f(x)+\epsilon_y f(y)+\epsilon_z f(z)+\epsilon_w f(w)=H\},\qquad
 T=\sum_H r_H^2 .
\]
For every fixed \(\delta_0>1/4\), if \(T\ge n^{5+\delta_0}\), there is \(c>0\) such that for **arbitrary nonzero** real polynomials \(P_H(X,Y,Z)\) of degree at most \(n^c\),
\[
 \sum_H r_H\,\#\{(x,y,z,w)\in A^4:
       \epsilon_x f(x)+\epsilon_y f(y)+\epsilon_z f(z)+\epsilon_w f(w)=H,\ P_H(x,y,z)=0\}
 \ll_{f,C_0,\delta_0} n^{-c}T .
 \tag{1}
\]
Any three slots may be chosen. The identity \(T=T_8\) holds for every choice of signs by orthogonality. For complex polynomials retain a nonzero real or imaginary part, which only enlarges the hit set. All points and both totals below are actual integer objects.

We use the following slight bookkeeping variant of [the repeated-curve drawing](../checkpoints/original-marked-crossing-walsh.md#2-crossings-with-repeated-physical-curves-the-mark-need-not-be-on-the-projected-roots). Suppose \(B\) planar vertices and \(N\) labelled real absolutely irreducible curves of degree at most \(D_1\) have marked incidences. A pair of distinct vertices is marked on at most \(L\) labels (with multiple components allowed per original label, provided each vertex is assigned to just one). The marks on all copies of one physical curve use at most \(V\) distinct vertices. Then
\[
 I\ll L D_1^{O(1)}
       \bigl(B+N+B^{2/3}N^{2/3}+\sqrt{B V N}\bigr).
 \tag{2}
\]
Indeed remove singleton labels. For a physical curve used by \(a\) labels, the sum of their mark counts is \(O(\sqrt L V\sqrt a)\) by counting pairs. Those with \(a>B_0\) contribute \(O(\sqrt L VN/\sqrt{B_0})\). Draw the remaining graph as in the linked argument, with \(O(D_1^3)\) cuts per label: distinct-curve crossings cost \(O(D_1^3N^2)\), same-curve detours \(O(D_1 B_0 I)\). Crossing plus the bounded edge multiplicity gives for this part \(L D_1^{O(1)}(B+N+B^{2/3}N^{2/3}+B\sqrt{B_0})\). Take \(B_0=\max(1,VN/B)\). Complex components with more than \(D_1^2\) marked real points are real up to scaling, by Bézout with the conjugate; the others cost \(D_1^{O(1)}N\).

## 2. Turning an actual plane factor into a real point

We need one more crossing bound in a different plane; a shared projected label must control the **full curves** at all its marked vertices. Here is an elementary construction, using only resultants and generic choices on finite sets. It does not need uniform irreducibility under specialization. Write the signs as \(\epsilon_x,\epsilon_y,\epsilon_z,\epsilon_w\).

For any level \(H\), form
\[
        F_H(K,Y,Z)={\rm Res}_X\bigl(\epsilon_x f(X)+K-H,\ P_H(X,Y,Z)\bigr).
\]
This is a nonzero polynomial of degree \(O(D)\), \(D=\max_H\max(1,\deg P_H)\). Indeed, the first polynomial is primitive and irreducible over \(\mathbb C[K,X,Y,Z]\) (linear in \(K\)) and cannot divide \(P_H\); use Gauss's lemma. Its \(X\)-leading coefficient is a nonzero constant. At any actual anchor \(x\), \(K=H-\epsilon_x f(x)\), the factor \(P_H(x,Y,Z)\) occurs in the product expression of the resultant, up to a scalar. At most \(O(D)\) values of \(K\) per \(H\) make the whole specialization zero. We remove these anchors. If \(\deg_{Y,Z} F_H=0\), no other anchor on this level can give a hit.

For the finitely many nonconstant \(F_H\) make a common generic **real** invertible linear change of \((Y,Z)\), such that \(d_H=\deg_{Y,Z}F_H\) is also its degree in \(Y\). Its leading coefficient \(a_H(K)\) is independent of \(Z\). Remove from each level the \(O(D)\) possible \(K\)'s where this degree drops. These are the only additional exceptions. Let \(E_K\) be a selected real irreducible factor over \(\mathbb C\) of some nonzero specialization \(P_H(x,Y,Z)\) at a remaining anchor, selected as in §3. Its \(Y\)-degree equals its total degree, by additivity in a product and the same property of the specialized \(F_H\). The monic normalization is thus real in these changed coordinates.

Choose one real \(h\) for all labels and all selected \(K\), outside a finite set. At \(Z=h\), choose **one** complex root \(u_K\) of \(E_K(Y,h)\). Arrange that whenever \(a_H(K)\ne0\) and \(F_H(K,u_K,h)=0\), then
\[
                          E_K \mid F_H(K,Y,Z).
\]
Indeed for every nondivision the two plane curves have finite intersection, so exclude its finitely many \(Z\)-coordinates. All choices are made after the finite input is known; none is an early prediction assumption.

With \(t\) a single generic real number, put \(\alpha=(1-it)/2,\ \bar\alpha=(1+it)/2\). The marked vertex is
\[
                  (K,U_K),\qquad U_K=\alpha u_K+\bar\alpha\bar u_K\in\mathbb R .
\]
Take \(t\) so this complex linear expression in an ordered pair separates **all distinct pairs** from the finite union of our roots, their conjugates, and the roots of all \(F_H(K,Y,h)\) at all selected \(K\) with \(a_H(K)\ne0\). Two unequal pairs give different affine polynomials of \(t\). Use as label polynomial
\[
 G_H(K,U)={\rm Res}_Y\left(F_H(K,Y,h),\
       \bar\alpha^{d_H} F_H(K,(U-\alpha Y)/\bar\alpha,h)\right).
\]
This has degree \(O(D^2)\) and is nonzero, since at a good \(K\) it is a nonzero scalar times the product of \(U-\alpha u-\bar\alpha v\) over ordered pairs of roots of \(F_H(K,\cdot,h)\), with multiplicity. Every incident factor \(E_K\) at a remaining anchor gives \(G_H(K,U_K)=0\) because both \(u_K,\bar u_K\) are roots.

A fixed physical irreducible component \(C\) of any of these \(G_H\)'s contains at most
\[
                  O(D)+O(D)n^2/k
\]
selected vertices for which \(E_K\) supports at least \(k\) actual \((y,z,w)\) words with ternary total \(K\). To see this, take **one** representative \(H_0\) sharing \(C\), even for marks on copies coming from other labels. Aside from at most \(O(D)\) exceptional \(K\)'s of that representative, every vertex on \(C\) recovers \(u_K\) among the roots for \(H_0\) by separation of ordered pairs. Hence \(E_K\mid F_{H_0}(K,Y,Z)\) by the choice of \(h\). Undo the linear change in \(F_{H_0}\), then substitute
\(K=\epsilon_y f(y)+\epsilon_z f(z)+\epsilon_w f(w)\).
The resulting polynomial on the three physical slots is nonzero: substitution of a nonconstant polynomial in an independent \(w\) is injective on \(\mathbb C[y,z,K]\). Its grid bound is \(O(D)n^2\), and each physical word has just one \(K\). This proves the claim. In particular it is **not** necessary that \(H_0\) was itself an actual marked anchor for every vertex on that component.

## 3. Selecting actual witnesses in both planes

Delete a bounded initial portion of the raw roots so \(f\) is injective on the remaining positive tail; also discard owners with internal repeated roots. Every nonzero binary difference and every binary sum on this tail has at most \(L\) representations. For the sum, use depressed coordinates and the factorization as the nonzero root sum times a quadratic; for each divisor the quadratic has boundedly many roots on fixing the sum. The nonzero difference uses the usual integer difference factor. With \(F(\theta)=\sum_{x\in A} e^{2\pi i\theta f(x)}\), orthogonality gives \(\int |F|^4\le Ln^2\) (bounded degree pays zero differences), hence \(r_H\le Ln^2\). The discarded octets cost
\[
 O_f(T^{7/8}+n\int |F|^6)\le L(T^{7/8}+n^2\sqrt T)
\]
by Hölder and Cauchy. The weighted counts use the **original** \(r_H\) throughout. A remaining signed ternary equation always has at most \(Ln\) ternary words on the tail with mutually distinct coordinates: fix one root and use the binary cap.

Argue by contradiction with weighted hit mass \(\ge T n^{-\epsilon}\) and \(D\le n^\epsilon\), where \(\epsilon>0\) is sufficiently small in terms of \(\delta_0-1/4\). In estimates below \(\mathcal E=L n^{O(\epsilon)}\), with absolute constants in all fixed powers; its value may increase. A dyad \(r_H\asymp R\) of \(Q\) actual totals retains unweighted hit mass \(\ge T/(\mathcal E R)\), with
\[
        T/(\mathcal E n^4)\le R\le Ln^2,\qquad Q\le LT/R^2 .
 \tag{4}
\]
The lower cutoff for \(R\) follows from \(\sum r_H\le n^4\). For each \(H\), fix one anchor \(x\). The remaining three roots have true total \(K=H-\epsilon_x f(x)\); write \(r_K^{(3)}\) for their multiplicity among tail ternary words with mutually distinct coordinates, without excluding the anchor, and \(Y_K\subset A^2\) for the actual \((y,z)\) projections. The last root is determined, so \(|Y_K|=r_K^{(3)}\le Ln\). Anchors with \(r_K^{(3)}<n^{\delta_0/2}\) cost at most \(Q n^{1+\delta_0/2}\). For each \(H\) the leading-degree exceptions of §2 cost at most \(D^{O(1)}Ln\). Both losses are power-small compared with \(T/(\mathcal E R)\) by (4) and sufficiently small \(\epsilon\).

Let \(s_K\) be the number of true anchors \(x\) with \(K+\epsilon_x f(x)\) in this \(H\)-dyad. It is at most \(n\); they yield different \(H\). Note
\[
 \sum_K r_K^{(3)}s_K\le\sum_{H\text{ in dyad}}r_H\ll T/R .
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
Use \(k\ge r/\mathcal E\) and \(r\ge n^{\delta_0/2}\), so \(k^2/|Y_K|\gg D^2\). Consequently choose for each \(K\) **one** \(E_K\) which has \(\ge r/\mathcal E\) actual \(Y_K\)-points and occurs on \(\ge s/\mathcal E\) of its actual anchors (and hence actual \(H\)-labels).

## 4. The two planar estimates

**The ternary plane.** Use as vertices the \((y,z)\) grid, as labels the \(N\) chosen \(E_K\), and count their \(Nr/\mathcal E\) true marks. Color \((y,z)\) by the representation index within the signed value \(\epsilon_y f(y)+\epsilon_z f(z)\), avoiding equal roots, so each color class has distinct integer scores. The binary cap gives \(L\) colors. Keep one color per label at subpower loss and apply the planar bound color by color. Two distinct vertices of a color on one label \(K\) give a nonzero known difference of the two complementary actual \(w\)-scores. The binary difference cap allows at most \(L\) such \(K\). A repeated physical curve has \(\ll D n\) vertices by the grid bound. Formula (2), for \(B\le n^2,C=N,V\ll Dn\), gives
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

**The second plane.** Use the \(N\) real vertices \((K,U_K)\) of §2. For each relevant \(H\), use the \(O(D^2)\) absolute factors of \(G_H(K,U)\). A hit is recorded only when the chosen \(E_K\) actually occurs at some retained true anchor \(x\) with \(H-K=\epsilon_x f(x)\). Choose just one incident component for each mark. This gives \(Ns/\mathcal E\) or more marks. Two different \(K,K'\) marked under the same \(H\) determine the nonzero true difference \(f(x)-f(x')\) up to sign; this gives the same \(L\) pair-codegree. The component bound of §2 with \(k\ge r/\mathcal E\) gives \(V\le\mathcal E n^2/r\). Thus (2) gives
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
Since \(4\delta_0-1>0\), sufficiently small fixed \(\epsilon\) contradicts (6)–(7). This proves (1), including intermediate and low \(R\).

## 5. Native consequences and remaining gap

In [the three-slot marked boundary and Jacobian argument](original-three-slot-marked-boundary-and-jacobian.md), (1) above supplies precisely the unmarked boundary (4). Take any \(\delta>1/4\), \(0<\beta<1+\delta\) and \(0<\rho\le\min(c,1+\delta-\beta,1)\) with \(c\) furnished here at \(\delta_0=\delta\). The partition degree \(K=\lfloor n^{\rho/64}\rfloor\) is within (1), and \(n^{-c}\le n^{-\rho/8}\). Thus §§3–6 there apply **without any new prime mark**: a true old-mark three-slot polynomial costs \(LT n^{-\rho/512}\) summed over the old primes, a second-prime triple is smooth after the indicated deletion, and any source-adaptive list of \(J\) triples of genuine swap readings there costs
\[
             \ll L(T/p)(Q^{-\eta/3}+Jq^{-3+\eta})
\]
at typical old \(p\asymp n^\beta\), then typical new \(q\asymp Q=n^\gamma\), \(0<\gamma\le\rho/512\), \(0<\eta\le3/4\). The coefficient and degree allowances in (1) above are for *one three-variable polynomial per true level*, not independent plane curves chosen separately after seeing every physical anchor. The larger explicit exponents of the earlier result remain available for \(\delta>1/2\).

The exponent \(1/4\) comes from the product \(B_1 B_2^2\). A test for further improvement is to use two different anchor slots on the same actual surface when \(R=n^{1+\delta+o(1)}\), \(s=n^{1+o(1)}\), \(Nr=n^{3+o(1)}\) and \(n^{2\delta-o(1)}\le r\le n^{1/2+o(1)}\). These ranges are not themselves contradictory under the two crossing bounds. Neither a source-only menu supply nor a central signed upper follows.

**Provenance and checks.** The two crossing inequalities and exponent balance are from [the endpoint working proof](https://github.com/Su-long-ai/math/blob/fadd11e044eecda60bb0912417e1dd0131d18b5d/notes/support-astra63-two-crossings-quarter-excess.md). The mainline argument replaces its function-field specialization by elementary paired root resultants, checked separately, and handles arbitrary signs. The [finite regression](../experiments/original_marked_crossing_walsh.py) checks both marked pair budgets on literal fifth-scale words, the exponent arithmetic, and finite root-pair separation including nonreal roots. It is not an asymptotic proof.