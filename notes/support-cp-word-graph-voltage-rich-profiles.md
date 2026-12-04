# Rich atoms of the actual graph-voltage numerator: exact native factor classification

This handles the **graph** B04 voltage actually furnished by the [C02 two-port walk, equations (2) and (9)](https://github.com/Su-long-ai/math/blob/0201998857bce39cbeebf6c1a95eca0425052bcf/checkpoints/c02-weighted-port-split-b04-walks.md). Namely the factor \(r_{\rm edge}=C-D\) of its actual crossed edge \((D,C,A,B)=(x,a,c,y)\) is \(a-x\), not the target chord gap \(a-c\). This must not be mixed with the distinct [chord-gap CP94 chart](https://github.com/Su-long-ai/math/blob/2ba848a3bb07d41636e94c88dea6225d7600cde9/notes/support-cp-word-shared-head-additive-profiles.md). Here the physical single-port voltage is
\[
          L_E(a,r)=\frac{(a-x)(G-g)}{j-r},
 \quad j=x-y,\quad r=a-c,\quad
 G=P(x)-P(y),\quad g=P(a)-P(a-r).
 \tag{1}
\]
We prove that every truly rich relative additive atom is either paid by a reverse-center count or lies on an explicit affine raw or affine score profile. On the remaining shared-head profile patches the old same-\((\tau,H)\) synthesis is strict unless their **explicit native center-potential image is a line**. The actual graph type can have such line exceptions; no assertion that they are all absent, or that this proves the main scalar eighth, is made.

## 1. Exact rich-curve inverse for the literal graph numerator

Fix two genuinely distinct live source port chords \(E_i=(x_i,y_i)\) and use the actual signed-private native root bank. Their heads differ and \(x_i+y_i\ne0\) natively. Take the additive relative atom
\[
        L_{E_1}(a,r)-L_{E_0}(a,r)=b .
\]
If \(j_0\ne j_1\), put \(d=j_1-j_0,\ e=x_1-x_0,\ c_0=x_1j_0-x_0j_1\). Clearing the two live denominators gives
\[
 (d a+c_0-e r)\,r(3a^2-3ar+r^2+\kappa)
 +(a-x_1)G_1(j_0-r)-(a-x_0)G_0(j_1-r)
 -b(j_1-r)(j_0-r)=0.                                      \tag{2}
\]
As a polynomial over \(\overline{\mathbb F}_q(r)\) in \(a\) this is genuinely cubic. Its rational roots are exactly among the following two types:

* **Direct raw affine line.** If \(a=\lambda r+\beta\) is the line through the two original direct source points \((j_i,x_i)\), then (2) has it as a factor precisely when \(b=-\lambda(G_1-G_0)\). For that value the remaining factor is exactly the **affine chord-score profile** \(g=\alpha r+\beta_1\), interpolating the two original \((j_i,G_i)\).
* **Isotropic line.** A remaining rational component is \(a=\lambda r\) with \(3\lambda^2-3\lambda+1=0\). Each actual source head is either \(x_i=\lambda j_i\) or \(x_i=(1-\lambda)j_i\). Both actual source scores and the target scores then lie on the affine chord-score line \(G_i=\kappa j_i,\ g=\kappa r\). In particular this genuinely has the affine-score phase identity below; it is not a third independent coordinate. For an inert native prime \(q\equiv2\bmod 3\) this line has no live actual target roots.

To see completeness, the coefficient of \(a^3\) in (2) is \(3dr\), so a rational root can have no finite pole except possibly at zero. At zero a pole of order \(m\ge1\) makes \(3d r a^3\) of order \(1-3m\), strictly smaller than all other term orders; impossible. Hence the root is polynomial. At infinity it cannot have degree larger than one, by the \(a^3 r\) leading term, and it is not constant since \(e\ne0\). Put \(a=\lambda r+\beta\). The degree-four coefficient gives \(\lambda=e/d\) or \(3\lambda^2-3\lambda+1=0\). Evaluation at the two genuine distinct gaps gives \(a(j_i)=x_i\) or \(j_i-x_i\) because \(g(a,j_i)-G_i=3j_i(a-x_i)(a+x_i-j_i)\). If \(\lambda=e/d\), one reflected choice forces a forbidden signed-source sum \(x_i+y_i=0\); both reflected choices force \(\lambda=1/2\), where the remaining constant \(d\beta+c_0\ne0\) would produce an uncancelled cubic order. Thus both choices are direct. The factorization in that case follows at once by writing \(w=a-\lambda r-\beta\) and
\[
 L_{E_1}-L_{E_0}
 =w\left(\frac{G_1-g}{j_1-r}-\frac{G_0-g}{j_0-r}\right)
       -\lambda(G_1-G_0).
\]
If \(\lambda\ne e/d\) is a quadratic root, the cubic term in (2) is proportional to the intercept \(\beta\), so \(\beta=0\), and the source-score statements follow from their two possible interpolations.

If a cubic over \(\overline{\mathbb F}_q(r)\) has a quadratic component, the complement is one rational root now classified. In the direct-line factorization the quadratic contribution is the affine chord-score profile. If the complementary line is isotropic with \(\lambda\ne e/d\), the trace of \(a\) on the remaining quadratic component is
\[
                  (1+e/d-\lambda)r-c_0/d,
\]
which is not identically \(r\). This follows from the explicit cubic coefficient sum \((1+e/d)r-c_0/d\). No separation of roots as integers is presumed.

## 2. Reverse payment for higher-degree/trace-asymmetric components and equal source gaps

Fix one bounded-degree geometric target curve \(\Gamma\) occurring in a genuinely live rich atom. If \(r\) is constant along a curve and \(a\) varies, (1) is a cubic polynomial in \(a\). Constancy of the difference of two such polynomials forces the same source gap by comparing the \(a^3\) coefficient, then the same head by comparing the \(a^2\) coefficient. Thus distinct live centers have no such component.

For a curve with varying \(r\), fix one actual first source. For a prescribed second gap \(j\) there are at most three possible second heads whose difference from the first phase is constant on \(\Gamma\): evaluate \(L_E\) at two target points with distinct \(r\) avoiding \(j\), and subtract. As polynomial in the moving source head \(x\), the order-three coefficient is \(-3j((j-r_1)^{-1}-(j-r_2)^{-1})\ne0\). This pays every equal-source-gap case, since the second gap must be the already fixed original first gap.

For unequal source gaps, there is a bounded exceptional menu of gap values at which the map \(r:\Gamma\to\mathbb P^1\) ramifies, \(a\) has a pole, or the first source phase has a pole. Outside this menu, constancy of the relative graph voltage requires the numerator of the second phase to vanish at **every** point over its gap \(j\). Formula (1) and the exact cubic identity at \(r=j\) show that each such head must be one of \(x,j-x\). In good characteristic a degree-three component has generically three distinct heads, impossible here. For a degree-two component whose trace is not \(r\), both heads can be \(x,j-x\) only at a bounded number of zeros of its trace-minus-\(r\). These are again a bounded gap menu. Together with the fixed-gap argument, any one such rich target component supports at most \(O(1)\) candidate second sources per first physical center, hence \(O(K)\) center pairs.

For precision on selected original leaf mass, suppose an additive atom is rich \(\ge A=K^{1-\eta}\) and work with its geometric components of actual leaf occupancy at least \(A_1=K^{1-\eta-\epsilon}\), with \(A_1\gg\sqrt K\). Because each atom has only boundedly many components and there are at most \(K/A\) rich atoms per true center pair, all original leaves on other components together are \(O(K^{1-\epsilon})\) per port and center pair. The original all-boundary Young bound then charges their old word collision contribution by \(L K^{6-2\epsilon}G^{-16}\) and their cross contribution by \(L K^{6-\epsilon}G^{-16}\), not by an unpriced deletion. Among the remaining components there are only \(O(K/A_1)\) distinct rich bounded-degree curves on the common strip, by the usual Bézout/Cauchy richness bound. Thus the whole higher-degree, asymmetric quadratic and equal-source-gap part above uses at most \(O(K^2/A_1)\) actual center pairs, over **all** shifts. Every one has at most \(K\) old same-\(\tau\) partners of cross scale \(L K^3G^{-16}\). Its contribution including cross terms is therefore \(O(L K^6G^{-16}/A_1)\). This argument depends on just one port being of these types.

## 3. Actual affine target profiles and the original complete-center map

The remaining rich components are old **raw affine** lines and **score affine** profiles. For the raw affine type, the two source heads and true target head satisfy \(x=\lambda j+\beta\), \(a=\lambda r+\beta\). Equivalently the actual relevant lower root is \(y=\theta x+\delta\), \(\theta\ne0,1\) (otherwise the rich actual target tail is constant or the source gap no longer varies with the head). Here (1) is exactly \(-\lambda(G-g)\). For the score affine type \(G=\alpha j+\beta_1,\ g=\alpha r+\beta_1\), and (1) is exactly \(\alpha(a-x)\). Thus in both cases the existing additive relative label is a difference of separate **genuine center** potentials: for the raw affine type a nonzero signed multiple of \(P(x)-P(y)\), for the score affine type the actual signed multiple \(\alpha x\). The potential is not a change of the original Mellin phases.

If both original source ports share the actual upper head \(x\), define \(B\) to be the sum of their two center terms with the fixed original walk orientation signs, so the true word additive cell is \(H=B(r')-B(r)\). The same two profiles give a bounded-degree complete native record curve because both lower roots have uniformly bounded fibres over \(x\), and the fourth genuine raw coordinate is given by the old level equation. The original native \(C\) is \(P(y)+P(z)+h\). The following give genuinely nonlinear image curves \((C,B)\), not just a formal phase forecast.

* **Two score affine profiles.** As \(x\to\infty\), both \(P(y),P(z)\sim x^3\), so \(C\sim2x^3\). If the two signed multiples of \(x\) do not cancel, \(B\) is linear nonconstant in the actual \(x\), hence not affine in \(C\). The cancelling case is real additive collapse and is left separate.
* **One raw and one score affine, inert \(q\).** The raw lower root is \(y=\theta x+\delta\), the other satisfies \(P(x)-P(z)=\alpha(x-z)+\beta_1\). If \(\alpha\ne0\), an affine relation between \(C=P(y)+P(z)+h\) and the polynomial \(B\) would force \(P(z)\) polynomial in \(x\) and then \(z\) itself polynomial by its displayed equation. The degree is at most one. Its affine slope would be a cube root of unity, its intercept zero, and \(z=x\) if the slope is one. In inert characteristic, a nontrivial cube-root slope cannot give more than bounded many true native points on that geometric component (intersect its conjugate). In this case \(B\) itself is nonconstant for an actual usable raw line: its cubic coefficient is nonzero, since \(\theta^3=1\) in \(\mathbb F_q\) would force \(\theta=1\). If instead \(\alpha=0\), then the score-affine lower satisfies \(P(z)=P(x)-\beta_1\). Now \(C\) and \(B\) are the sum/difference combination of \(P(x)\) and \(P(\theta x+\delta)\) with nonzero coefficients. They can be affine-dependent only if \(\delta=0\) and either \(\kappa=0\) or \(\theta^2=1\). The true signed roots forbid \(\theta=\pm1,\delta=0\); the pure through-origin case remains.
* **Two raw affine profiles.** There is an explicit degree-three coefficient-row test. With \(y=\theta x+\delta,z=\omega x+\varepsilon\), the genuine
\[
    C=P(\theta x+\delta)+P(\omega x+\varepsilon)+h,\qquad
    B=d_1(P(x)-P(\theta x+\delta))+d_2(P(x)-P(\omega x+\varepsilon))
\]
use the actual two nonzero signed slopes \(d_i\). If their nonconstant coefficient vectors in degrees \(1,2,3\) have rank two, the image is nonlinear and paid. The remaining rank-at-most-one cases are not declared absent. For instance the pure homogeneous case has only \(x^3\) in both vectors, a real native obstruction.

For any genuinely nonlinear bounded-degree image components, the [native center synthesis in the other literal chart, §4](https://github.com/Su-long-ai/math/blob/2ba848a3bb07d41636e94c88dea6225d7600cde9/notes/support-cp-word-shared-head-additive-profiles.md#4-old-same-τh-center-synthesis-with-both-original-weights) applies unchanged on the old \((\tau,H)\): a nonzero \(\mathbb F_q^2\) translation cannot preserve a nonlinear irreducible curve of degree \(<q\), and distinct components have bounded intersections except a finite translation menu. It pays \(L K^5G^{-16}\) per fixed profile patch, since all source \(C\)'s are originally injective and the old all-boundary point cap still supplies Young on the actual each-port fixed additive atom. The finite exceptional shift menu also costs only this much by old matching Cauchy. Rich special profiles on each actual shore have \(O(K/A_1)\) choices: bounded-degree curves carrying \(\gg A_1\) true raw points, distinct profiles cannot share their varying-gap component in the same type. Summing profile pairs by the collision norm triangle inequality gives \(L(K/A_1)^4K^5G^{-16}\) for the nonlinear part, and Cauchy with \(LK^6G^{-16}\) for its cross terms. In particular this is again fixed-power strictness when \(\eta+\epsilon<1/4\). The upper remains true if such nonlinear patches came from a role-restricted subset of the old positive carrier; nothing supplies all of them unconditionally.

Here the genuinely unclosed cases are precisely the stated line images, the split-prime mixed carry exceptions not classified above, the atom-diffuse branch, and role branches without the common actual head for combining these profiles. This note does not substitute the chord-gap numerator for the actual graph one or assert an original scalar lower. [Regression](../experiments/check_support_cp_word_graph_voltage_rich_profiles.py) checks the actual crossed exponent, exact direct factorization, rational-trace exceptional coefficients, and finite real shared-head voltage identities on the original exact-level fixture.
