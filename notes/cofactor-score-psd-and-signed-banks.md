# Actual cofactor–score shears and a centered signed third-edge bank

These are conditional cuts and structural inverses, not a bound on the scalar eighth moment.

Let \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\). After integral affine depression and a fixed dilation of the score of an integral cubic \(P\), write \(f(X)=X^3+kX\) in the actual coordinate \(X=3\alpha x+\beta\). A balanced moment is unchanged by the scalar dilation and constant. All degrees and coefficient heights are bounded polynomially. Put \(F(\xi)=\sum_{x\in A}e(\xi f(X))\), \(T_j=\int|F|^j\). The true ordered chord \(e=(x,y)\) carries
\[
 h_e=X-Y,\qquad C_e=X^2+XY+Y^2+k,\qquad V_e=h_eC_e=f(X)-f(Y).
\]
Each nonzero score has \(M^{o(1)}\) actual pairs by the binary difference divisor bound; the zero score has \(O(n)\) by fibers of size at most three. Thus \(T_4\ll_\eta M^\eta n^2\) and \(T_6\ll_\eta M^\eta n^4\).

## Cofactor–score shear rows

For integers \(a,b\), not both zero, of polynomial height, set \(L(e)=aC_e+bV_e\). If \(b\ne0\), every nonzero \(L\) fixes \(C_e\) up to divisors of \(L=C_e(a+b h_e)\); then \(h_e\) is fixed, and \(4(C_e-k)=h_e^2+3(X+Y)^2\) fixes both endpoints up to bounded multiplicity. If \(b=0\), a cofactor row is a definite norm row by \(4(C_e-k)=(2Y+X)^2+3X^2\), always divisor-sized, including zero norm. In the nonvertical case the row \(L=0\) is contained in the union of \(C_e=0\) and one fixed gap row of at most \(n\) edges. For the actual Fourier bank \(E_{L,r,t}(\xi)=\sum_e {\bf1}_{(L,r,t)}(e)e(\xi V_e)\), with the original endpoint residues \(r,t\bmod q\), these row counts give pointwise
\[
 \sum_{L,r,t}|E_{L,r,t}(\xi)|^2\ll_\eta M^\eta n^2.
 \tag{1}
\]
Deleting arbitrary actual pairs only helps. It is the mass squared of the actual rows, not an unweighted density estimate.

A separate exact cut follows: assuming all four chord scores are nonzero, requiring the first three actual \((C,V)\) points to be collinear costs \(O_\eta(M^\eta n^4)\). The first two points choose the line. A nonorigin line, or any vertical line, has divisor-sized chord support. A nonvertical line through the origin forces a common gap for the three chords, costing \(\sum_h L_h^3\le n^4\) since \(L_h\le n\), \(\sum_h L_h\le n^2\). Coincident first points cost the same by nonzero binary-score multiplicity. The cases of a zero chord score are already within the standard \(M^\eta n^5\) budget. No collinearity is forced here.

## Positive banks retain a marked actual third chord

Take real symmetric, entrywise nonnegative PSD matrices \(K_s\) on the actual root set. Put \(z_x(\xi)=e(-\xi f(X))\), \(G_s=z^* K_s z\) and assume
\[
 D=\sum_s \operatorname{tr}K_s,\qquad \sum_s K_s\succeq \rho\,{\bf1}{\bf1}^{\mathsf T}.
\]
For each \(s\) prescribe a shear \(L_s=a_s C+b_s V\), independently of the test prime \(p\); dependence on \(A\) and a fixed \(q\) is harmless. Define
\[
 J_q(\theta)=\sum_s\int |F(\xi)|^2G_s(\xi)
  \sum_{r,t\bmod q}\left|\sum_L E^{(s)}_{L,r,t}(\xi)e(\theta L)\right|^2d\xi.
\]
This is pointwise nonnegative with nonnegative actual counting coefficients. At \(\theta=0\) the inner square sum is independent of \(s\) and equals \(U_q=(\sum_r |F_{A_r}|^2)^2\ge |F|^4/q^2\); hence \(J_q(0)\ge \rho T_8/q^2\). The scalar binary multiplicity yields
\[
 \int |F|^2G_s\ll_\eta M^\eta n\,\operatorname{tr}K_s.
\]
Indeed the zero-score weighted mass is at most three times the trace (use the PSD entry bound in each scalar fiber), and the remaining contribution is at most \(M^\eta {\bf1}^{\mathsf T}K_s{\bf1}\le M^\eta n\operatorname{tr}K_s\). Therefore (1) gives \(\widehat J_q(0)\ll_\eta M^\eta n^3D\). For coprime \(p,q\) the nonzero tag of the two inner actual edges is divisible by \(pq\) on the chosen residue condition, and its weighted count is at least
\[
 N_{p,q}^{\ne0}\ge \frac{\rho T_8}{pq^2}-O_\eta(M^\eta n^3D).
 \tag{2}
\]
This follows by summing the nonnegative grid terms \(J_q(j/p)/p\) and subtracting only its exact zero Fourier coefficient. The bank weight is \(K_s(x_3,y_3)\) on the actual third chord; the fourth chord is unconditioned. For a partition into \(K\) root parts, take their all-ones rank-one banks, giving \(D=n,\rho=1/K\). More generally \(K_s=w_s w_s^\mathsf T\), \(w_s\ge0\), gives \(\rho=1/\sum_s c_s^2\) if \(\sum_s c_s w_s={\bf1}\).

Suppose \(M\le n^C\), \(T_8\ge n^{5+\delta}\), \(p\asymp n^a\), \(q\asymp n^b\), and the partition size is \(K\le n^\kappa\). A strict \(a+2b+\kappa<1+\delta\) makes the per-\(p\) lower positive with a power margin. For fixed \(q\), an actual tuple determines its unique bank from the third pair, and its polynomial-height integer \(L_s(e_1)-L_s(e_2)\ne0\) has only \(O_{a,C}(1)\) prime divisors in the \(p\)-band (with the label height exponent included in the constant). Thus all repeated-root tuples summed over \(p\) cost \(O_\eta(M^\eta n^5)\), negligible against the summed lower when \(\kappa+2b<\delta\). For soft banks the same upper has a factor \(\sup_{x,y}\sum_s K_s(x,y)\), by retaining \(s\) inside the weighted tally. For typical prime \(q\), the [standard actual](reflected-pair-rows-and-dominant-moduli.md) \(q\)-paired repeat count improves to \(M^\eta n^{5-b}\), after the zero inner subtotal is removed per \(p\) at cost \(M^\eta n^4\) in the partition version; then \(\kappa+b<\delta\) suffices. For distinct survivors, \(q\) itself has bounded multiplicity in its prime band since it divides a fixed nonzero matched inner root difference. Fixing \(q\) before choosing the bank is consistent with the \(p\)-average. These bounds do not give an arithmetic upper on the surviving nonzero tags.

## Cost of exact third labels in the PSD method

If a bank's off-diagonal support uses at most \(H\) cofactor labels of its third chord, the graph degree is at most \(2H\): at a fixed actual \(X\), the equation for \(Y\) at any one cofactor is quadratic. The PSD entry inequality gives
\[
 \rho n^2\le\sum_s {\bf1}^{\mathsf T}K_s{\bf1}\le (1+2H) D .
\]
At \(p\asymp n\), \(T_8\asymp n^{5+\delta}\), \(0<\delta<1\), (2) therefore requires at least \(n^{1-\delta-o(1)}\) labels per viable coarse bank even with \(q=1\). This is a restriction on these PSD budgets, not on all possible signed bounds. An exact length label has the same degree-at-most-two issue. Concretely the exact-pair rank-one banks \(w_{\{x,y\}}={\bf1}_x+{\bf1}_y\) have \(D=n(n-1)\). Taking each \(c_s=1/(n-1)\) gives \(\sum c_s^2=n/(2(n-1))\asymp1\) but a zero-row budget \(M^\eta n^5\), too high for dominant \(p\).

## Exact signed diagonal removal and the remaining signed/triangle estimate

On the injective tail, index now by unordered distinct actual pairs \(s=\{x,y\}\), choose one orientation, and mark its gap \(h_s\ne0\), cofactor \(C_s\), score \(V_s=h_sC_s\ne0\). Use the exact moving shear \(L_s(e)=V_e-h_s C_e\) and form \(J_q^\pm\) with \(K_s^\pm=({\bf1}_x\pm{\bf1}_y)({\bf1}_x\pm{\bf1}_y)^\mathsf T\). Both kernels are PSD, but \(K_s^-\) has negative entries. The signed observable \(\mathcal J_q=(J_q^+-J_q^-)/2\) cancels the diagonal exactly. Its Fourier coefficients are nonnegative true counts because the matrix difference divided by two is exactly the actual two-orientation off-diagonal adjacency. It is not known to be pointwise nonnegative. At zero the signed observable genuinely retains the unrestricted mass:
\[
 \mathcal J_q(0)=\int |F|^2(|F|^2-n)U_q\ge T_8/q^2-nT_6 .
\]
Here \(\int |F|^2 U_q\le T_6\) by nonnegative counting and the inner residue restrictions. The repeat cost \(nT_6\ll M^\eta n^5\) is negligible for \(2b<\delta\).

There is also an exact two-label reduction of its zero-row term. Let \(Z_6(q)\) count actual triples of nonzero chords \((e_1,e_2,s)\) with the two inner residue matches and either orientation \(\varepsilon=\pm1\) of the marked third chord, satisfying
\[
 V_1-V_2+\varepsilon V_s=0,\qquad C_1-C_2+\varepsilon C_s=0 .
\]
Here and in the rest of the signed section work on an injective tail, so an off-diagonal third chord has nonzero score. When the fourth score is zero, the first identity and \(L_s(e_1)=L_s(e_2)\) are equivalent to these two identities, since \(V_s=h_s C_s\) and \(h_s\ne0\). If one of the inner scores is zero instead, this branch costs \(M^\eta n^4\) including the zero fourth chord: at each of \(O(n^2)\) banks the other inner score is a known nonzero value, and the two zero-score slots each cost \(O(n)\). When the fourth score is nonzero, the square-row population bound gives \(M^\eta n^2\) inner pairs per bank and the fourth pair has divisor-many lifts. Altogether
\[
 0\le\widehat{\mathcal J}_q(0)\ll_\eta M^\eta n^4+n Z_6(q).
\]
In fact there is an unconditional fixed-anchor triangle bound \(Z_6(q)\ll_\eta M^\eta n^3\), even after dropping the inner residues. Relabel the two inner edges if necessary to write \((C_2,V_2)=(C_1,V_1)+(C_s,V_s)\). Fix \(e_1\) and the first actual depressed endpoint \(X\) of \(s\), only \(n^3\) choices. Write \(Y\) for the unknown second endpoint and
\[
 D(Y)=C_1+X^2+XY+Y^2+k,\qquad Y_0=X-h_1.
\]
Since \(D=C_2\ne0\), the two identities imply
\[
 D(Y)\mid V_2-(X-Y)D(Y)=C_1(Y-Y_0).
\]
The identity \(D(Y)-D(Y_0)=(Y-Y_0)(Y+Y_0+X)\) then gives \(D(Y)\mid C_1D(Y_0)\). On a fixed sufficiently far tail \(C_1>|k|\), so \(D(Y_0)>0\) by the nonnegative norm \(X^2+XY_0+Y_0^2\). The removed original roots are a bounded set depending only on the cubic. Alternatively in the triangle count itself, the exceptional fixed \(e_1\) with \(C_1\le |k|\) have bounded many endpoints by the positive definite norm, and choosing \(s\) arbitrarily costs only \(O(n^2)\). Thus use the integer divisor bound at polynomial height. Each divisor fixes at most two \(Y\), and then \(C_2\) and \(h_2=V_2/C_2\) fix at most two endpoint pairs. In particular
\[
 \widehat{\mathcal J}_q(0)\ll_\eta M^\eta n^4 .
\]
The same proof covers the synchronized orientation version below. It is not a joint fourth-moment estimate; it counts exactly the signed triangles that occur in the zero-tag subtraction.

Finally the exact grid formula is
\[
 N_{p,q}^{\ne0}(\mathrm{genuine})=
 \frac{\mathcal J_q(0)}p+\frac1p\sum_{j=1}^{p-1}\mathcal J_q(j/p)-\widehat{\mathcal J}_q(0).
\]
The three-chord term is already small at the target normalization. A suitable lower on the signed nonzero-mode average would recover a dominant-modulus inverse with the *exact* third length. The observable cancels the artificial diagonal and has the advertised zero-mode lower, but no such signed spectral bound is established. Dropping \(J_q^-\) reintroduces the PSD diagonal budget rather than solving it.


## Synchronized orientation gives a mixed linear-twist formula

One can instead orient the marked third edge \(s\) and synchronize the slope with its signed orientation: its score is \(V_s\) and its shear is \(V-h_s C\), rather than using a fixed slope for both scores of an unordered edge. Define
\[
 B_\ell(\beta)=\sum_{\substack{e_1,e_2\text{ with the same ordered residue pair}\\C_1-C_2=\ell}}
   e\!\left(\beta(V_1-V_2)\right),\qquad
 F_{\rm lin}(\xi,u)=\sum_{x\in A}e\!\left(\xi f(X)+uX\right).
\]
The actual oriented-off-diagonal test is exactly
\[
 \mathcal J_q^{\rm or}(\theta)=\int |F(\xi)|^2
 \sum_\ell B_\ell(\xi+\theta)
   \bigl(|F_{\rm lin}(\xi,-\theta\ell)|^2-n\bigr)\,d\xi .
\]
Indeed each combined exponential is
\(e(\xi(\Delta V+V_s)+\theta(\Delta V-h_s\ell))\); the full sum over the two actual third endpoints is \(|F_{\rm lin}(\xi,-\theta\ell)|^2\), and exactly \(n\) diagonal pairs are removed. Its coefficient at integer \(L\) counts actual tuples with \(L=\Delta V-h_s\ell\); reversing all ordered chords changes \(L\) to \(-L\), so the transform is real. Its value at \(\theta=0\) agrees with the signed unordered version. The same zero-tag bound holds with the triangle equations \(\Delta V+V_s=\Delta C+C_s=0\), with no arbitrary uncorrelated sign or slope. This is an exact angular linear twist, not a new positivity assertion: \(B_0\) is an equal-cofactor square function, but for \(\ell\ne0\) a mixed coefficient need not be nonnegative, and subtracting \(n\) also prevents a general positivity inference.

Pointwise nonnegativity actually fails. For \(q=1\), \(A=\{2,5,6,8\}\), and \(f(X)=X^3+11X\), the coefficient counts of \(\mathcal J_1^{\rm or}\) in the twelve tag residue classes are \((416,36,96,194,104,16,384,16,104,194,96,36)\). At \(\theta=5/12\) the sum is exactly \(24-20\sqrt3<0\). This occurs at a prime angle as well: \(A=\{5,8,15\}\), \(f(X)=X^3+21X\), \(q=1\), and \(\theta=9/31\) give a value strictly between \(-0.164\) and \(-0.163\), by the [exact finite check](../experiments/cofactor_score_shear_checks.py) with rational cosine bounds. This does not rule out a lower bound for an average of nonzero prime angles or for extremal large inputs.

## A separate joint two-chord representation cut

On the positive-cofactor tail define \(r_2(K,\ell)\) to count pairs of actual chords with \(C_1+C_2=K\) and \(V_1+V_2=\ell\). Fix the first endpoint \(X\) of the first chord and write \(C'(Y)=K-C(X,Y)=C_2>0\). Then
\[
 C'(Y)\mid V_2-(X-Y)C'(Y)=\ell-K(X-Y).
\]
Consequently \(C'(Y)\) divides the fixed integer
\[
 Q(X)=K^2(K-k-3X^2)+3K\ell X-\ell^2.
\]
Indeed set \(Y_0=X-\ell/K\), note \(K(Y-Y_0)=\ell-K(X-Y)\), and use
\[
 K^2(C'(Y)-C'(Y_0))=-[K(Y-Y_0)]\,[K(Y+Y_0+X)].
\]
As \(K>0\), the exceptional equation \(Q(X)=0\) has at most two actual first endpoints. For each such \(X\), allowing every actual \(Y\) and then reconstructing \((C_2,h_2)\) costs \(O(n)\); nonexceptional \(X\) cost divisor-many. Thus \(r_2(K,\ell)\ll_\eta M^\eta n\). In particular the fourth moment of the true two-label chord measure is at most \(O_\eta(M^\eta n^5)\) from this estimate, not \(O_\eta(M^\eta n^4)\).

If the additional signed label \(s=h_1+h_2\) is fixed, the identity
\[
 2\ell-sK=(h_1-h_2)(C_1-C_2)
\]
gives a uniform divisor-sized representation count when the left side is nonzero. If it is zero and \(C_1=C_2\), fix the first pair from its definite norm row; the known \(s\) fixes \(h_2\), completing the second pair up to bounded multiplicity. If \(h_1=h_2=h=s/2\), the two actual endpoint sums \(u_i=X_i+Y_i\) satisfy \(3(u_1^2+u_2^2)=4(K-2k)-2h^2\), a sum-of-two-squares row, including the zero or empty row. Thus \(r_2(K,\ell,s)\ll_\eta M^\eta\) with no exception. No step places the unknown extra label \(s\) in a bounded list for the signed angular transform.

## Every supplied exact signed tag has the fourth-scale bound

The same \(M^\eta n^4\) upper holds for each **nonzero** exact
tag \(t=\Delta V-h_s\Delta C\) of the synchronized actual transform,
not just for its zero coefficient. Work on the injective tail
with nonzero positive actual cofactors.

If the fourth chord score is nonzero, choose the actual third chord
\(s\) and the first reflected chord \(e_1\), at most \(n^4\) choices.
The remaining reflected chord has exact row
\(L_s(e_2)=L_s(e_1)-t\). A nonzero row is divisor-sized, and the
exact remaining nonzero fourth score is a binary divisor problem.
If that row is zero, the first reflected chord instead has prescribed
nonzero row \(t\), and the zero row has at most \(O(M^\eta n)\)
lifts. This case is cheaper after fixing \(s\).

If the fourth score vanishes, the exact score equation makes
\[
              t=-h_s(C_s+C_1-C_2).
\]
Thus \(h_s\ne0\) divides the fixed \(t\) and has only \(M^\eta\)
possible signed values. After choosing the third actual chord in
\(n\) ways per length and \(e_1\) in \(n^2\) ways, both
\(C_2=C_1+C_s+t/h_s\) and \(V_2=V_1+V_s\) are fixed.
They recover the second reflected chord up to bounded multiplicity.
The zero fourth score supplies only \(n\) choices on the injective
tail. This gives the same \(M^\eta n^4\) total. Together with the
genuine triangle at \(t=0\), all individual exact tags satisfy it.

In particular any marked union of at most \(n\) exact such tags
has absolute fifth-scale budget. This does not put the nonzero
prime-selected tags into such a list; the naive number of possible
integer tags at a dominant prime is still much larger.
