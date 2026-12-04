# Adjacent native B09 cells: the tuned reflected finite-tail branch

The previous finite-head argument correctly excludes paired finite-head aliases but its inherited boundary list omitted a tuned reflected finite tail. This note classifies and pays that branch, using the same normalized one-reference equations and no fresh modulus. See [the previous finite-head alias correction](support-b09-adjacent-native-two-cell-edge-bound.md), [the earlier tangent-pencil calculation](support-b09-persistent-middle-curve-tangent-pencil.md), and [the preceding ordinary finite-tail/comparable proof](support-b09-middle-switch-residue-and-comparable-leaves.md). The clean exact fixed-word graph requires pairwise distinct exact scores of the compared three slots, as in the finite-head note. These scores may coincide modulo the measuring prime. Main scalar eighth remains open. The old-bank specialization \(N\ll Ln\) described in the finite-head note is unchanged.

## 1. Complete valuation regime for the additional branch

Put \(B=(z,W)\), \(S=(u,v)\), \(t=W^{-1}\), \(T=d(B)-d(S)\), with \(z\) transcendental and both anchors fixed. Use the literal \(\varphi(S,B)=\Delta R/N\) where \(\Delta=(u-v)Q(z,W)-(z-W)Q(u,v)\), \(R=f(z)-f(u)\), and \(N=(z-u)Q(W,v)-(W-v)Q(z,u)\). Direct multiplication gives
\[
 \Delta+N=(u-W)(z-v)(z+v-W-u).
\]
Let the dominant head satisfy \(u/W\to-1\), the tail \(v\to-z\), and set \(b=v+z,\delta=u+W\). The score equation gives
\[
 \delta=\frac{-T+f'(z)b+O(b^2)}{3W^2}+O((T+O(b))/W^4)
\]
as a formal valuation statement. When \(T=0\), \(b\not\equiv0\) implies \(\delta=O(bW^{-2})\) and \(\Delta,N\sim \mp2bW^2\) at any order of \(b\). If \(b\equiv0\) both factors are identically zero and the chart is not live. Thus no new tuned branch at \(T=0\). When \(T\ne0\), to change the ordinary phase limit \(-1\) requires \(b\sim(T/6)t^2\) (otherwise the leading coefficients are opposite and live). Write
\[
 u=-W-(T/3)t^2+O(t^4),\qquad
 v=-z+(T/6)t^2+\beta t^3+O(t^4).
\]
The first coefficients are \(\Delta/t=-2\beta-zT\) and \(N/t=2\beta-zT\). In the true original one-reference equation the needed leading \(t^3\varphi(S,B)\) is a nonzero constant times \(Q(z,Z)/(-z-Y)\). Call it \(A(z)\); it is not constant. With
\[
 \beta=\frac{zT(A(z)-1)}{2(A(z)+1)}
\]
we have \(N/t=-2zT/(A(z)+1)\) live, and the normalized equation solving for \(\beta\) has nonzero derivative \(2(A(z)+1)\) at generic \(z\). The normalized cubic score first solves for \(t u\) by its simple leading root \(-1\). Hence this is a genuine formal branch; any different Puiseux order of the perturbation after \(Tt^2/6\) gives limiting phase \(\pm1\) in the indicated ratio (in fact the extremes are \(-1\) and \(+1\)), not the nonconstant required limit. Denote it RF.

For clarity, the other valuation comparisons of the tangent note do not silently assume such simultaneous cancellation. If both raw coordinates have order \(W\) and nonzero leading coefficients \((a,b)\) with \(a^3-b^3=-1\), the fixed leaf phase is of order \(W^2\). Matching forces the leading moving determinant to vanish, hence \(a-b=\pm1\). The negative choice gives a zero raw leading coefficient; at the positive choice the leading switch is proportional to \(a(b+2)\ne0\). This is just the earlier comparable case. If both raws have order \(W^r\), \(r>1\), with primitive unequal leading ratio, the moving phase has order \(r+2\) and the fixed anchor phase at most \(\max(r,3-r)\), with its possible cancellation only lowering this order. If the leading raws agree, their gap has order \(3-2r\): the moving order is \(3r\), while the anchored order for \(r<3/2\) is \(5r-3\); for \(r>3/2\) the leading ratio of the moving and anchored phases is a fixed nonzero constant, incompatible with the nonconstant middle phase. Thus only the old high diagonal occurs at \(r=3/2\). For one order-\(W\) raw and one genuinely growing subordinate \(W^\eta\), \(0<\eta<1\), the earlier power comparison of the tangent note remains valid: for the only potential reflected cancellation in the dominant-head case, \(v+z\) is of order \(W^\eta\) while \(u+W\) is lower order \(W^{3\eta-2}\), making both opposite switch and determinant coefficients live. A bounded tail and dominant head with leading ratio different from \(-1\) have live order-three moving determinant and switch; for ratio \(-1\), unless the tail is \(-z\) they have opposite live order-two leading factors. Only the reflected tail analyzed above can change that leading ratio. The finite-head cases are those already classified. On the opposite boundary \(B=(W,z)\), the reversed reflected tuning has finite leading head \(u=-z\), a case §3 of the tangent note already allows; its score-only pole test uses only that leading head, not any higher Taylor coefficient.

## 2. Reflected absolute rank and every directional nonconstancy

Write the fixed leaf as \((X,Y)\), the middle anchor as \((Z,Y_M)\), and \(D_x=f'(x)\). In this section \(F=B_0=\beta_0+\pi(z+2Z)/q\), \(q=Q(z,Z)\), \(\pi=D_{Y_M}\ne0\), is the leading middle tangent numerator including its own constant subtraction. There are constants \(a,c\) with
\[
 A_0=a-\frac{D_X}{z+Y},\qquad C_0=c+\frac1{D_Y(z+Y)}.
\]
Here \(A,C\) are the leaf tangent denominator and score numerator of the normalized map \((B/A,C/A)\). The leaf formulas follow by differentiating \(-j u^3/(v-Y)\), \(j=X-Y\), and \(v_0=-z\). The common middle score lift has leading and first-order terms constant in \(z\).

If \(C_0/A_0\) is nonconstant, it is a Möbius function, with nonzero derivative in a regular local chart. Near \(z=Z\), the first \(t\)-jet of \(B\) has a genuine double pole from the middle \(D_Z/(z-Z)\) log correction. If \(Y\ne-Z\), all first \(A,C\) jets are regular there. Choose \(A\) or \(C\) as the local projective denominator, whichever is nonzero at \(Z\). The double pole then gives a transverse first jet, since the first jet of the projective score ratio and both leading derivatives are regular. If \(Y=-Z\), \(A_0\) has a genuine simple pole there, and the first jet of \(B/A\) has a simple pole: \(B_1/A_0\) has such a pole, while \(B_0 A_1/A_0^2\) is regular. The first jet of \(C/A\) is still regular, because the own double terms of \(C_1\) and \((C_0/A_0)A_1\) cancel at \(z=Z\); their ratio of leading coefficients is \(-1/(D_XD_Y)\), the value of \(C_0/A_0\) there. This proves rank two.

Now let \(k=C_0/A_0=-1/(D_XD_Y)\) be constant. The anchored leaf derivative in \(C-kA\) is precisely \(D_X^{-1}\partial_X\) (no \(\partial_Y\)). Let \(c_{\rm cof}=Q(X,Y)/(X-Y)\), \(V=Q(v,Y)/(v-Y)\). The fixed leaf log terms at orders \(u^{-1},u^{-2}\), before differentiating, are
\[
 v-c_{\rm cof}-X+V,\qquad
 v^2+\kappa+v c_{\rm cof}-(v-c_{\rm cof})^2/2-2XV-X^2/2+V^2/2 .
\]
These follow by expanding the three literal factors, with switch
\(- (v-Y)u^2[1+(X-V)/u+(XV+X^2+\kappa)/u^2]\).
Because \(u^{-1}=-t+O(t^4)\), \(v=-z+O(t^2)\), and the leading \(X\)-derivative is independent of \(v\), the \([t](C-kA)=\Gamma\) term is constant. Its second-order term is
\[
 [t^2](C-kA)=g_M(z)+
 \frac{(2v_0-c_{\rm cof})\,\partial_Xc_{\rm cof}-2Q(v_0,Y)/(v_0-Y)-X}{D_X},
 \qquad v_0=-z ,
\]
where \(g_M\) is the anchored middle \([t^2]\) score coefficient. This is affine in \(z\) except for simple poles at \(Z\) (middle residue \(2D_Z/D_{Y_M}\)) and \(-Y\) (leaf residue \(2D_Y/D_X\)). If \(\Gamma\ne0\), the first \(t\)-jet of the normalized score is already nonzero. Otherwise the second is nonzero unless the two indicated residues cancel, which requires \(Y=-Z,D_X=-D_{Y_M}\). In that case its coefficient of \(z\) is
\[
 \frac{2}{D_{Y_M}}(\partial_Xc_{\rm cof}+\partial_{Y_M}c_M)
 =\frac{2D_Z}{D_{Y_M}}\left(\frac1{(Z-Y_M)^2}-\frac1{(X+Z)^2}\right)
\]
using \(c_M=Q(Z,Y_M)/(Z-Y_M)\). It vanishes only if \(Y_M=-X\) or \(Y_M=X+2Z\). The first is incompatible with \(D_X=-D_{Y_M}\) and \(D_X\ne0\). The second gives the bounded quadratic menu \(3(X^2+(X+2Z)^2)+2\kappa=0\). Thus the only additional gate needed involves a bounded menu of the entire fixed middle chord for each \(Z\), costs \(O(nL)\) by actual middle-state readout, and is not an uncontrolled mixed-head gate. Outside it the normalized score is not constant off the boundary line; since the boundary tangent coordinate varies, this proves rank two.

Any direction with nonzero first component has a nonconstant leading projection. In fact the first coordinate has a middle \(q\)-pole at at least one of the two roots (only \(z=-Y\) could cancel one). This cannot cancel against the leading score ratio, which is constant or Möbius with at most a simple pole at the unique zero of \(A_0\). If that zero is itself a middle \(q\)-root, the first coordinate has a double pole there. The score-only direction is nonconstant by rank two. The two distinct middle roots and \(D_Z\ne0\) are the already paid gates.

## 3. RF versus every other boundary type

The old finite-tail and high-diagonal tangents are regular at both middle \(q\)-roots, versus a pole at one or both for RF. A nonrational finite head has a nonrational first coordinate, versus rational for RF. The old comparable branch either diverges in the tangent coordinate as \(t\to0\) or has first coordinate \(F/a_0\) with constant \(a_0\ne0\). In the latter case its residues at the two \(q\)-roots require the RF reciprocal \(1/A_0\) to take the same value at both roots under a homothety. A cancellation or higher pole there on the RF side would itself contradict the old simple pole. A nonconstant Möbius function cannot take the same value at those two roots.

Against a rational finite head the leading score coordinate is constant zero or a degree-two function \(C^\infty/A_{H0}\) on the \(z\)-line. The RF leading score coordinate is constant or Möbius. A homothety thus forces both constant, so \(C^\infty=0\) on the finite-head side. The first transverse score coefficients, \(\Gamma/A_0\) on RF and \(\Gamma_H/A_{H0}\) on the finite-head, are a constant multiple of functions of degree one and two respectively. These both must vanish. At the marked actual head \(z=x=X_H/\omega\) of the finite-head boundary, its second score numerator has a genuine simple pole and its leading denominator is regular. If \(x=-Y\) for the RF leaf, its shifted second normalized score is regular (the own simple pole is killed by the \(1/A_0\) zero), contradiction. Otherwise all opposite jets needed in the finite-head local valuation argument are regular at \(x\). That argument forces common \(F\) with a simple zero at \(x\), which is the sole projective zero of the RF denominator \(A_0\); the finite-head \(A_{H0}\) does not vanish at \(x\). That \(F\) at most cancels one of the two zeros counted with multiplicity of the degree-two \(A_{H0}\). Thus the finite-head tangent coordinate has a pole not shared by RF, or a higher-order pole at a \(q\)-root, impossible. This uses the previously paid \(B_0'(x)\ne0\) gate on the finite-head side.

## 4. Two reflected leaves: a third interpolation point

The two leading denominators \(A_{i0}=a_i-D_{X_i}/(z+Y_i)\) have different poles by actual tail injection, so cannot be proportional. If the two leading normalized score functions are nonconstant, they are Möbius and their affine equality forces their reciprocal \(1/A_{i0}\)'s to have a common pole. Comparing the two leading tangent residues at the middle \(q\)-roots forces \(1/A_{20}=\lambda/A_{10}\) at both. Indeed any missing pole from \(Y_i=-\zeta\) at one side cannot match the other side (the tails are distinct). If neither root is the common reciprocal pole, the difference of the two reciprocals has numerator degree at most one over the common linear denominator (or is affine if the pole is infinity), so two zeros force it to vanish. If a \(q\)-root is the common reciprocal pole, compare the double-pole tangent coefficient there to cancel the reciprocal pole itself, and use the other \(q\)-root to force the remaining constant to be zero. This contradicts the distinct poles of the original denominators.

If both normalized leading scores are constant, subtract them as in §2. A nonzero first transverse score at either side again forces proportional reciprocals, since it is a constant times \(1/A_{i0}\). Thus both \(\Gamma_i=0\). The second transverse scores are the exact \(g_M+\text{leaf}_i\) of §2, multiplied by \(1/A_{i0}\). At \(z=Z\) the middle simple pole is common. If exactly one \(Y_i=-Z\), its reciprocal zero cancels the entire possible simple pole; the other side still has a pole. Otherwise residue comparison gives \(1/A_{20}(Z)=\lambda/A_{10}(Z)\). If either reciprocal has a pole there, it must occur on both sides by the double-pole order, reducing immediately to the common-pole argument above. As before, either \(q\)-root with coincident reciprocal poles is already dealt with by that argument. In the remaining case the rational difference \(1/A_{20}-\lambda/A_{10}\), with numerator degree at most two, has the three distinct regular zeros \(Z,\zeta_1,\zeta_2\). It vanishes identically, contradiction. This closes the RF/RF case without a critical-value assumption about \(\Gamma\).

Thus this extra reflected branch satisfies the rank and nonconstancy prerequisites and cannot produce an affine homothety with itself or any previously classified boundary. It retains the original exact-readout and clean-direction wedge accounting; it neither makes the old same-carry fixed-word roster broad nor produces a signed lower. [Exact reflected Laurent regression](../experiments/b09_middle_reflected_finite_tail_jets.mjs) tests the literal identity, tuned phase at arbitrary live limits and anchored derivative coefficients in small finite fields; the uniform statements are the algebraic arguments above.
