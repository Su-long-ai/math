# Fifth-scale receivers for levelwise separable cubics and a mixed binary pencil

**Proved receiver at every fixed excess; not a source of an equation and not a global \(T_8\) bound.** Suppose \(T=T_8\ge n^{5+\delta}\) with any fixed \(\delta>0\), at polynomial height \(M\le n^{C_0}\). Keep the actual four signed raw roots and true score \(H\) with multiplicity \(r_H\). Independently for each \(H\) choose any nonzero real or complex separable quadratic
\[
                    P_H(x_1,x_2,x_3,x_4)
               =\sum_{i=1}^4(a_{H,i}x_i^2+b_{H,i}x_i)-c_H .
\]
Then the weighted hit mass \(\sum_H r_H\#\{X\text{ at }H:P_H(X)=0\}\) is \(O_{f,C_0,\delta}(n^{-c}T)\) for some \(c>0\). There is no bound on the coefficients or requirement that the coefficients be common to different \(H\). The result does **not** cover arbitrary mixed terms \(x_i x_j\). Section 4 covers a separate, genuinely mixed family with one spectator slot, in power-growing degree. Section 5 extends the separable receiver to **every nonredundant separable cubic**.

We use the [signed four-pencils transfer and rational ternary cut](https://github.com/Su-long-ai/math/blob/290e3269f9a92c68b30eea4fadc439d7b49fae7c/checkpoints/original-signed-four-pencils.md), §§1–3, in its real, true-integer convention. In particular, the transfer and the good-level Picard computation there hold without its separate final restriction \(\delta>C_0/12\).

## 1. Uniform two-read sixth moment, with real coefficients

For \(g(u)=u^3+\kappa u\) and any nonconstant \(h(u)=a u^2+b u\), \(a,b\in\mathbb R\), the number of pairs of triples from a finite set \(B\subset[-U,U]\cap\mathbb Z\) with both total \(g\) and total \(h\) equal is
\[
                           O_{\kappa,\epsilon}(U^\epsilon |B|^3).       \tag{1}
\]
The coefficient pair is harmless. The Fourier identity can be taken as a limiting mean on real squares in \((\theta,\phi)\); it counts exact equalities even when coefficients are not rational. By the \(L^6\) triangle inequality in these means we may partition the roots. A fixed \(O_\kappa(1)\) prefix is harmless and signs reflect \(a,b\) to \(a,-b\) and \(g\) to \(-g\), so work on a positive tail.

On positive dyads \(x\asymp X\) in that tail, \(g'(x)\asymp X^2\). The nonzero curvature numerator is the polynomial
\[
        W(x)=g'(x)h''(x)-g''(x)h'(x)=-6ax^2-6bx+2a\kappa .
\]
Split into dyadic-distance intervals from the real parts of its at most two complex roots; the at most five integers within distance \(1\) of each such real part may be treated as singletons. On every remaining interval \(I\) of length \(v\ge1\), subdivide by a bounded factor if needed so that \(v\ll X\), \(v\ll\min_{x\in I,j}|x-\operatorname{Re}z_j|\), and hence \(|W|\) is comparable to its value at a fixed endpoint \(x_0\) and \(|W'/W|\ll1/v\). This is an \(O_\kappa(\log^2(2U))\) partition: intersect the annular intervals for the two real parts with the positive dyads, using all their endpoints, and treat any subunit final pieces as singletons.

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

The [finite regression](../experiments/astra63_separable_quadratic_receiver.py) checks the true signed collision dictionary, the exact curvature numerator/normalizing ratios, and the exact marked-label pair budget on literal owners. Finite execution is not a substitute for the asymptotic decoupling or Picard arguments.
