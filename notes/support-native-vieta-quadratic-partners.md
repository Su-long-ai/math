# Exact quadratic Vieta partners from a true matching lag

A genuine lag \((P,Q)\) in the [actual growing-conductor matching](support-native-matching-pair-quotient-energy.md) determines a new intrinsic rational class: the quadratic factor of the **actual secant direction**, at the **exact cubic level of its own rational Vieta point**. Its local splitting is automatic on the live old factors but its global power class is divisor-thin at fixed exact \(t\). This extends the [one-scalar Vieta receiver](support-native-matching-vieta-sum.md) in a different direction, and does not supply a short class menu or a main-proof closure.

## 1. Exact factorization and local splitting on the actual chart

Write \(P=(x,y)\), \(Q=(x',y')\), \(u=x-x'\), \(v=y-y'\), \(X=x+x'\), \(Y=y+y'\). Put \(f(z)=z^3+\kappa z\), \(a_P=f(x)+f(y)\), \(t=a_P-a_Q\ne0\), \(W=u^3+v^3\). Use the line parameter
\[
  L(\tau)=((X+\tau u)/2,(Y+\tau v)/2), \qquad
  G(\tau)=8[f(L_x(\tau))+f(L_y(\tau))]=W\tau^3+A\tau^2+B\tau+C.
\]
The true endpoints are \(\tau=\pm1\). Therefore \(B=4t-W\), and \(A=3(Xu^2+Yv^2)\). When \(W\ne0\), the actual Vieta point from the earlier note is \(L(r)\) with \(r=-A/W\), with both expressions equal by rescaling the line direction. Direct subtraction at the **exact rational level** \(G(r)\) gives
\[
 G(\tau)-G(r)=(\tau-r)(W\tau^2+B),\qquad
           \tau_{\mathrm{other}}=\pm\sqrt{\Delta},\qquad
 \Delta=\frac{W-4t}{W}.                                      \tag{1}
\]
In particular it is not asserted that the original endpoint pairs have equal rational score. Their locally same score comes from \(q\mid t\). The two other points in (1) are measured on the exact rational level through \(L(r)\), not the original curve at one arbitrarily chosen ambient integer level.

On any old \(q>3\) where \(q\mid t\) and \(q\nmid W\), the rational coefficient \(\Delta\) is in \(1+q\mathbb Z_q\); more precisely \(\Delta\equiv1\bmod q^{v_q(t)}\). Both quadratic solutions lift in \(\mathbb Z_q\) by Hensel and reduce to the actual endpoints, though either may coincide with \(r\bmod q\). No distinctness from the rational Vieta point is needed. For every fixed integer \(m\ge2\) with \(q\nmid m\), \(\Delta\in(\mathbb Q_q^\times)^m\); this too is the same-element, same-old-prime assertion. For comparable-sign nonzero gaps with roots sufficiently far in the positive tail, \(B=3(X^2u+Y^2v)+4\kappa(u+v)\) and \(W\) have the same sign, hence \(\Delta<0\) globally. This real-sign example is not a required hypothesis.

If the actual matching comes from a common unit \(s\bmod D\), with the same disjoint raw role masks at each factor and the actual global \(D\)-isolation, the case \(W=0\) cannot occur for distinct edges: \(u=-v\) would give the same exact pair sum, and modulo every factor that common unit sum and the common cubic score fix the unordered pair; their roles give the order and the global \(D\)-isolation gives the same actual pair. On a live secant at inert \(q\equiv11\bmod12\), the same reasoning gives \(u+v\ne0\bmod q\) whenever the actual ordered pairs are distinct modulo \(q\). The Eisenstein factor \(u^2-uv+v^2\) is then also a unit. In particular on the near-full raw or score isolated matching one may use an actually live subproduct as in the [primitive raw supplier](support-native-vieta-group-raw-primitive.md); no new bank is being named.

## 2. One fixed exact Vieta power class is a true norm receiver

Assume \(W\ne0\). For a fixed true \(t\ne0\) and a prescribed \([\Delta]\in\mathbb Q^\times/(\mathbb Q^\times)^m\) with **fixed** \(m\ge2\), there are \(M^{o(1)}\) possibilities for \(W\) and for the signed gaps \((u,v)\). The zero case \(\Delta=0\) simply gives \(W=4t\).

For the nonzero case set \(g_0=\gcd(W,4t)>0\), so \(g_0\mid4t\), and \(a=W/g_0\), \(b=(W-4t)/g_0\) are coprime nonzero integers. In the class equation \([b/a]=[\Delta]\), each active prime lies in only one of \(a,b\). A prime with zero class exponent contributes only \(m\)-divisible valuations. At an active prime, choose the side (two choices), after which its exponent modulo \(m\) is fixed, with opposite sign if it is in \(a\). Hence \(a=A_0 x_0^m,\ b=B_0 y_0^m\) for at most \(2^{\omega(d)+2}=M^{o(1)}\) pairs of signed \(m\)-power-free coefficients \(A_0,B_0\), where \(d\) is the integer support of the given class. If the given class occurs at polynomial height, its canonical exponents and signs have polynomial height: the support divides the nonzero integer \(W(W-4t)\). The remaining equation is
\[
 A_0 x_0^m-B_0 y_0^m=4t/g_0.
\]
In the splitting field of \(Z^m-A_0^{m-1}B_0\), degree bounded in terms of \(m\), the \(m\) integral factors \(A_0x_0-\zeta_m^j\beta y_0\), with \(\beta^m=A_0^{m-1}B_0\), have nonzero fixed product \(A_0^{m-1}(4t/g_0)\). All factors are algebraic integers of polynomial conjugate sizes. Each principal ideal divides this fixed integer ideal, so the bounded-degree divisor bound gives subpower many ideals. Within any ideal two generators differ by a unit; their logarithmic embedding coordinates have size \(O_m(\log M)\), including the lower bound on conjugate sizes from the nonzero integral norms. Non-torsion units in fields of this bounded degree have a uniform positive spacing in their logarithmic embedding (bounded-degree Northcott; alternatively the elementary bound on the finitely many monic polynomials with all roots in a fixed small disk). Uniform packing and the bounded number of roots of unity give a subpower number of factors. Two factors with different \(\zeta_m^j\) read \(x_0,y_0\) by linear subtraction, even if the binomial splits over \(\mathbb Q\). This avoids any fixed-field or uniform Siegel assumption.

For \(m=2\) one can instead use the plain quadratic norm
\[
       (W-2t)^2-d_0 z^2=4t^2,\qquad d_0=\operatorname{sf}(W(W-4t)),
\]
and the same ideal argument, or ordinary factors if \(d_0=1\). In either method \(u+v\mid W\), and \(u^2-uv+v^2=W/(u+v)\) then determines \((u-v)^2\), hence the two signed gaps in subpower many ways. The nonzero midpoint norm from the [fixed-direction receiver](support-matching-lag-projective-direction.md) then leaves subpower actual endpoints. Its already paid vanishing-midpoint-norm branch of bounded degree on the physical matching is the only discarded branch. Thus a supplied list of \(J\) exact Vieta power classes has the same \(LJm_{\cal M}^2\) unweighted matching cost as a list of actual directions, with \(m_{\cal M}=|{\cal M}|\). Fixed \((t,[\Delta])\) has at most \(L\) lags, giving the same weighted Cauchy bound \(LJ B_2^2\) for a uniformly \(J\)-valued partner menu if it is symmetric or known to have comparable reverse row bound. One should not apply weighted Schur to a purely directed menu without checking the column degree.

## 3. Consequence on the real weighted rich matching, and the missing implication

Fix a prime power-class exponent \(m=\ell\). In a level with \(b\) genuine live lags, the exact receiver gives at most \(L\) lag edges per \(\ell\)-class, after the midpoint-norm deletion. Zero \(\Delta\) is also at most \(L\). A greedy choice finds \(\gg_\ell\log(b/L)\) actual lag edges whose \(\Delta\)'s are independent in \(\mathbb Q^\times/(\mathbb Q^\times)^\ell\): at step \(h\) the span covers at most \(\ell^h L\) lags. One may also make their actual raw endpoints disjoint: each matching vertex is incident to at most \(L\) lags at fixed \(t\), by the true binary cubic score divisor bound. These are actual congruence-local powers and genuinely independent global power classes on one physical matching level.

For clarity, such a level can be taken **after** true local group-sum and raw-coordinate co-binning. On a fixed \(D,s\) with \(E\ge K B_2^2\), \(K\ge n^\eta\), discard zero exact \(t\) and the old midpoint-degenerate lags at their \(L B_2^2\) squared lag cost (use the known bounded physical degree and exact-score degree). For a live old \(R\) small enough, retain the absolute \(E n^{-o(1)}\) before the following bins, by the subproduct selection in the [primitive raw proof](support-native-vieta-group-raw-primitive.md). Positive Cauchy over \(T\) and the native raw lag value gives
\[
       \sum_{t,T,z} B_{t,T,z}^2\ \gg\ E/(R^2 n^{o(1)}).
\]
The product weights squared over distinct lags sum to at most \(B_2^2\); hence some actual bin has at least \(K/(R^2 n^{o(1)})\) physical lags by Cauchy within each bin. This provides logarithmically many independent actual discriminants for \(R<n^{\eta/2-\epsilon}\), locally powers at **every** \(q\mid R\), even with the same native group label and linear raw lag value. No independence between different primes' numerical residues is presumed. This simultaneous splitting by itself does not give a restriction on how many global classes occur on the original arbitrary stock. The fixed class receiver cannot be used without counting those names.

[Regression](../experiments/check_support_native_vieta_quadratic_partners.js) uses both lags of the same true old eight-root fixture and checks the exact identity (1) with pure and nonpure integer lags. The two fixture classes are distinct negative square classes and \(\Delta\equiv1\bmod23\) on both genuine secants; the arbitrary local splitting does not imply rational splitting.
