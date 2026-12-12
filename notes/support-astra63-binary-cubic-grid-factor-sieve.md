# Keeping all four true binary cubic digits: a small rational-factor count

**Proved for supplied centered raw grids; unrestricted eighth moment OPEN.** For a fixed integer cubic \(f\), take any nonempty actual set \(X\subset[-U,U]\times[-V,V]\cap\mathbb Z^2\), \(U,V\ge1\), \(n=|X|\), \(B=UV\), \(W=U^2+UV+V^2\). For \(x=(u,v)\), let \(\mathcal P_x(S,T)\) be the homogenization \(S^3 f(u+vT/S)\), and \(c_x\in\mathbb Z^4\) its coefficient vector. Then with \(L=(UV)^{o(1)}\) as usual,
\[
 \begin{aligned}
 \mathcal G(\theta)&=\sum_{x\in X} e(c_x\cdot\theta)\qquad(\theta\in\mathbb T^4),\\
 \int |\mathcal G|^4&\ll_f L n^2,\qquad
 \int |\mathcal G|^6\ll_f L n^2 W,\qquad
 \int |\mathcal G|^8\ll_f L n^3\sqrt B\,W .                       \tag{1}
 \end{aligned}
\]
In particular the last moment is \(O_f(Ln^{9/2})\) on **dense balanced** grids, as opposed to the \(O_f(Ln^5)\) from the separate-axis tensor alone. The theorem is unweighted with arbitrary holes; an unrestricted weighted diagonal estimate is not claimed.

For the original scalar roots \(A=\{u+Dv:(u,v)\in X\}\), \(D>2U\) an integer, the true map is injective. Evaluating the four integer digits at \((S,T)=(1,D)\) gives the exact scalar score. Therefore, writing \(J=\max(U,V)\),
\[
 T_8(A) \ll_f L n^3\sqrt B\,W\left(1+\frac{J^3}{D}\right)^3 .     \tag{2}
\]
When \(U\asymp V\asymp \sqrt n\), this proves the fifth scale already for \(D\gtrsim n^{4/3}\) (raw height of order \(n^{11/6}\)), rather than \(D\gtrsim n^{3/2}\) in the [two-digit separate-axis tensor](support-astra63-raw-digit-grid-cubic-tensor.md). For all pitches in this same dense balanced centered class, compare \(n^{45/8+o(1)}\) below. None supplies a centered raw grid from arbitrary excess.

## 1. Integer linear factors of the exact differences

Write \(f(t)=at^3+bt^2+ct+d\), and \(\ell_x=uS+vT\). Two finite differences, computed on the actual four vertices, have the identities
\[
 \begin{aligned}
 \Delta_h\mathcal P_x
  &=\ell_h\{a(3\ell_x^2+3\ell_x\ell_h+\ell_h^2)+bS(2\ell_x+\ell_h)+cS^2\},\\
 \Delta_k\Delta_h\mathcal P_x
  &=\ell_h\ell_k\{6a\ell_x+3a(\ell_h+\ell_k)+2bS\}.                \tag{3}
 \end{aligned}
\]
For a fixed nonzero homogeneous cubic \(\Lambda\) of polynomial height, there are \(L\) possible integral \(\ell_h\) dividing \(\Lambda\): each is a signed integer multiple of one of at most three primitive rational linear factors, and the integer multiple divides the integral content by Gauss's lemma. For each such nonzero \(h\), the first line of (3) is a quadratic equation for \(\ell_x\) over \(\mathbb Q(S,T)\), so at most two actual \(x\). For two differences there are \(L\) ordered pairs \(h,k\) by the same factor argument; the equation for \(\ell_x\) is linear when they are fixed. The use of a homogeneous form is necessary here: when \(h_v=0\), the factor is \(h_u S\) and gives the real direction at infinity, not a vacuous nonzero constant.

The map \(x\mapsto\mathcal P_x\) has fibres of size at most three. Its \(T^3\)-coefficient determines \(v\). If \(v\ne0\) its \(ST^2\)-coefficient determines \(u\); when \(v=0\) use the at most three roots of a cubic equation. It follows at once that the fourth moment is \(O_f(Ln^2)\): write it as an equality of two differences; the zero difference has at most \(3n\) pairs on either side, and each nonzero difference has \(L\) pairs by the first line of (3).

For the double difference, partition the actual \(X\) into \(v>0\), \(v<0\), the two sides of \(u=-b/(3a)\) on \(v=0\), and the possible singleton at the center. By Minkowski it suffices to prove the bounds on each piece. Indeed if \(h,k\ne0\), the second line of (3) can vanish only when \(x+(h+k)/2=(-b/(3a),0)\); the two genuine opposite vertices \(x,x+h+k\) of a parallelogram in a piece cannot have that midpoint. This argument is not a deletion of the diagonals \(k=0\).

## 2. Price the actual small rational directions

Up to sign write a primitive true direction \(\omega=(h_1,h_2)\), with \(|h_1|\le2U,\ |h_2|\le2V\). A target difference divisible by \(\ell_\omega\) vanishes on \((S,T)=(h_2,-h_1)\). Here the actual projected inputs are \(z=h_2u-h_1v\) and the actual polynomial in \(z\) is
\[
                 az^3+b h_2 z^2+c h_2^2 z+d h_2^3 .
\]
Its leading coefficient is \(a\), including the direction at infinity. Frequencies have polynomial height in \(UV\). The largest raw fibre \(m_\omega\) is at most \(O(1+\min(U/|h_1|,V/|h_2|))\), omitting a term whose denominator is zero. The two axis directions contribute \(O(U^2+V^2)\); the others have \(O(UV/t^2)\) directions with \(m_\omega\ge t\) up to absolute changes. Thus \(\sum_\omega m_\omega^2\ll LW\).

With raw multiplicities as weights in the projection, the true scalar fourth moment is \(O(Ln^2m_\omega^2)\). In fact a nonzero cubic difference at some \(z,z'\) requires \(z-z'\) to divide it, and for each difference the remaining equation is quadratic; the zero score fibres have at most three inputs. Cauchy therefore bounds the fourth moment by \(L(\sum_z w_z^2)^2\), and \(\sum w_z^2\le nm_\omega\). Trivial amplitude at most \(n\) bounds the projected sixth by \(L n^4m_\omega^2\). Summing over actual directions covers all true four-tuples with a small linear factor in their binary difference at cost \(O(L n^2 W)\); the corresponding six-tuple cost is \(O(Ln^4 W)\). No factor was required from a tuple without a difference witness.

## 3. Cauchy with the true sixth moment, not a high-set truncation

For \(S_h=\sum_{x,x+h\in X}e(\theta\cdot\Delta_h c_x)\), we have \(|\mathcal G|^2=n+\sum_{h\ne0} S_h\). Expanding \(\int |\mathcal G|^4|\mathcal G|^2\), the zero target difference costs at most \(3n\int |\mathcal G|^4\). For a nonzero target use the first line of (3) and the four-variable direction price in §2. This gives the sixth-moment bound in (1).

Now use, on the whole torus,
\[
 \int |\mathcal G|^8
 \le n\int|\mathcal G|^6+
 \left(\int|\mathcal G|^6\cdot C B\!
          \int |\mathcal G|^6\sum_{h\ne0}|S_h|^2\right)^{1/2}.
 \tag{4}
\]
These are Cauchy in the torus and over the \(O(B)\) shifts \(h\). When the final sum of squares is expanded and integrated, the \(k=0\) terms cost at most \(n^2\int|\mathcal G|^6\). The other terms have four actual vertices and a nonzero \(\Lambda\), by the halfspace split. For each eligible six-tuple use fixed-\(\Lambda\) factorization from (3); the sum over all eligible six-tuples costs \(O(Ln^4W)\) by §2. Thus the final integral in (4) is \(O(L n^4 W)\), not multiplied by an extra high-set loss. Substituting yields (1). The \(k=0\) term in (4) is a remaining bottleneck when attempting a fully diagonal eighth moment on balanced grids.

For (2), for a true scalar defect \(C\), write \(\Lambda(S,T)=\sum_{j=0}^3 C_j S^{3-j}T^j\). The exact equation is \(C=\sum_{j=0}^3 C_j D^j\), and each integer \(C_j=O_f(J^3)\). First choose \(C_0\) among \(O_f(1+J^3/D)\) integers congruent to \(C\) modulo \(D\). Divide the remainder by \(D\) and repeat for \(C_1,C_2\). The last digit \(C_3\) is then determined, even when \(C\ne0\). Each fixed true vector costs at most \(\int|\mathcal G|^8\) by Fourier positivity; this proves (2). With \(U,V\asymp H\asymp n^{1/2}\), the alternative ordinary [Hughes–Wooley bound](https://doi.org/10.1093/imrn/rnab113) gives \(T_8\ll L n^4 D H\); comparing it with \(L n^{9/2}(1+H^3/D)^3\) gives \(L n^{45/8}\), with crossing at \(D\asymp n^{9/8}\). In the overlap any enlargement of the ambient integer height by a bounded factor is immaterial.

The [finite GitHub regression](../experiments/check_astra63_binary_cubic_grid_factor_sieve.py) counts actual polynomial coefficients, exact fourth/sixth/eighth moments, real integer plane directions, and exact scalar carries. Centered grid examples do not prove a cover exists or handle arbitrary affine offsets. Ordinary intervals of pure cubes have eighth moment at least fifth scale; the balanced binary coefficient proof is not a reason to reject those true endpoint stocks.


## 4. Physical shifts and general primitive pitches

For a real grid of true integers \(x=t_0+u+Dv\) with \(D>2U\), suppose \(|t_0|\ll D V\) and \(|qt_0-pD|\le qU\) for integers \(q\ge1,p\). Put \(\delta=qt_0-pD\) and replace the physical score by the exact equivalent \(P_q(qx)=q^3 f(x)\), where \(P_q(y)=q^3f(y/q)\). Use the actual binary forms
\[
              S^3 P_q(qu+\delta+(qv+p)T/S).
\]
All differences of coordinates in the factor proof are \(q\) times the original integer coordinate differences; the primitive direction bank, its actual fibres, and the \(O(B)\) Cauchy-shift count are unchanged. The affine change fixes a new center for the halfspace split. The polynomial divisor bounds cost only \((qUV)^{o(1)}\), because all coefficient heights are polynomial in \(qUV\). Thus (1) holds for this family with that loss.

Each signed sum of these binary forms lies coefficientwise in \(q\mathbb Z^4\): modulo \(q\) each single form is the same \(a(\delta S+pT)^3\). Each coefficient has magnitude \(O_f(q^3J^3)\), since \(|\delta|\le qU\), \(|p|\ll qV\); divide all actual coefficient differences by \(q\) **before** the successive integer residue reads. The true evaluated defect is now \(q^2 C\), and (2) becomes
\[
             T_8(A)\ll_f (qUV)^{o(1)}n^3\sqrt B\,W
                     \left(1+\frac{q^2J^3}{D}\right)^3.           \tag{5}
\]
Physical addresses stay injective by the original \(D>2U\), even if the displayed transformed low digit nominal width exceeds \(D/2\). For balanced critical pitch this allows \(q\lesssim n^{1/12}\) and still yields fifth scale. Such a rational approximation is an actual additional hypothesis, not an assertion about an arbitrary offset.

For the centered raw grid \(x=d_1u+d_2v\) with primitive steps \(\gcd(d_1,d_2)=1\), use the exact evaluation of a binary form at \((d_1,d_2)\). Assume the actual projected roots are injective, for example \(|d_2|>2U\) (if it is convenient one can exchange axes). For \(f(x)=ax^3+d\), the true evaluation of \(a\ell_x^3\) suffices. The same sequential read modulo \(|d_2|\) works because all powers of \(d_1\) are invertible there; the last digit is again fixed. Thus (2) with \(D=|d_2|\) holds without a smallness assumption on \(d_1\). Pure cubics are unchanged by removing the common step gcd.

More generally let \(\mathcal L(S,T)=\lambda S+\mu T\) be an integer linear form, set \(q=\mathcal L(d_1,d_2)\ne0\), and use
\[
 \mathcal Q_x(S,T)=a q^2 \ell_x^3 + b q\mathcal L\,\ell_x^2 + c\mathcal L^2\ell_x .
\]
Its actual evaluation is \(q^2(f(d_1u+d_2v)-d)\). The same factor proof holds: in each rational direction the evaluated polynomial is cubic in the same integer \(z\) with leading coefficient \(a q^2\); over \(\mathbb Q(S,T)\) a fixed value has at most three \(\ell_x\), and the center of (3) now has linear form \(-b\mathcal L/(3a q)\). Nonzero targets still have at most \(O(1)\) primitive linear factors. With \(P\) a polynomial height bound for the introduced parameters and \(\|\mathcal L\|=|\lambda|+|\mu|\), the factor loss is \(P^{o(1)}\). The carry factor is now \((1+\Xi/|d_2|)^3\), where
\[
                      \Xi=q^2J^3+|q|\|\mathcal L\| J^2+\|\mathcal L\|^2 J .
\]
Unlike a heuristic small-denominator transfer, both the coordinate deformation in (5) and the choice of \(\mathcal L\) here are exact on every actual root. Neither supplies a favorable distortion for arbitrary sparse inputs.
