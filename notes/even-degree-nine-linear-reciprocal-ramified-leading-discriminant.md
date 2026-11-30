# The ramified negative weighted scale forces a repeated leading cubic

At a true score prime \(p>3\) with \(v_p(L)\not\equiv0\bmod3\),
suppose the minimum \(\theta\) of the
[weighted reduction](even-degree-nine-linear-reciprocal-ramified-weighted-reduction.md)
is negative. By the
[fractional exclusion](even-degree-nine-linear-reciprocal-ramified-fractional-scales.md)
it is an integer. Work in the resulting integral rescaled
coordinate, dropping primes on the variables, and set
\[
 B=x^3+l x^2+a x+b,\qquad \rho=v_p(d)>0.
\]
Here \(h,k,K\) also have positive valuation. Then \(\bar B\)
has a repeated root over the residue algebraic closure.
More precisely:

* If \(b\) is a unit, then \(v_p(h),v_p(k),v_p(K)>2\rho\),
  \(\bar B\mid\bar Q^2\), and \(\bar\gamma=0\).
* If \(b\) is not a unit but \(a\) is a unit, the only residual
  leading pattern is \(\bar B=x(x-z)^2\),
  \(\bar Q=x(x-z)\) with \(z\ne0\). Again \(h,k,K\)
  have depth \(>2\rho\) and \(\bar\gamma=0\).
* If neither is a unit, repetition is automatic because
  \(\bar B=x^2(x+\bar l)\). No depth improvement is asserted
  in that case.

This concerns leading weighted reductions, not the original
chart over characteristic zero.

## 1. \(b\) is a unit

Compare the true polynomial \(P\) to \(B^3\), its exact value
at \(h=k=K=0\), and write
\(P=J^3-3d^2Q^2J+2d^3Q^3\) as before.
If \(t=\min(v_p(h),v_p(k),v_p(K))\), the same Taylor
comparison gives \(v_p(J-B)\ge\min(t,2\rho)\)
coefficientwise. The term of order \(t\) of \(P-B^3\)
is linear in \(h,k,K\), with other coefficients kept integral.

To compute this term modulo \(\bar B\), differentiate
the identity \(RP=Z^3+KR^3-\operatorname{rem}(T^3,R)\)
at \(h=k=K=0\), then reduce after multiplying by \(x^3\).
At the base \(R=x^3,\ Z=xB\); thus the \(Z^3\) and
\(dR\cdot P\) derivatives vanish modulo \(B\).
The resulting linear class has numerator
\[
 Kx^9-3ab(ah+bk)x^2-3b^2(ah+bk)x-b^3h .
\]
These coefficient identities are exact modulo \(B^2\) as
well, as verified in the
[checker](../experiments/even_degree_nine_linear_reciprocal_integer_leading.py).

The true field relation gives
\(b^2k=-abh-a^2k^2\). Since \(b\) is a unit and
\(v_p(k)>0\), this implies \(v_p(k)\ge v_p(h)\).
Also \(ah+bk=-a^2k^2/b\) is always deeper than grade \(t\).
The valuation difference \(v_p(h)-v_p(K)\) is exactly
the valuation of the *original* \(h\), because both scale
in weight three and the original \(K=1/4\) is a unit.
It is nonzero at a ramified score prime. Thus
\(t=\min(v_p(h),v_p(K))\), and exactly one of \(Kx^9\)
or \(-b^3h\) survives at grade \(t\) modulo \(\bar B\).
Neither is zero in this quotient, since \(b\) and \(x\)
are units there. If \(t\le2\rho\), the affine expression
has zero class at grade \(t\) modulo \(\bar B\); even
\(-3d^2Q^2J\) at grade \(2\rho\) has a factor \(\bar B\).
This is a contradiction. Hence \(t>2\rho\).

At grade \(2\rho\) compare modulo \(\bar B^2\).
The source difference vanishes, while the affine term is
\(-3\bar Q^2\bar B\). Therefore \(\bar B\mid\bar Q^2\).
It follows that \(\bar B\) is not squarefree, since \(Q\)
has degree two. Also \(\bar Q\) shares a root with \(\bar B\),
so \(\bar\gamma=0\) by the affine form
\(\bar B=(x-\bar p_0)\bar Q+\bar\gamma\).
For double plus simple roots \(z,w\) of \(B\), the residue
\(Q\) is exactly \((x-z)(x-w)\); for a triple root \(z\)
it is \((x-z)^2\).

There is a further consequence for a double plus simple
reduction: the simple root of \(V\) lifts to a unit root
\(v\in\mathbb Q_p\), with \(R(v)\) also a unit. At \(V(v)=0\)
the exact score equation reads
\(Z(v)^3=C-KR(v)^3\).
Here \(C=a^3h^2-8a^3k^3-3a^2bhk+b^3h\)
has valuation \(v_p(h)\) from its uniquely lowest last term,
as \(b\) is a unit and \(v_p(k)\ge v_p(h)>0\).
The valuations of \(C\) and \(K\) are distinct; that of
\(C\) is nonzero modulo three. Thus \(v_p(h)<v_p(K)\)
would make the exact cube on the left have nonintegral
cube-root valuation. Therefore in a double plus simple
reduction one necessarily has \(v_p(K)<v_p(h)\).

## 2. \(a\) is a unit and \(b\) is not

Put \(U=x^2+\bar l x+\bar a\), so \(\bar B=xU\).
At the first possible grade the \(h,k,K\) derivative classes
modulo \((xU)^2\), respectively, are
\[
 (\bar a-2\bar l x)U^2,\qquad -3\bar a xU^2,\qquad
      -x^2(\bar a+\bar l x)(\bar a+\bar l x+2x^2).
\]
Their first nonzero degrees are respectively zero, one and
two. Thus independence forces all three depths to be at
least \(2\rho\), just as in the fractional argument.

Compare at grade \(2\rho\) modulo \(\bar B\).
Evaluating at zero kills the \(k,K\) classes, and the \(h\)
class has nonzero constant term, so \(h/d^2\) vanishes.
The \(K\) class is \(x^6\) modulo \(\bar B\), nonzero at
either nonzero root of \(U\); so \(K/d^2\) vanishes as well.
Modulo \(\bar B^2\), the remaining equality, after cancelling
\(xU\), is
\[
 \bar Q^2\equiv \bar a\,\overline{k/d^2}\,U\pmod{xU}.
\]
Every root of \(U\) must belong to \(\bar Q\); hence
\(\bar\gamma=0\) and \(\bar Q\mid\bar B\).
If \(\bar Q=U\), then evaluating at zero gives
\(\overline{k/d^2}=1\). Now \(v_p(k)=2\rho\),
\(v_p(h),v_p(K)>2\rho\), and the small root of \(B\)
has valuation \(v_p(b)>0\).
The exact
[small-root contradiction](even-degree-nine-linear-reciprocal-ramified-fractional-scales.md#2-exact-root-comparison-excludes-denominator-two)
applies unchanged (it only requires \(a\) unit, \(l,Q\)
integral, and these depth inequalities). Thus \(\bar Q\ne U\).
The only other alternative is
\(U=(x-z)^2,\ \bar Q=x(x-z)\) with \(z\ne0\).
Then evaluating at zero gives \(\overline{k/d^2}=0\),
so all \(h,k,K\) have depth \(>2\rho\), as claimed.

## 3. A root obstruction at a residue where 2 is not a cube

In any of the cases at this integer scale, the exact constant \(C\)
has the same rational cubeclass as the true score \(L\):
before rescaling it is \(L/\sigma^3\), and coordinate rescaling
divides it by \(\pi^{12}\), again a cube.
Similarly \(K=1/(4\pi^3)\).
If \(v\in\mathbb Q_p\) is a root of either \(V\) or \(W\),
then \(Z(v)^3=C-KR(v)^3\); \(R(v)=0\) is impossible
because \(C\) is ramified. If \(R(v)\ne0\), the two terms
on the right have distinct valuations modulo three.
The \(C\) term cannot be lowest, since its valuation is
nonzero modulo three. Thus
\[
 (Z(v)/R(v))^3=-K\left(1-\frac{C}{K R(v)^3}\right),
 \qquad v_p\!\left(\frac{C}{K R(v)^3}\right)>0 .
\]
The parenthesized unit is a cube by Hensel, since \(p>3\).
So \(-K\) must be a cube in \(\mathbb Q_p\), equivalently
2 must be a cube in \(\mathbb F_p^\times\).
If 2 is not a cube modulo \(p\), neither \(V\) nor \(W\)
has a rational \(p\)-adic root. The repeated leading cubic
\(\bar B\) then cannot have double plus simple roots, since
its simple root in the residue field lifts to both \(V,W\).
Consequently it must be a triple root.

In particular the weighted discriminant of the integral
leading reference cubic is divisible by every negative-scale
ramified score prime. This restriction by itself does not
control the number of those primes or their exponents.
