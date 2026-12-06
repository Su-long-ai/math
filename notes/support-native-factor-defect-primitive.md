# Exact factor-defect prices and primitive Fourier calibration without group characters

**The unrestricted scalar eighth moment remains OPEN.** This concerns the [actual matching class forced by a hypothetical excess](https://github.com/Su-long-ai/math/blob/64c4642e5ed0d193cc16105c533583b1e0b3253f/notes/support-native-matching-pair-quotient-energy.md). The same genuine matching supports (i) exact weighted dispersal of a nonlinear factor defect, (ii) direct use of the primary Lai–Wu short-strip expansion on a **joint** physical label set, and (iii) a genuine same-prime primitive calibration of a prescribed native phase without the auxiliary elliptic group characters, on a suitable early unary class. The last conclusion does not improve the \(R^{-2}\) lower-bound exponent or prove a matching upper.

Write a genuine edge \(P=(x_P,y_P)\) as
\[
      h_P=x_P+y_P,\qquad Q_P=x_P^2-x_Py_P+y_P^2+\kappa,\qquad
      S_P=f(x_P)+f(y_P)=h_PQ_P,\quad f(X)=X^3+\kappa X.
\]
We work on the strict positive tail, with \(h,Q,S>0\), and the original unit \(S\equiv s\bmod D\) class. At every retained prime \(q\mid D\), \(q>3\), both factors are units. Use true root residue injection **modulo D** and the matching property, not injection at each individual factor. In native orientation arguments the two role residue dictionaries are disjoint **at each used prime**, as in [the actual unit matching](https://github.com/Su-long-ai/math/blob/251cc868323f22010df4499cade5beee51d271a9/notes/support-native-matching-kummer-group.md). All weighted bounds use the actual nonnegative edge weights \(w_P\), and \(B_2=\sum_Pw_P^2\). Put \(L=M^{o(1)}\).

## 1. Exact factor defects, and a direct primary-source joint expansion

A fixed \(Q\) costs only \(L\) possible raw edges by the positive Eisenstein norm \(x^2-xy+y^2=Q-\kappa\) (zero norm has only the origin, not on this tail). A fixed actual \(h\) costs \(L\) **in the unit original matching**: at each \(q\mid D\) it fixes \(Q=s/h\bmod q\), then
\[
                 3(x-y)^2=4(Q-\kappa)-h^2
\]
leaves at most two ordered raw residues. CRT and actual raw endpoint injection modulo the whole \(D\) give at most \(2^{\omega(D)}\) actual matching edges. Neither assertion relies on a varying denominator menu.

On any actual exact score collision \(S_1+S_2=S_3+S_4\), write
\[
             \Delta h=h_1+h_2-h_3-h_4,\qquad \Delta Q=Q_1+Q_2-Q_3-Q_4.
\]
For a prescribed **exact** integer vector \((\Delta h,\Delta Q)\), give the first two genuine edges. This fixes the opposing sums \(H=h_3+h_4,\ K=Q_3+Q_4\), and
\[
                (h_3-h_4)(Q_3-Q_4)=2(S_1+S_2)-HK.
 \tag{1}
\]
If nonzero, signed divisors determine both factors; the sums then determine the ordered two hidden factor points and hence their actual raw roots. If zero, one of \(h_3=h_4=H/2\) or \(Q_3=Q_4=K/2\) holds; the actual fixed-factor counts just proved suffice. The same proof fixes the other pair with the negated offset. Row/column Schur on the matrix of ordered edge pairs, with pair weights \(w_Pw_Q\), bounds the mass by \(L B_2^2\) for **each** exact vector. A coupled nonnegative substock dominated by the same weights can only reduce this upper. In particular an injective integer label \(\Delta h+C_M\Delta Q\) with \(C_M>8M\) gives an actual nonlinear one-coordinate exact hash; any common menu of \(J\) such offsets costs \(LJ B_2^2\). A row-adaptive menu is not asserted to have the same Schur column bound.

Also, for a fixed true nonzero exact lag \(t=S_P-S_Q\), the exact vector \(a=h_P-h_Q,\ b=Q_P-Q_Q\) itself has only \(L\) actual realizations. If \(a\ne0\) and \(r=x_Q-y_Q\), combining \(t=aQ_Q+b h_Q+ab\) with the norm identity gives
\[
 (a h_Q+2b)^2+3(a r)^2
              =4b^2+4a(t-ab)-4\kappa a^2 .
\]
A nonzero positive right side pays by the Eisenstein norm count, its zero fixes at most one pair of squares, and negative gives none. If \(a=0\), then \(b\ne0\) and \(h_Q=t/b\) is fixed on the two real edges. Thus exact same factor-displacement lags can be removed at \(L B_2^2\) after summing the true squared levels. This is an exact receiver, different from an atom bound at a short native modulus.

There is a distinct rigorous input from [Lai–Wu v1, §5, Proposition 5.1](https://arxiv.org/html/2611.32210v1#S5). It applies to a finite set \(B\) of integer points \((u,k)\) with \(u>0,u\mid k\), polynomial heights, and all \(u\) in \([u_0,u_0+H]\) for \(1\le H\le X\le u_0\). In its bound the three terms are maximum fixed ray population, maximum fixed nonzero vertical shift population, and \((H/X)^r\max |k/u|\), times \((|B-B|/|B|)^{2^r-1}\) and a subpower height factor. Take the **actual projected** \((u,k)=(Q_P,S_P)\). Divisibility is literal. A given ray fixes \(h=S/Q\) and has \(L\) edges by the true unit matching; a fixed nonzero vertical shift \(l\) implies \(Q\mid l\) and each exact \(Q\) has \(L\) lifts. The slope bound is \(2M\), not \(O(M^2)\). Thus, for fixed \(r\ge2\),
\[
 |B|\ \le L\bigl(1+2M(H/X)^r\bigr)
                       \left(\frac{|B-B|}{|B|}\right)^{2^r-1}.
\]
In particular \(H\le X M^{-1/r}\) gives a genuine joint expansion
\(|B-B|\ge L^{-1}|B|^{1+1/(2^r-1)}\) on this actual short factor strip. The analogous \(h\)-axis result uses the slope bound \(O(M^2)\), hence width \(XM^{-2/r}\); a fixed vertical shift there implies \(h\mid l\), and a fixed ray uses the Eisenstein factor. The affine replacement of \(S\) by its original carry \((S-s_0)/D\) preserves these difference-set cardinalities. This is the **joint** factor/score set; nothing here applies the proposition to the S-only matching score energy, or asserts that the true scalar excess forces near-doubling of the joint set.

## 2. A real unary sign class and factor-only native lag code

Choose an original prime subproduct \(R\mid D\) with \(q\equiv3\bmod4\) for every \(q\mid R\) (for example the existing \(q\equiv11\bmod12\) bank). On a physical matching the genuine \(L^4\) norm of its score sum allows an **early unary** cut: partition its edges by the vector \((\chi_q(h_P))_{q\mid D}\) on the bank factors being used, and take one class by \(L^4\) Minkowski. If there are \(j=O(\sqrt{\log n})\) such factors, one actual class retains at least \(2^{-4j}\) of the original energy. It is a single choice of original edges, weighted as before; no later selected prime or tested phase was used. One may use the full bank's pattern before searching for a live R. This argument applies to the genuine full matching product, **not** to an already frozen arbitrary coupled mask: every later liveness cut still needs its original stock justification. Within the sign class all native same-factor pair sums \(h_P+h_Q,Q_P+Q_Q\) are units, since the h signs match and \(\chi_q(-1)=-1\), and \(Q=s/h\).

At a retained factor q a genuine lag has ordered factor points \((h,Q),(h',Q')\) on \(hQ=h'Q'=s\). Keep the actual live case \(a=h-h',b=Q-Q'\ne0\). Both units follow from either being a unit; if the actual head score differs at q, equality of h,Q would give the same unordered raw pair and hence the same ordered pair by the disjoint roles, so this gate really holds. Put \(T=h+h'\), \(U=Q+Q'\). The two hyperbola equations yield
\[
                   U=-Tb/a,\qquad T^2=a^2-4sa/b.
 \tag{2}
\]
Thus the two candidate branches at a fixed \((a,b)\) are related by \((h,Q;h',Q')\mapsto(-h',-Q';-h,-Q)\). In the fixed unary h-sign class, at most one branch is eligible; each factor point then reads its ordered native raw pair via \(x+y=h,\ xy=(h^2+\kappa-Q)/3\) and the actual roles. No elliptic group parameter or cubic smoothness gate is needed for this local uniqueness. Without the unary cut one can append the single local sign bit \(\chi_q(T)\) to distinguish the two branches (zero is the unique-branch case), at only \(3^{\omega(R)}\) extra auxiliary labels. These optional bit phases are not claimed unary; the pre-cut version needs **none** of them.

## 3. A joint additive primitive floor, although marginal supports may be full

The real factor-difference pair in (2) lies in
\[
  {\cal U}_q=\{(a,b)\in(\mathbb F_q^\times)^2:
                     \chi_q(1-4s/(ab))\in\{0,1\}\}.
\]
This is a joint restriction; its projection to either coordinate may be all units. Let \(A_q\) be its bipartite adjacency on \(\mathbb F_q^\times\). It is regular, each degree \(d_q=(q-1)/2\), from \(u=1-4s/(ab)\) ranging over \(\mathbb F_q\setminus\{1\}\). The operator on the orthogonal complement of constants (counting norms on the two shores) has norm at most \(\Lambda=(\sqrt q+1)/2\). Indeed its kernel depends only on \(ab\), so multiplicative Fourier diagonalizes it up to inversion. Against a nontrivial multiplicative character \(\rho(t)\) its coefficient is
\[
 \frac{\rho(4s)}2\bigl(J(\bar\rho,\chi_q)+1\bigr),
\]
where the \(+1\) is the zero-discriminant value at \(t=4s\). The Jacobi sum has absolute value at most \(\sqrt q\) by Gauss-sum orthogonality; when the product of its two nontrivial characters is principal, the elementary exceptional formula has absolute value 1. These are complete finite sums on the actual field; no sparse completion of the matching input is inferred.

Let \(P_q\) denote the orthogonal additive Fourier projection on functions on \(\mathbb F_q^2\) retaining only those frequencies nonzero in **both** coordinates. Its orthogonal complement consists of \(F(a,b)=u(a)+v(b)\). On the unit square write this as \(c+u_0(a)+v_0(b)\) with each last term mean zero on units. The squared norm on all \(\mathbb F_q^2\) dominates
\((q-1)^2|c|^2+(q-1)(\|u_0\|_2^2+\|v_0\|_2^2)\).
By the regular degrees and the centered operator estimate, the squared norm on \({\cal U}_q\) is at most
\[
 d_q(q-1)|c|^2+(d_q+\Lambda)(\|u_0\|_2^2+\|v_0\|_2^2).
\]
Therefore \(\|1_{{\cal U}_q}(I-P_q)\|^2\le1/2+\Lambda/(q-1)\). By the adjoint estimate, for **any complex** \(F\) supported on \({\cal U}_q\),
\[
             \|P_qF\|_2^2
                    \ \ge (1/2-\Lambda/(q-1))\|F\|_2^2 .
 \tag{3}
\]
This uniform lower floor uses the true joint curvature-discriminant support, not a false product of separate marginal supports.

For an actual retained positive mass \(W\) on the original exact matching collision \((P,Q;P',Q')\), require both native lags to be live at every factor of the selected R. If this is obtained by [real subproduct averaging](support-native-vieta-group-raw-primitive.md), account for its actual cost; for a fixed coupled mask do not use independent lag eligibility. Let \(\Psi\) be any prescribed modulus-one function of the two complete actual native lags, including a fixed literal old word **when actually defined on the kept stock**. An exact integer tag not determined by those native states is not automatically included. In the fixed unary h-sign class push forward the true mass times \(\Psi\) to the four CRT factor-difference coordinates \((a,b,a',b')\). By (2) no distinct native phase values merge inside a fibre, so the norm of the complex pushforward is at least \(W/R^2\). Its support is contained in the product of the two actual \({\cal U}_q\)'s at every q. Tensor (3) as a lower bound of restricted positive projections on **this product support**, then restrict to the actual subset; this costs \(n^{-o(1)}\) for the growing small-prime R. Finite Plancherel and one choice of frequency therefore give
\[
 \left|\sum_{\mathrm{actual\ kept}} w_{\rm orig}\,\Psi\
       e_R(\xi_1 a+\xi_2 b+\xi_3 a'+\xi_4 b')\right|
                 \ge W R^{-2}n^{-o(1)},\qquad
                   \xi_i\in(\mathbb Z/R)^\times\ \text{all four}.
\]
Every extra factor phase is unary on the actual matching edge (a true factor difference over a sign), and there is **no auxiliary group or sign-bit frequency** in this version. For a prescribed coupled stock that does not admit the unary cut, retain its original law and include the two finite sign-bit labels per factor using (2), before the same primitive additive projection. Full Fourier on those \(3^{2\omega(R)}\) labels after the primitive projection gives the identical scale up to \(n^{o(1)}\) with those extra finite phases, not free removal of them. The sign class improvement is a simplification of the calibration, **not** a better exponent or a matched original H/V upper.

## 4. Modular factor-defect sparsity on that same real sign class

Suppose the true given root dictionaries on this matching have the usual simultaneous cold cap \(L(1+n/R')\) per raw residue class on each subproduct \(R'\mid D\). For a fixed actual first edge-pair and prescribed \((\Delta h,\Delta Q)\bmod R'\), the second pair's two sums \(H,K\) are known modulo \(R'\), and both are units at every used factor by the common unary h-sign class. Hence its h product is \(sH/K\), so its ordered h factors have at most two choices per q, and then \(Q=s/h\) and the two native ordered raw pairs are read. CRT uses \(2^{\omega(R')}\), not independently repeated score bins. The cold cap gives \(L(1+n/R')\) choices for one actual third edge by its root class, and the fourth edge is read from its **exact** nonzero score at factor-divisor cost. Reversing roles gives the same bound for columns. Thus on any dominated original exact collision substock
\[
 \mathrm{mass}\{(\Delta h,\Delta Q)\equiv v\bmod R'\}
                 \ \ll L(1+n/R') B_2^2 .
\]
This is parallel to the [linear raw-defect hash](https://github.com/Su-long-ai/math/blob/fd402e170d3fe3c50c615c002a4dea4f482c4c6f/notes/original-matching-raw-defect-hash.md), but uses two actual factor-coordinate sums and the stated sign class. Its CRT averaging argument now similarly applies to the nonlinear unary statistic \(\Delta h+c\Delta Q\) on this exact score-excess law. No such dispersion bound is a positive early menu or a lower for a prescribed B09 mode. Without the actual sign restriction the native sum \(H=K=0\) is a genuine exceptional chart, not invertible in this argument.

[Exact tests](../experiments/check_support_factor_hyperbola_primitive.js): 43,032 oriented factor pairs, 21,104 same-sign injective pairs, 10,552 modular sum bins, 804 complete character coefficients, 240 joint-projector norm tests, 3,744 physical exact norm identities, and a real positive pure-cubic eight-root fixed matching collision (unit class \(1\bmod23\), exact lag 3933, same-sign factor decoding). The arithmetic and analytical statements above, not these tests, give the asymptotic claims.
