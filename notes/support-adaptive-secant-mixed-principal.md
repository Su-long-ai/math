# A true adaptive mixed secant word has a full lower in its principal coefficient

This is an explicit physical example *inside* the one-label original secant source: both additive and multiplicative characters are nonprincipal, the original marking prime and original positive row weights are kept, and the mixed word has an original-scale lower. Nonetheless the lower is the exact **two-coordinate constant Fourier coefficient**. After deleting that one coefficient, its ordinary common-label/common-shift RMS is power-small. It is not a statement about the different literal B09 \(H,V\) word.

Use the same actual live row rosters and \(q\)-bank as in [the decorated unit-shift theorem](support-decorated-secant-unit-shift.md). For true \(E,F\), let
\[
 S=d_E-d_F,\qquad R=\rho_E-\rho_F,\qquad T=R+\lambda S.
\]
Modulo the original measuring \(q\), the positive projector is \(T=0\); the row denominators are already units. Where \(S\ne0\bmod q\), this is the actual projective mark and \(\Theta=R/S\) is the literal exact secant reduced modulo the same \(q\). Dropping \(S=0\) *within the original marked edges* is precisely the basepoint deletion, at its original \(E_q(Z)\) cost (including exact coincidences as already budgeted). No different pair arrangement or new row is involved.

For each \(q\) fix \(\xi\ne0\) and a nonprincipal \(\chi\bmod q\), extended by zero. Define the finite mixed word on the original state pair
\[
 K_{q,a}(S,T)=1_{S\ne0}\,e_q(\xi T/S)\,\overline{\chi(a)}\,\chi(a+T),
 \qquad a\in\mathbb F_q.
 \tag{1}
\]
It is genuinely \(\lambda\)-adaptive: \(e_q(\xi T/S)=e_q(\xi\Theta)e_q(\xi\lambda)\) on the old two-coordinate unit domain. On the actual original marked edge and any \(a\ne0\), (1) is exactly \(1\). In particular it is not zero like \(\chi(N_\lambda)\) at its own old prime.

## 1. An exact finite upper, with its genuine principal value

If \(a\ne0\), summing first over \(S\) gives
\[
 \widehat K_{q,a}(0,0)=q.
 \tag{2}
\]
Indeed \(\sum_{S\ne0}e_q(\xi T/S)\) is \(q-1\) at \(T=0\) and \(-1\) otherwise; \(\sum_T\chi(a+T)=0\). Thus the **actual constant Fourier component** of (1) on the complete two-coordinate plane is exactly the function \(1/q\), at every \(a\ne0\), despite both constituent characters being nonprincipal. At \(a=0\) the whole word is zero. The shear from \((S,R)\) to \((S,T)\) preserves the constant Fourier line.

For completeness the entire complete-plane convolution norm is \(O(q)\), uniformly in the allowed \(\xi,\chi,a\). Use additive Fourier signs \(+\alpha S+\beta T\). The Gauss sum in \(T\) factors the transform as
\[
 \overline{\chi(a)}\,G(\chi)\,e_q(-a\beta)
 \sum_{\substack{S\ne0\\\beta+\xi/S\ne0}}
 \overline{\chi(\beta+\xi/S)}
 e_q\!\left(\alpha S-\frac{a\xi}{S}\right).
\]
The initial factor has modulus \(\sqrt q\). The remaining complete rational character sum is \(O(\sqrt q)\) by the curve trace bound from [Deligne, *La conjecture de Weil II*, Theorem 3.3.1](https://archive.numdam.org/articles/10.1007/BF02684780/): its bounded-conductor rank-one sheaf is the product of a tame character with an Artin–Schreier phase having a simple pole at \(S=0\), since \(a\xi\ne0\). It is geometrically nontrivial because the wild ramification there cannot cancel with the tame factor, so there is no \(H_c^2\) term; the finite omitted points and the Euler-characteristic bound are uniform. This argument includes \(\alpha=0\), \(\beta=0\), and quadratic \(\chi\). Hence (2) actually occurs at the natural ambient operator scale. When compressed onto true physical rows with factorized row masks the corresponding weighted norm is bounded by \(O(q\max_Z\sum_{E:Z_E=Z\bmod q}b_E)\). Arbitrary further pair masks are not free in this **pointwise** norm estimate; below the RMS estimate does allow them via fixed decorations.

## 2. Actual original positive transfer, exactly to the constant coefficient

Take any fixed complex decoration \(M_q^0(E,F)\), of modulus at most one and independent of \(\lambda,a\), including static physical pair masks and \(S\ne0\bmod q\) if desired. Use the same original eligible product weights throughout. Let
\[
 L_q=\sum_{E,F}b_Eb_F M_q^0(E,F),\quad
 M_q(E,F)=1_{S\ne0}M_q^0(E,F)e_q(\xi R/S),\quad
 A_q=\sum_{E,F} b_Eb_F M_q(E,F),
\]
and let \(c^0_{q,\lambda}(0)\) be the original \(T=0,S\ne0\) mass with decoration \(M_q^0\). From the one-shift Jacobi identity,
\[
 \mathbb E_{a\bmod q}\sum_{E,F} b_Eb_F M_q^0 K_{q,a}(S,T)
   =c^0_{q,\lambda}(0)- e_q(\xi\lambda)A_q/q .
 \tag{3}
\]
In particular **when \(M_q^0=1\)**, for every legitimate common large \(\lambda\), \(\sum_q c^0_{q,\lambda}(0)\gg B^2/L\) on the original hard roster: ordinary positive Cauchy gives this before the \(S=0\) cut, and the cut costs only the already paid two-coordinate point-energy. Averaging \(\lambda\) cancels the second term of (3) exactly in every residue field, and its aggregate RMS for a single polynomially long global interval is \(O(B^2/\sqrt P)\) up to the two-prime CRT error. Thus for typical such \(\lambda\), (3) genuinely carries the original positive exponent by an uncensored mixed word with **both** nonprincipal constituents. The assertion is not just that its terms at original \(T=0\) happen to be one.

However from (2) its true principal contribution to (3) is
\[
             \sum_q (q-1)L_q/q^2 ,
\]
again of the same original scale when \(M_q^0=1\). A change from the old appearance of a principal character to a product of nonprincipal factors has merely moved, not removed, its actual constant Fourier mode.

## 3. The real centered mixed word, including fixed old decorations

Subtract \(1_{a\ne0}/q\) from (1) on the full native difference plane, and keep \(M_q^0\) outside that subtraction. The \(a\)-mean of the centered weighted scalar is exactly
\[
 \left(c^0_{q,\lambda}(0)-\frac{L_{q,S\ne0}}q\right)
  -\frac{e_q(\xi\lambda)A_q}q
  -\frac{L_{q,S=0}}q+\frac{L_q}{q^2},
 \qquad L_{q,*}=\sum_{(E,F):*} b_Eb_F M_q^0(E,F).
 \tag{4}
\]
The first term is the previously controlled actual decorated centered projector, with the fixed \(S\ne0\) mask. The second is controlled in aggregate RMS by CRT (mean zero over each \(\lambda\bmod q\) and squared norms \(\ll B^4/q^2\)). The third in absolute value is paid by \(\sum E_q(d)/q\) from the earlier exact-\(d\)/nonzero-difference argument. The last is negligible at this bank scale. Thus the \(a\)-mean itself is power-small in aggregate \(L^2_\lambda\).

For the \(a\)-variance of the original term write it as
\[
 e_q(\xi\lambda)\,\overline{\chi(a)}
       \sum_T C_q^M(T;\lambda)\chi(a+T).
\]
Here \(M\) is **fixed before** \(\lambda\), so the previous complex weighted projection identity yields
\[
 \mathbb E_{\lambda,a}\left|\overline{\chi(a)}
       \sum_T C_q^M(T;\lambda)\chi(a+T)\right|^2\le E_q(V).
\]
Indeed omit \(|\chi(a)|^2\le1\), retain the subtracted term \(-|A_q|^2/q\) in the \(a\) energy, then apply the exact finite \(\lambda\)-projection average. The subtraction itself contributes at most \(O(B^4/q^2)\) to this local second-moment estimate. Centered \(a\)-variances therefore sum to \(O(LB^4n^{-\gamma})\), by the true all-bank energy estimate. Together with (4), the **complete-plane centered** sum has \(O(LB^2n^{-c})\) RMS with independent shifts and labels. Exactly as before this remains true for one polynomial-height old-compatible integer \(\lambda\) and one such shift \(a\) common across the bank, averaging them in independently chosen long intervals and comparing only the one- and two-prime moments. Original reciprocal weights and fixed outside phase decorations are untouched. The primes still measure the original \(T\), not a third fabricated state.

[Exact/complex finite regression](../experiments/support-adaptive-secant-mixed-principal.js) uses real signed-isolated pure \(t=11339\) row sets at \(23,29,41\). It verifies (2) by integer cyclotomic coefficients, then (3)–(4) in their complex embeddings with actual distinct row weights and a nonseparable fixed score/potential decoration, over 25,564 literal slot evaluations. The proof does not imply a bound at an adversarial arithmetic shift or swap the original B09 principal line for this different one. The unrestricted cubic eighth is open.


## 4. Why clearing only the ambient origin can still leave the physical principal weight

It is possible to obtain a true original-weight lower even for a modified kernel with **zero two-dimensional Fourier coefficient at the origin**, by moving the principal component into a vertical frequency line. At each genuine \(q\) split the actual eligible rows by a bipartition of their \(d\bmod q\) residues. Retain left/right pairs from opposite cells of this fixed split. This is a factorized physical mask chosen before \(\lambda,a\); its two sides cannot have \(S=0\). Randomly splitting the residue classes gives expected cross mass
\[
 B_{q,+}B_{q,-}=\tfrac14\bigl(B_q^2-E_q(d)\bigr)
\]
in expectation, so one can choose a split whose cross mass reaches at least that value. The bank sum after division by \(q\) still has the full positive scale by the \(E_q(d)/q\) payment. Average the cross \(T=0\) count over the common \(\lambda\): it equals \(B_{q,+}B_{q,-}/q\) over each native residue field since \(S\) is never zero. The fixed-decored centered estimate even gives the same comparison for typical common polynomial-height \(\lambda\). This retains real original marked pairs with the original weights.

For any \(a\ne0\) define on the **whole** two-coordinate plane
\[
 K'_{q,a}(S,T)=K_{q,a}(S,T)-1_{S=0}.
\]
The origin coefficient of \(K'\) is exactly zero and its complete norm is still \(O(q)\), but it equals \(K\) on the two genuine disjoint shores, so the original strong shifted signed lower is unchanged. There is no contradiction: the decomposition
\[
 K'_{q,a}=(K_{q,a}-1/q)+(1/q-1_{S=0})
\]
puts all the deceptive extra lower in the second term. That term consists **only** of the vertical frequencies \((\alpha,0)\) with \(\alpha\ne0\), yet compresses across these two physical shores to the constant \(1/q\) rank-one kernel. Its mass is \(B_{q,+}B_{q,-}/q\). Thus an ambient “not the origin” assertion is not a physical-principal-budget deletion. This example does not require choosing the masks after reading a nominated signed parameter.

One can instead remove the whole \(T\)-principal frequency line \(\beta=0\) in this precise model. Its kernel is
\[
 \mathcal V_{q,a}(S)=\mathbb E_{T\bmod q} K_{q,a}(S,T)
  =\frac{\overline{\chi(a)}G(\chi)}q\,1_{S\ne0}
           e_q(-a\xi/S)\overline{\chi(\xi/S)}.
\]
Its \(a\)-mean is \(1_{S\ne0}/q\). With any fixed original decoration \(M^0\), let \(A(S)\) be the total original decorated weight of pairs at that ordinary residue difference. Additive Plancherel under the permutation \(S\mapsto1/S\) gives for the weighted line projection
\[
 \mathbb E_a \left|\sum_S A(S)\mathcal V_{q,a}(S)\right|^2
       \le q^{-1}\sum_{S\ne0}|A(S)|^2
       \le q^{-1}B^2E_q(d),
\]
the last inequality by Young on the corresponding positive ordinary difference histogram. Its variances therefore sum to a power-small bound by the known \(\sum_q E_q(d)/q\) inequality. Subtracting \(\mathcal V_{q,a}\) from \(K_{q,a}\) leaves the centered mean \(c^0_{q,\lambda}(0)-L_{q,S\ne0}/q-e_q(\xi\lambda)A_q/q\), hence the full mixed signed remainder is again RMS power-small. The same proof applies to \(K'\), whose nonvertical part is identical to that of \(K\). One must identify and pay the **whole appropriate vertical block** if using this modified kernel on the split roles.
