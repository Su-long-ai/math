# No rational noncube small-centroid degree-nine polynomial image

Let \(L\ne0\) be noncube in \(\mathbb Q\). There is no geometrically
integral rational degree-nine curve over \(\mathbb Q\) on the pure
triple score surface
\[
                 4z^3+s(3t^2+s^2)=4L
\]
whose normalization has one geometric pole place with pole orders
\((s,z,t)=(3,7,9)\), at the rational flex with
\(s=X+Y,t=X-Y,z=Z\), up to permutation. This excludes all rational
small-centroid nonic polynomial charts, not just cyclic or unsheared
ones. The rational \((6,8,9)\) pattern is not settled. The proof is
independent of the [genus-one small-centroid cut](ramified-one-place-elliptic-global-cut.md).
The [general rational one-place count](bounded-degree-one-place-fermat-triple-cuts.md)
was already available on supplied geometric chart incidences;
this is instead an explicit nonexistence result.

## 1. True cubic section and a cubic trace basis

At noncube score the rational Picard class is rank one, as in the
[degree-six cut](rational-native-sextic-images-excluded.md).
Thus a degree-nine image is cut out on the surface by a cubic
section, of class three times the hyperplane. Its restriction
to \(T=0\) cuts out \(9[1:-1:0]\) on the Fermat cubic, just
like \(s^3\). Subtract a multiple of the score cubic and rescale
to make the affine section have top \(s^3\), with terms of
degree at most two. The monomials \(t^2,tz,z^2,st,sz\) have
distinct pole orders \(18,16,14,12,10\), all above 9, so all
their coefficients vanish successively. The pole-nine \(s^3\)
term forces a nonzero linear \(t\) coefficient. Accordingly
\[
                      t=T_3(s)+b z,\qquad \deg T_3=3.       \tag{1}
\]
The rational sole pole makes the normalization a rational line
with parameter \(u\). Depress its degree-three centroid by
translation, and divide all three physical coordinates by
the same rational leading coefficient \(\sigma\ne0\) of \(s\).
In these normalized coordinates, still writing (1) in the
same form, put
\[
                 s=R=u^3-3ku-h,\qquad H=R+h,\quad C=L/\sigma^3 .
\]
At a root of \(R\), the score is \(z^3=C\), so \(R\) has
no rational root and is irreducible; in particular \(h\ne0\).

The extension \(\mathbb Q(u)/\mathbb Q(R)\) has degree three.
As \(\deg z=7\), it generates that extension: a function in
\(\mathbb Q(R)\) with a pole at infinity has pole order divisible
by three. Its cubic score equation over \(\mathbb Q(R)\) is
therefore its characteristic polynomial. Depress that equation
with \(\zeta=z+b^2R/4\). Its form is \(X^3+\mathcal P X-\mathcal N\),
where
\[
 \begin{split}
   \mathcal P &= (3b/2)R(T_3-b^3R/8),\\
   \mathcal N &= C-3RT_3^2/4-R^3/4+3b^3R^2T_3/8-b^6R^3/32 .
 \end{split}                                                   \tag{2}
\]
Since \(1,u,u^2\) form a polynomial basis over \(\mathbb Q[R]\),
with distinct pole weights modulo three, the trace-free
pole-seven expression is
\(\zeta=A(R)u+B(R)(u^2-2k)\), \(\deg A=2,\deg B\le1\).
Multiplication in that basis gives the exact coefficient and norm
\[
 \begin{split}
   P&=kA^2+HAB+k^2B^2,\qquad \mathcal P=-3P,\\
   N&=H A^3+6k^2 A^2B+3kH AB^2+(H^2-2k^3)B^3=\mathcal N .
 \end{split}                                                   \tag{3}
\]
When \(b\ne0\), eliminating \(T_3\) in (2) gives
\[
 R(N-C)+3P^2/b^2+(3b^2/8)R^2P+(1/4-b^6/256)R^4=0 .          \tag{4}
\]

## 2. Zero shear: exact obstruction modulo two

If \(b=0\), \(P=0\). At \(k\ne0\), the discriminant
\(H^2-4k^3\) of the binary quadratic in \(A,B\) has two
simple geometric roots and is not a square in \(\mathbb Q(R)\);
there is no nontrivial zero. Thus \(k=0\) and \(P=HAB=0\)
forces \(B=0\). Also \(C=h A(0)^3\ne0\).
Write \(R=hX\), \(A(R)=A(0)(1+aX+cX^2)\), \(c\ne0\).
The norm equation in (2) requires
\[
  J(X)-\frac{h^2}{4A(0)^3}X^2,\qquad
        J(X)=\frac{1-(1+X)(1+aX+cX^2)^3}{X},
\]
to be proportional to a square. Divide by its leading
coefficient \(-c^3\) to make a monic square cubic. Its degrees
five, four and three solve the three lower coefficients
linearly; degrees one and zero give equations in \(a,c\)
independent of the free coefficient of \(X^2\).
The exact resultant in \(a\) of the two cleared numerators is,
up to sign,
\[
 2^{36}c^{17}
 (27c^7+1404c^6+5625c^5-102311c^4-853551c^3
                         -1582659c^2-932391c+59049).
\]
The degree-seven factor has odd leading coefficient and
odd value at both residues \(0,1\) modulo 2. Its homogenization
has no projective root modulo 2. Thus it cannot vanish at the
primitive numerator and denominator of a rational \(c\).

## 3. Nonzero shear on a cyclic centroid

Suppose \(b\ne0\), \(k=0\). The top coefficient of \(\mathcal P\)
in (2) is nonzero, so \(B\) is linear. At \(R=0\), \(P=HAB=0\)
and \(N=C\ne0\) force exactly one of \(A(0),B(0)\) to vanish.
Write \(w=\operatorname{lc}(B)/b\ne0\); top cancellation in (4)
gives \(\operatorname{lc}(A)=-3w^2\).
Put \(\kappa=1/4-b^6/256\). At \(R=-h\), \(P=N=0\), so
\(C=\kappa(-h)^3\). Divide (4) by \(H\):
\[
 RA^3+RH B^3+(3H/b^2)A^2B^2+(3b^2/8)R^2AB
                      +\kappa R(R^2-hR+h^2)=0.              \tag{5}
\]
If \(B(0)=0\), write \(B=bwR,\ A=-3w^2(R^2+sR+q)\).
Dividing (5) by \(R\) and comparing degrees five and four
gives \(s=h,\ q=-b^3/(216w^3)\). Degree three then gives
\(b^3w^3h/8=0\), impossible.

If \(A(0)=0\), put \(A=-3w^2R(R+s),B=bw(R+j)\), \(j\ne0\).
Divide (5) by \(R\). Degree five gives \(s=h+2j\).
After division by \(27w^6\) the remaining identity is
\[
 R(R+s)^2 j((j+2h)R+hj)
 +\beta\{8H(R+j)^3-9R^2(R+s)(R+j)\}
 +\kappa'(R^2-hR+h^2)=0,
\]
where \(\beta=b^3/(216w^3),\ \kappa'=\kappa/(27w^6)\).
Degree four gives \(\beta=j(j+2h)\); degree three gives
\(j(2h^2+4hj+j^2)=0\). Thus the rational \(j/h\) would
satisfy \((j/h+2)^2=2\), impossible.

## 4. Nonzero shear on a noncyclic centroid

Now \(b k\ne0\). Both \(A(0),B(0)\ne0\) by \(P(0)=0\)
and \(N(0)=C\ne0\). Rescale the parameter \(u\) by
\(A(0)/B(0)\) and renormalize the common physical leading
coefficient; the transformed \(A(0),B(0)\) then coincide.
Equation (3) gives \(h=-k(1+k)\) and
\(C=k(k-1)^3A(0)^3\). In particular \(k\notin\{0,1,-1\}\).
Write \(a_2=\operatorname{lc}(A)\), with \(b_1\) the coefficient
of \(R\) in \(B\). The leading coefficient of \(P\) is
\(a_2(k a_2+b_1)\ne0\) by (2).
For \(w=(k a_2+b_1)/b\), the top degree-nine score
cancellation gives \(a_2=-3w^2,\ b_1=bw+3kw^2\).
Set \(d=b/w\ne0\) and divide \(A,B\) by \(w^2\). Then
\[
 A_*=-3R^2+aR+c,\quad B_*=(d+3k)R+c,\quad C_*=c^3k(k-1)^3 .
\]
Here \(c\ne0\). Use (3) with \(A_*,B_*,H=R-k(1+k)\)
to define \(P_*,N_*\). The normalized (4) is
\[
 F(R)=8d^2R(N_*-C_*)+24P_*^2+3d^4R^2P_*+8Jd^2R^4=0
\]
for \(J=1/(4w^6)-d^6/256\).
The degree-seven coefficient is
\(72d\{(a-3k(1+k))(d+6k)+6c\}\).
Write \(a=3k(1+k)-6v\); then \(c=(d+6k)v\ne0\).

After these substitutions put \(F_i=[R^i]F\) for \(i=6,5,3,2\),
which do not use \(J\). Let \(Z=dk(k-1)(k+1)v(d+6k)\).
The exact rational unit-ideal identity is
\[
         1\in\langle F_6,F_5,F_3,F_2,\ ZU-1\rangle
                                             \subset\mathbb Q[v,d,k,U].
\]
One may divide the four coefficients by
\(d,d,v(d+6k),v^2(d+6k)^2\), respectively, because
these are invertible after adjoining \(U\).
The linked checker constructs all coefficients from
the exact traces and norms, computes the rational unit
Gröbner basis, and verifies a polynomial combination
equal to 1 by exact lifting. This is not inferred from any
finite-field test. As all factors of \(Z\) are nonzero at
a proposed rational solution, the unit ideal is a contradiction.

[Exact trace, resultant, cyclic coefficients and rational ideal regression](../experiments/rational_native_nonic_small_centroid_checks.py).
