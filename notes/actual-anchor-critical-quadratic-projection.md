# The true own chord gives a critical quadratic projection for deep petals

**An exact modular gain and a conditional true fibre cut.**
The [actual deep own-chord flowers](depth-two-hexagon-fixed-own-chord-flowers.md)
raise a common fixed four-root level for many independently marked
prime squares. At the true shared anchor \((x,y)\) one can choose
a quadratic projection before seeing any companion equality,
whose modulus is stronger when the third crossed chord is deeper.
This is not a short-list proof.

Use normalized \(f(T)=T^3+kT\). Orient a real six-root score zero as
\[
 f(x)-f(a)+f(b)-f(y)+f(c)-f(e)=0,
\]
with actual \(x,y\) the known shared own \(p\)-chord, and \(q\)-contacts
\((x,a),(y,b),(c,e)\). Define its ordinary and square totals
\[
 H_6=x-a+b-y+c-e,\quad
 Q_6=x^2-a^2+b^2-y^2+c^2-e^2.
\]
From only \(x,y,k\) put
\[
 A_0=2(k-3xy),\quad B_0=3(x+y),\quad
 g(T)=A_0T+B_0T^2,\quad F(T)=2 f(T)-g(T).
\]
These are fixed even when its exact \(q\) varies across petals.
In the common positive piece \(B_0\ne0\).
The derivative of \(F\) is \(6(T-x)(T-y)\), and the exact
integer identities are
\[
 \begin{split}
 F(x+u)-F(x)&=u^2(3(x-y)+2u),\\
 F(y+v)-F(y)&=v^2(3(y-x)+2v).
 \end{split}
\]
Thus if the first two contacts have depths at least \(r_1,r_2\)
and the third depth at least \(r_3\),
\[
 q^{\,\min(2r_1,2r_2,r_3)}
              \mid A_0 H_6+B_0 Q_6.
\]
Indeed the first two \(F\)-differences have doubled ordinary
valuation, the third has its original valuation at least,
and the signed \(2f\)-sum is exactly zero. More precisely
the third also gains \(s\) whenever \(q^s\) divides
\(6(e-x)(e-y)\) and \(s\le r_3\), by integer Taylor expansion.
No congruence with a fictitious virtual endpoint enters.
This includes \(q^2\) when the first two edges have depth one
and the third at least two, or \(q^3\) when the first two
have depth two and the third at least three. If the third
is not deeper this need not improve the original common depth.
In the derivative-separated branch the actual third root
does not agree modulo \(q\) with either anchor, so that
last extra gain is not automatic.

For the remaining true four roots put
\(H_4=H_6-(x-y)\), \(Q_4=Q_6-(x^2-y^2)\) and
\(d_0=f(y)-f(x)\). At each fixed \((p,x,y,q)\) the projection
\(G_4=A_0H_4+B_0Q_4\) is in the **one known** integer residue
class
\[
             G_4\equiv g(y)-g(x)
               \pmod {q^{\,\min(2r_1,2r_2,r_3)}}.
\]
The true \(p\)-matching also gives \(p\mid H_6,Q_6\),
so the actual residue class is known modulo \(p q^{\min(2r_1,2r_2,r_3)}\)
when the two genuine primes are distinct.
If its actual signed projection is known exactly, choose
one actual \(q\)-mate of the anchor \(x\) from its true light
row (at most \(M^\eta n/Q\) choices), and use the
[signed square+cubic triple cap after translation](ordinary-square-curve-cuts-at-fixed-cubic-level.md#1-signed-triple-factorization-at-exact-labels)
on the remaining three real unknowns.
Thus an independently supplied menu of \(J\) actual projection
values per true prime has cost \(M^\eta nJ\) **per known
anchor** after summing \(q\) in its band. An interval of width
\(O(J P Q^\gamma)\), \(\gamma=\min(2r_1,2r_2,r_3)\) fixed, works
as a menu by the known progression. In a growing-prime flower
beyond \(n^{1+\varepsilon}\), this removes any such \(J\le
n^{\varepsilon-\xi}\) family with fixed slack. The interval may
depend on the known anchor and prime, not on the unknown
companion four-root tuple. Neither the natural polynomial
height of \(G_4\) nor exact scalar cancellation ensures the
required window width. In particular the formula does not
solve the general depth-one integral or the entire residual.
