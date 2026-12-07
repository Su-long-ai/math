# Two structural lines of the actual alternate second digit

**Unrestricted scalar eighth moment OPEN.** This is a matched-weight null diagnostic for taking a second digit after three physical recut co-bins. The two surviving lines have exactly the natural collision scale on the complete tangent law. This is not an old unregularized character, a matching excess-specific lower, or a counterexample to the scalar theorem.

## 1. Actual co-bins and the literal lift

Use actual rows \(E=(x,y;X,Y)\) and \(F=(u,v;U,V)\), with the same exact crossed score \(C=f(x)-f(y)-f(X)+f(Y)\), \(f(Z)=Z^3+\kappa Z\). Let \(G_1=f(x)-f(y)\), \(G_2=f(x)-f(X)\), and \(S_3=f(x)+f(Y)\) on \(E\), and read the corresponding values on \(F\). All three are genuine unary values on the same two physical rows. Congruence of \(G_1,G_2\) and equality of \(C\) force the four coordinate score differences to coincide modulo \(p\); congruence of \(S_3\) then forces all four to be zero for odd \(p\). For pure cubes at \(p\equiv2\bmod 3\) this is the exact same complete-raw-residue co-bin (cube bijective). For other cubics we use the complete raw co-bin itself, a distinct stronger cut. At one exact \(C\) this partition has at most \(3p^3\) parts by the monic fourth-coordinate equation, so nonnegative symmetric Jensen on the original roster gives at least \(m_C^2/(3p^3)\) before any liveness/defect removal. This is one partition at one modulus, not a zero-cost supplement to the old \(p\mid G_1(E)-G_1(F)\) supply. No liveness after this partition is inferred from its Jensen bound.

Freeze one common raw residue type. Put \(\delta=(E-F)/p\bmod p\) and \(A=f'(x),B=f'(y),D_X=f'(X),D_Y=f'(Y)\) in \(\mathbb F_p\). Work at odd \(p>3\) with \(A-D_X,B-D_Y\ne0\). Actual equality of the integer \(C\) gives
\[
 s=A\delta_1-D_X\delta_3=B\delta_2-D_Y\delta_4,\quad
 a=\delta_1-\delta_3,\quad b=\delta_2-\delta_4 .
\]
This is an invertible linear choice on the tangent hyperplane. More concretely, pick one actual row in the raw co-bin as origin; top lifts of the true rows give individual top triples in \(\mathbb F_p^3\), and the displayed \(s,a,b\) are their pairwise differences. Put \(\alpha=(A-D_X)^{-1}\), \(\beta=(B-D_Y)^{-1}\), and \(\gamma=1+D_X\alpha+D_Y\beta\).

The literal alternate additive word from [the physical alternate two-port calculation](https://github.com/Su-long-ai/math/blob/6392ba73b7d8f5bda4aea830cdd35f61f5bc6919/notes/support-native-two-alternate-additives.md) is
\[
 H'=(G_2(E)-G_2(F))
 \left[\frac{x-u}{(x-X)-(u-U)}+\frac{y-v}{(y-Y)-(v-V)}-1\right].
\]
Both horizontal denominators are zero modulo \(p\) on the selected co-bin, so the old regular formula modulo \(p\) does not apply. When \(ab\ne0\), both exact denominators have valuation one, and the bracket is \(p\)-integral. The true local lift satisfies
\[
 H'/p=s^2(\alpha/a+\beta/b)-\gamma s\pmod p. \tag{1}
\]
Indeed \(\delta_1=\alpha(s-D_Xa)\), \(\delta_2=\beta(s-D_Yb)\) and \((G_2(E)-G_2(F))/p=s\) modulo \(p\). The term \(-\gamma s\) is exactly a separate source/target unary gauge on the same coarse co-bin. If \(ab=0\), this particular lift is deliberately masked off; we claim no lower for the mask from the preceding co-bin lower.

## 2. Matched Fourier identity, including both structural lines

Fix any actual nonzero \(\xi\in\mathbb F_p\) and put
\[
 K_\xi(s,a,b)=1_{ab\ne0}e_p\big(\xi s^2(\alpha/a+\beta/b)\big),\quad
 t_0=-\beta/\alpha .
\]
For the unnormalized transform with negative sign and dual variables \((\nu,\ell_1,\ell_2)\) one has exactly
\[
 \widehat K_\xi=
 p1_{\nu=0}(p1_{\alpha\ell_1=\beta\ell_2}-1)
 +p\sum_{\rho\ne0,t_0}
  \chi\!\left(\xi(\alpha+\beta/\rho)(\ell_1+\rho\ell_2)+\nu^2/4\right). \tag{2}
\]
Here \(\chi(0)=0\). Indeed set \(b=\rho a\). On \(\rho=t_0\) use additive orthogonality. On the other lines complete the square in \(s\) with \(c=\xi(\alpha+\beta/\rho)\ne0\); the subsequent nonzero-\(a\) quadratic Gauss sum multiplies the first by another Gauss factor. Because \(\tau_\chi^2=\chi(-1)p\), the combined sign gives precisely \(p\chi(c(\ell_1+\rho\ell_2)+\nu^2/4)\).

Off \(\mathscr L_s=\{(\nu,0,0)\}\) and \(\mathscr L_R=\{(0,\ell_1,\ell_2):\alpha\ell_1=\beta\ell_2\}\) the sum in (2) is \(O(\sqrt p)\): the rational argument has a simple pole at zero when \(\ell_1\ne0\) or at infinity when \(\ell_2\ne0\); equivalently multiply by \(\rho^2\) to use the quadratic-character bound for a nonsquare polynomial of degree at most three, after removing square factors and the two omitted points. On \(\mathscr L_s\setminus0\) the eigenvalue is \(p(p-2)\), at zero \(p(p-1)\), and on \(\mathscr L_R\setminus0\) it is \(p(p-1)-p\chi(-\xi\beta\ell_2)\). For the last equality the argument is \(\xi\alpha\ell_2(\rho-t_0)^2/\rho\), whose character sums to \(-\chi(-\xi\beta\ell_2)\) over the retained \(\rho\).

Fold any nonnegative original unary row weights in this actual coarse co-bin onto their actual top triples, writing the resulting weights \(\omega(z)\); an atom weight is the total of its true row weights, not a count of residue points. Write \(W=(\sum_z\omega(z))^2\) and let \(W_s,W_R\) be the actual same-roster pair masses of \(s=0\) and \(R=a/\alpha+b/\beta=0\) respectively, **before** masking the dead \(ab=0\) chart. Multiplying the literal additive test by the separate gauges just identified, its exact weighted sum on \(ab\ne0\) is
\[
 \sum_{z,z'}\omega(z)\omega(z')K_\xi(z-z')
 =W_s+W_R-W/p+O\!\left(p^{3/2}\sum_z\omega(z)^2\right). \tag{3}
\]
To see this use the actual \(|\widehat\omega|^2\) in \(p^{-3}\sum \widehat K_\xi|\widehat\omega|^2\): subtract \(p^2\) on the union of the two lines, each line gives its own exact collision mass, and the origin was counted twice. The expression is real by reversal of the actual ordered pair. Equation (3) does not use an arbitrary two-shore weighted mask or a uniform sample in place of the actual weights.

Both \(W_s,W_R\) are always at least \(W/p\) by same-roster Cauchy. The first collision is exactly the alternate true \(p^2\)-divisibility \(p^2\mid G_2(E)-G_2(F)\), the second is precisely the zero quadratic coefficient of (1) when \(ab\ne0\). Neither is evidence of excess by itself; on the complete uniform tangent law the exact signed mass is \(W(1/p-1/p^2)\), as follows from the origin eigenvalue, and both collisions are \(W/p\). Also, an old true second-lag co-bin is generally a distinct plane:
\[
 (G_1(E)-G_1(F))/p=(A\alpha-B\beta)s-AD_X\alpha a+BD_Y\beta b.
\]
If \(AD_XBD_Y\ne0\), this linear functional is not dual to \(\mathscr L_s\). In pure characteristic \(p\equiv11\bmod12\), it cannot be dual to \(\mathscr L_R\) either: the latter requires \(AD_X\alpha^2+BD_Y\beta^2=0\), a sum of two nonzero squares. Thus neither an old true higher divisibility nor a nonprincipal match at the natural \(W/p\) scale is an excess-only lower.

## 3. Precise further gate

For this transfer one would need e.g. a genuine \(p^2\)-top collision cap \(\sum\omega^2=o(W/p^{5/2})\) and a supra-baseline \(W_s-W/p\) or \(W_R-W/p\) on the **same billed coarse-bin stock**, or another matched upper/observable which rejects the complete tangent null. A first-digit raw cap does not control the conditional top atoms. The preceding \(p^{-3}\) Jensen source cannot be combined at the \(p^{-1}\) original modulus-one price, and liveness and physical repeated-root removals must also be paid at the marked scale if needed. This is an exact diagnostic, not a claim that these stronger inequalities follow from \(T\).

The standalone regression checks the transform on 4,723 actual choices of dual frequencies and supplied parameters in small fields, the literal digit identity on 13,184 ordered all-distinct genuine integer octets at nonzero old lag, and nine weighted folds of original integer rosters. The 372 pure \(p=11\) charts verify the old plane excludes both structural lines. Run `node experiments/check_support_native_alternate_second_digit_null.js`.
