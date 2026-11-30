# Exact residue rules for an automatic q-axis parabola

This concerns one previously unclosed local branch of the
[true marked parabola estimate](closed-crt-parabolic-infinity-cut.md).
It gives an additional automatic-axis height saving in the
constant-carry case, and an exact necessary normal form with
moving carry. It is not a generic scalar mean theorem.

## 1. Retain squared-distinct actual rows and columns

For the same common actual input \(A\) of positive roots,
one may impose injectivity of \(x^2\bmod pq\), not just
of \(x\bmod pq\). Delete from a pair \((p,q)\) any actual
root whose \(x^2\) cell contains another root \(y\ne x\).
The nonzero integer \(x^2-y^2\) has polynomial height,
so for each fixed \((x,y)\) there are \(O(1)\) eligible
\((p,q)\)-labels in fixed polynomial bands. Thus any
fixed root belongs to \(O(n)\) such omitted sets,
and the sum of their **exact** eighth norms to the
eighth power is \(O(nT)\) by counting one actual root
slot. When \(pq\asymp n^{a+b}\), \(a+b>1\), almost
every pair has arbitrarily small omitted eighth norm
relative to \(T\). This can be intersected with the
earlier omissions by \(L^8\) Minkowski, preserving the
positive extraction. For \(x,y\) in one actual
\(p\)-row with different \(q\)-columns this implies
\(x^2\not\equiv y^2\bmod q\). The corresponding
statement with axes reversed is also true.

## 2. Forced shape one digit beyond true automatic congruences

Work with a single true integer-valued quadratic progression
from a rational parabolic conic in the pure-cube level.
Use an odd prime \(q>3\) and the ordinary crossed
\(q\)-matching. Suppose its two marked actual gaps vanish
identically modulo \(q\) as polynomials in parameter \(t\),
and the primitive infinity direction is transverse to
at least one marked gap modulo \(q\). As in the
[height cut](closed-crt-parabolic-infinity-cut.md#3-exact-savings-from-transverse-axes-or-nonzero-leading-defect),
the common actual quadratic scale \(\lambda\), with
\(2\lambda\in\mathbb Z\), is divisible by \(q\) at odd
primes. Assume for now \(q^2\nmid 2\lambda\).
Also assume the whole leading ordinary signed defect
vanishes, so the whole actual defect has degree at most
one. This includes the exact-pairing one-axis degeneracy.

Divide each of the two gap polynomials by \(q\) and reduce
modulo \(q\); call the resulting quadratics \(h_1,h_2\).
Their leading coefficients are opposite and nonzero:
they come from the transverse leading differences, whose
sum vanishes. Let \(B,A\) be the reduced bases, respectively
of the first and second crossed chords. They are affine
polynomials since the actual quadratic scale is divisible
by \(q\). The **exact** cubic score identity, after
division by \(q\) and reduction, gives
\[
                   h_1 B^2+h_2 A^2=c, \qquad
                   c=(d/q)/3\in\mathbb F_q .             \tag{1}
\]
Integer-valued quadratics have no coefficient denominators
except 2 on this progression, so all reductions are valid.

Comparing the fourth coefficients gives \(A'^2=B'^2\).
If both slopes vanish, the second coefficient gives
\(A^2=B^2\); this contradicts the squared distinction of
the two coarse columns in a retained actual square.
Otherwise after a nonzero affine change of parameter and
changing the sign of one of the reduced bases if necessary,
we can put \(A=t,\ B=t+\gamma\) with \(\gamma\ne0\).
The zero difference \(\gamma=0\) would again violate the
squared distinction for every actual parameter. Since (1)
is an identity of polynomials over \(\mathbb F_q\), reduce
it modulo \(t^2\), then modulo \((t+\gamma)^2\), and
compare the highest remaining term. All solutions are
\[
 \begin{split}
 h_1&=\nu t^2+c/\gamma^2-2ct/\gamma^3,\\
 h_2&=-\nu(t+\gamma)^2+c/\gamma^2+2c(t+\gamma)/\gamma^3 ,
 \end{split}
 \qquad \nu\ne0 .                                        \tag{2}
\]
Here the lower coefficients are uniquely determined:
multiply by the inverse of the other squared factor in
the corresponding quotient ring. In particular the
normalized whole ordinary defect is
\[
                    h_1+h_2=-2\nu\gamma t-\nu\gamma^2
                                   +4c/\gamma^2 .
\]
It is nonconstant. Thus a truly constant whole ordinary
defect forces \(q^2\mid2\lambda\) in this automatic
transverse \(q\)-case. Then the available integer
parameter interval has length
\(O(1+\sqrt M/q)\), the missing balanced two-axis
height saving even if \(p\) itself gives no constraint.
This is compatible with the stronger
[global constant-defect parabolic cut](constant-ordinary-defect-parabolic-square-mean.md).

If instead the ordinary defect really moves and \(q^2\mid d\),
then (2) gives \(h_1=\nu A^2,\ h_2=-\nu B^2\):
each normalized gap is proportional to the **opposite**
base square at the same actual parameter. For actual unit
roots both gaps have exact \(q\)-valuation one despite
the higher valuation of their combined score. This
explains why simply increasing the score divisibility
does not force a stronger true gap divisibility.
It gives no generic upper at moving carry, nor a claim
that any of these parameter polynomials are forced on
arbitrary closed squares.
