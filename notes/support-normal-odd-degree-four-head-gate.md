# Normal odd raw degree: sharpen the original four-head concentrated gate

**Unrestricted scalar eighth moment OPEN.** For each fixed odd hypersurface degree \(d\ge5\), the genuine **four**-head concentrated stock on one geometrically normal raw \((3,d)\) complete intersection has critical-height price
\[
                     LJ\,n^{\,5+2/[3(d-1)]+o(1)}, \qquad M\le n^{2+o(1)} .
\]
Here \(L=M^{o(1)}\) and \(J\) is the original supplied carrier menu. This improves \(2/9\) to \(1/6\) on the normal quintic four-head stock, and gives \(1/9\) in raw hypersurface degree seven. No assertion for the three-head-only, even-degree, nonnormal or diffuse stocks is made.

Use the same hypotheses and actual anchoring/exceptions as [the medium-degree price](https://github.com/Su-long-ai/math/blob/f53ccbcbbccfc0676a881d2a5d4010e991b98b28/notes/support-unconditional-medium-raw-head-degree.md). Thus \(S=V_C\cap Q_d\) lies on the true physical signed nonzero level
\[
                       \sum_{i=1}^4 f(x_i)=C,\qquad f(x)=x^3+\kappa x,\quad x_i=X_i/W.
\]
The four distinct selected head pencils have genuine geometric positive-genus components, and we use the actual degree-divisibility after the anchored Picard exceptions. After the dependent-pair and fixed-head \(Ln\) cuts, any two raw heads are algebraically independent. Write \(H=(W=0)|_S\), and also \(H_\infty=(Q_d|_{V_\infty}=0)\) for the corresponding scheme on the smooth Fermat surface \(V_\infty\); the two are the **same** boundary scheme, viewed in two different surfaces. Write \(D_i=(X_i=0)|_{V_\infty}\).

## 1. The only remaining four head bases are quadratic

Put \(d=2m+1\), \(m\ge2\). The head Stein degree is \(k_i\); the actual fixed physical infinity loss is \(3\mu_i\) in raw degree. [Normality gives \(\mu_i\in\{0,1\}\)](https://github.com/Su-long-ai/math/blob/dd9472bcfe4e10652d9a9e7770e6a7f8c83661e6/notes/support-normal-quartic-head-stein-gate.md). Put \(s_i=d-\mu_i\). The earlier physical head bound has exponent \(E(s_i,k_i)=\min(1,2/k_i)+2k_i/(3s_i)\), with \(k_i\mid s_i\). Every case except \(k_i=2,\mu_i=1\) already has \(E(s_i,k_i)\le1+2/[3(d-1)]\). Indeed \(k=1\) is immediate; for \(d\ge7\) and \(k\ge3\) use convexity \(E\le2/3+2/s\le1\), and at \(d=5\) the only \(k\ge3\) are \(k=s=4,5\). A single adequately priced head suffices for this stock. Hence assume \(k_i=2,\mu_i=1\) for all four; in particular every \(D_i\subset H\).

A rational multi-pole head base is already \(Ln\) by the genuine [denominator norm](https://github.com/Su-long-ai/math/blob/e6b78c74262a54e11f5d599438770b18bf9e9ccc/notes/support-native-stein-rational-boundary-prices.md). A rational one-pole head base would make \(x_i\) quadratic in a parameter with pole divisor bounded by \(H\), hence an actual affine-linear parameter by normality and Koszul. This would give an actual relative degree-two equation on \(S\), too small to cut \(V_C\), whose relative function field for the raw \(x_i\) is trivial. Likewise, in the quadratic presentation \(\zeta_i^2=P_i(x_i)\) with \(P_i\) squarefree of degree \(r_i\), the root \(\zeta_i\) is regular on the normal affine chart and has poles at most \(\lceil r_i/2\rceil H\). Hence it is represented by a genuine raw polynomial of that degree. If \(r_i<d\) the resulting polynomial equation has degree at most \(d-1\), impossible by the same relative-triviality/CI argument (\(d\) is odd). Therefore \(r_i\ge2m+1\), all \(B_i\) have genus at least two, and every even \(r_i\) is at least \(2m+2\).

Two \(r_i\)'s cannot both be odd: on each boundary prime \(D\) at least one of the two raw heads then has full pole order \(e_D=\operatorname{ord}_D(W)\), since no curve belongs to both distinct \(D_i,D_j\). The quadratic relation forces every \(e_D\) even, impossible for the odd degree \(\deg H=3d\).

## 2. Orders and the full-multiplicity restriction

For an even head let \(\omega_i=dx_i/\zeta_i\), the actual holomorphic differential on \(B_i\), pulled back to a smooth resolution of \(S\). At a boundary prime of multiplicity \(e\), its normal and tangential coefficient orders are at least \(\lambda_i-1,\lambda_i\), where:
- outside \(D_i\), \(\lambda_i\ge me\);
- at \(D_i\) if \(e\ge2\), \(\lambda_i\ge m(e-1)\), because the numerator \(X_i\) has order exactly one by codimension-one normality;
- at \(D_i\) if \(e=1\), \(\lambda_i\ge1\): the raw head is finite, the map to the finite head base extends at this generic point, and the genus-one \(D_i\) cannot map nonconstantly to \(B_i\). A local base parameter at its constant image has positive order in the normal direction.

For two even heads, \(s_{ij}=\omega_i\wedge\omega_j\) is nonzero by actual pair dominance, and is a section of \(K_S=(2m-1)H\) by normal Hartogs and adjunction. Its vanishing is at least \(\lambda_i+\lambda_j-1\). In particular it is at least \(2me-1\) outside \(D_i,D_j\), at least \(2me-m-1\) on one of those primes for \(e\ge2\), and at least \(m\) there for \(e=1\). All these bounds are orders of the section in an invertible adjunction trivialization at the smooth generic surface points.

**Iteration.** Suppose \(s_{ij}/W^p\) is a global section of \(\mathcal O_S((2m-1-p)H)\), where \(p\le2m-2\). Outside \(D_i,D_j\) it has order at least \((2m-p)e-1\ge e\). By the complete intersection it lifts to a homogeneous form of degree \(2m-1-p\). The latter's top at \(W=0\), restricted to \(V_\infty\), vanishes along each of these outside primes with its **full** multiplicity \(e\): the section is zero mod \(W\) at the generic point in the normal local DVR of \(S\), and this quotient is also \(\mathcal O_{V_\infty,\eta}/(Q_d|_{V_\infty})\), where the second local DVR has the same length \(e\). This does not replace the actual boundary by its reduced support.

Write \(e_i,e_j\) for the multiplicities of \(D_i,D_j\). The full outside divisor on \(V_\infty\) has class \((d-e_i-e_j)\mathcal O_{V_\infty}(1)\), since both coordinate cubics are hyperplane sections. If its degree in hyperplane units exceeds \(2m-1-p\), effectiveness (intersection with an ample class) forces the whole lifted top to vanish on \(V_\infty\). Hence the section is zero on the scheme \(H\) and is divisible on \(S\) by \(W\), by the exact sequence of the Cartier divisor \(H\). The strict degree inequality persists after division. Thus a legal start \(p\) satisfying that strict inequality yields
\[
                                s_{ij}=c_{ij}W^{2m-1},\qquad c_{ij}\ne0 .
\]
In particular every boundary prime outside this chosen pair must have \(e=1\): otherwise \(2me-1>(2m-1)e\) violates the displayed specialization.

## 3. Close both parity patterns on the same actual level

**All even.** Choose two heads of the smallest two multiplicities, breaking ties so that if any selected prime repeats, some repeated one is outside the pair. Since the four multiplicities sum to at most \(d\), their two smallest sum to at most \(m\). The initial legal division is \(p=m\) by the preceding orders, and the strict inequality holds since \(d-e_i-e_j\ge m+1>m-1\). Any repeated prime outside the chosen pair is now impossible, so \(H\) is geometrically reduced. Repeat with any pair, all with \(e_i=e_j=1\). Thus **all six** nonzero wedges are constant multiples of the same \(W^{2m-1}\).

On a complex smooth open integrate two of the closed forms to coordinates \(u,v\). The other forms are constant linear combinations, by the ratios of the wedges. The four directions are pairwise distinct, and since the heads are the original ones the literal equation is \(\sum_i F_i(a_i u+b_i v)=C\), where \(F_i=f(x_i)\) in its base primitive. Apply the three constant directional derivatives killing the terms indexed by \(j\ne i\). Only the \(i\)-th term survives, with nonzero coefficient, so its third derivative must vanish. But this derivative is \((d/\omega_i)^3 f(x_i)\) on the compact base, which has a pole at every pole of \(x_i\): differentiating a nonconstant pole in characteristic zero and dividing by a nonzero holomorphic differential increases its order. Contradiction.

**One odd.** The three even heads have \(e_i\ge2\), by the odd head's true pole outside its own \(D_i\). Choose the two smallest multiplicities among the three even heads. The starting order
\[
                           p=2m-\lceil(m+1)/2\rceil
\]
is legal even at their own primes (use \(e_i,e_j\ge2\)); its remaining section degree is \(\lfloor m/2\rfloor\). With \(e_o\ge1\) the odd head's multiplicity, the outside degree is \(d-e_i-e_j\ge(d+2e_o)/3>\lfloor m/2\rfloor\). The iteration contradicts the repeated third even prime outside the pair. This argument uses the unmodified \(\omega_i\)'s throughout.

The residual is therefore empty. Use the adequately priced original head, or its already paid \(Ln\) exceptional set, per actual supplied \(S\); summing over \(J\) and the unchanged opposite true layer weights (\(\sum_C m_C\le n^4\)) gives the stated original upper. It rejects this branch for strict \(\delta>2/[3(d-1)]+\log_n J\), with room for the displayed subpower losses. No assumption here controls the size of \(J\) itself.

[The exact integer regression](https://github.com/Su-long-ai/math/blob/e8910e91ebbc0ca8c77b2ec1a468f0cfe47bea67/experiments/check_support_normal_odd_degree_four_head_gate.py) tests the head exponents, start orders, outside divisor degree and all parity/multiplicity patterns in a finite range. The proof above uses inequalities for arbitrary \(m\).
