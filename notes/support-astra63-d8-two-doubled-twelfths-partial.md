# Class eight with two doubled twelfths: residual profiles

**Partial supplied-cut exclusion; no change to the global threshold.**
Use the [twelfth degree cap](support-astra63-d9-d10-stationary-twelfth-footprints.md)
and the [class-eight conventions](support-astra63-d8-one-doubled-twelfth.md).
Take exactly two doubled twelfth heads \(i,j\); their orders are
zero. The other orders \(v_k,v_\ell\) are one of
\((2,2),(2,4),(2,5),(2,6),(4,4)\). The case \((2,2)\) is not
treated in this note. The cases \((2,4),(4,4)\) below still have
a residual where **both** \(B_i,B_j\) ramify over infinity.

The top \((2,6)\) section \(X_k^2 X_\ell^6\) gives stationary
quartic boundary \(X_kX_\ell^3\) at \(i\). The \(X_k\)-triple
is simple and \(B_k\) quadratic (doubled ninth), giving odd
raw pole degree \(12-3=9\). For \((2,5)\) the top is
\(X_k^2X_\ell^5 L\) with \(L\) linear. Its restrictions on
\(E_i,E_j\) are nonzero since both have order zero. To be
squares there \(L\) must contain the complete \(X_\ell\)
triple on both. Thus \(L\propto X_\ell\), reducing to the same
parity contradiction.

For \((2,4)\) the top is \(X_k^2X_\ell^4 Q_2\).
Both ternary restrictions at \(i,j\) are nonzero squares.
If the quadratic has no nonzero diagonal on \(k,\ell\), the
two rank-one restrictions force all its coefficients involving
\(k,\ell\) to vanish. Then it is binary in \(X_i,X_j\), so at
\(i\) its square root is proportional to \(X_j\), missing the
whole \(X_k\)-triple, impossible by parity. Otherwise take that
nonzero diagonal as pivot in both restrictions, to write
\(Q_2=L^2+\mu X_iX_j\). The rational flex with \(X_i=X_k=0\)
must lie on \(L|E_i\); otherwise the rational \(X_k\)-point is
simple, making the raw degree odd (the nonreal pair contributes
evenly). It is singular on each quartic, since a smooth double
point of the boundary would yield an odd simple pole there,
with even contribution elsewhere. This forces the local
\(P\) to have order at least four. The term
\(\mu X_i X_j X_k^2 X_\ell^4\) would have order three there
unless \(\mu=0\), so \(Q_2=L^2\).

If \(L|E_i\) is proportional to \(X_k\) but \(L\not\propto X_k\),
then \(L|E_j\) is a combination \(X_k+bX_i\) with \(b\ne0\),
missing the \(X_k\)-triple and impossible. Otherwise, unless
\(L\) is that coordinate, the quartic boundary \(X_kX_\ell^2 L\)
has simple nonreal flexes at the \(X_k\)-triple in both \(i,j\).
They force each other's \(B\) unramified at infinity. The two
leading quartics in each norm equal \(A=X_kX_\ell^2 L\):
the nonreal flexes at the \(X_k\)-triple force both to contain
\(X_k\) once, those at the \(X_\ell\)-triple force \(X_\ell\)
twice, and the residual linear factors have product \(L^2\).
Here \(L|E_i\) cannot be \(X_\ell\) since it would miss the
\(X_k\)-triple; the same at \(j\). In the coordinate case
\(L=X_k\), and also for \((4,4)\), the common square is
\(A^2=(X_k^2X_\ell^2)^2\). The leading factors of any unramified
order-zero norm again both equal \(A\) by restricting its
monomial factors to the fixed ternary boundary.

Both unramified heads are impossible in either square-top
case. Indeed \(P=G_h^2-J_h^2\), \(h=i,j\), with constant
norm scalar, \(G_h\) top \(A\), and \(J_h\) of degree at most
three. At the largest active degree, compare the leading
squares on \(E_k,E_\ell\) using
\((G_i+G_j)(G_i-G_j)=J_i^2-J_j^2\). An active square root is
\(X_h^{m_h}U_h\) with \(m_h\ge2\) and \(\deg U_h\le1\).
At either complementary Fermat curve, comparing the other
\(X\)-triple forces double zeros of \(U_h\), impossible
unless zero on the whole curve. The two restrictions then
force \(U_h=0\), contradiction.

## Coordinate top, exactly one ramified order-zero base

Suppose \(i\) ramifies, \(j\) does not, and \(A=X_k^2X_\ell^2\).
The ramified anti square has odd leading degree at most seven,
as otherwise the degree-eight norm top cannot be \(A^2\).
It must have degree seven. If it had degree at most five,
the same comparison of leading forms would first rule out
degree six on the unramified head and then force the ramified
anti coefficient to contain \(X_k,X_\ell\), impossible at its
degree at most one. Degree seven, compared with the unramified
norm, forces those two divisors in its leading coefficient.
Thus \(\Delta_i\) is a squarefree cubic and
\(L_i=c\,x_k x_\ell+\) affine, \(c\ne0\). The exact norm identities
then imply, modulo the original depressed score,
\[
 G_i-G_j=\tfrac12 a_i c^2 x_i^3 + O_{\deg}(2),
 \qquad a_i=\operatorname{lc}(\Delta_i).                             \tag{1}
\]
The highest equality is in the homogeneous Fermat ring;
any degree-three discrepancy by its defining equation is
removed using the actual score, changing only lower terms.

On the actual generic \(i\)-quartic over \(B_i\), pick any
boundary flex of \(X_k=0\) and use \(x_j=X\to\infty\),
\(x_\ell/X\to r\), \(r^3=-1\).
Boundary order two means one of two cases. At a smooth
point \(x_k\sim s X^{1/2}\) with \(s\ne0\) an algebraic
constant (from the true cubic top of \(G_i\), independent
of \(x_i\)); then \(x_\ell-rX=O(X^{-1/2})\) by the exact
depressed score. At a singular point \(x_k\) is finite:
intersection with \(t=0\) has multiplicity two, so no
branch of the singular tangent cone is tangent to \(t=0\).
These alternatives hold on the normalization. Interchange
\(k,\ell\) for the other three boundary flexes.

On every such branch \(q_i=q_j=0\) at the chosen actual
Stein places, so
\[
             (G_i-G_j)+\sqrt{\Delta_i}L_i-\sqrt{\Delta_j}L_j=0 .
                                                                    \tag{2}
\]
The \(\sqrt{\Delta_j}\) sign here is the one reached by the
branch, fixed along the generic branch. Its Laurent series
in \(X\) has integer powers. The anti term at \(j\) has
degree at most three. If \(\deg\Delta_j=6\) and \(L_j\)
constant, order \(X^3\) in (2) is impossible. Otherwise
\(\deg\Delta_j=4\), \(L_j\) affine, and order \(X^3\)
at the three distinct ratios \(r\) in both triples
forces the coefficients of \(x_j,x_k,x_\ell\) in \(L_j\)
all zero: at the first triple \(x_j,x_\ell\) grow and
at the second \(x_j,x_k\) grow. At order \(X^2\) the
coefficient of \(x_i\) then vanishes as \(x_i\) is
transcendental; all contributions to this order from
the degree-two difference (1) are constant. Thus \(L_j\)
is constant.

If any flex were smooth, order \(X^{3/2}\) in (2) has the
nonzero term \(c r s\sqrt{\Delta_i(x_i)}\); all other
contributions at that order are constants. The top
quadratic terms in \(X,x_\ell\) have corrections only
\(O(X^{1/2})\), and the \(j\)-Laurent expansion has no
\(X^{3/2}\) term. This is impossible. Thus all six boundary
points are singular and the raw coordinate vanishing
there has a finite limit \(z\). The genuine tangent
quadratic for \(z\) has constant linear coefficient
and affine-in-\(x_i\) constant coefficient: the fixed
quartic top is \(X_k^2X_\ell^2\), the next cubic part
is that of \(G_i\), and the top Y-quadratic anti term
\(cX_kX_\ell\sqrt{\Delta_i}\) vanishes at the flex.
The depressed ambient has no linear deformation to
change these jets. Consequently \(\overline{\mathbb Q}(x_i,z)\)
cannot contain \(\sqrt{\Delta_i(x_i)}\), since its
squareclass discriminant has degree at most one, whereas
\(\Delta_i\) is a squarefree cubic.

Because \(x_k\) is finite, \(x_\ell=rX+O(1/X)\).
Read order \(X\) in (2). Its anti coefficient is
\(c r z+\alpha_j+r\alpha_\ell\), where \(\alpha\) denotes
the affine coefficients of \(L_i\); all remaining
terms are in \(\overline{\mathbb Q}(x_i,z)\). The anti
coefficient is zero by the squareclass distinction.
In fact the exact residual equation then reads
\[
 X\big(B_r+c r\sqrt{\Delta_i(x_i)}\big)(x_k-z)+O(1)=0
\]
for a constant \(B_r\): use \(x_\ell-rX=O(1/X)\) and the
fixed Laurent expansion of \(\sqrt{\Delta_j}L_j\).
The multiplier is nonzero. This implies
\(X(x_k-z)=O(1)\), also when the singular point is
cuspidal. It follows that \(L_i\) is bounded at each
normalized infinity point, repeating at the second
triple. Thus it is regular on the projective normalized
generic curve and constant. But a nonconstant Y-quadric
with top \(cX_kX_\ell\) cannot be constant on an
integral degree-twelve curve on the ternary cubic:
their proper intersection has degree at most six.
This contradiction pays the exactly-one-ramified coordinate
top case.

The argument deliberately leaves the \((2,2)\) footprint
and the coordinate top with both order-zero bases ramified.
