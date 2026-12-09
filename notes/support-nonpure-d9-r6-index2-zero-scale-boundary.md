# The finite zero-scale boundary of the D9 quadratic-subfield shape

**Main scalar theorem OPEN.** The normalized index-two D9 equations have an explicit finite-coordinate boundary at \(m=0\). In particular no real regular component can approach a finite boundary point with a nonzero cubic coefficient \(k\); at a good residue prime the same calculation gives a precise necessary prime support for the actual rational numerator of \(m\). This is a geometric/arithmetic constraint on the remaining generic shape locus, not the genus or a new physical global count.

Use the [same six-sum, index-two normalized equations](https://github.com/Su-long-ai/math/blob/89854d146c7d81f8b4474d1f8e571ba2edc3e40f/notes/support-nonpure-d9-r6-index2-vanishing-p-pivot.md):
\[
 r=s^3+ps+q,\quad Z=(-3r+b)s+c(s^2+2p/3)-hr/4,\quad d=(1-h)/12,\quad v=m^3 ,
\]
with \(\operatorname{Res}_s(r,X-Z\bmod r)=X^3+kX-l\) and the quartic-square identity of that note. We study the actual residual system at \(m=v=0\), without dividing by \(c,K,L\), so the following classifies its finite-coordinate special fibre.

## 1. Exact boundary normal form

At \(m=v=0\),
\[
 Z^3+kZ-l=-27r(s-d)Q_4^2.                                      \tag{1}
\]
If \(X^3+kX-l\) has three distinct roots, the polynomial composition on the left has at least six distinct roots of odd multiplicity. Indeed its three disjoint fibres under the degree-four polynomial \(Z\) have total multiplicity 12, and each fibre root of multiplicity \(e\) decreases the count of odd roots from that multiplicity by at most \(2(e-1)\). The total finite ramification of \(Z\) is at most \(\deg Z'=3\). But the right of (1) has odd support of size at most four. This works over any algebraically closed field of characteristic zero or \(>3\). Thus write \(X^3+kX-l=(X-\alpha)^2(X+2\alpha)\), allowing \(\alpha=0\); \(k=-3\alpha^2,\ l=-2\alpha^3\).

The squareclass from (1) says that \(Z+2\alpha\) has the same odd root support as \(r(s-d)\). The cubic \(r\) cannot be squarefree:
* If \(d\) is not a root of a squarefree \(r\), that support has size four, so \(Z+2\alpha=-3r(s-d)\). Comparing \(s^3\)-coefficients would give \(12d+h=0\), whereas it is 1.
* If \(d\) is a root and \(\alpha\ne0\), the two other roots of \(r\) must both map to the simple root \(-2\alpha\). This contradicts the actual norm identity, with multiplicities.
* If \(\alpha=0\) and \(r\) is squarefree, the norm gives \(r\mid Z\); the leading coefficients force \(Z=-3r(s+h/12)\). The squareclasses of \(Z\) and \(r(s-d)\) then give \(d=-h/12\), again impossible.

Consequently \(r=(s-a)^2(s+2a)\). The squareclass and the norm at \(r=0\) now yield
\[
 Z+2\alpha=-3(s+2a)(s-d)(s-w)^2 .
\]
If the two displayed linear factors coincide, their double zero is legitimate: the root \(-2a\) of \(r\) must map to \(-2\alpha\) (also at \(a=\alpha=0\)), and the squareclass makes its zero even. If they are distinct, their zeroes follow directly from odd support. The norm also gives \(Z(a)=\alpha\). Comparing the \(s^3\) coefficient, then evaluating at \(a\), gives
\[
 w=a-1/24,\qquad \alpha=-a(a-d)/192,\qquad
 c=-\frac{48(a-d)+1}{192}.
\]
This describes all the finite-coordinate boundary points, including the \(k=0\) cases \(a=0\) or \(a=d\). Conversely these expressions solve the boundary identities (the certificate checks them; \(Q_4\) can also be read from (1) by taking out \(s-a\) from \(Z-\alpha\)).

## 2. Exact obstruction to approaching the ordinary boundary

After the usual \(F_4\) solve for \(q\), the residuals \(g_3,g_2,g_1\) depend on the scale only through \(v\); \(g_0=g_0^{\rm un}(v)-mk/27\). On the boundary set \(u=a-d\) and
\[
 A(u)=1728u^2+24u+1,\qquad B(u)=1728u^2+48u+1 .
\]
The exact partial derivatives at the boundary are
\[
 \frac{\partial g_3}{\partial p}=\frac{A(u)}{995328},\qquad
 \frac{\partial (g_2|_{g_3=0})}{\partial b}
        =\frac{a u B(u)}{576 A(u)} .                              \tag{2}
\]
Both quadratics have negative discriminant. For a finite **real** boundary with \(k\ne0\), \(au\ne0\), and both derivatives in (2) are nonzero. Hence \(g_3,g_2\) solve locally and uniquely for \(p,b\) as analytic functions of \(c,h,v\). At \(v=0\) these solutions are exactly the explicit boundary family because \(a=d-4c-1/48\) is uniquely read from \(c,h\). In particular the reconstructed \(g_0^{\rm un}(v)\) is \(O(v)\) there. At actual \(v=m^3\) the remaining equation is \(-mk/27+O(m^3)=0\), impossible with \(m\ne0\) approaching zero and \(k\) bounded away from zero. This is not a compactness assertion at infinity: coefficients may diverge, or \(k\) may vanish. In characteristic zero over the algebraic closure, a finite limit with \(k\ne0\) must instead have \(A(u)B(u)=0\).

There is a precise local rational version as well. At a prime \(\ell>3\) with integral normalized \(c,h,b,p,q,k,l,m\), if \(\ell\mid m\) and \(k\) is a unit, the reduction is of the above form, with \(a=d-4c-1/48\). If \(A(u)B(u)\) were a unit, the exact \(m=v=0\) parameters at the same integral \(c,h\) and the genuine \(v=m^3\) solution would agree to accuracy \(O(v)\) by the two-variable Hensel inverse. Then \(g_0\) could not vanish, by comparing \(\ell\)-adic valuations of the \(O(m^3)\) term and \(-mk/27\). Thus every such prime must divide the evaluated \(A(u)B(u)\). This statement deliberately excludes denominator primes and primes where \(k\) is not a unit; it is **not** a complete denominator forecast on the true octet.

For the generic shape genus calculation this supplies the exact finite \(m=0\) boundary alternatives, rather than an assumption of simple zeros of \(v\) in an unstripped elimination polynomial. It does not analyze places where some other normalized coordinates have poles, nor the behavior at \(k=0\).

**Exact evaluation certificate:** [b531e728: experiments/check_support_d9_r6_index2_zero_scale_boundary.py](https://github.com/Su-long-ai/math/blob/b531e72806ce1ea8a808ae0cd77dd25281c7d1fb/experiments/check_support_d9_r6_index2_zero_scale_boundary.py).
