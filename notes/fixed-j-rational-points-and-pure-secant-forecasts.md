# Fixed-j bounded-height rational points and pure secant forecasts

There are two separate **conditional menu cuts** for the remaining
pure quadratic secant graphs. One covers all smooth elliptic chart
curves whose Jacobians have a supplied fixed ordinary \(j\)-invariant
(\(j\ne0,1728\)), even with unboundedly many rational quadratic twists
and polynomial-height charts. The other covers singular quartic
charts in the quadratic-graph case, where no fixed \(j\) is required.
Neither conclusion supplies a short conic menu to the unrestricted
six-root measure.

## 1. A true subpower point bound across all quadratic twists of one curve

Fix once and for all \(E_0:Y^2=g(X)=X^3+A X+B\) nonsingular with
\(A,B\in\mathbb Z\). For a signed squarefree integer \(d\ne0\) use
\(E^{(d)}:d y^2=g(x)\). For every fixed \(C>0\),
\[
 \#\{P\in E^{(d)}(\mathbb Q): H(x(P))\le M^C\}
           \ll_{E_0,C,\eta} M^\eta
 \qquad (0<|d|\le M^C).
 \tag{1}
\]
Here \(H\) denotes the usual multiplicative rational height; the point
at infinity and torsion can be included. The estimate is a packing
argument, not a supposition of bounded rank on the family.

**Rank.** The 2-division algebra \(L=\mathbb Q[T]/(g(T))\) is one
fixed finite product of number fields throughout these twists.
On the integral short model
\(\mathcal Y^2=\mathcal X^3+d^2 A\mathcal X+d^3 B\), the
standard Kummer 2-descent injects \(E^{(d)}(\mathbb Q)/2E^{(d)}(\mathbb Q)\)
into \(L^\times/L^{\times2}\) by the squareclass of
\(\mathcal X-dT\) (use the standard extension at 2-torsion).
Its image is even at the places outside \(2d\,\operatorname{disc}(g)\).
Indeed at an integral \(\mathcal X\), an odd good prime can divide
at most one factor of the norm and it lies in a degree-one residual
factor, since the roots are distinct modulo that prime. The norm
\(\mathcal Y^2\) forces even valuation there. At a nonintegral
\(\mathcal X\), the leading term of the integral monic cubic gives
\(2v_\ell(\mathcal Y)=3v_\ell(\mathcal X)\), so the common negative
valuation is even. These checks suffice for rank since, if the rank
is nonzero, every mod-2 coset has a representative away from
2-torsion and infinity. The localized unit group modulo squares
has rank \(O_{E_0}(1+\omega(d))\); the ideal classes contribute
at most the size of the fixed class group. Thus
\[
            \operatorname{rk}E^{(d)}(\mathbb Q)
                   \ll_{E_0}1+\omega(d).
 \tag{2}
\]
For standard descent notation one may use the classical
[quartic-covering and Jacobian account](https://arxiv.org/abs/0908.1741);
the good-prime condition above does not assume any averaging over \(d\).

**Height repulsion.** Under the isomorphism over \(\mathbb Q(\sqrt d)\),
\(P\mapsto(x,\sqrt d\,y)\), the canonical height is that on \(E_0\).
If \(P\) is nontorsion, \(g(x)\ne0\), and the squareclass of \(g(x)\)
is \(d\). For a reduced rational \(a/b\), its squarefree integer class
divides \(ab\), so
\[
       \log|d|\le2h(g(x))\le6h(x)+O_{E_0}(1),
       \qquad h(x)=\log H(x).
\]
The fixed-curve comparison of \(h(x)\) with \(2\widehat h(P)\)
gives the uniform lower bound
\(\widehat h(P)\gg_{E_0}\log(2|d|)\) for all nontorsion \(P\).
For the finitely many bounded \(d\) left by the additive constant,
one uses the positive minimum on each fixed Mordell-Weil lattice.
This is also the elementary form of the familiar fixed-curve twist
height bound; compare
[Le Boudec's fixed-curve height paper](https://arxiv.org/abs/1404.7738).
Torsion across the twists is bounded by the number of degree-at-most-two
height-zero points of \(E_0\), finite by Northcott.

Now write \(X_0=\log M\), \(t=\log(2|d|)\), and
\(r=\operatorname{rk}E^{(d)}(\mathbb Q)\). On the free Euclidean
Mordell-Weil lattice for \(\widehat h\), the observed points lie in
a ball of radius \(O_{E_0,C}(\sqrt{X_0})\), and any two distinct
lattice points are separated by \(\gg_{E_0}\sqrt t\).
Disjoint smaller balls give an upper
\((1+C_1\sqrt{X_0/t})^r\).
For \(t\le\sqrt{X_0}\), its logarithm is
\(O_{E_0,C}(\sqrt{X_0}\log X_0)=o(X_0)\).
For \(t>\sqrt{X_0}\), the elementary distinct-prime bound and (2)
give \(r\ll_{E_0}t/\log X_0\); since
\(u\log(1+C_1/\sqrt u)\) stays bounded for \(0<u\le C+1\),
the logarithm is \(O_{E_0,C}(X_0/\log X_0)\). This proves (1).
A single fixed \(d\) or a bounded number of choices of \(E_0\)
is allowed; a progressively varying 2-division field is not.

### The two automorphism-enhanced \(j\)'s

For \(j=1728\) use \(E_a:Y^2=X^3+aX\) with \(a\) a signed
fourth-power-free nonzero integer of polynomial height. The two
standard descent maps for the
[2-isogeny to \(E_{-4a}\)](https://arxiv.org/abs/2602.10865)
take values in rational squareclasses via the \(X\)-coordinate.
Away from \(2a\) they have even valuations: \(Y^2=X(X^2+a)\)
forces that if \(v_\ell(X)>0\), and for negative valuations use the
leading cubic. The same check applies to the dual curve. Their two
image dimensions bound the rational rank by \(O(1+\omega(a))\).
Map to \(E_1\) with \(x=X/\alpha^2,\ y=Y/\alpha^3\), \(\alpha^4=a\).
For nontorsion points \(Y\ne0\) and \(y^4=Y^4/a^3\) is rational.
Its prime valuations modulo four recover \(a\)'s prime exponents
because \(-3\equiv1\bmod4\). Thus \(\log|a|\ll h(y^4)\ll h(x)+1\)
on the fixed curve. Its torsion images have degree at most four.
The same packing argument proves the uniform subpower estimate.

For \(j=0\) use \(E_a:Y^2=X^3+a\) with signed sixth-power-free
\(a\), and restrict its squareclass to a fixed finite list.
Over one fixed number field \(F\) containing \(\mu_3\), square
roots of the list and of \(-3\), both kernels of the dual
[3-isogenies between \(E_a\) and \(E_{-27a}\)](https://arxiv.org/abs/1701.00525)
are constant and identified with \(\mu_3\). The two Kummer maps
take each isogeny quotient over \(F\) into
\(F^\times/F^{\times3}\) with valuations divisible by three
away from primes above \(6a\) and the fixed bad primes of \(F\).
For a good prime away from the isogeny degree the map of good
elliptic models is finite étale, so the preimages of a point
extend over an unramified extension; Kummer unramified classes
there have valuation divisible by three. This is the usual
good-prime support in the
[local 3-isogeny formalism](https://arxiv.org/abs/1709.09790).
Both dimensions are \(O_F(1+\omega(a))\) from fixed localized
unit and class groups, hence bound the rank over \(F\) and over
\(\mathbb Q\). On the fixed \(E_1\) image, for \(\alpha^6=a\),
both \(x,y\) are nonzero at nontorsion points: \(x=0\) is
3-torsion and \(y=0\) is 2-torsion. Now \(x^3=X^3/a\) and
\(y^2=Y^2/a\) are rational; their valuations modulo 3 and 2
recover the sixth-power-free exponent of each prime of \(a\).
Their heights are \(O(h(x)+1)\) on the fixed curve. Thus the
same logarithmic height lower bound and torsion argument of
degree at most six apply. This does **not** include unrestricted
\(j=0\) sextic twists: when the squareclass varies, the relevant
Kummer fields above cease to be fixed.

In these two cases, reducing a nonzero rational short-model
coefficient to its fourth- or sixth-power-free signed representative
and transforming the coordinates use polynomial-height scalings,
immediately by prime valuations. While \(x\) on the fixed base curve
can be algebraic, the polynomial height bound used for packing
still holds by the height triangle/product inequalities.

## 2. Polynomial height transport for a true quartic chart

Suppose \(Y^2=F(Z)\) is a squarefree cubic or quartic over
\(\mathbb Q\) with polynomial-height coefficients, and there is
at least one rational point \((Z_0,y_0)\) of polynomial height with
\(y_0\ne0\). If none exists there are only boundedly many relevant
points, all on the branch divisor. Translate \(Z_0\) to zero and put
\[
 F(Z)=a Z^4+b Z^3+c Z^2+e Z+y_0^2,\qquad
 X=\frac{Y+y_0+eZ/(2y_0)}{Z^2}.
\]
For \(Z\ne0\), direct substitution gives
\[
 (X^2-a) Z^2-(Xe/y_0+b)Z+
               (e^2/(4y_0^2)-c-2y_0X)=0 .
\]
Accordingly
\[
 \mathcal Y=2(X^2-a)Z-(Xe/y_0+b),\qquad
 \mathcal Y^2=(Xe/y_0+b)^2
             -4(X^2-a)(e^2/(4y_0^2)-c-2y_0X).
\]
The right side has degree three with nonzero leading coefficient
\(8y_0\). Away from the bounded fibers \(Z=0\) and \(X^2=a\) this
is a birational map. These fibers are bounded because \(X\) is
nonconstant on the smooth genus-one chart; equivalently use the
displayed quadratic, treating a vanishing leading coefficient
by the resulting linear equation or the excluded image point.
All coordinate heights and coefficients of this map remain
polynomial in the original bounds. An affine scaling and shift of
\(X\) makes the resulting elliptic equation short Weierstrass.
This proves the needed height statement without any chosen
rational point of uncontrolled height.

If its \(j\)-invariant is a fixed \(j_*\notin\{0,1728\}\), choose
one fixed short model of that \(j_*\) over \(\mathbb Q\). The two
short coefficients on each curve are its coefficients multiplied
by \(\lambda^2,\lambda^3\) respectively: the equality of \(j\)
gives equality of the squared/cubed ratios, and \(\lambda\) is
just the ratio of the two nonzero rational coefficient ratios.
Thus \(H(\lambda)\) is polynomial, and taking its squarefree
class \(d\) has polynomial cost. The scaled \(x\)-coordinate
still has polynomial height. Applying (1) counts all of the
original rational chart points at subpower cost. In particular
the proof is geometric and does not assume the moving quartics
are already presented with the same integral coordinates.

## 3. Application to genuine pure cubic secants

After the three real anchors in the
[ratio selector](adaptive-exact-secants-and-absolute-sixth-cut.md),
the true chart \(z=P_3/w\), \(r\) of a pure cubic satisfies
\[
 D(z)=3z^2+3z+1,\qquad K=(3z+1+r)/D(z),\qquad
 G(v)=-w^3D(z).
 \tag{3}
\]
These statements hold at the actual roots; \(D(z)>0\) on the
real line. All true \(z,r\) have heights bounded by a fixed
power of \(M\). For a prescribed degree-two forecast linear in
\(K\), write it as \(a(r)K+b(r)=0\). Clearing (3) is a quadratic
in \(z\) over \(r\), or for the quadratic graph \(K=\psi(r)\) a
quadratic in \(r\) over \(z\). Its quadratic discriminant gives
a true quartic chart after excluding finitely many roots of
the leading coefficient, or both factors of a reducible forecast.
If this is a smooth genus-one curve with Jacobian \(j\) from
a fixed finite list avoiding \(0,1728\), §§1–2 show that there
are only \(M^\eta\) actual \(r\)'s per forecast, independent
of the arbitrary anchored changes of its coefficients. The
original exact ratio selector then gives
\(O_\eta(M^\eta(1+J)n^3)\) for \(J\) such forecasts. The affine
degenerate cases use the already separate ratio or cofactor
selectors. For fixed conics not varied with height, a smooth
quartic of any \(j\) with a rational point already has a fixed
Mordell-Weil lattice, so the same conclusion follows without
the twist lemma.

For the quadratic graph \(\psi(r)=b_2r^2+b_1r+b_0\), \(b_2\ne0\),
the exact discriminant in \(r\) is
\[
 \Delta(z)=(b_1^2-4b_2b_0)D(z)^2
            +(4b_2(3z+1)-2b_1)D(z)+1 .
 \tag{4}
\]
The choice \(b_1^2-4b_2b_0\ne0\) makes this a genuine quartic.
Suppose it is singular, meaning it has a repeated complex root.
The actual supported-denominator lemma for quadratic graphs
[proved separately](pure-secant-quadratic-graph-pole-charts.md)
gives only \(M^\eta\) possibilities for the reduced denominator
of \(z\) on any fixed supplied forecast. Write
\(\Delta(z)=H_0(z)^2 J_0(z)\) over \(\mathbb Q\), with \(J_0\)
squarefree, including its rational scalar. The squarefree part
has degree zero or two. The degree-zero square scalar case
cannot occur: \(\Delta\equiv1\bmod D\), and since \(D\) is
irreducible, a putative rational square root of degree two
must be of the form \(\lambda D\pm1\). Its square cannot
give the nonzero \(z D\) coefficient in (4). A nonsquare
scalar has no rational points away from the bounded zeros.
Thus only the squarefree quadratic needs attention.

Fix a supplied denominator \(b>0\) of \(z=A'/b\), and clear the
fixed denominators of \(J_0(A'/b)\) by a square. This makes its
square root an integer whenever it is rational. Completing
the square in \(A'\) now gives a genuine binary norm with
nonzero discriminant on its right, and the uniform bounded-height
binary norm count gives \(O(M^\eta)\) such actual \(A'\), including
split and indefinite norms. The remaining \(r\) has bounded
algebraic multiplicity in (3)–(4), so the true adaptive ratio
cut again applies. Rational factoring and denominators of the
fixed-degree quartic have polynomial height.

A singular genuine *cubic* discriminant in (4) can instead leave
a squarefree **linear** polynomial, and that one-place rational
case is not covered by this norm argument. Neither this singular
quartic result nor the fixed-j twist estimate controls a general
smooth quartic with unrestricted moving \(j\).
