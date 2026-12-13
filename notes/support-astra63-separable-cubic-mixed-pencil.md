# Fifth-scale receivers for levelwise separable quartics and a mixed binary pencil

**Proved receiver at every fixed excess; not a source of an equation and not a global \(T_8\) bound.** Suppose \(T=T_8\ge n^{5+\delta}\) with any fixed \(\delta>0\), at polynomial height \(M\le n^{C_0}\). Keep the actual four signed raw roots and true score \(H\) with multiplicity \(r_H\). Independently for each \(H\) choose any nonzero real or complex separable quadratic
\[
                    P_H(x_1,x_2,x_3,x_4)
               =\sum_{i=1}^4(a_{H,i}x_i^2+b_{H,i}x_i)-c_H .
\]
Then the weighted hit mass \(\sum_H r_H\#\{X\text{ at }H:P_H(X)=0\}\) is \(O_{f,C_0,\delta}(n^{-c}T)\) for some \(c>0\). There is no bound on the coefficients or requirement that the coefficients be common to different \(H\). The result does **not** cover arbitrary mixed terms \(x_i x_j\). Section 4 covers a separate, genuinely mixed family with one spectator slot, in power-growing degree. Sections 5–6 extend the separable receiver to **every nonredundant separable cubic or quartic**.

We use the [signed four-pencils transfer and rational ternary cut](https://github.com/Su-long-ai/math/blob/290e3269f9a92c68b30eea4fadc439d7b49fae7c/checkpoints/original-signed-four-pencils.md), §§1–3, in its real, true-integer convention. In particular, the transfer and the good-level Picard computation there hold without its separate final restriction \(\delta>C_0/12\).

## 1. Uniform two-read sixth moment, with real coefficients

For \(g(u)=u^3+\kappa u\) and any real polynomial \(h\) of fixed bounded degree with \(h\notin\operatorname{span}_{\mathbb R}\{1,g\}\), the number of pairs of triples from a finite set \(B\subset[-U,U]\cap\mathbb Z\) with both total \(g\) and total \(h\) equal is
\[
                           O_{\kappa,\deg h,\epsilon}(U^\epsilon |B|^3).       \tag{1}
\]
The coefficients of (h) are harmless. The Fourier identity can be taken as a limiting mean on real squares in \((\theta,\phi)\); it counts exact equalities even when coefficients are not rational. By the \(L^6\) triangle inequality in these means we may partition the roots. A fixed \(O_\kappa(1)\) prefix is harmless and reflecting the argument preserves the statement, so work on a positive tail.

On positive dyads \(x\asymp X\) in that tail, \(g'(x)\asymp X^2\). The curvature numerator is the polynomial \(W=g'h''-g''h'\), nonzero because otherwise \(h'/g'\) is constant. For \(h=a x^2+b x\) this is \(-6ax^2-6bx+2a\kappa\). Split into dyadic-distance intervals from the real parts of its bounded number of complex roots; the at most five integers within distance \(1\) of each such real part may be treated as singletons. On every remaining interval \(I\) of length \(v\ge1\), subdivide by a bounded factor if needed so that \(v\ll X\), \(v\ll\min_{x\in I,j}|x-\operatorname{Re}z_j|\), and hence \(|W|\) is comparable to its value at a fixed endpoint \(x_0\) and \(|W'/W|\ll1/v\). This is an \(O_\kappa(\log^2(2U))\) partition: intersect the annular intervals for the root real parts with the positive dyads, using all their endpoints, and treat any subunit final pieces as singletons.

Let \(G=g(\sup I)-g(\inf I)\asymp X^2v\), \(A=|W(x_0)|G^2/g'(x_0)^3\), and use the affine frequency change
\[
 s=(g(x)-g(x_0))/G,\qquad
 z(s)=\{h(x)-h(x_0)-(h'(x_0)/g'(x_0))(g(x)-g(x_0))\}/A .
\]
It is invertible in the two frequency coordinates before restricting them to the curve. Now
\(z''=G^2W/(A(g')^3)\) has uniformly bounded magnitude above and below. Its derivative in \(s\) is uniformly bounded since \((G/g')|W'/W|+(G/g')|g''/g'|\ll1\). Also \(z=z'=0\) at \(s=0\). Thus this is a uniformly \(C^3\), nonzero-curvature planar graph. Apply the Bourgain–Demeter planar decoupling inequality in the form of [Demeter–Langowski, Theorem 3.2, arXiv:2104.11367, p. 8](https://arxiv.org/pdf/2104.11367#page=8), at \(R\asymp (1+v)^2\). Normalized \(s\)-spacings for distinct integers are \(\gg1/v\), so every canonical cap contains a bounded number of actual summands. Divide the \(L^6\) norm by the square's measure to the power \(1/6\) and let the square diameter tend to infinity with \(R\) fixed. Orthogonality of distinct frequency totals in this limiting mean is preserved by the affine frequency change. The cap triangle bound and decoupling yield \(O_\epsilon(U^\epsilon |B\cap I|^{1/2})\) for that mean \(L^6\) norm. Sum over intervals using Cauchy, absorbing logs and taking a smaller \(\epsilon\) before raising to the sixth power. This proves (1).

In particular for a **fixed** triple \(d=(h_2,h_3,h_4)\) of nonconstant quadratic-or-linear reads, of arbitrary real coefficients, the squared multiplicities at the joint exact pair
\[
              (K,t)=\bigl(g(y)+g(z)+g(w),\,h_2(y)+h_3(z)+h_4(w)\bigr)
\]
over the three signed tail sets sum to \(\ll n^3 L\), \(L=n^{o(1)}\) in polynomial height. Apply Hölder with the three equal exponents to the product of the three squared absolute one-slot sums on the same square, and then (1) to their sixth moments. There is no need for an integer period in this step.

## 2. Rich actual degree-six sections pin the whole read direction

Follow the normalization and deletions in the cited transfer. They preserve separability. With at most two active slots one root fixes the other to at most two choices and then the binary divisor bound applies. The wholly affine case is already paid in its §2. Otherwise choose the distinguished anchor \(x\) so the other three reads are all nonconstant and at least one is genuinely quadratic, and group by this choice. A real or imaginary part loses no actual hits. Each \(H\) now prescribes
\[
             h_2(y)+h_3(z)+h_4(w)=c_H-h_1(x),\qquad K=H-g(x).
\]
The true intersection at any anchor is a degree-six curve in the ternary surface. It projects finitely to \((y,z)\) by the monic \(g(w)\) equation, and it is covered by the appropriate nonzero resultant constraint \(P'_H(x,y,z)\), of bounded degree: the true four-score cubic is irreducible, so the original nonzero quadric cannot be a multiple of it. Thus the transfer (2)–(4) of the cited note gives a bad-hit roster, if one exists, with errors \(\mathcal E=n^{O(c)+o(1)}\): \(Q\le T/R^2\), \(R\ge T/(\mathcal E n^4)\), \(Nrs\ge T/(\mathcal E R)\), \(Nr\le n^3\), \(r\le Ln\), and each of the \(N\) true \(K\)'s has one curve with \(\ge r/\mathcal E\) true words and \(\ge s/\mathcal E\) true anchors. The exceptional \(K\)'s of its §3 are removed by its (4).

The projective quadric at a retained anchor is absolutely irreducible. If all three quadratic coefficients are nonzero, its top residual-diagonal form has rank three, whereas a product of two linear forms has rank at most two. Otherwise one variable has a nonzero constant linear coefficient and no quadratic or mixed term; the affine polynomial is primitive of degree one in this variable with a unit coefficient. Homogenization of a polynomial of actual degree two preserves this irreducibility.

On the good \(S_K\)'s the selected rich absolutely irreducible curve is defined over \(\mathbb Q\): two distinct conjugates can meet in only \(O(1)\) points. Its projective degree is a positive multiple of three by the Picard calculation. It cannot be three: then it is a plane cubic, which would force the quadric to vanish identically when restricted to the plane, and hence to have a linear factor. It is therefore all of the degree-six complete intersection. A quadric containing it is unique up to scalar: its restriction to \(S_K\) is a section of \(\mathcal O_{S_K}(2)\) whose zero divisor is the entire curve, and two such sections differ by a scalar. Restriction is injective in degree two.

Consequently at every selected \(K\) **all** retained \(H\)'s have the same triple \(d=(h_2,h_3,h_4)\) after normalizing the first nonzero coefficient among their six coefficients to 1. The intercept \(t\) for this \(K\) is also unique. Each \(H\) has just one such \(d\) in its declared anchor group. Let \(N_d\) be the number of selected \(K\)'s of type \(d\) and \(Q_d\) the number of corresponding \(H\)'s. By (1) and mixed Hölder,
\[
                       N_d r^2\le\mathcal E n^3,\quad
                       \sum_d N_d=N,\quad \sum_d Q_d\le Q.               \tag{2}
\]

## 3. Direction-separated second drawing

In each \(d\) plane take the \(N_d\) vertices \((K,t)\). Each label \(H\) is the plane curve parametrized by \(x\mapsto(H-g(x),c_H-h_1(x))\); its Zariski closure is absolutely irreducible of degree at most three, including horizontal labels. Only record actual anchors of the chosen rich curve. Two marked vertices have distinct \(K\)'s and determine a nonzero actual anchor-score difference, so at most \(L\) labels share the marked pair. For repetitions of a physical label take any one representative and substitute the true reads \((K,t)=(\sum g,\sum h_i)\) into its polynomial. The result is nonzero: the two reads are algebraically independent, as the Jacobian minor \(g'(y)h_3'(z)-g'(z)h_2'(y)\) has a nonzero degree-two coefficient in \(y\). The grid bound gives \(O(n^2)\) words total and at least \(r/\mathcal E\) distinct actual words for each rich selected vertex on the label, regardless which copy marked it. Thus the repeated-curve vertex budget is \(O(\mathcal E n^2/r)\).

Apply the cited marked crossing drawing in each \(d\) plane and sum. The first three terms \(N+Q+\sqrt{Nn^2Q/r}\) are absorbed using \(s\ge T/(\mathcal E Rn^3)\), \(r/R\le \mathcal E n^{-\delta}\), \(n^2/(Rs)\le\mathcal E n^{-\delta}\), exactly as in the affine proof. Hölder and (2) imply
\[
 Ns\le \mathcal E\sum_d N_d^{2/3}Q_d^{2/3}
    \le \mathcal E (N n^3/r^2)^{1/3}Q^{2/3}.
\]
This would give
\[
 \mathcal E\ \ge \frac{N^2 s^3 r^2}{n^3 Q^2}
 \ \ge \frac{R^2s}{\mathcal E n^3}
 \ \ge \frac{T^2}{\mathcal E n^{10}}
 \ \ge \frac{n^{2\delta}}{\mathcal E},
\]
impossible for sufficiently small \(c\). The direction normalization is only in the original raw-root axes. Diagonalizing an arbitrary quadric by a linear coordinate change does **not** preserve their product stock or the separability of the true cubic, so does not extend the theorem. Nor has the moment supplied any such quadric.

## 4. Mixed binary read plus one unary read, arbitrary small power degree

The same full-excess conclusion also holds for any per-level relation in **three** slots
\[
                         u_H(x)+V_H(y,z)=c_H,                           \tag{3}
\]
where \(\deg u_H,\deg V_H\le n^c\), with completely arbitrary mixed terms in \(V_H\). The fourth slot \(w\) is unrestricted except for the true total. This covers, by subtracting a scalar multiple of the true four-score, an additional term \(\lambda_H g(w)\) on the fourth slot. Here use neither Picard nor planar decoupling.

The one-variable case is negligible by the ternary divisor bound. If \(u_H\) is constant and \(V_H-c_H+u_H\) nonzero, first choose one irreducible factor of that fixed curve per \(H\), keeping at least the reciprocal-degree share of actual hits. If \(u_H,V_H\) are nonconstant, decompose \(V_H=\Phi_H\circ U_H\) over \(\mathbb C\), with \(U_H\) non-composite (repeatedly factor any composition with outer degree above one; the inner degree decreases). By the [Bertini–Krull/Stein spectrum bound](https://arxiv.org/pdf/0812.4706#page=15), at most \(\deg U_H-1\) complex \(t\)'s give a geometrically reducible \(U_H-t\). Such a \(t\) entails \(u_H(x)=c_H-\Phi_H(t)\) and so gives at most \(\deg u_H\) anchors. Delete these \(O(D^2)\) anchors per \(H\), which the transfer pays. On any other anchor every absolute component of (3) is precisely one \(U_H(y,z)-t\). In the case of constant \(u_H\), use the initially chosen factor as \(U_H-t\), with \(\Phi_H\) linear and \(t\) fixed.

Run the first two-crossing roster (the plane version directly, rather than the lifted space version). A rich selected plane factor is real up to scalar by Bézout with its conjugate. Normalize \(U_H(0,0)=0\) and its first nonzero nonconstant coefficient to 1. Whenever a rich factor for \(K\) is selected, \(U_H\) in this normalization and \(t\) are real, and both are recovered by the factor alone. In particular it is unnecessary to assume a real coefficient composition theorem: a rich real factor gives the real normalized generator. In the nonconstant case \(\Phi_H\) then also has real coefficients because \(V_H\) is real and \(U_H\) nonconstant. Thus each \(H\) participates in only one type \(d=U_H\).

For a fixed nonconstant real \(U(y,z)\) of degree at most \(D\),
\[
   \sum_{K,t}\#\{(y,z,w):\ \textstyle\sum g=K,\ U(y,z)=t\}^{\!2}
                                 \ll L D n^3 .                        \tag{4}
\]
Indeed every \(U=t\) fibre on the actual two-slot grid has at most \(Dn\) pairs, so the number of ordered pairs of pairs with equal \(U\) is at most \(Dn^3\). For a nonzero complementary score gap the remaining \(w,w'\) have at most \(L\) representations of their required true difference. If the gap is zero, the two raw pairs must instead have equal actual binary scores, at most \(Ln^2\) possibilities, and the two \(w\)'s have an equal score, \(O(n)\) more possibilities. This proves (4) with no assumption of separability inside \(U\).

Repeat the direction-separated second drawing with \((K,t)\) as above and label polynomial
\[
        \operatorname{Res}_x\bigl(K+g(x)-H,\ \Phi_H(t)+u_H(x)-c_H\bigr).
\]
It is nonzero of degree \(D^{O(1)}\): the first polynomial is irreducible over \(\mathbb C[K,x,t]\), primitive in \(x\) with leading coefficient 1, and cannot divide the second, which is nonzero and independent of \(K\). In the constant case use the line \(t=t_H\). Factor each label and assign each mark to one component. The total number of component labels in this direction is \(D^{O(1)}Q_d\), and pair-codegree is unchanged. For the repeated curve correction, any representative polynomial on \((K,t)\) remains nonzero after substituting \(K=\sum g,\ t=U(y,z)\) because \(g(w)\) introduces an independent variable and \(U\) is nonconstant. Thus the \(D^{O(1)}n^2\) grid bound pays all copies' real vertices of that component. Formula (4) gives (2) and the same final \(n^{2\delta}\) contradiction. This extension does not cover a fourth independent read \(h_H(w)\), or simultaneous coupling of \(x\) to \(y,z\).

## 5. Full nonredundant levelwise separable cubic receiver

The conclusion holds for \(\sum_i h_{H,i}(x_i)=c_H\) with **arbitrary real or complex univariate cubics** (degree at most three) for the four slots, provided the extra equation is nonredundant at every counted level. Here redundancy means a common scalar \(\lambda\) for which all \(h_{H,i}-\lambda g\) are constant (if the intercept is inconsistent the hit set is empty). As usual a nonredundant complex equation has a nonredundant real or imaginary part, which only enlarges the hit stock.

If any individual slot is parallel to \(g\) (including a constant slot), subtract its multiple of the true score, eliminating that slot. The remaining nonconstant three-slot condition is a case of (3), with additive \(V\). Partition levels accordingly by that choice. Otherwise every slot read is individually nonparallel. Fix the anchor \(x\) and write the residual reads \(h_2,h_3,h_4\). If their leading cubic coefficients coincide, subtract that common coefficient times the true score, leaving all three residual reads quadratic or linear and nonconstant. Sections 2–3 apply unchanged, allowing the anchor read \(h_1(x)\) to have degree three. If the three residual reads are all linear, the rich cut is instead a degree-three plane section on good \(S_K\), and determines its plane; the rest of the proof is identical (the same parametrized label has degree at most three).

It remains that the three cubic coefficients are not all equal. The homogeneous version \(Q\) of the residual separable equation at a fixed true anchor defines a nonzero Cartier divisor of class \(3H_0\) on good \(S_K\). Indeed no scalar multiple of the defining equation of \(S_K\) has those leading coefficients. Run the same lifted curve roster. An actual rich geometric component has rational definition, hence degree \(3,6\) or \(9\) by the Picard calculation. Suppose that a rich component has degree three or six. Then \(Q|_{S_K}\) has a plane divisor: in degree three the component is a plane section; in degree six subtract it from the divisor of \(Q\) to get an effective divisor of class \(H_0\), cut by one plane. This latter plane section may be reducible, which causes no problem. The divisor equality on \(S_K\), and surjectivity of restriction for quadric sections, give a polynomial identity
\[
                     Q-\lambda S_K=\ell Q_2 ,
\]
where \(S_K\) now denotes the defining homogeneous polynomial, \(\ell\) is the plane's linear equation and \(Q_2\) is homogeneous quadratic. Equivalently use the ordinary restriction sequence for the cubic ideal. The plane is not the plane at infinity, because the leading residual cubic coefficients are not all equal.

At infinity the left side is a nonzero diagonal cubic in \(y,z,w\). If all three coefficients are nonzero it is a smooth plane cubic and has no linear factor. If only one or two are nonzero, **every** linear factor ignores some absent variable: the polynomial is a pure cube of one variable or a product of three linear forms in its two active variables. Thus the affine plane \(\ell=0\) leaves an absent variable, say \(w\), completely free. But on the affine chart \(Q-\lambda S_K\) is a sum of three univariate polynomials, one in each variable, and it vanishes identically on that plane. Letting \(w\) vary there forces \(h_4-\lambda g\) constant. This contradicts the individually nonparallel assumption. Thus the selected component has degree nine and is the **whole** cut, without an additional component or multiplicity.

Such a curve determines \(Q\) modulo a multiple of \(S_K\) and scaling: two restricted sections with this same divisor differ by a scalar, and the cubic ideal of \(S_K\) in degree three consists exactly of scalar multiples of one equation. Normalize the triple of residual nonconstant polynomials by first subtracting the cubic coefficient in the \(y\)-read times the tuple \((g,g,g)\), then scaling the first nonzero remaining coefficient to 1. The constant is put in \(t\). This recovers a unique direction \(d=(h_2,h_3,h_4)\) and intercept \(t\) at each selected \(K\), from the curve and \(K\) alone. Each original level \(H\) has just one such \(d\) in the anchor group. The normalized triple remains individually nonparallel. For every separate \(h_i\), subtract its own cubic coefficient times \(g\) **inside its single sixth-moment calculation**; the independent nonconstant quadratic or linear reading then obeys (1). This shear is invertible and preserves exact simultaneous equality, even for real coefficients. Mixed Hölder gives (2) as before; the second drawing uses the adjusted univariate anchor polynomial of degree at most three, and the same final contradiction finishes the receiver.

For example this proves the desired power saving for every levelwise fixed separable raw cubic even if none of its four coefficients is known globally. It does not assert that an arbitrary degree-six geometric pencil on a general surface is a cut of this special type, or that such a separable equation is supplied by the true excess.

## 6. Full nonredundant levelwise separable quartic receiver

Allow \(\deg h_{H,i}\le4\) in §5. As before, eliminate an individually parallel slot by (3); if exactly one slot has degree four choose it as anchor, so §5 already applies (the anchor label may have degree four). If at least two slots have degree four, choose an anchor leaving at least two of them in the residual triple. We may use rational coefficients at each \(H\). Indeed the linear homogeneous system of all **actual** marked owner equalities has integer rows, so its real solution space has dense rational points. Restrict to the fixed zero pattern of leading degree-four coefficients and choose within its rational solutions off the finitely many proper linear subspaces expressing an active leading coefficient becoming zero or some read becoming parallel to \(g\). An original real witness in this pattern exists. This replacement retains all actual hits. Restricting to a real or imaginary part that retains a nonredundant equation, when necessary, precedes the division by quartic active patterns; it may instead put the stock in the previously paid lower-degree case.

Use affine variables \(Y=(y,z,w)\), with homogeneous chart coordinate \(t_0\), and write
\(S=\sum_i g(Y_i)-K\), \(S_\infty=\sum_i Y_i^3\). The residual polynomial is denoted \(P=\sum_i h_i(Y_i)-t\); its degree-four part is \(A=\sum_i a_i Y_i^4\), with at least two rational \(a_i\ne0\), fixed at that true four-level \(H\). The original four-slot polynomial cannot vanish on the true four-score hypersurface: its multiplier there would be linear, and at top degree all off-diagonal monomials \(X_iX_j^3\) force the nonconstant part of that multiplier to vanish, contradicting an active quartic. The analogous argument applies on each residual \(S_K\); the residual divisor is \(4H_0\). A rational rich proper component can only have degree \(3,6,9\). Degrees three and nine force a rational plane divisor (respectively the component or its effective complement), and degree six gives two quadric divisors. These statements use the rational Picard computation and the hypersurface restriction sequences as in §5. We exclude each case, the second up to only \(O(1)\) true \(K\)'s per \(H\).

### 6.1 No rational plane divisor on the retained words

A plane divisor would give \(P-\ell_1 S=\ell_0 P_3\) in homogeneous coordinates, with \(\ell_1,\ell_0\) linear and \(\ell_0\) defining the rational plane. If the plane is infinity, \(A\) is a linear multiple of \(S_\infty\), impossible since the mixed monomials \(Y_iY_j^3\) with \(i\ne j\) would force the multiplier zero.

If the affine plane is independent of some variable \(w\), parameterize its line in the other two coordinates as an affine relation \(z=\alpha y+\beta\), or fix one and use the other as free \(y\). The restricted \(S\) is \(g(w)+G(y)\) with \(G\) nonconstant, except for \(z=-y\): for two varying coordinates the leading coefficient forces \(\alpha=-1\) if \(G\) is constant, then the quadratic coefficient forces \(\beta=0\). The exceptional plane contains no retained words itself, but can occur as the complement of a rich degree-nine component. In that case \(G(y)=-K\). Comparing the \(y w^3\) term again gives \(r=0\); if \(s=0\), \(h_w-bg\) is constant, while if \(s\ne0\), the coefficients of \(w^4,w^3,w\) in \(h_w\) fix \(s,b,K\) uniquely, using \(s,\ b,\ b\kappa-sK\), respectively. Thus at most one \(K\) per absent coordinate and original \(H\) occurs, and the bounded number of exceptional anchors can be removed. For nonconstant \(G\), the restricted \(P\) is \(h_w(w)+B(y)\). In an identity \(h_w(w)+B(y)=(r y+s w+b)(g(w)+G(y))\), the \(y w^3\) coefficient forces \(r=0\), then the mixed terms from \(s wG(y)\) force \(s=0\). Thus \(h_w-bg\) is constant, contrary to the reduction.

If all three plane normal coefficients are nonzero, write \(w=\alpha y+\beta z+\gamma\) with nonzero rational \(\alpha,\beta\), and put \(L=\alpha y+\beta z\). Leading parts would imply
\[
 a_1y^4+a_2z^4+a_3 L^4=(r y+s z)(y^3+z^3+L^3).
\]
Apply \(\partial_y\partial_z/3\), put \(B=4a_3\alpha\beta-r\beta-s\alpha\), and obtain
\(B L^2=2\alpha\beta(r y+s z)L+r z^2+s y^2\).
Setting \(z=-\alpha y/\beta\) first gives \(s\beta^2=-r\alpha^2\). Divide the remaining identity by \(L\) and compare the two coefficients; \(r(\alpha^3+\beta^3-1)=0\). Fermat's exponent-three theorem excludes \(\alpha^3+\beta^3=1\) with both rational \(\alpha,\beta\ne0\). Therefore \(r=s=0\), then \(a_3=0\) by the mixed coefficient and \(a_1=a_2=0\) as well. This is impossible.

### 6.2 Two quadric divisors have only finitely many possible true anchors

A decomposition as two quadric cuts gives, in affine coordinates, an identity
\[
 P-(b\cdot Y+b_0)S=(Q+\ell+q_0)(R+m+r_0),                            \tag{5}
\]
where \(Q,R\) are nonzero homogeneous quadratics, \(\ell,m\) linear, and \(q_0,r_0\) constants. The top identity is \(A-Q R=(b\cdot Y)S_\infty\). Regard \(E=\{S_\infty=0\}\subset\mathbb P^2\) as the smooth Fermat cubic. The restriction \(A|_E\) is not identically zero, since a pure diagonal quartic cannot be a linear multiple of \(S_\infty\). Its zero divisor has degree twelve. Choosing the degree-six sub-divisor allotted to \(Q|_E\) leaves only \(O(1)\) possibilities; a section with this divisor is unique up to scalar. Quadratic restriction to \(E\) is injective, so, after one scalar normalization and matching the product scale on \(E\), the actual forms \(Q,R\) and then \(b\) each have \(O(1)\) possibilities, independent of \(K,t\).

Moreover the multiple zeros of \(A|_E\) are scarce. At such a zero the gradients imply that \(a_iY_i\) is common over nonzero \(Y_i\). If all three \(Y_i\) are nonzero, none of the \(a_i\) can vanish, and their reciprocals give a nonzero rational diagonal Fermat triple, impossible. At a point with exactly two nonzero coordinates the participating coefficients cannot both vanish (at least two coefficients of \(A\) are active). They are opposite, the point is the corresponding permutation of \([1:-1:0]\), and its multiplicity is exactly three: in the local parameter \(w\), \(z=-(1+w^3)^{1/3}\) gives leading term \(-4a_1w^3/3\). There are at most two such opposite pairs. Consequently the sum on \(E\) of the common orders of \(Q|_E,R|_E\) is at most two. In particular \(Q,R\) are coprime, since a common factor would cut degree at least three on \(E\). Also \(S_\infty\) is not in \(Q\operatorname{Lin}+R\operatorname{Lin}\): otherwise the complete intersection \(Q=R=0\), length four in \(\mathbb P^2\), would be a subscheme of \(E\), where the length defined by both equations is the sum of those common orders, at most two.

The degree-three coefficient comparison in (5) now determines \(\ell,m,b_0\) uniquely for the chosen top forms: the map \((\ell,m)\mapsto Qm+R\ell\) is injective by coprimality, and \(S_\infty\) is outside its image. The degree-two comparison determines \(q_0,r_0\) by independence of \(Q,R\). These use only the original fixed residual coefficients at level \(H\), not \(K,t\). In the degree-one comparison the only remaining \(K\)-dependence is \(K(b\cdot Y)\). If \(b\ne0\) there is at most one \(K\) for these top forms. If \(b=0\) and all three \(a_i\) are active then the diagonal quartic \(A=Q R\) would be smooth and hence absolutely irreducible, a contradiction. If exactly two are active, both quadratic factors only use those two variables. For the absent \(w\), the degree-three comparison forces \(\ell,m\) independent of \(w\) and the cubic coefficient of \(h_w\) equal to \(b_0\). Indeed the coefficient of \(w\) times a quadratic in the active variables is a linear combination of the independent \(Q,R\) and must vanish. The degree-two comparison gives zero coefficient of \(w^2\) in \(h_w\), and the degree-one comparison gives coefficient \(\kappa b_0\) at \(w\). Thus \(h_w-b_0g\) is constant, also a contradiction. The total potentially splitting true \(K\)'s at each \(H\) is \(O(1)\); delete the corresponding bounded number of true anchors, using injectivity on the signed tail.

Every retained rich component is therefore the full degree-twelve cut. As in §5, its restricted section is unique up to scalar on \(S_K\). In ambient degree four the permitted difference lies in \(S\) times an affine linear polynomial, not merely a constant multiple; **its nonconstant linear part must vanish when comparing two separable readings** because the leading cross monomials \(Y_iY_j^3\) cannot occur in their difference. Thus the same normalized quotient by \((g,g,g)\) gives unique \(d,t\) per rich \(K\), with one \(d\) per original \(H\). Formula (1) applies to each residual degree-four nonparallel read, so (2) and the same second drawing pay all hits. This proof is for separable quartics, not even an arbitrary quadric with mixed terms in four slots.

## 7. One mixed quadratic pair with both other slots active, above excess \(1/5\)

Suppose each \(H\) prescribes an arbitrary additional equation
\[
                  u_H(x)+V_H(y,z)+h_H(w)=c_H,
                  \qquad \deg V_H\le2,\quad \deg h_H\le3 ,
\]
where \(u_H\) has bounded degree. If \(h_H\) is parallel to \(g\), this is already §4 on subtracting the appropriate multiple of the true total; likewise if either univariate term is constant there is a spectator choice. The wholly separable nonredundant cases with all degrees at most four are above. Otherwise, with \(V_H\) genuinely mixed and both separate reads active, the same receiver holds for every fixed \(\delta>1/5\) (all polynomial heights). The argument permits choosing either of the two unmixed slots as the anchor, so only the **smaller** of the two univariate degrees must be at most three.

The residual direction still comes from the entire rich cut. For \(h_H\) linear, the residual quadric has a variable with a unit linear coefficient. For \(h_H\) quadratic and \(V_H\) of top binary rank two, its top ternary rank is three, so it is absolutely irreducible. For top binary rank one, change coordinates **only for checking irreducibility** in the binary polynomial: it is quadratic in one linear form \(v\), and if the other form has a nonzero linear coefficient it again has a unit linear variable. Otherwise, after translating \(v,w\), the residual quadric is diagonal in \(v,w\) with two nonzero squares. At most one intercept makes it reducible. Since \(u_H\) is nonconstant, exclude the boundedly many resulting true anchors at each \(H\). This proves that the residual degree-six cut is entire and determined up to scalar by a rich component, exactly as in §2.

For genuinely cubic \(h_H\), a proper rational rich component of the degree-nine cut would instead force a plane factor after subtracting a scalar \(\lambda\) times \(S_K\), as in §5. Its top diagonal cubic has coefficients \((-\lambda,-\lambda,a-\lambda)\), where \(a\ne0\) is the cubic coefficient of \(h_H\). If \(\lambda\notin\{0,a\}\) the top is smooth and irreducible. If \(\lambda=0\), that plane would fix \(w\), and the nonconstant \(V_H(y,z)\) could not vanish identically on it after any constant shift. If \(\lambda=a\), the plane is independent of \(w\), forcing \(h_H-a g\) constant. This is the excluded spectator. Hence the full degree-nine cut is selected. Two such residual equations defining the same cut differ, after scaling, by a multiple of \(S_K\); the \(y\)-cubic coefficient is zero in both, so the multiple vanishes. Thus after scaling, the direction \(d=(V_H,h_H)\) modulo constants and the intercept are unique for each true selected \(K\), with one type per original \(H\).

For a fixed \(d=(V,h)\), let \(F_V(\theta,\phi)=\sum_{y,z} e(\theta(g(y)+g(z))+\phi V(y,z))\) and \(F_h(\theta,\phi)=\sum_w e(\theta g(w)+\phi h(w))\), using real square means as needed. The read-pair triple collision bound is
\[
 \mathbb E |F_V|^2|F_h|^2
 \le \|F_V\|_3^2\|F_h\|_6^2
 \le L\,n^{5/3}T^{1/3}.
\]
Indeed \(\|F_V\|_2\le L n\) by the scalar fourth moment and \(\|F_V\|_4^4\le T\) because the additional equality only removes true scalar octets. Interpolate the two bounds and apply (1) for \(h\). This gives \(N_d r^2\le\mathcal E n^{5/3}T^{1/3}\) in place of (2). Repeat the direction-separated drawing with the same parametric labels, and note that the reads \(K=\sum g\), \(t=V(y,z)+h(w)\) are algebraically independent. For instance use the Jacobian minor with one active derivative of \(V\) in \(y,z\) and the \(w\) derivative: \(h'\) and \(g'\) are not proportional, so the minor cannot vanish identically. This justifies the same repeated-label budget in all directions. The resulting inequality would force
\[
               \mathcal E\ge
               \frac{T^2}{\mathcal E n^7(n^{5/3}T^{1/3})}
                  =\frac{T^{5/3}}{\mathcal E n^{26/3}}
                  \ge \frac{n^{(5\delta-1)/3}}{\mathcal E},
\]
which is impossible for \(\delta>1/5\) and sufficiently small fixed \(c\). This does not handle two disjoint mixed pairs or a general mixed quadratic form. In particular the pointwise mixed norm has not been upgraded to the \(Ln^3\) budget.

The [finite regression](../experiments/astra63_separable_quadratic_receiver.py) checks the true signed collision dictionary, the exact curvature numerator/normalizing ratios, and the exact marked-label pair budget on literal owners. Finite execution is not a substitute for the asymptotic decoupling or Picard arguments.
