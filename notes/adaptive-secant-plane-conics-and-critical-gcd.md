# Exact secant conics and the real last-derivative gcd

Keep the three actual anchors \((P_1,Q_1,P_2)\) and notation of the
[adaptive secant selectors](adaptive-exact-secants-and-absolute-sixth-cut.md).
In place of supplying a scalar menu, one can prescribe any conic
in the two genuine rational quantities \((K,r)\). Then, outside
the same absolutely budgeted anchors, the quotient
\[
                \frac{|w|}{\gcd(|w|,|f'(P_3)|)}
\]
lies in a divisor-size menu determined by the conic and the three
known actual roots, with no height loss from unknown prime depths.
For fixed \(w\), any such genuine conic has only boundedly many exact
completions. Consequently an arbitrary \(J\)-menu of conics depending
on just the three anchors, restricted to true
\(\gcd(|w|,|f'(P_3)|)\le V_0\), costs
\(O_\eta(M^\eta(1+J V_0)n^3)\) in the six-root exact count. This does
not force a conic or control a large actual derivative gcd.

## 1. The true base field at each zero of the last score

After the previous exceptional-anchor deletion we may assume
\(u=Q_1-P_1\ne0,\ P_2\ne0,\ f'(P_2)\ne0\), and
\[
 \begin{split}
 A_0(V)&=u^3+V^3,\\
 B_0(V)&=3(P_1u^2+P_2V^2),\\
 C_0(V)&=(3P_1^2+k)u+(3P_2^2+k)V,\qquad G=A_0+B_0+C_0
 \end{split}
\]
with \(G\) an irreducible monic cubic. The true last difference
\(w=Q_3-P_3\ne0\) satisfies
\[
       G(v)=-w\,D_3,\qquad D_3=3P_3^2+3P_3w+w^2+k\ne0 .
\]
The total cubic direction is \(A_0(v)+w^3\ne0\) by the genuine
nonzero-gap branch. The actual rational labels are
\[
 r+1=-\frac{B_0(v)+3P_3w^2}{A_0(v)+w^3},\qquad
 K=\frac{w[3P_3+(1+r)w]}{D_3}.
\]
Let \(R_0=\operatorname{Res}(A_0,G)\ne0\); coprimality follows
because \(A_0(V)=u^3+V^3\) is reducible over \(\mathbb Q\).

The element \(\theta=C_0(V)/A_0(V)\) of the cubic field
\(\mathbb Q[V]/(G)\) is **not** rational. If it equalled a rational
\(r_0\), the actual relation \(G=A_0+B_0+C_0\) would make the
polynomial \((1+r_0)A_0+B_0\) vanish modulo \(G\), which the earlier
irreducible-source proof excludes by the \(V\)-coefficient,
including \(r_0=-1\). Hence \(\theta\) has degree three over
\(\mathbb Q\).

Take a supplied nonzero total-degree-at-most-two conic
\(\Phi(K,r)\) with rational coefficients and clear denominators.
It suffices to assume polynomial-height coefficients: if an
arbitrary real conic is supplied, choose a rational integer kernel
vector of polynomial height from bounded minors of enough actual
conic evaluation rows, since the denominators in each actual
rational coordinate pair can be cleared separately at polynomial
height. This rational replacement
covers all originally occupied pairs. If \(\Phi(0,T)\equiv0\),
remove its \(K=0\) branch by the independent \(K\)-selector and
divide off the corresponding \(K\)-factors. The remaining
polynomial \(P(T)=\Phi(0,T)\) is nonzero and \(\deg P\le2\).
Consequently
\[
          U(V)=A_0(V)^{\deg P}\,P(C_0(V)/A_0(V))
\]
is coprime to \(G\), since \(P(\theta)\ne0\) in the cubic field.
The integer \(J_*=|\operatorname{Res}(G,U)|\) is nonzero and of
polynomial height.

## 2. Valuation keeps just the true critical gcd

At any prime \(\ell\nmid R_0\) with \(e=v_\ell(w)>0\), the
true \(G(v)\equiv0\bmod\ell^e\) makes \(A_0(v)\) a unit.
The actual secant formula then gives
\[
       r\equiv-1-B_0(v)/A_0(v)
          \equiv C_0(v)/A_0(v)\pmod{\ell^e}.
\]
Write \(a=v_\ell(f'(P_3))\), allowing infinity. If \(a<e\)
then \(D_3=f'(P_3)+3P_3w+w^2\) has exact valuation \(a\).
Thus \(K\) has valuation at least \(e-a\), since the numerator
is divisible by \(w\) and \(r\) is integral at this prime.
Reducing the actual conic equation shows
\[
          U(v)\equiv0\bmod\ell^{\,e-a}\quad(a<e).
\]
The integer Bezout identity for \(G,U\) therefore forces
\(\ell^{\max(0,e-a)}\mid J_*\). This is an all-valuations
statement and also handles large common powers without
assuming simple derivative roots at \(\ell\).
The portion of \(|w|/\gcd(|w|,|f'(P_3)|)\) outside the fixed
support \(R_0\) divides \(J_*\). Its portion on the support of
\(R_0\) has only \(M^{o(1)}\) choices by the
[bounded-height supported integer bound](anchored-invariant-mark-river.md).
Thus the whole quotient lies in a divisor-size menu.

If the remaining true gcd is at most \(V_0\), multiplication by
that gcd leaves at most \(M^{o(1)}V_0\) possible signed \(w\)'s.
If \(f'(P_3)=0\) exactly and \(k\) moves, there are boundedly many
choices of that actual root, and those six-root tuples already
cost \(O(M^\eta n^3)\): choose the other two source roots then
use the \(O(M^\eta n)\) fixed signed triple-score bound.
The theorem does not replace \(V_0\) by a guessed small number.

## 3. A weighted infinity order forbids an entire conic at fixed \(w\)

At each nonzero fixed \(w\), the exact score curve in the remaining
coordinates \(v,P_3\), after putting \(Y=2P_3+w\), is
\[
                  3wY^2=-4G(v)-w^3-4kw .
\]
It is geometrically irreducible even if singular, since the right
side is a genuine cubic and therefore is not a rational square.
On its normalization over the algebraic closure there is a single
place over \(v=\infty\): the cubic pole is odd, so this quadratic
extension is ramified there. At that place \(v\) has pole order
two, \(Y,P_3\) pole order three. Because \(P_2\ne0\),
\(B_0(v)+3P_3w^2\) has pole order four with no cancellation,
and \(A_0(v)+w^3\) pole order six. Hence \(r+1\) has zero order
two. The numerator of \(K\) has pole order three and \(D_3\)
pole order six, so \(K\) has zero order three.

The six degree-at-most-two monomials in \((K,r+1)\) have pairwise
distinct orders \(0,2,3,4,5,6\). No nonzero linear combination
can identically vanish on this exact score curve, by its smallest
order at infinity. Going back from \(r+1\) to \(r\) preserves
the conic degree. Therefore each prescribed conic, after clearing
the fixed rational function denominators, meets the actual fixed-\(w\)
curve in only boundedly many points, by Bézout. The genuine branch
never uses a zero denominator. This also applies to higher-degree
forecasts whose specialization at \(K=0\) has \(r\)-degree
at most two and whose least weighted order \(3i+2j\) in
\(K^i(r+1)^j\) is unique.

Choosing the three actual anchors in \(n^3\) ways and using the
ratio lemma's simultaneous exceptional budget proves the
stated sixth-scale conditional estimate. The missing input is
a forced small conic menu or an independent treatment of
large uncontrolled critical gcds at the six-root scale, not
a proof of generic \(M^\eta n^3\).

[Exact regression](../experiments/secant_plane_conic_checks.py)
uses a true six-distinct signed example and the genuine conic,
and checks the associated nonzero last-anchor eliminants.
