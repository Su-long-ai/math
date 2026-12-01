# The generic two-sheeted coefficient projection has no high actual roots

Work with an irreducible intrinsic surface on the cubic graph and
canonical quadratic generator
   H(T,k)=A(k)T²+B(k)T+C(k).
Write F(k)=0 for its irreducible coefficient image and
P(T)=p3 T³+p2 T²+p1 T+p0. On F there are two possibilities for
the minimal polynomial degree f of the x-coordinate. A fixed-degree
proper exceptional algebraic subset of F has at most curve dimension;
its actual points are handled by the previously proved binwise true
curve theorem. This item concerns the generic part.

If f=2, H over the function field of F is proportional to the entire
quadratic factor of P(T)-z, z=B0+d.k. Polynomial pseudo-division gives

  A²(P(T)-z) = (p3 A T+p2 A-p3 B) H(T,k) + U(k) T+V(k),

 U=p3(B²-AC)-p2 AB+p1 A²,
 V=p3 BC-p2 AC+(p0-z)A².

Therefore U,V vanish identically on F. At a real k of the surface
where A(k)!=0, the real polynomial H(T,k) divides P(T)-z. For z=P(x)
with a sufficiently large positive integer x, the latter has precisely
one real root and it is simple: the quotient by T-x is the quadratic
p3(T²+xT+x²)+p2(T+x)+p1, whose discriminant is negative for
large x. If H(x,k)=0, a real quadratic factor containing a real
root has two real roots with multiplicity. A repeat or a second
real root is impossible. Thus **every actual high point in a
generic degree-two projection necessarily has A(k)=0**. From U=0
also B(k)=0 and for any actual hit then C(k)=0. These are a proper
algebraic exceptional locus of F since its generic A is nonzero.
This is an exact real obstruction, not a rank or rational-points
conjecture.

For f=1, if A(k)!=0 at actual high x, the same exact identity gives
x=-V(k)/U(k). No unexpectedly small denominator can arise from near
cancellation in U: using C=-Ax²-Bx at the actual point,
  B²-AC=B²+ABx+A²x² >= (B²+A²x²)/2.
The fixed terms p2,p1 in U are swallowed for sufficiently large x,
so |U| >>_P B²+A²x². The rational chart is birational and has
a possibly nonconstant denominator of polynomial height; this fact
does not close it. In particular Ux+V is another polynomial on the
graph vanishing on H, but need not be its irreducible generator.

Combining the mirror Newton and jet cuts in the accompanying notes
exhausts all weighted degrees d<=8. At weighted degree 9 the only
coefficient-degree profiles (m0,m1,m2) evading both formal tests are
 (3,0,-1), (3,1,-1), (3,2,-1), (3,2,0), (3,2,1), (3,2,2)
where -1 denotes an absent x-power. The first is now covered when
it is the canonical generator by the arbitrary-height polynomial
root-graph note. The real-obstruction result removes every genuine
two-sheeted branch from the three quadratic-in-x profiles; their
one-sheeted coefficient projections are a different issue.
