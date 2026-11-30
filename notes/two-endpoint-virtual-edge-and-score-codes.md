# Three two-endpoint codes: primitive edge values and the rational virtual score

**Unconditional integer fibres, weighted cuts and a structural gap.** At
fixed polynomial-height integers \(k,d\), \(d\ne0\), let \(a,b\) be
nonzero integer horizontal defects of polynomial height. Use the
[true virtual score and contacts](shared-virtual-chord-moduli.md).
The key is to save **both** endpoint choices after a numerical datum
is supplied, not to bound one variable after the other has been spent.
All divisor bounds below are uniform \(M^{o(1)}\) for fixed height and
degree exponents, including when \(d,k\) vary.

## 1. Both primitive edge polynomials are almost injective

Write \(V=ab,\ S=a+b,\ Q=a^2+ab+b^2,\ U=ab(a+b)\). The two edge tags are
\[
 D=V^2(S^2-3V+3k)-dVS+d^2,\qquad
 L=Q(U+d)+3kU,\qquad L+3kd=(Q+3k)(U+d).
\]
For each prescribed integer \(\ell\) there are at most \(M^{o(1)}\)
ordered pairs \((a,b)\) with \(D=\ell\), and the same with \(L=\ell\).
One realized pair bounds the target height; a nonrealized target costs zero.

* For \(D\ne d^2\) one has \(ab\mid D-d^2\). Both the product and its
  factorization into two signed integers have divisor-size menus. In the
  exception \(D=d^2\) write \(a=gu,b=gv\) with \(g>0,\ (u,v)=1\).
  Then
  \[
  guv\{g^2(u^2-uv+v^2)+3k\}=d(u+v).
  \]
  As \(\gcd(uv,u+v)=1\), one has \(uv\mid d\). After these two primitive
  factors are fixed, the equation in \(g\) is genuinely cubic since
  \(uv\ne0\) and \(u^2-uv+v^2>0\).
* For \(L\ne-3kd\), factor \(\ell+3kd\) to fix \(Q,U\).
  Its three signed lengths \(a,b,-a-b\) are the roots of
  \(X^3-QX+U\), so there are at most six orderings. In the exception,
  \(U=-d\ne0\) bounds \((a,b)\) divisorially, or \(Q=-3k\).
  A positive fixed \(Q\) has at most \(6\tau(Q)\) representations by
  \(a^2+ab+b^2\) by factorization in the Eisenstein integers; when
  \(Q\le0\) there is no allowed pair.

The second encoding also identifies its local third length explicitly:
\(L(a,-a-b)=L(a,b)\), by the unary invariants \(Q,U\) of the signed
triple. At a regular \(L(a,b)=0\) contact modulo a prime, the third
cell in its perfect matching has horizontal length \(-a-b\) and the
same \(J\). At a regular \(D(a,b)=0\) contact instead the third length
in its common row or column is \(d/(ab)\). Do not identify the two
values or the two edge primes. The [Galois description](galois-classification-of-true-virtual-contacts.md)
specifies exactly what each configuration forces.

## 2. Every nonidentity affine relation of scores is a two-endpoint code

Put \(J(h)=P(h)/(27h^3)\). The numerator has leading term \(h^9\) and
\(P(0)=-d^3\ne0\). For nonzero polynomial-height integers \(A,B\), and
integer \(C\) of polynomial height, there are \(M^{o(1)}\) pairs
\(a\ne b\) with
\[
                          A J(a)+B J(b)=C .                    \tag{1}
\]
With \(a=gx,b=gy,\ (x,y)=1,\ g>0\), clear denominators and divide
by \(g^3\):
\(A y^3P(gx)+B x^3P(gy)=27C g^3x^3y^3\). Reducing modulo \(x,y\)
gives \(x\mid A d^3,\ y\mid B d^3\), hence divisor-size primitive
menus. For fixed \(x,y\) the equation is Laurent polynomial in \(g\).
An identity must cancel both the \(g^6\) and \(g^{-3}\) terms, giving
\((x/y)^9=1\). Its only rational solution is \(x=y\). Away from
\(a=b\) there are at most nine roots. Rational coefficients of
polynomial height are covered by clearing them. If the choice of line
is entirely height-unrestricted but at least two *different score
points* realize it, those points themselves give polynomial-height
line coefficients; a single prescribed point has boundedly many
preimages by \(\deg J=9\).

On the diagonal \(a=b\) a tautology is possible only if \(A+B=C=0\);
otherwise the diagonal adds boundedly many pairs. In particular every
nonidentity rational affine comparison \(J(a)=uJ(b)+v\), \(u\ne0\),
is two-endpoint thin including the diagonal. The tautological affine map
also has only divisor-many *off-diagonal* collisions. Consequently for
an integer set \(B_0\) of nonzero defects, the additive energy of
\(J(B_0)\) and multiplicative energy of its nonzero elements are both
\(O(M^{o(1)}|B_0|^2)\): count by differences or nonzero ratios, isolating
difference zero/ratio one. This multiplicative **energy** conclusion
does not by itself say each product \(J(a)J(b)=c\) is two-endpoint thin.

A second check for nonzero score differences is available directly
from \(27(ab)^3[J(a)-J(b)]=(a-b)DL\). If the difference is a
supplied rational \(t\ne0\), then \(D\mid27d^6\operatorname{num}(t)\)
whenever \(D\ne0\), because \(D\equiv d^2\bmod ab\) implies
\(\gcd(D,(ab)^3)\mid d^6\). Apply §1. For \(t=0\) off the diagonal,
one of \(D,L\) is zero, also covered by §1.

## 3. Separated nonlinear score comparisons, including unequal degrees

The same conclusion off the ordinary diagonal holds for **any** prescribed
nonconstant polynomials \(T_1,T_2\in\mathbb Q[X]\) of bounded degrees
\(r,s\) and polynomial coefficient heights:
\[
                         T_1(J(a))=T_2(J(b)).                  \tag{2}
\]
Write the composites \(A_1(h)/(C h^{3r}),A_2(h)/(C h^{3s})\) with
a common nonzero fixed integer coefficient clearer \(C\). Each
\(A_i(0)\ne0\) has polynomial height because it is a nonzero multiple
of the leading coefficient of \(T_i\) times a power of \(-d^3\).
Put \(g=\gcd(|a|^{3r},|b|^{3s})\), and write
\(x=a^{3r}/g,\ y=b^{3s}/g\). Then \(\gcd(x,y)=1\) and
\(A_1(a)y=A_2(b)x\). Since \(x\mid a^{3r}\) and \(x\mid A_1(a)\),
\[
 |x|\mid |A_1(0)|^{3r},\qquad |y|\mid |A_2(0)|^{3s}.
\]
For example \(A_1(0)^{3r}\equiv (A_1(0)-A_1(a))^{3r}
\bmod A_1(a)\), and the latter is divisible by \(a^{3r}\).
This includes \(A_1(a)=0\) by the elementary divisibility itself.
There are \(M^{o(1)}\) primitive pairs \(x,y\).

For such a pair and any fixed signs of \(a,b\), take one realized
representative \(a_0,b_0\); an empty sector costs zero. Every other
pair has \(a=a_0 z^{s/e},\ b=b_0 z^{r/e}\) with \(z>0\) rational,
\(e=\gcd(r,s)\): after taking valuations of the two positive ratios,
comparing \(r\)-th and \(s\)-th powers gives exactly these integer
valuation divisibilities. Now (2) is a bounded-degree Laurent equation
in \(z\). We show the only possible identically zero component is the
ordinary diagonal. The needed top terms are visible from
\[
 27J(h)=h^6+6kh^4-3dh^3+9k^2h^2-3kdh+
 (4k^3+3d^2)-3kd^2 h^{-2}-d^3 h^{-3}.
\]
When \(k\ne0\), the gap between the top two exponents of \(T_i(J(h))\)
is exactly two; when \(k=0\) it is exactly three. The terms are
nonzero, and lower powers of \(J\) start at a gap of at least six.
If the two Laurent polynomials in \(z\) coincide, their two top gaps
therefore imply \(s/e=r/e\), i.e. \(r=s=e\). Comparing their leading
and trailing coefficients then yields \((a_0/b_0)^{9r}=1\), so
\(a_0/b_0=\pm1\). The term of degree \(6r-3\) and the leading
term of degree \(6r\) both have nonzero coefficients: the former
comes solely from the top power of \(T_i\) and the \(-3dh^3\) term
of \(27J\). The two coefficients cannot both agree under \(a_0=-b_0\),
since their ratio changes sign. Thus \(a_0=b_0\). This proves (2).
For a nonidentical polynomial comparison the ordinary diagonal also
adds at most \(9\max(r,s)\) values. This statement concerns separated
polynomials, not arbitrary rational Möbius or mixed bivariate patterns.

## 4. Weighted normalization and the missing exact input

Write \(w_F(h)\) for the genuine block-counting weight at horizontal
\(h\) in fibre \(F=(p,d)\) or \(F=(p,q,s,d)\). A menu of at most \(B\)
exact edge levels from §1 or exact separated predictions from §2--3 may
be *chosen separately after knowing \(F\)*, but cannot be fitted after
seeing either of the two horizontal endpoints. For each one, off
\(a=b\), its pair-weight in this fibre is at most
\[
    M^{o(1)}\max_h w_F(h)^2 \le M^{o(1)}\sum_h w_F(h)^2 .
\]
The diagonal itself is paid **once** by the last sum, when required.
Summed over fibres, the [joint ordinary/cubic diagonal](both-open-whole-defect-squareclass.md)
gives \(O(M^{o(1)}(1+B)n^5)\) at the \(p,d\)-only scale; at fully
locked labels the [common-cell diagonal](fully-locked-horizontal-polynomial-predictors.md)
gives \(O(M^{o(1)}(1+B)n^4)\). Cross attributes consisting of distinct
independently sampled endpoints with horizontal point caps \(K_1^{-1}\)
and \(K_2^{-1}\) accordingly pay \(M^{o(1)}B/(K_1K_2)\) off diagonal.
This remains true after fixing any other *independent* vertices. For
integer \(D,L\), a supplied interval of length \(V\) is a menu of at
most \(1+V\) levels, giving the same statement for approximate integer
tags at that scale. For \(J\), do not replace a short real interval of
rational values by an equally short menu without a denominator bound.

An edge-private divisor tells us a large factor of \(D\) or \(L\);
it does **not** tell us the actual integer quotient or its exact tag.
Its numerator/denominator bits can depend on both endpoints. Nor does
a local equality of \(J\)-values lift to a short list of exact rational
differences by itself. The two-endpoint saving applies once a genuinely
short external menu is available; no such menu is proved for the whole
unrestricted mean.

## 5. Optional single-Newton-edge extension, with torus exceptions stated

Let a supplied nonzero bounded-degree \(\Phi(Z,W)\) with polynomial-height
rational coefficients contain the two nonzero endpoint monomials \(A Z^r\)
and \(B W^s\), where \(r,s>0\), with every support index satisfying
\(i/r+j/s\le1\). Then all solutions of
\(\Phi(J(a),J(b))=0\), apart from **boundedly many whole torus curves**
\(a^{r/e}/b^{s/e}=\rho\), \(e=\gcd(r,s)\), are two-endpoint thin
in total: \(M^{o(1)}\). An exceptional torus curve really may occur
and its whole set of points is not asserted to be thin.

Clear the fixed coefficients. At a prime \(\pi\nmid3dAB\) not in
their denominators, an integer \(h\) divisible by \(\pi\) has
\(v_\pi(J(h))=-3v_\pi(h)\), whereas a unit \(h\) has
\(v_\pi(J(h))\ge0\) (allow \(+\infty\)). If either \(a\) or \(b\)
is divisible by \(\pi\) and \(r v_\pi(a)\ne s v_\pi(b)\), the top
endpoint of larger weighted pole is the **unique** minimal-valuation
monomial. This follows by the support inequality, including when the
other argument is a unit. This cannot sum to zero. Hence the reduced
numerator and denominator of \(a^r/b^s\) have all their primes in a
fixed support dividing a nonzero polynomial-height integer. Realized
numerators and denominators also have polynomial height. The bounded
Rankin argument in the [anchor note](anchored-invariant-mark-river.md)
with an unrestricted geometric series at each allowed prime leaves
\(M^{o(1)}\) possibilities for each (not just squarefree ones).

For each reduced ratio and each pair of signs use the same positive
rational parametrization as in §3. Unless the composition vanishes
identically there are boundedly many parameters. If it does vanish
identically, the irreducible torus curve \(X^{r/e}-\rho Y^{s/e}=0\)
is a component of the **one fixed nonzero polynomial** obtained by
clearing denominators in \(\Phi(J(X),J(Y))\); it is nonzero because
\(J(X),J(Y)\) are algebraically independent. Primitivity of
\((r/e,s/e)\) makes the binomial geometrically irreducible on the torus
(use an integral unimodular change of torus coordinates). Distinct
exceptional ratios are distinct components, at most the fixed degree
of this polynomial. This proves the claim.

Each single torus curve has bounded row and column degrees and therefore
costs \(O_{r,s}(\sum_h w_F(h)^2)\) in the weighted normalization. This
last kind of bound follows directly for arbitrary bounded-degree
relations of bounded row/column degrees; it is not the new point.
The actual two-coordinate saving off the explicit component list is
stronger. Multiple distinct exterior Newton slopes, or a new leading
coefficient polynomial whose modular zeros depend on the other
unknown endpoint, are not covered by this argument.
