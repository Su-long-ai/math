# Non-pure rooted smooth switches have nonspecial branch values

**An exact characteristic-zero cleanup, valid on the true normalized support.** At a fixed nonzero exact level, deleting \(O_\eta(nM^\eta)\) genuine edges makes every oriented non-pure switch a smooth plane cubic with two degree-three coordinate maps, and gives a finite branch value outside the standard special set at each endpoint. The count is uniform in the polynomial-height depressed coefficient. This is the local nonspecial-branch supply, not the whole half-arc extraction or the scalar eighth.

## 1. Original normalization and exact oriented variables

For an integral cubic \(P(U)=A_0U^3+B_0U^2+C_0U+D_0\), \(A_0\ne0\), take \(X=3A_0U+B_0\), \(\kappa=9A_0C_0-3B_0^2\), \(f(X)=X^3+\kappa X\). Direct expansion gives
\[
 27A_0^2P(U)=f(3A_0U+B_0)+27A_0^2D_0-9A_0B_0C_0+2B_0^3.
\]
This is an injective affine transformation of the true roots; the constant cancels in a balanced row. We assume \(\kappa\ne0\). All bounds concern literal normalized integer values of polynomial height. No extra claim of residue injectivity or modular lifting is used.

Write one actual row in orientations \((X,Y,A,B)\), all four roots distinct, with
\[
 t=f(A)-f(B)-f(Y)+f(X)\ne0,\qquad h=Y-X\ne0,
\]
and set
\[
\begin{aligned}
 H&=(A-X)-(B-X)-(Y-X),\\
 C&=(A-X)^2-(B-X)^2-(Y-X)^2,\\
 D&=(A-X)^3-(B-X)^3-(Y-X)^3,\\
 Q&=A^2-B^2-Y^2+X^2=2XH+C .
\end{aligned}
\]
The true exact native level gives \(t=(3X^2+\kappa)H+3XC+D\). The exact switch at a varying source \(b\) and a varying scale \(r\) is the affine plane cubic
\[
 \mathcal C:\quad
          D r^3+3b C r^2+(3b^2+\kappa)Hr-t=0 .
\]
The two physical coordinate maps are \(b\) and \(b+hr\): the second true endpoint is obtained by scaling the original difference \(h\) by \(r\). The given native row is the point \((b,r)=(X,1)\). This calculation is direct expansion, not an equality only modulo a native prime.

By exponent-three Fermat, \(D\ne0\) since the three differences are nonzero, including with signs. The reverse cubic coefficient is
\[
 D_{\rm rev}=(B-Y)^3-(A-Y)^3-(X-Y)^3=-(D-3Ch+3Hh^2)\ne0
\]
for the same reason. For fixed true \(X\) and \(H=0\), the signed triple \(A,-B,-Y\) has sum \(-X\) and cubic sum \(t-X^3\), and the product of its three pairwise sums is \(-t/3\ne0\). Thus rooted \(H=0\) rows are divisor-thin, by choosing the three signed divisor factors and recovering the triple.

## 2. Two possible singularities, both uniformly rooted-thin

Define
\[
  \mathcal D=9Q^2+12\kappa H^2-12tH=-3(4HD-3C^2),\qquad
  K=(X-B)(X-Y)(A-B)(A-Y).
\]
The [intrinsic leading-field identity](support-b04-leading-discriminant-moment-bridge.md) gives \(\mathcal D=36K-3H^4\). Suppose \(H\ne0\). On the projective line at infinity with coordinates \([b:r]\), the cubic
\[
                         r(D r^2+3Cbr+3Hb^2)
\]
has three distinct roots unless \(\mathcal D=0\). The root \(r=0\) is not a root of the second factor since \(H\ne0\). Thus if \(\mathcal D\ne0\) it meets the line at infinity transversely at three smooth projective points.

An affine singular point cannot have \(r=0\) since \(t\ne0\). With \(H\ne0\), the derivative in \(b\) forces \(b=-Cr/(2H)\). At such a point the equation and the remaining derivative become exactly those for a repeated root of
\[
                   a r^3+\kappa H r-t,\qquad
                   a=D-\frac{3C^2}{4H}=-\frac{\mathcal D}{12H}.
\]
With \(\mathcal D\ne0\), the singularity condition is therefore
\[
                  16\kappa^3H^4-9t^2\mathcal D=0.
\]
The criterion is for the exact affine curve, independent of any reduction.

Here is a rooted divisor bound for either exceptional identity, for every fixed true \(X,t\). Put
\[
                    L_*=2XH-H^2-Q=-2(A-B)(A-Y)\ne0 .
\]
It divides \(2K\), and \(\gcd(L_*,H)=\gcd(Q,H)\mid 2t\). To see the last assertion independently, write the positive pair sum \(s_1=X+A\), negative pair sum \(s_2=B+Y\), and products \(p_1=XA,p_2=BY\). A divisor of \(H=s_1-s_2\) and \(Q=s_1^2-s_2^2-2(p_1-p_2)\) divides \(2(p_1-p_2)\), hence also twice the third signed moment \(s_1^3-s_2^3-3(p_1s_1-p_2s_2)\). The linear term is divisible by \(H\).

If \(\mathcal D=0\), then \(36K=3H^4\), so \(L_*\mid3H^4\). If \(16\kappa^3H^4-9t^2\mathcal D=0\), then
\[
                   324t^2K=(16\kappa^3+27t^2)H^4 .
\]
The coefficient \(16\kappa^3+27t^2\) cannot be zero on such a true row, since then \(K=0\) contrary to distinctness. In either case \(L_*\mid cH^4\) with a fixed nonzero polynomial-height integer \(c\) determined by \(t,\kappa\), so \(L_*\mid c(2t)^4\). This follows prime by prime from \(\gcd(L_*,H)\mid2t\). There are divisor-many \(L_*\)'s. Each fixes the ordered nonzero differences \(g=A-B,\ \ell=A-Y\) in divisor-many ways; then \(f(A)+f(X)-f(A-g)-f(A-\ell)=t\) is a cubic of leading coefficient \(-1\) in \(A\), with at most three actual choices. Thus the rooted cost is \(O_\eta(M^\eta)\), independently of the height or splitting of the singular point. Its reversal has the same proof at the other actual endpoint (or observe that \(H,Q,t\) reverse signs and the tests are invariant).

There are at most \(n\) rooted physical vertices. This pays \(O_\eta(nM^\eta)\) true rows, not merely a statement that a measure-zero locus exists in an ambient surface. In particular the cleanup is negligible in an actual fixed-\(t\) superlinear A05 graph after choosing the divisor exponent small enough.

## 3. Degree three in both directions and the nonspecial ramification count

After the deletion the homogeneous plane cubic is smooth, hence geometrically integral of genus one. The source pencil \([b:W]\) has no basepoint because its unique candidate \([b:r:W]=[0:1:0]\) would require \(D=0\). The target pencil \([b+hr:W]\) has no basepoint by \(D-3Ch+3Hh^2\ne0\). Both therefore have degree three, since their pole divisors are the three distinct simple intersections with \(W=0\). In particular infinity is unramified for either map. The source and target together recover \(r\), as \(h\ne0\), so they generate the entire function field. Reversing orientation uses \(r\) unchanged and new source \(b+hr\), with the roles \(A,B\) and \(X,Y\) swapped and level \(-t\); the same polynomial calculation applies.

By Riemann–Hurwitz, a degree-three map of this smooth genus-one curve to \(\mathbb P^1\) has total ramification contribution six. For any finite \(b\), a branch is exactly a repeated root of the cubic in \(r\): the curve is smooth, \(r\) has finite value in this chart, and the fiber multiplicity is the order of that repeated root. All repeated roots are nonzero since \(t\ne0\). In particular:
* At \(b=0\) the cubic is \(D r^3+\kappa H r-t\). Its second derivative \(6Dr\) is nonzero at any repeated root, so that fiber contributes at most one.
* At either root of \(3b^2+\kappa=0\), \(b\ne0\) and the cubic is \(D r^3+3bCr^2-t\). If \(C=0\) no root can repeat. Otherwise the nonzero critical root is \(-2b C/D\), and the second derivative is \(-6b C\ne0\). Each such value contributes at most one.
* At the literal source \(b=X\) the degree-three fiber contributes at most two, even if it has a triple point of that projection. Overlaps among special values only reduce the sum.

Thus all values in \(\{0,+\sqrt{-\kappa/3},-\sqrt{-\kappa/3},X,\infty\}\) together contribute at most five, strictly below six. There is at least one finite nonspecial branch value. The same reasoning gives a finite nonspecial value at the reverse endpoint, using its actual \(Y\) and level \(-t\). This count concerns the normalization only after its smoothness was proved. It neither presumes that any discriminant zero of a singular affine model is a branch value nor needs a native-prime restriction on \(\kappa\).

[Exact regression](../experiments/check_support_nonpure_rooted_smooth_switch.py) verifies the integral physical normalization, both basepoint coefficients, the singularity and moment-factor identities, and true nonsingular residue-free integer fixtures. This note alone does not show a long path avoids propagated branches or control the original scalar eighth.
