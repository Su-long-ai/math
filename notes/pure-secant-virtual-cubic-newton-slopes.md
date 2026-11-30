# Pure secant forecasts through the whole virtual cubic

This treats polynomial forecasts for which the leading-square
conic argument does **not** apply: their specialization at
\(K=0\) can deliberately vanish at all three virtual cubic
points in the anchor field. The genuine \(K\)-valuation then
competes with the order of the exact nonzero anchored score.
A finite Newton-slope criterion still forces the score to be a
cube outside fixed support. In particular a supplied cubic
\[
                      K^3=\lambda m_\theta(r)
 \tag{1}
\]
is absolutely sixth-thin for pure cubes, with no gcd threshold,
even in the true cross-block last position. Here \(m_\theta\)
is the genuine anchor-dependent minimal polynomial from the
[secant conic](adaptive-secant-plane-conics-and-critical-gcd.md),
and \(\lambda\ne0\) can be supplied after the three real
anchors. No automatic selector is asserted.

## 1. Setup and exact local order at the virtual cubic

From the [three genuine anchors](adaptive-exact-secants-and-absolute-sixth-cut.md)
use \(u\ne0\) and \(P_2\ne0\), the true polynomials
\[
 A_0(V)=u^3+V^3,\quad B_0(V)=3(P_1u^2+P_2 V^2),\quad
 G(V)=A_0(V)+B_0(V)+C_0(V),
\]
where \(G\) is monic irreducible and
\(\theta=C_0/A_0\) in \(\mathbb Q[V]/(G)\) has degree three.
The earlier simultaneous exceptional-anchor budget is absolute.
For the actual last endpoints and gap put \(x=P_3\),
\(w=Q_3-P_3\ne0\), \(D_3=3x^2+3xw+w^2\ne0\).
The identities used here are
\[
 G(v)=-w D_3,\qquad
 K=w[3x+(1+r)w]/D_3,\qquad
 r=-1-B_0(v)/A_0(v)+K G(v)/A_0(v)
 \tag{2}
\]
when \(A_0(v)\ne0\). Its actual zero, \(v=-u\), has the
usual fixed-score binary budget, and at the good primes
of interest \(A_0(v)\) is a unit anyway.

Let \(m_\theta(U)\) be the rational monic minimal polynomial,
found by eliminating \(G,C_0-U A_0\). It and its discriminant
have polynomial height. Put \(r_*(V)=-1-B_0(V)/A_0(V)\).
At every geometric root of \(G\), \(r_*\) takes the actual
virtual value \(\theta\), and its derivative is nonzero.
Indeed, up to a nonzero constant the numerator of the derivative
is
\[
 V\bigl(P_2 V^3+3P_1u^2 V-2P_2u^3\bigr).
\]
The irreducible cubic \(G\) cannot divide \(V\), nor the other
cubic, whose quadratic coefficient is zero instead of the
nonzero \(3P_2\) times the common leading factor.
Thus the corresponding nonzero resultant is of polynomial
height. Include in a fixed prime support \(S\) the primes of
this resultant, \(\operatorname{Res}(A_0,G)\), the discriminants
of \(G,m_\theta\), \(6\), all relevant coefficient denominators,
and the nonzero resultant of \(m_\theta\) with \(U^2-U+1\).
Further forecast-dependent fixed factors will be included below.

At any \(\ell\notin S\) dividing \(w\), set
\(e=v_\ell(w)>0\), \(b=v_\ell(x)\). The actual \(r\) is integral
and congruent modulo \(\ell\) to the virtual value \(\theta(v)\).
If \(0\le b<e\), then
\[
 v_\ell(K)=e-b>0,\qquad v_\ell(G(v))=e+2b.
\]
At its unique simple p-adic lift \(v_*\) of \(v\bmod\ell\),
\(G(v_*)=0\) and \(v_\ell(v-v_*)=v_\ell(G(v))\).
The simple derivative of \(r_*\) makes the valuation of
\(r_*(v)-r_*(v_*)\) exactly \(v_\ell(G(v))\).
The perturbation \(KG/A_0\) in (2) is strictly deeper
than that. The true \(m_\theta\) is also simple at this
root. Hence, in this branch,
\[
       v_\ell\bigl(m_\theta(r)\bigr)=v_\ell(G(v))=e+2b.
 \tag{3}
\]
This is an equality of full valuations, not a mod-\(\ell\)
specialization.

## 2. A class of genuine higher-degree forecasts

Consider a supplied nonzero polynomial
\[
                \Phi(K,r)=\sum_{j=0}^{d} A_j(r)K^j
\]
of total degree \(d\), whose pure highest \(K^d\)-coefficient is
a nonzero constant. Remove any common \(K\)-factor, using the
independent exact \(K=0\) budget; degrees and the pure leading
condition are preserved in the remaining forecast.
For each nonzero \(A_j\), write
\(A_j(r)=m_\theta(r)^{h_j} A_j^*(r)\) with \(A_j^*\)
coprime to \(m_\theta\). Include in \(S\) the nonzero resultants
of these polynomials against \(m_\theta\), and the nonzero pure
highest coefficient. Impose the following explicit criterion:
> Whenever a positive rational \(\lambda=a/b'\le1\) in
> reduced form makes the minimum of \(h_j+j\lambda\) occur
> at least twice, \(a\not\equiv b'\pmod3\).

The number of possible slope values tested is bounded in
terms of \(d\). Coefficients can be supposed polynomial-height.
If an arbitrary real polynomial forecast with these
multiplicity conditions was supplied, choose a rational
polynomial in the kernel of the actual monomial evaluation
rows, imposing also divisibility by each prescribed
\(m_\theta^{h_j}\) and any identically zero coefficient blocks.
These are linear conditions of bounded dimension and
polynomial height. Each of the exact nonvanishing remainder
conditions and the top-coefficient condition is witnessed by
a nonzero linear functional on that space. A bounded-minor
rational basis and an integer combination from a bounded
finite grid avoid their union. This preserves the stated
multiplicity pattern and covers every originally occupied
point.

At \(\ell\notin S\) with \(\ell\mid w\), integrality of \(r\)
and the pure leading term prevent \(K\) having a pole.
If \(x/w\) is integral, then
\(K=(3x/w+1+r)/(3(x/w)^2+3x/w+1)\).
A vanishing denominator would require a simultaneous zero
of its numerator and therefore of \(r^2-r+1\bmod\ell\),
excluded by the fixed support. Thus \(v_\ell(G(v))=3e\)
in this branch.

If \(b<e\), (3) makes the valuation of every term of the
forecast exactly \((e+2b)h_j+(e-b)j\).
The non-Archimedean equality \(\Phi=0\) requires its least
valuation be attained at least twice. Thus
\(\lambda=(e-b)/(e+2b)=a/b'\) is one of the stated slopes.
Rearranging gives
\[
                  (b'-a)e=(b'+2a)b .
\]
The common gcd of the two coefficients divides three,
as \((a,b')=1\); the criterion rules out three. Therefore
\(e\) is a multiple of \(b'+2a\), \(b\) the matching
multiple of \(b'-a\), and \(e+2b\) a multiple of \(3b'\).
In particular \(v_\ell(G(v))\) is again divisible by three.

There is no further good prime \(\ell\mid G(v)\) with \(w\)
a unit. If \(r\) has a pole, (2) gives an even larger pole
order for \(K\) (the difference quotient has positive
valuation). The pure \(K^d\)-term is then uniquely of
least valuation by total degree. If \(r\) is integral, a
\(K\)-pole is excluded similarly. The exact eliminant
\(KG=(1+r)A_0+B_0\) now forces \(r\equiv\theta\), and \(w\)
unit with \(D_3\equiv0\) then forces the same excluded
simultaneous numerator zero of the last true cofactor.

Thus the actual nonzero \(G(v)\) lies in one of divisor-many
cubeclasses supported on the fixed polynomial-height product
\(S\). For each class, \(G(v)=(P_2+v)^3+C\) with \(C\ne0\)
is an exact binary cubic norm, uniformly divisor-thin by
the same argument as the
[leading-square proof](pure-secant-conics-cubic-score-class-closure.md).
After \(v\) the last nonzero scalar chord completes its true
two endpoints by divisors. Consequently an arbitrary
\(J\)-menu of such forecasts on three actual anchors costs
\(O_\eta(M^\eta(1+J)n^3)\) absolutely. Pure cube is essential
to both the valuation formula in (3) and the binary cubic
norm at the end.

For (1), the only positive Newton slope is \(1/3\), and
the criterion holds. More generally \(K^d=\lambda
m_\theta(r)\) qualifies for \(d\ge3,\ d\not\equiv1\pmod3\).
When \(d\equiv1\bmod3\), this arithmetic argument
allows a noncube valuation at that legitimate slope;
there is no claim of a counterexample or bulk upper
for the excluded families.
