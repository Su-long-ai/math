# Crossed norm tags and adaptive curves on the actual resultant pair

This is a quantitative combination with the original resultant
off-diagonal. It does **not** assert that the whole off-diagonal
is contained in these curves. All statements below are for pure
cubes on actual positive roots \(A\subset[1,M]\), \(n=|A|\).

Write the four true oriented chord roles as \(1,2,s,4\), with
\[
 h_i=x_i-y_i,\quad S_i=x_i+y_i,\quad
 C_i=(h_i^2+3S_i^2)/4,\quad V_i=h_i C_i.
\]
Assume eight distinct actual roots and
\(V_1-V_2=V_4-V_s\). In the **crossed** independent pairing use
\[
 D=V_1+V_s=V_2+V_4,\quad L=h_1,\quad H=h_2,\quad
 U=D-H(C_1+C_s),\quad W=LH,\quad N=U^2+W^2>0.
 \tag{1}
\]
The two resultants are the genuine four cross factors of the
block \((1,2)\) and of the block \((s,4)\):
\[
 R=\frac{LH}{4}\big((S_2-S_1)^2-(L-H)^2\big),\quad
 R'=\frac{h_s h_4}{4}\big((S_4-S_s)^2-(h_s-h_4)^2\big).
 \tag{2}
\]
For example \(R=(x_1-y_1)(x_1-x_2)(y_2-y_1)(y_2-x_2)\).
Thus \(W\) in (1) really is a factor of the first resultant.
We may discard the two branches \(L=H\) or \(h_s=H\) at absolute
\(O_\eta(M^\eta n^4)\) cost: in either case the score difference of
two genuine same-gap chords is specified by the other two chords.
At nonzero score difference apply the same-gap cubic factorization
from [the ordinary-gap note](dominant-prime-actual-gap-profile-mean.md);
at zero use bounded same-gap equal-score mates and the scalar
fourth moment. Also \(D=0\) costs \(O_\eta(M^\eta n^4)\) by two
equal-score pair counts. From now on retain \(L\ne H,\ h_s\ne H\).

**Claim.** At a supplied nonzero exact \(N\), after exposing
\((U,W,L,H)\) from (1) but before choosing actual individual chords,
supply at most \(J\) nonzero polynomials \(F(R,R')\) of bounded
degree and polynomial coefficient height. The true tuples on
at least one of those curves cost
\[
                      O_{\eta,d}(M^\eta (1+J)n)
                     \quad\text{per exact }N.             \tag{3}
\]
This includes arbitrary supplied lines/ratios, as well as nonlinear
curves in the **two different actual resultants**. The bounded
degree, coefficient-height exponent, and polynomially attainable
tag height are fixed in the constants. The curve list must not
vary with the actual first chord or the two remaining centers.
A nonzero real polynomial can be used by rationalizing its
attained integer zero set with a nonzero coefficient kernel
vector of polynomial height, using the fixed monomial count.

## 1. First expose only the true gap labels

The sum-of-two-squares divisor bound for \(N\) gives divisor-many
\((U,W)\). The nonzero \(W\) similarly gives divisor-many \(L,H\).
For each such fixed exposure take one supplied curve. Strip
powers of \(R'\) from it, harmless since \(R'\ne0\). Its boundary
\(B(Z)=F(Z,0)\) is now nonzero. Among actual first chords of the
fixed gap \(L\) there are at most \(n\) choices, and (1) gives
\[
                         (h_s-H) C_s=U-(L-H)C_1.        \tag{4}
\]
The right side is nonzero because \(h_s\ne H\), so the other
inner chord \(s\) has divisor-many choices: choose \(C_s\) as a
divisor, determine \(h_s\), then \(S_s^2\).
It follows that \(D\) is known after the first chord and
divisor-many completions, rather than being a freely supplied
integer label.

Put \(t=S_2\) for the moment. Because \(h_4\mid R'\) and
\(h_4\mid V_4=D-V_2\), the equations imply that \(h_4\) divides
both
\[
 B\!\left[\frac{LH}{4}\big((t-S_1)^2-(L-H)^2\big)\right],
 \qquad 4D-H(H^2+3t^2),
\]
with the harmless fixed-degree denominators cleared in the first.
If their integer resultant in \(t\) is nonzero, then \(h_4\)
has only divisor-many possibilities. Section 2 handles **all**
the exceptional first choices where this resultant vanishes.

Given \(h_4\) the remaining true centers must satisfy
\[
       3(H S_2^2+h_4 S_4^2)=4D-H^3-h_4^3.                 \tag{5}
\]
For a nonzero right side this has divisor-many solutions
through the coefficient-uniform nonzero binary quadratic norm
bound, multiplying by \(H\) and extracting the square part
of \(Hh_4\). A square split case factors as a difference of
squares. Zero norm requires additional care, supplied in §3.

## 2. No loss from zero divisibility resultants

Assume the resultant in §1 vanishes and fix one root \(r\) of
\(B\) giving the common root. By (2) that common value of \(t\)
is \(S_1+w\) for some \(w\) from the finite list
\[
                          w^2=(L-H)^2+4r/(LH).
\]
These \(w\)'s are selected before the individual actual
first chord. At the common root \(V_2=D\), so (1) gives
\[
 C_s=\frac{H^2-L^2+6w S_1+3w^2}{4}-U/H.                \tag{6}
\]
For a given nonrational \(w\), two different attained integral
\(S_1\)'s cannot give integral \(C_s\)'s by subtraction in (6).
Thus at most one \(S_1\) occurs for that \(w\).
If \(w=0\), \(C_s\) is fixed, with divisor-many actual
chords in its definite norm row. Then (4) fixes \(C_1\)
since \(L\ne H\), hence finitely many first chords.

For rational \(w\ne0\), write (6) as a rational nonconstant
affine polynomial \(A(S_1)\). Its rational coefficients have
polynomial height; for a rational \(w\), \(r\) is a rational
root of the integer \(B\), so this follows from the rational
root bound (or direct rationalization of the equation for \(w\)).
In (4) the right side is the exact quadratic polynomial
\[
                  G(S_1)=U-(L-H)(L^2+3S_1^2)/4 .
\]
The **actual integer** \(C_s=A(S_1)\) divides \(G(S_1)\).
If \(G\) does not vanish at the root of \(A\), clear
denominators and eliminate the linear factor to see that
\(C_s\) divides a fixed nonzero polynomial-height integer.
Indeed if \(r_0 A(s)=a s+b\) with integers \(a\ne0,b,r_0\),
then \(a S_1\equiv-b\bmod C_s\); multiply \(G\) by \(4a^2\)
and substitute \(-b\) in the resulting polynomial in \(a S_1\).
There are divisor-many choices of \(S_1\).
If \(A\mid G\) over \(\mathbb Q\), (4) makes \(h_s\) a
nonconstant rational affine function \(m S_1+b_0\) because
\(G\) is genuinely quadratic. The actual identity
\[
              (m S_1+b_0)^2+3 S_s^2=4 A(S_1)
\]
is a definite norm equation after clearing denominators and
completing the square in \(S_1\). Its constant is either
nonzero (divisor-many lifts) or zero (at most one lift);
the polynomial height is uniform. This covers even a
simultaneous zero of the two elimination factors.
For every \(S_1\) obtained in these cases the first chord is
determined and (4) gives divisor-many \(s\)'s. Then choose
an actual chord \(2\) of gap \(H\) in at most \(n\) ways,
and lift its prescribed nonzero \(V_4\). The entire zero-resultant
branch therefore fits (3).

## 3. Zero-norm lines in the two genuine remaining centers

If the right side of (5) vanishes and both centers are positive,
there are no solutions unless \(S_4=\theta S_2\) with
\(\theta=\sqrt{-H/h_4}\) positive rational.
For \(F\) not identically zero on this line after (2) is
substituted, the number of centers is bounded by its fixed
degree. The only remaining branch has an actual algebraic
identity in the free center. Its apparent one-dimensional
cost can be controlled **globally** rather than per first chord.

Set \(a=LH/4,\ c=-a(L-H)^2\) and
\(c'=-(h_s h_4/4)(h_s-h_4)^2\). Along this line the image is
\[
 R=a(t-S_1)^2+c,\qquad
 R'=\rho a(t-S_s/\theta)^2+c',\qquad
 \rho=-h_s/L\ne0.                                      \tag{7}
\]
Let \(\zeta=S_1-S_s/\theta\).
If \(\zeta=0\), the image is the whole affine line
\(R'-\rho R=c'-\rho c\). Otherwise it is Zariski-dense on
the absolutely irreducible parabola
\[
 (R'-\rho R-\beta)^2=\gamma(R-c),\quad
 \gamma=4\rho^2 a\zeta^2\ne0,\quad
 \beta=\gamma/(4\rho)+c'-\rho c .
\]
Absolute irreducibility follows by the affine change replacing
\(R'\) by \(R'-\rho R-\beta\), giving an equation linear in \(R\).
If \(F\) is identically zero on the image, one such line or
parabola is an irreducible component of \(F\); there are only
boundedly many. Its coefficients determine \(\rho,c'\) from
the displayed formulas (the coefficient of \(R'^2\) is normalized
to one for a parabola). Hence \(h_s=-L\rho\) is fixed, and
\(c'=-(h_s h_4/4)(h_s-h_4)^2\) has at most three possible \(h_4\)'s.
This fixes \(\theta\) and \(\zeta\) up to at most two choices,
using \(\gamma\) for nonzero \(\zeta\) and \(\zeta=0\) for lines.

Now \(S_s=\theta(S_1-\zeta)\) and the *inner* score equality
at zero norm reads
\[
 3L S_1^2+3h_s\theta^2(S_1-\zeta)^2
        =H^3+h_4^3-L^3-h_s^3 .
\]
When \(\zeta\ne0\) its linear coefficient is nonzero, so there
are only finitely many \(S_1\)'s. When \(\zeta=0\), the quadratic
coefficient could vanish only if \(h_s=-L/\theta^2\). As
\(h_4=-H/\theta^2\), equality of the constants then forces
\((1-\theta^{-6})(L^3-H^3)=0\).
We have discarded \(L=H\), and \(\theta=1\) would give
\(h_s=-L,S_s=S_1\), making \(s\) the reverse of the first
chord, impossible with distinct roots. Thus the identity
case always has only boundedly many first-and-inner chords
at each component and at the fixed \((U,W,L,H)\).
Choosing its remaining center in at most \(n\) ways is
legitimate. This handles the zero-norm lines and proves (3).

## 4. How the crossed tag can actually be extracted

The [Gaussian signed-prime average](gaussian-cofactor-singleton.md)
applies literally after replacing its exact subtotal by \(D\),
its inner cofactor label by \(C_1+C_s\), and comparing the
outer length \(H=h_2\). The analytic proof uses the exact
fourth-scale ordinary-gap squared norm and domination of the
joint inner squared norm by its gap marginal, not a particular
sign of the added cofactor. Here once \(1\) is fixed,
\(V_s=D-V_1\), whose binary score profile is \(r_V(V_1-D)\)
by the exact orientation symmetry. Similarly for the outer pair
\(V_4=D-V_2\). Thus both fourth-scale squared norms are the
same ordinary ones. For each split prime choose one Gaussian
root and match \(H(C_1+C_s+\iota_p L)=D\bmod p\);
the proof uses that two different exact joint labels can collide
only at prime divisors of their nonzero squared distance.
The dominant band \(P_0=n^{1+\kappa}\), \(0<\kappa<\delta\),
at \(M\asymp n^2,T\ge n^{5+\delta}\) then gives
\(\gg T/\log n\) actual nondegenerate marked mass in \(p\mid N\),
after unit, repeated-root, same-gap, and public-predicate
pruning on exactly the same scale. Every actual \(N>0\)
has boundedly many prime labels in that band.

Thus this combines an actual extraction preserving a true
factor of \(R\) with a first-scale exact norm-and-resultant-curve
upper. The extracted configurations are not forced to have
a short norm list or to lie on the supplied bounded-degree
curves. The unrestricted resultant off-diagonal and the scalar
eighth-moment bound remain OPEN.

## 5. A nondegenerate sharp family and the fixed-cubic extension

The \(n\) in (3) cannot be dropped uniformly, even under the
public nondegenerate predicate. Keep the two actual inner chords
\[
       1=(5,15),\qquad s=(29,27)
\]
and set
\[
       2=(m+9,m-9),\qquad 4=(3m-1,3m+1).
\]
Then \(H=18,h_4=-2,L=-10,h_s=2\), \(D=1456\),
\(S_4=3S_2\), and these are exactly a noncoincident-center
parabola of §3 at one fixed \(N>0\). All eight positive roots
are distinct for sufficiently large \(m\); the leading ratio
in (7) is \(1/5\), so \(R\ne R'\) for all large \(m\).
The complete
ordinary defect is \(-24\). Pairs of positive and negative
ordinary sums, as polynomials in \(m\), never agree identically;
the same is true of squared pair sums. Thus finitely many
\(m\)'s exhaust all exceptions to those inequalities. The first
positive triple can be chosen as \(5,m-9,29\); its score is
\((m-9)^3+24514\), strictly between consecutive positive cubes
for all large \(m\). Consequently the public triple exception
does not apply. Taking \(K\) successive sufficiently large
\(m\)'s produces \(\asymp K\) actual ordered tuples in one
root set of size \(\asymp K\), at the same exact norm and one
parabolic resultant curve. This witnesses sharpness of the
*supplied-fibre exponent*, not a high-moment example.
The relevant lengths remain bounded before any common dilation.
The [exact finite checks](../experiments/cross_norm_resultant_curve_checks.py)
also exhibit a genuine zero-elimination-resultant branch and
a genuine coincident-center line.

For any fixed integral cubic one can work on the same-sign
injective tail of its integral depressive coordinates with
\(f(X)=X^3+kX\), taking all transformed coordinates positive
after a harmless overall sign choice. Put
\(C_i=(h_i^2+3S_i^2)/4+k>0\).
The resultants in (2) still refer to the actual transformed
gaps; they are a fixed nonzero rescaling of the original
resultants. All norm and division steps apply unchanged
with this added constant, except for the scalar right side
in (5), which is \(4D-H^3-h_4^3-4k(H+h_4)\).
In particular (6) compares two cofactors so the fixed \(k\)
cancels there; \(G\) includes the \(k\) in \(C_1\).
The decisive potential identity at the end of §3 becomes
\[
 (1-\theta^{-2})(L-H)
 \big((1+\theta^{-2}+\theta^{-4})(L^2+LH+H^2)+4k\big)=0 .
\]
With \(L\ne H\) and at least one of \(|L|,|H|\) above a
fixed bound depending on \(k\), the bracket is positive.
Then only \(\theta=1\) remains and again reverses the
first chord. The omitted family with both gaps bounded
has a fourth-scale budget: choose the actual \(1,2\)
at at most \(O_k(n^2)\) cost at these finitely many pair
lengths; their exact subtotal leaves at most
\(O_\eta(M^\eta n^2)\) other two-chord completions by
the binary difference bound, including the zero subtotal.
Boundedly many head roots also have the usual fifth-scale
budget by the shifted seventh moment. This proves the
same norm-and-curve statement for a fixed cubic on the
indicated trimmed part, and permits the same analytic
extraction there.
