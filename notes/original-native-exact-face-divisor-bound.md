# Exact cross-face holes cost only n^4 up to divisors

This refines the exact-hole estimate used in [the native three-recut mixed lower](https://github.com/Su-long-ai/math/blob/8e2d1ccbdb3997e2f5ea448b119db1a1313b481a/notes/support-native-transpose-mixed-nonprincipal.md) and in [the fixed-frequency unbinning](original-native-fixed-mixed-unbin.md). The refinement holds for an arbitrary sparse A, not just an interval or an independently measured prime.

Let f(z)=z^3+kappa*z, integral fixed kappa, |z|<=CM, and work on the injective strict positive tail. Let Q(x,y)=x^2+xy+y^2+kappa. Write L=M^{o(1)}, with the usual epsilon convention for divisor bounds. Discard the O_kappa(1) roots with 3x^2+kappa=0 by the repeat/one-root bounds below, or impose the usual sufficiently positive tail. All four face determinants are exact integer expressions.

## 1. A fixed physical chord admits subpower-many zero determinants, for BOTH orientations

Fix x!=y, d=x-y, q=Q(x,y). For the other actual chord u,v put r=u-v, s=u+v. The face numerator is N=d Q(u,v)-r q. If N=0, then
    (d*r-2*q)^2 + 3*d^2*s^2 = 4*q^2-4*kappa*d^2.
The right side is an integer of polynomial height. If negative there is no solution, if zero at most one (r,s), and if positive the number of representations U^2+3V^2 is at most M^{o(1)}, uniformly in that integer. For example embed U+V sqrt(-3) in the Eisenstein integers: it has the prescribed norm and is a divisor of that rational integer in the Euclidean ring, whose number of divisors is bounded by a fixed power of the ordinary divisor function (times the six units). Since d!=0 the map (u,v)->(d*r-2*q,d*s) is injective. Thus N=0 has L actual completions, regardless of the sparse root set.

For the exact *denominator* determinant D=(u-x)Q(v,y)-(v-y)Q(u,x), put a=u-x,b=v-y,A0=3*x^2+kappa,B0=3*y^2+kappa. For a,b nonzero,
    D=ab(b-a+3*(y-x))+a*B0-b*A0.
Write a=h*a0,b=h*b0, h=gcd(|a|,|b|)>0, gcd(|a0|,|b0|)=1. Then
    h*a0*b0*(h*(b0-a0)+3*(y-x))=b0*A0-a0*B0.
Consequently a0 divides A0 and b0 divides B0. There are L possible signed pairs (a0,b0). For each, h satisfies a polynomial of degree at most two. It is never identically zero: if b0=a0 the coefficient of h is 3*(y-x)*a0*b0 !=0. Thus at most two h per primitive pair. If one of a,b is zero, the equation forces the other to be zero as A0,B0!=0. This is at most one more solution. This divisor argument does not impose a native prime, use M instead of n in a geometric error, or require a nondegenerate modular chart.

## 2. Global accounting on the true eight-root records

Use the same exact t=f(x)-f(y)-f(u)+f(v)!=0 on both original rows, and the six faces of their actual cube (either fixed target transpose). For a face crossing the two original rows, fix the entire source row (<=n^4 choices). The source chord in that face is fixed. Section 1 permits L target endpoint pairs with exact N=0 or D=0. On physical pairwise distinct roots, the remaining two target roots have a prescribed nonzero signed cubic difference, since each crossing-face chord is in an original row direction. The ordinary cubic divisor bound gives L possible completions. Hence the global cross-face holes cost L*n^4, instead of the previous crude L*n^5.

An internal face (wholly in one original row) is also cheap. If N=0 and j,k are its signed nonzero gaps, write j=d*j0,k=d*k0 with coprime signed primitive gaps. With g its first score, the identity j^2*(g-t)=k^2*g gives g=j0^2*w and t=(j0^2-k0^2)*w for an integer w. For t!=0 the two signed divisors j0-k0,j0+k0 of t determine j0,k0 and w up to L possibilities. Then the exact nonzero score g and g-t recover both actual chords at divisor cost, without supplying d. Thus there are L bad rows per exact t. The same argument applies to D by the exact physical face transpose exchanging N and D and preserving the alternating level. Since sum_t B_t<=n^4, all internal-face holes across the two rows cost L*n^4.

Every cross-score factor zero on the injective tail means a physical repeated root. It is important to charge these separately, not to include them in the exact L*n^4 determinant estimate if one wants a uniform unconditional bound.

For S(theta)=sum_(x in A) e(f(x)*theta), E4<=L*n^2 by the nonzero cubic difference factorization and the zero diagonal. Write T=E8. An opposite-sign equality between two of the eight physical roots costs n*E6 <= n*sqrt(E4*T). A same-sign equality costs at most integral |S(2theta)||S(theta)|^6 <= integral |S(theta)|^7 <= E4^(1/4)*T^(3/4), by measure preservation, Holder and interpolation. A fixed exceptional root in any one slot has count bounded by integral |S|^7, the same latter bound. Sum over the boundedly many slots. The complete exact-hole budget is therefore
    L*n^4 + O(n*sqrt(E4*T) + E4^(1/4)*T^(3/4)).
At T>=c*n^5 this is O(L*n^(9/2)) or smaller relative to T at the fifth-scale, and more generally is O(T*n^(-1/2+o(1))) for T>=c*n^5. The displayed absolute n^(9/2+o(1)) holds when T=n^(5+o(1)); otherwise use the displayed T-dependent expression.

Nonzero t has only O_(C,beta)(1) actual prime divisors p~P=n^beta in polynomial height M<=n^C. Attaching such true prime labels costs a bounded factor. All allowed original nonnegative row weights <=1, as well as all fixed unary masks and subsequent pair selections, can only lower this absolute count. No renormalization after selection is used. Hence for beta sufficiently small, e.g. 3*beta<1/2 with slack for subpower factors, the true unbinned fixed mixed-mode lower W0/P^3 survives deletion of all exact holes whenever W0>>T/log P and T>=c*n^5, **even without a fixed-power excess**.

This is an improved exact accounting, not the unrestricted scalar theorem. It opens a direct fifth-scale test of any proposed same-conductor upper: the mixed unbinning lower can be generated already at the natural fifth-scale, so an upper uniform over all such physical stocks must have an explicit baseline term or another excess-sensitive hypothesis.
