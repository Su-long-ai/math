# The genuine same-prime horizontal Gauss lower and its exact first-digit null

**Main eighth-moment theorem OPEN.** The [same-prime checkpoint](https://github.com/Su-long-ai/math/blob/e69213e8d7bae75b06bbac5211ae58d50898272e/checkpoints/original-same-prime-upper-without-a-curve-alternative.md) supplies at one original \(p\mid t\) both \(\gg T/p\) positive mass and a nonprincipal upper \(O(LTP^{-3/2+\eta})\), with \(p\asymp P\). There is a genuine lower at the Gauss scale on that very prime and original stock, but not above its natural local model. This note also records what happens if one tries to extract positivity from the literal zero of \(H\) by going one digit deeper.

Write actual records \(E=(x,y;u,v)\) and \(F=(X,Y;U,V)\), with the original equality \(t=f(x)-f(y)-f(u)+f(v)=f(X)-f(Y)-f(U)+f(V)\), \(f(z)=z^3+\kappa z\). With \(j=x-y,r=X-Y,k=u-v,s=U-V\), put
\[
 C=f(x)-f(y)-f(X)+f(Y),\qquad D=(j-r)(k-s),\quad N=jk-rs,\quad H=CN/D.
\]
The literal signed word is \(e_p(\xi H)\chi_p(Hks)\), where \(\chi_p\) is quadratic. It is not the full multiplicative checkerboard word. We work at \(p>3\), on the actual chart \(C,D,j,k,r,s\in\mathbf F_p^\times\), and specify separately whether \(N\) is a unit.

## 1. Gauss lower on the literal old prime, with only unilateral masks

Take the original live co-bin from the checkpoint, where also \(H\ne0\pmod p\). Its actual positive weight is \(m\gg T/p\). Keep the larger of the two lower-shore sign classes \(\chi_p(ks)=\pm1\); it has mass \(m_*\ge m/2\). Both \(k\) and \(s\) are read on the same lower crossed four-root row. This is one unilateral flag, not a physical pair-dependent mask on the crossed product. On the retained original weights \(w_e\), \(\chi_p(ks)=\epsilon\in\{1,-1\}\). Define
\[
 S(\xi)=\sum_e w_e e_p(\xi H_e)\chi_p(H_e k_e s_e),\qquad
 \mathcal G=\sum_{\xi\in\mathbf F_p^\times}\chi_p(\xi)e_p(\xi).
\]
For a nonzero \(h\), \(\sum_{\xi\ne0}\chi_p(\xi)e_p(\xi h)=\chi_p(h)\mathcal G\). Thus
\[
 \sum_{\xi\ne0}\chi_p(\xi)S(\xi)=\epsilon\,\mathcal G\,m_*,
 \qquad \max_{\xi\ne0}|S(\xi)|\ge \frac{\sqrt p}{p-1}\,m_*\gg T/p^{3/2}.
\]
This is an actual primitive additive frequency and the literal nonprincipal quadratic word at the **same** selected \(p\mid t\); it uses no conjectured relation between \(H\) and \(t\) over the integers. It does not assert this lower without the permitted sign cut, or at a prescribed \(\xi\). The subsequent [growing common-divisor proof](https://github.com/Su-long-ai/math/blob/685f24df62cea7e4706b11115a03e0e37d50b18e/notes/original-fixed-growing-native-crt-mixed-port.md) gives the simultaneous CRT version on the same physical chart. In particular its scale is compatible with the operator upper, including a polylogarithmic-loss version of that upper.

## 2. Why the lower is not an excess over the local model

In the completed ratio model set \(A=r/j,\ B=s/k\) and freeze \(C\ne0\). Then
\[
 H/C=(1-A)^{-1}+(1-B)^{-1}-1,\qquad \chi_p(ks)=\chi_p(B).
\]
For each \(B\in\mathbf F_p^\times\setminus\{1\}\) of the required sign, let \(A\) range over \(\mathbf F_p^\times\setminus\{1\}\). For \(u=(1-A)^{-1},v=(1-B)^{-1}\), \(u\) runs bijectively over \(\mathbf F_p\setminus\{0,1\}\). Thus \(H=C(u+v-1)\) misses only two field values for each \(B\). For every \(\xi\ne0\) the resulting quadratic signed sum over \(A\) is \(\epsilon\chi_p(\xi)\mathcal G+O(1)\), with absolute error \(\le2\). At \(H=0\) the character term is already zero; removing those states changes only the mass used for normalization, by relative \(O(p^{-1})\). After normalization, this completed ratio benchmark gives \(p^{-1/2}+O(p^{-1})\) in absolute value. It is a ratio model, not a claim of equidistribution of physical cubic lifts or of physical upper/lower sharpness.

The genuinely centered signed target on a retained sign cell uses \(m_* /(p-1)\) per unit \(H\), not zero. Indeed, for \(\mu(h)=\sum_{e:H_e=h} w_e\),
\[
 S(\xi)-\epsilon\chi_p(\xi)\mathcal G\,m_*/(p-1)
 =\epsilon\sum_{h\ne0}\left(\mu(h)-m_* /(p-1)\right)\chi_p(h)e_p(\xi h).
\]
Its squared norm, averaged over all \(\xi\in\mathbf F_p\), is exactly \(\sum_{h\ne0}|\mu(h)-m_* /(p-1)|^2\). Positivity alone never forces this centered distributional deviation. This identity is not a bound on that deviation on actual records.

## 3. Regularizing an actual \(H=0\) contact does not change the complete null

On the live \(H\)-unit chart, multiplying by \(1_{H=0}-1/p\) simply gives \(-\chi_p(Hks)/p\); literally on \(H=0\) the multiplicative character is zero. A proposed repair is to work on an actual \(p\)-adic zero of \(H\) and replace it by the first nontrivial digit \((H/p^a)\bmod p\). The complete conditional model has an *exact* null even with the following genuine side data.

Fix a residue octet modulo \(p^a\), \(a\ge1\), with \(p^a\mid N\), \(p\mid t\) and \(C,D,j,k,r,s\) units, and assume the two raw endpoints of each directed chord differ up to sign modulo \(p\). In its one-step lift to modulus \(p^{a+1}\), prescribe all four actual directed chord score digits and the two digits of \(D,ks\), assuming the resulting affine fibre is nonempty. Then \(N/p^a\) is exactly uniform on \(\mathbf F_p\). Hence
\[
       \mathbb E\big[\chi_p((H/p^a)ks)\,\big|\,\text{all these data}\big]=0
\]
in the complete residue fibre, and the same holds further conditioning on \(p^{a+1}\nmid N\).

To prove this, write the eight lifts as fixed integer representatives plus \(p^a\) times independent field digits; all variations to the next digit are affine-linear since \(2a\ge a+1\). In a chord \((z,w)\), the direction \((f'(w),f'(z))\) preserves its score digit and changes its gap digit by \(3(w^2-z^2)\ne0\). Consequently the four gap digits, after fixing the four score digits, are independent affine coordinates. In \(j,r,k,s\) order the gradients are
\[
 \nabla N=(k,-s,j,-r),\quad
 \nabla D=(k-s,-(k-s),j-r,-(j-r)),\quad
 \nabla(ks)=(0,0,s,k).
\]
The first two entries of every vector in the span of the last two are antisymmetric; those of \(\nabla N\) are not, since \(k-s\ne0\). The restriction of \(N/p^a\) to each nonempty affine fibre is therefore a surjective affine linear map with equal-sized fibres. Multiplication by \(Cks/D\bmod p\) is multiplication by a fixed unit. This also accounts for affine carries, imposes the old \(p\mid t\) automatically when the fixed representatives have it, and preserves the chosen score digits even when the two integer levels must agree modulo \(p^{a+1}\). It does **not** give any averaging law on the original sparse integer stock at modulus \(p^{a+1}\), nor does it supply or price contacts at exact integer equality.

A true nonzero example is \(p=23,\ f(z)=z^3,\ E=(12,20;13,19),F=(16,25;9,22)\). Both have \(t=-1610\); \((j,r,k,s)=(-8,-9,-6,-13)\), \(N=-69\), \(D=7\), \(C=5257\). The eight residues are nonzero and distinct up to sign; \(v_p(H)=1\). The [dependency-free regression](../experiments/native_h_gap_gauss_first_digit.js) exhausts exact lift fibres using this octet at depth 1 and a true exact-zero octet at depth 2; it also checks the Gauss baseline independently.

**Remaining step.** A stronger same-prime argument must pay for a genuine surplus over the ratio model or a nonuniformity of the regularized digit on the *same weighted original* stock. In particular replacing the primitive lower by a complete-lift calculation at a zero of \(H\) does not supply that surplus.
