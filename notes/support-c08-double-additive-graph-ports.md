# Two additive coordinates of the actual graph germ: joint port inverses without a character replacement assumption

The literal unit B04 graph germ has a genuinely additive second log coefficient \(X\) as well as its graph voltage \(W\). Both live on the same fixed-\((p,t_0)\) positive physical ports. The pair \((W,X)\) has all-boundary, translated fixed-boundary, and two-source joint difference fibre bounds at a compatible original prime bank. This gives a mathematically separate **two-additive** candidate for C08's positive lower, not a statement that \(X\) was already the original B09 quotient \(\theta\). The [same original physical \((H_{\rm gr},\nu)\), differing higher jet](support-c08-native-modular-germ-fibres.md) fixture rules out that shortcut.

Use the old literal graph order and exact scalar \(f(s)=s^3+\kappa s\). For source \(c=(x,y)\), target \(d=(a,v)\) put \(r=a-x,\ j=x-y,\ q=a-v,\ h=j-q,\ G=f(x)-f(y),D=f(a)-f(v),t=G-D\). Only \(p\) denotes a prime here. The graph-ordered coefficients of the [unit switch](support-c08-three-free-level-jet-code.md) are
\[
 W=\frac{rt}{h}=3T,\qquad U=A_1/(\alpha-1),\quad
 \alpha=(v-y)/r,\quad L_0=(y-x)/r .
\]
Define the actual second logarithmic coefficient
\[
 X=(1-U)T^2
   =\frac{r(r+h)(j+q)t^2}{9h^3}
   =\frac{(r+h)(j+q)}{9rh}W^2 .
\tag{1}
\]
Indeed \(1-U=\alpha(1-\alpha-2L_0)/(\alpha-1)\), with \(r+h=v-y\) and \(j+q=a+x-v-y\). In literal coordinates the coefficients of \(w^{-2},w^{-5}\) of a unit increment are respectively \(T,-UT^2\). Upon composition the \(w^{-2}\) coefficients add and the \(w^{-5}\) coefficients have the cross term \(-2T_{\rm first}T_{\rm second}\), so \(c_5+c_2^2\) is additive on genuine paths, including with nonzero \(\kappa\). Thus \(X\) is the actual additive edge coefficient of that order, not a choice of two characters. Under physical reversal \(T\mapsto-T,\ U\mapsto 2-U\), so both \(W\) and \(X\) change sign exactly. A skew Fourier kernel using these two additive phases consequently has the expected conjugate reversal on the actual graph.

Work on the live original \(p\)-chart with \(r,j,q,h,t\) units, true root score-injectivity for lifting, and \(p>5\). Extra flags for a particular assertion are stated separately.

## 1. One fixed true source and fixed (W,X) across all target boundaries: at most 9

Assume \(p\equiv2\bmod3\), so \(3c^2-3c+1\) has no root in \(\mathbb F_p\). For a given nonzero voltage \(W=z\), let \(C=9X/z^2\). The target gap \(q=-j\) forces \(X=0\) and allows only a cubic equation in \(a\), at most three residues. Otherwise (1) gives
\[
 r=\frac{(j-q)(j+q)}{C(j-q)-(j+q)} .
\]
Here \(j+q\) and \(h=j-q\) are nonzero on this subchart, so the denominator cannot vanish. Substitute this \(r\) and \(a=x+r\) into \(W=z\); clearing powers of the affine denominator gives an equation of degree at most 6 in \(q\). It is not an identity. At \(q=\infty\), if \(C\ne-1\) then \(r/q\to c=(C+1)^{-1}\in\mathbb F_p^\times\) and \(D\sim(3c^2-3c+1)q^3\), so \(W\) has a pole. If \(C=-1\), the affine denominator is the nonzero constant \(-2j\), \(r\) grows quadratically and \(W\) again has a pole. This gives the claimed total. No boundary or graph gap is presumed known. The original exact-\(t_0\) complementary chord provenance then gives the usual bounded-height divisor factor, just as for the previous graph one-character port inverse.

## 2. Two port curves at separately fixed actual boundaries cannot translate across distinct source companion roots

Fix \(c_i=(x_i,y_i)\) and target boundary \(a_i\), and vary its target gap \(q_i\). Put \(r_i=a_i-x_i\). In each chart the graph voltage has pole divisor \(2[\infty]+[j_i]\) and \(X\) has pole divisor \(5[\infty]+3[j_i]\), provided the relevant finite \(W\)-pole residue is nonzero, i.e. \(3j_i r_i^2(a_i+y_i)\ne0\bmod p\). These orders follow from (1); the leading coefficients at infinity are respectively \(r_i\) and \(r_i/9\) (in terms of \(q_i-j_i\)). The degrees 3 and 8 are coprime, giving birationality of each pair-label curve.

If the two pair-label curves are translates by a prescribed \((z_0,x_0)\in\mathbb F_p^2\), their unique birational parameter change has form
\(q_2-j_2=\lambda(q_1-j_1)\) over \(\mathbb F_p\). Comparison of the two pole-leading coefficients at infinity gives
\[
 r_2\lambda^2=r_1,\qquad r_2\lambda^5=r_1 .
\]
Since \(p\equiv2\bmod3\), \(\lambda=1\) and \(r_2=r_1\). Comparing the next coefficient of \(W\) gives \(j_2-a_2=j_1-a_1\), so \(y_2=y_1\bmod p\). This excludes any translate resonance between globally score-clean ports with distinct true source companions, including the two ports of a same true center, and also endpoint-disjoint source chords at different true boundaries. It does not exclude reuse of the same companion across two charts by fiat. In the nonresonant cases bounded-degree Bézout yields a bounded joint difference fibre in the two target gaps at those boundaries, and again \(M^{o(1)}\) physical old fixed-\(t_0\) lifts.

## 3. Two fixed distinct source chords, one shared unknown target chord: bounded joint differences across all boundaries

Here assume additionally that \(5\) is a nonsquare mod \(p\), and that the two true source boundary roots \(x_1,x_2\) and the two source companions \(y_1,y_2\) are pairwise distinct in their respective roles at \(p\) (only \(x_1\ne x_2,\ y_1\ne y_2\) are needed). For a fixed joint difference \((W_1-W_2,X_1-X_2)\) there are at most 60 live common target chart residues \((a,v)\). This is a shared-target statement, not the absolute half-label sum over two independent target states.

Put \(d_x=x_1-x_2,\ d_j=j_1-j_2,\ d_G=G_1-G_2\), and write \(L=W_1-W_2\) for the prescribed difference. The \(W\)-difference after clearing denominators has total degree at most 5, and the \(X\)-difference at most 12. At fixed \(q\ne0\) and unit \(h_i=j_i-q\) the \(W\)-difference is genuinely nonconstant in \(a\): it has degree three if \(j_1\ne j_2\), otherwise degree two because \(d_x\ne0\). Thus no live vertical component. For a putative common moving component use a place with \(q=\infty\) over the algebraic closure. If \(a/q\) is unbounded, the term
\[
 D\left(\frac{r_1}{h_1}-\frac{r_2}{h_2}\right)
\]
in the \(W\)-difference has leading size \(a^3/q\) if \(d_j\ne0\), or \(a^2\) if \(d_j=0\). In either case it dominates both the bounded prescribed difference and the source-score terms of size \(O(a/q)\). So put \(c=\lim a/q\).

The relevant Laurent comparisons are uniform if one first writes the slope \(a/q\) and then takes its limit. They give
\[
 \frac{r_1}{h_1}-\frac{r_2}{h_2}
    =\frac{d_x-cd_j+o(1)}q .
\]
For \(P_i=r_i(r_i+h_i)(j_i+q)/h_i^3\), each \(P_i\) has common limit
\(P_0=-c(c-1)\), and
\[
 P_1-P_2=\frac{(2c-1)d_x+(3c-4c^2)d_j+o(1)}q .
\tag{2}
\]
If \(3c^2-3c+1\ne0\), then \(D\sim(3c^2-3c+1)q^3\). Finiteness of \(W_1-W_2\) forces \(d_x=cd_j\). Because \(d_x\ne0,\ d_x-d_j=y_1-y_2\ne0\), necessarily \(d_j\ne0\) and \(c\ne0,1\). Now the leading \(q^5\) coefficient of \(9(X_1-X_2)\), using \(9X_i=P_i(G_i-D)^2\), is a nonzero scalar times \(2c(1-c)d_j\) by (2), contradiction.

If \(3c^2-3c+1=0\), then \(c\notin\mathbb F_p\). Thus \(d_x-cd_j\ne0\), and the \(W\)-difference gives \(D/q\to\gamma=(-cd_G-L)/(d_x-cd_j)\). If \(d_G\ne0\) this \(\gamma\ne0\). Here \(P_0=1/3\) and (2)'s numerator is \((2c-1)d_x+(-c+4/3)d_j\). Cancellation of the leading \(q\) coefficient of the \(X\)-difference would therefore give
\[
 (-cd_G-L)((2c-1)d_x+(-c+4/3)d_j)
    -\tfrac23 d_G(d_x-cd_j)=0.
\]
Equate its two base-field coefficients using \(c^2=c-1/3\):
\[
 L(3d_x-4d_j)=d_Gd_j,\qquad
 L(6d_x-3d_j)=-d_G(3d_x-d_j).
\]
Eliminate \(L\) to get \(9d_x^2-9d_xd_j+d_j^2=0\), impossible for \(d_G\ne0\) on the chosen prime bank since its discriminant is \(45\). If \(d_G=0,\ L\ne0\), then \(\gamma\ne0\), and cancellation instead forces \((2c-1)d_x+(-c+4/3)d_j=0\), impossible by the two coefficient equations and \(p>5\). Finally \(d_G=0,L=0\) gives \(r_1/h_1=r_2/h_2\) identically on the live component, since its common crossed level does not vanish. This is inconsistent now with \(c\notin\mathbb F_p\). Thus there is no live common component in any case, and the degree product gives at most 60 residue targets as claimed.

The fixed-progression \(p\equiv263\bmod1740\) simultaneously preserves the previous \(263\bmod348\) and gives \(p\equiv3\bmod5\); it is a positive-density option for any first-prime supplier allowing that choice before extraction. The result for a fixed single port or fixed-boundary translated curves does not need the extra condition at 5.

## 4. What can and cannot be inserted in the original weighted energy

The **positive** C08/CP18 partition can be rebuilt on the same \(\Theta\) using the two directed additive holonomies of the actual graph, \(H=\sum W\), \(J=\sum X\), with the same Cauchy lower \(\Theta^2/p^2\) (and old normalization factors). The original Kőnig matching-cover argument applies to the corresponding absolute two-port pair-label measure by §1, with \(K_t,\mathcal P_t\) unchanged. The finite translated-curve and shared-target difference theorems above are additional real local inputs for cross-center transversality, not a proof of the unproved edge-concentrated total sum. No claim is made that \(X\) can replace the original B09 character in a signed comparison that requires its particular value before positivity.

One related exact experiment is to keep the true \(\nu\) and shear the *one* additive label by \(H_\tau=H+\tau J\). This retains the two-dimensional \(\Theta^2/[p(p-1)]\) lower separately for each \(\tau\), but averaging \(\tau\) gives the exact sum of the joint \((H,J,\nu)\) collision and \(1/p\) times the \(\nu\)-collision on pairs with unequal \(J\). Thus the needed \(\nu\)-only term is not supplied by the shear. This accounting distinguishes it from a false extra projector. In the edge-concentrated lane, the missing step is still a true old-weight cross-center/outer occupation or spectral estimate, not a bounded local port fibre.

[Exact regression](../experiments/support_c08_double_additive_graph_ports.js) checks the physical additivity, one-port inverse and two-source joint differences in several actual residue fields (including equal score and equal gap inputs), and the distinct \(X\)-labels of the true original fixed-\((p,t_0)\) graph-half ambiguity.
