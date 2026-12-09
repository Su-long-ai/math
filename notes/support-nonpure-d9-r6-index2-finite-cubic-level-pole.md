# The finite zero-scale collision at \(a=0,d=-1/24\) is a genuine rational cubic pole

**Unrestricted scalar theorem OPEN.** On the actual nonpure index-two D9 shape curve, the potential zero-scale exception \((a,d)=(0,-1/24)\) in the [polar analysis](https://github.com/Su-long-ai/math/blob/6918eee623b1544229ace655b9d32e0f23a25968/notes/support-nonpure-d9-r6-index2-polar-zero-scale-no-level-pole.md) is one genuine branch, not an empty boundary. Its normalization has a rational point with local parameter \(Y\), and the physical \(\rho=l^2/k^3\) has exact leading term \(2^{11}Y^{-3}\). This is not a new charge on every component or a signed lower. It isolates one genuinely odd pole.

## 1. The previous local normalization, with an exact higher-order check

Use the \(\Delta\)-scaled chart and residuals \(g_i\) of the [finite zero-scale calculation](https://github.com/Su-long-ai/math/blob/1e1923aa264821427e6fb6e400a8277b70a491aa/notes/support-nonpure-d9-r6-index2-zero-scale-boundary.md#4-the-two-k0-lines-also-have-only-finitely-many-exits). Here \(g_3=0\) solves \(p\), and \(q\) was already solved. The boundary family \(m=v=0\) has
\[
 a=d-4c-1/48,\qquad b_0=-[48a(a-d)+2a-d]/192 .
\]
Write \(x=b-b_0\) and \(D=d+1/24\), considering \(a\) close to zero. Put \(T=v/x\) off \(x=0\). The two equations \(g_1=g_2=0\) become
\[
 D_i(x,a,d)+T E_i(x,a,d,v)=0,\qquad v=xT,\quad i=1,2.
\]
At \(x=a=T=D=0\) the Jacobian in \((a,T)\) is nonzero, of determinant \(-1/733835427840\) in the script's row order. At least one \(E_i\) is a unit there. Thus on a nonzero-\(m\) approaching branch \(x\) is nonzero and \(T\to0\), and the same rational Hensel solve handles all such branches. The first Taylor \(T_x(0,D)\) vanishes identically nearby, as does the first Taylor of \(k\) in \(x\). We also verify, identically in \(d\) on the \(a=0\) boundary, that the \(x^2\) coefficient of \(g_0^{\rm un}\) after this solve vanishes. Its constant and linear coefficients vanish already. Consequently
\[
 v=x^3 V_0(x,D),\quad k=x^2 K_0(x,D),\quad
 g_0=g_0^{\rm un}-mk/27=x^3 U_0(x,D)-mk/27 .
\]
All these functions of the indicated local variables are formal over \(\mathbb Q\), and at the centre \(V_0,K_0,U_0\) vanish.

With \(D=\lambda x\), the following coefficients after the solve are exact:
\[
 [x^4]g_0^{\rm un}=\frac{240-\lambda}{162},\quad
 [x^3]k=1,\quad [x^4]l=\frac{\lambda-312}{124416},\quad
 [x^4]v=42467328(\lambda-96).                            \tag{1}
\]
All lower indicated Taylor coefficients vanish. The companion Python certificate obtains \(a\) and \(v\) by the two residuals, in truncated rational series. It checks (1) by interpolation of their coefficients as polynomials in \(\lambda\); a coefficient of order \(j\) has degree at most \(j\) because the *same* regular two-variable implicit solution was substituted at \(D=\lambda x\). This includes all rational and geometric \(\lambda\), not just the sampled values.

## 2. One genuine normalized branch and its pole

Use \(Y=m/x\), so \(Y^3=V_0(x,D)\) and \(Y\to0\). The actual third equation is
\[
 U_0(x,D)-Y K_0(x,D)/27=0 .
\]
By (1), \(\partial_D U_0(0,0)=-1/162\). Therefore \(D=D(x,Y)\) is uniquely solved near the centre. Since both \(U_0(0,0)\) and \(K_0(0,0)\) vanish, \(D(0,Y)=0\) by this uniqueness, so \(D=x\lambda(x,Y)\) on **every** such approaching branch. Moreover \(\lambda(0,0)=240\). Write \(V_0(x,\lambda x)=x V_1(x,\lambda)\) from its vanishing at the centre. Now
\[
              Y^3=x V_1(x,\lambda(x,Y))
\]
solves \(x=x(Y)\) uniquely, since \(V_1(0,240)=6115295232\ne0\). This proves existence and uniqueness of the normalized branch over \(\mathbb Q\) (not three independent branches obtained from a preliminary cube-root choice). It leaves \(m=0\), and by (1)
\[
 \operatorname{ord}_Y x=3,\qquad
 \operatorname{ord}_Y(m,k,l)=(4,9,12),\qquad
 \rho=\frac{2^{11}}{Y^3}+O(Y^{-2}) .
\]
Indeed \([x^4]l|_{\lambda=240}=-1/1728\), and \(6115295232/1728^2=2^{11}\). The normalized shape is nonpure on this branch and is not confined to either singular physical ratio, because \(\rho\) has a pole. This is an actual geometric and arithmetic local endpoint on the characteristic-zero closure. It does not guarantee any other rational point with finite physical level on the same component.

## 3. The exact remaining odd-zero gate

If the fixed shape component containing this branch is rational and has any **second** geometric pole of \(\rho\), the bounded-denominator binary form argument of the [four-pole component payment](https://github.com/Su-long-ai/math/blob/1c5200da6d8a54e903d7716db50ddbf2245c337b/notes/support-nonpure-d9-r6-index2-singular-pure-quartic-poles.md#3-absolute-physical-price-for-any-component-with-this-end) applies, even if neither pole is the quartic point. The one-pole possibility would have \(\deg\rho=3\), so requires at least one odd-order zero.

The coefficients are finite in the unscaled shape chart at all ordinary nonzero-\(m\) zeroes of \(\rho\) (an escaping set of scaled coefficients with even larger weight is covered by the polar analysis). There \(k\ne0\): otherwise \(l=k=0\) in the normalized equations would give a polynomial map of distinct coordinate degrees into the Fermat cone of zero level, whose projective genus-one quotient makes all coordinates proportional, impossible. Thus the zeros there have even order \(2\operatorname{ord} l\). At \(m=\infty\) use the same unscaled argument wherever the coefficients stay finite, and the vanishing-rescaled-\(m\) analysis elsewhere. At the already covered \(m=0\) finite or polar places \(\rho\) is a nonzero singular ratio, a unit value from a nonzero \(k\) boundary, or the cubic pole above; when \(k\ne0\) and \(m=0\) the earlier exact boundary has \(4k^3+27l^2=0\), so not a zero. Therefore the only remaining location able to supply the needed odd-order zero is the other collision \((a,d)=(1/72,1/72)\). Excluding that actual zero would pay the entire component containing the present cubic pole. It would not by itself close components having neither this pole nor any pole over \(m=\infty\).

**Exact coefficient certificate:** [Python/SymPy](../experiments/check_support_d9_r6_index2_finite_cubic_level_pole.py).
