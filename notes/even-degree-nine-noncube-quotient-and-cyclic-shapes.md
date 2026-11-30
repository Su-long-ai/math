# Exact noncube degree-nine quotient and a moving immersive cyclic family

In the actual [even-(t) degree-nine chart](one-place-elliptic-degree-nine-poles-and-cyclic-cut.md#4-a-genuine-projection-constraint-in-the-large-centroid-chart), the noncube (s=0) fibre gives all rational plane quotients by an explicit cubic-field formula. The section identity gives **no additional condition** on those quotient parameters before imposing the squarefree degree-three condition. One cyclic subfamily has a genus-two arithmetic parameter curve at each fixed nonzero score, yet possesses a genuinely varying immersed contact label over the algebraic closure. This distinguishes the arithmetic constraint from an unavailable geometric constant-contact theorem.

## 1. The canonical quotient in the (s=0) cubic field

Let (Linmathbb Q^*) not be a cube and write the actual score relation
[
4z^3+s(3t^2+s^2)=4L,qquad t^2=kappa s^3+Q_2(s,z),quad kappa
e0 .
]
On the canonical rational quotient (s=S(u),z=Z(u)), the orders are (3,4), the leading coefficients agree and the quadratic coefficient of (S) is zero. Let (sigma=-4/(3kappa)) denote their common leading coefficient. Each of the three points with (s=0,z^3=L) in the plane quotient is smooth: the (z) partial derivative of its defining polynomial at such a point is (12z^2). They have three distinct finite inverse parameters. On the cubic field (K=mathbb Q(	heta)), (	heta^3=L), the parameter at the point ((0,	heta)) is therefore
[
 u=A_0	heta+B_0	heta^2,quad
 h=A_0 B_0L,quad j=A_0^3L+B_0^3L^2 ,
]
with (A_0,B_0inmathbb Q) not both zero. There is no constant term in the field expression, because the three conjugate parameters are precisely the roots of the depressed cubic (S/sigma). The minimal polynomial of this nonconstant field element is (C(u)=u^3-3hu-j). Moreover
[
 S=sigma C,qquad
 Z=(u+ell)S+R,qquad
 R=rac{A_0^2u-B_0(u^2-2h)}{A_0^3-B_0^3L}.                    	ag{1}
]
For the last equality, invert the two by two system with rows (u=A_0	heta+B_0	heta^2) and (u^2-2h=B_0^2L	heta+A_0^2	heta^2). The determinant is nonzero by the noncube assumption. The degree-(<3) remainder in dividing (Z) by (S) is precisely that inverse.

It is important not to impose a false additional parameter restriction from the low-degree form of (Q_2). For any (sigma
e0,ellinmathbb Q), let (R=c u^2+d u-2ch) as in (1) and (G=c^2h^2+cdj+d^2h). Reducing (R^3-L) modulo (C), the two nonconstant coefficients are (3cG,3dG). Thus (R^3equiv Lmod C) implies (G=0). Set
[
 {cal P}=(Z^3-L)/S+S^2/4.
]
Eliminate its coefficients in degrees (9,8,7,6) by multiples of (S^3,Z^2,SZ,S^2) respectively. The coefficient of (u^5) left is zero. Then eliminate degrees (4,3) by (Z,S); the coefficients left in degrees (2,1) are (0,3G). The constant is allowed and is all that remains. This is a polynomial division identity in the indicated indeterminates (verified in the regression below). Consequently the true (t^2=-4{cal P}/3) already has the required shape for *all* (1). The new restriction is precisely that this degree-nine polynomial has squarefree part of degree three, and, in the immersive case, the square part is squarefree and coprime to that part.

## 2. Exact cyclic shapes and the true arithmetic obstruction

Specialize (B_0=ell=0), so (A_0
e0). Set (x=A_0s), (T=A_0t),
[
 J=A_0^3L,qquad e=1/(sigma A_0),qquad
 u^3=J+ex,qquad A_0z=u(1+x).
]
Substitution gives (3T^2=-P(x)), with
[
 P(x)=4ex^3+(1+4J+12e)x^2+12(J+e)x+12J+4e.
]
If (P) had three distinct roots, each contributes three odd roots of (P((u^3-J)/e)), except at most one contributes a single odd root at (u=0). It cannot then give the required three finite odd roots. A triple root cannot yield an immersed elliptic image: at a nonzero (u)-root it causes the square and squarefree parts to meet and hence an affine normalization ramification; if the triple root corresponds to (u=0) the genus is not one. Thus a genuinely immersive member has a unique double root (ainmathbb Q). At (a=-1) the two required equations (P(a)=P'(a)=0) give (4J+1=4J-2=0), impossible. For all admissible rational (a) solve the two linear equations to obtain
[
 J=rac{-a(a-2)}{4(a^2+4a+6)},qquad
 e=rac{-3a(a+2)}{4(a+1)^2(a^2+4a+6)}.                    	ag{2}
]
Their determinant is (16(a+1)^2(a^2+4a+6)), nonzero for real (a
e-1).
The simple root is (b=(2-a^2)/(a(a+2))); admissibility requires (a,b) distinct with (J+ea,J+eb) nonzero, independently of the usual (eJ
e0). In particular the exact rational modulus at a fixed (L) is a point of
[
        L A_0^3=rac{-a(a-2)}{4(a^2+4a+6)} .                       	ag{3}
]
This cyclic cubic extension of the (a)-line has four branch points: simple zeros at (0,2); simple poles at the two distinct quadratic roots; infinity is unramified. It is geometrically connected and Riemann--Hurwitz gives genus two. Faltings therefore implies finitely many rational shape points for each *fixed* nonzero rational (L), not a uniform count, not finitely many score cubeclasses, and not enough to pay a weighted average over the actual variable scores.

## 3. Intrinsically variable immersive contact at fixed geometric score

Over an algebraic closure fix any nonzero (L), allow (a) to move and choose (A_0^3=J(a)/L), with (e=e(a)) as in (2). At (a=1) one has (J=1/44), (e=-9/176), (J+ea=-5/176), (J+eb=1/176). Thus the actual source is the normalization of
(t^2=k_0(u^3-U)^2(u^3-V)) with (UV(U-V)k_0
e0). It has genus one. The rank of the differential of the plane parameter map ((S,Z)) is nonzero wherever (u
e0) (because (S'=3sigma u^2)), and at (u=0) it is nonzero at this member since (Z'(0)=S(0)+1/A_0=13/(9A_0)). On the elliptic normalization above roots of (u^3-V), (t) instead has a simple zero and its differential is nonzero. At the pole (z/t) has order one. These facts remain true on a nonempty Zariski open of the parameter curve. The map is birational to its degree-nine image: the cubic and quartic pole degrees make the plane parameter generically recoverable and (t) gives the lift. Its natural contact label from the [log contraction](ramified-one-place-elliptic-global-cut.md) is
[
 lambda=rac{256}{81sigma},qquad
 lambda^3=left(rac{256}{81}ight)^3rac{J(a)e(a)^3}{L},
]
a nonconstant function. Thus a geometric polynomial of bounded degree forcing the true contact label into a finite list at a fixed cubic score cannot hold for the entire immersed even-(t) family. The varying examples are algebraic images; no abundance of bounded rational or integer points is asserted on them, and (3) explicitly makes the rational variation different.

[Exact polynomial and immersion regression](../experiments/even_degree_nine_noncube_shape_checks.py).

## 4. A nonflat contact-divisor coordinate and a uniform chart cap

There is a different arithmetic selector even when the natural
contact label is not constant. Fix the pure score (L
e0) and let
(D_0={t=0}) be its smooth projective plane cubic
(s^3+4z^3=4LT^3), with hyperplane class (H). Normalize (V_3)
to be monic in the true factorization (t^2=V_3(u)^2W_3(u)).
In the immersive chart the two cubics are squarefree and
coprime, as in the [calibrated-branch cut](elliptic-affine-branch-velocity-and-nonpencil.md).
Push the three roots of (V_3) to (D_0), letting (D_V)
denote their degree-three divisor with multiplicities. The
class (b=[D_V-H]) is a rational point on the Jacobian,
whether or not (D_0) has a rational point itself.

Consider a moving true chart on this fixed score and differentiate
in a base direction. On the affine score surface use
(Omega=dswedge dt/(12z^2)) where (z
e0), and on (D_0)
the differential (eta=ds/(12z^2)). Both extend across
the remaining affine chart by the smooth residue identity.
The contraction along the genus-one source is (c,du/(2y))
by the [one-place log theorem](ramified-one-place-elliptic-global-cut.md),
where (y^2=W_3(u)). At a simple root (r) of (V_3), the
moving image point on (D_0) has tangent (dot P_r)
with (dt(dot P_r)=0). The true source invariant vector
(2y,d/du) has (t)-velocity (2W_3(r)V_3'(r)).
Both preimages have this same transverse velocity. Thus
[
 eta(dot P_r)=rac{c}{2W_3(r)V_3'(r)},qquad
 db=rac c2sum_{V_3(r)=0}rac{1}{W_3(r)V_3'(r)}
     =rac c2[u^2](W_3^{-1}mod V_3).                           	ag{4}
]
The first sum is the invariant differential of Abel--Jacobi;
it still counts the roots with multiplicity when some image
marks coincide. The last identity is Lagrange interpolation
with monic (V_3). If a different monic convention is dropped,
divide the last coefficient by (operatorname{lc}(V_3)).
The reciprocal coefficient is zero exactly when
[
        (c_1u+c_0)W_3-(d_1u+d_0)V_3=1
]
for some coefficients in the field of definition. In particular
the variable cyclic example has zero coefficient; its two
cubics depend on (u^3) alone.

On the **nonzero** reciprocal-coefficient locus, (4) shows
that over a fixed score and fixed (b) one cannot move the
true image curve in positive dimension. Otherwise at a smooth
generic parameter a nonzero curve derivative gives (c
e0)
by the ideal-slice proof of the one-place log theorem, contrary
to (db=0). This statement is about image curves, not the
unfixed scalings of their source functions. All degrees are
bounded in this parameter space; the class map is algebraic,
and its zero-dimensional image-curve fibres have a uniformly
bounded number of geometric curves by elimination.

For a rational chart of polynomial coefficient height
(b) has polynomial height on an integral Jacobian model.
For example, scale the score by a cube root of (L) to
identify (D_0) with the fixed diagonal cubic of score one;
choose a fixed algebraic flex as origin there and subtract
three copies of that flex in Abel--Jacobi. The three
(V_3) roots, their score-one images, and the scaling
all have multiplicatively polynomial height. Bounded
degree algebraic addition and descent back to the standard
Mordell model preserve this bound. The model here is the
Jacobian of a diagonal ternary cubic, hence after rational
scaling (Y^2=X^3-3m_0^2) with cube-free
(m_0) of polynomial height. [Heath-Brown, Lemma 2.1](https://arxiv.org/pdf/2601.07817)
gives (rll 1+omega(m_0)). With the usual lower canonical
height (gglog(2|m_0|)) on this sixth-power-free family,
the same lattice packing estimate as in the
[fixed-(j) height argument](fixed-j-rational-points-and-pure-secant-forecasts.md)
gives (O_eta(M^eta)) rational (b)'s, uniformly at each score.
Indeed for (|m_0|ge M^epsilon) the packing radius ratio
is bounded and (r=o(log M)); below it the crude
(log(2|m_0|)) rank bound costs at most
(M^{O(epsilonlog(2/epsilon))}).

Consequently there are (O_eta(M^eta)) true rational
nonflat charts per score at polynomial height. Actual charts
with more than boundedly many actual points have this height
by the [canonical section interpolation](even-degree-nine-integral-parameter-square-contact.md),
so bounded-incidence charts can be ignored when applying that
particular cap. This counts **curves**, not actual integer
points on a moving curve, and does not by itself give
a sixth-scale pair count or a generic depth-two estimate.
