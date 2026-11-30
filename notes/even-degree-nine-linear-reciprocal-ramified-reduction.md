# Unique integral ramified reduction in the affine reciprocal chart

Consider the genuine affine reciprocal with \(d=[u^2](W-V)/3\ne0\)
and normalized \(u=dx\) as in the
[affine normal form](even-degree-nine-linear-reciprocal-pure-axis.md).
In normalized coordinates \(W-V=3Q\) with \(Q\) monic quadratic,
\(V=(x-p_0)Q+\gamma\) and \(W=(x-r_0)Q+\gamma\).
Write
\[
 R=x^3-3kx-h,\qquad T=ax^2+bx-2ak,\quad K=1/(4d^3),\qquad
 P=((x+l)^3+K)R^2+3(x+l)^2RT+3(x+l)T^2+\operatorname{quo}_x(T^3,R),
\]
where \(P=V^2W\).

**Local claim.** For a prime \(p>3\), suppose the six normalized
coefficients \(k,h,a,b,l,K\) are \(p\)-integral, and
\(k\equiv h\equiv0\pmod p\). Then the reduction of the true
affine reciprocal shape is uniquely
\[
 a=b=h=k=0,\qquad l=q=1,\quad K=2,\qquad
 V=x^3,\quad W=x^3+3x^2+3x+3                         \pmod p
\]
with \(q=[x]Q\). In particular the normalized \(K\) is a unit
and \(8d^3\equiv1\pmod p\).
There is no coprimality or squarefree assumption on the reduced
\(V,W\).

Indeed \(P\) is monic and integral, so its rational monic factors
are \(p\)-integral; this follows by integrality of every root of
\(P\) and then of their elementary symmetric functions.
The formulas \(Q=(W-V)/3\), \(V=(x-p_0)Q+\gamma\)
show that \(Q,p_0,r_0,\gamma\) are also integral.
Hence all the equalities above reduce even when
\(\gamma\) or a discriminant vanishes. We now work over the
algebraic closure of the residue field. Dividing \(T^3\) by
\(R=x^3\) shows that
\[
 P=(x^3+l x^2+a x+b)^3+Kx^6.
\]

If \(K=0\), then \(P=B^3\) with \(B=x^3+l x^2+a x+b\).
If \(B\) is squarefree, or has a single triple root, multiplicities
force \(V=W\), inconsistent with \(W-V=3Q\).
If \(B\) has a double root \(r\) and simple root \(s\), then
the only alternatives are \(V=W=B\) or
\(V=(x-r)^3,W=(x-s)^3\). In the latter case they remain
coprime and their reciprocal modulo \(V\) is still affine
by the reduced Bezout identity. But the quadratic coefficient
of \((x-s)^{-3}\bmod (x-r)^3\), expanded at \(x=r\),
is \(6/(r-s)^5\ne0\). Thus \(K\ne0\).

Suppose next \(b\ne0\). Then
\[
 P=\prod_{c:(c-l)^3=K}(x^3+c x^2+a x+b).
\]
These three cubics are pairwise coprime, since any common root
would be zero; they have no zero root. To accommodate
three roots counted with multiplicity in \(V\), each cubic must
have a repeated root and each contributes one such root to \(V\).
The three repeated roots are distinct and solve
\(x^3-a x-2b=0\) by subtracting \(x/2\) times the derivative.
Thus \(V=x^3-a x-2b\). The degree-eight coefficient of \(P\)
now gives \([x^2]W=3l\); so \(W-V=3Q\) forces \(l=1\).
The cubic discriminant as a polynomial in \(c\) is
\[
 -4bc^3+a^2c^2+18abc-4a^3-27b^2 .
\]
It vanishes at the three distinct roots of \((c-l)^3-K\).
Matching coefficients gives
\(a=-2/3,\ b=1/27,\ K=27/4\).
For these constants \(V=x^3+2x/3-2/27\),
\(Q=x^2-x/3+1/36\), and the remainder of \(V\) modulo \(Q\)
is \(3x/4-1/12\). It is not constant, contradicting the
exact affine form.

When \(b=0,a\ne0\), instead factor
\(P=x^3\prod_{c:(c-l)^3=K}(x^2+cx+a)\).
The quadratics have disjoint nonzero roots, and at most two can
have double roots since \(c^2=4a\) has at most two solutions.
To accommodate a cubic \(V\) we need precisely those two nonzero
double roots and one zero root in \(V\). Then \(\gcd(V,W)=x\).
Since \(Q=(W-V)/3\) vanishes at zero, \(\gamma=0\) and \(Q\)
must divide both \(V,W\), a contradiction.

Finally \(a=b=0\) gives \(P=x^6((x+l)^3+K)\).
The last polynomial is squarefree, so
\(V=x^3,W=(x+l)^3+K\). Then \(W-V=3Q\) forces \(l=1\)
and \(Q=x^2+x+(1+K)/3\). The constant remainder condition
\(V\bmod Q\in\overline{\mathbb F}_p\) requires \((1+K)/3=1\).
This gives \(K=2,\ q=1\), completing the claim.

## Automatic scope at integral ramified primes

At any prime supporting the true score cubeclass, the valuations
of the two summands in
\(h=(A_0^3 L+B_0^3L^2)/d^3\) differ modulo three and so
the lesser is exact and nonzero modulo three.
Moreover their **sum of valuations** is
\(3v_p(k)\), since \(k=A_0B_0L/d^2\). Consequently
\[
 v_p(h)\not\equiv0\pmod3,\qquad 2v_p(h)<3v_p(k).
\]
If all six normalized coefficients are integral at such a prime,
their integrality therefore implies \(v_p(h)>0\) and
\(v_p(k)>0\). Thus the unique reduction applies automatically at
every integral chart prime \(p>3\) supporting the score cubeclass.
It forces the congruences for \(a,b,l-1,q-1,K-2\), and \(d\),
above. The further
[ramified jet depth](even-degree-nine-linear-reciprocal-ramified-jet-depth.md)
uses the minimum of the valuations in this reduction. No claim
is made that those six coefficients must all be integral at every
ramified prime, or that the full mixed residual is closed.
