# A01 four-state split-distance completion has a bounded true (C,g) fibre

This concerns the original difference-code push, not an absolute two-state product of potentials. See [the signed occupancy note](support-signed-four-state-alternate-occupancy.md) for the Fourier ordering and axis correction.

Let \(P=aX^3+bX^2+cX+d\) over the good prime field \(p\nmid6a\), \(T(x,y)=P(x)+P(y)\), \(\Phi(x,y)=3a(x^2+y^2)+2b(x+y)\). Assume actual roots inject modulo \(p\). For every prescribed \(C,g,A_0,B_0,k\) (in particular for \(k\ne0\)), the number of actual ordered four-root states satisfying
\[
 T(x,w)=T(y,z)=C,\quad g=P(x)-P(y),\qquad
 (\Phi(x,w)-A_0)(\Phi(y,z)-B_0)=k
\]
is at most \(108\cdot3^4\), uniformly in all coefficient heights, and without requiring a nonvanishing Jacobian. Any auxiliary exclusions only reduce this number.

Indeed put \(t=P(x)\), so the four cubic inputs have scores
\[
 t,\quad t-g,\quad C-t+g,\quad C-t
\]
in order \(x,y,z,w\). Over the splitting field of the four cubics over \(\overline{\mathbb F}_p(t)\), take the product over all \(3^4\) independent root choices of
\[
 (\Phi(x,w)-A_0)(\Phi(y,z)-B_0)-k.
\]
This product is a polynomial in \(t\): it is separately symmetric in each of the four root lists, and their elementary symmetric functions are polynomials in \(t\), since the leading coefficient \(a\) is a fixed unit. Specializing at any field value of \(t\) gives the corresponding product of the four actual lists counted with multiplicity, including inseparable specializations. One true completion makes it zero.

For a rigorous leading-degree check put \(t=\pi^{-3}\) formally at infinity. A root \(u\) of \(P(u)=\epsilon t+\beta\), \(\epsilon=\pm1\), satisfies
\[
 u=\pi^{-1}\big(\epsilon a^{-1/3}\zeta+O(\pi)\big),\qquad \zeta^3=1 .
\]
This is the elementary formal implicit-root recursion for \(\pi^3P(u)=\epsilon+\beta\pi^3\) in the variable \(\pi u\), whose residue root is simple. Each chosen \(\Phi\)-pair therefore has pole order two, with a nonzero leading coefficient proportional to \(\zeta^2+\zeta'^2\). The sum cannot vanish: a ratio of cube roots of unity cannot be \(-1\) in characteristic different from two. Hence every displayed factor has pole order four irrespective of the constant subtractions. Their product has pole order \(324\) in \(\pi\), exactly degree \(108\) in \(t\), so is nonzero. At each of its at most 108 roots there are at most \(3^4\) actual ordered quartets.

## A genuine rooted rare-row inverse in the original operator

Fix an actual reference state \(e\), and output difference-code label \((\tau,k)\), \(k\ne0\). In the second state \(C'=C(e)+\tau\) is fixed, and the displayed product relation uses \(A_0=A(e), B_0=B(e)\). Thus each original target row \(g'\) contains only \(O(1)\) compatible actual states. At original dyadic row size \(N_{g'}\asymp G\), any menu of \(J\) such original rows costs \(O(J/(n^2G))\) at this true conditional output, with no constraint on how the menu is predicted from \(e,\tau,k\). This is a statement within the four-state autocorrelation, correctly fixing one of its two states first.

Conversely, if one original signed subinput of total variation \(\le1\) is paired with a target signed block at \(N_{g'}\asymp G\), and a raw joint output has modulus \(\ge n^{-2+\epsilon}\), then some actual reference state sees \(\gg G n^\epsilon\) **different original target rows** at those exact two modular difference-code labels. The same conclusion follows from a squared output norm excess \(\ge n^{-2+\epsilon}\), because the raw output has \(\ell^1\) norm at most one. If the excess is given for the centered dual-axis projection instead, the exact axis correction has squared norm \(O(p^{-1})=n^{-2+o(1)}\) at the native prime, so the raw conclusion follows after a constant adjustment. This rules out any subpower prediction menu in that scenario and retains the old \(1/N_{g'}\) in the quantitative threshold \(G n^\epsilon\).

This does **not** bound the union of target rows for a fixed external difference code, prove that an arbitrary exact-lift reservoir has a short menu, or claim a main theorem. The harmless two-state full Gram's all-row linearity does not imply the necessary original four-state weighted upper. A potentially useful successor is an arithmetic obstruction to a large target-row fan on an actual exact-lift-conditioned palette, not another absolute-\(C,K\) bound.

[Exact regression](../experiments/check_support_split_product_original_row.js) computes the 81-dimensional determinant over two prime fields (pure and general cubic), verifies true specializations and the nonzero 108th, vanishing 109th finite differences.
