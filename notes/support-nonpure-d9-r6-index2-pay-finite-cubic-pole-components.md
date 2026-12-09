# The finite cubic-pole components are paid through their forced quadratic twist

**Unrestricted scalar theorem OPEN.** Any fixed nonpure D9 degree-six-sum index-two component defined over \(\mathbb Q\) which contains **any** physical \(\rho=l^2/k^3\) pole over \(m=0\) or \(m=\infty\) costs \(M^{o(1)}n^4\) actual octets. For the new part, compare the [rational cube-order level pole at \((a,d)=(0,-1/24)\)](https://github.com/Su-long-ai/math/blob/847fd42b00c93b64f114d8a24b85ca5fc05799ea/notes/support-nonpure-d9-r6-index2-finite-cubic-level-pole.md) and the second rational cubic pole below. The only remaining candidate odd-zero collision is explicitly resolved: its odd zeroes that could balance a single cubic pole come in a degree-three closed point. In the one-pole rational case they force the **actual** level-square curve to be an elliptic twist; its height count is uniform even in polynomial-height physical \(\kappa\). This proves nothing about components not meeting either already paid pole stratum, or the index-one chart.

## 1. Local equations at the second finite collision

Use the notation and triangular solves of the [zero-\(k\) boundary](https://github.com/Su-long-ai/math/blob/1e1923aa264821427e6fb6e400a8277b70a491aa/notes/support-nonpure-d9-r6-index2-zero-scale-boundary.md#4-the-two-k0-lines-also-have-only-finitely-many-exits). We now work at \(a=d=d_*=1/72,\ m=0\) and set \(D=d-d_*,\,x=b-b_0,\ T=v/x\). The equation \(g_2/x=0\), with \(v=xT\), solves \(a-d\) uniquely in \(x,T,D\): its \(a\)-derivative and its coefficient of \(T\) are nonzero at this point. Also \(x\ne0\) and \(T\to0\) along every actual approaching branch with \(m\ne0\), since the \(g_2\) coefficient of \(v\) is a unit. All references below are in the exact same shape field after this solve. Write
\[
 B=g_1/x,\qquad U=g_0^{\rm un}/x,\qquad g_0/x=U-\frac{mk}{27x}.
\]
Their initial jets are
\[
\begin{aligned}
 B&=-T(864D+5T+145152x)/5159780352+O_3,\\
 U&=-T(384D+5T+46080x)/82556485632+O_3,\\
 k&=-T(25T+497664x)/47552535724032+O_3,\\
 l&=5T^2(25T-1492992x)/851946664988327804928+O_4 .
\end{aligned}                                                   \tag{1}
\]
Here \(O_j\) consists of terms of ordinary degree at least \(j\) in the three displayed small variables. In addition, the exact derivative identities along the whole \(a=d\) line give \(B(x,0,D),U(x,0,D)=O(x^2D)+O(x^3)\). Thus when \(D\) dominates \(x,T\), a pure power of \(D\) or term linear in \(x\) cannot invalidate the comparison with \(TD\).

Put \(u=\nu x>0,\ v_0=\nu T>0\). If \(v_0<u\) and \(\nu D<v_0\), the unique leading \(TD\) term in \(B\) is impossible. Otherwise \(k\) has order \(2v_0\), whereas \(m/x\) has negative order \((v_0-2u)/3\) and \(U\) has order at least \(2v_0\), again impossible. If \(v_0=u\), exclude \(\nu D<u\) by the same \(TD\) comparison; the actual last equation forces the leading coefficient of \(k\) in (1) to vanish, so \(T/x\to-497664/25\). But the \(l\) coefficient in (1) is nonzero there, so \(\rho\) is a pole, not a zero, in this case. If \(u<v_0<2u\), again \(\nu D<u\) is excluded because \(TD\) would precede \(x^2D,x^3\). Then \(k\) has order \(u+v_0\) and \(U\) has order at least \(u+v_0\); the negative order of \(m/x\) gives a contradiction. In fact the last case with \(v_0=u\) is one further **rational normalized cubic pole**. Put \(\tau=T/x,\lambda=D/x,Y=x/m\); then \(x=\tau Y^3,\ m=\tau Y^2\). The two divided equations \(B/x^2=0\) and \(k/x^2=27Y\,U/x^2\) solve \((\lambda,\tau)\) uniquely near \(\tau=-497664/25,\lambda=-264/5\): the first has a nonzero \(\lambda\)-coefficient, and the second a nonzero \(\tau\)-derivative at the root of \(\tau(25\tau+497664)\). Here \(U/x^2\) is nonzero at the centre, as \(384\lambda+5\tau+46080=-73728\), and \(l/x^3\) is nonzero by (1). Consequently \(Y\) is a rational local parameter, \((\nu_Y k,\nu_Yl)=(7,9)\), and \(\nu_Y\rho=-3\).

Thus to find zeros it suffices to take \(T=x^2\tau,\ m=xw,\ \tau=w^3\) with \(w\) integral in the coefficient valuation ring.

## 2. Bounded \(D/x\): the actual degree-three zero

Let \(D=\lambda x\) with \(\lambda\) finite, put \(T_0=288^3=23887872\) and \(z=w/288\). The next true-time jet is
\[
\begin{aligned}
 [x^3]B&=((T_0-\tau)\lambda+48T_0-168\tau)/5971968,\\
 [x^3]U&=((T_0-\tau)\lambda+72T_0-120\tau)/214990848,\\
 [x^3]k&=1-\tau/(4T_0),\\
 [x^5]l&=(\tau-4T_0)(8957952\lambda-5\tau+8T_0)/570630428688384,
\end{aligned}                                                 \tag{2}
\]
with the corresponding lower coefficients zero. Subtracting \(B/36\) from the \(U\) coefficient eliminates \(\lambda\). The exact equation \(U-wk/27=0\) at that order becomes
\[
 P(z):=z^4+2z^3-4z+1=(z-1)\big((z+1)^3-2\big)=0 .
\]
The root \(z=1\) fails the \(B\) equation for every finite \(\lambda\). At any of the other three roots that equation fixes \(\lambda=(168z^3-48)/(1-z^3)\); its \(\lambda\)-coefficient is nonzero, and \(P'(z)\ne0\). Therefore the two divided equations have an invertible triangular Jacobian for the actual \((\lambda,w)\); \(x\) is a true local parameter at each. These three smooth normalized points are permuted transitively under the degree-three field of \(z+1=\sqrt[3]2\). In (2) the \(k\) coefficient is nonzero. After substituting \(\lambda\), the other \(l\) factor is proportional to \((z^6+10z^3-2)/(1-z^3)\), with numerator remainder \(-27z^2\) modulo \((z+1)^3-2\); it too is nonzero. Hence \(\nu_x k=3,\ \nu_x l=5,\ \nu_x\rho=1\) at every member of this actual orbit.

## 3. Unbounded \(D/x\): one even-order place and a conjugate pair

Write \(x=DZ\) with \(Z\to0\) (this \(Z\) is only a local variable, not the actual cubic coordinate). After \(T=x^2\tau\), \(B/(x^2D)\) extends analytically because the coefficient at \(x=D=0\) before division by \(D\) vanishes for every bounded \(\tau\). It solves \(\tau=\tau(D,Z)\) by a unit derivative, with
\[
 \tau(0,Z)=T_0\frac{1+48Z}{1+168Z}.
\]
Thus \(w\to288q\) where \(q^3=1\), and for each \(q\) take the corresponding unique local cube-root branch. Put \(F=(U-wk/27)/(x^2D)\), also analytic after the same substitutions. From (2) and the \(B\) solve,
\[
       F(0,Z)=\frac83 Z\,P\left(\frac{w(0,Z)}{288}\right).      \tag{3}
\]
As \(Z\to0\) for \(D\) fixed, the earlier exact generic \(a=d\) series has \([x^3]v=T_0\), and
\[
  [x^3]g_0^{\rm un}=-(72d-1)^2/288,\qquad
  [x^2]k=-(72d-1)^2/3072 .
\]
Thus \(F(D,0)=18(q-1)D\). For \(q\ne1\), (3) gives \(F_Z(0,0)=8(1-q)\ne0\). Each branch is unique with local parameter \(D\), and they are conjugate under \(\mathbb Q(\omega)/\mathbb Q\), distinguished by the actual \(w\)-limit. We need not determine their \(\rho\)-orders: any odd orders of zeros they supply come in this degree-two orbit.

For \(q=1\), \(F(D,0)=0\) identically, hence divide off \(Z\), which is nonzero on the actual off-boundary chart. The exact fourth residual coefficient in the generic \(a=d\) series, with \(m^3=v\) and \(m/x\to288\), is
\[
 [x^4](g_0^{\rm un}-mk/27)=108(32d-1)(72d-1).
\]
Therefore \((F/Z)(D,0)\) has linear term \(-4320D\). From (3), \(q(Z)=[(1+48Z)/(1+168Z)]^{1/3}=1-40Z+O(Z^2)\) and \(P'(1)=6\), so \((F/Z)(0,Z)\) has linear term \(-640Z\). The exact branch is unique, with \(Z=-(27/4) D+O(D^2)\), \(x=-(27/4)D^2+O(D^3)\). In this chart \(k/x^2\) is analytic and its constant-in-\(x\) term is \(-(72d-1)^2/3072\); this term is independent of \(\tau\) (the \(T\) derivative of \(k\) at \(x=T=0\) vanishes identically along the boundary, also from the norm with \(Z_1\) constant on the double root). The coefficient of \(x\) tends to \(3/4\) by (2). Consequently \(k/x^2=-(27/4)D^2+O(D^3)\) on the branch. Its exact \(k\)-order in \(D\) is six. The generic arbitrary-\(\tau\) norm certificate proves that \(l/x^3\) is analytic, its constant-in-\(x\) term is \(-(72d-1)^3/442368\) independent of \(\tau\), and its \(x\) coefficient vanishes at \(d_*\) for every \(\tau\) with \(d\)-derivative \(-9/8\) at \(\tau=T_0\). Hence \(l/x^3=(27/4)D^3+O(D^4)\) along this far \(q=1\) branch and \(\rho\to-4/27\). There is no pole or zero here.

This completes the classification at all possible finite zero-scale collisions: the two rational pole germs have order three; potential poles in the \(q\ne1\) far branch come in the degree-two orbit and hence already supply two poles on each \(\mathbb Q\)-defined geometrically integral component that contains one. The only new odd-zero orbit of odd degree is the degree-three orbit of Section 2.

## 4. Pay an entire component, uniformly in actual \(\kappa\)

On the normalization of a fixed rational shape component containing either actual rational pole of order three, any further geometric pole of \(\rho\) gives the [multi-pole binary norm payment](https://github.com/Su-long-ai/math/blob/1c5200da6d8a54e903d7716db50ddbf2245c337b/notes/support-nonpure-d9-r6-index2-singular-pure-quartic-poles.md#3-absolute-physical-price-for-any-component-with-this-end). Positive-genus components also already pay by their fixed Jacobian, and nongeometrically-integral components have only finitely many rational hits. So suppose the component is \(\mathbb P^1_{\mathbb Q}\) and the cubic pole is its unique geometric pole. Then \(\rho\) has degree three. All zeros outside the collision just analyzed have even order by the [prior global parity gate](https://github.com/Su-long-ai/math/blob/847fd42b00c93b64f114d8a24b85ca5fc05799ea/notes/support-nonpure-d9-r6-index2-finite-cubic-level-pole.md#3-the-exact-remaining-odd-zero-gate). The degree-two orbit here also contributes even total, and the rational far branch has even individual order. To balance odd total degree three therefore requires the entire genuine degree-three zero orbit of Section 2. These are simple and exhaust the zero divisor. In a rational parameter \(u\) with the pole at infinity, \(\rho(u)\) is a fixed separable cubic polynomial. Thus the actual identity \(\ell^2=\kappa^3\rho(u)\) is a quadratic twist of the fixed elliptic curve \(y^2=\rho(u)\), not a free rational parameter.

For uniformity, write the signed squarefree representative of \(\kappa^3\) as \(D_1\). A rational physical point maps to the fixed elliptic curve over \(\mathbb Q(\sqrt{D_1})\), with rational \(x\)-coordinate and \(y=\sqrt{D_1}a/b\) in fixed Weierstrass coordinates. All heights are \(O(\log M)\), since the degree-three map \(\rho\) is finite and its physical value has polynomial height. If \(y\ne0\), the reduced rational \(y^2\) has numerator times denominator divisible by \(|D_1|\): each of its squarefree prime exponents is odd. Therefore \(h(y)\ge\frac14\log|D_1|\), and the fixed Weierstrass relation and fixed-curve canonical-height comparison give \(\widehat h(P)\gg\log|D_1|-O(1)\). For bounded \(D_1\), use the positive minimum on each fixed torsion-free lattice instead. The comparable fixed-family logarithmic lower-height estimate is also proved directly in [Le Boudec, §2.2](https://arxiv.org/pdf/1404.7738#page=6).

The twist rank is \(O(1+\omega(D_1))\), by 2-descent over the fixed 2-torsion splitting field: restriction loses only a fixed finite cohomology group, and the restricted Kummer classes lie in the fixed field's squareclasses unramified outside the fixed bad primes, 2, and primes of \(D_1\). Their dimension is bounded by the relevant \(S\)-unit rank and fixed class-group 2-torsion. Ordinary lattice packing in the canonical-height norm thus counts
\[
  \left(1+O\!\left(\sqrt{\frac{\log M}{1+\log|D_1|}}\right)\right)^{O(1+\omega(D_1))}
      =M^{o(1)}
\]
points of this height; torsion of the fixed curve over degree at most two fields is a fixed finite set by Northcott. To check the final exponent uniformly, split \(\log|D_1|\) at \(\sqrt{\log M}\). Below the split the log bound is \(O(\sqrt{\log M}\log\log M)\); above, use \(\omega(D_1)\ll\log|D_1|/\log\log M\) and \(s\log(1+\sqrt{\log M/s})=O(\log M)\) for \(s\ll\log M\). This also covers any fixed or polynomial-height drifting original coefficient. There are thus only subpower physical \(\ell\)'s; the established choose-true-head/complete-binary-score ledger costs \(M^{o(1)}n^4\) true octets here.

**Exact calculations:** [directional Taylor certificate](../experiments/check_support_d9_r6_index2_second_collision_odd_zeros.py), [generic far-scale coefficient certificate](../experiments/check_support_d9_r6_index2_second_collision_far.py). The [arbitrary-τ norm coefficients](../experiments/check_support_d9_r6_index2_second_collision_far_norm.py) verify the nonzero singular limit on the rational far branch. These work in characteristic zero; the branch degree and height arguments, not mere experimental residues, are required for the payment.
