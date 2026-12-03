# Support — short literal affine lifts of the mixed two-shore code

**PROVED exact-lift cut, not a modular affine-plane estimate.** For two distinct genuinely quadratic shore labels one has a uniform \(M^{1/3+\epsilon}n^4\) positive count on the same nonzero integer carry and one exact auxiliary difference. This gives polynomial-sized short lift windows at critical height. Large unstructured integer lifts of a modular plane remain outside this cut.

Let \(P\) be a fixed integral cubic, or a bounded-degree primitive coefficient representative of polynomial height in \(M\) on the repository's usual uniform two-phase source. Let \(A\subset[1,M]\), \(n=|A|\), and \(Q_+,Q_-\) be any specified quadratic polynomials with **nonzero quadratic coefficient** (integer after clearing shared denominators). They may have different linear and quadratic terms on the two shores. For \(e=(x,y,z,w)\), write \(U=(x,w)\), \(V=(y,z)\), and
\[
 t_e=T(U)-T(V),\qquad
 L_e=T_{Q_+}(U)+T_{Q_-}(V)+bT(U),
\]
with \(T(U)=P(x)+P(w)\), \(T_Q(U)=Q(x)+Q(w)\), and \(b\) any fixed integer after clearing denominators. This includes the genuine affine difference-plane lifts \(L=A_2-a A_1-b_1 C_{\mathbb Z}\) with \(a\ne0\), where \(C_{\mathbb Z}=T(U)\). No signed residue replacement is made in defining \(L\).

## 1. The two true phases give a sub-fifth exact diagonal

Set \(S_Q(\alpha,\beta)=\sum_{u\in A}e(\alpha P(u)+\beta Q(u))\).
The standard arbitrary-support two-phase sixth bound
\(\int |S_Q|^6\ll M^\epsilon n^3\)
applies since \(P,Q\) have different degrees and nonzero Wronskian. For drifting coefficients use the uniform-height version in [uniform moment defects](https://github.com/Su-long-ai/math/blob/main/notes/uniform-moment-defect-plane.md), obtained from [Wooley's Theorem 11.1 and §12](https://arxiv.org/pdf/1708.01220), rather than suppressing fixed-coefficient constants. Also
\[
 \int_{\mathbb T^2}|S_Q|^{12}\ll M^{1+\epsilon}n^6.
\]
Indeed these solutions have true defect constraints \(P\cdot(h_1,h_2,h_3)=Q\cdot(h_1,h_2,h_3)=0\). Once the literal first moment \(h_1\) is fixed there is at most one pair \(h_2,h_3\) passing the degree-two and degree-three equations, and there are \(O(M)\) first-moment values. Their weighted positive counts are individual Fourier coefficients of the whole \((x,x^2,x^3)\) twelfth integrand and bounded by its zero coefficient \(M^\epsilon n^6\) by the weighted Vinogradov mean estimate, e.g. [efficient congruencing](https://arxiv.org/abs/1708.01220) or [decoupling](https://annals.math.princeton.edu/wp-content/uploads/annals-v184-n2-p07-p.pdf). This argument is uniform in the auxiliary coefficients (the degree pivots only need be nonzero). It does not use a sharp unweighted interval bound as though it applied to sparse \(A\).

Interpolating the **moments** gives
\[
 J_8(P,Q)\le J_6(P,Q)^{2/3}J_{12}(P,Q)^{1/3}
             \ll M^{1/3+\epsilon}n^4.                         \tag{1}
\]
If both actual records have the same \(t,L\), their count over the full physical four-root domain is the integral of
\[
 |S_{Q_+}(\alpha+b\beta,\beta)|^4\,
 |S_{Q_-}(-\alpha,\beta)|^4
\]
on the actual full two-frequency torus. Its Cauchy bound is the geometric mean of the two \(J_8\)'s in (1), as both linear torus maps preserve Haar probability. Defining \(L\) with a shared denominator cleared simultaneously simply incorporates nonzero integer scalars in \(Q_\pm\) and \(b\); the same proof applies. All additional physical masks can be removed for this positive upper.

## 2. Actual short lift windows per marked cell

Let \(m_t(L)\) count full actual records at these two literal values. For each specified exact shift \(v\),
\(\sum_L m_t(L)m_t(L+v)\le\sum_L m_t(L)^2\).
Thus any menu of at most \(K\) **integer** offsets at each \(t\) costs
\(O(K M^{1/3+\epsilon}n^4)\). This also holds if offsets may vary per actual cell \((p,q,t)\) provided the genuine nonzero integer marks of each counted octuple have bounded multiplicity, or, with an extra factor, if an upper bound \(K\) is supplied for the union of all allowed offsets per \(t\). With a bounded-multiplicity labeling but different offsets at every label, one needs additionally bounded **label copies per \(t\)** or a weighted control of the allocated cells; one cannot use the bound for a literal pair merely to add infinitely many distinct offset conditions. In the ordinary native \(p\mid t\ne0\) supplier, \(p\) already has bounded choices per \(t\); in any additional q-dividing-\(t\) bank this remains true. If \(q\) instead marks the **different** shift \(h\), a \((p,q,t)\)-dependent offset menu is not automatically of this type; apply a common per-\(t\) menu or pay the total union size, rather than conflating the two native filters.

For example if the same exact labels supply \(\Delta L\equiv d\bmod p\) and a true \(\Delta L\) window of relative length \(W\) around any predicted integer center, then each such interval offers only \(O(1+W/p)\) actual integer offsets. If additionally \(r\mid\Delta L\) for a true independently verified positional modulus coprime to \(p\), the step is \(p r\). Thus for \(M\asymp n^2\) a total menu of \(n^{1/3-o(1)}\) exact lifts is at fifth scale; a genuinely shorter one gives a fixed-power saving. All coefficients \(Q_\pm,b\) must be common to the chosen estimate (a finite or other charged list is allowed); adversarially changing them for each actual \(t\) is not a consequence of (1). The result says a high-mass modular affine-plane sector, if it exists, needs many **large literal lift alternatives**, not that positive modular mass itself is small.

## Regression

Run [support-exact-mixed-affine-plane.js](../experiments/support-exact-mixed-affine-plane.js). The fixture uses a nonpure cubic, a physical quadratic potential, and exact integer \(L,t\) histograms; the \(t\)-dependent literal shift count is bounded by their actual diagonal, and mixed signs in the two torus coefficients are checked. It does not test or imply any modular-to-exact conversion.
