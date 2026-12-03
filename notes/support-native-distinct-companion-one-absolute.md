# One absolute voltage pays the real distinct-chord companion fibre when its phase derivative moves

**Result.** In the genuine [C02 distinct-chord companion chart](https://github.com/Su-long-ai/math/blob/0201998857bce39cbeebf6c1a95eca0425052bcf/checkpoints/c02-companion-complete-outer-conormal.md), keep the same two full records and their shared positive target root, with different target negative slots. Fix the original nonzero native score jump, both actual group derivatives, and the **single initial absolute additive voltage** of a port whose multiplicative derivative is not one. Outside the stated source-only masks, only \(O(1)\) ordered active residue pairs survive on the inert prime field. By signed-injective lifting this pays a supplied short absolute-voltage menu on that one actual port. Conversely any power-rich such fixed-derivative fibre, when its first phase moves, must have essentially as many distinct absolute first voltages as physical pairs. It does not force a short menu or a moving phase on the original positive mass.

This improves the [two-absolute-voltage result](support-native-distinct-companion-absolute-derivative.md) on a moving-phase port. Unlike the [quadratic-growth theorem](support-native-companion-quadratic-growth.md), the target chords here really are different. No cross-role change in the original weight, angular distribution, or operator support is claimed.

## 1. Setup and source deletions

Use \(c_i=(x,y_i)\), \(d_i=(a,v_i)\), \(d_i'=(a',v_i')\), \(j_i=x-y_i\), \(G_i=f(x)-f(y_i)\), \(f(z)=z^3+\kappa z\). As usual \(r_i=a-v_i,\ D_i=f(a)-f(v_i)\) and similarly with primes. Write \(z_i,\theta_i\) for the actual one-port voltage and phase, retain their original live inequations, and prescribe
\[
  C'-C=u\ne0,\qquad z_i'-z_i=b_i,\qquad \theta_i'/\theta_i=m_i,
  \qquad C=f(v_1)+f(v_2).
\tag{1}
\]
Here \(u,b_i,m_i\) are actual native values and \(q>3,\ q\equiv2\bmod3\). Anchor \(z_1\), so \(z_1'\) is also fixed; allow \(z_2\) to vary freely. Assume \(m=m_1\ne1\); the other phase derivative \(m_2\) can be any unit. On the source side discard
\[
 \kappa^2+j_1G_1=0,\qquad
 2x+y_1=0,\qquad
 (x+2y_1)^3=2(2x+y_1)^3,\qquad
 f'(x)=0,\qquad 2x^2-xy_1+2y_1^2+\kappa=0 .
\tag{2}
\]
All are source-only cuts. For fixed \(x\) and \(q>3\), apart from the at most two critical \(x\)'s, each is a nonzero polynomial in \(y_1\), of degree at most four (the cubic has leading coefficient six). Hence at each original \(q\) there are \(O(n^2)\) choices for the three source roots; the fourth is read by the original score congruence, at most \(n^{2+o(1)}\) genuine targets follow from the fixed exact level, and the other prime attaches by the nonzero literal difference. With the existing root-scale bank this costs \(n^5M^{o(1)}\) in original source/target incidences as in the previous cut. The same reasoning applies on interchanging the ports.

## 2. Choose a long anchored branch and read the common roots

Suppose there were a positive-dimensional live fibre over the algebraic closure; take a live curve on it. If \(a\) were constant then \(v_1\) would be finite-to-one at the fixed voltage, \(\theta_1'\) would be fixed, and the primed anchored port would also have only finitely many possibilities: its absolute-voltage curve has a long infinite branch with a pole of \(\theta_1'\), so the phase is nonconstant. Thus \(a',v_1'\) would be constant. It would remain to compare \(v_2,v_2'\) at fixed \(a,a'\), fixed \(f(v_2')-f(v_2)\) from (1) and fixed voltage jump \(b_2\). If these vary, at \(v_2=\infty\) the score relation gives \(v_2'=\eta v_2+O(v_2^{-1})\), \(\eta^3=1\). Compare \(C+z_2\) and \(C'+z_2'\) via (4) below: the degree-two terms force \(\eta=1\), then degree-one terms force \(a'=a\). The two *different actual records* have distinct common positive roots on the retained signed-injective strip, so this geometric component contains no live real realization after retaining \(a'\ne a\). This last inequation is required here; it is automatic on the intended physical chart. Thus any relevant curve has nonconstant \(a\).

By the first cut in (2) the anchored absolute-voltage curve is irreducible, by equation (3) of the two-anchor result. As above, project onto it and extend a place where its first port is long. Normalize pole orders relative to the pole of \(a\) (so fractional orders are allowed). The primed anchored first phase must also have a pole; this could initially occur at a finite chord. The finite-head analysis below rules it out, independently of any infinite profile on the primed side. Thus the primed first port is long or short as classified in the two-anchor proof, and \(a'\) has order \(p=1\) or \(p=1/3\), respectively. In the long case
\[
 a'=A a+B+O(a^{-1}),\qquad
 A=m\,\omega'/\omega,\qquad B=K(\omega')-A K(\omega),\quad
 K(\omega)=\frac{j_1+(2x+y_1)\omega}{3}.
\tag{3}
\]

For the second port write \(v=v_2,\ v'=v_2'\), \(r=r_2,\ r'=r_2'\), \(j=j_2,\ G=G_2\). Its useful exact identity is
\[
 C+z_2=f(v_1)+f(a)-G+j\frac{f(a)-f(v)-G}{a-v-j}.
\tag{4}
\]
The primed expression differs by the fixed \(u+b_2\). For exact polynomial division, the quotient in (4) is
\[
 v^2+(a-j)v+(a-j)^2+\kappa+
 \frac{f(a)-G-f(a-j)}{-v+a-j}.
\tag{5}
\]
The last numerator is \(O(a^2)\). This formula applies in any Laurent place; no Archimedean approximation is substituted for the native equations.

**Finite primed anchored head.** Suppose \(a'\) is finite, and hence \(v_1'\) is finite by its fixed absolute voltage. There are two cases for \(v'=v_2'\).

* If \(v'\) is unbounded, then \(\theta_2\) must have a pole. Indeed if \(v=v_2\) outruns \(a\), score equality gives \(v'\) of the same order, and on the unprimed side \(\theta_2\sim(j/G)a^2\). Otherwise \(v'\) cannot grow faster than \(a\) by score equality. Then its primed side in (4) has order at most two, since \(a'\) is finite and \(v'\) is unbounded. On the unprimed side the leading \(2a^3\) cannot be balanced unless \(r\to j\) (the quotient in (4) has order at most two in every nonresonant regime with \(v\) at most order \(a\)). But in that resonance \(\theta_2\sim-a^3/G\), again a genuine pole. Consequently \(\theta_2'\) has a pole. Its formula at a finite head and unbounded mate forces \(a'\to x\): otherwise its denominator's leading term is \((a'-x)v'^2\) and its numerator has order at most \(v'^2\).

  The first primed phase must also have a pole. At \(a'=x\), its cross bracket is \(-(v_1'-y_1)f'(x)\); the source masks then force \(v_1'\to y_1\). Set \(\beta=a'-x,\epsilon=v_1'-y_1,R=f'(x),S=f'(y_1)\) and \(\lambda=S/R\). The cross bracket's linear term is \(S\beta-R\epsilon\); the phase numerator has order at least \(\operatorname{ord}(\beta)+\min(\operatorname{ord}(\beta),\operatorname{ord}(\epsilon))\). Thus any pole requires first-order cancellation \(\epsilon=\lambda\beta+o(\beta)\), including the interpretation \(\epsilon=o(\beta)\) if \(S=0\). If \(\beta\equiv0\) the phase numerator vanishes identically and is not live. Since \(R-S=3(x-y_1)(x+y_1)\ne0\), the fixed voltage equation forces \(z_1'=j_1(R+S)\). At that value the coefficient of \(\epsilon\) in the implicit voltage equation at the limit is \(j_1R\ne0\), so there is one power series in \(\beta\). Its next coefficient is
  \[
  \epsilon=\lambda\beta+\mu\beta^2+O(\beta^3),\qquad
  \mu=-\frac{3x-3y_1\lambda^2}{R}
      -\frac{(1-\lambda)(R-S\lambda)}{j_1R}.
  \]
  Consequently the quadratic cross-bracket coefficient is
  \[
  -R\mu-3j_1\lambda
  =3(1-\lambda)[(2x+y_1)+(x+2y_1)\lambda].
  \]
  The last factor times \(R\) is \(3(x+y_1)(2x^2-xy_1+2y_1^2+\kappa)\), nonzero by the source flags. Thus the cross bracket has order exactly two in \(\beta\); the genuine numerator vanishes to at least order two, contradicting a first phase pole.

* If \(v'\) is finite, then \(C'\) and \(C\) are finite. The unprimed anchored port is long, so cancellation forces \(v/a\to\mu\) with \(\mu^3=-1\). Here \(\mu\ne0,1\) and \(1+\mu+\mu^2\ne0\). Thus \(z_2\sim2a^3\), and \(\theta_2\) has order two, by its nonzero cubic cross bracket and nonzero quadratic cofactor. The finite primed roots must then approach \(r'=j\) (to give the voltage pole) and simultaneously the zero of the second cross bracket (to give the phase pole). At \(r'=j\) the cross bracket is \(-3j(a'-x)(a'+y_2)\), so the limiting ordered chord is \((x,y_2)\) or \((-y_2,-x)\). Both have \(D_2'=G\) at the limit. Let \(a_0\) be the limiting positive-coordinate value and put \(\beta=a'-a_0,\delta=r'-j\). If the voltage has a pole, then \(\delta=o(\beta)\): indeed \(D_2'-G\) is linear in \(\beta,\delta\) to first order, its coefficient of \(\beta\) is \(3(a_0^2-(a_0-j)^2)\ne0\) by the signed source mask, and the voltage denominator is a unit times \(\delta\). Now the cross bracket is asymptotic to a nonzero multiple of \(\beta\) by its simple zero on the fixed-gap line. The genuine cofactor in the phase numerator vanishes at that same corner and is \(O(\beta)\); its other factor is bounded. The phase is therefore bounded, contradicting the required pole.

This exhausts finite primed heads. In the remaining analysis \(a'\) really has a pole, and (3) is invoked only on its long branch.

## 3. High growth of the unanchored head’s negative root

At the place from §2, suppose \(v\) has pole order \(s>1\); score equality forces \(v'\) of order \(s\), with \(v'/v\to\eta\), \(\eta^3=1\). If \(v'\) first has order \(>1\), the same implication follows on reversing score equality. Since \(v,v'\) outrun their positive heads, the second phase satisfies \(\theta_2\sim(j/G)a^2\) and \(\theta_2'\sim(j/G)a'^2\): the leading cross term is \(av^2\), and similarly on the primed side. Their constant ratio forces \(p=1\), \(m_2=A^2\). This lies in \(\mathbf F_q\), so \(A=m\) and \(\omega'=\omega\), by inertness. Then \(B=(1-m)K(\omega)\).

If \(1<s<3/2\), (4)–(5) have dominant \(2a^3\) and \(2a'^3\); constant difference forces \(m^3=1\), impossible. If \(s=3/2\), the first relative correction to \(\theta_2\) beyond its leading \(a^2\) is \(2a/v\); the analogous correction is \(2a'/v'\). Other corrections are \(O(a^{-1}+(a/v)^2)\), smaller than order \(a^{-1/2}\). Comparing gives \(m=\eta\), impossible for \(m\ne1\) in the inert base field.

If \(s>3/2\), the terms \(v^2,v'^2\) dominate the two cubic head terms in (4). Equal leading coefficients then require \(\eta^2=1\), hence \(\eta=1\). Score equality now gives \(v'-v=O(a^3/v^2)\); indeed the coefficient dividing \(f(v')-f(v)\) has order \(v^2\) and nonzero leading coefficient three. Subtract (4) using (5). Apart from \(2(m^3-1)a^3\) and \(j(m-1)av\), all terms are lower order than the larger of these two. For example \(v'^2-v^2=O(a^3/v)\), and moving the remaining coefficient of \(v\) costs \(O(a^2+v+a^4/v^2)\). Since \(m\ne1\) and \(m^3\ne1\), the orders must match, forcing \(s=2\) with \(v\sim V a^2\) and
\[
 V=-2(m^2+m+1)/j\in\mathbf F_q^\times.
\]
Now the phase through the next order is
\[
 \theta_2=(j/G)a^2[\,1+x/a+2a/v+o(a^{-1})\,].
\]
It follows directly by dividing the cross bracket by \(av^2\), when its first relative coefficient is \(-x/a-a/v\), whereas the first cofactor correction is \(a/v\). The primed profile has the same expression with \(a',v'\). Comparing coefficients of \(a\) in \(\theta_2'=m^2\theta_2\) gives \(2K(\omega)+x-2m/V=0\), since \(B=(1-m)K(\omega)\). By inertness \(K(\omega)\in\mathbf F_q\) forces \(2x+y_1=0\), excluded by (2). This closes the high-\(v\) case at the scoped place.

## 4. Bounded relative slopes and the two resonances

It remains that \(v,v'\) have pole orders at most one relative to \(a\). If neither \(r\) nor \(r'\) tends to \(j\), the quotient correction in (4) has pole order at most two on both leaves (if a gap grows, divide its exact quadratic-in-head score factor by \(r-j\); if it is bounded away from \(j\), the bound is immediate). Then \(C+z_2=2a^3+O(a^2)\), and likewise the primed leading cubic plus \(O(a^2)\). Equal leading terms force \(p=1,\ A^3=1\), hence \(m=1\), contradiction.

If \(r\to j\), then \(v\sim a\), \(C\sim2a^3\), \(\theta_2\sim-a^3/G\) by the actual cross-bracket leading coefficient \(-(2j+r)a^2\). If \(p=1/3\), score equality forces \(v'\) of order one, outrunning \(a'\), and \(\theta_2'\sim(j/G)a'^2\) has order only \(2/3\); impossible. So \(p=1\). For the primed phase to have order three, there are only two possible slope/gap configurations:
- \(v'\) is bounded; or
- \(v'\sim a'\) with bounded \(r'\).

Indeed a nonzero ratio \(v'/a'\ne1\) gives a genuine order-three cross bracket and phase order at most two. If \(v'/a'\to1\) but \(r'\) is unbounded of order below one, the cross bracket is asymptotic to \(-r'a'^2\) and the phase has order below three. If \(v'/a'\to0\) but \(v'\) is unbounded, the dominant cross term is \(-v'a'^2\), with the same consequence. The second option above yields \(C'\sim2a'^3\) and \(m^3=A^3=1\), excluded. The first gives \(A^3=m^3=2\). Then \(z_2'\) has order three, since \(D_2'\sim a'^3\) and \(r'\sim a'\); equality of the voltage jumps forces \(r=j+O(a^{-1})\), because \(D_2\sim3ja^2\). The two score coefficients at order \(a^2\) now give \(3A^2B=-3j\). Substituting \(B=-j/A^2\) in (3) and \(A^3=2\) gives
\[
 j_1+A(-j_1+3j/2)+(2x+y_1)(1-m)\omega'=0 .
\tag{6}
\]
If \(\omega'=\omega\), the non-base-field coefficient forces \(2x+y_1=0\). Otherwise \(\omega'=\omega^2=-1-\omega,\ A=m\omega\), so the constant coefficient of (6) gives \(m=(x+2y_1)/(2x+y_1)\), the last source exception in (2) after cubing.

If only \(r'\to j\), and \(p=1/3\), score cancellation forces \(v/a\to\mu\) with \(\mu^3=-1\). The ratio \(\mu\) is neither zero nor one, and \(1+\mu+\mu^2\ne0\); the unprimed phase has order exactly two, whereas the primed phase has order \(3p=1\), impossible. If \(p=1\), both anchored ports are long and the above resonance argument applies after interchanging the leaves, replacing \(m\) by \(m^{-1}\). The source masks are unchanged.

Thus no positive-dimensional live component exists for \(m_1\ne1\). Clearing fixed-degree equations while retaining the actual nonzero chart parameters gives a bounded isolated-fibre Bézout count. Original signed-injective residue lifting and the true native score read the fourth roots, as previously. If the companion derivative fibre has \(K^{1-o(1)}\) original physical pairs on this moving-phase branch, every single anchored absolute value of that moving port has \(O(1)\) pairs, so at least \(K^{1-o(1)}\) absolute values occur. This is a converse delocalization statement, not an original signed lower or an argument that the moving-phase branch captures the existing mass. When \(m_1=1\), use the two-anchor theorem if its stronger menu is supplied; the present pole argument does not assert a one-anchor bound there.

The [regression](../experiments/check_support_native_distinct_companion_one_absolute.js) checks the two high-growth thresholds, the ordinary resonance score/phase coefficients, the finite-head quadratic cross bracket and the bounded phase at both finite voltage-pole corners. It also tests the actual prime-field fibres after one starting voltage is fixed, including both moving and identity phase lanes. Finite observations do not generate the required absolute-voltage menu.
