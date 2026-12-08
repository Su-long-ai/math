# The second true cubic boundary in the five-root cofactor plane

**Scope:** absolute counts for specified, genuinely boundary-containing polynomial forecasts; the unrestricted eighth moment is still open. This supplements the main five-root cofactor-plane bound with surviving polynomials, not a new source of forecasts.

Let \(F(t)=at^3+bt^2+ct+d\) be an integer cubic, \(a\ne0\), on a genuine \(n\)-point integer alphabet of polynomial ambient height \(H\), \(L=H^{o(1)}\). Read one actual opposite quartet, giving the exact level
\[
 S=F(h)-F(z)+F(u)-F(v)\ne0,
\]
then read the true physical head \(h\). Let \(q=Q(h,z)\), \(Q_2=Q(u,v)\), \(g=u-v\), with \(Q(x,y)=(F(x)-F(y))/(x-y)\). Only the actual chart \(q Q_2\, g\ne0\), \(F(h)-F(z)\ne0\), is used. Here \(z,u,v\) are still hidden. All exceptional zero-score or zero-level costs are as in the [original headless matching count](https://github.com/Su-long-ai/math/blob/7b38de8dcff2f0907eccbe556d81faf7600e5ae3/notes/support-headless-mixed-cofactor-power-class-price.md).

Set \(P_h=3ah+b\), \(r_h=F'(h)\) and
\[
 \begin{split}
 K_h(X)&=X^3-r_h X^2+P_h S X-aS^2,\\
 J_h(Z)&=S-(h-Z)Q(h,Z),\\
 B_h(Z)&=(2ah+aZ+b)Q(h,Z)-aS .
 \end{split}
\]
The second factor \(B_h\) is as important as \(J_h\). Exactly, over the integers,
\[
 \boxed{K_h(Q(h,Z))=J_h(Z)B_h(Z)},\qquad J_h(z)=g Q_2.                 \tag{1}
\]
Indeed \(q=r_h-P_h(h-z)+a(h-z)^2\). Therefore
\[
 K_h(q)=(S-(h-z)q)\{P_hq-a(S+(h-z)q)\}.
\]
This gives a different divisibility test from simply projecting \(Q_2\) to zero.

## Both cubics and all small coefficient resultants are uniform

For a fixed actual opposite quartet there are only \(L\) physical \(h\) at which either cubic \(J_h\) or \(B_h\) is reducible over \(\mathbb Q\). Both have degree three. For \(J_h\), a rational root \(z_0=m/k\), reduced, has \(k\mid a\), and \(D=kh-m\ne0\) divides the nonzero \(S k^3\). For each \(k,D\), \(F(h)-F(h-D/k)=S\) is a nonconstant quadratic in \(h\). For \(B_h\), a rational root has \(k\mid a^2\), and
\[
              D=(2ah+b)k+am\ne0,\qquad D\mid a S k^3.
\]
For fixed \(k,D\), substitute \(z_0=-2h+(D/k-b)/a\) into \(B_h(z_0)=0\): the linear factor \(2ah+az_0+b=D/k\) is fixed and nonzero, while the cofactor is a quadratic in \(h\) with leading \(3a\ne0\). All the divisor allocations and exceptions are therefore \(L\) per opposite quartet. These exceptional \(h\) cost \(Ln\) rows per quartet by trying the true \(z\) and then reading the nonzero complementary binary score. No exceptional \(h\) is charged as a free variable a second time.

The two irreducible cubics have no common factor: \(B_h-a J_h=P_h Q(h,Z)-2aS\) is a nonzero polynomial of degree at most two, since \(S\ne0\). Also, for any nonzero \(A(X)\) of degree \(<3\),
\[
 \operatorname{Res}(B_h,A(Q(h,Z)))\ne0,\qquad
 \operatorname{Res}(J_h,A(Q(h,Z)))\ne0 .
\]
Indeed a root \(z_0\) of either cubic has degree three. Its \(Q(h,z_0)\) cannot be rational, since \(Q(h,Z)\) is a nonconstant quadratic; it also has degree three. Equivalently both irreducible cubics have the same irreducible cubic cofactor value polynomial \(K_h\). This last equivalence follows from (1), not from any simplicity hypothesis modulo measured primes.

An arbitrary rational polynomial forecast of bounded degree need not be given with a height bound. In the two tests below, if necessary, take the rational coefficient space in the displayed \(K_h\)-adic expansion with the required zero slots imposed. Vanishing at all actual hits is a homogeneous linear system of bounded dimension, with entries of polynomial height because the physical \(Q\)'s, \(P_h,r_h,S\) have polynomial height. Choose one basis vector of its kernel with one coefficient in the required nonzero slot nonzero; bounded minors give a polynomial-height integral representative. Thus the nonzero resultants used below can always be taken of polynomial height without reducing the hit set.

## Two paid families, including actual boundary-containing cubics

Expand the given polynomial uniquely by Euclidean division in the first variable:
\[
             P(X,Y)=\sum_{i,j\ge0} a_{ij}(X)K_h(X)^iY^j,\qquad
                         \deg a_{ij}<3 .
\]
Ignore literal common \(Y\) factors. Remove any literal common \(K_h^i\) factors after paying \(K_h(q)=0\), which costs at most three \(z\) for this \(h\) since \(J_h(z)=gQ_2\ne0\). The following tests are separate.

**A. One term at the lowest \(K_h\)-index.** Suppose the lowest remaining \(i\) is zero and the nonzero \(i=0\) row has just one \(j\). At any actual hit \(P(q,Q_2)=0\), (1) implies
\[
                    B_h(z)\mid a_{0j}(q)Q_2^j .
\]
By \(Q_2\mid J_h(z)\), the right side divides \(a_{0j}(q)J_h(z)^j\) as an integer. The latter polynomial in \(z\) is coprime to \(B_h\); hence \(B_h(z)\) divides a single nonzero integer resultant of polynomial height (equivalently use the integral Bézout identity). Enumerate its signed divisors, read \(z\) from the nonconstant cubic \(B_h\), and then read the last exact nonzero chord. This gives \(L\) physical completions for each true \(h\) and opposite quartet, and \(Ln^5\) globally. In particular it covers the arbitrary-degree forecasts
\[
           P(X,Y)=K_h(X)A(X,Y)+Y^jB(X)
\]
whenever the remainder of \(B(X)\) modulo \(K_h\) is nonzero. It applies to \(P=a_0K_h+Y^{j+1}R_j(X)\) with real boundary cubic \(P(X,0)=a_0K_h\), \(a_0\ne0\), no matter how many invisible terms appear in \(A\).

**B. One term on the minimal \(i+j\) diagonal.** Suppose \(m=\min\{i+j:a_{ij}\ne0\}\) is attained only at \((i_0,j_0)\). Divide the actual equality by \(Q_2^m\) and use \(K_h(q)=gQ_2 B_h(z)\). Then
\[
                 Q_2\mid a_{i_0j_0}(q)\{g B_h(z)\}^{i_0}.           \tag{2}
\]
Every prime in this divisibility outside the two resultants with \(J_h\) (and \(6a\)) must divide the **true companion gap** \(g\). Such a prime divides both \(F'(u),F'(v)\) since \(g=0\bmod p\) and \(Q_2=0\bmod p\). In a regular least uniform affine-height example [the paired critical gcd pruning](https://github.com/Su-long-ai/math/blob/27a5323af934b3cf1fa7c61b6b4cd29b6a136a08/checkpoints/original-uniform-general-cubic-critical-denominator-descent.md) makes the product of these remaining distinct primes \(\le n^\epsilon\) for any fixed small \(\epsilon>0\), with the specified power-small exception. The analogous pure least-height cut follows from the true two-endpoint gcd outside 3. This is a restriction on their **radical**, not on the whole removed prime powers.

Thus after each actual opposite quartet and \(h\), enumerate the remaining radical in at most \(n^\epsilon\) ways, and then the entire supported integer \(Q_2\) in \(L\) ways (including all exponents at early/bad primes). The exact Eisenstein norm headlessly reads \((u,v)\), and their exact score reads \(z\) using the original level and \(h\). The total regular hit bound is \(Ln^{5+\epsilon}\), negligible for any fixed excess with \(\epsilon\) small enough. If \(i_0=0\), (2) allows no gap-dependent leftover support and the \(Ln^5\) count is unconditional. A genuine cubic family newly covered even with several nonzero \(Y\) powers is
\[
               a_0 K_h(X)+Y^2(c_1X+c_0+c_2Y),\qquad a_0\ne0.
\]
Neither test silently prices the tied cubic \(a_0K_h+YB_0(X)+Y^2 B_1(X)+b_2Y^3\) with \(B_0\ne0\) and another nonzero \(Y\) power.

## Independent ordinary three-pair identity, not a global projective decoder

For four *physical* integer variables \(x,y,z,w\), put \(s_1=x+y+z+w\) and \(s_2=xy+xz+xw+yz+yw+zw\). Then
\[
 \begin{split}
 Q(x,y)Q(z,w)-Q(x,z)Q(y,w)
 &= (x-w)(y-z)(ac-b^2-ab s_1-a^2s_2),\\
 Q(x,y)Q(z,w)-Q(x,w)Q(y,z)
 &= (x-z)(y-w)(ac-b^2-ab s_1-a^2s_2).
 \end{split}
\]
Thus the ratio of the **two exact product differences** reduces to the ordinary raw cross-ratio when defined. An exact nonzero integer value of either difference costs \(L\) per fixed signed level: enumerate its two nonzero raw gap factors and the symmetric quadratic factor by divisors. The two remaining unknown midpoints give a conic whose leading slopes are \(-2\pm\sqrt3\) in the two-midpoint coordinates. The signed score equation has, at infinity, either a cubic with nonzero leading coefficient on one midpoint or with slopes of absolute value one, or a genuine diagonal quadratic when both pairs have opposite signs. In the latter case the two fixed nonzero raw gaps give rational nonzero quadratic coefficients; the squared conic slopes \(7\pm4\sqrt3\) are not rational. Thus the two curves have no common point at infinity, so no common component and only bounded affine intersections. This pays an independently specified **integer difference**, not its ratio or the set of differences generated by the energy.

There is a checkable obstruction to one tempting raw cross-ratio shortcut. In the usual physical parametrization with actual anchor \(x\), \(u=y-x,\ v=z-x,\ t=w-x\),
\[
        \frac{p}{q}=\frac{t(u-v)}{v(u-t)},\qquad
        t=\frac{g p A B}{q A+(p-q)B},\quad
                    u=gA,\ v=gB,\ (A,B)=1 .
\]
The exact signed level is divisible by \(\gcd(g,t)\) on the balanced chart, not necessarily by \(g=\gcd(u,v)\); for instance \(x=0,y=6,z=10,w=15\) for \(F=Z^3\), with signed sum \(0+216-1000-3375=-4159\). Let \(d=\gcd(g,t)\). The denominator in the displayed formula has the form \((g/d)k\) with \(k\mid p q(p-q)\), but \(g/d\) remains unfixed. This is a genuine binary-quadratic parameter obstruction, not a purported headless cross-ratio proof.

[Exact script](https://github.com/Su-long-ai/math/blob/72ce40545ee9ae0f1d73602d87c6cc8b53d51938/experiments/check-cofactor-boundary-second-factor.js): 87,000 literal split cubic identities; 59,952 actual two-chord lowest-diagonal substitutions; 198,000 physical three-pair difference and projective tests, including 28,297 failures of the improper two-gap gcd assertion. Checks do not supply a genuine forecast or close the tied branch.
