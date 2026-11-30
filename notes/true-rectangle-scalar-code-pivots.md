# Scalar codes for a moving actual rectangle closure

This follows the
[true discriminant pivots](true-rectangle-discriminant-pivots.md).
An exact single integer code, supplied after two actual
pinned scores, can recover the moving closure and the
whole real rectangle up to divisor multiplicity. There is
a canonical nonzero version on the common-sign piece.
This is not a proof that the generic score fibre has a
short code menu or that the signed alias mean is bounded.

Use the corners \((a,b,c,d)=(z,z+u,z+v,z+u+v+w)\)
and the same exact scalar \(D=f(a)+f(d)-f(b)-f(c)\).
All matched actual gaps are nonzero. As previously,
\(p\mid u,u+w,\ q\mid v,v+w,\ pq\mid w\), the actual
row-bank mass is \(W\ll M^\eta n^2/(P^2Q)\) and
\(B_4=n^{6+2\delta}/(P^5Q^4)\).
The \(\,w=0\) and \(D=0\) cases are already cheap
by exact divisor formulas, so focus on \(wD\ne0\).

## 1. Actual corner product and one integer code

Subtract the true virtual single gap at the corner \(a\):
\[
  D-f(a)+f(a-w)
       =3(u+w)(v+w)(b+c).                              \tag{1}
\]
Indeed, with base \(a-w\) the other three corners are
its two translates by \(u+w,v+w\) and their joint
translate. The cubic mixed difference factors as on the
right. No virtual point is asserted to lie in the input.
The three displayed factors on the right are genuine
nonzero integers: \(b+c\ne0\) on the common root sign
piece. Thus fixing actual \(w,a\) and the exact \(D\)
recovers the remaining rectangle by divisors.
The same holds with any actual corner: reflect one or both
of the two directions as necessary, preserving the type
of each real matching and changing the signs of \(D,w\)
together if just one direction is reflected.
For example at the actual top corner \(d\),
\[
       D-f(d)+f(d-w)=3uv(b+c).                         \tag{2}
\]

Let \(Q_{\square}=a^2+d^2-b^2-c^2\) be the true signed
square defect. With \(Z\) as in the discriminant note,
\[
 Z=3Q_{\square},\qquad
 T=Q_{\square}-2uv=w(2d-w).                            \tag{3}
\]
The first equality follows by direct expansion
\(Q_{\square}=2uv+w(2d-w)\).
In particular the actual case \(\Delta=0\) has
\(Q_{\square}=0\) and is already sparse: choose
one actual diagonal pair, then the other pair has
the same prescribed nonzero sum of two squares,
hence divisor-many choices. Attach both genuine
prime labels only after completion.
Its paired fourth count is \(O(M^\eta n^4/(P^2Q))\).

For any prescribed **nonzero** \(T\) in (3), the actual
\(w\) is a signed divisor, and the actual \(d\) is
\((T/w+w)/2\). Then (2) counts the whole block by
divisors. Thus a true scalar code handles the moving
\(w\) without paying for every possible closure.

A canonical orientation always makes this code
nonzero when \(w\ne0\). If \(w\) has the opposite
sign to the common actual root sign, use the original
top vertex \(d\). Otherwise reflect one direction
to use one originally negative-in-score vertex
as top; the new closure is \(-w\) and now has sign
opposite to all actual roots. In both cases the
factor \(2d_{\rm new}-w_{\rm new}\) has the root
sign and is nonzero. Hence the canonical code is
always negative, with
\(|T|=|w|(2|d_{\rm new}|+|w|)\),
and lies on the genuine \(pq\)-pitch.
The two orientation alternatives cost only a fixed
factor and can be considered independently after
the actual pinned score, with its appropriate sign.

Any \(J\)-menu of these integer code values chosen
after the other two whole chords and their labels
therefore costs \(O(M^\eta Jn^4/(P Q))\) in the
actual folded fourth count. This is below \(B_4\)
if \(J P^4Q^3\ll n^{2+2\delta-\xi}\).
In particular the menu may be a genuine interval of
width \(O(J P Q)\) in the raw integer code, since the
code itself is a real \(pq\)-multiple.

Also, if one is instead supplied \(J\) pairs
\((w,r)\) of actual closures and actual \(q\)-rows
of a specified corner, that corner has at most
\(M^\eta n/(P Q)\) choices in its true \(pq\)-cell.
Using (1) or (2) gives
\(O(M^\eta Jn^5/(P^2Q^2))\) total, below the
benchmark if \(J P^3 Q^2\ll n^{1+2\delta-\xi}\).
This is a joint closure/row menu; specifying the
\(q\)-row alone does not give \(w\) for free.

## 2. The four discriminant residual codes

For any one of the four pivots
\[
          Y\in\{u(u+w),\,v(v+w),\,(u-v)^2,\,
                                   (u+v+w)^2\},
\qquad N=4D-w(w^2+3Y+4k),
\]
the constant in its binary norm is \(3wN\).
The exact \(N=0\) sectors are already paid by the
[full resonance cuts](true-rectangle-discriminant-pivots.md).
For a supplied integer \(N\ne0\), if \(N\ne4D\) then
\(w\mid4D-N\). Each such \(w\) fixes \(Y\) and
hence the corresponding side or diagonal up to
two choices; apply the nonresonant pivot.
If \(N=4D\), the equation \(w^2+3Y=-4k\) is still
divisor-thin. For \(Y=u(u+w)\), multiply by four
and use \(w^2+3(2u+w)^2=-16k\).
For a diagonal \(Y=t^2\) the form is
\(w^2+3t^2\). The zero definite target is impossible
when \(w\ne0\); the \(v\)-case is symmetric.
This proves the same aggregate bound for a \(J\)-menu
of actual residual values \(N\). Again \(pq\mid N\).

One may also supply \(J\) bounded polynomial-height
rational values of \(N/w\): after clearing the
denominator, \(w\) divides the corresponding
nonzero multiple of \(4D\), and then the same
nonresonant recovery applies.

The same exact budget holds for \(J\) supplied
polynomial-height rational forecasts \(N=F(w)\)
in any of the following cases:

* If \(F=A_0/B_0\) in reduced polynomial form
  and \(B_0\) is nonconstant, an actual integral
  \(N\) makes the integer denominator evaluation
  divide the numerator evaluation after clearing
  coefficients. Bézout forces that value to
  divide a fixed nonzero integer resultant.
  Each possible denominator value gives only
  \(O_{\deg}(1)\) closures; poles are excluded.
* If \(F\) is polynomial and \(F(0)\ne4D\), then
  \(w\) divides the nonzero fixed value
  \(4D-F(0)\) after coefficient clearing.
* If \(F\) is polynomial of degree at most two
  and \(F(0)=4D\), the relation becomes
  \(w^2+3Y+4k=(4D-F(w))/w\), affine in \(w\).
  Complete the square in \(w\) in the preceding
  positive-definite norm (after the same linear
  shear \(2u+w\) or \(2v+w\) for a side).
  A nonzero definite target has divisor-many
  solutions and its zero target at most one.

One can likewise use a supplied bounded-degree
integer equation \(F(w,N)=0\) if it has no vertical
factor at an actual integer \(w\) and
\(F(0,4D)\ne0\). The true congruence
\(N\equiv4D\bmod w\) gives
\(w\mid F(0,4D)\); then \(N\) is in a bounded
set per such \(w\). These forecasts do not
assert that any generic quartet lies on
one of the prescribed graphs or implicit curves.

All the exact count bounds here are for genuine
roots, with true \(p,q\) labels and exact pinned \(D\).
They are positive subtractable counts before real
masks as usual. If one uses their signed joint-minor
transfers, the raw filtered tuple polynomial must
still be bounded by the full \(W^4\) before imposing
scalar equality. No absolute minor-arc cutoff
follows from a thin exact scalar code.

## 3. Exact residues and the stronger centered side code

All code pitches here refer to genuine coordinates before
any division or real-frequency change. The pinned \(D\)
is a multiple of \(pq\), because the two \(p\)-matches and
the two \(q\)-matches each cancel its signed score modulo
their prime. In the orientation of (3), write \(W_0=w/(pq)\).
Then
\[
   T\equiv0\pmod{pq},\qquad
   T/(pq)\equiv2d W_0\pmod p,\pmod q,\qquad |T|\ll M^2.
\]
The residue at the full pitch \(pq\) is unconditional;
the next residues need not be fixed. At \(p\), \(d\)
is in its genuine known \(p\)-row, but \(W_0\) is still
unfixed; at \(q\) even the corner residue can move.
Reflection of a direction simply uses the corresponding
actual corner and signs in this formula. Likewise
\[
  N/(pq)\equiv4D/(pq)-W_0(3Y+4k)\pmod p,\pmod q ,
\]
where the pivot \(Y\) is genuinely unfixed in general.
On the appropriate native side the \(Y\) term vanishes
modulo its prime, but \(kW_0\) need not vanish.

For each **side** pivot, use the centered code
\(\widehat N=N+4kw\), or equivalently its difference
from the pinned number \(4D\). These are actual native
length cube differences:
\[
 \begin{split}
     4D-\widehat N_v&=(v+w)^3-v^3,\\
     4D-\widehat N_u&=(u+w)^3-u^3.
 \end{split}
\]
In particular
\[
      \widehat N_v\equiv4D\pmod{p q^3},\qquad
      \widehat N_u\equiv4D\pmod{p^3 q}
\]
for **every** integral \(k\).
For example \(q\mid v,v+w\) gives \(q^3\), while
\(p\mid w\) gives the independent \(p\) factor.
If the true two \(p\)-rows coincide, then also
\(p\mid v,v+w\) and the first pitch is \(p^3q^3\).
These are exact residues fixed by the pins, not
a presumed congruence for unrelated candidate roots.
The unfixed part \(4D-\widehat N\) has magnitude
\(O(M^3)\), even if \(k\) is larger.

A prescribed centered value fixes that nonzero length
cube difference (it is nonzero when \(w\ne0\)).
Factor first by the actual \(w\), then solve the
quadratic in \(v\), or in \(u\). The actual \(N\)
now follows by subtracting \(4kw\), and its \(N=0\)
subcount was already paid. Thus the same \(J\)-menu
bound permits a raw width \(O(J p q^3)\) on the
centered native-\(q\) code, rather than \(O(Jpq)\).
For instance \(J\ll n^{2+2\delta-\xi}/(P^4Q^3)\)
corresponds to width \(O(n^{2+2\delta-\xi}/P^3)\).
No such concentration is implied by the exact scores.

In the strict depth-one native sector, for inert
\(q\equiv2\bmod3\), the quadratic
\(v^2+v(v+w)+(v+w)^2\) has exact \(q\)-valuation two:
after dividing by \(q^2\) it is a nonzero binary
form modulo \(q\), since \(-3\) is a nonsquare and
the two input lengths are \(q\)-units after division.
Thus
\(v_q(4D-\widehat N_v)=v_q(w)+2\) in this case.
This exact valuation is not a fixed new residue;
for \(V=v/q\),
\[
 (4D-\widehat N_v)/(p q^3)
    =W_0[(pW_0)^2+3V(V+pW_0)]\equiv3W_0V^2\bmod p .
\]
Here \(V\bmod p\) follows from the prescribed \(p\)-rows,
but \(W_0\bmod p\) is still an actual closure digit.
The \(q\)-residue generally depends on both true pivots.

## 4. Cubic forecasts at the exceptional intercept

For a cubic \(F(w)=4D+a_3 w^3+a_2 w^2+a_1 w\)
the exceptional-intercept equations are
\[
 \begin{array}{ll}
   3t^2+(1+a_3)w^2+a_2w+a_1+4k=0 &\text{(diagonal)},\\
   3t^2+(1+4a_3)w^2+4a_2w+4a_1+16k=0
                  &\text{(side with \(t=2u+w\) or \(2v+w\)).}
 \end{array}
\]
After clearing bounded-height coefficients, if the \(w^2\)
coefficient and the centered norm target are nonzero,
completing the square gives the uniform nonzero
binary norm, including an indefinite or split form.
For a zero centered target in a definite form the
variables are forced. For a split zero-target side
cone with \(t\) proportional to \(w\) and no intercept,
both actual side lengths are proportional to \(w\);
then \(w\) divides a fixed nonzero multiple of \(D\)
after clearing those rational slopes, which again
recovers divisor-many closures. These statements
do not remove split affine lines with nonzero intercepts.

There is also a uniform part of the linear-\(w\)
parabola sector. Normalize its true equation to
\(A t^2+B w+C=0\) with primitive integer coefficients
and \(A B\ne0\). If it has any actual integral
solution, \((A,B)=1\), since their gcd divides \(C\).
Suppose \(q\nmid A\) and \(q\nmid t\).
The latter is automatic on distinct regular native
\(q\)-rows for a genuine diagonal or for \(t=2u+w\);
it is not automatic for \(t=2v+w\).
The actual \(q\mid w\) gives \(t^2\) in one class
modulo \(|B|q\).
At primes other than \(q\) square roots require
divisor-many classes of at least half the modulus
exponent. At \(q\) they have the **full** pitch, since
they are units and \(q>3\).
The resulting pitch is at least \(q\sqrt{|B|}\).
Meanwhile \(|w|\ll M\) places \(t\) in at most two
real intervals of total width \(O(\sqrt{M|B/A|})\).
Thus its whole actual closure/pivot list has size
\[
              O\bigl(M^\eta(1+\sqrt M/(Q\sqrt{|A|}))\bigr).
\]
There is no lower bound on the rational curvature
assumed here. The nonzero-\(N\) norm lift then gives
total \(O(M^\eta n^5/(P Q^2))\) over the actual
pinned row/label sums, power-small if
\(4a+2\beta<2\delta\) with margin.
The cases \(q\mid A\) or a native \(q\)-divisible
pivot are not covered in general. A vanishing
linear coefficient of \(w\) also need not fix
the closure. This is not a theorem for every
cubic forecast.

The [exact integer regression](../experiments/true_rectangle_scalar_code_checks.py)
reconstructs actual signed-corner holdouts from the canonical
nonzero code on both common-sign pieces, and verifies the
centered \(pq^3,p^3q\) residues and the cubic-forecast forms
for several integral lower coefficients \(k\).
