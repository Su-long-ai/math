# A conic in any actual pair of true cofactors

Fix the same three actual roots \((P_1,Q_1,P_2)\) as in the
[secant-selector lemma](adaptive-exact-secants-and-absolute-sixth-cut.md)
and keep its generic irreducible monic \(G(V)\) and exceptional
budget \(O_\eta(M^\eta n^3)\). Write \(u=Q_1-P_1\),
\(v=Q_2-P_2\), \(w=Q_3-P_3\), and \(U_i=u,v,w\).
Let \(G_i=f(Q_i)-f(P_i)=U_iD_i\) be the nonzero exact scores,
where \(D_i=3P_i^2+3P_iU_i+U_i^2+k\) in normalized coordinates.
The genuinely paired cofactors are
\[
 K_i=\frac{U_i[3P_i+(1+r)U_i]}{D_i},\qquad
 \sum_i G_i=0=\sum_i G_iK_i.
\]
The common \(r\) is the actual third secant parameter, not a new
free label. Normalize the fixed original cubic once by its
integral affine depression; all heights remain polynomial.
The argument concerns real actual roots, including when the
adaptive conic itself was originally supplied with real coefficients.

**Claim.** After those same three real anchors, prescribe any one
pair \(i,j\) of distinct positions and any conic \(\Phi(K_i,K_j)=0\)
of total degree at most two. The quotient
\[
          |w|/\gcd(|w|,|f'(P_3)|)
\]
takes divisor-many possible values, and each fixed \(w\ne0\) has
boundedly many completions, apart from the globally budgeted
\(K_1=K_2=K_3\) sector. For an adaptive menu of \(J\) such conics,
the actual bound on the gcd-\(\le V_0\) sector is
\(O_\eta(M^\eta(1+J V_0)n^3)\). Whichever pair of coordinates
appears in the forecast, the last gap and the derivative in the
exception are always those of position 3; the two other anchored
roles are not silently changed.

## 1. Specialize at the genuine virtual diagonal

Write \(R=1+r\), \(\gamma=3P_1u/D_1\),
\(\xi=u^2/D_1\ne0\). Thus \(K_1=\gamma+\xi R\).
At primes \(\ell\mid w\) outside the fixed supports of
\(G_1\) and \(R_0=\operatorname{Res}(A_0,G)\), let \(e=v_\ell(w)>0\)
and \(a=v_\ell(f'(P_3))\). The
[secant-plane congruences](adaptive-secant-plane-conics-and-critical-gcd.md)
give \(R\equiv1+\theta(v)\pmod{\ell^e}\) with integral
\(\theta(v)=C_0(v)/A_0(v)\). When \(a<e\),
\(v_\ell(K_3)\ge e-a\). Also \(G_2=-G_1-G_3\) is an
\(\ell\)-unit, and exact cofactor balance gives
\[
 K_2-K_1=\frac{G_3}{G_2}(K_1-K_3),
 \qquad K_2\equiv K_1\pmod{\ell^{e-a}} .
\]
Hence the actual triple specializes to \((L,L,0)\) with
\(L=\gamma+\xi(1+\theta(v))\), at depth \(e-a\).
As an element of \(\mathbb Q[V]/(G)\), this \(L\) has degree three.
We use the appropriate restriction of \(\Phi\) to \((L,L)\),
\((L,0)\) or \((L,0)\), not a diagonal approximation using real heights.

In the \((K_1,K_2)\) case, if the restricted polynomial is
identically zero, factor \(Y-X\) from the supplied polynomial.
Its true zero locus has the separately proved
[absolute equality budget](equal-secants-cofactors-absolute-sixth-cut.md).
In the \((K_i,K_3)\) cases factor \(Y\) if necessary; its true
zero locus has the already proved absolute \(K=0\) selector budget.
Delete the relevant linear factor repeatedly, always paying
only the same exceptional set (at most three fixed position choices).
The remaining restricted polynomial is nonzero of degree \(\le2\),
so cannot vanish at the degree-three \(L\) in the cubic field.
Clear denominators and take the nonzero resultant with \(G\).
The Bézout identity shows that every \(\ell^{e-a}\) for \(a<e\)
outside the fixed coefficient support divides this resultant.
On the fixed support, polynomial-height integers have only
divisor-size many possibilities. As in the original secant-plane
argument, rational replacement of an arbitrary real conic uses
bounded minors of the true six evaluation monomials, after
clearing each occupied pair's denominators separately.

## 2. No hidden entire conic at a fixed last gap

At any fixed \(w\ne0\), the true curve in \((v,P_3)\) is the
geometrically irreducible curve
\[
            3w(2P_3+w)^2=-4G(v)-w^3-4kw.
\]
At its unique normalized place over \(v=\infty\), \(v\) has
pole order \(2\) and \(P_3\) has pole order \(3\).
Because \(P_2\ne0\), \(R\) has exact zero order \(2\);
\(K_3\) has exact zero order \(3\).
For \((K_1,K_3)\) the six monomials in
\((K_1-\gamma,K_3)\) have distinct orders \(0,2,3,4,5,6\).
For \((K_1,K_2)\) the same applies: exact conservation gives
\[
 K_2-K_3=\frac{G_1(K_1-K_3)}{G_1+G_3},
\]
which has order at least \(6\), so \(K_2\) has zero order \(3\).

It is not enough to use just these orders for \((K_2,K_3)\),
since the two coordinates then have equal leading term.
Set \(U=K_3\) and \(V_*=K_2-K_3\).
Discard \(P_1=0\) in the simultaneous exceptional-anchor budget:
choose the other two anchors then use the sharp fixed signed
triple-score bound, costing \(O(M^\eta n^3)\). Thus \(\gamma\ne0\)
and \(V_*\) has order \(6\). Its potentially resonant ratio is
\[
 \frac{V_*}{U^2}
 =\frac{G_1}{w^3}(\gamma+\xi R-U)
      \frac{D_3}{(3P_3+wR)^2}\,
               \left(1+\frac{G_1}{wD_3}\right)^{-1}.
\]
At infinity
\(D_3/(3P_3+wR)^2=1/3+O(t^3)\) for a uniformizer \(t\),
and the last parenthesis is \(1+O(t^6)\).
The ratio therefore has nonzero limit \(c=G_1\gamma/(3w^3)\)
and its difference from \(c\) has **exact** order \(2\),
from the nonzero \(\xi R/3\) term and no other term of that
order. In the conic monomial basis
\[
              1,\ U,\ U^2,\ V_*-cU^2,\ UV_*,\ V_*^2
\]
the six orders are \(0,3,6,8,9,12\), all distinct.
This change is in the linear span of six conic monomials,
not a substitution which increases their degree.
Thus in all three projections a nonzero conic cannot vanish
identically on the genuine fixed-\(w\) curve. Clearing its fixed
rational denominators and using Bézout gives an absolute
bounded number of actual completions.

A sharp \(M^\eta n^3\) estimate for the exceptional anchors and
removed true linear branches is independent of the conic menu.
For the other anchors, after multiplying the divisor menu by
at most \(V_0\) choices for the gcd, the claimed absolute budget
follows. With the true native in-block last position, use the
[original mixed pre-deletion](cross-contact-critical-gcd-and-conic-valuations.md)
to arrange such a cutoff before extracting six-root pairs.
No rule supplies a short conic menu in any projection and no
count of the general cross-block medium-gcd sector is asserted.

## 3. Pure cubes: remove the entire gcd when the last square survives

Assume the original polynomial is a pure cube, or its normalized
cubic is one after the fixed affine change. For either
\((K_1,K_3)\) or \((K_2,K_3)\), if \(\Phi\) has a nonzero
\(K_3^2\)-coefficient, the preceding cut holds with **no**
assumption on the actual gcd, on any modulus, or on a native
position. An affine line with a nonzero \(K_3\)-coefficient
also qualifies. This uses the genuine pure-cube norm and power
class, rather than an absolute bound for large common divisors.

Write \(i=1\) or \(2\). Outside the support of the fixed
integers for §1, further exclude \(6\), the leading coefficient
in \(K_3\) (a constant unit), and the nonzero numerator
resultant representing \(\theta^2-\theta+1\) at \(G=0\).
This last resultant is nonzero since \(\theta\) has degree
three. Remove any \(K_3\) factors of \(\Phi\), paying its exact
zero branch by the absolute selector. If the original quadratic
with a \(K_3^2\)-coefficient had such a factor, its other factor
is precisely an eligible affine line. In the remaining equation
\(\Phi(L,0)\ne0\) in the cubic field; add its Bezout resultant
also to the fixed support \(S\). The polynomial-height requirements
are as before. For an originally real forecast with genuinely
nonzero \(K_3^2\) coefficient, rational replacement can preserve
that property: take a polynomial-height rational kernel vector
on which that coordinate does not vanish. The same works with
the restricted space of affine lines. This follows from a
bounded-minor kernel basis and the nonzero real coordinate.

At any \(\ell\notin S\) with \(e=v_\ell(w)>0\), \(r\) is integral
and the other cofactor \(K_i\) is integral, for \(i=2\) by
\(G_2=-G_1-G_3\) being a unit and its true formula. If \(K_3\)
has a pole, its pure highest term in the forecast is uniquely
of least valuation; if it vanishes modulo \(\ell\), the true
specialization is \((L,0)\) as in §1 and the forecast is
nonzero modulo \(\ell\). For this specialization of \(K_2\),
use \(G_3/G_2\equiv0\) in the exact balance identity, irrespective
of the value of \(f'(P_3)\). Thus \(K_3\) is a unit.
If \(v_\ell(P_3)<e\), then \(D_3=3P_3^2+3P_3w+w^2\)
has valuation \(2v_\ell(P_3)\) and the numerator has
\(e+v_\ell(P_3)\), contrary to \(K_3\) being a unit.
So \(z=P_3/w\) is \(\ell\)-integral and
\[
                K_3=(3z+1+r)/(3z^2+3z+1).
\]
Both numerator and denominator cannot vanish modulo \(\ell\):
that would require \(r^2-r+1\equiv0\), and \(r\equiv\theta(v)\).
Consequently the denominator is a unit, yielding
\(v_\ell(G(v))=3e\) exactly.

There can be no other prime \(\ell\notin S\) dividing \(G(v)\)
with \(w\) a unit. To see this, put \(d=v_\ell(G(v))>0\);
\(D_3\) has valuation \(d\) and \(G_2\) and \(D_2\) are units
(the latter as \(G_2=vD_2\) with integral \(v,D_2\)).
If \(r\) has a pole of order \(h>0\), the true formula gives
a pole of order \(h+d\) at \(K_3\), whereas \(K_i\)'s order
is at most \(h\), including \(i=2\).
The \(K_3^2\) monomial (or \(K_3\) on a line) is then uniquely
of least valuation, impossible. If \(r\) is integral, \(K_i\)
is integral, and the same argument rules out a pole at \(K_3\).
The exact eliminant
\[
                  K_3G(v)=(1+r)A_0(v)+B_0(v)
\]
now implies \(r\equiv\theta(v)\pmod\ell\).
But with \(w\) a unit and \(D_3\) zero modulo \(\ell\), the
integrality of \(K_3\) again gives \(3z+1+r\equiv0\), the
same excluded simultaneous zero.

It follows that the true cube class of \(G(v)\) is supported
on fixed \(S\). It has divisor-many possibilities, since
a fixed polynomial-height product of the support primes
has \(O(\log M/\log\log(3M))\) distinct prime factors.
On each class \(G(v)=\lambda Y^3\), the pure-cube formula
expresses \(G(v)=(P_2+v)^3+C\), with fixed \(C\ne0\)
(irreducibility). The exact binary cubic norm bound
gives \(O(M^\eta)\) such \(v\)'s, including split norms
when the class is trivial and signed values. For each
\(v\) the last nonzero score has a divisor-size binary
completion. Thus this pair-projection variant holds for a
\(J\)-menu at \(O_\eta(M^\eta(1+J)n^3)\), independently
of which position 3 occupies. The other projection
\((K_1,K_2)\), genuinely nonlinear conics linear in \(K_3\),
and general nonzero \(k\) are not covered by this argument.
