# Raw native gap ratio: full rational-curve and one-sided boundary payments

This concerns actual physical quartet rows and their true rational slope, not a free modular receiver or a newly attached prime. For fixed nonzero integer $C$, write
\[
 U=f(a)-f(y),\quad U-C=f(A)-f(Z),\quad j=a-y,\quad r=A-Z,\quad \lambda=j/r.
\]
Here $a,y,A,Z$ are actual ordered roots from the size-$n$ dictionary of height $M$, and $f(X)=X^3+\kappa X$ for fixed integral $\kappa$. Exclude the already-paid zero chord scores $U=0,C$ and zero gaps. Set $L=M^{o(1)}$ throughout (in each use $\ll_{D,\epsilon}M^\epsilon$). More general fixed integral cubics work with the evident nonzero cubic leading coefficient.

**Theorem.** Let $F(U,\lambda)$ be a nonzero plane equation of fixed bounded degree (arbitrary complex coefficients and chosen with knowledge of $C$). Each of the following classes of its irreducible components supports at most $Ln$ actual rows:

1. Components with rational normalization (in particular every line, conic and singular geometrically integral cubic).
2. With the slope homogenized as $F(U;u,v)$, any component with $F(C;1,0)\ne0$ or $F(0;0,1)\ne0$.
3. More generally, at the local chart $(U,\lambda^{-1})=(C,0)$, if the lowest nonzero homogeneous part is a nonzero multiple of $(\lambda^{-1})^k$, the component is paid; symmetrically at $(U,\lambda)=(0,0)$ for lowest homogeneous part a nonzero multiple of $\lambda^k$.

For a bounded number of such components per $C$ this yields the true original eighth-moment count $\ll Ln^5$ for octets with either one of the two complete rows in the specified class. No native names, extra CRT hypotheses, or probabilistic change of weights are used; a lag-bank divisor mark multiplies this count by at most $O(1)$ for a fixed polynomial bank scale and nonzero lag. The result also holds for separate coefficient choices by a fixed whole opposite row, provided each resulting curve satisfies the same component gates. This is distinct from the ordinary difference $j-r$ receiver, which does not need the rational-normalization or boundary gate.

## 1. Height, zero scores, and two endpoint divisibilities

If a selected complex geometric irreducible component of degree $e$ contains more than $e^2$ distinct physical rational image points, interpolate degree $\le e$ homogeneous equations at these points. This rational linear system has only one-dimensional kernel: two distinct forms would otherwise share the irreducible component by Bézout. Minors give a primitive rational equation of height $M^{O_D(1)}$, since $[U v:u:v]$ has polynomial height at the actual $U$ and $\lambda=u/v$. Otherwise the component has only $O_D(1)$ image points; a fixed $U$ off $0,C$ has $L$ actual rows by the ordinary separate binary score divisor bound. Geometric components need not be defined over the rationals at the outset. A vertical component fixes $U$, and a horizontal slope component fixes $(u,v)$; both are paid as below.

Use the signed primitive reduction $j=d u,\ r=d v,\ \gcd(|u|,v)=1,\ v>0$. Then
\[
 d\mid C,\qquad u\mid U,\quad v\mid U-C.
\]
Thus the signed $d$ menu is divisor-sized, independent of both heads. Fixing $u$ on that menu fixes $j$. Expose one actual first head $a$ (cost $n$), read $y=a-j$ and the lower score $U-C$, then pay the lower nonzero binary chord by divisors. A fixed $v$ is identical in the other direction. The omitted $U=0,C$ have at most $Ln$ rows even without the plane cut: the zero-score chord has at most $3n$ choices and the other score is a fixed nonzero integer. Our argument never tries to charge a free zero-score binary fibre by $L$.

Reduction modulo $v$ gives $v\mid F(C;1,0)$, since $u$ is a unit at every factor of $v$; modulo $u$, $u\mid F(0;0,1)$. At the first local chart set $x=U-C$ and $z=v/u$. If its initial form is $c z^k$, divide the evaluated equation by $z^k$ in $\mathbb Q_\ell$ for each $\ell\mid v$. Every other term is divisible by $\ell^{v_\ell(v)}$ after division: $v_\ell(x)\ge v_\ell(z)$ and all their total degrees are $\ge k+1$. Hence $v\mid c$. This remains valid for $x=0$ as an evaluation but physical zero scores have separately been removed. The reversed argument works at $(U,\lambda)=(0,0)$. Coefficients in these local charts have polynomial height by the preceding interpolation; there is no summation over unknown prime names.

## 2. Rational normalization, including both endpoint vanishing

After discarding the bounded singular image, there is a smooth rational point on the genus-zero component or else no physical images remain. Use Poulakis, [*Bounds for the minimal solution of genus zero diophantine equations*](https://matwbn.icm.edu.pl/ksiazki/aa/aa86/aa8615.pdf), Theorem 2.3, over $\mathbb Q$, to obtain a rational parametrization of bounded degree and height $M^{O_D(1)}$ (degree one is immediate). Its construction is the birational conic/line reduction followed by conic parametrization, so all smooth rational images lift to rational parameters outside a bounded exceptional image. In lowest terms write the two projective functions in homogeneous coordinates $[b:c]$ of the normalization as
\[
 U=\frac{P(b,c)}{Q(b,c)},\qquad \lambda=\frac{A(b,c)}{B(b,c)}.
\]
Each pair is homogeneous of its own common degree, with bounded-degree coprime members of polynomial coefficient height. Constants are handled separately. Choose primitive integral $b,c$. Each parameter has polynomial height too: a rational root of $P(X,1)-UQ(X,1)$ has numerator and denominator bounded by its leading/trailing nonzero coefficients after a possible factor $X$, and the point at infinity costs only one image.

For coprime binary forms $P,Q$ and primitive $(b,c)$, their integer value gcd divides a fixed nonzero polynomial-height integer, e.g. the product of the two affine resultants in charts $c=1$ and $b=1$. Indeed for each rational prime one chart's dehomogenizing coordinate is a unit, and its integer Bézout identity, homogenized, proves the valuation bound. This applies equally to $A,B$. Integrality of $U$ thus gives a divisor-sized menu for the nonzero integer $Q(b,c)$.

If $Q$ has at least two distinct geometric linear factors, every such value yields at most $L$ actual primitive $(b,c)$. If it splits completely over $\mathbb Q$, fix values of two independent primitive linear factors using the integer factorization of $Q$. Otherwise fix the nonzero value of an integral irreducible factor of degree $k\ge2$, say $G(b,c)$, from the same divisor list, after extracting scalar content. After a bounded fractional-linear chart change if necessary, choose a root $\alpha$ of $G(X,1)$ and its leading coefficient $a_0$. The algebraic integer $a_0b-a_0\alpha c$ has norm $a_0^{k-1}G(b,c)$. A prescribed nonzero polyheight norm gives $L$ possible principal ideals (at most $k$ prime ideals over each rational prime), and $L$ generators in the stated bounded archimedean box: two generators differ by a unit, the ratio has logarithmic height $O_D(\log M)$ by the bounded upper sizes and nonzero norm, and the fixed-degree unit log lattice has a uniform positive separation by Northcott for non-torsion units of bounded degree. Packing in dimension $\le k-1$ is polylogarithmic; the number of bounded-degree roots of unity is bounded. The element determines $b,c$ because $\alpha$ is irrational. This argument requires no fixed splitting field and no unproved class group bound. These finitely many parameter values then cost $L$ actual rows by their true nonzero score.

If $Q$ has a **single geometric root**, it is a power of a rational linear form. A rational linear change of parameter of polynomial height takes that point to infinity. Re-reduce both pairs in the new homogeneous coordinates and take primitive $b,c$ with $c>0$; the new $Q$ is a nonzero scalar times a power of $c$. The same gcd argument now gives only $L$ possible $c$. A further $L$ choices give the signed gcd normalization $e$ for $A(b,c),B(b,c)$, so for fixed $c,e,d$ the actual gap
\[
 j=d A(b,c)/e
\]
is a known polynomial $J(b)$ in the single remaining local parameter $b$, with the correct physical sign in $e$. Also $U=P(b,c)/Q(b,c)$ is a known polynomial $W(b)$. If $J$ is constant, use the fixed-gap payment of §1. Otherwise, for each actual first head $a$, the equation
\[
 W(b)=g_a(J(b)),\qquad g_a(J)=J^3-3aJ^2+(3a^2+\kappa)J
\]
has boundedly many solutions unless identical. It can be identical for at most one $a$, because
\[
 g_a(J)-g_{a'}(J)=3(a-a')J(a+a'-J)
\]
cannot vanish identically for a nonconstant $J$ and $a\ne a'$. For normal $a$, each root reads the real $j$ then $y$ and the nonzero lower binary score. For the exceptional $a$ simply choose the actual mate $y$ from the dictionary and pay the lower binary score. Each menu entry costs $Ln$; the subpower losses compose. This includes polynomial $U(b/c)$, since its homogeneous denominator corresponds to precisely the pole at infinity, not to the absence of a pole.

No special assumption on the values of the slope at the poles is needed. In particular the genuine both-boundary rational curves can be ramified and need not be graphs of $U$ in $\lambda$.

## 3. Ledger and scope

Summing $\ll Ln$ on one shore against the other true roster, whose total mass over $C$ is at most $n^4$, pays $\ll Ln^5$ for the original ordered octets. This applies to masks/weights of modulus $\le1$ as an absolute count, and to an opposite-row-dependent choice of a fixed bounded family of these carriers. It does **not** supply a covering by such carriers, price arbitrary positive-genus curves on which both boundary values vanish, or identify $\lambda\bmod p$ with an exactly supplied $j/r$. A modular interpolation of many rows requires its own actual lifting or height argument; if that interpolation only produces some unknown positive-genus factor through both boundary points, the present statement alone does not remove it.
