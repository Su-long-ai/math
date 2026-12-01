# Entire cubic eighth moment on an arbitrarily translated separated comb

Fix an integer cubic \(P\) and integers \(d,J,H\ge1\) with \(H<d\), and let \(0\le r<d\) be an arbitrary **specified** integer residue. Let \(A\) be any \(n\)-element subset of
\[
 \{\,r+dj+u:1\le j\le J,\ 1\le u\le H\,\},
\]
and let \(M\) bound the polynomial height of these parameters, as usual. For arbitrary weights of modulus at most one, the full scalar eighth moment satisfies
\[
 E_8(P,A)\ll_{P,\epsilon}
 M^\epsilon n^4 J^2
 \left(1+\frac{J^2H}{d}\right)^{2/3}
 \left(1+\frac{H^2}{dJ}\right)
 \left(1+\frac{H^3}{dJ}\right)^{1/3}. \tag{1}
\]
No congruence or Diophantine condition is imposed on \(r\); in particular this estimate does not require the absolute low-digit carry ranges to be short.

At critical \(dJ\asymp n^2\), take \(J\asymp n^{1/3}\), \(H\asymp n\), \(d\asymp n^{5/3}\). The displayed bound is \(M^\epsilon n^5\) on *every* actual \(n\)-point subset of the specified translated comb, whose box has \(\asymp n^{4/3}\) available positions. The \(J\) windows are well separated: they span the macro scale while each window has width only \(O(n)\). There is no parameter averaging.

## 1. Uniform short-row moments

Group the row indices dyadically into \(L\le j<2L\), and write \(C_j=r+dj\asymp dL\). For one row \(B_j\subset[1,H]\) with \(m_j\) actual indices define \(F_j(\alpha)=\sum_{u\in B_j}w_{r+dj+u}e(\alpha P(C_j+u))\). Write
\[
 \mathcal J_1(L)=1+\frac{H^2}{dL},\qquad
 \mathcal J_2(L)=1+\frac{H^3}{dL}.
\]
For a zero scalar defect between two tuples in this row, its signed first power defect has \(O_P(\mathcal J_1(L))\) possibilities by Taylor expansion at \(C_j\): the first phase coefficient is of size \(\asymp_P C_j^2\) and the remaining terms have size \(O_P(C_j H^2)\) because \(H<d\le C_j\). Given the first defect, the second has \(O_P(\mathcal J_2(L))\) possibilities, and the third is determined. The finitely bounded macro centers where the derivative comparisons fail involve only \(O_P(1)\) indices since \(H<d\le C_j\), so they are absorbed in the constants.

Each fixed first defect in the sixth moment costs \(M^\epsilon m_j^3\), by the joint sixth moment for \((u,P(C_j+u))\) and the bound of any Fourier coefficient of its nonnegative sixth power by the zero coefficient. One elementary proof of the joint sixth is to fix the ordinary sum \(s\) and cubic-polynomial sum \(v\) of a triple. Newton's identities determine the product \(\prod_{\nu=1}^3(K-u_\nu)\), where \(K=s+2c_2/(3c_3)\) and \(c_2,c_3\) are the quadratic and cubic coefficients of \(P(C_j+u)\). After denominator clearance a nonzero product has divisor-many triples. If it vanishes, one root equals \(K\) and the other two have prescribed sum, giving \(O(m_j)\) triples for each of at most \(m_j\) eligible values of \(s\); this also contributes \(O(m_j^3)\) to the homogeneous moment.

Each given vector in the twelfth moment costs \(M^\epsilon m_j^6\), by the weighted critical cubic moment-curve bound and the same fixed-coefficient argument. Consequently
\[
 E_6(F_j)\ll M^\epsilon m_j^3\mathcal J_1(L),\qquad
 E_{12}(F_j)\ll M^\epsilon m_j^6\mathcal J_1(L)\mathcal J_2(L).
\]
From \(E_8(F_j)^3\le E_6(F_j)^2 E_{12}(F_j)\) we get
\[
 E_8(F_j)\ll M^\epsilon m_j^4\mathcal J_1(L)\mathcal J_2(L)^{1/3}. \tag{2}
\]
The weighted three-phase input is [Wooley, Nested efficient congruencing, Theorem 1.1 and (12.6)](https://arxiv.org/abs/1708.01220).

## 2. Outer moment apertures replace arithmetic carries

For a true original collision involving only this dyadic group, the variation of each \(P(C_j+u)\) from \(P(C_j)\) is \(O_P((dL)^2H)\), by the mean-value theorem. Its ordered row tuple therefore satisfies
\[
 \left|\sum_{i=1}^8\sigma_i P(r+dj_i)/d^3\right|\ll_P L^2H/d . \tag{3}
\]
This necessary real aperture is independent of the residue placement. The normalized center polynomial on the left is a cubic in \(j\) with nonzero fixed leading coefficient \(a\). In terms of the ordinary, quadratic and cubic signed defects \((s_1,s_2,s_3)\) of the row indices, the first two labels range over \(O_P(L)\) and \(O_P(L^2)\) integers. Given \(s_1,s_2\), (3) allows only \(O_P(1+L^2H/d)\) possible \(s_3\) integers. Thus the compatible set \(\mathcal V\) of outer moment labels obeys
\[
 |\mathcal V|\ll_P L^3(1+L^2H/d).
\]
This is just an upper bound for possible vectors; no assertion that all are realized is needed. Indeed even at aperture of constant radius, the lattice-box test alone cannot improve this by a power: for any small fixed fraction of the \(O(L)\)-by-\(O(L^2)\) label box, the nearest third integer lies in the aperture of radius \(|a|/2\) and still satisfies \(|s_3|\ll L^3\), since the other normalized center coefficients are uniformly bounded for \(0\le r<d\).

Let \(W_j=\|F_j\|_8\). In the eighth-power expansion of the block sum, every incompatible row tuple has zero integral by exact Fourier orthogonality on the original physical scores. Each compatible row tuple costs at most \(\prod_i W_{j_i}\) by Hölder. To sum these products, put
\[
 G(\boldsymbol\alpha)=\sum_{L\le j<2L}W_j e(\alpha_1 j+\alpha_2 j^2+\alpha_3 j^3).
\]
The compatible weighted sum is exactly the sum of the nonnegative coefficients of \(|G|^8\) at the labels in \(\mathcal V\). Hausdorff–Young followed by the weighted critical twelfth moment gives
\[
 \big\|\widehat{|G|^8}\big\|_{\ell^3}
 \le \big\||G|^8\big\|_{3/2}
 = E_{12}(G)^{2/3}
 \ll M^\epsilon\left(\sum_j W_j^2\right)^4.
\]
Hölder in label space costs only \(|\mathcal V|^{2/3}\). Inserting (2) proves the block bound
\[
 E_8\!\left(\sum_{L\le j<2L}F_j\right)
 \ll M^\epsilon n_L^4 L^2
 (1+L^2H/d)^{2/3}
 (1+H^2/(dL))(1+H^3/(dL))^{1/3}.
\]
The multiplier is increasing in \(L\): apart from its increasing aperture factor it equals \(L^{2/3}(L+H^2/d)(L+H^3/d)^{1/3}\). Combining the logarithmically many dyadic groups by Minkowski and \(\sum_Ln_L^{1/2}\le O((\log(2J))^{1/2}n^{1/2})\) proves (1).

## 3. Exact real-shift version and the numeric frontier

If real roots rather than integers are intended, (1) remains valid for the **exact** collision count, equivalently the Bohr mean, not for raw integration on \([0,1]\) of noninteger frequencies. Use the compact dual torus of the finitely generated additive subgroup of \(\mathbb R\) spanned by \(1,r,r^2\), with the common constant \(P(r)\) removed. Exact scalar equality is characterized by its orthogonality. If \(C_j\) is irrational then the joint homogeneous constraint \(h_1=0\) forces \(h_2=h_3=0\) since \(3aC_j+b\) is irrational and \(a\) is nonzero integral. The joint sixth is then immediately a full cubic vector moment. If \(C_j\) is rational with otherwise unbounded denominator, either there are no nonzero local moment defects (so the diagonal vector bound is already valid), or \(C_j\) is a rational root of the nonzero quadratic obtained by expanding a nonzero local defect. That quadratic has polynomial-height coefficients, and the rational root theorem bounds the denominator; the Newton product proof applies. In particular when \(1,r,r^2\) are linearly independent there is a stronger diagonal bound \(M^\epsilon n^4\), directly by comparing coefficients on all physical integer indices \(dj+u\).

Write \(J=n^\beta,H=n^\gamma,dJ\asymp n^2\). The sufficient budget is
\[
 2\beta+\frac23(3\beta+\gamma-2)_+
       +(2\gamma-2)_++\frac13(3\gamma-2)_+\le1.
\]
Its largest box exponent \(\beta+\gamma\) is \(4/3\), attained at \((\beta,\gamma)=(1/3,1)\), and balanced sparse boxes beyond exponent one are not implied by this argument. The aligned carry theorem may do better on balanced sides: its smaller scalar digit factor exploits actual modular alignment, which (1) deliberately does not use. The present argument does not imply that an arbitrary unstructured \(A\) is covered by a small number of translated combs.

## 4. Additional range for low-height placement

If \(\theta=r/d\) is within \(O(H/d)\) of \(s/q\), with \(q\ge1\) of polynomial height, replace the normalized center polynomial in (3) by \(a(j+s/q)^3\). The perturbation is \(O_P(L^2H/d)\), including the lower original coefficients. Multiply by \(q^3\); all signed differences of \(a(qj+s)^3\) are divisible by \(q\), hence there are only \(O_P(1+q^2 L^2H/d)\) compatible integer levels after division. Weighted Hughes–Wooley applied to this polynomial-height cubic bounds the outer sum at each exact level by \(M^\epsilon L(\sum_j W_j^2)^4\). The coefficient-uniform proof is the same fixed polynomial-difference and fixed equal-sum divisor argument as in the aligned comb audit. As a result one may replace the outer factor \(J^2(1+J^2H/d)^{2/3}\) in (1) by the minimum of itself and \(J(1+q^2J^2H/d)\). At fixed \(q\), \(H\asymp n\), \(J\asymp n^{5/12}\), \(d\asymp n^{19/12}\), this pays box volume \(n^{17/12}\). This additional regime is not an estimate for unrestricted residues; only (1) has that scope.
