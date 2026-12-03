# Physical C08 crossing: reciprocal phase, no exact-profile or crossed-weight descent

The genuine C02 fixed-\((p,t_0)\) covariance atom admits one more **bijective role change** on its eight actual integer roots. It does not replace the already established [C04 graph/CP44 half-label orientation distinction](support-c08-graph-voltage-native-fibres.md). It identifies the native B09 character after this particular crossing, and two genuine root fixtures rule out losing either that character or the original edge coefficient. The residual scalar theorem remains **OPEN**.

## 1. What the actual crossing preserves

Start from the exact [two-port provenance atom](https://github.com/Su-long-ai/math/blob/research/c02-projected-fiber-energy/checkpoints/c02-fixed-crossed-edge-two-port-provenance.md)
\[
 r=(x,x_2;y,y_2),\qquad s=(a,a_2;v,v_2),\qquad
 f(x)+f(x_2)-f(y)-f(y_2)=f(a)+f(a_2)-f(v)-f(v_2)=t_0.
\]
Here \(f(X)=X^3+\kappa X\), \(p\mid t_0\), and \(t_0\ne0\). Use the native source \(c=(x,y)\), target \(d=(a,v)\), and write
\[
 j=x-y,\quad q=a-v,\quad r_g=a-x,\quad s_g=v-y,\quad
 h=j-q=s_g-r_g,\qquad
 G=f(x)-f(y),\quad D=f(a)-f(v),\quad t_e=G-D.
\]
The true crossing sends
\[
 \mathcal X(r,s)=
 \big((x,x_2;a,a_2),\ (y,y_2;v,v_2)\big),\qquad
 (c,d)\longmapsto(c^\times,d^\times)=((x,a),(y,v)).
\]
It is an involution on the ordered eight slots and preserves eight-root distinctness. The two new records share the exact level
\[
 t_1=f(x)+f(x_2)-f(a)-f(a_2)
    =f(y)+f(y_2)-f(v)-f(v_2).
\]
Thus \(t_1\) is the old A02 score shift (with this orientation), not the old level \(t_0\). In particular, on the live \(\tau=t_1\bmod p\ne0\) sector the **same old prime does not divide this level**. For the active four-slot geometry
\[
 (j^\times,q^\times,r_g^\times,s_g^\times)=(-r_g,-s_g,-j,-q),\qquad
 h^\times=h,\quad t_e^\times=t_e .
\]
Consequently the literal graph voltage goes to
\[
 W_{\rm gr}^\times= -\frac{j t_e}{h}= -W_{\rm recut}-t_e,\qquad
 W_{\rm recut}=\frac{q t_e}{h}.
\]
The term \(t_e\) is the one true active-edge level, not \(t_0\) or \(t_1\). It is a score difference \(G-D\), and only cancels if a specific path sum has matching incidence at the vertices carrying those identical scores. It cannot be discarded per port.

## 2. Native phase is conjugated, not freely resampled

Let \(R(u,w)=u^2+uw+w^2+\kappa\). The unchanged native C07/B09 quotient equals
\[
 \theta(c,d)=
 \frac{[f(a)-f(x)][j^2R(a,v)-Gq]}
      {jG[r_gR(v,y)-s_gR(a,x)]}.
\]
Keep the live flags: \(j,q,r_g,s_g,h,t_e\ne0\), and nonzero source/target scores and numerator and denominator on both charts. The identity holds over \(\mathbb Q\) and over the residue field on this domain. Set \(U=f(a)-f(x)\), \(V=f(v)-f(y)\), and
\[
 \alpha=D/q^2-G/j^2,\qquad \beta=V/s_g^2-U/r_g^2.
\]
Factoring true secant gaps gives the exact normalized formula
\[
 \theta(c,d)=\frac U G\,\frac{jq}{r_gs_g}\,\frac{\alpha}{\beta}.
\]
Crossing replaces \(U,G\) by \(-G,-U\), respectively; interchanges the two gap products; and replaces \((\alpha,\beta)\) by \((-\beta,-\alpha)\). Hence
\[
 \boxed{\theta(c^\times,d^\times)=\theta(c,d)^{-1}}.
\]
A genuine multiplicative character therefore becomes its conjugate after crossing. This is **not** the source/target walk reversal, which gives \(\theta(d,c)=-(G/D)\theta(c,d)\). In particular the old quotient, its inverse, and the reversed-port gauge play different roles in the two oppositely oriented native record blocks.

If transported as a measure, the physical involution is lossless with the exact coefficient \(m_rm_s\) pulled back along \(\mathcal X^{-1}\); an outer \(n^{-4}\) also remains untouched. Neither crossing nor conjugation changes the order of the \(t_0\), \(\tau\), or cofactor projectors. The two obstructions below concern *new factorization assumptions*, not this exact transport identity.

## 3. The complete exact A02 translation profiles do not determine the native character

Take \(f(X)=X^3\), \(p=1307\), \(t_0=146384=112p\), and the ordered atoms
\[
\begin{array}{c|cc}
 &r&s\\\hline
1&(33,95;71,73)&(23,89;53,75)\\
2&(25,87;61,67)&(17,79;55,57).
\end{array}
\]
The support is the union of these 16 actual positive roots; they and their squares/cubes are all distinct mod \(p\). Every record lies on the same old exact nonzero level, and both source/target secants and both crossed charts are live.

For a crossed record let \(L(Z)\) be its exact integer level after translating all four of its roots by a formal shift \(Z\). These are just polynomial identities, not use of a shift on the original support. The two crossed records of **each** atom have exactly the same pair of complete translation polynomials:
\[
 L_+(Z)=176176+4992Z+48Z^2,\qquad
 L_-(Z)=176176+5808Z+48Z^2.
\]
Thus both atoms have exactly the same \(t_1\), both old derivative differences, both old ordinary differences, and \((\tau,c_{\rm A02})=(1038,952)\) where \(c_{\rm A02}=-L_+'(0)L_-'(0)\bmod p\). Nonetheless:
\[
\begin{array}{c|rrrr}
 &\theta(c,d)&\theta(c^\times,d^\times)&(\theta(c,d)/p)&m_rm_s\\\hline
1&1169&161&+1&1/9\\
2&960&1194&-1&1/4.
\end{array}
\]
Here \((\cdot/p)\) denotes the quadratic character. The last column counts the literal oriented old chord rows \(N_g=\#\{(u,w)\in A^2:f(u)-f(w)\equiv g\}\) of the indicated finite support. Reversing the original port orientations gives different phases again (the two quadratic signs then happen to agree); the order in the table is part of the assertion.

Therefore a scalar sign or an exact signed point mass cannot be recovered merely as a function of the complete paired A02 translation profiles, even without reducing their coefficients mod \(p\). This does not rule out cancellation or a strong estimate after summing *within* those profiles, and is not asserted on every more narrowly filtered support.

## 4. Non-rank-one inherited coefficients in a genuine crossed exact-score rectangle

The weight issue is independent of profile descent. Take \(p=491\), \(f(X)=X^3\) and the following disjoint pairs, specifying the two crossed vertices per side:
\[
\begin{array}{c|cc|cc}
i&U_i^+&U_i^-&V_i^+&V_i^-\\\hline
1&(8,136)&(4,152)&(2,24)&(50,96)\\
2&(60,132)&(41,151)&(18,20)&(59,93).
\end{array}
\]
Writing \(S(a,b)=a^3+b^3\), the four exact absolute scores, independent of \(i\), are
\[
 S(U_i^+)=2515968,\quad S(U_i^-)=3511872,\quad
 S(V_i^+)=13832,\quad S(V_i^-)=1009736.
\]
All crossed vertices have the identical exact level \(t_1=-995904\). Each of the four choices \(i,j\) pulls back to a genuine old covariance atom
\[
 ((U_i^+;V_j^+),(U_i^-;V_j^-))
\]
at the same old exact level \(t_0=2502136=5096p\). Its eight roots are distinct, its native and crossed secants are live, and its A02 axes are nonzero. In fact the absolute score planes are literally pinned, not just mod \(p\). On the support of these 16 distinct true roots the native score-color pairs are
\[
 \begin{pmatrix}(13,269)&(81,414)\\(443,386)&(20,40)\end{pmatrix}.
\]
Their original inverse coefficient product matrix and unchanged native phase matrix are
\[
(N_{g(r)}N_{g(s)})_{ij}=\begin{pmatrix}4&4\\6&4\end{pmatrix},
 \qquad
(\theta_{ij})=\begin{pmatrix}224&447\\471&330\end{pmatrix}.
\]
The reciprocal positive coefficient matrix is not rank one. The phase cross ratio is \(84\bmod491\), a nonsquare. Hence even the **quadratic sign matrix** is not an endpoint gauge on the crossed vertices. Ordinary character inversion does not change that quadratic obstruction. Moreover, a rank-one complex reweighting cannot reproduce the original complex coefficient in this rectangle: its magnitudes would give a rank-one positive coefficient matrix, already disproved.

In general at fixed crossed level the original-level membership is the relation \(t_0=S(U_i^+)-S(V_j^+)\); it is not unconstrained Cartesianness. This fixture makes even those exact scores constant, so the nonseparability is genuine rather than a residue-level or exact-level mismatch. It does **not** preclude a finite sum of product kernels, a bounded-degree relation majorant already priced by loss, or a new signed estimate on the pullback coefficients; it rules out a noise-free substitution by one crossed rank-one weight. A positive envelope is not a statement about the native signed lower.

The [regression](../experiments/check_support_c08_cross_partition_phase.js) checks the old and crossed levels, live flags, exact translation profiles, word orientation, original row counts, Legendre signs, and both non-rank-one statements. It separately tests the reciprocal algebra on 6495 generic ordered four-root charts for three cubics. The two physical examples have finite scope; they neither grow to a fixed-power excess nor refute the desired global bound.
