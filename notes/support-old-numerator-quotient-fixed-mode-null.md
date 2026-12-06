# The even-depth old two-numerator quotient has an exact fixed-mode conditional null

**Unrestricted scalar E8 OPEN.** This concerns the literal two-native-numerator quotient and the same valuation bins in [the even-depth old primitive source, §4](https://github.com/Su-long-ai/math/blob/1255e62d194b396da38e4e56a3eb24064fb63e45/notes/support-old-native-ac-primitive-hessian-source.md). That source gives a real fixed-mode lower at the local half-depth scale. The result here identifies the *exact complete conditional law for every legitimate fixed coefficient*, not only its uniform or parameter-averaged order. It does not identify a sparse physical row roster with this law. A same-weight excess must therefore detect actual upper-digit deviations after subtracting this law.

## 1. Same parameters, plus a bounded genuine coarse exception in one type

At a true old \(p\mid s\), use the original row type and actual normalized variables \(X,Y\) of the source note; in its main unscaled \(e=0<d=v_p(s)\) case these are exactly \(x=N_E,y=N_F\). Use an actual \(p\equiv7\bmod12\), \(p>5\), so \(3\) is a nonsquare. Write \(m=2r\), \(F=A_0/p^\nu\), \(s=p^dS\), \(\Delta=X-Y,\ D=\Delta^2\), and
\[
 R_* = A_1/A_0 = 1-p^\rho S\Delta^2/F,\quad \rho=d+2u-\nu\ge0 .
\]
Use the *actual* unit \(F,F-p^\rho S\Delta^2\) chart. In a coarse residue class let \(h=p^{-\rho}\log R_*\) (principal-unit log for \(\rho=0\)). Then the true additive–Mellin phase of the source has effective local function
\[
       \Phi=\lambda\Delta^2+\beta' h,\qquad \beta'=\kappa_\chi(p-1),
\]
where \(\kappa_\chi=1\) for the original quotient source, and an arbitrary primitive \(\kappa_\chi\) would give the same argument. Both \(\lambda,\beta'\) are units. Retain the same low-digit mixed-Hessian chart \(\Phi_{XY}\ne0\bmod p\), including its actual dependence on \(\lambda\).

If \(\Delta=0\bmod p\), the effective phase has a local analytic factorization \(\Phi=\Delta^2 J(X,Y)\) (the normalized logarithm is convergent there even when \(\rho=0\)); the retained mixed-Hessian chart implies \(J\) is a unit at this local residue. So for \(0<v_p(\Delta)<r\) both first derivatives have valuation exactly \(v_p(\Delta)\), strictly below \(r\). No such off-coarse pair can have both zero top-block frequencies.

For \(\Delta\ne0\bmod p\) use the following exact lower-digit checks.
* In the \(e<d\) case, \(F\equiv F_0=2XY(X+Y)\), \(h\equiv-S\Delta^2/F_0\) in derivatives. The degrees of \(\Delta^2,h\) under common scaling are \(2,-1\). If the two first derivatives of \(\Phi\bmod p\) vanish, Euler gives \(2\lambda\Delta^2=\beta' h\). Substitute into the sum of first derivatives: \(F_{0,X}+F_{0,Y}=0\), which is \(X^2+4XY+Y^2=0\). Both \(X,Y\) are units, and its discriminant 12 is a nonsquare at this actual prime. Thus there are no such critical pairs.
* In the \(e>d\) and near-\(\pm S\) branches, \(F_0\) is a nonzero constant times \(X+Y\) and \(h\) has degree one. Euler now gives \(2\lambda\Delta^2=-\beta' h\), but the same sum of first derivatives would require \(F_{0,X}+F_{0,Y}=0\), impossible.
* In the regular equal-valuation case \(\rho=0\), \(F=2(X+Y)(XY-S^2)\bmod p\). Write \(z=X+Y,\ d_0=X-Y\). Vanishing of the two first derivatives at \(d_0\ne0\) requires \(F_z=0\) by the exact rational derivative of the logarithm, since \(F,F-S d_0^2\) and \(S,d_0\) are units. Thus \(d_0^2=3z^2-4S^2,\ F=-z^3,\ F-Sd_0^2=-(z-S)(z+2S)^2\). The second derivative equation, in the \(d_0\)-direction, now gives
\[
            2\lambda z^2(z-S)(z+2S)+\beta'S(2S-z)=0 .     \tag{1}
\]
Hence there are at most eight exceptional **coarse ordered pairs** per actual \(p,s,\lambda,\beta'\), in a genuine low-digit chart only. Delete precisely those simultaneous stationary pairs if present. As they have \(\Delta\) a unit, the higher-\(\lambda\)-digit average in the original lower is exactly zero there, even after this extra low-digit mask (it depends only on \(\lambda\bmod p\)). The original positive average and genuine sign source are unchanged. This does not assert the untrimmed regular equal-valuation completion has no exceptions.

The nonzero-lag type and all root screens are those of the actual source. Reduction of the effective derivatives modulo \(p\) has used their real known \(p^\rho\) factor; it has not replaced \(R_*\) by its first digit when measuring a high-depth phase.

## 2. The exact coarse conditional projection

Take the counting operator \(K\) of this actual phase on \(\mathbb Z/p^{2r}\) letters, with the above masks and the same given coefficients. Let \(\Pi\) be the orthogonal averaging projection onto functions constant on each residue class modulo \(p^r\). On a block \(X=X_0+p^ri,\ Y=Y_0+p^rj\), the true phase factors into its base term times
\[
                      e_{p^r}\big(i\Phi_X(X_0,Y_0)+j\Phi_Y(X_0,Y_0)\big).
\]
The additional masks depend only on coarse data, and the true log of the unit ratio gives this exact expansion; no high-digit support is dropped. Thus the completed average in the block is zero unless both derivatives vanish modulo \(p^r\). Section 1 proves that on every retained **off-coarse-diagonal** block at least one derivative is nonzero. On \(X_0=Y_0\bmod p^r\) the ratio is \(1\bmod p^{m+\rho}\), \(\Delta^2=0\bmod p^m\), and the phase is identically \(+1\) on the entire admitted block. Consequently
\[
  (\Pi K\Pi)_{X,Y}
       =g(X_0)\,{\bf1}_{X_0=Y_0},                            \tag{2}
\]
where \(g\) is precisely the true low-unit and Hessian gate on that diagonal. For example even if the actual coarse distribution is very far from uniform, its correct complete top-digit null for the original two row weights is
\[
                 \sum_{a\bmod p^r} g(a) B_L(a)B_R(a),        \tag{3}
\]
not an independent-symbol expectation and not necessarily \(B_LB_R/p^r\). Here \(B_L(a),B_R(a)\) are the actual coarse masses before any top completion. This identity applies for **every** fixed admitted primitive coefficient pair. No averaging in the coefficients, no equality of the original integer and completed field laws, and no positive lower are used in its proof.

For actual folded integer weight vectors \(w_L,w_R\), replacing their top digits by the exact within-coarse means in (2) gives (3). In particular if both already have the complete conditional top law, the unbinned statistic is exactly (3). In general the difference from (3) has the verified vector bound
\[
 \left|\langle w_L,K w_R\rangle-\sum_a g(a)B_L(a)B_R(a)\right|
   \ \ll_m\ p^r\big( \|(I-\Pi)w_L\|_2\|w_R\|_2+
                         \|w_L\|_2\|(I-\Pi)w_R\|_2\big).
\]
Use the original \(O_m(p^r)\) completed norm of the source on its same Hessian chart (the deletion of the finitely many regular coarse pairs is allowed in its low-digit blocks), and expand the difference after applying \(\Pi\). This is an operator statement about actual identical old masks, not a polynomial independence claim about the original raw weights. If an additional arbitrary pair mask selects upper digits, neither (2) nor this bound with the same phase is assumed.

There is also a direct aggregate diagnostic: in the original primitive \(\lambda\) average, both the test itself and the conditional null (3) have the **same average on the original weights**, since all the off-coarse-diagonal contributions average to zero by the odd-valuation obstruction for a square and the actual low-digit masks. Therefore that positive selection argument cannot by itself produce an excess above (3). A new argument must see a real upper-digit deviation and its sign, or change the target mathematical inequality. This does not undo the true half-depth positive lower; it locates it entirely inside the exact completed conditional block.

[Exact primitive-gradient and lift regression](https://github.com/Su-long-ai/math/blob/1a9a601dbd8a8bb52e5f5db8213b479ccdc431c5/experiments/support-old-numerator-quotient-null.js) covers 107,965 live coarse gradients (only 14 regular-type exceptions across its banks), 3,946,422 prime-square gradient cases, 465,210 exact original polynomial/log upper-lift checks, and 13,984 projected diagonal cases. Run `node experiments/support-old-numerator-quotient-null.js`. These check the five valuation types and the large-digit arithmetic, not the distribution of a supposed original excess.
