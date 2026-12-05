# The actual doubly co-binned lower cannot have the curvature atom cap

This is a compatibility guard for the [small native angular-compound lower](https://github.com/Su-long-ai/math/blob/8e2d1ccbdb3997e2f5ea448b119db1a1313b481a/notes/support-native-transpose-mixed-nonprincipal.md) and the [true mixed Haar upper](https://github.com/Su-long-ai/math/blob/f74128dae0fb869bad77d1105d0bfcfc0f267b44/notes/support-full-v-two-curvature-atom-gram.md). It is an exact finite-field dimension/count statement, not a refutation of a new positive supplier on fewer bins.

On the physical rows \(E=(x,y;u,v)\) keep the exact directed carry \(t=f(x)-f(y)-f(u)+f(v)\), \(f(z)=z^3+\kappa z\). In the known lower, first co-bin both old rows by \(P=(x-y)(u-v)\bmod p\); then co-bin by the actual inside-score subtotal \(\Sigma=f(y)+f(u)\bmod p\), before transposing the second row. Thus after native reduction on the live unit-gap chart each bin has specified \(t,P,\Sigma\), with \(P\ne0\).

**Uniform raw support bound.** For any \(p>3\), any \(t,\kappa,\Sigma\in\mathbf F_p\) and \(P\in\mathbf F_p^\times\), there are \(O(p)\) complete four-raw-coordinate residue tuples in this bin. No thinner arithmetic grid assumption is needed, and the bound includes all reducible exceptional score levels.

Indeed choose \(J=x-y\ne0\), then \(K=u-v=P/J\). The two unknowns \(y,u\) satisfy
\[
   f(y)+f(u)=\Sigma,\qquad f(y+J)+f(u-K)=\Sigma+t.       \tag{1}
\]
The difference of the two equations is a nonzero degree-two polynomial with leading part \(3J y^2-3K u^2\).
* If \(\Sigma\ne0\), the first cubic is geometrically integral. View it as a directed difference with gap \(y+u\), whose other coordinate square has a simple pole at gap zero; the cleared equation has no vertical gap-zero component. Bézout gives at most six points for each \(J\).
* If \(\Sigma=0\), this first cubic is the union of \(u=-y\) and \(y^2-yu+u^2+\kappa=0\). On the first line (1) can hold identically only if \(J=K\), then also \(t=0\), by the nonzero top coefficient \(3(J-K)\) otherwise. There are at most two such \(J\) because \(J^2=P\). If \(\kappa\ne0\) over the field the conic is smooth and cannot divide the difference polynomial (compare its \(yu\) term with \(3Jy^2-3Ku^2\)). If \(\kappa=0\) the conic splits over the closure into the two lines \(u=\lambda y\), \(\lambda^2-\lambda+1=0\). An identity on either line forces \(J=\lambda^2 K\) by the quadratic coefficient, at most two \(J\)'s per line since \(J^2=\lambda^2P\). For these finitely many exceptional \(J\)'s there are \(O(p)\) points each, even allowing the entire common component. All other \(J\)'s contribute boundedly many points. This proves the claim.

**Consequence for weights.** At either physical shore the number of raw tuples, hence also the number of joint curvature states, is at most \(Cp\). Transposing the second shore does not increase its raw support. Any nonempty normalized original bin weight satisfying the full mixed live chart has maximum joint curvature atom \(\ge 1/(Cp)\), even with arbitrarily many repeated exact integer lifts. The sufficient cap \(p^{-3/2-\eta}\) in the Haar upper consequently **cannot** be inferred on a bin of the kind used by this lower; this is stronger than merely not having established it. Pooling across bins and pretending that their equality indicator is an innocuous bounded unit deletion is not legitimate: it changes the operator before orthogonality. The result does not impose this obstruction on the single \(P\)-bin without the inside-score co-bin.

There are two other independent boundaries. The known signed lower uses a leading-unit quadratic character of a rational product of three true recuts; its individual factors need not lie in the finite-field unit chart for one unreversed word. More basically, after exact square cancellation that compound sign is a constant on these particular bins. The known lower comes from the exact identity \(\sum_{\xi\ne0} e_p(\xi H)=-1\) when \(H\ne0\). On a stock of total mass \(W\) it forces one real coefficient of order \(W/p\), with no implication of a growing variance above this unavoidable off-zero bias. None of those distinctions is removed by the tuple support estimate.

[Exact all-residue check](https://github.com/Su-long-ai/math/blob/f6ec2a76f72ff61782af3f49ff0886ea7a85b67c/experiments/check_support_colored_lower_curvature_guard.js) includes \(\kappa=0\) with split and inert primitive slopes, and two fixed nonpure cubics. It tests every carry, product and inside-score bin at the displayed primes.

## An exact physical P-only rectangle with all coherent coefficients zero

The preceding counting argument does not itself rule out a new sign lower on a single P-bin. However the bare P/color/native predicates do not give one on a general positive **rectangular product**. Take the actual positive pure-cubic rows
\[
\begin{aligned}
E_0&=(235,1161,874,1070),&E_1&=(19,951,517,155),\\
F_0&=(470,174,1109,647),&F_1&=(254,11,1692,1565).
\end{aligned}
\]
All sixteen roots are distinct, and all four literal exact levels are \(t=-994543030\). The genuinely native \(p=47\mid t\) has common \(P\equiv29\) on these four original rows. The raw affine screen \(15z+28\) and score affine screen \(17z+27\) place every original head in \([23,32)\), every original tail in \([0,9)\) in both modes. Use the stipulated fixed transpose \(F^\top=(X,U,Y,V)\) on the target shore, no residue alias as an integer replacement. The exact rational words, with live original horizontal units at \(p\), have
\[
 (H(E_i,F_j^\top)\bmod47)_{i,j}=
   \begin{pmatrix}29&29\\41&41\end{pmatrix},\qquad
 \left(\widetilde\chi_{47}\!\left(\frac{V_0V_1V_2}{J_{E_i}J_{F_j^\top}}\right)\right)_{i,j}=
   \begin{pmatrix}-1&1\\1&-1\end{pmatrix}.
\]
The three words are genuinely evaluated, not zero-extended on native angular poles. All six underlying physical face determinants and their actual transposes are nonzero over the rationals for each edge; the signed six-edge ratio is checked to be a square and its leading-unit character computed directly. With the original constant weights on the two physical shores, the sum of the actual mixed compound is **zero for every** \(\xi\), including every nonprincipal mode. Rowwise signs cancel since the two target transpose continuations have the same native \((J',K',G')\); explicitly an opposite midpoint reflection gives the same original \(P=(m-l)^2-(J'-K')^2/4\). The original \(\Sigma\)'s are \(32,15\) for the two types, so the extra bin of the known lower discards precisely the positive off-type entries of this example. There is no deletion of a physical diagonal: the two whole-row rosters are disjoint.

[Exact 16-root check](https://github.com/Su-long-ai/math/blob/a4120e537905b273c438f68d46b03aecc06a5be2/experiments/check_support_true_p_only_angular_zero.js) evaluates all four integer cubes and the actual rational three-recut words with integer arithmetic. This rejects a universal local P-only rectangular lower; it does not reject a new positive supplier on a **full same-roster** product, a fixed-power-excess stock, or a sharp theorem on higher-dimensional native support. 
