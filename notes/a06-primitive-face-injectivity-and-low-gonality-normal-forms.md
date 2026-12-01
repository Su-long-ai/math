# A06 — primitive-face injectivity and exact low-gonality normal forms

This note continues `a06-face-gcd-normalization-and-low-u-closure.md`,
`a06-short-coordinate-degree-six-projection.md`, and
`a06-low-pole-hyperelliptic-reduction.md`.

It only concerns the remaining anisotropic rank-three carrier of Issue #7.
No claim is made for arbitrary scalar collisions without that carrier.

Write
[
0<ule ble vle1,qquad u+b+v=2,
]
and let the shortest coefficient be (k_u).  On the opposite face put
[
d_b=q a,qquad d_v=q c,qquad (a,c)=1.
]
Let
[
Y_2=max(|d_b|L_b,|d_v|L_v)=n^{6-e+o(1)}
]
in the residual high-face range, and (q=n^{gamma+o(1)}).  The already
proved mixed-face reduction gives
[
gamma+ele2u+o(1).                                      	ag{1}
]

## 1. The primitive face score is injective on the whole rectangle

Consider
[
psi(k_b,k_v)=a k_b+c k_v.
]
Suppose two different coefficient pairs in the allowed face rectangle have
the same value.  Their difference is a nonzero integral solution of
[
aDelta k_b+cDelta k_v=0.
]
Since ((a,c)=1), there is a nonzero integer (t) with
[
Delta k_b=c t,qquad Delta k_v=-a t.
]
Hence necessarily
[
|c|le L_b,qquad |a|le L_v.
]
It follows that both physical face spans satisfy
[
q|a|L_ble qL_bL_v,qquad q|c|L_vle qL_bL_v,
]
and therefore
[
Y_2le qL_bL_v=n^{gamma+2-u+o(1)}.                      	ag{2}
]
But (Y_2=n^{6-e+o(1)}), while (1) gives
[
gamma+2-ule2+u-e+o(1)<6-e-o(1)
]
because (u<1).  This contradicts (2).

Thus
[
oxed{psi	ext{ is injective on the full }(L_b	imes L_v)
       	ext{ coefficient rectangle.}}                    	ag{3}
]

Equivalently,
[
oxed{|a|>L_vquad	ext{or}quad |c|>L_b.}               	ag{4}
]
This is much stronger than merely saying the face gcd can be normalized.
It uses the exact residual exponent relation (1).

The same proof works if the physical face scale is larger than (n^6):
replace (6-e) by the actual exponent and the contradiction only improves.

## 2. Consequence for an actual curve point

For a fixed short coordinate (k_u=s) and a fixed root (x), the face
score
[
d_bk_b+d_vk_v=P(x)-B-d_us
]
determines ((k_b,k_v)) uniquely among all integral points of the
coefficient rectangle, by (3).  Therefore every remaining subsidiary
curve has no hidden multiplicity coming from the face lattice.

If the short-coordinate map on the normalization has degree (r), a fixed
integer (s) supports at most (r) actual curve points algebraically, and
each of those roots has at most one integral face lift in the box.

This observation does not by itself improve the (b/6) curve exponent;
it removes a possible lattice multiplicity that could otherwise obscure the
low-gonality analysis.

## 3. Genus two, r = 2: exact affine-hyperelliptic normal form

Keep the hard weight-16 degree-six curve.  In genus two the root map
(x:C	omathbb P^1) is the unique degree-two map.  The previous note
showed that a degree-two short coordinate is Möbius in (x); the non-affine
Möbius branch is divisor-thin.  Hence the only surviving case is
[
s=alpha x+eta,qquad alpha
e0.                       	ag{5}
]

On a genus-two normalization with pole divisor (D_x), every coefficient
coordinate lies in (L(3D_x)).  After a rational hyperelliptic model one
may write
[
k_j=A_j(x)+lambda_j y,qquad deg A_jle3,
]
where the odd quotient (L(3D_x)/mathbb Q[x]_{le3}) is one-dimensional.
Since (s) is a function of (x) alone, its odd coefficient is zero.
The score identity forces
[
d_blambda_b+d_vlambda_v=0.
]
Thus the odd face direction is proportional to the primitive kernel
direction:
[
(lambda_b,lambda_v)=lambda(c,-a).                       	ag{6}
]

Choose integers (p,r) with
[
ar-cp=1
]
and make the unimodular face change
[
z=a k_b+c k_v,qquad t=p k_b+r k_v.
]
Then
[
qz=P(x)-B-d_us,                                            	ag{7}
]
and (t) carries the unique hyperelliptic odd direction.  Because of (5),
the right side of (7) is a rational cubic in (s).  After restricting to
one complete simultaneous-integrality progression for the affine
correspondence (5), it becomes an integer-valued cubic.

By (3), for every actual integer (s) there is at most one integral pair
((k_b,k_v)) in the coefficient box, hence at most one actual (t).
So the genus-two (r=2) residual is not a generic sextic plane curve:
it is exactly a hyperelliptic double cover over a short integer variable
whose face lift is unique and whose face score is the cubic (7).

A uniform fixed-power improvement still requires arithmetic control of the
integer (s) for which that unique lift exists.  No such improvement is
claimed here.

## 4. Genus two, r = 3: every survivor has a forced large cancellation shear

Now let the short coordinate have degree three.  It cannot lie in
(mathbb Q(x)), because every nonconstant rational function of the
degree-two hyperelliptic coordinate has even map degree.  Hence its odd
coefficient is nonzero.  Rescale the odd generator so that
[
k_b=A_b(x)+lambda_b s,qquad
k_v=A_v(x)+lambda_v s,qquad deg A_b,deg A_vle3.        	ag{8}
]
The score identity gives the exact scalar relation
[
d_u+d_blambda_b+d_vlambda_v=0.                           	ag{9}
]

Let
[
R_b=rac{|lambda_b|L_u}{L_b},qquad
R_v=rac{|lambda_v|L_u}{L_v}.
]
Multiplying (9) by (L_u) and using
(Y_j=|d_j|L_j) gives
[
Y_ule Y_bR_b+Y_vR_vle Y_2(R_b+R_v).                      	ag{10}
]
In the sole physical orientation left after the low-(u) closure, the
short coefficient is the global physical primary.  The high-root score
diameter forces
[
Y_uge n^{6-o(1)},
]
while (Y_2=n^{6-e+o(1)}).  Therefore
[
oxed{max(R_b,R_v)ge n^{e-o(1)}.}                       	ag{11}
]

So every genus-two (r=3) survivor has one face coordinate of the exact
form
[
k_j=A_j(x)+lambda_j s
]
in which the two summands are individually larger than the final
coefficient box by a factor at least (n^{e-o(1)}) in normalized units.
The small observed coordinate is produced by a genuine power-sized
cancellation.

This is a structural theorem, not yet a point-count theorem.  A blind
linear shear can move the large coefficient into the defining equation and
does not automatically improve a determinant; any next argument must use
integrality or the cubic trace/norm relation, not merely coefficient height.

## 5. Exact remaining low-gonality menu

After the proved low-(u) closure, short-coordinate projection, Möbius
divisor cut, and (3)--(11), a weight-16 failure can only lie in the
following list.

1. **Genus two, r=2, affine hyperelliptic branch.**
   (s=alpha x+eta); the face lift is unique; the primitive face score
   is the cubic (7).

2. **Genus two, r=3, triangular branch.**
   The short coordinate obeys
   [
   s^2-T_3(x)s+N_3(x)=0,qquad deg T_3,deg N_3le3,
   ]
   and at least one other coefficient has the power-sized cancellation
   (11).

3. **Genus one, rle3.**
   This remains the only low-genus case not reduced by the one-dimensional
   odd quotient available in genus two.  Its coefficient series is a
   four-dimensional subsystem of (L(3D_x)) with (deg D_x=2).

The generic degree-six integral-curve problem is therefore no longer the
correct A06 blocker.  The blocker is the uniform integer-point count on
these three low-pole models, with the genuine face arithmetic (3), (7), and
(11) retained.

## 6. Next falsifiable targets

The next useful theorem need only prove one of the following.

* In case 1, a fixed-power upper for the integer (s) whose cubic face
  score (7) lands in the injective primitive face rectangle.
* In case 2, exploit the simultaneous triangular norm equation and the
  forced (n^e)-cancellation shear to beat the raw (b/6) exponent.
* In case 3, classify the degree-(le3) short-coordinate pencils in the
  elliptic (L(3D_x)) system and either obtain a native divisor/congruence
  or reduce to an already-paid one-place/ramified elliptic chart.

Do not broaden the next step back to arbitrary sextics or arbitrary
positive-genus integral curves.
