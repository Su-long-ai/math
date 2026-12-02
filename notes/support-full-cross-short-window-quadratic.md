# All positive-window quadratic pencils at fixed literal defect

This is a supplied-pencil result, not the main scalar estimate. Work with
\(f(x)=x^3+\kappa x\) for fixed integer \(\kappa\). Fix four pairwise
distinct positive integral anchors, two on each side, and a polynomial
moving four-root block with rational coordinate functions of degree at
most two. The four true moving roots must be positive integers and all
eight roots distinct at the counted parameters; **no positivity outside
the actual parameter set** is needed. Assume the moving ordinary and
cubic defects \(h\ne0,t\ne0\) are literal constants, and the anchor
cubic defect is exactly \(-t\). Write \(K_{16}\) for the product of
the sixteen opposite-side differences between all eight roots. Say
the pencil is geometrically affine if its image is contained in an
affine line, regardless of the chosen parameter.

**Theorem.** For a supplied non-affine quadratic pencil and a prescribed
signed squareclass of \(K_{16}\), there are \(O_{\kappa,\epsilon}(M^\epsilon)\)
records of height at most \(M\), unless \(|t|\ll_\kappa 1\).
In the pure cube case the exception can be removed. The bound is
uniform in moving coefficients, anchors, parameters and prescribed
squareclass. More generally, without the non-affine or \(t\)-size
conditions, the conclusion holds whenever the product is not a
constant times a formal rational square. For the first statement,
the exact-literal \(t\) has no large prime divisor in the exceptional
quadratic mechanism. No inference that an uncontrolled collection of
pencils is a payable menu is made.

## 1. Nonformal quadratic products: divisor bound

We can use an integer parameter \(j\), with \(|j|\ll M\), as follows.
If the image is an affine line, take an actual nonconstant physical
endpoint. For a non-affine pencil, the reductions below show a
nonconstant *linear* function among either side's pair sum or one
side's signed gap. Take that actual integer as parameter. If there are
three records, interpolation at their distinct \(j\)'s gives coefficients
of height \(M^{O(1)}\), regardless of the height of the previous
parameter. Fewer than three records require no proof. Different values
of the original parameter give different \(j\)'s in the non-affine
case, and on an affine line each \(j\) determines the record.

Clear denominators and factor the nonzero product over \(\mathbb Q\);
write \(K_{16}=c\prod_i F_i(j)^{m_i}\) with primitive integral, distinct
irreducible polynomials \(F_i\). Their degrees are at most two and
all coefficients have polynomial height (coefficient bounds for
factors, or the fixed-degree root bound). Retain the odd \(m_i\)'s.
The support of the squarefree part of each \(F_i(j)\) is contained
in the primes dividing the prescribed class, numerator and denominator
of \(c\), or a pairwise resultant of odd factors. Each resultant is
nonzero. This follows from the integer resultant identity evaluated at
\(j\). Every listed integer has polynomial height; a class that is
actually represented also has \(|\mathrm{sf}(K_{16})|\ll M^{16}\).
There are \(O_\epsilon(M^\epsilon)\) choices of each signed factor
class.

If one odd factor is quadratic, write
\(a j^2+b j+c_0=d v^2\) for its assigned class. Then
\[
 (2aj+b)^2-ad(2v)^2=b^2-4ac_0\ne0.
\]
If \(ad\) is a positive square use ordinary divisors. Otherwise work
in the quadratic integer ring: \((2aj+b)+2v\sqrt{ad}\) is integral,
has fixed nonzero norm and both embedding sizes of polynomial height.
Its principal ideal is among the \(M^{o(1)}\) integral ideals dividing
the norm ideal. In each principal ideal, ratios are units; real
quadratic units of absolute value \(>1\) are separated from 1 by at
least the golden ratio, from the integer trace and norm \(\pm1\);
imaginary quadratic fields have at most six units. Each ideal permits
\(O(\log(2M))\) lifts, uniformly even while the quadratic field varies.
No regulator, class group, Siegel, or rank estimate is required.

If every odd factor is linear, at least two survive: \(K_{16}\) has
even degree. Indeed every nonconstant moving root contributes its
degree twice among the anchor cross factors, and the four internal
factors occur in pairs \(H\pm(U+V),H\pm(U-V)\). For two distinct
linear factors \(a j+b=d v^2,\ a'j+b'=d' w^2\), eliminate \(j\).
The resulting nonzero difference of scaled squares is a quadratic
norm equation by multiplying by one coefficient; the same argument
applies. This proves the claimed uniform divisor bound in all
nonformal cases.

## 2. Reducing a truly quadratic polynomial pencil

Swap the sides if necessary to take \(h=2H>0\). Put the moving
roots \((A+U,A-U; A-H+V,A-H-V)\). The literal identity is
\[
 A U^2-(A-H)V^2+HA(A-H)=C,\qquad
 C=(t-2\kappa H-2H^3)/6.
\]
If \(A\) is constant, a true positive record has \(A,A-H>0\).
The identity factors over \(\overline{\mathbb Q}\) into two linear
forms in \(U,V\) with constant product. Constant nonzero product makes
the functions constant; zero product gives an affine line.

If \(\deg A=2\) and either gap is quadratic, both are and signs may
be chosen so that the quadratic coefficients agree. Degree five then
forces \(U-V=d\) constant. The result is
\[
 H V^2+2d A V+H A^2+(d^2-H^2)A=C.
\]
When \(d\ne\pm H\), translating the nonsingular quadratic part
factors this into two affine linear forms with constant product. If
\(d=\pm H\), the displayed equation is a single square. In either case
a nonconstant polynomial solution lies on an affine line. Thus a
non-affine pencil with quadratic center has gaps of degree at most one.
The bracket \(U^2-V^2+H(A-H)\) is then constant \(k\), since its
product by \(A\) is \(C-HV^2\).

For \(k\ne0\), \(V\) is nonconstant,
\(A=(C-HV^2)/k\), and the other equation is
\[
 U^2-(1+H^2/k)V^2=k+H^2-HC/k.
\]
Hence either \(U=\rho V\) with positive rational \(\rho\ne1\) (after
gap signs), \(C=H^3\rho^2/(1-\rho^2)^2\); or \(U\) is constant,
\(k=-H^2\), \(C=HU^2\). These claims follow by leading coefficients
and constant product of the two linear factors. For \(k=0\) there
is the additional short-window case \(V\) constant, \(C=HV^2\),
\(A/H=1+(V/H)^2-(U/H)^2\). A non-affine pencil with linear center
either has quadratic gaps (treated in section 4) or is affine. The
desired linear integral parameter is now evident.

## 3. Quadratic centers: short positive windows

The convex \(0<\rho<1\) and constant-\(U\) cases are precisely the
[positive-tail cases](support-full-cross-frozen-quadratic-pencils.md):
their leading center coefficient is positive, so the lower-degree
gaps do not affect eventual positivity. The former formal cases give
\(H^2\ll|\kappa|\) and bounded \(t\); the latter are impossible.

For the new constant-\(V\) case set \(v=V/H>0,\ q=U/H\).
The negative roots are \(H(v^2-q^2\pm v)\), so true positivity
requires \(v>1\). The two odd absolute endpoints of the internal
factor are \(v-1,v+1\), in the variable \(q^2\). A positive anchor's
two external factors supply an edge with squared endpoints differing
by \(2v\) and mean strictly less than \(v^2\); a negative anchor's
edge has signed endpoints differing by 1, with product strictly
less than \(v^2+1\). Neither can meet the odd absolute endpoint
\(v+1\): its square exceeds \(v^2+v\); a length 1 edge meeting it
has product at least \(v(v+1)>v^2+1\). This excludes formal parity.

For the concave proportional case let \(r=1/\rho\in(0,1)\),
\(D=1-r^2\). In scaled absolute parameter coordinates the two
odd internal endpoints are \(1-r,1+r\). Each positive anchor gives
an edge of length \(r\) in a signed lift, each negative anchor length
1. The anchor value for an edge joining \(v,v'\) with signed
length \(\ell\) is
\[
 H(\ell^2-vv')/D>0.
\]
Folded edges (a crossing of zero) are allowed. These statements come
directly from the two roots scaled by \(H\): the positive pair uses
the concave profiles \((1-v^2\pm v)/D\), the negative pair uses
\((r^2-v^2\pm r v)/D\); the intrinsic odd endpoints follow by
subtracting the two pairs. Work in the degree-ten polynomial in the square of the
parameter. Formal parity in the original parameter requires even
multiplicity of every nonzero root in this square variable. Zero is
then even as well, since the total degree is even; thus an incidence
at zero can be counted once in the edge graph. If any
edge is not real in a signed lift, its complex roots have real part
of absolute value \(\ell/2\); such roots cannot cancel with the
other length, and the other anchor of the same length has different
roots. Thus formal parity uses only real edges. A loop is possible
once per length, at absolute vertex \(\ell/2\), and identical edges
of a given length would duplicate an anchor.

In the multigraph of absolute vertices, formal parity requires a
simple path from \(1-r\) to \(1+r\), plus an all-even residual
multigraph. Lift the path step by step starting at signed \(1-r\),
so its final point is \(\pm(1+r)\). Each length can be used at
most twice. The displacement forces either the generic step totals:
two positive short steps and canceling long steps, or two negative
long steps and canceling short steps; or else
\(r\in\{1/4,1/3,1/2,2/3\}\), by equating
\(i r+j\) to \(2r\) or \(-2\), \(|i|,|j|\le2\).
In a generic path with only two edges the residual two equal-length
edges cannot be all-even, because only one loop of that length is
available and duplicate edges prohibit distinct anchors. Thus all
four edges are used. Consecutive oppositely signed equal steps
repeat a vertex; deleting these sequences leaves exactly the twelve
rows checked by the attached regression. For short up/down
\(p,m\) and long up/down \(u,d\), the rows are
\[
\begin{gathered}
pupd,\ pdpu,\ uppd,\ updp,\ dppu,\ dpup,\\
dpdm,\ dmdp,\ pddm,\ pdmd,\ mddp,\ mdpd.
\end{gathered}
\]
Every row has a nonpositive anchor numerator on \(0<r<1\), or
two opposite numerators, except \(dppu\), which has duplicate short
numerators \(r^2\). For instance \(pdpu,pdmd\) each contain
\(r^2+r-1\) and its negative, while \(dmdp,mdpd\) contain \(-r^2\).
The regression gives exact numerator coefficient arrays.

For the four exceptional \(r=a/b\) in lowest terms, enumerate
simple paths with signed lengths \(2a,2b\), starting at \(2(b-a)\)
and ending at absolute \(2(b+a)\). The even complement of at most
three edges is exhausted by loops (at most one per length), two
parallel edges plus optional loop, or a triangle. Parallel edges
of different lengths have abs vertices \(b-a,b+a\), since one
uses difference and the other sum. In a triangle with signed total
\(S\ne0\), the first vertex is fixed at \(-S/2\); when \(S=0\),
the only free possibility is \(r=1/2\) and the triangle lengths
are two short and one long. Attached exact enumeration leaves one
rigid row, at \(r=1/2\), with anchor values
\(H(1,5;4,19)/12\). Its cubic cancellation is
\(1267 H^2=-1008\kappa\), so \(H^2\ll|\kappa|\).

In the free triangle case \(r=1/2\) the single path edge is long.
In the original scale \(\rho=2\), the triangle's consecutive signed
vertices are \(z-1,z,z+1\); the four anchors divided by \(H\) are
\[
 ((1-z^2+z)/3,(1-z^2-z)/3;\
 (5-z^2)/3,1/3),\qquad |z|<(\sqrt5-1)/2.
\]
The exact net cubic and linear coefficients (scales \(27,3\)) are
\(2+75z^2-15z^4-z^6\) and \(2-z^2\). The former is at least 2,
so \(H^2\ll|\kappa|\) again. Both exceptional layouts have
\(t=2\kappa H+(14/3)H^3\). This proves the bounded-\(t\) claim
for every quadratic-center formal case, with none for \(\kappa=0\).

## 4. Linear center: no short-window formal square

Write \(\xi=2A/H-1>1\) at any true positive record, \(u=U/H\),
\(v=V/H\), \(c=C/H^3\), \(T=u-v,S=u+v\). Sign choices give
\(\deg T\le1\) because the quadratic gap leading squares agree.
The elementary polynomial Pell equation is
\[
 (S+\xi T)^2-(\xi^2-1)T^2=4c+1-\xi^2.
\]
Under \(\xi=(\tau+\tau^{-1})/2\), the left splits into a Laurent
polynomial and its inverse-variable conjugate. The support of the
Laurent polynomial lies in \([-2,2]\) and has span exactly two
(the RHS has leading \(\tau^{\pm2}\)). Thus it is
\(\tau^k(a\tau+b+d\tau^{-1})\), \(k=-1,0,1\),
\(ad=-1/4,\ b(a+d)=0\). Cases \(k=0,1\) give \(u,v\) of degree
at most one; for \(k=1\) use \(S=(S+\xi T)-\xi T=d-a\).
The genuinely quadratic case \(k=-1\) gives
\[
 T=-(2a\xi+b),\quad S=4a\xi^2+2b\xi+d-a.
\]
One simultaneous sign choice gives \(a>0\).

### 4.1. The \(b=0\) branch

Use \(s=2a\xi\). The six odd internal roots are
\(\pm1,\pm(a+1/2),\pm(a-1/2)\). The quadratic endpoint polynomials
\(X_+,X_-,Y_+,Y_-\), divided by \(H\) and then multiplied by \(8a\), are
\[
\begin{array}{ll}
4s^2+(2-4a)s+4a-4a^2-1,
 &-4s^2+(2+4a)s+4a+4a^2+1,\\
4s^2+(2+4a)s-4a-4a^2-1,
 &-4s^2+(2-4a)s-4a+4a^2+1 .
\end{array}
\]
Moving positivity requires \(a<1/(2\sqrt5)\): otherwise
\(v-(\xi-1)/2\) is nonnegative at \(\xi=1\), and increasing for
\(\xi>1\). For \(a\le(\sqrt5-2)/2\), at \(s=-(a+1/2)\) none
of the four polynomials can equal a positive anchor, contradicting
formal parity at that odd root. In the remaining strict range all
six odd roots are distinct. At \(s=-1\) and \(s=-(a+1/2)\),
only \(X_+\) is positive. Hence the negative anchors are forced to
be \(H(1+8a-4a^2)/(8a)\) and \(H(-1+8a+4a^2)/(8a)\).
Their four \(X\)-factors use the reflected roots at axes of
\(X_+\) and \(X_-\): they cover all six internal odd roots
with an extra common root \(s=2a\) twice. The remaining four
\(Y\)-factors, from two distinct positive anchors, must be square.

This last event is impossible for two quadratic axes. For each
distinct base polynomial, the two different anchor values give
different quadratics with the same axis; between different axes
quadratics cannot share an irreducible quadratic factor. Thus
every factor would be split, and its two roots joined by the axis
reflection. A non-loop simple cycle must alternate axes (two
consecutive identical reflections repeat a vertex), but a nonempty
alternating even sequence of two distinct reflections is a nonzero
translation. An odd cycle cannot alternate the axes cyclically.
Only loops remain, at most one per axis, less than four edges.
The same elementary two-axis obstruction is used once below.

### 4.2. The \(a=1/2,d=-1/2\) branch

Put \(B=-b\), \(s=\xi-B\), \(J=B/2\), \(D(s)=s(s+B)\).
The four normalized moving roots are exactly
\[
 X_+=J+D,\quad X_-=J+1+s-D,\quad
 Y_+=J-1+s+D,\quad Y_-=J-D .
\]
True positivity of \(Y_\pm\) implies \(s<\xi/(2\xi+1)\), hence
\(B>2/3\). Internal odd part, before coincidences, is
\((1-s^2)D(1-D)\). At the negative root of \(D=1\), only
\(X_+=J+1\) and (if \(B>2\)) \(Y_-=J-1\) are positive. Exactly
one corresponding anchor must be present by parity there.

If the negative anchor \(J+1\) is present, its \(X_+\) factor
removes \(D=1\), and its \(X_-\) factor has roots \(0,1-B\).
The new odd set counted with multiplicity is
\(\{1,-1,-B,1-B\}\). For \(B\ne1,2\) these are distinct. If the
other negative anchor is \(1-J>0\), it covers these four roots
itself, leaving the excluded two-axis case for the two positive
anchors. Otherwise \(1-B\) forces the positive anchor \(3J-1\),
which also covers \(-1\); at \(1,-B\) the remaining one positive
and one negative anchor are forced to be the two values
\(3J+1,J\) in either order. But at \(0\), exactly one of these
remaining factors vanishes, namely the one of value \(J\) from
\(X_+\) or \(Y_-\). No other new factor can vanish there: the
four values at zero are \(J,J+1,J-1,J\), where \(J+1\) is
already accounted for. This leaves an odd root.

If the positive anchor \(J-1\) is present, necessarily \(B>2\).
Its factors instead leave \(\{1,-1,-B,-B-1\}\). Now \(-B-1\)
forces the negative anchor \(3J+1\) which also covers \(1\);
at \(-1,-B\) the remaining one positive and one negative anchor
are forced to be \(3J-1,J\) in either order. Again only one
new factor vanishes at zero.

For \(B=1\), after the fixed negative \(J+1\), the residual
odd set is \(\{0,1\}\). At zero a further anchor \(J\) is
forced. If negative it covers those two roots and leaves the
two-axis obstruction. If positive its \(Y_+\) factor is
\(s^2+2s-1\), an unmatched irreducible quadratic on that axis.
For \(B=2\) the residual odd set is \(\{1,-2\}\), forcing
distinct further anchors \(3J+1,J\). At zero the anchor \(J\)
introduces a single root, which cannot be canceled by a new
distinct positive-valued anchor, since the only possible values at zero
are \(0,J,J+1\) and \(J+1\) is already accounted for. This
finishes every genuinely quadratic linear-center case.

## 5. Intrinsic formulation for a supplied conic

The same theorem applies to a supplied geometrically irreducible
affine conic of actual four-root coordinates, with no prior height
or parametrization assumption. In fact a conic with two geometric
points at infinity is divisor-thin **without** a squareclass tag.

Choose two physical coordinates \(x,y\) whose projection is
affinely invertible on the plane spanned by the conic. Five distinct
records determine the primitive conic equation, with polynomial-height
coefficients by the rank-five evaluation matrix and Bézout. Fewer
records already satisfy the bound. After a bounded integral change
of \(x,y\) if necessary, write it
\[
 A_2 x^2+B_2 xy+C_2 y^2+D_2 x+E_2 y+F_2=0,\qquad C_2\ne0.
\]
Let \(U_2=2C_2y+B_2x+E_2\). Then
\(U_2^2=\Delta x^2+Kx+L\) with \(\Delta=B_2^2-4A_2C_2\).
If \(\Delta\ne0\),
\[
 (2\Delta x+K)^2-4\Delta U_2^2=K^2-4\Delta L\ne0;
\]
a zero right side splits the conic over \(\overline{\mathbb Q}\).
Section 1's norm bound applies. If \(\Delta=0\), then \(K\ne0\)
by irreducibility and \(x=(U_2^2-L)/K\), so the four coordinates
are rational quadratic polynomials in the integer parameter \(U_2\).
At least seven true scalar records force the literal cubic defect
\(t\) to be constant on the conic by Bézout \(3\cdot2=6\); the
ordinary defect \(h\) is even easier. Thus the earlier conclusions
cover the one-point-at-infinity conic without needing a separately
supplied polynomial pencil.

[Exact finite regression](../experiments/check_support_full_cross_short_window.js)
checks the signed paths and exceptional graph enumeration, normal
forms, anchor-root identities, and the sole free-triangle cubic.
Nothing here supplies rare pencils from the arbitrary original weights.
