# The true across-arm switch does not carry the original mixed gauge

**Unrestricted scalar cubic eighth moment OPEN.** Related to the original [paired native prime wedges](https://github.com/Su-long-ai/math/blob/ac09d06b51f154fd08299c7f691b53f939b74118/notes/support-paired-prime-private-cycles-on-original-targets.md): regrouping the same eight actual endpoints preserves the scalar equation and the true large prime, but this prime then divides the *new carry*, not necessarily the new lag. Even normalizing the new multiplicative word by that carry cannot transfer the literal original mixed phase by separated gauges. Below this failure is witnessed on a true marked, fully private square with an old positive mixed curl.

## 1. Actual formulas before any reduction

Write \(E=(x,y,X,Y),\ F=(u,v,U,V)\) with common exact
\[
 C=f(x)-f(y)-f(X)+f(Y)=f(u)-f(v)-f(U)+f(V).
\]
The original lag is \(t=G(E)-G(F)\ne0\) with \(G(E)=f(x)-f(y)\), and the physical \(p\mid t\). In the new through-arm pairing, use the two actual rows
\[
      A=(x,u,y,v),\qquad B=(X,U,Y,V).
\]
Then \(C(A)=C(B)=t\), exactly. On four true differences \((a,b,c,d)=(x-u,y-v,X-U,Y-V)\) the canonical switched multiplicative polynomial is
\[
          I_{\rm sw}=t\, (ac-bd)(a-b)(c-d)cd .
\]
Thus \(I_{\rm sw}\equiv0\bmod p\). Write \(J=I_{\rm sw}/t\) as the indicated **integer polynomial before reduction**; one cannot divide by \(t\) in the residue field. This chosen normalized switch is not the original \(I(E,F)\).

Put \(l_E=x-X,\ m_E=y-Y,\ l_F=u-U,\ m_F=v-V\). The exact alternate switched additive port is
\[
 H'_{\rm sw}=\frac{C(l_El_F-m_Em_F)}{(l_E-m_E)(l_F-m_F)}
    =\frac C2\left(\frac{l_E+m_E}{l_E-m_E}
                  +\frac{l_F+m_F}{l_F-m_F}\right).
\tag{1}
\]
This follows directly from the true recut four raw differences and the fact that its alternate score coefficient is \(C\). Hence every rectangular curl of \(H'_{\rm sw}\) is zero on the literal live chart, over the integers or modulo any good odd prime. The switched additive mode is a separated gauge, not an extra mixing input. The normalized \(J\) is symmetric under \(E,F\) reversal (it is of total degree six in the four actual differences).

## 2. A different triangle identity for the unrearranged original phase

Define \(P(E)=f(x)-f(X)\). Then the **original** additive port is
\[
 H'(E,F)=\Delta P\left(\frac{\Delta X}{\Delta l}
                       +\frac{\Delta y}{\Delta m}\right),
 \qquad\text{where }\Delta S=S(E)-S(F).
\tag{2}
\]
Indeed its numerator quotient is
\((\Delta x\,\Delta y-\Delta X\,\Delta Y)/(\Delta l\,\Delta m)
=\Delta X/\Delta l+\Delta y/\Delta m\). In particular the original \(H'\) is antisymmetric. The original multiplicative transposition quotient, with top/bottom gaps \((j,r)\) on \(E\) and \((k,s)\) on \(F\), is exactly \(I(E,F)/I(F,E)=ks/(jr)\); its product around a true directed triangle is one by ordinary vertex cancellation. This last equality concerns a reversal quotient, not the original nonreversed triangle product.

For three real rows write
\[
 D_{Z,T}=\det\begin{pmatrix}1&Z_1&T_1\\1&Z_2&T_2\\1&Z_3&T_3\end{pmatrix},
 \qquad V_Z=(Z_1-Z_2)(Z_2-Z_3)(Z_3-Z_1).
\]
On the live directed triangle, (2) gives the exact curvature/area expression
\[
 \sum_{\rm cyc} H'(E_i,E_{i+1})
       =-\frac{D_{l,P} D_{l,X}}{V_l}
        -\frac{D_{m,P} D_{m,y}}{V_m}.
\tag{3}
\]
For example put \(a=Z_1-Z_2,b=Z_2-Z_3\). Adjacent \(P/Z\) and \(T/Z\) slopes \((A,B),(D,E)\) give
\(
aAD+bBE-(aA+bB)(aD+bE)/(a+b)
  = ab(A-B)(D-E)/(a+b)
  =-D_{Z,P}D_{Z,T}/V_Z
\).
Thus (3) is a true raw signed triangle area in each of the two projected head/tail planes, weighted by its score divided difference. Same large-prime \(G\)-matching does not formally make either area vanish or identify this with (1). Nothing here jointly assigns *additional* reverse or diagonal edges when a physical signed stock omitted them.

## 3. Verified two-prime physical non-gauge example

Use \(f(x)=x^3-111x\), \(C=220\), physical \(p=167\), and old \(q=191\). The four actual rows have parameters \(26748,453,22850,2820\) on the integer fixed-\(C\) family
\[
\big(140k^2+118k+17,\ 140k^2+108k+17,\
     70k^2+59k+10,\ 70k^2+19k-10\big).
\]
The first two rows are sources and the last two targets. The exact scores are distinct; all four lags are nonzero and divisible by \(pq\). Both the sixteen signed raw physical residues and sixteen signed \(f\)-values are injective up to sign at both primes. The original mixed labels and switched normalized \(J\) are live at both primes; all denominators in (1) are live. The [executed exact regression](../experiments/check_support_genuine_across_arm_recut_nongauge.js) evaluates the two recut ports directly from the literal new rows, independently of the displayed simplifications.

With rectangle order \((1,3),(2,3),(2,4),(1,4)\) and signs \(+,-,+,-\), the original \(H'\) curl is \(16\bmod167\), and the switched original-form \(H'_{\rm sw}\) curl is zero. The quadratic curl of the multiplicative comparison \(I/J\) at \(167\) is \(-1\). An active old mode at \(q\) with additive frequency 1 and primitive Mellin frequency 1 (the fixed generator of the regression) has real curl \(0.9963887527\ldots>0\).

Consequently for **any nonzero original additive index** at \(p\), any original tame character, any switch tame character, and any switch additive index, the two mixed matrices on this square are not gauge-equivalent by independent source and target factors. In the product of the four relative entries with signs \(+,-,+,-\), a separated gauge cancels; the original/switch additive quotient has exact order \(p\), and the tame quotient has order dividing \(p-1\). Their product cannot be one. The same conclusion holds after multiplying both matrices by the same old phase and the same nonzero physical weights, which divide out of the comparison. With the additive index omitted altogether the quadratic mismatch still disproves agreement for the same quadratic character.

For a fixed matched pair of sources at a true wedge, adding a recut third edge phase as an offset instead of substituting the across-arm matrix also does not create a new bounded-fibre theorem: whenever the two known source rays differ, the original relative \(I\) determines the target ray, and the [existing fixed-ray relative H′ \(\le 63\) receiver](https://github.com/Su-long-ai/math/blob/6ec5ac7707c4719955c54776ea8eab1f09260ef0/checkpoints/original-native-shallow-relative-pole-and-fourth-moment.md) prices a fixed triangle pair label on its stated same-prime chart. It does not bound how many triangle labels occur, or create a positive correlation between the two kernels. The finite square proves a same-measure obstruction to *algebraic gauge substitution*, not that useful signed correlation on a specifically selected macroscopic branch is impossible.
