# A generic mixed affine reciprocal reduced to one quadratic and rank pivots

This is an **exact algebraic reduction**, not a finite-cubeclass
certificate on the remaining generally sheared mixed sector.
It avoids repeated resultants in the original five lower
coefficient variables and makes the true class coordinate explicit.

Continue the [real chart normal form](even-degree-nine-linear-reciprocal-pure-axis.md)
and its [mixed unsheared treatment](even-degree-nine-linear-reciprocal-mixed-unsheared.md).
Scale (u=dx) by the genuine nonzero leading-difference parameter
(d=[u^2](W-V)/3), and rename the resulting (ell) coordinate.
The remaining hypotheses here are (a b kell
e0) and (k
e1),
all rational, with (K=1/(4d^3)), and
[
 egin{gathered}
 R=x^3-3kx-h,quad T=a(x^2-2k)+bx,quad Z=(x+ell)R+T,\
 P=operatorname{quo}_x(Z^3,R)+KR^2,quad
 Q=x^2+qx+a-2k+1+(q-ell)q,\
 J=x^3+ell x^2+(a-2k+1)x+j_0 .
 end{gathered}
]
Choose (j_0) by matching degree six in (P=J^3-3Q^2J+2Q^3).
Let (f_i) be the coefficient of (x^i) of the difference.
The true field equation and its actual score class are
(a^2 k^2+abh+kb^2=0) and (H=k(a/b)^2).
Set the actual nonzero ratio (z=b/a). Then
[
                h=-k(k+z^2)/z,qquad H=k/z^2.             	ag{1}
]
In particular for studying a fixed target (H) one puts
(k=Hz^2, h=-H(H+1)z^3). In the rational noncube chart
(H=-1) cannot occur because its cubeclass is trivial;
this exclusion is not a restriction on a generic algebraic
specialization over an algebraically closed field.

With (U=K+h), the coefficient (f_5) is affine in (U)
with coefficient (-2ell). Solve it for (U), then use (1)
in all remaining equations. The resulting rational (f_4)
is **quadratic in (a)**, with leading coefficient
(3(k-1)/ell
e0). Let its reduced numerator be
(F(a)=C_2a^2+C_1a+C_0). Take reduced numerators (Y_i)
of the remaining (f_i), (i=3,2,1,0). All denominators
are products of fixed constants and powers of the nonzero
(ell,z). Use polynomial pseudo-remainder in (a),
then divide by the indicated common nonzero factors, to get
[
       operatorname{prem}_a(Y_i,F)=sigma_i (A_i a+B_i),qquad
       (sigma_3,sigma_2,sigma_1,sigma_0)
       =(3z(k-1),54z(k-1),27z^2(k-1),9z).
]
Here (A_i,B_i,C_iinmathbb Q[k,z,ell,q]).
Thus no resultant in high degree (a) is required, and this
reduction does not divide by the possibly zero coefficient of (h)
in (f_2).

On any pivot (A_i
e0), eliminate (a=-B_i/A_i).
The equivalent necessary and sufficient equations for the
remaining *coefficient equations*, on this named pivot, are
[
       A_iB_j-A_jB_i=0quad(j
e i),qquad
       C_2B_i^2-C_1A_iB_i+C_0A_i^2=0.
]
For a true chart, also retain the open requirements on the
contact cubics and the genuine arithmetic (K=1/(4d^3));
the coefficient system alone does not enforce them.
On the complementary pivot-free branch all (A_i=0) and all
(B_i=0) are necessary, and (F) has at most two (a)'s.
In either case a finite projected (k/z^2) menu would suffice,
even if a nuisance coordinate remained free.
The [exact checker](../experiments/even_degree_nine_mixed_affine_ratio_reduction.py)
reconstructs the pseudo-remainders rather than treating a modular
Groebner output as a characteristic-zero certificate. Their total
degrees are (8,10,12,16) in this normalization. Projected
finiteness on the generic pivots or their common zero set
is still open. A good finite-field specialization alone does
not exclude affine components escaping at its infinity.
