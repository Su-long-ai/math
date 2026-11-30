# One-root-adaptive gap conics at a pinned nonzero subtotal

This strengthens the [fixed-level joint curve cut](long-affine-cubic-projection-witnesses.md#6-a-fixed-level-joint-ordinarycurved-curve-cut)
on the actual long, primitive branch. A selector may now be
chosen after the opposite four-root block **and one actual root
inside the block being counted**. No unconditional assertion
says that a high-energy fibre admits such a selector.

## 1. Statement and score pin

Let \(P\) be an integral cubic of polynomial coefficient height,
with \(n\) actual integer roots in a set \(A\) of polynomial
height in \(M\) and diameter \(O(M)\). The actual two signed
chords in the block are
\[
     (z,x),\quad (w,y),\qquad u=z-x,\quad v=w-y,
     \qquad P(z)-P(x)+P(w)-P(y)=d\ne0 .
\]
The chord orientations are part of the actual labels. Both chord
scores are nonzero. In the original root units assume the selected
solutions have
\[
            |v|\ge M^{1-\rho},\qquad
            \gcd(|v|,|P'(z)|)\le M^\rho                 \tag{1}
\]
for a fixed \(0<\rho<1/3\); in particular \(P'(z)\ne0\).
Here \(x\) is the known actual base of the \(u\)-chord, while
\(z,w,y\) are not exposed. If one prefers the other endpoint as
the known base, reverse orientations and signs accordingly.

For every such fixed \((d,x)\), supply an arbitrary nonzero real
polynomial \(F_{d,x}(u,v)\) of total degree at most two, possibly
using the whole actual input and the entire opposite four-root
block. Then all the selected blocks over the \(n\) possible \(x\)'s
at the fixed exact \(d\) number
\[
                      O_\eta(M^{3\rho+\eta}n).           \tag{2}
\]
The same proof works for bounded higher degree on all \(x\)'s
where the following boundary test is satisfied: after removing
a maximal common power of \(v\), the boundary polynomial
\(F_{d,x}(u,0)\) is not divisible over \(\mathbb R[u]\) by
the pinned cubic
\[
                       Q_x(u)=P(x+u)-P(x)-d .
\]
This test is automatic in degree at most two. All constant-\(v\)
factors are allowed under (1). Without the derivative-gcd/long
hypothesis we do not include those factors in (2).

If a marked chord has zero score at \(d\ne0\), its entire branch
costs \(O_\eta(M^\eta n)\) irrespective of the selector: it has
\(O(n)\) actual pairs, and the other chord has a fixed nonzero
score, with divisor-many lifts. The divisor bound for a nonzero
score \(q\) follows by enumerating signed nonzero gaps dividing
\(q\) and solving the resulting quadratic in the base root.

## 2. Only divisor-many reducible pins, and the regular branch

Only \(O_\eta(M^\eta)\) actual \(x\)'s have \(Q_x\) reducible over
\(\mathbb Q\). Indeed reducibility gives a rational \(z_0\) with
\(P(z_0)-P(x)=d\). If \(a\ne0\) is the leading coefficient of
\(P\), the rational root theorem gives \(a z_0\in\mathbb Z\).
The polynomial \(P^\#(X)=a^2P(X/a)\) is monic integral of
polynomial height. The integers \(X_0=a z_0\), \(X=a x\) solve
\[
                      P^\#(X_0)-P^\#(X)=a^2d\ne0 .
\]
The integer nonzero-score divisor argument bounds all these
pairs, even when \(z_0\notin A\). On these exceptional \(x\)'s,
choose \(z\) in at most \(n\) ways and complete the other chord
by its nonzero score, giving \(O_\eta(M^\eta n)\) total.

Fix one of the remaining \(x\)'s. A real selector can be replaced
by an integral one of polynomial height on all its actual hits,
by maximal nonsingular minors of the monomial evaluation matrix,
as in the preceding fixed-level cut. In higher degree first strip
powers of \(v\) from the real selector. Reduction of \(F(u,0)\)
modulo \(Q_x\) is a rational linear map on coefficient vectors;
if the original vector has nonzero remainder, some rational
nullspace basis vector does too. Choose that one and clear
denominators. In degree two choose any nonzero integral
replacement, then strip all its common powers of \(v\). The
resulting \(F(u,0)\) is nonzero, and is either degree at most
two or has the required nonzero remainder. Since \(Q_x\) is
an irreducible cubic over \(\mathbb Q\), in both cases
\(\operatorname{Res}_u(F(u,0),Q_x(u))\ne0\).

On every actual hit with \(v\ne0\), one has
\[
                  v\mid F(u,0),\qquad v\mid Q_x(u).
\]
The latter is just the score of the \(v\)-chord, with sign.
Thus \(v\) divides a fixed nonzero polynomial-height resultant
and there are only \(O_\eta(M^\eta)\) signed possibilities.
Unless \(F(\cdot,v)\equiv0\), each gives at most \(\deg F\)
values of \(u\). This determines the entire \(u\)-chord from
\(x\), and its prescribed partner score has divisor-many
actual lifts. It remains to handle the at most \(\deg F\)
values at which \(F(\cdot,v)\equiv0\); these will be counted
as separate branches, so no factor-height estimate is needed.

## 3. Actual derivative gcd supplies the terminal pitch

For a fixed such \(v\) and \(x\), an actual free endpoint \(z\)
must satisfy
\[
                     P(z)\equiv P(x)+d \pmod {|v|}.
\]
Partition these roots by \(g=\gcd(|v|,|P'(z)|)\), with \(g\le M^\rho\).
We claim that for each \(g\) its solutions lie in at most
\(3^{\omega(v)}\) lanes of pitch at least \(|v|/g^2\).
Consider \(p^e\Vert v\), and put \(r=v_p(g)\). When \(e\le2r\),
impose no condition at that prime; the discarded pitch \(p^e\)
is charged to \(p^{2r}\). When \(e>2r\), the derivative valuation
of \(P\) at \(z\) is exactly \(r\). Put \(c=P(x)+d\) and substitute
\(Z=z+p^{e-r}t\) in \(P(Z)-c\), then divide by \(p^e\). The
constant term is \(p\)-integral, the coefficient of \(t\) is the
unit \(P'(z)/p^r\), and all higher coefficients are divisible by
\(p\). Ordinary Hensel lifting now gives a genuine \(p\)-adic
root of \(P(Z)-c\) in this class modulo \(p^{e-r}\). There are
at most three such roots in \(\mathbb Q_p\), so at most three
classes of that pitch. CRT gives the stated lanes, including
primes dividing the cubic leading coefficient.

By (1), the resulting pitch is at least \(M^{1-3\rho}\).
In the original extremal application the actual root interval
has diameter \(O(M)\); thus a lane contains \(O(1+M^{3\rho})\)
candidates. More generally (2) uses this diameter
hypothesis; polynomial height of the centre of the interval
does not matter, but the length is relevant here. There are
divisor-many \(g\)'s and subpower-many lanes. For every surviving
\(z\) the prescribed nonzero score and the fixed \(v\) determine
at most two base roots of the second chord. The terminal branch
therefore costs \(O_\eta(M^{3\rho+\eta})\) per \(x\), proving (2).

On the [affine extremal records](extremal-affine-long-primitive-reduction.md),
the true long-gap cut enforces the first assumption of (1).
The [actual mixed gcd cut](true-center-quotient-primitive-denominator.md#1-actual-mixed-gcd-transfer)
with label \(L(z,x)=P'(z)\) on the disjoint other chord enforces
the second, after a relative power-small deletion for fixed
\(\rho>0\). A derivative zero restricts \(z\) to at most two
actual roots, and these zero labels are separately negligible:
one fixed slot is bounded by \(T^{7/8}\) via Hölder on the
remaining seven scalar phases. Exposing the opposite four-root
block fixes \(d\) and leaves \(O(n^4)\) outer choices, so (2)
on the trim gives \(O_\eta(M^{3\rho+\eta}n^5)\) for a supplied
adaptive conic. A list of \(J\) conics costs a factor \(J\).
For a record at \(T\ge M^\epsilon n^5\), choose
\(3\rho+\eta<\epsilon\) (with room for the list as needed).
Thus these marks are negligible. The exact \(d=0\) contribution
is independently at most \(M^\eta n^4\) in the full scalar
collision count by the one-chord score fibre bound.

## 4. Actual ordinary/curved marks, and the boundary obstruction

For the depressed \(P(z)=z^3+kz\) write \(g(h)=h^3+4kh\),
\(H=u+v\), \(C=g(u)+g(v)\), and \(N=(4d-C)/3\). For \(x\ne0\),
**every nonzero adaptive affine line in \((H,C)\)** passes the
boundary test on a good irreducible pin: at \(v=0\) it is
\[
                     A u+B g(u)+C_0 .
\]
If \(B\ne0\) this cubic has no quadratic term, whereas \(Q_x\)
has nonzero quadratic coefficient \(3x\), so they cannot be
proportional. The case \(B=0\) is immediate. Rational replacement
can be done in the three-dimensional space of actual linear
\((H,C)\) evaluations, so the automatic test is preserved.
The conclusion is the same for \((H,N)\) at fixed \(d\).
If \(x=0\) occurs, it is only one actual pinned root and is
cheap. In using depressed coordinates with moving coefficients,
the pitch proof is in original root units as in §3, rather
than asserting the depressed interval still has diameter \(M\).

For joint \((H,C)\) conics, boundary nondegeneracy is necessary
for this particular resultant argument. The exceptional linear
space of their coefficients at a good pin has dimension three:
evaluation at \((H,C)=(u,g(u))\) modulo \(Q_x\) is a linear
map from the six-dimensional conic space onto the span of
\(1,u,u^2\) (the corresponding monomials in \(H\) already
surject). The simplest kernel vector is
\[
          \Phi_0=C+3xH^2+(3x^2-3k)H-d .
\]
On true blocks, \(\Phi_0=0\) and \(v\ne0\) imply
\[
                   2xu+(x-y)(x+y+v)=0,                  \tag{3}
\]
so \(x\mid y w\) for \(w=y+v\). In the fixed depressed root
units this prototype is impossible on the additional trim
\(|x|\ge M^{1-\rho}\), \(\gcd(x,y),\gcd(x,w)\le M^\rho\),
provided \(3\rho<1\). The identity (3) is exact: subtract the
true \(d=P(x+u)-P(x)+P(y+v)-P(y)\) from the displayed \(\Phi_0+d\)
and factor \(3v\).

That extra pair-root gcd trim is itself available on the affine
extremal records for roots in their original units (or for any
fixed primitive integral affine shift of them). For nonzero
roots, at each \(g\ge M^\rho\) put \(A_g=\{z\in A:g\mid z\}\).
Local affine height and Hölder on two marked root slots give,
relative to \(T\), a bound
\[
        \ll \min(g,M)^{-\epsilon/4} (|A_g|/n)^{5/4}.
\]
Indeed both root slots use \(\|F_{A_g}\|_8\), the six other
slots use the full eighth norm, and the local extremal bound
in one actual residue progression gains height in both slots.
Sum \(g\) by \(\sum_g |A_g|\ll_\eta M^\eta n\) (the divisor cap)
and \((|A_g|/n)^{5/4}\le |A_g|/n\). Zero fixed roots are negligible
as above; the long-\(x\) assumption follows by the short physical
interval cut, in the fixed units. This separate argument does
not remove the entire three-dimensional boundary-kernel space,
nor force any joint affine or quadratic mark in an unfiltered
scalar collision.
