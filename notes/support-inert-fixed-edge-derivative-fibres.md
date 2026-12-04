# Inert synchronized strips: the same-derivative center fibre is finite off three literal outer-pair tests

**Status: proved one-prime fibre and a weighted same-colour reduction; the unrestricted scalar eighth is still OPEN.** This uses the original one-port heavy derivative \(b=(B,\mu)\) on the actual synchronized strip, **not** a second absolute voltage projector, an independent modulus, or a CP20 identification. It sharpens the generic source-Jacobian result and the finite-prime / explicit source-curve split. It does not bound the entire high-center attachment without a colour collision.

## 1. Statement and native provenance

Fix one good \(q\equiv11\bmod12\) in the existing heavy-derivative bank. The synchronized book is globally q-root and signed-score injective, on a one-sign physical tail; \(q\mid h\) for the common exact nonzero scalar level \(h\). Fix the finite one-port roles, two distinct outer records \(R,S\), and the selected literal chords \(d_i=(a_i,v_i)\) inside them. Write
\[
 f(z)=z^3+\kappa z,\quad Q(u,v)=u^2+uv+v^2+\kappa,\quad
 r_i=a_i-v_i,\quad Q_i=Q(a_i,v_i),\quad D_i=r_iQ_i,\quad H_i=f'(a_i)+f'(v_i)=2Q_i+r_i^2.
\]
Values in the proof are in \(\mathbf F_q\), including the fixed depressed-coefficient normalization. The good primes avoid its fixed denominators. Cross-target endpoint and score aliases (and their signed versions) are absent; \(r_iD_i(a_i+v_i)\ne0\). Let
\[
 {\cal T}(d_1,d_2)
 =(r_2-3r_1)D_2+(3r_2-r_1)D_1+(r_2-r_1)(r_1^3+r_2^3).
\]
If none of the following tests holds,
\[
 r_1=r_2,\qquad Q_1/r_1=Q_2/r_2,\qquad {\cal T}(d_1,d_2)=0, \tag{1}
\]
**every** prescribed original one-port derivative \(b=(B,\mu)\) (\(\mu\ne0\)) has at most 32 geometric source-chord points on the relevant live, nonsplit chart, and at most 32 retained physical source chords. In particular a fixed \(b\) has only \(M^{o(1)}\) true centers at the common exact level. This does not assume either absolute voltage is known.

Each test in (1) is itself a five-root outer-pair menu requiring no center or derivative value. Over all eligible exact levels and primes, there are at most \(M^{o(1)}n^5\) different **projected** exceptional outer pairs, including bounded joint role and eligible prime attachments.

## 2. One additive derivative gives a simple rational quadratic cover

Write \(c=(x,y)\), \(j=x-y\), \(s=x+y\), \(g=f(x)-f(y)=jQ_c\), \(Q_c=Q(x,y)\). The literal voltage from the existing supplier is
\[
 \zeta_i=\frac{r_i(g-D_i)}{j-r_i}.
\]
Taking \(B=\zeta_2-\zeta_1\) and clearing the denominators gives, when \(r_1\ne r_2\),
\[
 g=L j+K+A/j,\quad
 L=\frac{B}{r_2-r_1},\quad
 K=\frac{-B(r_1+r_2)-r_1D_1+r_2D_2}{r_2-r_1},\quad
 A=\frac{r_1r_2(B+D_1-D_2)}{r_2-r_1}. \tag{2}
\]
In particular \(g(r_i)=D_i\). With \(u=L-\kappa\), the additive curve is
\[
 3j^2s^2=-j^4+4u j^2+4Kj+4A. \tag{3}
\]
Clear the factors of \(j\) corresponding to the excluded \(j=0\) chart, if any. Unless the quartic on the right is a square up to scalar over \(\overline{\mathbf F_q}\), (3) is geometrically irreducible on \(j\ne0\). If it is a square up to scalar, comparing the quartic and cubic terms, then the rest, forces it to be
\[
 -(j^2-2u)^2.
\]
The square-polynomial test is equivalent to the rational-function square test (valuations of finite roots), including when the quartic has a zero at \(j=0\). For inert \(q\), \(-1/3\) is a nonsquare, since \(X^2+X+1\) has no root. Thus a split fibre cannot contain any retained \(\mathbf F_q\)-point with \(s\ne0\); the signed-root-injective one-sign support excludes \(x=-y\bmod q\) between distinct retained roots. This use of inertness is native, not an extra prime restriction on the book.

## 3. The relative multiplicative coordinate cannot be constant unless an outer-pair test holds

On the nonsplit curve each forward boundary \(c=d_i\) lies over \(j=r_i\). These are smooth unramified points in \(j\), because \(r_i(a_i+v_i)\ne0\). The canonical multiplicative coordinate is
\[
 \nu_i(c)=
 \frac{(f(a_i)-f(x))(jQ_i-r_iQ_c)}
 {jQ_c\,{\cal B}_i(c)},\qquad
 {\cal B}_i(c)=(a_i-x)Q(v_i,y)-(v_i-y)Q(a_i,x).
 \tag{4}
\]
Evaluating a rational function along the normalized curve at an excluded boundary is legitimate here; it does not add an actual counted physical edge.

At \(c=d_i\), both numerator factors and \({\cal B}_i\) vanish, and \(jQ_c=D_i\) is a unit. In the local coordinate \(j\),
\[
 x'=\frac{g'(r_i)-f'(v_i)}{f'(a_i)-f'(v_i)},\qquad
 y'=x'-1.
\]
The denominator derivative is exactly
\[
 {\cal B}_i'=-x'f'(v_i)+y'f'(a_i)=g'(r_i)-H_i. \tag{5}
\]
If (5) is nonzero, \(\nu_i\) vanishes at this point (numerator order at least two and denominator order one). For \(k\ne i\), neither factor in the numerator of \(\nu_k\) vanishes, unless \(Q_1/r_1=Q_2/r_2\): signed-score cleanliness rules out the first factor, and the second factor reads \(r_iQ_k-r_k Q_i\). Even when the cross denominator vanishes, \(\nu_k\) still does not vanish. Thus \(\nu_2/\nu_1\) has a pole or a zero at the respective forward boundary, and is nonconstant on the irreducible curve. A ratio identically \(0\) or \(\infty\) could not have any live points with \(\mu\ne0\); equivalently the numerator factors and denominators are nonzero rational functions on any retained component.

The only possible simultaneous self tangent would satisfy \(g'(r_i)=H_i\) for both \(i\). From (2) we have
\[
 \frac{D_2-D_1}{r_2-r_1}=L-\frac{A}{r_1r_2},\quad
 r_1g'(r_1)+r_2g'(r_2)=(r_1+r_2)\frac{D_2-D_1}{r_2-r_1}.
\]
This yields \({\cal T}=0\) after clearing the denominator and substituting \(H_i=2Q_i+r_i^2\). It does not require \(r_1+r_2\ne0\). Conversely this is only a necessary test for a bad fibre, not a claim that it produces a constant ratio.

Clearing \(\nu_2/\nu_1=\mu\) gives the polynomial \(N_2{\cal B}_1-\mu N_1{\cal B}_2\) of total degree at most 8, where \(N_i\) denotes the numerator of (4); first cancel the common \(jQ_c\). Equation (3) has degree at most 4 in \((j,s)\), with the spurious \(j\) factors removed. By irreducibility and the boundary order, the equations have no common retained component, hence at most \(4\cdot8=32\) geometric intersection points. The good native q-root injection turns each into at most one actual source chord. The companion center pair has one exact nonzero cubic difference (otherwise the two companion roots coincide on the monotone live tail), giving only \(M^{o(1)}\) actual center completions.

## 4. Five literal outer roots globally pay the exceptional **projection**

Expose all four roots in \(R\) and the actual target root \(a_2\) selected by the port. The source quartet immediately reads the exact nonzero \(h\); the **same** native \(q\) divides \(h\), so it is attachable with only \(M^{o(1)}\) choices, even without freezing the book. No hidden auxiliary-center or second-prime field is assumed known. The first two tests in (1) leave at most one and two mates \(v_2\bmod q\), respectively.

For the third test set \(r=r_2=a_2-v_2\) and
\[
 D_2=r(r^2-3a_2r+3a_2^2+\kappa).
\]
Then \({\cal T}=0\) is a polynomial in \(r\) of degree exactly four and leading coefficient 2, independently of all the visible values. Thus it leaves at most four residues for \(v_2\). Root injectivity gives at most that many physical mates. The exact strip score \(h\) determines the remaining two target roots up to the binary exact-difference divisor bound. This holds for genuine different rows regardless of which exception occurred; no symbolic genericity assumption is needed. Hence all projected exceptional pairs, with actual native-prime attachments, number at most \(M^{o(1)}n^5\).

The argument is also valid if the tests vanish over the integers rather than just modulo \(q\). It supplies an outer-pair classifier for concentration on **one original colour**. It does not claim the four-target resultant is always nonzero or that reuse in varying colours has been paid.

## 5. Exact weight bookkeeping and limit

At a fixed outer pair let \(\omega_e\) be the original nonnegative carrier weights, \(A_b=\sum_{e:b_e=b}\omega_e\) and \(A=\sum_e\omega_e\). On every nonexceptional pair the result implies
\[
 \sum_b A_b^2\le M^{o(1)}\sum_e\omega_e^2,\qquad
 R_b^{\rm eff}\ge M^{-o(1)}A^2/\sum_e\omega_e^2.
\]
This is Cauchy in the actual derivative colour, with no weight alteration and no additional selector. Summed over all native outer pairs, the allowed error from (1) is \(\sum_{\rm exc} A^2\), not the unweighted projection count in §4. In particular a proof retaining the original same-colour weight now needs control only of this explicit exceptional \(A^2\) charge; a proof forgetting the derivative cannot call this a saving. The cross-base equalities with a different \(b_e\) for every center, and the small-excess stationary global positive-extraction cost, remain separate.

The finite-field regression `experiments/support_inert_fixed_edge_derivative_fibres.js` checks the rational readback, tangent-elimination identity, local derivative, split exclusion, and sampled complete regular fibres on eight inert prime fields. Its finite fibre maxima are not used in the proof.
