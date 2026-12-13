# Degree-three and degree-five strata, and disconnected plane heads

This is a continuation of the
[bounded supplied-surface divisor reduction](original-bounded-four-head-surface-divisor.md).
It operates on actual four-score weights \(r_h\) and assumes a supplied
surface per actual score. It proves no scalar moment and does not yet
pay the connected-quadric stratum.

Keep the notation \(d\) for the class \(dH_{\rm hyp}\) of the rational
surface \(W\) inside the smooth four-root cubic \(X_h\), distinct from the
geometric curve degrees \(d_i\in\{3,6\}\). For each head's Stein count
\(b_i\), its base multiplicity \(v_i\), and the fixed Fermat curve
\(B_i=\{x_i=t=0\}\cap X_h\), we have
\[
       3(d-v_i)=b_i d_i,\qquad d\ge\sum_i v_i,\qquad
       b_i\le3\ (d_i=3),\quad b_i\le2\ (d_i=6).
 \tag{1}
\]
All coordinate pairs are algebraically independent in the uncharged
stratum, since a bounded degree true pair projection costs \(Ln\) actual
pairs per \(h\), each with a complementary binary divisor bound.
Degree-three fibres here are smooth plane sections and degree-six
fibres are quadric sections by the rational Picard statement and
generic absolute factor transfer.

We use this elementary observation repeatedly. If the boundary divisor
of the movable fibres at a head has a support independent of the
head parameter \(x_i\), the geometric monodromy fixes each support point
on the constant Fermat curve over \(\mathbb C\). The boundary divisors of
all \(b_i\) conjugate components are therefore equal. Their sum is a
\(b_i\)-fold divisor, not just a divisor of degree a multiple of \(b_i\).
The intersection with the boundary is proper for those movable
components (they have actual affine generic parts). The line
\(x_j=0\) on \(B_i\), \(j\ne i\), cuts three reduced points; the three
sets obtained from the three \(j\)'s are pairwise disjoint.

## 1. All \(d=3\) surfaces

If all four heads are plane heads, the corrected four-pencil argument
already pays them. Otherwise a sextic head \(i\) has \(b_i=1,v_i=1\)
by (1). There is some head \(j\) with \(v_j=0\) because
\(\sum v_i\le3\). That head is a plane head with \(b_j=3\). The
restriction of the degree-three defining form \(P_3\) at infinity
vanishes along \(B_i\), so is divisible by \(x_i\) in the infinity
cubic coordinate ring. Its further restriction to \(B_j\) is nonzero
because \(v_j=0\), and independent of \(x_j\). On \(B_j\) it has the
sum of the three equal boundary divisors of the moving plane cubics.
In particular the one plane's line at infinity contains the three
distinct points cut by \(x_i=0\) on \(B_j\), so its line is precisely
\(x_i=0\). Hence each generic plane at this head is \(x_i=\) a constant
on its own branch. This makes \(x_i,x_j\) algebraically dependent, and
the true pair argument pays the case.

## 2. All \(d=5\) surfaces

Here \(9d\le\sum_i b_i d_i\) allows only four doubled sextic heads
with \(v=(1,1,1,1)\), or three doubled sextic heads with \(v=1\)
and one tripled plane head with \(v=2\). Indeed each term is at most
12, and the only lower possibilities reaching the sum 45 are one
term 9 and three terms 12. The infinity restriction of \(P_5\)
is therefore, respectively, \(x_1x_2x_3x_4 L\) or
\(c x_i x_j x_k x_\ell^2\) with \(\ell\) the plane head:
after removing the indicated coordinate hyperplane divisors on the
smooth cubic surface at infinity, the remaining section has class
one hyperplane or zero. \(L\) is a nonzero linear form. The identities
are modulo the Fermat equation, so choose them as polynomial
representatives for the infinity part.

Pick a sextic head \(i\) for which its first derivative in \(x_i\)
on \(B_i\) is not zero. Such a head exists: in the all-sextic case
at most one restriction \(L|_{x_i=0}\) is identically zero, and in
the other case each sextic head works. In local normal parameters
\((x_i,t)\) the degree-one initial part along \(B_i\) is
\(x_i A_i+t C_i\), with
\[
       A_i=yzw L_i\quad\hbox{or}\quad A_i=yzw^2
\]
after permuting the other raw coordinates. These terms are well
defined on \(B_i\), since the first derivatives of the ambient
cubic in those two normal directions vanish there.

If the ratio \(-C_i/A_i\) were constant, substituting \(x_i=x t\)
and removing the fixed \(t\) would give the movable fibre boundary
\((x-c_0)A_i\) on \(B_i\). The monodromy observation now demands an
even divisor, since the moving fibre comprises two conjugate
quadric sections. But in \(yzw L_i\) the nine odd points from
\(yzw\) can gain at most three total zeros from \(L_i\); in \(yzw^2\)
six simple points remain. Neither divisor is even. Therefore the
first normal ratio is nonconstant.

As in the [independent quadratic-base and raw-energy reduction](https://github.com/Su-long-ai/math/blob/c4aa383eca831d79a9bc15c30a990cf95d7010e1/notes/original-quadratic-double-anchor-and-four-head-divisors.md), blowing
up \(B_i\) gives a curve birational to \(B_i\) lying in the strict
transform of \(W\) with actual head function \(x=-C_i/A_i\).
It maps dominantly to the smooth projective Stein base of degree
two over the head line. Thus that base has genus at most one. If
genus one, the rational map from the Fermat elliptic curve sends a
rational point to a rational point and is a translated isogeny
over \(\mathbb Q\). The fixed Fermat curve has rank zero (also
immediate from Fermat for cubes), so the genus-one base has
uniformly bounded rational points by the rational torsion theorem.
Its rational head anchors and hence its actual marks are paid.
If genus zero, the rational point makes the base a rational curve.
The degree-two covers with two finite branch places give the
Pell/divisor case; those ramified over infinity are the
square-affine polynomial anchor profiles treated by the PTE
line's raw-energy payment. The latter application has sufficient
richness: at critical height a degree-six fibre has \(Ln^{1/3}\)
true words by the affine curve bound; marked \(Ln^{1+\delta}\)
words per relevant \(h\) thus force at least \(n^{2/3+\delta-o(1)}\)
distinct true anchors, above the square-affine overlap threshold.
The cited quadratic-profile proof supplies this final arithmetic
payment. The geometric reduction above did not use its estimates.

## 3. A \(d=2\) head with two plane components

Suppose \(d=2\), \(b_i=2,d_i=3,v_i=0\) at a head \(x=x_i\).
Its boundary does not depend on \(x\); the two plane sections
therefore have the same fixed leading linear direction \(\ell\)
in the remaining three variables. Their product gives the
quadric cut in the cubic surface, up to a nonzero scalar. The
restriction map for degree-two forms has zero kernel, because
the surface equation has degree three. Consequently the actual
global row is of the form \(Q_h(x,\ell(u))=0\) for a polynomial
of total degree at most two. Normalize \(D\), the coefficients
of \(\ell\), by its first nonzero component. If \(D\) has one
nonzero component this is a paid dependency of a raw pair.
With two active entries the same drawing below applies using the
joint norm of [the mixed binary calculation, §4](../notes/support-astra63-separable-cubic-mixed-pencil.md)
with the unused raw root as spectator; the bound is again $Ln^3$.

When all three entries of \(D\) are nonzero, use the repaired
[direction-split second crossing](original-signed-four-pencils.md#2-affine-hyperplanes-the-direction-separated-crossing).
The only modification is that for fixed \(h,D\) the coefficient
chart is now the image of the degree-two equation in \((x,u)\)
under \((x,u)\mapsto(K,u)=(h-g(x),u)\), of bounded degree rather
than a single parametrized graph. The map is finite on the
affine variety since \(x\) satisfies the monic head equation.
Use its bounded number of curve components, and discard any
constant-head components by the binary divisor bound. Two marked
distinct \(K\)'s still have subpower pair codegree from the
nonzero true difference of their head scores. A repeated chart
still supports \(O(n^2)\) true ternary words: its nonzero
polynomial relation remains nonzero after substituting
\((K,u)=(\sum g(u_j),D\cdot u)\). These two substituted
polynomials are algebraically independent, since their Jacobian
vectors are not everywhere proportional (a nonconstant cubic's
derivative on one independent coordinate cannot be proportional to
the derivative on another). With the same joint \((1,3)\) norm
\(\sum_K\sum_u r_{K,D}(u)^2\ll Ln^3\), rich-direction counts and
the crossing exponents are unchanged. Thus this entire head
type is paid without a separate genus or quadratic-profile
assumption.

The remaining quadric case can therefore be taken to have
geometrically connected sextic heads, with any remaining plane
heads connected as well. The fully connected sextic case is not
paid by the arguments above.
