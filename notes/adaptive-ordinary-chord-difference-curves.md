# Adaptive curve cuts on the ordinary planar chord difference

This is a restricted upper on the actual ordinary-horizontal
chord cloud \((h,V)\), rather than on
[the curved horizontal lift](cubic-gap-curved-chord-energy.md).
No such curve list is known to capture the generic nonzero scalar
score pairing.

Work on the positive injective tail of \(f(X)=X^3+kX\).
The true nonzero ordered chords are \(e=(x,y),e'=(x',y')\)
with \(h=x-y,\ h'=x'-y'\) and true cubic scores \(V,V'\).
For the first four-root block use the ordinary planar
displacement
\[
                       (T,D)=(h'-h,V'-V).
\]
Any other fixed signs can be written in this difference
orientation by reversing one actual chord. A polynomial
curve is **nonvertical** here if its nonzero polynomial
in \((T,D)\) has no nonconstant factor in \(T\) alone
(over \(\mathbb Q\)). Its coefficients may have polynomial
height. Bounded degree is fixed throughout.

## 1. Divisor elimination and the true boundary

Let \(F(T,D)=0\) be a supplied nonvertical curve, and expose
the first actual chord. Since \(h'\mid V'\), the curve equality
implies
\[
                         h' \mid F(-h,-V)
\]
after integer clearing of the coefficients. If this known
value is nonzero, enumerate its signed divisors. At each \(h'\),
the specialization \(F(h'-h,Y-V)\) is nonzero since there is
no vertical factor. Thus there are only boundedly many possible
\(V'\). At fixed \(h',V'\), the true positive center has at most
one lift in
\[
             4V'=h'\big((h')^2+3(S')^2+4k\big).
\]
Consequently these true first blocks number \(O(M^\eta n^2)\).
The same argument works with a varying \(F_e\) after the entire
first chord whenever this actual boundary value is nonzero.

For one fixed global \(F\), the exceptional first chords
\(F(-h,-V)=0\) number \(O_D(n)\). The map
\((x,y)\mapsto(h,V)\) is dominant over \(\mathbb C\): for a
generic fixed \(h\ne0\), the score varies as a genuine
quadratic in the center. A nonzero polynomial composed with
this map therefore remains nonzero. The elementary two-variable
polynomial zero bound in the actual \(A\times A\) costs \(O_D(n)\).
For every exceptional exposed chord apply the same bound to
\(F(h'-h,V'-V)=0\) on \((x',y')\). This handles all of them
at \(O_D(n^2)\) block cost.

## 2. Arbitrary degree, with one actual-root adaptivity

Now supply \(F_x\) after seeing the first actual endpoint \(x\)
alone. The boundary point \((-h,-V)\) traces the exact graph
\[
                    D=P_x(T)=f(x+T)-f(x)
\]
as \(y\) varies. The only way the exceptional equation can
hold identically as a polynomial in \(y\) is if \(F_x\) has
the factor \(D-P_x(T)\). On all-four-distinct positive roots
this factor can be deleted **without losing one actual block**.
Indeed if the displacement satisfies it, then with
\(T=h'-x+y\),
\[
 V'-V=f(y+h')-f(x),\qquad
            V'=f(y+h')-f(y).
\]
The two chords \((x',y')=(y'+h',y')\) and \((y+h',y)\)
have the same signed nonzero gap and the same score. The
formula for the centers forces
\((2y'+h')^2=(2y+h')^2\).
Thus \(y'=y\) is a repeated actual root, or
\(x'=y'+h'=-y\), impossible on the positive actual tail.
The latter algebra does not require the hypothetical root
\(y+h'\) to be on the tail.

Remove all copies of this graph factor. The remaining
boundary equation is a nonzero bounded-degree polynomial
in \(y\) for each fixed actual \(x\), so there are \(O_D(1)\)
exceptions per \(x\). Its coefficients and clearing heights
remain polynomial because the removed factors are monic in \(D\)
and degrees are fixed. Use the same absolute \(O_D(n)\)
polynomial bound for the other chord on each exception.
Together with §1 this proves \(O(M^\eta n^2)\) actual
four-distinct first blocks **per supplied curve** under this
one-root adaptivity.

## 3. Full first-chord adaptivity for quadratics

Supply any nonvertical \(F_e\) of total degree at most two
after the entire first actual chord. The nonzero boundary
is already handled. In the zero case translate to
\[
        Q(X,Y)=F_e(X-h,Y-V),\qquad Q(0,0)=0 .
\]
On the true second chord set \(C'=V'/h'\in\mathbb Z\).
Substitute \(X=h',Y=h' C'\) and divide by \(h'\ne0\):
\[
 h' B(C')+A(C')=0,\quad
       \deg B\le2,\quad \deg A\le1 .                         \tag{1}
\]
If one of \(A,B\) vanishes identically, or both vanish
at the actual \(C'\), only boundedly many cofactors are
possible; the nonzero \(Q\) prevents both polynomials
from vanishing identically. At each fixed \(C'\) use
the definite norm \((h')^2+3(S')^2=4(C'-k)\);
the attained target is nonzero, giving divisor-many chords
uniformly.

For the remaining cases cancel the rational gcd of
\(A,B\) and write the resulting coprime integer polynomials
as \(A_0,B_0\), after one common clearing. If \(B_0\)
is nonconstant, the actual relation \(B_0(C')\mid A_0(C')\)
forces it to divide a fixed nonzero integer polynomial
Bézout combination of \(A_0,B_0\). This has polynomial height.
Thus there are only divisor-many \(C'\)'s, followed by the
same definite norm count.

If \(B_0\) is constant, either \(A_0\) is nonconstant
linear, giving \(C'=\lambda h'+\mu\) over fixed-height
rationals, or \(h'\) is constant. The latter case has
\(A=-h_*B\) identically. Since \(\deg A\le1\) it gives
\[
              Q(X,Y)=(X-h_*)(b_0X+b_1Y),
\]
contrary to nonverticality. In the genuine linear-cofactor
case complete the norm:
\[
          (h'-2\lambda)^2+3(S')^2=4(\lambda^2+\mu-k).
\]
The right side, after rational clearing, is a fixed
nonzero definite target (an actual positive \(S'\) rules
out zero). The uniform divisor norm estimate applies.
Consequently every exposed chord has only \(O(M^\eta)\)
actual second chords for each of its supplied nonvertical
quadratics. This proves \(O(M^\eta n^2)\) block cost,
without requiring the earlier boundary value to be nonzero.

## 4. Collision budgets and the real limitation

At any exact scalar score the other true block has at
most \(O(M^\eta n^2)\) possibilities, so each of the
above selectors costs \(O(M^\eta n^4)\) in the actual
eight-root count. A list of \(J\) curves in the indicated
scope costs \(O(M^\eta Jn^4)\), allowing \(J\le n\)
at target scale. The forbidden dependence is on the
unexposed partner chord or any scalar datum of the
other block, in particular its exact \(d\): supplying
\(D=d\) after that block would simply encode the original
equation. A vertical ordinary comparison is likewise
different, and its boundary fibre can indeed be linear
in \(n\).

Arbitrary full-first-chord cubic or higher selectors
are not asserted to have the same fourth-scale bound.
For instance if \(Q(X,Y)=Y-X P(X)\) with \(\deg P=2\),
the substituted curve requires
\(3(S')^2=4(P(h')-k)-(h')^2\). This reduces to a
binary norm when the resulting quadratic and its
completed level are nonzero, but a vanishing leading
coefficient or level can produce actual many-pair
linear or parabolic branches. The degree-two proof
avoids those exceptional cases by the definite norm.

A concrete cubic exception is already possible with all four
actual roots distinct: after the first chord \(e=(x,y)\)
choose any fixed \(c\in A\setminus\{x,y\}\) and use
\[
 Q(X,Y)=Y-\big(f(c+X)-f(c)\big),\qquad
 F_e(T,D)=Q(T+h,D+V).
\]
All actual second chords \((x',c)\) with
\(x'\in A\setminus\{x,y,c\}\) satisfy it. Thus the
uniform divisor-sized per-chord claim in §3 is genuinely
false for arbitrary adaptive cubics. This example describes
first-block multiplicities, not a lower bound for the
unrestricted scalar moment.

## 5. Any bounded degree: fixed saving except lines and parabolas

There is an intermediate result with the same full-chord
adaptivity and arbitrary bounded degree \(D\).
After exposing the first chord and \(F_e\), form the
nonzero polynomial curve in the **true** other coordinates
\[
 {\cal C}_e(h',S'):\quad
 F_e\!\left(h'-h,\ \frac{h'((h')^2+3(S')^2+4k)}4-V\right)=0 .
 \tag{2}
\]
Its degree is at most \(3D\) and it is nonzero by dominance.
Keep only points on irreducible components **other than
rational affine lines and parabolic conics** (a conic with
singular degree-two homogeneous part). Then
\[
               O_{D,P,\eta}(M^{1/3+\eta}n^4)
\]
is the mixed eight-root bound per supplied curve. At
\(n\asymp\sqrt M\), this allows a list of length
\(n^{1/3}\) at target scale. The restrictions on actual
component type are indispensable.

Indeed, rational points on any non-\(\mathbb Q\)-defined
geometrically irreducible component must also lie on a
distinct Galois conjugate and are bounded by Bézout.
A rational conic with nonsingular homogeneous part and
geometrically irreducible has, after completing the square,
a nonzero binary norm target. The affine translation and
rational clearing are of polynomial height, and the uniform
norm bound applies also in the split case. Component coefficients
have polynomial height uniformly: after integer primitive
clearing, a fixed-degree Kronecker substitution into a univariate
indeterminate preserves every coefficient of a factor, so the
fixed-degree univariate factor coefficient bound suffices.
For any component of degree at least three, use
[Bombieri–Pila, Theorem 5](https://people.maths.ox.ac.uk/pila/Ovals.pdf)
in the actual \(O(M)\) square for \((h',S')\) (translate
the negative gap range if necessary). It gives
\(O_{D,\eta}(M^{1/3+\eta})\) regardless of the polynomial
height. Each true point fixes both actual chord endpoints.
There are at most \(n^2\) actual first chords, and the
other block at its exact score costs \(O(M^\eta n^2)\)
as before. This is a component classification for a
supplied curve, not a claim that the residual naturally
sits on those components.

[Finite checks](../experiments/adaptive_ordinary_chord_curves_checks.py)
exercise the exact moving boundary factor, quadratic
divisor and completed norm cases, and the genuine cubic
exception. The asymptotic counts are proved above,
not inferred from those checks.
