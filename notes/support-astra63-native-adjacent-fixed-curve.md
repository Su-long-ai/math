# All fixed polynomial tests for two adjacent genuine secant orientations on the old prime

**Proved geometric receiver; original scalar moment still open.** The full fixed-polynomial receiver for [two opposite readings](support-astra63-old-prime-two-reading-fixed-curve.md) extends to any two distinct of the four orientations given by independently swapping the two genuine binary blocks. It suffices to treat identity and the adjacent swap \(\tau=(12)\). Fix one nonzero polynomial of total degree \(\le D\) per original true marked cell, or a list with total degree \(\le D\). On the exact old integer-and-field stock the number of actual regular finite reading pairs satisfying the test is
\[
                          O_f(LD n^2\sqrt W+Ln^4),
\]
including true repeated residue lifts without a raw cap. Here the standard cell \(i=(z,t)\) fixes the full true integer score \(z\), the first binary score \(t\bmod p\), and \(s=z-t\bmod p\), and \(W=\sum_i m_i^2\) is the original marked square at \(p\asymp n\). The analysis allows a polynomial through either or both diagonal endpoints. It does not produce capturing relations or allow unlimited independent coefficients per source.

## 1. Adjacency conventions and nonzero rows

Work on \(E_t\times E_s\) for the depressed cubic \(g(x)=x^3+\kappa x\), over \(\overline{\mathbb F}_p\), \(p>5\). Continue to use \(u_i,r_i\) for the two sums and differences of source dyads, \(v_i,d_i\) for the target. Use fixed good levels \(t,s,t+s\ne0\), smooth binary cubics, and good points with \(u_i,r_i,v_i,d_i\ne0\), and \(u_i^2+3r_i^2,\ v_i^2+3d_i^2\ne0\). These are the same already-paid absolute exceptions as in the opposite relation. Both fixed level ratios \(s=-t\) and \(s=t\) are excluded at the same absolute cost. The extra scalar and Fermat-equivalence deletions used below are also paid as in that note, with \(Ln^2\sqrt W\).

Write \(A^{\mathrm{e}}_j,A^{\mathrm{o}}_j\) for the even and odd contributions under swapping source dyad \(j\), and likewise \(C\):
\[
\begin{split}
 A^{\mathrm{e}}_j
   &=a_jv_j+(2\kappa/3)u_j-t_j,\quad
   a_j=(u_j^2+r_j^2)/4+\kappa/3=u_j^2/6+t_j/(3u_j),\\
 A^{\mathrm{o}}_j&=u_jr_jd_j/2,\\
 C^{\mathrm{e}}_j
   &=u_j((v_j^2+d_j^2)/4+\kappa/3)+(2\kappa/3)v_j-t_j,\\
 C^{\mathrm{o}}_j&=r_jv_jd_j/2.
\end{split}
\]
Then \(A_\pm=A_1^{\mathrm e}+A_2^{\mathrm e}+A_2^{\mathrm o}\pm A_1^{\mathrm o}\), and similarly \(C_\pm\); the second block is **not** changed by the adjacent swap. The measured \(l_\pm=A_\pm/(A_\pm-C_\pm)\), and \(C_\pm(P,Y)=A_\pm(Y,P)\). Below “common” and “odd” mean average and half-difference of these full two readings' numerators. Orientation reversal takes \(l_\pm\mapsto1-l_\pm\). A polynomial pullback obtained by clearing the two denominators has separate degree \(O(D)\).

A row cannot vanish identically on the target surface. Fix any good source and send both target blocks to their special infinities with free nonzero ratio \(d_2/d_1=J\). Both readings tend to zero. Their first-order ratio is
\((u_2r_2J+u_1r_1)/(u_2r_2J-u_1r_1)\) or its reciprocal, obtained from the two leading \(A\)'s divided by the common leading \(C\). It is nonconstant and both terms generically nonzero. No nonzero lowest homogeneous part of a fixed polynomial at zero can contain all these ratios. This also proves nonidentity if the polynomial does not contain the endpoint, by its nonzero constant value there. Swap or reverse roles similarly when needed.

For the core, suppose the zero set on the open of defined readings contains a product of irreducible source and target curves. Over the algebraic closure choose one irreducible polynomial factor that vanishes identically on this product. A factor supported on an endpoint-only vertical or horizontal line has no genuinely regular finite nonendpoint records. We repeatedly use the elementary local observation that if two coordinates \(S,\Delta\) vanish to orders \(a,b>0\) in one boundary parameter with nonzero leading values (as functions of the opposing curve), the initial form of a nonzero polynomial in these coordinates gives a constant ratio of their leading coefficients to the powers \(b/g\) and \(a/g\), \(g=\gcd(a,b)\), unless no such product is possible at all. This is simply factoring the least weighted terms as a nonzero one-variable polynomial after taking one leading coefficient ratio. Similarly any nonzero roots of initial homogeneous forms are fixed constants. No formal derivative or tame ramification of the curves is assumed.

## 2. Pole balance, including constant projections

A “special” binary infinity is the one at which the sum vanishes, \(v\sim4t_j/(3d^2)\), while the difference has a pole. At either other, “nonspecial”, both sum and difference have a pole and \(d/v\to\zeta\), \(\zeta^2=-1/3\). Pole orders below are raw orders on normalizations; a uniquely fastest pole is a pole in only one binary factor or one whose order exceeds the other.

**Fastest first (swapped) nonspecial.** Its leading ratio \(l'/l\) is the nonconstant function on the corresponding opposite fixed binary point from §9.1 of the opposite receiver: the odd contribution is that of the same dominant block here, and the other, slower block does not change the calculation. Thus it requires that the opposing first projection be constant. The argument reverses as usual at endpoint one.

**Fastest second (unswapped).** First take it nonspecial of order \(m\), and let \(n<m\) be the order of the first target difference (zero if finite nonzero; negative if it tends to zero at a finite point). Its common leading coefficients are \(a=a_2+\zeta u_2r_2/2\) and \(c=u_2/6+\zeta r_2/2\), in orders \(m,2m\). If the second source projection is nonconstant, both are generically nonzero. The readings' sum and difference then have orders \(m,2m-n\) of vanishing, respectively: for the difference the numerator term involving \(A_1^{\mathrm o} C_{\rm common}\) dominates the term involving \(A_{\rm common} C_1^{\mathrm o}\). Their leading coefficients give
\[
                        (u_1r_1)^m c^{m-n}=K a^{2m-n},\qquad K\ne0.                 \tag{1}
\]
At a source second-special pole of order \(h\), \(a\) has pole \(2h\), \(c\) has pole \(h\). Equation (1) forces the first source block to be nonspecial with order \((3m-n)h/(2m)>h\), excluded by the preceding case when the target first projection is nonconstant. If the target fastest second pole was special instead, the common leading coefficients come from \(u_2r_2 d_2/2\) in \(A\) and \(u_2d_2^2/4\) in \(C\); now the same weights give
\[
                        (u_1r_1)^m=K u_2^m r_2^{2m-n}.
\]
Evaluate at a source second nonspecial infinity to get the identical forbidden first-nonspecial fastest order. Thus no uniquely fastest second pole when all projections are nonconstant. The displayed comparisons still make sense when \(d_1\) has a finite zero: the smaller contribution \(C_1^{\mathrm o}\) then vanishes at least to the same order as \(A_1^{\mathrm o}\).

**Fastest first special.** Let its order be \(m\) and the second pole, if present, order \(0<n<m\). The readings' difference leads with a nonzero multiple of \(r_1/d_1\). The sum leads through the unswapped second source term in \(A_{\rm common}\), with order \(2m-n\); its coefficient has \(a_2+\zeta u_2r_2/2\) for second nonspecial, \(u_2r_2\) for second special. Thus with \(B_2\) the appropriate one of those functions, the Newton condition is \(B_2^m=K u_1^m r_1^{2m-n}\). Take a source second nonspecial infinity (choose its sign not cancelling \(B_2\)'s leading term). There \(B_2\) has twice that raw pole order. If the first source is special, the right side vanishes, regardless of its order; otherwise both must be balanced by the preceding exclusions. In the balanced case the orders are \(2m h\) and \((3m-n)h\), impossible. If the target second factor is finite, with sum \(V\) and difference \(D_0\), work instead with the curvature at weights \((1,2)\): its constant on the opposing curve gives
\[
       a_0+a_2 V+u_2r_2D_0/2=K u_1r_1^2,\qquad
       a_0=(2\kappa/3)(u_1+u_2)-(t+s).
\]
At a source first nonspecial pole the orders are balanced, since both uniquely fastest cases involving a nonspecial were excluded above (including a slower nonspecial facing a faster special). Cubic order on the right and at most quadratic on the left force \(K=0\). At the two source second nonspecial infinities, the leading quadratic coefficients \(V/6+\zeta D_0/2\) must then both vanish, so \(V=D_0=0\), impossible at finite nonzero \(s\).

**Constant projections.** If the first source factor is fixed, its second factor is the whole irreducible curve \(E_s\). Apply the first version of (1) in reverse at both of its nonspecial infinities, with \(n=0\) (its fixed first sum and difference are finite nonzero). For a nonconstant target second projection the two instances imply the identity
\[
                          (a_+^2 c_-)/(a_-^2 c_+)=\text{constant}
\]
on \(E_s\), now \(a_\pm=a_2\pm\zeta v_2 d_2/2,\ c_\pm=v_2/6\pm\zeta d_2/2\) in target variables. This is false: at a nonspecial infinity with \(\zeta d_2/v_2\to1/3\), \(a_+,c_+\) have pole orders two, one; \(a_-,c_-\) have orders zero, minus one if \(\kappa\ne0\), and minus one, minus two if pure. This follows from the expansions in §§8–9 of the opposite receiver and gives a pole (order two or three) for the quoted ratio. Thus the target second block must be fixed. Both \(c_\pm\) at that fixed good point are nonzero and at least one \(a_\pm\) is nonzero, so one instance of (1) still forces \(v_1d_1\) constant on its varying full first binary curve, impossible. Finally, if the source second projection is fixed instead, its first nonspecial infinity forces the **target first** projection constant by the first fastest case, and reversal reduces to the just-excluded crossed configuration. This also rules out all reversed constant projections. We now know both projections of each curve are onto and every pole is balanced.

## 3. A special-special corner leads to incompatible graphs

At a source special-special corner scale \(r_1\sim2H,\ r_2\sim2wH\). Then \(A_\pm/H^2\to U=v_1+w^2v_2\), and \(C_\pm/H\to wv_2d_2\pm v_1d_1\). If \(U\equiv0\) the target has a linear relation \(v_2=k_0v_1\). Otherwise the lowest homogeneous condition at endpoint one forces a fixed ratio of the two leading coefficients of \(1-l_\pm\), or one leading coefficient vanishes identically; both possibilities imply \(v_2d_2=c_0 v_1d_1\) for a fixed nonzero \(c_0\). The exceptional options that would force either feature identically zero contradict its nonconstant projection. The feature relation gives \(F_s(v_2)=c_0^2 F_t(v_1)\), \(F_t(v)=v^2 h_t(v)\). Over \(v_1=0\) the only possible point is \((0,0)\): a nonspecial second infinity would cause the feature to diverge, and a finite second factor contradicts balance. The plane quartic projection is finite and unramified at \((0,0)\) because \(F_s'(0)\ne0\); hence degree one and a centered linear graph; compare leading quartic degree. Thus the target always has a centered line of sums and a special-special corner. Reverse this argument to give a centered line also on the source.

If either line has dependent quadratic radical square classes, it is a scalar equivalence already paid. Otherwise both lines \(u_2=b u_1,\ v_2=k v_1\) give a genuine biquadratic extension. Above either nonspecial sum infinity the two local radicals both split (their squares have even pole order and nonzero unit leading constants), giving all four independent raw direction sign combinations. This is important for the following simultaneous NN limits.

Choose any such pair of source/target NN places with **unswapped block 2 cancelling** at leading cubic order. With \(u_1\sim H,\ v_1\sim xH\) and \(x\) freely variable, the first-block noncancelling orientation has \(r_{\rm other}=l_{\rm other}/(l_{\rm other}-1)\to1/x\). Flip the sign of a first-block direction in one shore to exchange which orientation cancels, keeping \(b,k\) unchanged. Simultaneous corners in these two choices must force the same irreducible graph; therefore if both are nonconstant graphs, their two projections must both have degree one.

For pure cubics the double-cancelled orientation has finite \(A,C\) as in (9) of the opposite receiver, with \(q=k/b\) and the unswapped-special sign there replaced by \(+1\) (both blocks here use their nonspecial cancellation expansion):
\[
         3A_c=(t+s/q^2)x^{-2}+2(t+sq)x-3(t+s),\qquad
         3C_c=(t+s q^2)x^2+2(t+s/q)x^{-1}-3(t+s).
\]
The ratio is nonconstant since proportionality would mean equality by the common nonzero constant coefficient; that would force \(q=1,\ s=-t\) by the other four coefficients. If both quadratic-order coefficients \(t+s/q^2,\ t+s q^2\) are nonzero, the graph maps \(x=0\) to infinity and \(x=\infty\) to zero in its \(r_c\) coordinate. Thus a Möbius graph would have \(x A_c=\mathrm{const}\cdot C_c\), impossible by the nonzero \(x\) coefficient \(-3(t+s)\) on the left. If only the first quadratic-order coefficient vanishes, its companion \(t+s/q\) cannot vanish (else \(q=1,\ s=-t\)); then the graph maps both \(x=0,\infty\) to zero, so is not Möbius. The other single-zero case reverses this. Both quadratic-order coefficients could vanish only if \(q^4=1,\ s/t=\pm1\), already paid. Thus the two sign-switched graphs contradict the supposed product.

If \(\kappa\ne0\), each cancelled NN block contributes
\[
        -(\kappa/3)(u_j-v_j)^2/v_j
              \quad\text{to the leading }A_c ,
        \qquad -(\kappa/3)(u_j-v_j)^2/u_j
              \quad\text{to the leading }C_c .
\]
This follows by expanding \(r=\zeta u-2\kappa/(3\zeta u)+2t_j/(3\zeta u^2)+\cdots\) and using the corresponding target expansion and the cancelling sign. Thus \(r_c=A_c/C_c=N(x)/(x\,G(x))\), with
\[
\begin{split}
 N(x)&=(1+b^2/k)-2(1+b)x+(1+k)x^2,\\
 G(x)&=(1+b)-2(1+k)x+(1+k^2/b)x^2 .
\end{split}
\]
Neither polynomial vanishes identically unless \(b=k=-1\). A constant graph cannot survive the orientation flip, as that would make its fixed coordinate equal to the coordinate freely varying after the flip. For a nonconstant graph the sign flip forces Möbius, and its map in \(r=1/x\) must be an involution. Consider the following possibilities.

* If \(N(0)\ne0\) and \(G_2=[x^2]G\ne0\), the endpoints force \(N\) proportional to \(G\). Comparing constants and linear coefficients gives \((b-k)^2=0\): the comparison after clearing \(k(1+k)\) is \((k+b^2)(1+k)-k(1+b)^2=(b-k)^2\). If \(1+k=0\), its linear comparison forces \(1+b=0\), not this case. For \(b=k\) the resulting graph is equality.
* If \(N(0)=0\), then \(k=-b^2\). Apart from \(b=-1\), cancel the common factor \((1+b)x\) to obtain
\[
                   r_c=\frac{-2+(1-b)x}{1-2(1-b)x+(1-b+b^2)x^2}.
\]
If the original \(G_2\ne0\), the denominator has degree two and cannot cancel: for \(b\ne1\) its value at the numerator root is \((1+b)^2/(1-b)^2\ne0\), and for \(b=1\) the numerator is constant. Reversal, which replaces \((b,k,x)\) by \((k,b,1/x)\) and reciprocates the ratios, treats the case \(G_2=0,\ N(0)\ne0\).
* If both \(N(0)=G_2=0\) with \(b\ne-1\), then \(b^2-b+1=0,\ k=1-b\). In the variable \(r=1/x\), \(r_c=(-2r+k)/(r-2k)\). This nonscalar Möbius transformation has determinant \(3k\ne0\) and trace \(-2(1+k)\ne0\) (otherwise \(b=2\) would force characteristic three). So it is not an involution, contradicting the orientation flip.
* When \(b=k=-1\), the two displayed \(\kappa\)-contributions cancel identically across the exact two lines; the remaining finite leading terms are the same pure formula with \(q=1\) (products of two correction terms involving \(\kappa\) tend to zero). This is again non-Möbius.

The equality alternative \(b=k\ne-1\) is impossible: at the original source special-special corner it requires leading \(U=v_1+w^2v_2\) to vanish identically, because otherwise \(C_+-C_-\) at its leading level is a nonzero multiple of \(v_1d_1\), and the odd \(A\) contribution is lower order. Hence \(k=-1/w^2\); as \(w^2=s/(tb)\) and \(b=k\), this forces \(s=-t\), already excluded.

## 4. No special-special corners

Both shores now have opposite offcorners. Use first-special corners on both simultaneously, \(r_1\sim2H,\ d_1\sim2K,\ u_2\sim UH,\ v_2\sim VK\), with freely varying \(\rho=K/H\). If their unswapped second NN contributions do not cancel, both readings tend to the same varying ratio, forcing the irreducible relation to be equality. Yet
\[
                  A_1^{\mathrm o}/C_1^{\mathrm o}\longrightarrow\rho^2,
                    \qquad A_{\rm common}/C_{\rm common}
                              \longrightarrow U/(V\rho),
\]
and the ratio discrepancy is generic. Thus all such corner pairs have their unswapped second nonspecial signs in the cancelling orientation, prescribing one unique second nonspecial direction on each shore.

Next take second-special corners on both (first block nonspecial, second special). In the pure case, the two-shore calculation is exactly (9) of the opposite receiver with \(t,s\) exchanged and the sign in its special-block terms always \(+1\), because this special block is unswapped. It gives a non-Möbius graph; hence all such corner pairs choose the same cancelling orientation and each shore has one unique first nonspecial direction paired with its second special. Then balance and equal projection degrees make the three infinity fibre divisors on each shore match bijectively, just as in §9.4 of the opposite receiver. The resulting Fermat linear equivalence is already paid.

In the nonpure case at these second-special corners, the cancelling first nonspecial block's dominant terms are the \(\kappa\)-terms displayed in §3 (the special second block has only bounded contributions at comparable pole orders). Hence the cancelling and noncancelling orientations tend to the same varying \(r=u_1/v_1\), forcing \(\Phi\) to be equality. Return now to the simultaneous **first**-special corners, for which the unswapped second nonspecial signs were necessarily cancelling. The common ratio is dominated by that second block's \(\kappa\)-terms, tending again to \(U/(V\rho)\), whereas the first special odd ratio tends to \(\rho^2\). Thus equality cannot hold there either. This finishes the product exclusion.

## 5. Actual incidence transfer and limit

The exceptional row gates in §1, and the finite exclusions of scalar and Fermat equivalents, are paid exactly as in the opposite receiver, with the true integer four-sum and old binary score left untouched. After excluding products, use the single-assigned-component dyadic argument in [§10 of the opposite receiver](support-astra63-old-prime-two-reading-fixed-curve.md#10-uniform-degree-and-a-sharp-complexity-scale-for-the-list-bound), whose only inputs are nonzero rows of separate degree \(O(D)\) and the uniform degree-bounded source containment locus. It yields \(LD n^2\sqrt W+Ln^4\), also bounding all signed substock sums with weights of absolute value at most one.

This is stronger information on the space of possible captured true counts, not a claim that any fixed polynomial curve captures the surplus of the original central moment. All reductions here concern the original matched binary shores and the specified genuine orientation reads. Passing to any other adjacent pair just permutes old dyad owners, not their real marks.
