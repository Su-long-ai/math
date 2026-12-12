# Absolute fourth-scale bound for an exact cubic difference of two true shores

**Status.** An exact \(O(M^\epsilon n^4)\) receiver, including the true infinity self term. It does not give an upper bound for the modular event without knowing the actual integer difference value.

Let \(A\subset [1,M]\cap\mathbb Z\), \(n=|A|\), and fix \(f(u)=a u^3+b u^2+c u+e\) with \(a\ne0\). For every specified integer \(k\), the number of real ordered \((P,Q)\in A^4\times A^4\) obeying
\[
 \sum_i f(P_i)=\sum_i f(Q_i),\qquad
 \sum_i(Q_i-P_i)^3=k                                      \tag{1}
\]
is \(O_{f,\epsilon}(M^\epsilon n^4)\). In particular \(k=0\) is the actual infinity self in the antisymmetric native marking, including all repeats, not merely a rank-two bound on arbitrary source affine lower terms.

## A uniform elementary binary norm input

For nonzero integers \(a_1,a_2,N\) of polynomial height, the number of \(O(M^{O(1)})\)-bounded integers \(X,Y\) solving \(a_1X^2+a_2Y^2=N\) is \(M^{o(1)}\) uniformly. Multiply by \(a_1\) and set \(D=-a_1a_2\). If \(D\) is a positive square, factor into two integer factors with product \(a_1N\). Otherwise \(D=d^2D_0\) with \(D_0\) squarefree and nonsquare. In the maximal order of \(\mathbb Q(\sqrt{D_0})\), \(\alpha=a_1X+dY\sqrt{D_0}\) is integral of nonzero norm \(a_1N\). Its principal ideal divides \((a_1N)\). Rational prime factorization gives at most \(\tau(|a_1N|)^2\) such ideals (including ramified primes). On a fixed ideal the generators differ by units. The imaginary case has at most six units; in the real case a nontrivial archimedean absolute unit \(>1\) is at least the golden ratio, by integral trace and norm \(1\) or \(-1\). The polynomial upper bounds on both conjugates and the nonzero fixed norm give a polynomial interval for one absolute value and therefore \(O(\log M)\) generators per ideal. This is uniform in the varying discriminant and does not use a small fundamental unit. If the right side is zero, use only that fixing either variable leaves at most two choices for the other, as both coefficients are nonzero.

The binary pure cubic sum with specified nonzero value has \(M^{o(1)}\) solutions at polynomial height: the nonzero sum of its raw coordinates divides the value and then the product, hence both roots up to interchange, is fixed. A zero pure cubic sum gives opposite coordinates.

## A two-complete-chord proof

Put \(D_i=Q_i-P_i\) and
\[
 Z_i=6aP_i+3aD_i+2b.
\]
The first part of (1) is the exact diagonal quadratic
\[
 \sum_i D_i Z_i^2=-3a^2k-(12ac-4b^2)\sum_iD_i .              \tag{2}
\]
This follows by completing the square in \(12a(f(P_i+D_i)-f(P_i))\), with true coefficient \(D_i\).

If at least three \(D_i\) are nonzero, two have the same sign. Choose those two positions to leave unfinished (at most six choices). Choose the other **two complete actual chords** \((P_i,Q_i)\), costing at most \(n^4\). Equation (1) gives the sum of the two remaining cubes. It is automatically nonzero because the unknown differences are required to have the same strict sign. The binary cubic divisor bound gives only \(M^{o(1)}\) actual shift pairs. Once those are chosen, (2) is a definite binary quadratic in the two remaining \(Z_i\)'s. A nonzero target is paid by the uniform binary norm bound (only the imaginary case is needed here); a zero target forces both \(Z_i=0\). Each \(Z_i\) uniquely recovers its actual unfinished chord. This proves the bound on this part and shows additionally that a **menu of \(J\) target \(k\)'s after two complete real chords** costs \(M^{o(1)}J n^4\) on this part. Importantly, this is not a menu after the four roots of just one shore.

With exactly two nonzero shifts, choose the two identical paired roots (\(n^2\)) and one complete nonzero chord (\(n^2\)). Equality of the actual \(f\) totals prescribes one nonzero or zero score difference for the remaining chord. For a nonzero score, the difference factorization first specifies the actual raw difference up to divisor-many possibilities and then solves a nonconstant quadratic, uniformly \(M^{o(1)}\) choices. For score zero and a nonzero raw difference, use
\[
 a(x^2+xy+y^2)+b(x+y)+c=0,
\]
which confines both raw endpoints to an \(O_f(1)\) fixed box, by a definite quadratic form. Exactly one nonzero raw shift has at most \(O_f(1)\) such zero-score chords and three identical pairs, while all-zero shifts give \(n^4\) ordinary diagonal words. This covers every repeat without invoking a proper-stock hypothesis.


## Early affine menus in the true raw difference moments

The very same two-complete-chord proof on the part with at least three nonzero shifts allows an arbitrary rational affine equation
\[
 A_3+\lambda A_1=b_0,\qquad A_1=\sum_i D_i,\quad A_3=\sum_i D_i^3,
\]
with numerator and denominator of polynomial height, chosen separately after the first two actual complete chords. On the unknown same-sign pair \(D,E\), the required sum is \(D^3+E^3+\lambda(D+E)\). For nonzero prescribed value, clear the denominator; the nonzero integer \(D+E\) divides the bounded-height right side, and the product is then fixed by the quadratic factor. If the prescribed value is zero, \(D+E\ne0\) still, and the definite norm expression \(D^2-DE+E^2=-\lambda\) gives only \(M^{o(1)}\) candidates. The positive square completion \((X+Y)^2+3(X-Y)^2=4(X^2-XY+Y^2)\) or the same imaginary quadratic norm proof suffices. Once \(D,E\) are fixed, \(A_3\) is an actual fixed integer and (2) again applies. Thus \(J\) such owner-adaptive early rows cost \(M^{o(1)}J n^4\). No assertion is made that the row is supplied, or that the two completed chords may be selected after either unfinished candidate is inspected.

## What this buys for the native label

In the depressed integral coordinates \(f(u)=u^3+\kappa u\), let \(g(s,t)=(3st+\kappa)(t-s)\). It is genuinely antisymmetric and
\[
 g(s,t)=f(t)-f(s)-(t-s)^3 .
\]
For two actual alternating CRT layers \(X,Y\) as in the [full-scale sampler](support-astra63-full-scale-crt-unique-feature-receiver.md), matching \(g(x_0,x_1)+g(x_2,x_3)\) against the same reading of \(Y\) modulo \(p\) gives exactly \(A_3=0\bmod p\) in the all-plus/all-minus recut. Its **exact integer self** now costs \(M^\epsilon n^4\) without any raw-doubling assumption, so it can be removed at \(p\asymp n^{1+\sigma}\), \(\sigma<\delta\), under an excess of exponent \(5+\delta\). The nonzero-mark divisor pruning of improper words applies to this still-fixed integer reading. This is not automatically the old separate matched binary-score test at \(p\), nor does modular infinity imply \(A_3=0\) in the integers. The latter exact lift, or a sharp modular receiver not requiring an independent native match, is still missing.
