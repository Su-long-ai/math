# Ramified leading profiles without an affine reciprocal hypothesis

This note concerns the actual pure mixed even degree-nine chart,
with coprime squarefree contact cubics \(V,W\) and
\[
 \begin{gathered}
 R=x^3-3kx-h,\quad T=ax^2+bx-2ak,\quad
 Z=(x+l)R+T,\quad P=V^2W,\\
 RP=Z^3+KR^3-C,\qquad
 a^2k^2+abh+kb^2=0 .
 \end{gathered}
\]
In the original canonical coordinate \(K=1/4\), and \(C\)
represents the actual pure score cubeclass. No relationship
between \(V,W\) beyond the displayed factorization is assumed.
This gives a local leading restriction, not a bound for the
number of actual triples in a general nonflat chart.

Let \(p>3\) be a ramified prime of the pure score cubeclass, and
write \(\nu=v_p\). Define the weighted source minimum, **without**
any weight on the difference \(W-V\), by
\[
       \theta_0=\min\{0,\nu(l),\nu(a)/2,\nu(b)/3,
                            \nu(k)/2,\nu(h)/3\}.
\]
Then \(\theta_0<\nu(h)/3\). If \(\theta_0<0\), the minimum
is an integer and attained just by \(l\) among the five source
coefficients. After scaling \(x\) by that valuation, the leading
profiles are
\[
 \bar B=x^2(x+\bar l),\qquad
 \bar V=x^3,\qquad \bar W=(x+\bar l)^3,\qquad \bar l\ne0,
 \qquad B=x^3+l x^2+a x+b .
\]
Consequently in the original coordinate,
\[
 \nu\bigl([x^2](W-V)/3\bigr)=\nu(l)=\theta_0,\qquad
 \nu\bigl([x^2](W^{-1}\bmod V)\bigr)=-5\theta_0>0.
\]
The reciprocal in the last formula is always taken in the
degree-below-three representative.

## 1. The field constant cannot attain the minimum

As usual here \(\nu(h)\not\equiv0\bmod3\) and
\(2\nu(h)<3\nu(k)\), since the two exact summands of
\(h=A_0^3L+B_0^3L^2\) have distinct valuations modulo three
with sum \(3\nu(k)\). If \(\theta_0=\nu(h)/3\), scale
the variable by an element of valuation \(\theta_0\).
The coefficients \(a,k,l,K\) all reduce to zero; the first
three by the fractional weights and strict field inequality,
and \(K\) because this minimum is necessarily negative.
The coefficient \(h\) reduces to a unit. The leading polynomial
in \(y=x^3\) is
\[
 y^3+(3b-2h)y^2+(h^2-3bh+3b^2)y+b^3 .
\]

If \(b=0\) in the reduction, this is \(x^3(x^3-h)^2\).
At least two roots of the reduced cubic \(V\) must then belong
to the orbit \(x^3=h\), since the zero root contributes at most
one degree of \(V\). Pick one actual \(V\)-root \(v\) there,
and match the root \(r\) of \(R\) in the same residue disk.
Both \(R'\) and \(Z'\) are units on this disk, since
\(\bar R=x^3-h,\bar Z=x\bar R\) and the root is nonzero.
Now the exact matched-root contradiction used for the
\(b=0\) field-leading case of the
[affine closure](even-degree-nine-affine-reciprocal-complete-cut.md)
applies without any affine input: \(P(v)=P'(v)=0\) gives
\(\nu(Z(v)/R(v))=\nu(K)/2>0\) and
\(\nu(C)=\nu(K)+3\nu(R(v))\), but the unit Taylor slopes at
\(r\) are inconsistent with \(Z(r)^3=C\).
Explicitly \(\nu(Z(v))>\nu(C)/3=\nu(Z(r))\), whereas
\(\nu(Z(v)-Z(r))=\nu(v-r)=\nu(R(v))<\nu(C)/3\).

If \(b\ne0\), all roots of the reduced cubic in \(y\) are
nonzero. It must have a repeated root to supply any factor
\(V^2\), and its discriminant is
\(-b^2h^2(27b^2-14bh+3h^2)\).
The triple-root condition would require \(b/h=1/3\),
which is not a zero of the last quadratic in characteristic
\(p>3\). Hence it has one double and one simple root in \(y\);
this forces \(V,W\) each to be a cyclic monic cubic in
\(x^3\), with coprime separable reductions (the double
orbit supplies all three roots of \(V\)).
The exact critical-value rigidity for the nonzero \(b/h\)
field-leading chart in the
[affine closure](even-degree-nine-affine-reciprocal-complete-cut.md)
requires just this leading profile and the field equation,
not an affine difference of \(V,W\). It therefore applies
here as well; it would force the transverse mixed
coefficients \(a,k\) to vanish. This is the required
contradiction in the mixed chart.

## 2. Classification at the negative scale

Now suppose \(\theta_0<0\).
Scale by an element \(r\) of valuation \(\theta_0\).
The monic \(P\) remains integral, hence so do its monic
factors \(V,W\).
We have \(\bar h=\bar k=\bar K=0\), so
\[
 \bar R=x^3,\quad \bar Z=x\bar B,\quad \bar P=\bar B^3 .
\]
The rescaled depth difference between \(C\) and \(K\) is the
original \(\nu(C)-9\theta_0\). It is nonzero: the original
\(\nu(C)\) is integral and nonzero modulo three, whereas
\(9\theta_0\) is a multiple of three when \(\theta_0\)
is integral or has denominator three, and is a strict
half-integer otherwise. Both rescaled depths are positive.

Apply the
[critical branch separation lemma](even-degree-nine-padically-separated-critical-branches.md)
at any nonzero residue root of \(B\).
If \(\bar B\) is squarefree, its roots of multiplicity three
in \(\bar P\) require \(\bar V\) to take one degree at every
root and make that impossible at any nonzero root by the
order-one separation cut.
If \(\bar B\) has a double root \(z\) and a simple root \(w\),
the possible allocations of degrees in \(\bar V\) are
\((2,1)\) and \((3,0)\) at \(z,w\).
Thus a nonzero \(z\) is impossible by the order-two separation
cut, which forbids even two actual \(V\)-roots in that disk.
So \(z=0\), and the order-one cut at \(w\ne0\)
forces \(\bar V=x^3,\ \bar W=(x-w)^3\).
Finally a triple root of \(\bar B\) would contain three
\(V\)-roots, impossible by order-three separation at any
nonzero root. It would then have to be the zero root.
But \(\bar B=x^3\) would mean that \(l,a,b,h,k,K\)
all reduce to zero, contrary to the definition of the
negative minimum. This proves the stated profiles.

The unit quadratic coefficient of
\((x+\bar l)^{-3}\bmod x^3\) is \(6/\bar l^5\).
The inverse in the residue calculation exists since
the reductions of \(V,W\) are coprime.
Rescaling the inverse from the original coordinate to the
normalized coordinate multiplies its quadratic coefficient
by \(r^5\); rescaling \([x^2](W-V)\) divides it by \(r\).
These give the two exact valuations above. In particular any
negative-scale ramified score prime divides the numerator of
the actual nonflat coefficient \([x^2](W^{-1}\bmod V)\),
with the prescribed valuation, not just subpower divisor
multiplicity. No assertion is made that the set of such
primes is independent of the chart.
