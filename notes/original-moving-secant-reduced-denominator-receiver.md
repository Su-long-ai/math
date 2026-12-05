# The exact reduced denominator of a moving secant offset is itself a divisor receiver

Continuation of [exact cross-face holes](original-native-exact-face-divisor-bound.md). This is a denominator-only count, **not** a count with a supplied numerator, a frozen raw gap, or an independent modular prime.

Fix an injective positive-tail cubic f(z)=z^3+kappa*z and distinct actual source endpoints x,y. Let a=u-x,b=v-y be the two nonzero cross displacements to actual target endpoints. Define the true normalized face denominator
    R(x,y;u,v)=D/(ab)=Q(v,y)/(v-y)-Q(u,x)/(u-x)
              =(b-a)+3*(y-x)+B0/b-A0/a,
where D=(u-x)Q(v,y)-(v-y)Q(u,x), Q(z,z')=z^2+zz'+z'^2+kappa, A0=3*x^2+kappa, B0=3*y^2+kappa. Assume A0 B0!=0, and on the strict positive tail A0!=B0. Its reduced positive denominator is q=den(R) (den(0)=1). All quantities have polynomial height.

## 1. Denominator-only recovery, outside one explicit ray

Write a=h*a0, b=h*b0 with h=gcd(|a|,|b|)>0 and coprime signed primitive gaps. Let
    C0=a0*B0-b0*A0.
The integer part of R has no effect on its reduced denominator, so
    q = den(C0/(h*a0*b0)).
If C0!=0, the single supplied q implies
    a0 | q*A0,  b0 | q*B0,  h | q*C0.
Indeed q*C0 is divisible by h*a0*b0; reduction modulo a0 and b0 and their coprimality yield the first two divisibilities. Enumerate the signed divisors a0 of q*A0 and b0 of q*B0, retain coprime pairs with C0!=0, then enumerate positive h dividing q*C0. There are M^{o(1)} possibilities in total, since q<=|ab|<=O(M^2) and C0 has polynomial height. Thus **the denominator alone recovers both exact target endpoints** at subpower multiplicity, with no numerator, common multiple, additional prime names, or denominator height lower bound given. Every step is in the true integer variables.

On C0=0 the direction (a0,b0) is one of the two signed primitive pairs proportional to (A0,B0); it is independent of q and R. This is the only exception. Along that direction q=1 and R=h*(b0-a0)+3*(y-x). Given R exactly, h is unique, because A0!=B0, so the exact-offset decoder holds even there. If only the denominator is supplied, there can be up to n choices of the target endpoint u on this actual ray. It is not legitimate to assert subpower multiplicity on that ray without another hypothesis.

## 2. Global positive price, with the true other row and level

On an actual eight-root collision with four source roots fixed, the nonzero exact level t is already known. Use a crossing face in either of the original two chord directions, keeping the original row layout (or a fixed physical transpose). Once the two target endpoints on this face are read, the remaining two target roots have a prescribed nonzero cubic difference. The standard binary divisor bound reads them at cost L=M^{o(1)} on physically private octets. Hence, for any source-dependent denominator menu Q_E of size <=K, the total number of genuine physically private octets with C0!=0 and q in Q_E is at most
    L*n^4*K.
No uniformity or independence of the menu between source rows is required for this upper; it must however be a genuinely specified list, not one chosen after the target. The same bound holds for any nonnegative row-product weights <=1. Attaching a genuine p~P=n^beta dividing the nonzero exact t costs a bounded factor when M<=n^C. On the ray C0=0 the total is at most L*n^5, independent of the menus (one target endpoint free, the other fixed, and the complementary target pair at divisor cost). The ray does not consume a separate budget for every q.

Consequences:
* All octets with q<=n^(1+eta) cost L*n^(5+eta), including the ray. For a fixed-power excess n^(5+delta), eta<delta with slack, these are power-small in the original positive weight. Thus the genuinely reduced denominator of this specific additive secant offset is superlinear on essentially all hypothetical excess.
* For a source-dependent integer K_E!=0 of polynomial height, all actual q dividing K_E cost L*n^5 including the ray; off the ray the cost is only L*n^4. The same is true for a subpower menu of polynomial-height integers.
* The exact same method works if q is supplied only as a divisor of a given polynomial-height integer, or if q is supplied by a union of <=n^(1+o(1)) such integers per source. This is a correct entropy receiver for full **reduced denominator names**, independent of numerator size. It does not say that the actual denominator names lie in a short menu.

## 3. Two useful cautions / actual examples

The normalized face denominator R is D/(ab), not the literal horizontal H or the full multiplicative checkerboard V. All labels used here are on the original physical crossing face. A reduced denominator of H or V cannot simply be substituted for q, since rational cancellations with numerator factors can occur.

For pure cubes, x=2,y=3, A0=12,B0=27; the ray (a0,b0)=(4,9) really has q=1 for every positive h. For h=1,2 the actual target pairs are (6,12),(10,21) and R=8,13 respectively. It is therefore essential to pay the ray only once and not claim that the denominator alone decodes those pairs.

A second limitation is the count of denominator values: q is a divisor of the *target-dependent* ab, not of a fixed source integer. The receiver only reduces the pricing residual; it does not provide that pricing. The unrestricted scalar bound remains OPEN.
