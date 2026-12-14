# Coincident adjacent true secants cost only the fourth scale

**No early naming of the common parameter.** Work on the
same actual integer depressed alphabet \(X\), \(g(x)=x^3+\kappa x\),
height \(O_f(M)\), \(|X|=n\); signs are allowed. Consider the
original equality \(\sum_i g(x_i)=\sum_i g(y_i)\). Compare the
identity matching and the matching interchanging \(y_1,y_2\).
On records with \(x_1\ne x_2,\ y_1\ne y_2\), the number for which
the two secants have a **common true third parameter** distinct
from 0 and 1, including a common infinity, is
\[
                             \boxed{\ \lesssim n^4.\ }                \tag{1}
\]
As usual \(\lesssim\) hides \(M^{o(1)}\). Here a finite parameter
means the true sum at the four interpolated points is the same as
at the source, in both matchings. A ruling is not assigned a
unique parameter, but allowing it to satisfy such a test is harmless.
An exchange of roles gives any adjacent swap. This sharpens the
[earlier global fifth-scale payment, §9](https://github.com/Su-long-ai/math/blob/15b8fa37b0b7a4ee217e5fefb7a21488c6336703/notes/astra63-adjacent-rational-secant-no-lines.md)
on this branch; it is not a bound for arbitrary numerically distinct
readings.

## 1. Fix the untouched dyad

Write \(S=x_1+x_2,\ T=y_1+y_2,\ h=S-T,\ r=x_1-x_2,\ s=y_1-y_2\).
Here \(T\) denotes a pair sum, not the eighth moment. Put
\[
 G(t)=\sum_{i=3,4}[g(x_i+t(y_i-x_i))-g(x_i)]=At+Bt^2+Ct^3,
 \qquad d=G(1)=A+B+C.
\]
Thus \(d=g(x_1)+g(x_2)-g(y_1)-g(y_2)\). When \(d=0\)
the two actual dyads are independently balanced and cost
\(\lesssim n^4\) in total by the fourth moment. The common
infinity is already bounded by the [true gap theorem](../notes/support-astra63-true-chord-polynomial-affine-fibres.md)
at the single value \(\sum_i(y_i-x_i)^3=0\).
Assume \(d\ne0\) hereafter.

The two cubic paths differ by
\[
                3t(1-t)rs\,[(1-t)S+tT].
\]
A common nonendpoint zero must therefore have \(t=S/h\);
\(S=T=0\) would force \(d=0\). Thus \(S,T,h\) are nonzero.
The interpolated first pair sums to zero, and by oddness
\[
                    G(t)=g(x_1)+g(x_2).
\]
The reduced denominator of \(t\) divides the leading nonzero
coefficient of \(G\) by the rational root theorem.
Moreover \(\gcd(S,T)\mid d\), since \(g(a)+g(b)\) is divisible
by \(a+b\). Therefore \(|h|\), the product of this gcd and the
reduced denominator, has only subpower many possibilities
**from the untouched dyad alone**.

## 2. Two simultaneous square tests

Fix \(h\ne0\), put \(z=h^3\). The identities
\(S=ht,\ T=h(t-1)\), and
\(4(g(a)+g(b))=(a+b)((a+b)^2+3(a-b)^2+4\kappa)\)
give
\[
 \begin{aligned}
 3h r^2&=(4C-z)t^2+4Bt+4A-4\kappa h,\\
 3h s^2&=(4C-z)t^2+(4B+4C+2z)t+4d-z-4\kappa h.
 \end{aligned}                                                        \tag{2}
\]
If \(4C\ne z\) and either quadratic has nonzero discriminant,
completing the square and clearing denominators (\(ht\in\mathbb Z\))
is a binary diagonal quadratic with nonzero right side,
uniformly of polynomial height. The [binary norm bound](../notes/support-astra63-true-chord-polynomial-affine-fibres.md#1-one-fixing-of-the-four-actual-gaps)
leaves subpower many pairs of \(t\) and the corresponding
difference; the other difference has at most two values.
For example if the right polynomial is \(a t^2+b t+c\),
\((2aht+bh)^2-12ah^3r^2=h^2(b^2-4ac)\) for the first row.
The discriminants have difference \(16(2B+3C)(z-C)\).
So simultaneous vanishing requires
\[
              (2B+3C)[(3CA-B^2)^3-(3\kappa C)^3 C]=0 .               \tag{3}
\]
If \(z=4C\), eliminate the linear variable instead:
\[
 3h[(B+3C)r^2-Bs^2]=4[3C(A-\kappa h)-B^2].
\]
This gives the same subpower bound, with \(t\) recovered from
the first equation, unless
\[
               B(B+3C)[(3CA-B^2)^3-4(3\kappa C)^3 C]=0 .             \tag{4}
\]

## 3. The exceptional untouched dyads are affordable

Both (3) and (4) are proper polynomial tests in the four
untouched actual letters for every \(\kappa\). For example
give both untouched chords displacement one and use sources
\(a,a+w\); then \(C=2,\ 3CA-B^2=9w^2+12\kappa\),
and \(B\) varies with \(a\). The polynomial grid bound
leaves \(O(n^3)\) such dyads.

For any one of them and fixed \(h\), choose \(x_1\) in \(n\)
ways. As \(x_2\equiv h-x_1\bmod T\), the nonzero \(T\) divides
\(g(x_1)+g(h-x_1)-d\). A nonzero integer here leaves
subpower many choices of \(T\), hence of \(x_2\). The zero
case has at most two values of \(x_1\) since the quadratic
leading coefficient is \(3h\ne0\); allow \(n\) second roots for
each. The target pair is then fixed up to two choices by its
nonzero sum and its known binary score. This costs
\(\lesssim n\) per exceptional dyad. The other \(n^4\)
dyads cost subpower each, proving (1).

## 4. What the original prime retains

For a marked bank \(p\asymp n\) with **nonzero true** \(d\)
and \(p\mid d\), a typical prime sees only \(\lesssim n^3\)
of these true coincidences by the prime-divisor average.
Equality of projective readings only *modulo* that same
prime need not imply this coincidence. In particular no second,
independent factor \(1/p\) has been credited. The
[finite test](../experiments/original_true_adjacent_common.py)
checks the quadratic identities, proper examples and repeated
endpoint exceptions; the unrestricted eighth-moment bound
remains open.
