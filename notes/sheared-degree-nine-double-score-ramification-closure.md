# Double score ramification closes by two semistable genus obstructions

For a genuine large-centroid one-place pure genus-one score
curve of degree nine, with pole orders \((6,8,9)\) of
\((s,z,t)\), fix a native prime \(p\asymp M^{1/4}\) at which
\(v_p(L)=2\). Assume the actual signed roots and \(s,t\) are
\(p\)-units. At a fixed actual source the whole **true
coordinatewise** \(p^2\) matching cell has \(O(1)\) actual
partners on the chart. No small coefficient height, good
chart reduction, or light residue row is assumed.

There is a weighted local determinant except in a forced
higher-contact cone reduction. For its contact order five
the one-place boundary divisor forces a cycle in an
already elliptic special fibre. For order six, an additional
graph projection sees a second positive-genus component.
These are obstructions on the normalized stable source,
not an inference from the arithmetic genus of the image.

## 1. Setup and the local determinant cases

Use the verified notation of the
[simple-score-ramification proof](sheared-degree-nine-simple-score-ramification-determinant.md).
At the true source \((s_0,z_0,t_0)\), set \(S=s/s_0=1+u\),
\(a=z/s=a_0+v\), \(b=t/s\), \(\lambda=4L/s_0^3\).
After multiplying by a rational scalar, the section is
\(p\)-primitive with coefficients in \(\mathbb Z_p\).
With powers of the unit \(s_0\) incorporated in coefficients,
the exact equations are
\[
 4a^3+3b^2+1=\lambda S^{-3},\qquad
 \Phi=A_3 S^3+S^2 Q(1,a,b)+S L_1(1,a,b)+d.               \tag{1}
\]
Here \(Q,L_1\) are homogeneous of degrees two and one
before their first entry is fixed at 1. All matches have
\(u,v\in p^2\mathbb Z_p\). The score solves \(b\) by an
integral formal series on the unit source branch.

If the reduced local section has multiplicity at most four,
[ordinary formal division](sheared-degree-nine-native-fixed-prime-determinant.md)
already gives the fixed-cell bound. Otherwise the elementary
radial/angle calculation of the simple-ramification proof
shows \(A_3,L_1,d\equiv0\bmod p\), and the remaining
nonzero homogeneous conic \(\bar Q\) has contact of order
\(\mu=5\) or 6 with the smooth Fermat plane cubic at the
source direction \(R\). There are no higher orders by
Bézout. This unit direction is nonflex, by the diagonal
tangent quadratic argument in the linked proof, so
the conic is smooth and \(\partial_b Q\) is a unit.

Let \(b_0(a)\) be the exact local integral cone branch
\(4a^3+3b_0^2+1=0\) with the source residue. Because here
\(v_p(\lambda)=2\),
\[
 b=b_0(a)+\frac{\lambda S^{-3}}{6 b_0(a)}\pmod{p^4}.
                                                               \tag{2}
\]
Modulo \(p^2\), the pure radial row of \(\Phi\) is a
polynomial of degree at most three in \(S\).
For a fixed positive angular degree \(j\), its radial
coefficient polynomial modulo \(p^2\) is
\(S^2 Q_j+S\ell_j\), where \(Q_j,\ell_j\) are coefficients
of the reduced-to-cone expressions \(Q(1,a,b_0(a))\),
\(L_1(1,a,b_0(a))\). The \(u^4 v^0\) coefficient is
exactly at depth two: (2) gives its unique contribution
at this depth as \(\lambda\,\partial_b Q/(6b_0)\), from
\([u^4](1+u)^{-1}=1\). The correction involving \(L_1\)
has depth at least three.

Adjoin a root with valuation \(1/12\), and scale
\(v=p^{5/12}V\) in the valuation argument. Angular degrees
\(\ge5\) have depth \(>2\), regardless of their coefficients.
Degrees 3 and 4 have depth \(>2\) because their original
coefficients are all divisible by \(p\). There is a radial
coefficient of depth at most two by the \(u^4\) check.

* If the radial minimum depth is one, it is strictly smallest
  and the normalized reduction is a nonzero pure radial
  polynomial of degree at most three, hence order at most
  three at \(u=0\).
* If the radial minimum is two and there is a depth-one
  term of angular degree \(j=1\) or \(2\), the first such
  angular degree wins with depth \(1+5j/12\). Its
  normalized reduction is \(V^j(S^2\bar Q_j+S\bar\ell_j)\),
  with \(\bar Q_j,\bar\ell_j\) the corresponding first-layer
  coefficients after division by \(p\). The nonzero radial
  factor has order at most one at \(S=1\). The total
  order is at most \(j+1\le3\).
* Otherwise all coefficients in radial degrees at
  \(j=0,1,2\) are divisible by \(p^2\). The minimum
  weighted depth is two, only the pure radial row
  survives at that depth, and its order is at most four
  by (2).

Whenever the resulting order is at most three, change the
two extension coordinates by an integral invertible linear
map if necessary and apply formal Weierstrass division in a
distinguished direction. Both coordinates retain depth
at least \(19/12\) at every actual match. The
\(h\)-row valuation bound is at least
\((19/12)h^2/(2\cdot 3)-O(h)\), by the same monomial
remainder argument as the simple-ramification proof.
Multiplying by \(\log_M p=1/4+O(1/\log M)\) beats the
ambient archimedean degree sum \(h^2/18+O(h)\), since
\(19/288>1/18\). Thus these cells contain \(O(1)\) points.

It remains only to rule out the normalized radial order
four in the last case. The depth-two radial expression
times \(S\) is a polynomial of degree at most four with
nonzero constant coefficient from (2). Radial order four
at \(S=1\) forces the identity over the residue field
\[
       \overline{S\,\Phi(u,0)/p^2}=\kappa(S-1)^4,
                    \qquad \kappa\ne0.                  \tag{3}
\]
The depth-zero/one radial vanishings also imply \(v_p(d)\ge2\):
modulo \(p^2\) the \(S^3,S^2,S,1\) coefficients cannot
cancel one another identically.

## 2. Good ambient score model and a stable source

Choose \(\tau^3=L\) in a finite \(p\)-adic extension.
Replacing the projective homogeneous coordinate \(T\) by
\(T'=\tau T\) identifies the generic score with the good
smooth Fermat cubic surface \(S_1\); \(v_p(\tau)=2/3\).
Write \(D_\infty=\{T'=0\}\cap S_1\). Up to the harmless
unit normalizations of (1), the transformed homogeneous
section has terms of valuations
\[
 \begin{array}{c|c}
   \text{term}&\text{lower coefficient valuation}\\ \hline
   \tau^3 A_3 s^3&3\\
   \tau^2 T' Q(s,z,t)&4/3\quad\text{(exact on the conic)}\\
   \tau T'^2 L_1(s,z,t)&5/3\\
   T'^3 d&2
 \end{array}
\]
after (3), so its primitive reduction is exactly
\(T'\bar Q\). The flat image closure is the Cartier
section cut by this polynomial on the good score
model: it is primitive, and modulo the uniformizer
it is not a zero divisor on the integral special
score surface. Its special support is the union of
\(D_\infty\) and the residual plane-conic pullback.

We use the valuative reduction of stable maps to a
projective target in mixed characteristic
([Abramovich–Oort, Theorem 2.8](https://arxiv.org/abs/math/9808074)).
The pointed normalization with its unique pole \(O\)
is stable as a map because it is generically birational.
It has after finite extension a connected nodal
semistable source of arithmetic genus one with the
marked section smooth, and a proper map to the
projective target. Its proper image contains the
flat closure of the generic image. When needed,
resolve total-space nodes \(xy=\pi^j\) to obtain a
regular semistable source with reduced special
fibre, adding only contracted rational chains.
The zero divisor of \(T'\) on the generic normalization
is exactly \(9O\).

## 3. Order-five conic contact is incompatible with one place

If the conic contact is exactly five at \(R\), its
intersection divisor on the smooth Fermat boundary
has pattern \((5,1)\), at two distinct points \(R,R'\).
The residual degree-six curve \(B=\{\bar Q=0\}\cap S_1\)
is the cyclic degree-three cover of the smooth conic
given by the cube root of the score form. It is
geometrically irreducible, with just these two
ramified branches; on its normalization \(T'\)
vanishes at the two points with orders 5 and 1.
These are the normalized orders because \(T'^3\)
has respective orders 5 and 1 on the conic base.
Its normalization is rational by Riemann–Hurwitz.

In the semistable source, some component dominates
each of \(D_\infty\) and \(B\) by properness and flat
closure. The total degree of the pullback of the
hyperplane bundle is 9, and the two image degrees
are 3 and 6. Thus each is dominated by exactly one
component, say \(E_D,E_B\), each with generic degree
one, and all other components are contracted.
Since \(E_D\) has normalization genus one, the
dual graph is a tree and all other normalization
genera are zero. In particular \(E_B\) is smooth
on the regular semistable model.

Write the divisor of the pulled-back section as
\[
                      9\overline O+\sum_i a_i E_i .
\]
Here \(a_B=0\), and the coefficients on components
mapping into \(D_\infty\) are positive. Neither zero of
\(T'\) on \(E_B\) can be the marked point \(\overline O\),
since its order would be at least 9. Each must
therefore be a node adjacent to a component with
positive \(a_i\), whose order is exactly 5 or 1
respectively (the intersection is transverse on the
regular model). Deleting \(E_B\) from the tree separates
these two branches. At least one branch contains no
\(E_D\), hence consists only of contracted components.

Sum the intersection of the displayed divisor with
the components of that branch. The degree is zero
because every component is contracted. The special
fibre is reduced and principal, so the internal
edge terms cancel, and the only external edge to
\(E_B\) contributes \(-a_i\) at the adjacent node.
The horizontal contribution is 9 if the marked
section lies in this branch and 0 otherwise. This
gives \(a_i=0\) or 9, contradicting its order 1 or 5.

## 4. Order-six contact creates another positive-genus component

Assume contact order six at \(R\). The last local
case in §1 also forces \(L_1\) to have all coefficients
at depth at least two. In fact modulo \(p^2\)
equation (2) reduces to the cone branch. The
\(j=0\) radial identity gives \(\ell_0\equiv0\bmod p^2\).
For \(j=1,2\), evaluate and differentiate
\(S^2 Q_j+S\ell_j\) at \(S=1\); the resulting
two-by-two system gives
\(\ell_j,Q_j\equiv0\bmod p^2\). The plane line
\(L_1/p\bmod p\) therefore vanishes to order at least
three on the cubic at the nonflex direction. It must
be identically zero, which proves the depth assertion.

Take \(\pi^3=p\) in a field containing \(\tau\). On
the true score chart replace \(v=\pi V\). Divide
\(\Phi\) by \(p^2 S^2\) and reduce. Angular terms of
degree 1 and 2 have depth \(>2\) by assumption.
At degrees 3 through 5 they have depth at least
\(1+j/3\), as the reduced contact is six; only
degree 3 can survive, and its coefficient comes
solely from \(Q_3/p\) since \(L_1/p\equiv0\).
Degree 6 survives with unit coefficient, and
degrees \(>6\) vanish after division. The radial
term is exactly (3) divided by \(S^3\). After
rescaling by the leading unit, the residue equation is
\[
                    V^6+cV^3+k\frac{(S-1)^4}{S^3}=0,
                               \qquad k\ne0.              \tag{4}
\]

This is a reduction of a genuine flat **graph** chart,
not just an analytic divisor in a formal disc. Work
over a discrete valuation ring containing \(\pi,\tau\);
one can take an unramified extension over the
\(\pi\)-extension to adjoin the cube root of \(L/p^2\).
Use the projective target
\(S_1\times\mathbb P^1_S\times\mathbb P^1_V\).
On the generic image the extra rational functions
\(S,V\) are the indicated physical ratios. In the patch
\(S\ne0,\infty\), \(V\) finite and homogeneous \(s\)
a unit on \(S_1\), set
\[
              a=a_0+\pi V,\qquad w=T'/s=\tau/(s_0 S).
\]
The score equation in \(b\) is the first equation of
(1) after this substitution; keep the branch with
\(b+b_0(a_0)\) a unit. The square root expansion for
\(b/b_0(a_0)\) modulo \(\pi^7\) is a finite polynomial
in \(V,S,S^{-1}\) with integral coefficients: its
square differs from the exact score expression by
\(O(\pi^7)\), and the sum of the actual and
truncated roots is a unit on the chosen patch.
Thus the division of \(\Phi\) by \(p^2=\pi^6\) is
integral in this coordinate ring, with (4) its
nonzero special equation (up to the unit \(S^2\)).
The residue score patch after choosing the branch
has integral coordinate ring in \(S,V\), so this
primitive quotient is flat over the valuation ring.
Indeed reduction by the uniformizer makes a
nonzero divisor, which gives cancellation of the
uniformizer in the quotient. Its generic fibre
is the actual graph on this patch, so every
irreducible component of (4) lies in the closure
of the actual graph. The projection of each such
component to \(S_1\) is the boundary point \(R\).

Every geometric component of (4) has positive
normalization genus. If \(c=0\) it is the connected
degree-six Kummer cover of the \(S\)-line; its
function has orders 4, \(-3\), \(-1\) at \(1,0,\infty\).
The respective ramification contributions are
\(6-\gcd(6,4)=4\), 3 and 5, hence genus one.
Connectedness follows from the orders excluding both
a square and a cube. If \(c\ne0\), each component
dominates the quadratic function field of
\[
               Y^2+cY+k(S-1)^4/S^3=0,\qquad Y=V^3 .
\]
The discriminant has odd poles at zero and infinity.
Its zeros come from setting \((S-1)^4/S^3\) equal
to a nonzero constant. The derivative of this
rational function is \((S-1)^3(S+3)/S^4\), so at
most one of the four zeros is double and none
is of higher multiplicity, for \(p>3\). There are
therefore at least two simple zeros as well as
the two odd poles. The quadratic field is
connected and has genus at least one. Thus no
component dominating it can be rational.

Now the proper graph closure projects onto the
original flat \(S_1\)-image closure, because its
proper image contains the generic image. A
semistable stable source mapping to the projective
graph target consequently has a component
dominating \(D_\infty\), which has genus one, and
a component dominating a positive-genus component
of (4) over \(R\). They are distinct: the latter
maps to the point \(R\) on \(S_1\). Neither can have
rational normalization, by Lüroth (even if the
special map were inseparable). This contradicts
arithmetic genus one. The last radial order-four
possibility is excluded for both contact orders.

## 5. Actual marked consequence

The bounded fixed-cell result therefore holds throughout
\(v_p(L)=2\). After selecting the shared chart from
the bounded list through an actual nonexceptional
first triple, these primes attach to the nonzero exact
level \(L\) by divisors. The usual \(O(n^2)\) exceptional
source set is handled by the fixed-score \(O_\eta(M^\eta n)\)
partner bound and prime divisors of nonzero actual gaps.
Thus this absolute marked subclass costs
\(O_\eta(M^\eta n^3)\), without any additional light-row
hypothesis. Combined with
[valuation one](sheared-degree-nine-simple-score-ramification-determinant.md)
and the [cubic-modulus average](sheared-degree-nine-cubic-modulus-large-sieve.md),
all genuinely score-ramified primes in the large-centroid
degree-nine shared chart are paid at critical density.
The generic freely varying score-unit good-prime problem
at arbitrary height is not addressed here.
