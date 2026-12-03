# Native-prime reduction of physical return jets is not exact rational jet separation

**Independent phase/normalization audit on the same old native p.** The exact rational six-jet Jacobian on alternating physical paths and the conditional Sidon/\(B_h\) moment statements are compatible. But a rational return fan with distinct coefficients does not imply a distinct list over the native \(\mathbb F_p\). In the genuinely native \(p\mid t\) regime all literal physical Laurent corrections first reduce to **zero**; after the first legitimate common division the entire coefficient sequence sees only the old first voltage. This distinction must be kept before any proposed common-frequency placement. Separately, the proposed universal list of active Laurent orders \(2,5,8,11,14,17\) is false at the purely algebraic nonpure path level: order 10 can first vary even with common initial/final coordinates. That latter obstruction is not an integer-root lower bound.

## 1. Exact physical edge equation and its same-prime first quotient

Use the conventions of [the exact alternating three-edge Jacobian](https://github.com/Su-long-ai/math/blob/a8121f5c33524e5aaae91ca4bf00a4580742b62a/checkpoints/c08-alternating-three-edge-six-jet-jacobian.md). For oriented level \(t_i\), the physical correction \(\Delta=F_i(W)-W\) solves
\[
 A_{2,i}\Delta^3+3A_{1,i}W\Delta^2+
                 3B_i(W^2+D_c)\Delta=3K_i,\quad
 K_i=9a^2t_i,\quad D_c=3ac-b^2 .
\]
Here \(B_i=\alpha_i-1\) is a unit in the retained ordinary-defect chart, as are the physical denominators of the shape coordinates; \(p\nmid 3a\). The true signed levels on a three-edge native bipartite arm are \((t,-t,t)\), or their common negative, with \(p\mid t\). Put \(e=p^{v_p(t)}\), \(g=(W^2+D_c)^{-1}\) at infinity, \(b_i=(K_i/e)/B_i\). Algebra is in the localization \(\mathbb Z_{(p)}\) with formal Laurent series.

Multiplying by \(W^{-2}\) gives a unit linear recursion for all \(\Delta\)-coefficients at infinity. Induction shows \(\Delta\in e\,\mathbb Z_{(p)}[[W^{-1}]]\), and reducing after a *single* division by e gives
\[
 \frac{F_i(W)-W}{e}\equiv b_i g(W)\pmod p .
\]
Composition or inversion adds or negates these first quotient corrections, because the effect of substituting another correction into the first one is of order \(e^2\). Thus on an entire true arm \(\mathcal P\),
\[
 \frac{F_\mathcal P(W)-W}{e}\equiv
                 \left(\sum_{i\in\mathcal P} b_i\right)g(W)
                         \pmod p.                              \tag{1}
\]
There is no irrational coefficient reduction assumed; p-integrality follows from the unit recursion.

Consequences for the **existing** native additive coordinate are precise:

* Literal \(c_m(F_\mathcal P)\bmod p\) is zero at every order \(m\ge2\).
* The first divided \(c_2/e\bmod p\) is exactly the original signed first voltage with fixed factor \(9a^2(t/e)\) on the genuinely alternating exact \(t\)-cell. This factor is a unit, so an already-supplied distinct set of these *residues* permits a legitimate linear Fourier reindexing, no new projector and no loss of original weights. Merely distinct values of the rational \(c_2\) do not supply such a residue set.
* Equation (1) makes every other coefficient of the first divided quotient a fixed scalar of this same additive voltage (zero at odd orders). For a same-first-voltage mod-p collection of arms, all relative first divided corrections are identical to zero mod p regardless of their exact jet diversity. In particular a first differing **exact** order \(m>2\) with common exact \(c_2\) cannot separate the old additive frequency by its first divided jet. A higher-order p-adic lift can still give new arithmetic, but it is not the existing one-character \(H\)-projector unless an exact further operator placement is proved.

This locates the missing hypothesis in the [low-order identification](https://github.com/Su-long-ai/math/blob/research/c01-global-endpoint-sum/checkpoints/c01-low-order-return-voltage-identification.md) and the conditional finite-field return moments: the characteristic-zero equality of two quantities is fine, but reduction of the physical coefficient itself in a native \(p\mid t\) cell is not multiplication by a unit unless the same common e has already been removed and residue diversity verified.

## 2. Cubic-order directions and order 10

Treat e temporarily as a formal level parameter, with \(K_i=e k_i\). Let \(r_i=A_{1,i}/B_i\), \(s_i=A_{2,i}/(3B_i)\), \(b_i=k_i/B_i\). Solve the exact edge equation order by order *in e*:
\[
 F_i(W)-W =
  e b_i g - e^2 r_i b_i^2 Wg^3
       + e^3\big[2r_i^2 b_i^3 W^2 g^5-s_i b_i^3 g^4\big]
       +O(e^4).
\]
For the two-direction decomposition write any such composite as
\[
      F(W)-W = e A g + e^2 B Wg^3
                 +e^3(UW^2g^5+V g^4)+O(e^4).
\]
If \(F\circ G\) is the ordered composition (unsubscripted letters of the two factors receive indices F,G), differentiation gives the exact composition laws
\[
\begin{aligned}
 A &= A_F+A_G,\\
 B &= B_F+B_G-2A_FA_G,\\
 U &= U_F+U_G-2A_FB_G+4A_FA_G^2-6B_FA_G,\\
 V &= V_F+V_G-A_FA_G^2+B_FA_G .
\end{aligned}
\]
Indeed \(g'=-2Wg^2\), \(g''=-2g^2+8W^2g^3\), and \((Wg^3)'=g^3-6W^2g^4\). This recovers the known second voltage \(c_5+c_2^2\); the point here is the two *different* shapes at cubic order. For each \(k\), the order-\(e^k\) correction begins at Laurent order \(3k-1\), then increases by even steps. One edge follows by induction from the recursion (quadratic term multiplied by \(Wg\), cubic by \(g\)); composition follows because \(m\) derivatives add \(m\) to the Laurent order and the \(m\) shifts remove \(m\) from the summed \(3k-1\) degrees. No order \(e^4\) term or higher contributes before \(W^{-11}\).

Consequently
\[
 \begin{split}
 c_2&=e A,\quad c_5=e^2 B,\\
 c_8+D_c^3c_2&=e^3(U+V),\\
 c_{10}-D_c^4c_2&=-D_c e^3(5U+4V).
 \end{split}                                                    \tag{2}
\]
All passive orders through 9 are already functions of \(c_2,c_5\), except \(c_8\): odd order 3 is absent, \(c_4=-D_c c_2\), \(c_6=D_c^2c_2\), \(c_7=-3D_c c_5\), and \(c_9=6D_c^2c_5\). But for \(D_c\ne0\), the two last lines of (2) are independent directions; a generic algebraic relation \(c_{10}=\Phi(c_2,c_5,c_8)\) fails.

For a concrete exact certificate, at the alternating real/rational shape \((B_1,L_1,B_2,L_2,B_3,L_3)=(1,1,2,1,3,1)\), \(K_i=(1,-1,1)\), \(D_c=1\), modular dual differentiation of the rational recursion gives
\[
\det\frac{\partial(c_2,c_5,c_8,c_{10})}
          {\partial(B_1,L_1,B_2,L_2)}=97\pmod{101},
\quad
\det\frac{\partial(c_2,c_5,c_8,c_{10},c_{11})}
          {\partial(B_1,L_1,B_2,L_2,B_3)}=61\pmod{101}.
\]
This prime 101 is only an exact polynomial-nonzero certificate for this rational shape calculation, not the native dividing p of (1). In particular the actual rational derivative ranks are at least four and five. The \(c_{11}\) derivative gives a direction independent of the first four displayed derivatives. For all sufficiently large generic real source \(W_0\), the derivative of the analytic all-unity target \(F(W_0)\) is therefore outside their span: in the quotient the first nonzero Laurent term cannot vanish identically, and the germs converge near infinity by the local implicit function theorem. The real implicit function theorem then fixes \(F(W_0)\), \(c_2,c_5,c_8\) while \(c_{10}\) varies. The differing order of two such algebraic shape composites is exactly 10 by the passive identities above. These are common-boundary real shape composites with the alternating level pattern, not a supplied population of literal integer-root-private arms at any selected p. If a stronger integer geometry rules such order out, it needs extra information not present in formal composition.

## 3. Finite actual path check with the original first prime

The [exact regression](../experiments/check_support_native_return_jet_quotients.js) also checks two real, internally root-private, common-boundary three-edge arms in the pure polynomial \(f(x)=x^3\). In literal traversal order \((X,Y,A,B)\), they are
\[
\begin{split}
 &(102,23,54,58),\ (23,104,78,72),\ (104,81,123,113),\\
 &(102,15,6,36),\ (15,120,93,45),\ (120,81,3,57).
\end{split}
\]
Both use the actual alternating level pattern \((1011393,-1011393,1011393)\); \(p=47\) is a genuine divisor of exact order one, and all physical shape denominators and within-edge derivative residues are units/clean. The two exact rational first quotients have the same residue, but the actual \(c_5/e^2\) residues differ. This is a counterexample to recovering the second divided coefficient from the old first modular coordinate on a literal common-boundary pair. It does not assert a common rational \(c_2\), the entire pair's global derivative injectivity, equality of its multiplicative B09 labels, or an excessive family. The fixed-level signed orientations are essential and are tested directly.

The residue argument keeps the old frequency rather than silently replacing it. A new second-depth selector, or real original operator transversality that pays it without a new character, is still needed for the higher-return contribution.
