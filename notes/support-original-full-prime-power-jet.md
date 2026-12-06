# Primitive higher digits for the original full horizontal–Mellin matrix

This is a **same-prime-power operator for the actual pair \(H,V\)**, not a substitution of \(\chi(H)\) for \(\chi(V)\). On its specified true local mixed-Hessian chart, every measured \(p^m,\ m\ge2\), gives complete counting norm \(O(p^{3m/2})\), including original primitive Mellin characters of that conductor. At a square there is also an exact formula with the **same base weights** for the conditional complete top-digit null. These are upper bounds and a null test, not a scalar moment lower. In particular an atom bound at \(p\) is not a bound at \(p^m\).

## 1. True cubic charts and the horizontal leading gradient

Use an actual fixed exact \(t\), \(f(X)=X^3+\kappa X\), whole shores \(E=(x,y;u,v)\), \(F=(X,Y;U,V)\), and their true complete local coordinates
\[
 \mathbf x=(j,k,G)=(x-y,u-v,f(x)-f(y)),\qquad \mathbf y=(r,s,S).
\]
The two lower scores are \(G-t,S-t\). The original [literal unreversed matrix](support-old-full-v-restored-horizontal-gram.md) uses
\[
 H=(G-S)\left(\frac{j}{j-r}+\frac{k}{k-s}-1\right),
 \qquad V_{\rm lit}=\frac{\phi((x,y),(X,Y))\phi((u,v),(U,V))}
                        {\phi((x,y),(u,v))\phi((X,Y),(U,V))}
\]
up to a constant orientation sign and the inherited fixed unary conventions. Keep every actual \(\phi\) numerator and denominator, including the non-head cofactors. In the rest of the note \(V\) means this full \(V_{\rm lit}\), not the last raw slot.

Let \(p>3\); on the good chart all four directed gaps and all four raw midpoint sums are units. A prescribed gap and score determine the square of its midpoint as
\[
        (x+y)^2=\frac{4G/j-j^2-4\kappa}{3};
\]
there are at most two raw branches per chord, each étale on the unit-midpoint chart. A chosen residue branch thus gives a unique \(p\)-adic lift at each coordinate vector with this residue, using the literal scores \(G,G-t\). Auxiliary branch labels number at most four per whole state and are kept. Keep \(j-r,k-s,D=G-S\) and \(H\) units, and keep the actual whole \(V\) unit chart. There is no assumption \(p\mid t\) for the operator calculation.

Write \(A=j/(j-r), B=k/(k-s), c=A+B-1\). The genuine derivatives at fixed right coordinate vector are
\[
 \partial_G H=c,\qquad
 j\partial_jH=-D A(A-1),\qquad
 k\partial_kH=-D B(B-1).
 \tag{1}
\]
Given a left coordinate vector, the two last components have a nonzero ratio. Since \(A+B=c+1\), its value pins \(A\) by
\[
 \frac{A(A-1)}{B(B-1)}=\text{specified ratio}.
\]
The cleared polynomial of degree at most two cannot be an identity: its leading coefficient would force ratio 1, and then its linear coefficient would force \(c=0\). Thus there are at most two target triple residues above any gradient value, independently of midpoint branches. The same holds in reverse, since \(H\) is symmetric under exchanging the two whole rows.

The derivative of this ratio in \(A\) on the fixed-\(c\) line has numerator \(c(2AB-A-B)\). And \(2AB-A-B=(r/j+s/k)/[(1-r/j)(1-s/k)]\). Therefore the mixed Hessian \(H_{\mathbf x\mathbf y}\) is nonsingular on the indicated unit chart away from the single genuine ratio line
\[
                         rk+sj=0\bmod p.                             \tag{2}
\]
This follows also from the local coordinates \((A,B,D)\mapsto(c,A(A-1)/[B(B-1)],-D B(B-1))\). Every denominator and all the other Jacobian factors are units there.

If \(p\mid t\) and scores on the chart are units, (2) can be charged on the true two-curvature margin. For fixed left \(E\), the right physical pair \((S/r^2,(S-t)/s^2)\) then belongs to the fixed line \(d_2=(j^2/k^2)d_1\), with at most \(p\) options. An actual maximum joint curvature atom \(\epsilon\) there pays \(O(p\epsilon)\) right weight; no product assumption on the two curvatures is used. Unit-midpoint deletions are also unary lines in the respective true two-raw-slot projections. Neither of these bounds provides a \(p^m\) atom.

## 2. Literal primitive characters, gradient chart, and bounded fibres

Fix \(m\ge2\), write \(k_0=\lfloor m/2\rfloor\), and take the actual phase \(e_{p^m}(aH)\chi_{p^m}(V)\), with \(a\) a unit for the availability statement below. On \(1+p^{k_0}\mathbb Z_p\), write the given multiplicative character exactly as
\[
            \chi(1+z)=e_{p^m}(b\log(1+z)).
\]
This uses the ordinary \(p\)-adic logarithm isomorphism with \(p^{k_0}\mathbb Z_p\) modulo \(p^m\), and \(b\) is read modulo \(p^{m-k_0}\). In particular a character of conductor \(p^m\) has \(b\ne0\bmod p\). If its conductor divides \(p^{k_0}\), the displayed restriction is trivial.

For each base pair \((\mathbf x_0,\mathbf y_0)\bmod p^{k_0}\) with its literal raw branch labels, choose a \(p\)-adic base representative on the same true \(t\) chart. Ratios \(V/V(\mathbf x_0,\mathbf y_0)\) for lifts of this pair are in \(1+p^{k_0}\mathbb Z_p\). Define the local effective phase for the derivatives by
\[
 \mathscr L=aH+b\log\big(V/V(\mathbf x_0,\mathbf y_0)\big),\qquad
                     M_{\rm mix}=\mathscr L_{\mathbf x\mathbf y}.
\]
Derivatives of the logarithm are ordinary rational logarithmic derivatives; the normalizing constant does not alter them. Keep the **actual** conductor chart \(\det M_{\rm mix}\ne0\bmod p\). With (2) avoided, the determinant, divided by \(a^3\), is a degree-at-most-three polynomial in \(b/a\bmod p\) with nonzero constant term by (1). Thus for a fixed actual live original pair at most three residue parameters are bad. Over any four distinct parameters at least one succeeds, and uniform averaging over the nonzero parameters loses \(O(1/p)\) of any fixed actual pre-mode positive pair measure. Neither statement chooses a mode with a signed lower: a nominated \(a,\chi\) still needs its own chart check, or a compatible parameter-dependent source argument.

For each fixed actual left base state, the map from the true right cubic level to the three derivatives \(\nabla_{\mathbf x}\mathscr L\) has uniformly \(O(1)\) solutions on this chart above any prescribed value mod \(p\). Indeed these derivative functions are rational of bounded degree in the actual right raw variables (and fixed source raw values): implicit differentiation of the midpoint equations divides only by the designated units. After clearing those denominators, one has the cubic level and three bounded-degree equations in the four raw variables. At any counted point the target-coordinate derivative has determinant a unit, so the point is isolated even if there are additional positive-dimensional bad components. The affine isolated-point Bézout bound is consequently uniform. Hensel lifts each admitted residue branch of the joint four-equation system uniquely for a prescribed gradient at every higher base precision. Thus the same \(O(1)\) bound holds modulo \(p^{k_0}\). The identical argument for the transpose gradient gives bounded degree in the other direction. This argument applies also to \(a=0\) and a primitive Mellin parameter whenever the actual logarithmic mixed Hessian is nonsingular; the parameter-polynomial availability argument using constant term is only for unit \(a\).

## 3. Complete digital Fourier and the odd middle digit

For \(m=2k_0\) write \(\mathbf x=\mathbf x_0+p^{k_0}h\), \(\mathbf y=\mathbf y_0+p^{k_0}\ell\) on their original branch charts. First-order Taylor of \(H\) and the actual normalized \(V\) gives, on this fixed base pair,
\[
 \text{base scalar}\;\cdot e_{p^{k_0}}
           \big(h\cdot\nabla_{\mathbf x}\mathscr L+
                   \ell\cdot\nabla_{\mathbf y}\mathscr L\big).
\]
All second terms are divisible by \(p^m\). The coefficients of the actual logarithm expansion have this same integrality because its argument differs from 1 by \(p^{k_0}\) and \(p>3\). Unit-norm additive transforms in the three upper digits on each shore leave just one possible linked row/column frequency pair per actual base pair, with amplitude \(p^{3k_0}\). The linked block graph has bounded row and column degrees by §2. The Schur bound proves \(O(p^{3k_0})\) counting norm. One can put any additional bounded static **base-pair** modifier of conductor at most \(p^{k_0}\) into its base scalar, with no loss. This includes genuine earlier residue masks. It does not include a high-digit pair restriction.

For \(m=2k_0+1\), keep the middle digit \(z,w\in\mathbb F_p^3\) between the base residue and the \(k_0\) upper digits:
\[
 \mathbf x=\mathbf x_0+p^{k_0}z+p^{k_0+1} h,\qquad
 \mathbf y=\mathbf y_0+p^{k_0}w+p^{k_0+1}\ell .
\]
The same upper-digit transforms again produce the bounded-degree block graph and factor \(p^{3k_0}\). In each linked base block the remaining matrix on the two middle triples, up to separate unary unit factors, is exactly
\[
                                 e_p(z^T M_{\rm mix} w).
\]
Indeed all cubic terms vanish at this precision, quadratic terms with one upper digit also vanish, and the two same-shore quadratic forms and the middle linear terms are unary inside this block. Taylor for \(\log(1+\delta)\) at this order uses its genuine \(1/2\) term; for \(p>3\) all later terms have valuation at least \(3k_0\ge m\). Since \(M_{\rm mix}\) is nonsingular, complete middle orthogonality gives norm \(p^{3/2}\). Block Schur proves the identical final bound
\[
          \boxed{\quad \|[1_{\rm chart}\,e_{p^m}(aH)\chi_{p^m}(V)]\|
                              _{\rm counting}\ll p^{3m/2} .\quad}     \tag{3}
\]
The finitely many choices of original raw branch labels just enter the bounded degrees. Any actual compatible source or target restrictions can be applied after the complete upper. Genuine separate row phases, including the original vertical gauges, are diagonal unitaries. An arbitrary unrelated coupled high-digit mask cannot be inserted in (3).

At the first square \(m=2\), if the Mellin factor is any bounded function of the actual mod-\(p\) raw pair (in particular literal \(\chi_p(V)\)), one can instead use (1) alone: even the singular quadratic roots have at most two residues, so (2) need not be deleted for this special square. In this case midpoint-unit assumptions can also be avoided for the *complete state bound* by keeping the raw base branch label and aggregating actual lifts with the same prime-square gap/score state; the phase and mask in question cannot distinguish those lifts. A true high-level weighted estimate must use the resulting aggregate atom, not confuse it with one raw-lift atom at a nonunit midpoint.

With actual absolute state atoms \(A_m,B_m\) on the two sides, normalized on the original weighted roster, (3) gives a true bilinear bound of size \(O(p^{3m/2}\sqrt{A_mB_m})\). For example actual two-raw-slot caps \((p^m)^{-7/4}\) at that very modulus, with the unit-midpoint lift rule, suffice. The same estimate at \(p\) gives no such conclusion at \(p^m\).

## 4. Exact conditional upper-digit null on the same original base weights

For an even depth let the actual weights on a chosen labelled base \(\mathbf x_0=X\) be \(\mu_X(h)\), \(u_X=\sum_h\mu_X(h)\); similarly \(\nu_Y(\ell),v_Y\). These can be probabilities or already normalized signed amplitudes with separate gauges. Write
\[
 \mathcal E_\mu=\sum_{X,h}|\mu_X(h)-u_X/p^{3k_0}|^2,\qquad
 \mathcal E_\nu=\sum_{Y,\ell}|\nu_Y(\ell)-v_Y/p^{3k_0}|^2 .
\]
Let \(K_{XY},L_{XY}\) be the actual two gradient keys modulo \(p^{k_0}\), and \(b_{XY}\) the actual base scalar including the same live chart and any legal base-dependent pair filter. The original bilinear functional is **exactly**
\[
     \sum_{X,Y} b_{XY}\widehat\mu_X(K_{XY})\widehat\nu_Y(L_{XY}),
 \qquad \widehat\mu_X(K)=\sum_h\mu_X(h)e_{p^{k_0}}(K\cdot h).
\]
Its complete conditional top-digit null with the **same base weights and same base pairs** is precisely
\[
                         \sum_{K_{XY}=L_{XY}=0} b_{XY}u_Xv_Y .
\]
The discrepancy when both keys are nonzero is at most \(O(p^{3k_0}\sqrt{\mathcal E_\mu\mathcal E_\nu})\) by Parseval and the bounded gradient fibres. The \(K=0,L\ne0\) part is at most \(O(p^{3k_0/2}\sqrt{\sum_X|u_X|^2\mathcal E_\nu})\), and symmetrically for \(K\ne0,L=0\), by the same degree bound and Cauchy–Schwarz. In the low-Mellin-conductor unit-additive case both third gradient components are \(\pm ac\) units, so the one-zero terms and the conditional null itself vanish. No assertion that the original digits are uniform or have these small variances is made. This distinguishes a same-weight high-digit signal from an unrelated polynomial or independent-Haar model. Co-binning entire base states can make an even-depth rectangle flat by unary Taylor cancellation; that fact by itself does not beat this conditional null on the original, unbinned weights.

## 5. Generic nonzero pure-Mellin Hessian, not a uniform live-chart claim

For possible future use the logarithmic mixed determinant is not generically zero. On a generic source and the true target diagonal, use a target displacement \((\epsilon_x,\epsilon_y,\epsilon_u,\epsilon_v)\) satisfying the exact first-order \(t\) relation
\[
 f'(x)\epsilon_x-f'(y)\epsilon_y-f'(u)\epsilon_u+f'(v)\epsilon_v=0 .
\]
The leading horizontal factor of each \(\phi\) is, up to a nonzero scalar, its head displacement times a cofactor linear form divided by the denominator linear form. For the lower chord that denominator is \(L_2=f'(v)\epsilon_u-f'(u)\epsilon_v\); the upper head factor is \(L_1=\epsilon_x\). On the intersection of these two independent tangent planes, their remaining line has all four other forms nonzero for a generic source: \(\epsilon_u\ne0\), the upper tail is nonzero when \(f'(v)^2\ne f'(u)^2\), the upper denominator is \(-f'(x)\epsilon_y\), and the two cofactor statements are nonzero polynomial conditions on the respective source chord. For the upper cofactor the multiplier of \(\epsilon_y\) there is \(2x^2+2xy-y^2+\kappa\); for the lower cofactor on its denominator plane the highest-degree term is already nonzero at a chord of ratio \(1:2\) (for \(\kappa=0\) its value at \(u=1,v=2,\epsilon_u=1,\epsilon_v=4\) is \(-3\)). The nonzero derivative conditions are likewise algebraic and generic. The original level projects dominantly onto either chord on every three-dimensional component, since its complementary cubic curve has dimension one for every score, so these same-chord polynomial conditions do not vanish identically by fixing \(t\).

In tangent coordinates \(z_1=L_1,z_2=L_2,z_3\) along that line, the log of the leading two-port product has the form \(\log z_1-\log z_2+\log R\). The remaining multiplier \(R\) is regular and nonvanishing near a generic point of the line and is homogeneous of degree two there. Its longitudinal log second derivative is \(-2/z_3^2\ne0\). The log Hessian determinant therefore has a nonzero \(z_1^{-2}z_2^{-2}\) coefficient at that line. This calculation concerns logarithmic derivatives, so uses no choice of real logarithm. In any true local state coordinates with \(\mathbf y=\mathbf x+\delta\), the leading mixed derivative of the original log kernel as \(\delta\to0\) is the negative of this relative-variable log Hessian: source-coefficient differentiations have strictly lower pole order, and vertical terms are unary. Thus the determinant is nonzero as a rational function of the actual target for such a source, also for pure Mellin. This generic observation does not pay its entire bad determinant set under an arbitrary original weighted stock. There is no appeal to it in the fixed-Hessian-chart estimate.

[Regression](../experiments/support-original-full-prime-power-jet.js): 144 exact H and full logarithmic \(V\) jet evaluations at depths 2, 3, and 4 using four true integer base pairs all at exact \(t=368\), including native and nonnative primes; 12 determinant pencils and 12 independent middle-digit Gaussian orthogonality checks; 864 finite source-gradient samples verify the square-level fibre alternative, and the displayed actual base pairs also verify nonzero pure-Mellin mixed determinants. Local digit lifts in this regression are ring lifts of the same exact level equation, not claims of an integral ambient counter-stock.
