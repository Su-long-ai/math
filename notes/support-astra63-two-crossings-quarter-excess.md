# True three-slot surface bound above \(T_8=n^{21/4}\) by two crossing arguments

**Independently reviewed supporting estimate.** This concerns an algebraic surface chosen separately for each **true four-root total**. It does not bound the unrestricted scalar moment or supply such a surface. It improves the excess threshold \(1/2\) of the real-slice boundary estimate when all slices come from one polynomial in the three raw coordinates. It does not make that improvement for independently prescribed curves after fixing the third coordinate.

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

## 2. True factor roots provide elementary second-plane charts

Use one fixed generic real linear change of \((Y,Z)\) for the finitely many \(H\) so that each \(P_H\), over \(\mathbb C(X)\), has full total \((Y,Z)\)-degree in \(Y\). Its leading \(Y\)-coefficient is a nonzero polynomial of \(X\) only. Remove its at most \(D\) exceptional anchors; a polynomial of generic \((Y,Z)\)-degree zero only has those anchors. Every actual plane factor at a remaining anchor has full total degree in \(Y\), by additivity of both degrees in products. Normalize each such factor monic in \(Y\).

Form the first eliminant
\[
 F_H(K,Y,Z)=\operatorname{Res}_X(f(X)-H+K,P_H(X,Y,Z)).
\]
It is nonzero and has polynomially bounded degree: the first polynomial is irreducible in \(\mathbb C[X,K,Y,Z]\) and cannot divide the nonzero second one, which is independent of \(K\). At an actual anchor \(x\) with \(f(x)=H-K\), the polynomial \(P_H(x,Y,Z)\) divides \(F_H(K,Y,Z)\) by the root-product formula (nonzero constant leading coefficient of \(f\)). In particular any chosen monic plane factor \(E_K\) at that anchor divides this specialization, also allowing the specialization to vanish.

After the selections in §3, take one generic common real \(h\). If the irreducible \(E_K\) does not divide a **nonzero** specialization \(F_H(K,Y,Z)\), their complex affine intersection is finite by Bézout; exclude its finitely many \(Z\)-coordinates. Do so for every relevant \(H,K\). Also make sure the generic \(Y\)-degree of \(F_H(K,Y,h)\) over \(\mathbb C(K)\) does not drop, for each \(H\). Thus at most \(D^{O(1)}\) values of \(K\) for each \(H\) remain exceptional for this univariate leading coefficient. The choices are allowed to depend on the finite real sets being counted; all degrees, not coefficient heights, enter the estimate.

For each selected \(K\), choose one complex root \(y_K\) of \(E_K(Y,h)\), and set the real marked vertex to \((K,U_K)\) with \(U_K=\Re y_K+t\Im y_K\). Choose the same generic real \(t\) so that the linear forms
\[
             (y_1,y_2)\ \longmapsto\
                \tfrac{1-it}{2}y_1+\tfrac{1+it}{2}y_2
\]
separate the **finite** ordered pairs of roots that enter the test, including \((y_K,\overline{y_K})\) for every \(K\). Distinct ordered pairs cannot give equal affine polynomials of \(t\). Form a second eliminant \(G_H(K,U)\) with roots at all these linear combinations of two roots of \(F_H(K,Y,h)\): concretely, take the resultant in \(Y\) of \(g(Y)=F_H(K,Y,h)\) and \(b^{m}g((U-aY)/b)\), where \(m=\deg_Y g\), \(a=(1-it)/2\), \(b=(1+it)/2\). It is nonzero of degree \(D^{O(1)}\); multiply by its conjugate if a real polynomial is wanted. Away from the exceptional \(K\)'s its roots are exactly the prescribed combinations, by the resultant product formula. Thus if \(E_K\mid F_H(K,Y,Z)\), the real marker \((K,U_K)\) is on \(G_H=0\) except for these exceptions: since \(E_K\) is real, both \(y_K\) and its conjugate are roots of \(g\).

Use the absolute irreducible components of \(G_H\) as the curves labelled by \(H\), assigning each recorded mark to only one component. From the total \(Ns/\mathcal E\) prospective marks in §3, at most \(Q D^{O(1)}\) are lost to exceptional \(K\)'s, singleton vertical components, or non-real components with finitely many real points (intersect with their conjugates). This is power-small: (4)–(5) give \(Ns/Q\ge R/(\mathcal E r)\gtrsim n^{\delta_0}/\mathcal E\).

For one repeated physical real component \(C\), fix any \(H_0\) whose \(G_{H_0}\) contains it. For **every** marked vertex on \(C\) (even if marked under a different \(H\)), except for the \(D^{O(1)}\) leading-coefficient exceptions of \(H_0\), generic \(t\) implies that \(y_K\) is a root of \(F_{H_0}(K,Y,h)\). Generic \(h\) then implies \(E_K\mid F_{H_0}(K,Y,Z)\). Hence every one of the chosen \(\ge r/\mathcal E\) actual \(Y_K\)-points, with its uniquely determined \(w\), lies on
\[
 F_{H_0}\bigl(f(y)+f(z)+f(w),Y(y,z),Z(y,z)\bigr)=0 .
\]
The displayed polynomial is nonzero: the linear coordinate change is invertible and the \(K\) substitution is injective over \(\mathbb C(y,z)\) since \(f(w)\) is transcendental there. The grid bound supplies at most \(D^{O(1)}n^2\) true triples. Each triple belongs to only one true \(K\). This proves the needed repeated-component cap \(V\le \mathcal E n^2/r\). All steps are elementary resultants, Bézout and real generic choices on finite sets; the earlier [coefficient-field variant](https://github.com/Su-long-ai/math/blob/fadd11e044eecda60bb0912417e1dd0131d18b5d/notes/support-astra63-two-crossings-quarter-excess.md#2-good-factorizations-and-coefficient-charts) remains an alternative.

## 3. Selecting actual witnesses in both planes

Delete a bounded initial portion of the raw roots so \(f\) is injective on the remaining positive tail and the binary score sum has at most \(L\) representations at every actual value. For a difference the same divisor cap holds at nonzero values. For the sum, use depressed coordinates and the factorization as the root sum times a quadratic; for each divisor the quadratic has boundedly many roots on fixing the sum. The discarded octets cost \(O_f(T^{7/8})\) by Fourier orthogonality and Hölder. We keep \(T\) as the scale and count only owners with all words on the good tail.

Argue by contradiction with weighted hit mass \(\ge T n^{-\epsilon}\) and \(D\le n^\epsilon\), where \(\epsilon>0\) is sufficiently small in terms of \(\delta_0-1/4\). In estimates below \(\mathcal E=L n^{O(\epsilon)}\), with absolute constants in all fixed powers; its value may increase. A dyad \(r_H\asymp R\) of \(Q\) actual totals retains unweighted hit mass \(\ge T/(\mathcal E R)\), with
\[
        T/(\mathcal E n^4)\le R\le Ln^2,\qquad Q\le LT/R^2 .
 \tag{4}
\]
The lower cutoff for \(R\) follows from \(\sum r_H\le n^4\). For each \(H\), fix one anchor \(x\). The remaining three roots have true total \(K=H-f(x)\); write \(r_K^{(3)}\) for their ambient multiplicity and \(Y_K\subset A^2\) for the actual \((y,z)\) projections. The last root is determined, so \(|Y_K|=r_K^{(3)}\le Ln\). Anchors with \(r_K^{(3)}<n^{\delta_0/2}\) cost at most \(Q n^{1+\delta_0/2}\). For each \(H\) the exceptional leading-coefficient anchors of §2 cost at most \(D^{O(1)}Ln\). Both losses are power-small compared with \(T/(\mathcal E R)\) by (4) and sufficiently small \(\epsilon\).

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

**The root-marker plane.** Use the \(N\) vertices \((K,U_K)\) and the at most \(D^{O(1)}\) components per \(H\) from §2. Record a hit only when the chosen \(E_K\) actually occurs at some true anchor \(x\) with \(H-K=f(x)\), assigning it to a single component. This gives \(Ns/\mathcal E\) marks after the stated cleanup. Two different \(K,K'\) marked under the same \(H\) determine the nonzero true difference \(f(x)-f(x')\); this gives the same \(L\) pair-codegree. Section §2 gives \(V\le\mathcal E n^2/r\) for repeated components. Thus (2) gives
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
Since \(4\delta_0-1>0\), sufficiently small fixed \(\epsilon\) contradicts (6)–(7). This proves the candidate estimate (1), including intermediate and low \(R\).

## Scope

This is a true-H-only surface avoidance bound. It may replace the weaker true-H boundary estimate in the three-dimensional native partition/Walsh argument, leaving that argument's separate native-prime scale inequalities unchanged. It does not give arbitrary independently assigned late-\(x\) plane curves, dispose of the \(\delta\le1/4\) range, force an original early secant menu, or prove the scalar eighth-moment bound. The exponent \(1/4\) enters the product above; lowering it would require additional information linking the two planar geometries, not a smaller crossing constant.

## Verification

The mathematics child independently recomputed the exponent product and the uniform geometry, and contributed the elementary resultant chart in §2. The [GitHub Actions run 49132334792](https://github.com/Su-long-ai/math/actions/runs/49132334792), [job 151138102554](https://github.com/Su-long-ai/math/actions/runs/49132334792/job/151138102554) at `796ef6a9`, ran the exact finite calibration for the coefficient-field version: native cubes on \([1,14]\), actual binary-difference bounds, nonlinear factor chart, repeated chart with actual anchors, exceptional specialization, and the dyadic exponent identities. These tests do not establish a uniform incidence estimate and do not prove the unrestricted eighth-moment conjecture.
