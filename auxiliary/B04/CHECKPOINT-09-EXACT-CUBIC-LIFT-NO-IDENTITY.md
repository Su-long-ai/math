# B04 checkpoint 09 — exact cubic lift kills the only characteristic-zero identity branch

**Status: exact \(\mathbf Q\)-level no-identity proof for the checkpoint 07 physical \(C_4\).** The modular conic test is now lifted to the exact integer score equation. The exact lift is a \((3,3)\) correspondence, not a conic: the nonzero common level \(t\) leaves an additional leading branch \(\mu=1\). The other 80 branch tuples are excluded by an exact degree-nine pair-product gcd; the sole all-\(\mu=1\) branch is broken by a nonzero \(W^{-2}\) coefficient. This closes the modular-to-integer gap for this concrete cycle.

## 1. Exact rational shapes and the lifted score correspondence

Keep the same four native records and exact selectors from checkpoint 07:
\[
P(X)=X^3+X,\quad
(p,t,g_0,h_0,T,\eta)=(43,-34228,1,1,-34228,-1).
\]
For a native edge \((D,C,A,B)\), put
\[
w=D,\quad z=C,\quad x=A,\quad y=B,\quad
r=z-w,\quad
\alpha=\frac{x-y}{r},\quad L=\frac{y-w}{r}.
\]
These are now the **exact rational** shape parameters, not their residues modulo \(43\):
\[
(\alpha_i,L_i)=
\left(-\frac9{20},\frac3{20}\right),
\left(\frac7{24},\frac7{24}\right),
\left(-\frac38,\frac34\right),
\left(-\frac{19}{4},\frac14\right).
\]

Set
\[
A_1=(L+\alpha)^2-L^2-1,\qquad
A_2=(L+\alpha)^3-L^3-1,
\]
\[
W=3aw+b,\qquad \Delta=3ar,\qquad D_c=3ac-b^2
\]
for \(P(X)=aX^3+bX^2+cX+d\). Expanding the **exact** score identity
\[
P(x)-P(y)-P(z)+P(w)=t
\]
gives
\[
\boxed{
A_2\Delta^3+3A_1W\Delta^2
+3(\alpha-1)(W^2+D_c)\Delta
=27a^2t.
}
\tag{1}
\]
For \(P=X^3+X\), \(a=1,D_c=3\). Direct substitution verifies (1) on all four integer records.

Equation (1) is a genuine rational algebraic correspondence. After homogenization it has bidegree \((3,3)\) in \((W,W')\), where \(W'=W+\Delta\). Since \(43\mid t\) and each physical \(\Delta=3(C-D)\) is a \(43\)-unit, its reduction modulo \(43\), after division by \(\Delta\), is exactly the B04 quadratic switch conic from checkpoint 07. Over \(\mathbf Q\), however, \(t\ne0\), so the factor \(\Delta\) cannot be discarded.

## 2. Three leading branches per edge

At infinity, write \(W'=\mu W+o(W)\), so \(\Delta=(\mu-1)W+o(W)\). The leading equation from (1) is
\[
\boxed{
(\mu-1)Q_i(\mu)=0,\qquad
Q_i(\mu)=A_{2,i}(\mu-1)^2+3A_{1,i}(\mu-1)+3(\alpha_i-1).
}
\tag{2}
\]
Thus the exact cubic lift has three leading branches on each edge: the two nontrivial roots of \(Q_i\), plus the extra branch \(\mu=1\). All three are simple on this witness.

For reference, the monic quadratic root sums/products are
\[
(S_i,P_i)=
\left(-\frac{5894}{8243},\frac{20663}{8243}\right),
\left(-\frac{8042}{11423},\frac{9911}{11423}\right),
\]
\[
\left(-\frac{782}{701},\frac{629}{701}\right),
\left(\frac{15478}{5897},\frac{10685}{5897}\right),
\]
where \(Q_i(\mu)/A_{2,i}=\mu^2-S_i\mu+P_i\).

For the inverse/native/inverse/native traversal, the total leading multiplier is
\[
M=\mu_1^{-1}\mu_2\mu_3^{-1}\mu_4.
\]
Therefore \(M=1\) precisely when the product of one leading root from edges \(1,3\) equals the product of one leading root from edges \(2,4\).

## 3. Exact degree-nine pair-product gcd

Let \(\Pi^{(2)}_{ij}\) be the quartic from checkpoint 08, whose roots are the four products of the two nontrivial roots of \(Q_i,Q_j\). Including the exact extra root \(\mu=1\), the full nine-product polynomial is
\[
\boxed{
\widehat\Pi_{ij}(z)
=(z-1)Q_i(z)Q_j(z)\Pi^{(2)}_{ij}(z),
}
\tag{3}
\]
where the \(Q_i\) are taken monic. Its roots are exactly all products of one of the three leading branches on edge \(i\) and one on edge \(j\).

Exact rational polynomial arithmetic gives
\[
\boxed{
\gcd_{\mathbf Q[z]}
\bigl(\widehat\Pi_{13},\widehat\Pi_{24}\bigr)=z-1.
}
\tag{4}
\]
Also \(Q_i(1)\ne0\) for every \(i\), and
\[
\Pi^{(2)}_{13}(1)\ne0,\qquad
\Pi^{(2)}_{24}(1)\ne0.
\]
Hence the common product \(z=1\) has only one lift on each side: both selected multipliers are \(1\). Consequently, among all
\[
3^4=81
\]
leading branch tuples, the **only** one with \(M=1\) is
\[
\boxed{(\mu_1,\mu_2,\mu_3,\mu_4)=(1,1,1,1).}
\]
In particular, the modular \(M=1\) branch \((20,4,33,36)\) from checkpoint 07 does not lift to a characteristic-zero nontrivial-branch resonance.

## 4. The all-\(\mu=1\) branch is broken by the exact level

For the extra branch \(\mu=1\), equation (1) has \(\Delta=o(W)\). Its first nonzero term is obtained directly from the exact constant on the right:
\[
\boxed{
W'=W+\frac{\delta_i}{W^2}+O(W^{-4}),
\qquad
\delta_i=\frac{9a^2t}{\alpha_i-1}.
}
\tag{5}
\]
The inverse branch has coefficient \(-\delta_i\). Thus the four-edge composite has
\[
W_4=W_0+
\frac{-\delta_1+\delta_2-\delta_3+\delta_4}{W_0^2}
+O(W_0^{-3}).
\]
For the four exact rational shapes,
\[
(\delta_1,\delta_2,\delta_3,\delta_4)
=
\left(
\frac{6161040}{29},
\frac{7393248}{17},
\frac{2464416}{11},
\frac{1232208}{23}
\right),
\]
and
\[
\boxed{
-\delta_1+\delta_2-\delta_3+\delta_4
=\frac{6483878496}{124729}\ne0.
}
\tag{6}
\]
So the only possible \(M=1\) branch is also nonidentity, now at the exact \(W^{-2}\) coefficient. No branch of the exact cubic cycle can be the identity; the composite has **no identity component over \(\mathbf Q\)**.

As an independent finite-point check, implicit differentiation of the four exact cubic correspondences at the physical integer cycle gives the return derivative
\[
\boxed{
\frac{2569818270805357}{689277897337}\ne1.
}
\]

## 5. Exact fixed-cycle bound

Each exact edge correspondence is bidegree \((3,3)\). For four correspondences arranged in a cycle, the multihomogeneous intersection number is
\[
3^4\,[h_1h_2h_3h_4]
(h_1+h_2)(h_2+h_3)(h_3+h_4)(h_4+h_1)
=2\cdot3^4.
\]
Since the composite has no identity component, the fixed-shape exact cycle system is zero-dimensional and has at most
\[
\boxed{162}
\]
geometric closed root cycles, counted with multiplicity.

## 6. Why this resolves the previous lift gap, and what remains

Checkpoint 08's quartic resultant was only a congruence modulo \(p\), so it could not be fed directly into the integer tracker. Equation (1) retains the exact nonzero \(t\), and the new \(\mu=1\) branch plus its \(W^{-2}\) coefficient is precisely the information lost by reducing and dividing by \(\Delta\). For this concrete selector cell, the all-branch identity test is now an exact \(\mathbf Q\)-calculation.

The general C4 criterion suggested by this example is:
1. form the exact degree-nine pair-product polynomials \(\widehat\Pi_{13},\widehat\Pi_{24}\);
2. if their gcd is only \(z-1\), the only possible \(M=1\) branch is all \(\mu_i=1\);
3. test the exact alternating coefficient
\[
9a^2t\left(
-\frac1{\alpha_1-1}
+\frac1{\alpha_2-1}
-\frac1{\alpha_3-1}
+\frac1{\alpha_4-1}
\right).
\]
If it is nonzero, the exact C4 composite has no identity component.

This is still one finite cycle, not a positive-proportion theorem or an aggregate \(1/N_g\)-weighted saving. The next target is to pull the two exact exceptional conditions (extra common roots of \(\widehat\Pi_{13},\widehat\Pi_{24}\), or vanishing of the alternating \(W^{-2}\) coefficient) back to actual integer gap variables, factor them, verify the rooted tracker hypotheses, and count them across a genuine maximal-band selector cell. Keep the exact \(t,T,\eta\), physical roots, and integer \(\Omega\); do not replace exact equalities by modular congruences.
