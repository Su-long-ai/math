# Contiguous thinning of centered two-face incidences, and a CRT-free physical exit

## 1. Local blocks before the coarsened pseudoline bound

We use the notation and hypotheses of rank-three-two-face-crt-pseudolines.md.
Assume the actual root on each edge equals a chosen pair of CRT
representatives U_i+V_j+eQ as there (one pitch may be 1, any fiber
multiplicity cost is external). On the chosen dyadic tail the original
root-space error is eps=C_P Delta/X². Let
K=C_P |d1 d2| I J/X^5. Split row and column intervals into a,b
contiguous intervals of lengths <=ceil(I/a),ceil(J/b) respectively.
Fix local left/lower coordinates i0,j0 in each block. Subtract
R(i)=phi(B+d1 i+d2 j0), C(j)=phi(B+d1 i0+d2 j)-phi(B+d1 i0+d2 j0)
from the inverse surface. The residual psi has
|psi|<=C_P |d1 d2| ceil(I/a)ceil(J/b)/X^5 << K/(ab).
The quadratic real-branch extension in the main proof controls the
upper as well as lower bound on |phi''|. Replace U_i-R(i),V_j-C(j)
by U'_i,V'_j in [0,Q) modulo Q. Each chosen true edge then satisfies

    |psi(i,j)-U'_i-V'_j-e'Q|<=eps,

with only O(B*) possible e' on the entire block where
B*=1+(K/(ab)+eps)/Q. For each i,j, color e' by its offset from the
nearest integer to (psi-U'_i-V'_j)/Q (choose any fixed tie rule).
There are O(C*) colors, C*=1+eps/Q, and at most one actual edge per
i,j,color: separate e' differ by Q and actual x is fixed by i,j,e'.

Take 1<=a S<=I, 1<=b T<=J, with S T>C_P Delta X³/|d1d2|.
Inside every contiguous block take the S,T residue-class subgrids.
As in the main proof snap each incident curve to (j,V'_j+e'Q) at j.
The mixed differences of psi equal those of phi because only separable
terms were subtracted. For a fixed color each row requires only one
snap per column and the mixed sign stays strict. Use O(I/(aS)) curves
and O(J B*/(bT)) points per subgrid (ceilings cost bounded factors).
Székely's incidence estimate and the O(ab S T) subgrids give

 N <<_P C* [ (I J)^{2/3}(ab S T)^{1/3}(B*)^{2/3}
                       + I b T + J a S B* ].                         (1)

Swap the row/column roles if more favorable. If eps/Q<<1, choose
ab~max(1,K/Q), capacity permitting. The main wrap loss is now
(max(1,K/Q))^{1/3} rather than its 2/3 power. More explicitly the
uncoarsened baseline multiplier cubed is ab[1+K/(abQ)]²; for any
ab>=1 this is >=max(1,K/Q) and the stated choice attains that order.
This is a theorem for all the true integers in the angular/composite
subfamilies identified in the main proof, not a constructive choice
of a good modulus for every given coefficient triple.

For I=J=H=n^{2/3+o(1)}, q1,q2~n^{3/4}, choose d1=q2 u~n^{16/3},
d2=q1 v~n^{9/2}, d3=q1q2 w~n^3 using independent prime cofactors
as needed. Q~n^{3/2}, Delta~n^{11/3}. At X>=n^{29/15},
K<<Q and S=T=O(1) because the worst required spacing product occurs
at X~n² and has magnitude n^{-1/6}. Also eps/Q<<1. Thus actual roots
in all these dyadics total O(n^{8/9+o(1)}). For roots <=n^{29/15}
use m^8/O(n²)<=E8(A_low)<<M^eta n^{29/15}m^4 by size of the four-score
GAP and localized Hughes--Wooley; this gives O(n^{59/60+eta}) for
the full root count. The old bare wrap gives X/Q~n^{1/2} on the high
tail, too large even with the naive lift-loss 2/3. The only narrower
coordinate face has span n^{31/6}, above the individual necessary
threshold n^{61/12}, while the other coordinate faces have span n^6.
Properness under polynomially growing fixed-rank dilation follows
by reducing mod the distinct q1,q2>L as in the main witness.
This compares specific single-face and wrap tests, not all possible
other arguments on this explicit family.

## 2. One-modulus witness, then an independent modulus-free comparison

Take d1~n^{16/3}, d2~n^{15/4}, d3~n^{7/3}, with a single prime
q2~n^{1/2} dividing d1 and d3, and coprime to d2. Let q1=1:
for each row there is exactly one empty congruence condition. Variables
still have the balanced cardinalities I,J,H~n^{2/3}. A fixed tail
X>=n^{119/60} has K<<Q=q2, Delta~n³, the coarsening ratio is
O(n^{-1/12}) (at X=n²:
3+6-16/3-15/4=-1/12). The true-root count on the high tail is
O(n^{8/9+o(1)}), and the low-tail HW cut gives O(n^{239/240+eta})
uniformly. Dilation by n^c retains properness for small fixed c because
d1≫L(d2+d3) and d2≫Ld3. The narrowest coordinate face spans n^{53/12},
larger than the single nonmodular necessary n^{13/3} threshold.
This genuinely goes below the old modular-wrap thresholds, but it is
NOT an example escaping all nonmodular tests: the next argument in
fact supersedes it at exactly the same physical stride exponents.

## 3. No modulus: sparse rational tangencies on rich rows

Retain the model, delete *all* CRT assumptions, and suppose the considered
positive roots are in [X,2X] on the high branch as before. After permuting
axes choose j as the locally linearized variable. Use
     
  E_0=C_P Delta/X² < 1/3,     D=C_P(Delta/X² + d2² J²/X^5),
  m=|d1 d2|/X^5,             U=1+(|d2|J+Delta)/X².

The concrete constant 1/3 is applied to a correct uniform bound on the
per-edge inverse error. Assign a single triple per actual root. In each
pair (i,j) there is at most one such root, since the allowed real x
interval has length at most 2E0<1. Every row has O_P(U) roots, independently
of j or modular arithmetic, by its real score span. Write
alpha_i=d2 phi'(B+d1 i). Taylor's theorem and the bounded quadratic
extension give
     
  ||phi(B+d1 i)+alpha_i j|| <= D

for every occupied i,j. For any v>=2, a row with more than v entries
contains two distinct j separated by 1<=h<=H0=ceil(2J/v), and hence
||h alpha_i||<=2D. On the entire consecutive i-range the real function
i->alpha_i is strictly monotone with speed between c_P m and C_P m.
For fixed h, O_P(1+h m I+D) integers can be within 2D of its h-rescaling;
each covers at most O_P(1+D/(hm)) row indices. In the range of use
D<=1/10, summing in h and allowing a logarithm gives

 #roots <<_P I v + U min(I, H0+m I H0² + (D/m)log(2H0) + D I H0).    (2)

All inputs in (2) concern the two actual compatibility conditions:
two integral roots on one row must generate an approximately integral
multiple of the actual inverse slope, and different row slopes have
a deterministic monotone rate. It is not an independence assumption
on fractional parts or coefficients.

At the stride exponents in section 2 no divisibility or relative
primality of any steps is now required. Set X>=n^{2-1/50},
v=n^{1/3-1/200}, so H0=O(n^{1/3+1/200}). At X=n^{2-sigma},
0<=sigma<=1/50, the scales are

 E0<<n^{-1+2sigma}, D<<n^{-1+2sigma}+n^{-7/6+5sigma},
 m~n^{-11/12+5sigma}, U<<n^{5/12+2sigma}.

The largest bad-row contribution in (2) is at most
n^{5/6+7sigma+2/200+o(1)} <= n^{59/60+o(1)}.
For example the H0 term is n^{3/4+2sigma+1/200},
and D/m and D I H0 terms are smaller. The good rows total
n^{199/200+o(1)}. The low box x<=n^{2-1/50} has at most
n^{199/200+eta} actual roots by the same four-score volume and H-W.
Consequently the entire balanced rank-three box with these stride
exponents contains O_{P,eta}(n^{199/200+eta}) roots, even when the
three coefficients are different primes and have bounded pairwise gcd.
A constant multiple of the upper dyadic X is harmless. The earlier
CRT criterion adds no necessity to this result.

The third physical stride is still short and the second intermediate;
(2) does not apply when all three strides are macro: then E0 is large
even for the best ordinary axes. Small-rank projection and one-sided
gcd criteria do not supply the missing global proof.
