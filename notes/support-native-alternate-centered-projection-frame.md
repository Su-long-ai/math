# An exact centered projection frame for the native alternate additive word

**Unrestricted \(E_8\) OPEN.** This is a separate representation of the actual old-bin purely additive operator, not a mixed Mellin completion or an excess-specific lower. It identifies the precise centered quadratic form that would have to grow. Every projection has at most nine physical finite-field points per fibre except for finitely many explicitly classified directions. Those exceptions cost only the unavoidable \(O(p)\) operator scale, so an obstruction to square-root operator size cannot be blamed on them.

Use the same old true score \(C\) and true old modular \(G=a\) of the [full alternate Gram proof](support-full-alternate-raw-gram-square-root.md), and write \(b=a-C\), \(abC\ne0\). The complete raw space is \(C_a\times C_b\) with \(C_j:\ f(x)-f(y)=j\), \(f(z)=z^3+\kappa z\), \(p>3\). For a physical crossed row \(E=(x,y;X,Y)\) set
\[
 d_1=x-X,\quad d_2=y-Y,\quad M_1=x+X,\quad M_2=y+Y,\quad L=f(x)-f(X).
\]
For a pair let \(\Delta\) be its genuine row difference. The exact literal expression from the two recuts simplifies to
\[
 H'=\frac{\Delta L}{2}
       \left(\frac{\Delta M_1}{\Delta d_1}+\frac{\Delta M_2}{\Delta d_2}\right) . \tag{1}
\]
Indeed each original quotient is one half of one plus the corresponding midpoint-to-gap difference ratio; the old \(-1\) cancels exactly. All statements below retain zero masks on either original alternate denominator.

## 1. Exact projected bin squares and their physically paid diagonal

For \((u,v)\in\mathbb F_p^2\) set \(I_1=M_1-u d_1\) and \(I_2=M_2-vd_2\), genuine two-dimensional projections of the raw states. Let \(\omega(E)\) be any folded complex unary amplitudes in this fixed old score box: physical rows with identical raw residues may sum, without forcing any fake row pairing. For \(\xi\ne0\), put \(c=\xi/2\). Then
\[
\begin{split}
 \sum_{E,F}\omega(E)\overline{\omega(F)}
           1_{\Delta d_1\,\Delta d_2\ne0} e_p(\xi H')
 &=\sum_{u,v,I_1,I_2}
       \left|\sum_{E\ :\,I(E)=(I_1,I_2)}
            \omega(E)e_p(c(u+v)L(E))\right|^2\\
 &\quad-p^2\sum_E|\omega(E)|^2
       -p\sum_{(E,F)\in\mathcal D_1\sqcup\mathcal D_2}
                  \omega(E)\overline{\omega(F)}. \tag{2}
\end{split}
\]
Here \(\mathcal D_i\) consists of distinct raw states with \((\Delta d_i,\Delta M_i)=(0,0)\) and \(\Delta d_{3-i}\ne0\). This is a physically defined alias graph. To verify: in the live chart the two slopes are uniquely \(u=\Delta M_1/\Delta d_1\), \(v=\Delta M_2/\Delta d_2\). If \(\Delta d_i=0\ne\Delta M_i\) no term occurs. If exactly one pair \((d_i,M_i)\) agrees with the other gap different, the slopes have \(p\) choices, and \(\Delta L=0\): for agreement in column one it is read from \(x,X\); for agreement in column two it follows from \(L-C=f(y)-f(Y)\). If both \((d_i,M_i)\)'s agree, all four raw coordinates agree and there are \(p^2\) choices. This proves (2) including signs for complex weights. For arbitrary \(\kappa\) and \(p\), each alias class has bounded row/column degrees (two cubics read the missing other two roots); the extra correction has \(O(p)\) norm. For pure inert primes the missing roots are unique, so \(\mathcal D_i\) is empty and the sole subtraction is the folded physical-residue diagonal \(p^2\|\omega\|_2^2\).

The frame is exact for the additive kernel before the old multiplicative zero mask. If we also delete \(1-AB=0\), \(A=(X-Y)/(x-y)\), \(B=(U-V)/(u-v)\), that changes its operator by \(O(p)\): at any fixed source the target ratio \(B\) is prescribed, and fixing one native chord leaves the other gap determined and its midpoint at most quadratic for \(b\ne0\). Symmetrically in the first shore. This does not prove the frame for a nonprincipal Mellin factor, nor make an arbitrary coupled pair mask harmless.

## 2. Full ambient Fourier support and the bounded-fibre ledger

The kernel before restriction to raw geometry is the five-dimensional translation kernel
\[
 K(s,m,n,\alpha,\beta)=1_{\alpha\beta\ne0}
                e_p\big(c s(m/\alpha+n/\beta)\big).
\]
Take the unnormalized negative Fourier transform in variables dual in that order, \((\nu,\lambda_1,\lambda_2,\eta_1,\eta_2)\). Summing \(m,n\) gives
\[
 \widehat K=
 \begin{cases}
 p^2\big(p\,1_{\nu+c\eta_1/\lambda_1+c\eta_2/\lambda_2=0}-1\big),
                                 &\lambda_1\lambda_2\ne0,\\
 p^2(p\,1_{\eta_1=0}-1)(p\,1_{\eta_2=0}-1),&\lambda_1=\lambda_2=0,\\
 0,&\text{exactly one }\lambda_i=0.
 \end{cases} \tag{3}
\]
Only the second line receives \(s=0\); on the first line \(\alpha=cs/\lambda_1,\beta=cs/\lambda_2\) and then sum over nonzero \(s\). This is an exact dual representation of (2), with no equidistribution claim for the genuine raw weights in this five-dimensional coordinate system.

When \(u,v\notin\{\pm1\}\), the fibre of \((I_1,I_2)\) identifies \(C_a\) with its intersection with a diagonal affine pullback of \(C_b\):
\[
 X=\alpha x+\beta,\quad Y=\gamma y+\delta,\quad
 \alpha=(u-1)/(u+1),\quad \gamma=(v-1)/(v+1),\quad
 \beta=I_1/(1+u),\quad \delta=I_2/(1+v).
\]
Each \(C_a\), \(a\ne0\), is geometrically integral: in the nonzero gap \(d=x-y\), the midpoint-square equation \(3d(x+y)^2=4a-d^3-4\kappa d\) has a simple pole at zero after division, so cannot split, and \(a\ne0\) excludes a vertical component. Thus Bézout gives a fibre of at most nine unless the cubics are proportional. Comparing cubic, quadratic, linear and constant terms then forces
\[
 \alpha^3=\gamma^3=b/a,\qquad \beta=\delta=0,\qquad
 \kappa(\alpha-b/a)=\kappa(\gamma-b/a)=0.
\]
This is at most nine exceptional slope pairs and only the intercept \((0,0)\) for each (pure inert: at most one slope pair). If one \(u,v\) equals \(\pm1\), the corresponding intercept reads one actual native head. Its mate in that chord is at most cubic, and the other intercept reads a head in the opposite chord with nonzero coefficient, except when both slopes are the **same** sign \(\pm1\). Opposite signs read one head per old chord. Consequently every such fibre is also \(\le9\) except at \((1,1),(-1,-1)\), where the projection reads one entire old native chord and a fibre has \(O(p)\) points. For each projection the quadratic form's operator norm equals its largest fibre cardinality (the phases are unary in the bins), so the finitely many exceptional directions cost \(O(p)\), including all their intercepts. This matches the unavoidable counting-measure scale: the full kernel has \(\asymp p^2\) states, all but \(O(p)\) targets live per source, so its Frobenius norm forces operator norm \(\gg p\).

One exact arithmetic companion: if a rational slope pair is predicted at a complete original first row, the exact live occurrence costs at most \(3n\) possible opposite rows. The \(\pm1\) directions force one actual shared raw coordinate at the predicted pair and are excluded on the eight-private stock. Otherwise fix one actual opposite upper \(u_0\in A\), read the opposite \(U_0\) by the first intercept equation, and substitute the second affine relation into the exact \(C\) equation. The coefficient of the remaining cubic is nonzero because the affine slope \((v-1)/(v+1)\) cannot be a rational cube root of unity, so at most three choices remain. Similarly the second structural zero of (1) can be written in true raw differences \(A_1=x-u_0,B_1=y-v_0,C_1=X-U_0,D_1=Y-V_0\) as \(A_1B_1=C_1D_1\) since
\[
 \Delta M_1\Delta d_2+\Delta M_2\Delta d_1=2(A_1B_1-C_1D_1).
\]
Giving an exact rational slope \(\theta=A_1/C_1=D_1/B_1\ne0,1\) on that axis likewise costs at most \(3n\) for fixed first row: one true \(u_0\) reads \(U_0\), and the remaining polynomial in \(B_1\) has cubic coefficient \(\theta^3-1\). These receivers apply to actual early menus, not all rational slopes attained by the late target, and do not imply a positive inventory with a short menu.

## 3. What is still required

The uncentered sum of projection squares in (2) is positive for trivial reasons and includes its *actual same folded residue* diagonal with \(p^2\) multiplicity. Jensen for one projection, or the existence of finitely many \(p\)-point fibres, does not yield a lower for its centered remainder. Every source-target pair in the open chart chooses exactly one direction pair; summing model/coherent lower bounds over all directions cannot count one actual pair repeatedly. A useful signed lower has to show constructive coherence of the **regular finite-fibre projections on the original weight** after the diagonal subtraction, or produce an independent excess-only lower. The \(O(p^{3/2})\) full-raw cohomological upper is independent; further gains down to \(O(p)\) would still require collective cancellation from the regular directions. The [interval circle-method baseline](support-interval-seven-class-tangent-baseline.md) shows why a finite-field structural signal at its usual order cannot by itself serve as an exclusive marker of excess.

The [fixed regression](../experiments/check_support_native_alternate_projection_frame.js) verifies 56,668 actual live field pair gates in the physical chord product, 728 projection direction checks, 1,988 corrected off-diagonal aliases, and 23,400 ambient transform checks. The finite checks use \(\kappa=0,3\), split and inert primes, and nonconstant integer amplitudes, and do not establish a high-\(p\) norm or an integer upper.
